import { useEffect, useId, useState } from 'react'
import { audio } from '../../../services/audio'
import { checkAction } from '../../../simulation/engine/intervention'
import { LIFT_ANGLE_DEG } from '../../../simulation/engine/model'
import { POSITION_LABEL, measure, type Position, type TimingResult } from '../../../simulation/engine/timing'
import type { InterventionAction, InterventionRules, InterventionState, Scenario } from '../../../simulation/engine/types'
import type { MovementDefinition } from '../../../simulation/types'
import { ActionButton } from './ActionButton'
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
  const [liftAngle, setLiftAngle] = useState(LIFT_ANGLE_DEG)
  const [sample, setSample] = useState(0)
  const ids = { position: useId(), lift: useId() }

  const result = listening ? measure(movement, rules, scenario, state, { position, liftAngle, sample }) : null
  const reason = (action: InterventionAction) => checkAction(movement, rules, state, action)

  // Battements audibles : tic et tac à la fréquence du calibre, le tac décalé du défaut de repère.
  const frequency = movement.specs.find((s) => s.label === 'Fréquence')?.value ?? ''
  // « 18 000 alternances/heure (2,5 Hz) » : seul le premier nombre compte.
  const beatsPerHour = Number(/^[\d\s ]+/.exec(frequency)?.[0].replace(/\D/g, '')) || 18000
  const running = result?.running ?? false
  const beatError = result?.beatError ?? 0
  useEffect(() => (running ? audio.ticking(beatsPerHour, beatError) : undefined), [running, beatsPerHour, beatError])

  return (
    <section className="section chrono" aria-labelledby="chrono-title">
      <h2 id="chrono-title" className="section-title">
        Chronocomparateur
      </h2>
      <p className="section-intro">
        Appareil virtuel : il écoute les battements à {movement.specs.find((s) => s.label === 'Fréquence')?.value ?? '18 000 A/h'}
        . Ses valeurs viennent d’un modèle pédagogique cohérent avec l’état du mouvement ; ce ne sont pas des mesures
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

      {result && <Readout result={result} liftAngle={liftAngle} />}

      <div className="chrono__regulation">
        <h3 className="chrono__subtitle">Réglage</h3>
        <p className="viewer__panel-note">
          Raquette : marche (crans depuis l’origine : <span className="mono">{signed(state.regulatorSteps)}</span>). Porte-piton
          ETACHRON : repère (crans : <span className="mono">{signed(state.beatSteps)}</span>).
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
    </section>
  )
}

function signed(n: number): string {
  return n > 0 ? `+${n}` : n < 0 ? `−${Math.abs(n)}` : '0'
}

function Readout({ result, liftAngle }: { result: TimingResult; liftAngle: number }) {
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
      <TimingTrace rate={result.rate} beatError={result.beatError} scatter={result.scatter} />
      <ul className="chrono__hints">
        {hints(result, liftAngle).map((h) => (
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
function hints(r: TimingResult, liftAngle: number): string[] {
  const out: string[] = []
  if (liftAngle !== LIFT_ANGLE_DEG) {
    out.push(
      `Angle de levée saisi : ${liftAngle}°. La CT 6497-1 indique ${LIFT_ANGLE_DEG}° : l’appareil déduit l’amplitude de la durée de levée (${r.liftDurationMs.toLocaleString('fr-FR', { maximumFractionDigits: 1 })} ms), l’amplitude affichée est donc faussée.`,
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
