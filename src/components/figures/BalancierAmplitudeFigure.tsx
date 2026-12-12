import { useId, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/** Angle de levée retenu pour l'illustration : ordre de grandeur courant, variable selon le calibre. */
const LIFT_ANGLE = 50

/** Point d'un arc en coordonnées SVG (0° en haut, sens horaire). */
function polar(r: number, deg: number) {
  const rad = ((deg - 90) * Math.PI) / 180
  return `${(r * Math.cos(rad)).toFixed(2)},${(r * Math.sin(rad)).toFixed(2)}`
}

function sector(r: number, from: number, to: number) {
  const large = to - from > 180 ? 1 : 0
  return `M0,0 L${polar(r, from)} A${r},${r} 0 ${large} 1 ${polar(r, to)} Z`
}

/**
 * Amplitude du balancier : arc d'oscillation de part et d'autre du point mort,
 * avec le secteur de levée où l'échappement intervient. Mouvement fortement ralenti.
 */
export function BalancierAmplitudeFigure() {
  const [amplitude, setAmplitude] = useState(270)
  const reduce = useReducedMotion()
  const id = useId()
  const half = LIFT_ANGLE / 2
  // L'amplitude est une demi-oscillation ; au-delà de 180° l'arc se recouvre.
  const shown = Math.min(amplitude, 179)

  return (
    <div className="plate__interactive">
      <svg viewBox="-110 -110 220 220" className="plate__svg plate__svg--square" role="img" aria-label={`Balancier, amplitude ${amplitude} degrés, secteur de levée de ${LIFT_ANGLE} degrés`}>
        <path d={sector(92, -shown, shown)} className="plate__zone" />
        {amplitude >= 180 && <circle r="92" className="plate__zone" />}
        <path d={sector(92, -half, half)} className="plate__zone plate__zone--strong" />
        <line x1="0" y1="0" x2="0" y2="-100" className="plate__ink plate__ink--dashed" />
        <motion.g
          animate={reduce ? { rotate: 0 } : { rotate: [-amplitude, amplitude] }}
          transition={reduce ? { duration: 0 } : { duration: 2.2, ease: 'easeInOut', repeat: Infinity, repeatType: 'mirror' }}
        >
          <circle r="70" className="plate__gear plate__gear--thick" />
          <line x1="0" y1="70" x2="0" y2="-70" className="plate__ink" />
          <line x1="-70" y1="0" x2="70" y2="0" className="plate__ink" />
          <circle cx="0" cy="-70" r="5" className="plate__ink-fill" />
        </motion.g>
        <circle r="5" className="plate__ink-fill" />
      </svg>
      <label className="plate__control" htmlFor={id}>
        Amplitude : <span className="mono">{amplitude}°</span>
        <input id={id} type="range" min={120} max={320} step={5} value={amplitude} onChange={(e) => setAmplitude(Number(e.target.value))} />
      </label>
      <p className="plate__readout">
        Secteur clair : arc parcouru de chaque côté du point mort. Secteur foncé : levée (≈ {LIFT_ANGLE}° ici, valeur propre à
        chaque calibre). Hors de ce secteur, le balancier est libre : l’arc supplémentaire représente {' '}
        <span className="mono">{Math.max(0, Math.round((1 - LIFT_ANGLE / (2 * amplitude)) * 100))} %</span> de l’arc total.
      </p>
      <p className="plate__note-text">Animation ralentie : un balancier réel à 28 800 A/h effectue 4 oscillations complètes par seconde.</p>
    </div>
  )
}
