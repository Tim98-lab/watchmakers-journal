import { Suspense, lazy, useMemo, useState } from 'react'
import { Link } from 'react-router'
import { assemblyStars, installedBefore, stageDone, type AssemblyLevel, type AssemblyResults, type AssemblyRun, type AssemblyStage } from '../../../simulation/assembly/engine'
import type { MovementDefinition } from '../../../simulation/types'
import { ExplodeField } from '../viewer/controls'
import type { MovementLayout } from '../viewer/layout/types'
import { LEVEL_LABEL, sideOf, withGroups } from './labels'
import { Stars } from './Stars'

const MovementStage = lazy(() => import('../viewer/MovementStage'))
const NOTHING: ReadonlySet<string> = new Set()

interface StageDoneProps {
  movement: MovementDefinition
  layout: MovementLayout
  stages: readonly AssemblyStage[]
  run: AssemblyRun
  results: AssemblyResults
  onStart: (stageId: string, level: AssemblyLevel) => void
  onList: () => void
}

/** Étape réussie : ce qu'on vient de monter, et la suite. */
export function StageDone({ movement, layout, stages, run, results, onStart, onList }: StageDoneProps) {
  const [explode, setExplode] = useState(0)
  const index = stages.findIndex((s) => s.id === run.stageId)
  const stage = stages[index]!
  const next = stages[index + 1]
  const complete = !next && stages.every((s) => stageDone(results, s.id))
  const stars = assemblyStars(run.faults)
  const visible = useMemo(() => withGroups(movement, [...installedBefore(movement, stages, stage.id), ...stage.parts]), [movement, stages, stage])

  return (
    <>
      <header className="montage__head">
        <p className="montage__kicker mono">
          Étape {index + 1} sur {stages.length} · {LEVEL_LABEL[run.level]}
        </p>
        <h1 id="montage-title" className="montage__title">
          {complete ? `${movement.name} : mouvement complet` : `${stage.title} : monté`}
        </h1>
        <p className="montage__result" role="status">
          <span className="visually-hidden">{stars} étoiles sur 3. </span>
          <Stars value={stars} /> {run.faults === 0 ? 'Sans aucune faute.' : `${run.faults} faute${run.faults > 1 ? 's' : ''}.`}
        </p>
      </header>
      <Suspense fallback={<div className="viewer__loading">Préparation du mouvement…</div>}>
        <MovementStage
          layout={layout}
          label={`${movement.name} après l’étape ${index + 1}`}
          visible={visible}
          highlighted={NOTHING}
          explode={explode}
          view={sideOf(movement, layout, stage.parts[stage.parts.length - 1]!)}
          resetKey={0}
          onSelect={() => undefined}
          fallback="Le jeu reste jouable avec les textes."
        />
      </Suspense>
      <ExplodeField value={explode} onChange={setExplode} />
      <p className="montage__learned">{stage.learned}</p>
      <div className="montage__actions">
        {complete && (
          <Link to={`/atelier/calibres/${movement.id}/intervention`} className="btn">
            Passer aux interventions
          </Link>
        )}
        {next && (
          <button type="button" className="btn" onClick={() => onStart(next.id, run.level)}>
            Étape suivante
          </button>
        )}
        {run.level === 'apprenti' && (
          <button type="button" className="btn btn--quiet" onClick={() => onStart(stage.id, 'compagnon')}>
            Refaire en Compagnon
          </button>
        )}
        <button type="button" className="btn btn--quiet" onClick={onList}>
          Toutes les étapes
        </button>
      </div>
    </>
  )
}
