import { Suspense, lazy, useEffect, useId, useMemo, useRef, useState } from 'react'
import { applyAction, createIntervention, mountedSet } from '../../../simulation/engine/intervention'
import { benchProgress, workshopScore, type BenchProgress } from '../../../simulation/engine/progress'
import { buildReport } from '../../../simulation/engine/report'
import { measure } from '../../../simulation/engine/timing'
import { summarizeReport } from '../../../services/journal/summary'
import { saveIntervention } from '../../../services/storage/repositories'
import type { InterventionAction, InterventionRules, InterventionState, LogEntry, LogKind, Scenario } from '../../../simulation/engine/types'
import { getComponent, topLevelComponents } from '../../../simulation/mechanics/dependencies'
import type { LubricantId, MovementDefinition } from '../../../simulation/types'
import { PartSelect, type View } from '../viewer/controls'
import type { MovementLayout } from '../viewer/layout/types'
import { highlightSet } from '../viewer/selection'
import { BenchObjectives } from './BenchObjectives'
import { Chronocomparator } from './Chronocomparator'
import { InterventionLog } from './InterventionLog'
import { LOG_KIND_LABEL, pointStateLabel } from './labels'
import { PartPanel } from './PartPanel'
import { ReportView } from './ReportView'
import { ScoreCard } from './ScoreCard'
import { ToolContext, ToolRail, type Pending } from './Toolbox'
import { ToolIcon } from './ToolIcons'
import { gesture, reachable, rootOf, trayReady, type Gesture, type ToolId } from './tools'
import { TrayStrip } from './TrayStrip'
import { audio } from '../../../services/audio'
import { benchSound } from './sounds'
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

type Tab = 'piece' | 'objectifs' | 'chrono' | 'journal' | 'bilan'
type Sheet = 'min' | 'mi' | 'max'

const TABS: { id: Tab; label: string }[] = [
  { id: 'objectifs', label: 'Objectifs' },
  { id: 'piece', label: 'Fiche' },
  { id: 'chrono', label: 'Chrono' },
  { id: 'journal', label: 'Journal' },
  { id: 'bilan', label: 'Bilan' },
]

/** Message affiché sur la scène après un geste. */
interface Flash {
  id: number
  kind: LogKind | 'objectif' | 'serie' | 'conseil'
  text: string
}

/** Animation de l'outil sur la scène. */
interface Fx {
  id: number
  tool: ToolId
  /** Sens de rotation du tournevis. */
  reverse?: boolean
}

const FLASH_LABEL: Record<Flash['kind'], string> = { ...LOG_KIND_LABEL, objectif: 'Objectif', serie: 'Série', conseil: 'Conseil' }
const STREAK_MILESTONE = 10

/** Objectifs de la révision ; la marche à plat vient du modèle du chronocomparateur. */
function computeProgress(movement: MovementDefinition, rules: InterventionRules, scenario: Scenario, s: InterventionState): BenchProgress {
  const flat = measure(movement, rules, scenario, s, { position: 'CH' })
  return benchProgress(movement, scenario, s, flat.running ? flat.rate : null)
}

/** Où en est la révision, en une phrase (outil « Main »). */
function guidanceOf(progress: BenchProgress): string {
  const o = Object.fromEntries(progress.objectives.map((x) => [x.id, x]))
  const step = (id: string) => `${o[id]!.label} ${o[id]!.done}/${o[id]!.total}`
  if (!o.demontage!.complete) return `${step('demontage')} — ${o.demontage!.detail} Prenez un outil dans le râtelier.`
  if (!o.nettoyage!.complete) return `${step('nettoyage')} — ${o.nettoyage!.detail}`
  if (!o.remontage!.complete) return `${step('remontage')} — remettez chaque pièce en place, puis huilez-la.`
  if (!o.lubrification!.complete) return `${step('lubrification')} — ${o.lubrification!.detail}`
  if (!o.reglage!.complete) return `Régler — ${o.reglage!.detail} Onglet Chrono.`
  return 'Révision terminée : établissez le bilan pour obtenir la note d’atelier.'
}

