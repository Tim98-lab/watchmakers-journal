import { motion, useReducedMotion } from 'framer-motion'
import { EMBLEM_CENTER, EMBLEM_VIEWBOX, emblem, emblemColors } from './emblemGeometry'

interface BalanceEmblemProps {
  size?: number
  /** Oscillation décorative lente du balancier (désactivée si l'utilisateur réduit les animations). */
  animated?: boolean
  className?: string
}

/**
 * Emblème de l'application : balancier vissé et spiral, en traits de gravure.
 * L'oscillation est purement ornementale et volontairement lente : elle ne
 * représente ni la fréquence ni l'amplitude d'un balancier réel.
 */
export function BalanceEmblem({ size = 160, animated = true, className }: BalanceEmblemProps) {
  const reduceMotion = useReducedMotion()
  const shouldAnimate = animated && !reduceMotion
  const c = EMBLEM_CENTER

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox={EMBLEM_VIEWBOX}
      role="img"
      aria-label="Emblème : balancier et spiral"
    >
      {/* Framer Motion centre la rotation SVG sur la boîte englobante du groupe,
          symétrique autour du centre du balancier. */}
      <motion.g
        animate={shouldAnimate ? { rotate: [-28, 28] } : { rotate: 0 }}
        transition={
          shouldAnimate
            ? { duration: 2.4, ease: 'easeInOut', repeat: Infinity, repeatType: 'mirror' }
            : { duration: 0 }
        }
      >
        {emblem.screws.map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r={emblem.screwRadius} fill={emblemColors.brass} />
            <circle
              cx={p.x}
              cy={p.y}
              r={emblem.screwRadius}
              fill="none"
              stroke={emblemColors.brassShadow}
              strokeWidth={0.8}
            />
          </g>
        ))}
        <circle
          cx={c}
          cy={c}
          r={emblem.rimRadius}
          fill="none"
          stroke={emblemColors.brass}
          strokeWidth={emblem.rimWidth}
        />
        <circle
          cx={c}
          cy={c}
          r={emblem.innerRimRadius}
          fill="none"
          stroke={emblemColors.brassShadow}
          strokeWidth={1}
        />
        <line
          x1={c - emblem.armHalfLength}
          y1={c}
          x2={c + emblem.armHalfLength}
          y2={c}
          stroke={emblemColors.brass}
          strokeWidth={emblem.armWidth}
          strokeLinecap="round"
        />
        <circle cx={c} cy={c} r={emblem.hubRadius} fill={emblemColors.brass} />
      </motion.g>
      <path
        d={emblem.hairspring}
        fill="none"
        stroke={emblemColors.steel}
        strokeWidth={1.1}
        strokeLinecap="round"
        opacity={0.9}
      />
      <circle cx={c} cy={c} r={3} fill={emblemColors.background} stroke={emblemColors.steel} />
    </svg>
  )
}
