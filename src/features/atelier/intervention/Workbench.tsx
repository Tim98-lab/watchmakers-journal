import { Suspense, lazy, useEffect, useId, useMemo, useState } from 'react'
import { StatusBadge } from '../../../components/ui/PhaseBadge'
import { applyAction, checkAction, createIntervention, mountedSet } from '../../../simulation/engine/intervention'
import { buildReport } from '../../../simulation/engine/report'
import { summarizeReport } from '../../../services/journal/summary'
import { saveIntervention } from '../../../services/storage/repositories'
import type { InterventionAction, InterventionRules, InterventionState, LogEntry, Scenario } from '../../../simulation/engine/types'
import { topLevelComponents } from '../../../simulation/mechanics/dependencies'
import type { MovementDefinition } from '../../../simulation/types'
import { ExplodeField, PartSelect, ViewButtons, type View } from '../viewer/controls'
import type { MovementLayout } from '../viewer/layout/types'
import { highlightSet } from '../viewer/selection'
import { ActionButton } from './ActionButton'
import { Chronocomparator } from './Chronocomparator'
import { InterventionLog } from './InterventionLog'
import { LOG_KIND_LABEL } from './labels'
import { PartPanel } from './PartPanel'
import { ReportView } from './ReportView'
import { Tray } from './Tray'

const MovementStage = lazy(() => import('../viewer/MovementStage'))

/** Session d'intervention : nouvelle, ou reprise depuis le Journal. */
export interface WorkbenchSession {
  id: string
  startedAt: number
  initialState?: InterventionState
  finishedAt: number | null
}

interface WorkbenchProps {
  session: WorkbenchSession
  movement: MovementDefinition
  layout: MovementLayout
  rules: InterventionRules
  scenario: Scenario
  onLeave: () => void
}

/**
 * Établi d'intervention. L'état vit ici et n'est modifié que par le moteur
 * (`applyAction`) : l'interface ne décide d'aucune règle mécanique.
 * Chaque action est sauvegardée dans la base locale : l'intervention se reprend depuis le Journal.
 */
