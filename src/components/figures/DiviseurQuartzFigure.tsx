import { useState } from 'react'

const OPTIONS = [
  { hz: 32768, label: '32 768 Hz', note: 'Fréquence devenue standard dans les montres à quartz.' },
  { hz: 8192, label: '8 192 Hz', note: 'Fréquence du quartz de la Seiko Astron (1969).' },
] as const

const fmt = (n: number) => n.toLocaleString('fr-FR', { maximumFractionDigits: 4 })

/** Chaîne de diviseurs par deux, de la fréquence du quartz à l'impulsion d'une seconde. */
export function DiviseurQuartzFigure() {
  const [index, setIndex] = useState(0)
  const option = OPTIONS[index]!
  const stages = Math.log2(option.hz)
  const steps = Array.from({ length: stages + 1 }, (_, i) => option.hz / 2 ** i)

  return (
    <div className="plate__interactive">
      <div className="plate__segmented" role="group" aria-label="Fréquence du quartz">
        {OPTIONS.map((o, i) => (
          <button key={o.hz} type="button" className="plate__seg" aria-pressed={i === index} onClick={() => setIndex(i)}>
            {o.label}
          </button>
        ))}
      </div>
      <ol className="plate__chain" aria-label={`${stages} étages de division par deux`}>
        {steps.map((f, i) => (
          <li key={f} className={i === steps.length - 1 ? 'plate__chain-end' : undefined}>
            <span className="mono">{fmt(f)} Hz</span>
          </li>
        ))}
      </ol>
      <p className="plate__readout" aria-live="polite">
        {option.label} = 2<sup>{stages}</sup> : {stages} bascules divisent chacune la fréquence par deux pour obtenir 1 Hz. {option.note}
      </p>
    </div>
  )
}
