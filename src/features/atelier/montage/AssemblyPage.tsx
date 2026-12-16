import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { BackLink } from '../../../components/ui/BackLink'
import { PageHeader } from '../../../components/ui/PageHeader'
import { getCalibre } from '../../../data/calibres'
import { NotFoundPage } from '../../../pages/NotFoundPage'
import { audio } from '../../../services/audio'
import type { AssemblyRecord } from '../../../services/storage/records'
import { getAssembly, saveAssembly } from '../../../services/storage/repositories'
import { useLiveData } from '../../../services/storage/useLiveData'
import { stageDone, stageUnlocked, startRun, withResult, type AssemblyLevel, type AssemblyRun, type AssemblyStage } from '../../../simulation/assembly/engine'
import { getAssemblyStages } from '../../../simulation/assembly/stages'
import { getMovement } from '../../../simulation/movements'
import type { MovementDefinition } from '../../../simulation/types'
import { getMovementLayout } from '../viewer/layout'
import type { MovementLayout } from '../viewer/layout/types'
import { StageDone } from './StageDone'
import { StageList } from './StageList'
import { StagePlay } from './StagePlay'
import '../intervention/bench.css'
import './montage.css'

/** Jeu de montage d'un calibre : choix d'une étape, puis pose des pièces. */
export function AssemblyPage() {
  const { calibreId = '' } = useParams()
  const calibre = getCalibre(calibreId)
  const movement = calibre && getMovement(calibre.id)
  const layout = movement && getMovementLayout(movement.id)
  const stages = calibre && getAssemblyStages(calibre.id)
  const saved = useLiveData(() => getAssembly(calibreId), [], [calibreId])
  if (!calibre || !movement || !layout || !stages) return <NotFoundPage />

  return (
    <article className="page montage" aria-labelledby="montage-title">
      <BackLink to={`/atelier/calibres/${calibre.id}`} label={calibre.name} />
      {saved.status === 'loading' ? (
        <p className="notice">Lecture de votre montage…</p>
      ) : (
        <AssemblyGame
          key={movement.id}
          movement={movement}
          layout={layout}
          stages={stages}
          saved={saved.status === 'ready' ? saved.data : undefined}
        />
      )}
    </article>
  )
}

type Progress = Pick<AssemblyRecord, 'results' | 'run'>

/** Partie sauvegardée, débarrassée de ce qui ne correspondrait plus aux étapes actuelles. */
function restore(saved: AssemblyRecord | undefined, stages: readonly AssemblyStage[]): Progress {
  const stage = stages.find((s) => s.id === saved?.run?.stageId)
  const run = saved?.run && stage ? { ...saved.run, placed: saved.run.placed.filter((id) => stage.parts.includes(id)) } : null
  return { results: saved?.results ?? {}, run: run && stage && run.placed.length < stage.parts.length ? run : null }
}

interface AssemblyGameProps {
  movement: MovementDefinition
  layout: MovementLayout
  stages: readonly AssemblyStage[]
  saved: AssemblyRecord | undefined
}

function AssemblyGame({ movement, layout, stages, saved }: AssemblyGameProps) {
  const [progress, setProgress] = useState<Progress>(() => restore(saved, stages))
  /** Étape qui vient d'être réussie. */
  const [finished, setFinished] = useState<AssemblyRun | null>(null)
  /** Étape quittée sans être finie : elle se reprend depuis la liste. */
  const [paused, setPaused] = useState(false)

  const update = (next: Progress) => {
    setProgress(next)
    const completed = stages.every((s) => stageDone(next.results, s.id))
    // Sans base locale (navigation privée), le jeu reste jouable : seule la reprise est perdue.
    saveAssembly({ calibreId: movement.id, updatedAt: Date.now(), ...next, completed }).catch(() => undefined)
  }

  const start = (stageId: string, level: AssemblyLevel) => {
    setFinished(null)
    setPaused(false)
    update({ ...progress, run: startRun(stageId, level) })
    window.scrollTo({ top: 0 })
  }

  const advance = (run: AssemblyRun) => {
    const stage = stages.find((s) => s.id === run.stageId)!
    if (run.placed.length < stage.parts.length) return update({ ...progress, run })
    update({ results: withResult(progress.results, run), run: null })
    setFinished(run)
    audio.sfx(stage === stages[stages.length - 1] ? 'finished' : 'objective')
    window.scrollTo({ top: 0 })
  }

  if (finished) {
    return (
      <StageDone
        movement={movement}
        layout={layout}
        stages={stages}
        run={finished}
        results={progress.results}
        onStart={start}
        onList={() => setFinished(null)}
      />
    )
  }
  if (progress.run && !paused) {
    return (
      <StagePlay
        key={`${progress.run.stageId}:${progress.run.level}`}
        movement={movement}
        layout={layout}
        stages={stages}
        run={progress.run}
        onRun={advance}
        onLeave={() => setPaused(true)}
      />
    )
  }

  const complete = stages.every((s) => stageDone(progress.results, s.id))
  return (
    <>
      <PageHeader titleId="montage-title" kicker="Jeu de montage" title={movement.name} tagline="Du porte-pièce au mouvement complet, une étape après l’autre." />
      {progress.run && (
        <p>
          <button type="button" className="btn" onClick={() => setPaused(false)}>
            Reprendre : {stages.find((s) => s.id === progress.run?.stageId)?.title}
          </button>
        </p>
      )}
      <StageList stages={stages} results={progress.results} unlocked={(id) => stageUnlocked(stages, progress.results, id)} onStart={start} />
      <p className="notice">
        {movement.assemblyNote} Le jeu ne vérifie que l’ordre des pièces : le geste, l’huilage et le réglage se travaillent dans les interventions.
      </p>
      <Link to={`/atelier/calibres/${movement.id}/intervention`} className={complete ? 'btn' : 'btn btn--quiet'}>
        {complete ? 'Passer aux interventions' : 'Voir les interventions'}
      </Link>
    </>
  )
}
