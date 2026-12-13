import { useState } from 'react'
import { TimingTrace } from '../../features/atelier/intervention/TimingTrace'
import '../../features/atelier/intervention/intervention.css'

const PRESETS = [
  { id: 'regle', label: 'Réglée', rate: 0, beatError: 0, scatter: 0, text: 'Deux lignes confondues et horizontales : marche nulle, repère nul.' },
  { id: 'avance', label: 'Avance', rate: 30, beatError: 0, scatter: 0, text: 'Lignes montantes : la montre avance. La pente est proportionnelle à la marche (ici +30 s/j).' },
  { id: 'repere', label: 'Repère', rate: 0, beatError: 2, scatter: 0, text: 'Deux lignes parallèles séparées : les alternances « tic » et « tac » n’ont pas la même durée. Ici 2 ms.' },
  { id: 'irregulier', label: 'Irrégulière', rate: 8, beatError: 0.6, scatter: 3, text: 'Points dispersés : marche instable d’un battement à l’autre (frottement, dent abîmée, spiral touchant).' },
] as const

/** Lecture d'une trace de chronocomparateur, sur quatre cas types. */
export function TraceChronoFigure() {
  const [index, setIndex] = useState(0)
  const preset = PRESETS[index]!
  return (
    <div className="plate__interactive">
      <TimingTrace rate={preset.rate} beatError={preset.beatError} scatter={preset.scatter} beatInterval={0.2} />
      <div className="plate__segmented" role="group" aria-label="Cas type">
        {PRESETS.map((p, i) => (
          <button key={p.id} type="button" className="plate__seg" aria-pressed={i === index} onClick={() => setIndex(i)}>
            {p.label}
          </button>
        ))}
      </div>
      <p className="plate__readout" aria-live="polite">
        {preset.text}
      </p>
      <p className="plate__note-text">Trace calculée pour l’illustration (18 000 A/h), et non mesurée.</p>
    </div>
  )
}
