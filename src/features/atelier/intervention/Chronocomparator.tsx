import { useEffect, useId, useState } from 'react'
import { audio } from '../../../services/audio'
import { checkAction } from '../../../simulation/engine/intervention'
import { POSITION_LABEL, measure, type Position, type TimingResult } from '../../../simulation/engine/timing'
import type { InterventionAction, InterventionRules, InterventionState, Scenario } from '../../../simulation/engine/types'
import { checkTolerances, type Verdict } from '../../../simulation/engine/tolerances'
import type { Basis, MovementDefinition } from '../../../simulation/types'
import { ActionButton } from './ActionButton'
import { ChronographPanel } from './ChronographPanel'
import { formatRate } from './labels'
import { TimingTrace } from './TimingTrace'

interface ChronocomparatorProps {
  movement: MovementDefinition
  rules: InterventionRules
  scenario: Scenario
  state: InterventionState
  dispatch: (action: InterventionAction) => void
}

/**
 * Chronocomparateur virtuel (CLAUDE.md §7). Une fois le mouvement posé sur le
 * microphone, l'affichage suit l'état de l'intervention (réglage compris).
 */
export function Chronocomparator({ movement, rules, scenario, state, dispatch }: ChronocomparatorProps) {
  const [listening, setListening] = useState(false)
  const [position, setPosition] = useState<Position>('CH')
  const documented = rules.timing.liftAngleDeg
  const [liftAngle, setLiftAngle] = useState(documented)
  const [sample, setSample] = useState(0)
  const ids = { position: useId(), lift: useId() }

  const result = listening ? measure(movement, rules, scenario, state, { position, liftAngle, sample }) : null
  const reason = (action: InterventionAction) => checkAction(movement, rules, state, action)

  // Battements audibles : tic et tac à la fréquence du calibre, le tac décalé du défaut de repère.
  // Deux alternances par période d'oscillation.
  const beatsPerHour = Math.round(7200 / rules.timing.periodS)
  const basis = rules.timing.basis
  const sourceLabel = sourceOf(movement, basis)
  const running = result?.running ?? false
  const beatError = result?.beatError ?? 0
  useEffect(() => (running ? audio.ticking(beatsPerHour, beatError) : undefined), [running, beatsPerHour, beatError])

  return (
    <section className="section chrono" aria-labelledby="chrono-title">
      <h2 id="chrono-title" className="section-title">
        Chronocomparateur
      </h2>
      <p className="section-intro">
        Appareil virtuel : il écoute les battements à{' '}
        {beatsPerHour.toLocaleString('fr-FR')} alternances par heure. Ses valeurs viennent d’un modèle pédagogique cohérent avec l’état du mouvement ; ce ne sont pas des mesures
        physiques.
      </p>

      <div className="chrono__settings">
        <div className="viewer__field">
          <label htmlFor={ids.position}>Position</label>
          <select id={ids.position} value={position} onChange={(e) => setPosition(e.target.value as Position)}>
            {(Object.keys(POSITION_LABEL) as Position[]).map((p) => (
              <option key={p} value={p}>
                {p} · {POSITION_LABEL[p]}
              </option>
            ))}
          </select>
        </div>
        <div className="viewer__field">
          <label htmlFor={ids.lift}>Angle de levée saisi (°)</label>
          <input
            id={ids.lift}
            type="number"
            inputMode="numeric"
            min={20}
            max={60}
            value={liftAngle}
            onChange={(e) => {
              const v = Number(e.target.value)
              if (Number.isFinite(v)) setLiftAngle(Math.min(60, Math.max(20, v)))
            }}
          />
        </div>
        <div className="chrono__listen">
          <button
            type="button"
            className="viewer__button"
            aria-pressed={listening}
            onClick={() => {
              setListening((v) => !v)
              setSample((n) => n + 1)
            }}
          >
            {listening ? 'Retirer du microphone' : 'Poser sur le microphone'}
          </button>
          {listening && (
            <button type="button" className="viewer__button viewer__button--quiet" onClick={() => setSample((n) => n + 1)}>
              Nouvelle mesure
            </button>
          )}
        </div>
      </div>

      {result && (
        <Readout result={result} liftAngle={liftAngle} documented={documented} sourceLabel={sourceLabel} beatInterval={rules.timing.periodS / 2} />
      )}

      {result?.running && rules.tolerances && (
        <TolerancePanel
          tolerances={rules.tolerances}
          sourceLabel={sourceOf(movement, rules.tolerances.basis)}
          ch={measure(movement, rules, scenario, state, { position: 'CH', liftAngle, sample })}
        />
      )}

      <div className="chrono__regulation">
        <h3 className="chrono__subtitle">Réglage</h3>
        <p className="viewer__panel-note">
          Raquette : marche (crans depuis l’origine : <span className="mono">{signed(state.regulatorSteps)}</span>). Porte-piton :
          repère (crans : <span className="mono">{signed(state.beatSteps)}</span>).
        </p>
        <div className="part-panel__actions">
          <ActionButton label="Raquette −" reason={reason({ type: 'raquette', delta: -1 })} onClick={() => dispatch({ type: 'raquette', delta: -1 })} />
          <ActionButton label="Raquette +" reason={reason({ type: 'raquette', delta: 1 })} onClick={() => dispatch({ type: 'raquette', delta: 1 })} />
          <ActionButton
            label="Porte-piton −"
            reason={reason({ type: 'porte-piton', delta: -1 })}
            onClick={() => dispatch({ type: 'porte-piton', delta: -1 })}
          />
          <ActionButton
            label="Porte-piton +"
            reason={reason({ type: 'porte-piton', delta: 1 })}
            onClick={() => dispatch({ type: 'porte-piton', delta: 1 })}
          />
        </div>
      </div>

      {rules.chronograph && (
        <ChronographPanel
          movement={movement}
          rules={rules}
          state={state}
          beating={measure(movement, rules, scenario, state, { position: 'CH', liftAngle: documented, sample: 0 }).running}
          dispatch={dispatch}
        />
      )}
    </section>
  )
}

