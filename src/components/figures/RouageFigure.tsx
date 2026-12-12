import { useId, useState } from 'react'

/** Rouage d'exemple (nombres choisis pour le calcul, pas ceux d'un calibre réel). */
const STAGES = [
  { wheel: 'Barillet', teeth: 96, pinion: 12, next: 'Roue de centre' },
  { wheel: 'Roue de centre', teeth: 80, pinion: 10, next: 'Roue moyenne' },
  { wheel: 'Roue moyenne', teeth: 75, pinion: 10, next: 'Roue de seconde' },
] as const
const ESCAPE_TEETH = 15
const SECONDS_WHEEL_TEETH = 80

const fmt = (n: number) => n.toLocaleString('fr-FR', { maximumFractionDigits: 3 })

/**
 * Calcul interactif d'un rouage : vitesses de chaque mobile et fréquence obtenue,
 * en fonction du nombre d'ailes du pignon d'échappement.
 */
export function RouageFigure() {
  const [escapePinion, setEscapePinion] = useState(8)
  const id = useId()

  // Tours par heure : la roue de centre fait 1 tour/h par construction.
  const speeds = [1 / 8, 1, 8, 60]
  const escapePerHour = 60 * (SECONDS_WHEEL_TEETH / escapePinion)
  const frequency = 2 * ESCAPE_TEETH * escapePerHour

  const circles = [
    { x: 40, r: 30, label: 'B' },
    { x: 100, r: 24, label: 'C' },
    { x: 152, r: 20, label: 'M' },
    { x: 198, r: 18, label: 'S' },
    { x: 240, r: 14, label: 'É' },
  ]

  return (
    <div className="plate__interactive">
      <svg viewBox="0 0 280 80" className="plate__svg" role="img" aria-label="Chaîne de mobiles : barillet, centre, moyenne, seconde, échappement">
        {circles.map((c) => (
          <g key={c.label}>
            <circle cx={c.x} cy="40" r={c.r} className="plate__gear" />
            <circle cx={c.x} cy="40" r="2" className="plate__ink-fill" />
            <text x={c.x} y={40 + c.r + 12} textAnchor="middle" className="plate__note">
              {c.label}
            </text>
          </g>
        ))}
      </svg>
      <table className="plate__table">
        <thead>
          <tr>
            <th scope="col">Étage</th>
            <th scope="col">Rapport</th>
            <th scope="col">Tours/h du mené</th>
          </tr>
        </thead>
        <tbody>
          {STAGES.map((s, i) => (
            <tr key={s.wheel}>
              <td>
                {s.wheel} {s.teeth} → pignon {s.pinion}
              </td>
              <td className="mono">{fmt(s.teeth / s.pinion)}</td>
              <td className="mono">{fmt(speeds[i + 1]!)}</td>
            </tr>
          ))}
          <tr>
            <td>
              Roue de seconde {SECONDS_WHEEL_TEETH} → pignon d’échappement {escapePinion}
            </td>
            <td className="mono">{fmt(SECONDS_WHEEL_TEETH / escapePinion)}</td>
            <td className="mono">{fmt(escapePerHour)}</td>
          </tr>
        </tbody>
      </table>
      <label className="plate__control" htmlFor={id}>
        Pignon d’échappement : <span className="mono">{escapePinion} ailes</span>
        <input id={id} type="range" min={6} max={12} step={1} value={escapePinion} onChange={(e) => setEscapePinion(Number(e.target.value))} />
      </label>
      <p className="plate__readout">
        Roue d’échappement de {ESCAPE_TEETH} dents : <span className="mono">{fmt(frequency)} A/h</span> (
        {fmt(frequency / 7200)} Hz)
      </p>
    </div>
  )
}