/**
 * Établi d'intervention, en plein écran. On prend un outil dans le râtelier, puis on
 * touche une pièce sur le mouvement ou sur le plateau : le geste devient une opération
 * du moteur (`tools.ts`), dont le résultat s'anime sur la scène.
 *
 * L'état vit ici et n'est modifié que par le moteur (`applyAction`) : l'interface ne
 * décide d'aucune règle mécanique. Chaque opération est sauvegardée dans la base locale.
 */
export function Workbench({ session, movement, layout, rules, scenario, onLeave }: WorkbenchProps) {
  const [state, setState] = useState<InterventionState>(() => session.initialState ?? createIntervention(movement, scenario, rules))
  const [selected, setSelected] = useState<string | null>(null)
  const [tool, setTool] = useState<ToolId>('main')
  const [pot, setPot] = useState<LubricantId | null>(null)
  const [basket, setBasket] = useState<string[]>([])
  const [pending, setPending] = useState<{ gesture: Gesture; view: Pending } | null>(null)
  const [fx, setFx] = useState<Fx | null>(null)
  const [explode, setExplode] = useState(0)
  const [view, setView] = useState<View>('ponts')
  const [resetKey, setResetKey] = useState(0)
  const [showReport, setShowReport] = useState(session.finishedAt !== null)
  const [finishedAt, setFinishedAt] = useState(session.finishedAt)
  const [saveFailed, setSaveFailed] = useState(false)
  const [confirmLeave, setConfirmLeave] = useState(false)
  const [tab, setTab] = useState<Tab>(session.finishedAt !== null ? 'bilan' : 'objectifs')
  const [sheet, setSheet] = useState<Sheet>(session.finishedAt !== null ? 'mi' : 'min')
  const [flashes, setFlashes] = useState<Flash[]>([])
  const flashId = useRef(0)
  const hintId = useId()
  const panelId = useId()

  // Plein écran : la page sous l'établi ne défile plus.
  useEffect(() => {
    document.documentElement.classList.add('bench-open')
    return () => document.documentElement.classList.remove('bench-open')
  }, [])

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

  // Les messages sans gravité s'effacent seuls ; erreurs et dommages restent jusqu'à « Compris ».
  useEffect(() => {
    if (flashes.length === 0 || flashes.some((f) => f.kind === 'erreur' || f.kind === 'dommage')) return
    const t = window.setTimeout(() => setFlashes([]), 4000)
    return () => window.clearTimeout(t)
  }, [flashes])

  const newFlash = (kind: Flash['kind'], text: string): Flash => ({ id: ++flashId.current, kind, text })

  /**
   * Applique une suite d'opérations (un geste, ou un cycle de lavage) et met en scène le
   * résultat. `summary` remplace la liste des opérations réussies quand elles sont nombreuses.
   */
  const run = (actions: InterventionAction[], fxTool: ToolId | null, summary?: (ops: number) => string, reverse?: boolean) => {
    let s = state
    const entries: LogEntry[] = []
    for (const a of actions) {
      const r = applyAction(movement, rules, s, a)
      s = r.state
      entries.push(...r.entries)
    }
    const after = computeProgress(movement, rules, scenario, s)
    const ops = entries.filter((e) => e.kind === 'operation')
    const next: Flash[] =
      summary && ops.length > 1
        ? [newFlash('operation', summary(ops.length)), ...entries.filter((e) => e.kind !== 'operation').map((e) => newFlash(e.kind, e.text))]
        : entries.map((e) => newFlash(e.kind, e.text))
    for (const o of after.objectives) {
      const was = progress.objectives.find((b) => b.id === o.id)
      if (o.complete && !was?.complete) next.push(newFlash('objectif', `${o.label} : objectif atteint.`))
    }
    if (after.streak > 0 && after.streak % STREAK_MILESTONE === 0 && after.streak !== progress.streak) {
      next.push(newFlash('serie', `${after.streak} opérations sans faute.`))
    }
    setState(s)
    setFlashes(next)
    if (fxTool && ops.length > 0) setFx({ id: flashId.current, tool: fxTool, reverse })
    const sound = benchSound(movement, actions, entries)
    if (sound) audio.sfx(sound)
    if (next.some((f) => f.kind === 'objectif')) audio.sfx('objective', 0.4)
    else if (next.some((f) => f.kind === 'serie')) audio.sfx('streak', 0.4)
  }
  const dispatch = (action: InterventionAction) => run([action], null)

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
  const chooseTool = (t: ToolId) => {
    if (t !== tool) audio.sfx('tap')
    setTool(t)
    setPending(null)
    if (t !== 'main') setSheet('min')
  }

  /** Toucher une pièce (scène ou plateau) avec l'outil en main. */
  const touch = (id: string) => {
    const g = gesture(movement, state, tool, id, pot)
    const name = (cid: string) => getComponent(movement, cid)?.name ?? cid
    setPending(null)
    switch (g.kind) {
      case 'fiche':
        select(g.componentId)
        return
      case 'action':
        setSelected(rootOf(movement, id))
        run([g.action], tool)
        return
      case 'direction':
        setSelected(g.componentId)
        setPending({ gesture: g, view: { kind: 'direction', name: name(g.componentId) } })
        return
      case 'confirmer':
        setSelected(g.componentId)
        setPending({ gesture: g, view: { kind: 'confirmer', name: name(g.componentId) } })
        return
      case 'points':
        setSelected(g.componentId)
        setPending({
          gesture: g,
          view: {
            kind: 'points',
            name: name(g.componentId),
            points: g.points.map((p) => ({
              key: `${p.componentId}:${p.index}`,
              label: p.componentId === g.componentId ? p.location : `${p.name} · ${p.location}`,
              state: pointStateLabel(movement, state.parts[p.componentId]!.lubrication[p.index]!),
            })),
          },
        })
        return
      case 'panier':
        setBasket((b) => (b.includes(g.componentId) ? b.filter((x) => x !== g.componentId) : [...b, g.componentId]))
        return
      case 'conseil':
        setFlashes([newFlash('conseil', g.text)])
        return
    }
  }

  const pendingGesture = pending?.gesture
  const resolveDirection = (direction: 'anti-horaire' | 'horaire') => {
    if (pendingGesture?.kind !== 'direction') return
    setPending(null)
    run([{ type: 'deposer', componentId: pendingGesture.componentId, direction }], 'tournevis', undefined, direction === 'horaire')
  }
  const resolvePoint = (key: string) => {
    if (pendingGesture?.kind !== 'points' || !pot) return
    const p = pendingGesture.points.find((x) => `${x.componentId}:${x.index}` === key)
    if (!p) return
    const action: InterventionAction = { type: 'lubrifier', componentId: p.componentId, point: p.index, lubricant: pot }
    // Le choix reste ouvert pour huiler les autres points de la pièce.
    const r = applyAction(movement, rules, state, action)
    run([action], 'huilier')
    setPending((cur) =>
      cur && cur.view.kind === 'points'
        ? {
            ...cur,
            view: {
              ...cur.view,
              points: cur.view.points.map((pt) =>
                pt.key === key ? { ...pt, state: pointStateLabel(movement, r.state.parts[p.componentId]!.lubrication[p.index]!) } : pt,
              ),
            },
          }
        : cur,
    )
  }
  const resolveConfirm = () => {
    if (pendingGesture?.kind !== 'confirmer') return
    setPending(null)
    run([{ type: 'remplacer', componentId: pendingGesture.componentId }], 'fourniture')
  }

  const mounted = useMemo(() => mountedSet(state), [state])
  const liveBasket = basket.filter((id) => !state.parts[id]?.mounted)
  const wash = () => {
    if (liveBasket.length === 0) {
      setFlashes([newFlash('conseil', 'Le panier est vide : touchez des pièces du plateau pour le charger.')])
      return
    }
    setBasket([])
    run(
      liveBasket.map((componentId) => ({ type: 'nettoyer', componentId })),
      'lavage',
      (n) => `Cycle terminé : ${n} pièces nettoyées.`,
    )
  }

  const reach = useMemo(() => reachable(movement, rules, state, tool), [movement, rules, state, tool])
  const highlighted = useMemo(() => {
    if (pending || tool === 'main') return highlightSet(movement, selected)
    return reach
  }, [pending, tool, movement, selected, reach])
  const topLevel = useMemo(() => topLevelComponents(movement), [movement])
  const mountedCount = topLevel.filter((c) => mounted.has(c.id)).length
  const visibleErrors = state.errors.filter((e) => e.visible).length
  const doneObjectives = progress.objectives.filter((o) => o.complete).length

  return (
    <div className="bench" data-sheet={sheet} data-tool={tool} role="region" aria-label={`Établi : ${scenario.title}`}>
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
              <span key={progress.streak} className="bench__streak mono" aria-hidden="true">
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
            onSelect={touch}
            fallback="Utilisez le plateau et l’onglet Fiche pour intervenir."
          />
        </Suspense>
        <p id={hintId} className="visually-hidden">
          Seules les pièces en place sont visibles. Prenez un outil, puis touchez une pièce pour l’utiliser.
        </p>

        <div className="bench__hud workbench__status" role="status">
          <p className="workbench__status-info">
            <span className={state.wound ? 'is-wound' : ''}>
              Ressort <strong>{state.wound ? 'armé' : 'désarmé'}</strong>
            </span>
            <span>
              <strong className="mono">{mountedCount}</strong>/{topLevel.length} en place
            </span>
            <span className={visibleErrors > 0 ? 'is-alert' : ''}>
              <strong className="mono">{visibleErrors}</strong> erreur{visibleErrors > 1 ? 's' : ''}
            </span>
          </p>
        </div>

        {fx && (
          <div key={fx.id} className={`bench-fx bench-fx--${fx.tool}${fx.reverse ? ' is-reverse' : ''}`} aria-hidden="true" onAnimationEnd={(e) => e.target === e.currentTarget && setFx(null)}>
            {fx.tool === 'lavage' ? (
              <div className="bench-fx__cycle">
                <ToolIcon tool="lavage" />
                <span className="mono">
                  <i>Lavage</i>
                  <i>Rinçage</i>
                  <i>Séchage</i>
                </span>
              </div>
            ) : (
              <ToolIcon tool={fx.tool} />
            )}
          </div>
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

      <section className="bench__work" aria-label="Outils et plateau">
        <ToolContext
          movement={movement}
          tool={tool}
          guidance={guidanceOf(progress)}
          pending={pending?.view ?? null}
          onDirection={resolveDirection}
          onPoint={resolvePoint}
          onConfirm={resolveConfirm}
          onCancel={() => setPending(null)}
          pot={pot}
          onPot={setPot}
          basket={liveBasket}
          onWash={wash}
          onEmptyBasket={() => setBasket([])}
          wound={state.wound}
          onDesarmer={() => run([{ type: 'desarmer' }], 'cle')}
          onRemonter={() => run([{ type: 'remonter' }], 'cle')}
          automatic={!!rules.automatic}
          onMasse={() => run([{ type: 'masse' }], 'cle')}
        />
        <ToolRail tool={tool} onTool={chooseTool} />
        <TrayStrip
          movement={movement}
          state={state}
          ready={(id) => trayReady(movement, rules, state, tool, id)}
          basket={liveBasket}
          selected={selected}
          onTouch={touch}
        />
      </section>

      <section className="bench__sheet" aria-label="Carnet de l’établi">
        <div className="bench__tabs">
          <div role="tablist" aria-label="Carnet" className="bench__tablist">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`${panelId}-${t.id}`}
                aria-selected={sheet !== 'min' && tab === t.id}
                aria-controls={panelId}
                className="bench__tab"
                onClick={() => (sheet !== 'min' && tab === t.id ? setSheet('min') : openTab(t.id))}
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
            aria-label={sheet === 'max' ? 'Refermer le carnet' : 'Agrandir le carnet'}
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
                <p>Touchez une pièce avec la main, ou choisissez-la ici.</p>
                <PartSelect
                  movement={movement}
                  value={selected}
                  onChange={select}
                  describe={(id) => (state.parts[id]?.mounted ? undefined : 'sur le plateau')}
                />
              </div>
            ))}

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