function sourceOf(movement: MovementDefinition, basis: Basis): string {
  return basis.kind === 'source' ? (movement.sources.find((x) => x.id === basis.sourceId)?.shortTitle ?? 'La source') : 'La source'
}

const VERDICT_LABEL: Record<Verdict, string> = {
  conforme: 'Dans la tolérance',
  'hors-tolerance': 'Hors tolérance',
  'non-simule': 'Non simulé',
  'non-chiffre': 'Non chiffré',
}

/**
 * Lecture « dans les tolérances du fabricant », quand une source les publie (2824-2 : IH ETA).
 * Mesure prise cadran en haut, comme le prescrit la source.
 */
function TolerancePanel({ tolerances, sourceLabel, ch }: { tolerances: NonNullable<InterventionRules['tolerances']>; sourceLabel: string; ch: TimingResult }) {
  const [gradeId, setGradeId] = useState(tolerances.grades[0]!.id)
  const id = useId()
  const grade = tolerances.grades.find((g) => g.id === gradeId) ?? tolerances.grades[0]!
  const checks = checkTolerances(ch, grade)
  return (
    <div className="chrono__tolerances">
      <h3 className="chrono__subtitle">Tolérances du fabricant</h3>
      <p className="viewer__panel-note">
        {sourceLabel}
        {tolerances.basis.kind === 'source' && tolerances.basis.detail ? ` (${tolerances.basis.detail})` : ''}. {tolerances.conditions} Lecture
        faite cadran en haut ; le jugement porte sur les valeurs du modèle pédagogique, pas sur une mesure réelle.
      </p>
      <div className="viewer__field">
        <label htmlFor={id}>Exécution</label>
        <select id={id} value={grade.id} onChange={(e) => setGradeId(e.target.value)}>
          {tolerances.grades.map((g) => (
            <option key={g.id} value={g.id}>
              {g.label} · positions réglées : {g.positions}
            </option>
          ))}
        </select>
      </div>
      <ul className="chrono__checks">
        {checks.map((c) => (
          <li key={c.criterion} className={`chrono__check chrono__check--${c.verdict}`}>
            <span className="chrono__check-name">{c.criterion}</span>
            <span className="mono">
              {c.value ? `${c.value} · ` : ''}
              {c.limit}
            </span>
            <span className="chrono__check-verdict">{VERDICT_LABEL[c.verdict]}</span>
            {c.note && <span className="chrono__check-note">{c.note}</span>}
          </li>
        ))}
      </ul>
    </div>
  )
}

function signed(n: number): string {
  return n > 0 ? `+${n}` : n < 0 ? `−${Math.abs(n)}` : '0'
}

interface ReadoutProps {
  result: TimingResult
  liftAngle: number
  /** Angle de levée documenté, et document qui l'indique. */
  documented: number
  sourceLabel: string
  /** Intervalle entre deux battements (s). */
  beatInterval: number
}

function Readout({ result, liftAngle, documented, sourceLabel, beatInterval }: ReadoutProps) {
  if (!result.running) {
    return (
      <div className="chrono__readout chrono__readout--silent" role="status">
        <p className="chrono__silent">Aucun battement</p>
        <ul>
          {result.stopReasons.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </div>
    )
  }

  return (
    <div className="chrono__readout" role="status">
      <dl className="chrono__values">
        <div>
          <dt>Marche</dt>
          <dd className="mono">{formatRate(result.rate)}</dd>
        </div>
        <div>
          <dt>Amplitude</dt>
          <dd className="mono">{result.displayedAmplitude}°</dd>
        </div>
        <div>
          <dt>Repère</dt>
          <dd className="mono">{result.beatError.toLocaleString('fr-FR')} ms</dd>
        </div>
      </dl>
      <TimingTrace rate={result.rate} beatError={result.beatError} scatter={result.scatter} beatInterval={beatInterval} />
      <ul className="chrono__hints">
        {hints(result, liftAngle, documented, sourceLabel).map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>
    </div>
  )
}

/**
 * Lectures possibles du résultat. Seuils pédagogiques (non issus d'ETA), formulés comme
 * des pistes, pas comme des diagnostics.
 */
function hints(r: TimingResult, liftAngle: number, documented: number, sourceLabel: string): string[] {
  const out: string[] = []
  if (liftAngle !== documented) {
    out.push(
      `Angle de levée saisi : ${liftAngle}°. La ${sourceLabel} indique ${documented}° : l’appareil déduit l’amplitude de la durée de levée (${r.liftDurationMs.toLocaleString('fr-FR', { maximumFractionDigits: 1 })} ms), l’amplitude affichée est donc faussée.`,
    )
  }
  if (r.displayedAmplitude < 200)
    out.push('Amplitude faible : énergie insuffisante ou frottements (pivots, propreté, lubrification).')
  if (r.scatter > 0) out.push('Trace dispersée : marche instable d’une mesure à l’autre. Organe réglant ou échappement à examiner.')
  if (Math.abs(r.rate) > 60) out.push('Écart de marche important : une simple correction de raquette ne suffit souvent pas à l’expliquer.')
  else if (Math.abs(r.rate) > 10) out.push('Écart de marche corrigeable à la raquette.')
  if (r.beatError > 1) out.push('Repère élevé : à corriger au porte-piton.')
  return out
}
