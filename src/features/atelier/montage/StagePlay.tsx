import { Suspense, lazy, useEffect, useId, useMemo, useState } from 'react'
import { audio } from '../../../services/audio'
import { askHint, choicesFor, installedBefore, nextPart, placePart, shuffled, type AssemblyRun, type AssemblyStage } from '../../../simulation/assembly/engine'
import { getComponent } from '../../../simulation/mechanics/dependencies'
import type { MovementDefinition } from '../../../simulation/types'
import { Glyph } from '../intervention/TrayStrip'
import { ViewButtons, type View } from '../viewer/controls'
import type { MovementLayout } from '../viewer/layout/types'
import { highlightSet } from '../viewer/selection'
import { LEVEL_LABEL, sideOf, withGroups } from './labels'

const MovementStage = lazy(() => import('../viewer/MovementStage'))

interface StagePlayProps {
  movement: MovementDefinition
  layout: MovementLayout
  stages: readonly AssemblyStage[]
  run: AssemblyRun
  /** Nouvel état de l'étape, après une pose, une erreur ou une aide. */
  onRun: (run: AssemblyRun) => void
  onLeave: () => void
}

interface Message {
  tone: 'ok' | 'refus' | 'aide'
  text: string
}

/** Pose des pièces d'une étape, sur la scène 3D du mouvement. */
export function StagePlay({ movement, layout, stages, run, onRun, onLeave }: StagePlayProps) {
  const [selected, setSelected] = useState<string | null>(null)
  const [rejected, setRejected] = useState<readonly string[]>([])
  const [message, setMessage] = useState<Message | null>(null)
  // Côté choisi à la main ; sinon, la scène présente celui de la pièce du moment.
  const [manualView, setManualView] = useState<View | null>(null)
  const [resetKey, setResetKey] = useState(0)
  const [seed] = useState(() => String(Math.random()))
  const hintId = useId()

  // Plein écran, comme l'établi : la page derrière ne défile pas.
  useEffect(() => {
    document.documentElement.classList.add('bench-open')
    return () => document.documentElement.classList.remove('bench-open')
  }, [])

  const index = stages.findIndex((s) => s.id === run.stageId)
  const stage = stages[index]!
  const apprentice = run.level === 'apprenti'
  const part = (id: string) => getComponent(movement, id)!
  const target = nextPart(stage, run)!
  const lastPlaced = run.placed[run.placed.length - 1]
  // Apprenti : l'emplacement à remplir. Compagnon : la pièce prise sur le plateau, présentée à sa place.
  const shown = apprentice ? target : selected
  const view = manualView ?? sideOf(movement, layout, shown ?? lastPlaced ?? target)

  const before = useMemo(() => installedBefore(movement, stages, run.stageId), [movement, stages, run.stageId])
  const visible = useMemo(() => withGroups(movement, [...before, ...run.placed, ...(shown ? [shown] : [])]), [movement, before, run.placed, shown])
  const highlighted = useMemo(() => highlightSet(movement, shown), [movement, shown])
  const choices = useMemo(() => (apprentice ? choicesFor(movement, stage, target, seed) : []), [apprentice, movement, stage, target, seed])
  const tray = useMemo(() => shuffled(stage.parts, seed), [stage, seed])

  const attempt = (id: string) => {
    const r = placePart(movement, stages, run, id)
    if (r.ok) {
      audio.sfx(part(id).screw ? 'screw' : 'place')
      setMessage({ tone: 'ok', text: [`${part(id).name} : en place.`, part(id).assembly[0]].filter(Boolean).join(' ') })
      setRejected([])
      setSelected(null)
      setManualView(null)
    } else {
      audio.sfx('wrong')
      if (apprentice) {
        setRejected((x) => [...x, id])
        setMessage({ tone: 'refus', text: `Non. ${part(id).name} : ${part(id).function}` })
      } else {
        const names = r.missing.map((m) => `«\u00a0${part(m).name}\u00a0»`).join(', ')
        setMessage({ tone: 'refus', text: `Impossible pour l’instant. Posez d’abord : ${names}.` })
      }
    }
    onRun(r.run)
  }

  const hint = () => {
    const h = askHint(stage, run)
    if (!h.part) return
    audio.sfx('hint')
    setSelected(h.part)
    setManualView(null)
    setMessage({ tone: 'aide', text: `Cette pièce peut se poser maintenant : ${part(h.part).name}.` })
    onRun(h.run)
  }

  return (
    <div className="montage-play">
      <header className="montage-play__bar">
        <button type="button" className="bench__quit" aria-label="Quitter l’étape" onClick={onLeave}>
          ×
        </button>
        <div className="montage-play__heading">
          <p className="montage__kicker mono">
            Étape {index + 1} sur {stages.length} · {LEVEL_LABEL[run.level]}
          </p>
          <h1 id="montage-title" className="montage__title">
            {stage.title}
          </h1>
          <div className="montage__gauge">
            <progress max={stage.parts.length} value={run.placed.length} aria-label="Pièces posées" />
            <span className="mono">
              {run.placed.length}/{stage.parts.length} · {run.faults} faute{run.faults > 1 ? 's' : ''}
            </span>
          </div>
        </div>
      </header>

      <Suspense fallback={<div className="viewer__loading">Préparation du mouvement…</div>}>
        <MovementStage
          layout={layout}
          label={`${movement.name} en cours de montage`}
          describedBy={hintId}
          visible={visible}
          highlighted={highlighted}
          explode={0}
          tight
          view={view}
          resetKey={resetKey}
          onSelect={() => undefined}
          fallback="Le jeu reste jouable avec les textes."
        />
      </Suspense>
      <p id={hintId} className="visually-hidden">
        Les pièces déjà posées sont affichées ; la pièce éclairée est celle dont on cherche ou vérifie l’emplacement.
      </p>

      <div className="montage-play__panel">
        <p className={`montage__message montage__message--${message?.tone ?? 'vide'}`} role="status">
          {message?.text ?? (run.placed.length === 0 ? stage.goal : '')}
        </p>

        {apprentice ? (
          <section aria-labelledby="question-title">
            <h2 id="question-title" className="montage__question">
              Quelle pièce va à l’emplacement éclairé ?
            </h2>
            <p className="montage__clue">{part(target).function}</p>
            <ul className="montage__choices">
              {choices.map((id) => (
                <li key={id}>
                  <button type="button" className="montage__choice" disabled={rejected.includes(id)} onClick={() => attempt(id)}>
                    <svg viewBox="0 0 24 24" className="montage__glyph" aria-hidden="true">
                      <Glyph category={part(id).category} />
                    </svg>
                    {part(id).name}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ) : (
          <section aria-labelledby="question-title">
            <h2 id="question-title" className="montage__question">
              {selected ? part(selected).name : 'Quelle pièce posez-vous maintenant ?'}
            </h2>
            {selected && (
              <>
                <p className="montage__clue">{part(selected).function}</p>
                <div className="montage__actions">
                  <button type="button" className="btn" onClick={() => attempt(selected)}>
                    Poser
                  </button>
                  <button type="button" className="btn btn--quiet" onClick={() => setSelected(null)}>
                    Reposer
                  </button>
                </div>
              </>
            )}
            <ul className="montage__tray" aria-label="Plateau">
              {tray
                .filter((id) => !run.placed.includes(id))
                .map((id) => (
                  <li key={id}>
                    <button type="button" className="montage__choice" aria-pressed={selected === id} onClick={() => setSelected(id)}>
                      <svg viewBox="0 0 24 24" className="montage__glyph" aria-hidden="true">
                        <Glyph category={part(id).category} />
                      </svg>
                      {part(id).name}
                    </button>
                  </li>
                ))}
            </ul>
          </section>
        )}

        <div className="montage__tools">
          <ViewButtons
            view={view}
            onView={(v) => {
              setManualView(v)
              setResetKey((k) => k + 1)
            }}
            onReset={() => setResetKey((k) => k + 1)}
          />
          {!apprentice && (
            <button type="button" className="viewer__button" onClick={hint}>
              Une aide (1 faute)
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
