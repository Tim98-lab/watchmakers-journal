import { motion, useReducedMotion } from 'framer-motion'

/**
 * Tourbillon d'une minute : la cage portant l'échappement et le balancier tourne
 * autour de la roue de seconde fixe. Position du balancier changeante en vertical.
 */
export function TourbillonFigure() {
  const reduce = useReducedMotion()
  return (
    <div className="plate__interactive">
      <svg viewBox="-100 -100 200 200" className="plate__svg plate__svg--square" role="img" aria-label="Cage de tourbillon tournant d'un tour par minute autour de la roue fixe">
        {/* Roue fixe (dite roue de seconde fixe) */}
        <circle r="88" className="plate__gear plate__gear--thick" />
        <text x="0" y="-92" textAnchor="middle" className="plate__note">
          roue fixe
        </text>
        <motion.g
          animate={reduce ? { rotate: 0 } : { rotate: 360 }}
          transition={reduce ? { duration: 0 } : { duration: 60, ease: 'linear', repeat: Infinity }}
        >
          {/* Cage */}
          <path d="M0,-70 L60,35 L-60,35 Z" className="plate__ink plate__ink--thick" fill="none" />
          <circle r="6" className="plate__ink-fill" />
          {/* Balancier au centre de la cage */}
          <circle r="34" className="plate__gear" />
          <line x1="-34" y1="0" x2="34" y2="0" className="plate__ink" />
          {/* Pignon d'échappement engrenant la roue fixe */}
          <circle cx="0" cy="-76" r="8" className="plate__gear" />
          {/* Repère pour suivre la rotation */}
          <circle cx="0" cy="-70" r="3" className="plate__marker" />
        </motion.g>
      </svg>
      <p className="plate__note-text">
        La cage fait un tour par minute, ici en temps réel. Le pignon d’échappement, porté par la cage, roule sur la roue fixe :
        c’est ce qui entraîne la roue d’échappement.
      </p>
    </div>
  )
}
