import { Suspense, lazy, useEffect, useId, useMemo, useRef, useState } from 'react'
import { applyAction, checkAction, createIntervention, mountedSet } from '../../../simulation/engine/intervention'
import { benchProgress, workshopScore, type BenchProgress } from '../../../simulation/engine/progress'
import { buildReport } from '../../../simulation/engine/report'
import { measure } from '../../../simulation/engine/timing'
import { summarizeReport } from '../../../services/journal/summary'
import { saveIntervention } from '../../../services/storage/repositories'
import type { InterventionAction, InterventionRules, InterventionState, LogKind, Scenario } from '../../../simulation/engine/types'
import { getComponent, topLevelComponents } from '../../../simulation/mechanics/dependencies'
import type { MovementDefinition } from '../../../simulation/types'
import { PartSelect, type View } from '../viewer/controls'
import type { MovementLayout } from '../viewer/layout/types'
import { highlightSet } from '../viewer/selection'
import { ActionButton } from './ActionButton'
import { BenchObjectives } from './BenchObjectives'
import { Chronocomparator } from './Chronocomparator'
import { InterventionLog } from './InterventionLog'
import { LOG_KIND_LABEL } from './labels'
import { PartPanel } from './PartPanel'
import { ReportView } from './ReportView'
import { ScoreCard } from './ScoreCard'
import { Tray } from './Tray'
import './bench.css'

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

type Tab = 'piece' | 'plateau' | 'objectifs' | 'chrono' | 'journal' | 'bilan'
type Sheet = 'min' | 'mi' | 'max'

const TABS: { id: Tab; label: string }[] = [
  { id: 'piece', label: 'Pièce' },
  { id: 'plateau', label: 'Plateau' },
  { id: 'objectifs', label: 'Objectifs' },
  { id: 'chrono', label: 'Chrono' },
  { id: 'journal', label: 'Journal' },
  { id: 'bilan', label: 'Bilan' },
]

/** Message affiché sur la scène après une action. */
interface Flash {
  id: number
  kind: LogKind | 'objectif' | 'serie'
  text: string
}

const FLASH_LABEL: Record<Flash['kind'], string> = { ...LOG_KIND_LABEL, objectif: 'Objectif', serie: 'Série' }
const STREAK_MILESTONE = 10

/** Objectifs de la révision ; la marche à plat vient du modèle du chronocomparateur. */
function computeProgress(movement: MovementDefinition, rules: InterventionRules, scenario: Scenario, s: InterventionState): BenchProgress {
  const flat = measure(movement, rules, scenario, s, { position: 'CH' })
  return benchProgress(movement, scenario, s, flat.running ? flat.rate : null)
}

/**
 * Établi d'intervention, en plein écran : la scène 3D reste visible pendant toute
 * l'intervention, les outils sont rangés dans un tiroir à onglets en dessous (à droite
 * sur grand écran), et le résultat de chaque action s'affiche sur la scène.
 *
 * L'état vit ici et n'est modifié que par le moteur (`applyAction`) : l'interface ne
 * décide d'aucune règle mécanique. Chaque action est sauvegardée dans la base locale.
 */
