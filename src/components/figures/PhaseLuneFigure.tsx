import { useId, useState } from 'react'

/** Lunaison synodique moyenne (jours). */
const SYNODIC = 29.530589
/** Lunaison affichée par une roue de 59 dents avançant d'une dent par jour (deux lunaisons). */
const DISPLAYED = 29.5
const YEAR = 365.2425

const fmt = (n: number, d = 2) => n.toLocaleString('fr-FR', { maximumFractionDigits: d, minimumFractionDigits: d })

/** Dérive d'une phase de lune à 59 dents au fil des années. */
export function PhaseLuneFigure() {
  const [years, setYears] = useState(3)
  const id = useId()
  const lunations = (years * YEAR) / SYNODIC
  const driftDays = lunations * (SYNODIC - DISPLAYED)
  // Décalage visuel : fraction de lunaison convertie en déplacement du disque.
  const offset = ((driftDays / SYNODIC) * 200) % 200

  return (
    <div className="plate__interactive">
      <svg viewBox="0 0 220 110" className="plate__svg" role="img" aria-label={`Après ${years} ans, l'affichage retarde d'environ ${fmt(driftDays, 1)} jours sur la Lune réelle`}>
        <defs>
          <clipPath id="lune-guichet">
            <path d="M30,90 A80,80 0 0 1 190,90 Z" />
          </clipPath>
        </defs>
        <g clipPath="url(#lune-guichet)">
          <rect x="0" y="0" width="220" height="110" className="plate__sky" />
          <circle cx={110 - offset} cy="62" r="24" className="plate__moon" />
          <circle cx={310 - offset} cy="62" r="24" className="plate__moon" />
        </g>
        <path d="M30,90 A80,80 0 0 1 190,90 Z" className="plate__ink" fill="none" />
        <line x1="110" y1="14" x2="110" y2="96" className="plate__ink plate__ink--dashed" />
        <text x="110" y="106" textAnchor="middle" className="plate__note">
          position juste
        </text>
      </svg>
      <label className="plate__control" htmlFor={id}>
        Années sans correction : <span className="mono">{years}</span>
        <input id={id} type="range" min={0} max={10} step={0.5} value={years} onChange={(e) => setYears(Number(e.target.value))} />
      </label>
      <p className="plate__readout" aria-live="polite">
        Écart par lunaison : <span className="mono">{fmt(SYNODIC - DISPLAYED, 4)} j</span>. Après {lunations.toFixed(0)} lunaisons, l’affichage
        retarde de <span className="mono">{fmt(driftDays)} j</span>
        {driftDays >= 1 ? ' : une correction d’un jour au poussoir est nécessaire.' : '.'}
      </p>
    </div>
  )
}