export function Workbench({ session, movement, layout, rules, scenario, onLeave }: WorkbenchProps) {
  const [state, setState] = useState<InterventionState>(() => session.initialState ?? createIntervention(movement, scenario))
  const [lastEntries, setLastEntries] = useState<LogEntry[]>([])
  const [selected, setSelected] = useState<string | null>(null)
  const [explode, setExplode] = useState(0)
  const [view, setView] = useState<View>('ponts')
  const [resetKey, setResetKey] = useState(0)
  const [showReport, setShowReport] = useState(session.finishedAt !== null)
  const [finishedAt, setFinishedAt] = useState(session.finishedAt)
  const [saveFailed, setSaveFailed] = useState(false)
  const [confirmLeave, setConfirmLeave] = useState(false)
  const hintId = useId()

  // Sauvegarde automatique, dès la première action (une session vide n'encombre pas le Journal).
  useEffect(() => {
    if (state.step === 0 && finishedAt === null) return
    saveIntervention({
      id: session.id,
      calibreId: movement.id,
      scenarioId: scenario.id,
      scenarioTitle: scenario.title,
      startedAt: session.startedAt,
      updatedAt: Date.now(),
      finishedAt,
      state,
      summary: finishedAt === null ? null : summarizeReport(buildReport(movement, rules, scenario, state)),
    }).then(
      () => setSaveFailed(false),
      () => setSaveFailed(true),
    )
  }, [state, finishedAt, session, movement, rules, scenario])

  const dispatch = (action: InterventionAction) => {
    const result = applyAction(movement, rules, state, action)
    setState(result.state)
    setLastEntries(result.entries)
  }
  const reason = (action: InterventionAction) => checkAction(movement, rules, state, action)

  const mounted = useMemo(() => mountedSet(state), [state])
  const highlighted = useMemo(() => highlightSet(movement, selected), [movement, selected])
  const topLevel = useMemo(() => topLevelComponents(movement), [movement])
  const mountedCount = topLevel.filter((c) => mounted.has(c.id)).length
  const visibleErrors = state.errors.filter((e) => e.visible).length

  return (
    <div className="workbench">
      <section className="workbench__case" aria-labelledby="case-title">
        <div className="workbench__case-head">
          <h2 id="case-title" className="workbench__case-title">
            {scenario.title}
          </h2>
          <StatusBadge tone="accent">Fiction pédagogique</StatusBadge>
        </div>
        <p className="workbench__complaint">« {scenario.complaint} »</p>
        <p className="workbench__summary">{scenario.summary}</p>
        <div className="workbench__case-actions">
          {confirmLeave ? (
            <>
              <span className="workbench__warn">L’intervention reste sauvegardée dans le Journal.</span>
              <button type="button" className="viewer__button" onClick={onLeave}>
                Confirmer
              </button>
              <button type="button" className="viewer__button viewer__button--quiet" onClick={() => setConfirmLeave(false)}>
                Annuler
              </button>
            </>
          ) : (
            <button type="button" className="viewer__button viewer__button--quiet" onClick={() => setConfirmLeave(true)}>
              Changer de cas
            </button>
          )}
        </div>
      </section>

      {saveFailed && (
        <p className="notice">Sauvegarde locale impossible (stockage indisponible) : l’intervention ne sera pas conservée.</p>
      )}

      <div className="workbench__status" role="status">
        <p className="workbench__status-info">
          <span>
            Ressort <strong>{state.wound ? 'armé' : 'désarmé'}</strong>
          </span>
          <span>
            <strong className="mono">{mountedCount}</strong>/{topLevel.length} pièces en place
          </span>
          <span>
            <strong className="mono">{visibleErrors}</strong> erreur{visibleErrors > 1 ? 's' : ''} signalée{visibleErrors > 1 ? 's' : ''}
          </span>
        </p>
        <div className="workbench__status-actions">
          <ActionButton label="Désarmer" reason={reason({ type: 'desarmer' })} onClick={() => dispatch({ type: 'desarmer' })} />
          <ActionButton label="Remonter" reason={reason({ type: 'remonter' })} onClick={() => dispatch({ type: 'remonter' })} />
        </div>
      </div>

      <section className="section" aria-label="Établi">
        <Suspense fallback={<div className="viewer__loading">Préparation du mouvement…</div>}>
          <MovementStage
            layout={layout}
            label={`Mouvement ${movement.name} sur l’établi`}
            describedBy={hintId}
            visible={mounted}
            highlighted={highlighted}
            explode={explode}
            view={view}
            resetKey={resetKey}
            onSelect={setSelected}
            fallback="Utilisez la liste des pièces pour intervenir."
          />
        </Suspense>
        <p id={hintId} className="viewer__hint">
          Seules les pièces en place sont visibles. Touchez une pièce, ou choisissez-la dans la liste.
        </p>
        <div className="viewer__controls">
          <ViewButtons
            view={view}
            onView={(v) => {
              setView(v)
              setResetKey((k) => k + 1)
            }}
            onReset={() => setResetKey((k) => k + 1)}
          />
          <ExplodeField value={explode} onChange={setExplode} />
          <PartSelect
            movement={movement}
            value={selected}
            onChange={setSelected}
            describe={(id) => (state.parts[id]?.mounted ? undefined : 'sur le plateau')}
          />
        </div>
      </section>

      <div className="workbench__feedback" aria-live="polite">
        {lastEntries.map((e, i) => (
          <p key={i} className={`log-entry log-entry--${e.kind}`}>
            <span className="log-entry__kind mono">{LOG_KIND_LABEL[e.kind]}</span> {e.text}
          </p>
        ))}
      </div>

      {selected && (
        <PartPanel
          movement={movement}
          rules={rules}
          state={state}
          componentId={selected}
          dispatch={dispatch}
          onSelect={setSelected}
        />
      )}

      <Tray movement={movement} state={state} selected={selected} onSelect={setSelected} />

      <Chronocomparator movement={movement} rules={rules} scenario={scenario} state={state} dispatch={dispatch} />

      <InterventionLog log={state.log} />

      <section className="section" aria-labelledby="bilan-title">
        <h2 id="bilan-title" className="section-title">
          Bilan
        </h2>
        {showReport ? (
          <ReportView movement={movement} rules={rules} scenario={scenario} state={state} />
        ) : (
          <>
            <p className="section-intro">
              Le bilan révèle l’origine de chaque problème, y compris les erreurs qui ne se voient pas sur le moment.
            </p>
            <button type="button" className="viewer__button" onClick={() => {
                setShowReport(true)
                setFinishedAt(Date.now())
              }}>
              Établir le bilan
            </button>
          </>
        )}
      </section>
    </div>
  )
}