export function Workbench({ session, movement, layout, rules, scenario, onLeave }: WorkbenchProps) {
  const [state, setState] = useState<InterventionState>(() => session.initialState ?? createIntervention(movement, scenario))
  const [selected, setSelected] = useState<string | null>(null)
  const [explode, setExplode] = useState(0)
  const [view, setView] = useState<View>('ponts')
  const [resetKey, setResetKey] = useState(0)
  const [showReport, setShowReport] = useState(session.finishedAt !== null)
  const [finishedAt, setFinishedAt] = useState(session.finishedAt)
  const [saveFailed, setSaveFailed] = useState(false)
  const [confirmLeave, setConfirmLeave] = useState(false)
  const [tab, setTab] = useState<Tab>(session.finishedAt !== null ? 'bilan' : 'objectifs')
  const [sheet, setSheet] = useState<Sheet>('mi')
  const [flashes, setFlashes] = useState<Flash[]>([])
  const flashId = useRef(0)
  const hintId = useId()
  const panelId = useId()

  // Plein écran : la page sous l'établi ne défile plus.
  useEffect(() => {
    document.documentElement.classList.add('bench-open')
    return () => document.documentElement.classList.remove('bench-open')
  }, [])

  const progressOf = (s: InterventionState) => computeProgress(movement, rules, scenario, s)
  const progress = useMemo(() => computeProgress(movement, rules, scenario, state), [movement, rules, scenario, state])
  const report = useMemo(() => (showReport ? buildReport(movement, rules, scenario, state) : null), [showReport, movement, rules, scenario, state])
  const score = useMemo(() => (report ? workshopScore(movement, state, report) : null), [report, movement, state])

  // Sauvegarde automatique, dès la première action (une session vide n'encombre pas le Journal).
  useEffect(() => {
    if (state.step === 0 && finishedAt === null) return
    const summary = finishedAt === null ? null : (() => {
      const r = buildReport(movement, rules, scenario, state)
      return summarizeReport(r, workshopScore(movement, state, r).points)
    })()
    saveIntervention({
      id: session.id,
      calibreId: movement.id,
      scenarioId: scenario.id,
      scenarioTitle: scenario.title,
      startedAt: session.startedAt,
      updatedAt: Date.now(),
      finishedAt,
      state,
      summary,
    }).then(
      () => setSaveFailed(false),
      () => setSaveFailed(true),
    )
  }, [state, finishedAt, session, movement, rules, scenario])

  // Les messages sans gravité s'effacent seuls ; erreurs et dommages restent jusqu'à l'action suivante.
  useEffect(() => {
    if (flashes.length === 0 || flashes.some((f) => f.kind === 'erreur' || f.kind === 'dommage')) return
    const t = window.setTimeout(() => setFlashes([]), 4500)
    return () => window.clearTimeout(t)
  }, [flashes])

  const dispatch = (action: InterventionAction) => {
    const result = applyAction(movement, rules, state, action)
    const before = progress
    const after = progressOf(result.state)
    const next: Flash[] = result.entries.map((e) => ({ id: ++flashId.current, kind: e.kind, text: e.text }))
    for (const o of after.objectives) {
      const was = before.objectives.find((b) => b.id === o.id)
      if (o.complete && !was?.complete) next.push({ id: ++flashId.current, kind: 'objectif', text: `${o.label} : objectif atteint.` })
    }
    if (after.streak > 0 && after.streak % STREAK_MILESTONE === 0 && after.streak !== before.streak) {
      next.push({ id: ++flashId.current, kind: 'serie', text: `${after.streak} opérations sans faute.` })
    }
    setState(result.state)
    setFlashes(next)
  }
  const reason = (action: InterventionAction) => checkAction(movement, rules, state, action)

  const select = (id: string | null) => {
    setSelected(id)
    if (id) {
      setTab('piece')
      setSheet((s) => (s === 'min' ? 'mi' : s))
    }
  }
  const openTab = (t: Tab) => {
    setTab(t)
    setSheet((s) => (s === 'min' ? 'mi' : s))
  }

  const mounted = useMemo(() => mountedSet(state), [state])
  const highlighted = useMemo(() => highlightSet(movement, selected), [movement, selected])
  const topLevel = useMemo(() => topLevelComponents(movement), [movement])
  const mountedCount = topLevel.filter((c) => mounted.has(c.id)).length
  const visibleErrors = state.errors.filter((e) => e.visible).length
  const selectedName = selected ? getComponent(movement, selected)?.name : undefined
  const doneObjectives = progress.objectives.filter((o) => o.complete).length

  return (
    <div className="bench" data-sheet={sheet} role="region" aria-label={`Établi : ${scenario.title}`}>
      <header className="bench__bar">
        {confirmLeave ? (
          <div className="bench__confirm">
            <span>Quitter l’établi ? L’intervention reste dans le Journal.</span>
            <button type="button" className="viewer__button" onClick={onLeave}>
              Quitter
            </button>
            <button type="button" className="viewer__button viewer__button--quiet" onClick={() => setConfirmLeave(false)}>
              Rester
            </button>
          </div>
        ) : (
          <>
            <button type="button" className="bench__quit" onClick={() => setConfirmLeave(true)} aria-label="Quitter l’établi">
              ‹
            </button>
            <div className="bench__heading">
              <span className="bench__kicker mono">{movement.name}</span>
              <strong className="bench__case">{scenario.title}</strong>
            </div>
            <button
              type="button"
              className="bench__progress"
              onClick={() => openTab('objectifs')}
              aria-label={`Objectifs : ${doneObjectives} sur ${progress.objectives.length} ; série de ${progress.streak} opérations sans faute`}
            >
              <span className="bench__segments" aria-hidden="true">
                {progress.objectives.map((o) => (
                  <span key={o.id} className={o.complete ? 'is-done' : ''}>
                    <i style={{ width: `${o.total === 0 ? 0 : Math.round((o.done / o.total) * 100)}%` }} />
                  </span>
                ))}
              </span>
              <span className="bench__streak mono" aria-hidden="true">
                Série {progress.streak}
              </span>
            </button>
          </>
        )}
      </header>

      <div className="bench__stage">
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
            onSelect={select}
            fallback="Utilisez l’onglet Pièce ou le Plateau pour intervenir."
          />
        </Suspense>
        <p id={hintId} className="visually-hidden">
          Seules les pièces en place sont visibles. Touchez une pièce pour ouvrir sa fiche de travail.
        </p>

        <div className="bench__hud workbench__status" role="status">
          <p className="workbench__status-info">
            <span>
              Ressort <strong>{state.wound ? 'armé' : 'désarmé'}</strong>
            </span>
            <span>
              <strong className="mono">{mountedCount}</strong>/{topLevel.length} en place
            </span>
            <span className={visibleErrors > 0 ? 'is-alert' : ''}>
              <strong className="mono">{visibleErrors}</strong> erreur{visibleErrors > 1 ? 's' : ''}
            </span>
          </p>
          <div className="workbench__status-actions">
            <ActionButton label="Désarmer" reason={reason({ type: 'desarmer' })} onClick={() => dispatch({ type: 'desarmer' })} />
            <ActionButton label="Remonter" reason={reason({ type: 'remonter' })} onClick={() => dispatch({ type: 'remonter' })} />
          </div>
        </div>

        {selectedName && (
          <button type="button" className="bench__selected" onClick={() => openTab('piece')}>
            <span className="mono">Sélection</span> {selectedName}
          </button>
        )}

        <div className="bench__flashes" aria-live="polite">
          {flashes.map((f) => (
            <p key={f.id} className={`bench-flash bench-flash--${f.kind}`}>
              <span className="bench-flash__kind mono">{FLASH_LABEL[f.kind]}</span>
              <span>{f.text}</span>
            </p>
          ))}
          {flashes.some((f) => f.kind === 'erreur' || f.kind === 'dommage') && (
            <button type="button" className="bench-flash__close" onClick={() => setFlashes([])}>
              Compris
            </button>
          )}
        </div>

        <div className="bench__tools" role="group" aria-label="Vue du mouvement">
          {(['ponts', 'cadran'] as const).map((v) => (
            <button
              key={v}
              type="button"
              className="viewer__button"
              aria-pressed={view === v}
              aria-label={v === 'ponts' ? 'Côté ponts' : 'Côté cadran'}
              onClick={() => {
                setView(v)
                setResetKey((k) => k + 1)
              }}
            >
              {v === 'ponts' ? 'Ponts' : 'Cadran'}
            </button>
          ))}
          <button type="button" className="viewer__button" aria-label="Recentrer" onClick={() => setResetKey((k) => k + 1)}>
            ⟲
          </button>
          <label className="bench__explode">
            <span className="mono">Éclaté</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={explode}
              onChange={(e) => setExplode(Number(e.target.value))}
              aria-label="Vue éclatée"
              aria-valuetext={`${Math.round(explode * 100)} %`}
            />
          </label>
        </div>
      </div>

      <section className="bench__sheet" aria-label="Outils de l’établi">
        <div className="bench__tabs">
          <div role="tablist" aria-label="Outils" className="bench__tablist">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`${panelId}-${t.id}`}
                aria-selected={tab === t.id}
                aria-controls={panelId}
                className="bench__tab"
                onClick={() => openTab(t.id)}
              >
                {t.label}
                {t.id === 'journal' && state.log.length > 0 && <span className="bench__badge mono">{state.log.length}</span>}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="bench__resize"
            onClick={() => setSheet((s) => (s === 'min' ? 'mi' : s === 'mi' ? 'max' : 'min'))}
            aria-label={sheet === 'max' ? 'Réduire le tiroir' : 'Agrandir le tiroir'}
          >
            {sheet === 'max' ? '▾' : '▴'}
          </button>
        </div>

        <div className="bench__panel" role="tabpanel" id={panelId} aria-labelledby={`${panelId}-${tab}`}>
          {saveFailed && (
            <p className="notice">Sauvegarde locale impossible (stockage indisponible) : l’intervention ne sera pas conservée.</p>
          )}

          {tab === 'piece' &&
            (selected ? (
              <PartPanel movement={movement} rules={rules} state={state} componentId={selected} dispatch={dispatch} onSelect={select} />
            ) : (
              <div className="bench-empty">
                <p>Touchez une pièce sur le mouvement, ou choisissez-la ici.</p>
                <PartSelect
                  movement={movement}
                  value={selected}
                  onChange={select}
                  describe={(id) => (state.parts[id]?.mounted ? undefined : 'sur le plateau')}
                />
              </div>
            ))}

          {tab === 'plateau' && <Tray movement={movement} state={state} selected={selected} onSelect={select} />}

          {tab === 'objectifs' && <BenchObjectives scenario={scenario} progress={progress} />}

          {tab === 'chrono' && <Chronocomparator movement={movement} rules={rules} scenario={scenario} state={state} dispatch={dispatch} />}

          {tab === 'journal' && <InterventionLog log={state.log} />}

          {tab === 'bilan' && (
            <section aria-labelledby="bilan-title">
              <h2 id="bilan-title" className="section-title">
                Bilan
              </h2>
              {report && score ? (
                <>
                  <ScoreCard score={score} />
                  <ReportView movement={movement} rules={rules} scenario={scenario} state={state} />
                </>
              ) : (
                <>
                  <p className="section-intro">
                    Le bilan révèle l’origine de chaque problème, y compris les erreurs qui ne se voient pas sur le moment, et
                    attribue la note d’atelier. Il peut être établi à tout moment ; l’intervention reste modifiable ensuite.
                  </p>
                  <button
                    type="button"
                    className="viewer__button"
                    onClick={() => {
                      setShowReport(true)
                      setFinishedAt(Date.now())
                      setSheet('max')
                    }}
                  >
                    Établir le bilan
                  </button>
                </>
              )}
            </section>
          )}
        </div>
      </section>
    </div>
  )
}
