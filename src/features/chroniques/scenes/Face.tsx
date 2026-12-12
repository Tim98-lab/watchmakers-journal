import type { Mood } from '../engine/types'

/** Trait des visages : brun profond. */
const LINE = '#3b2414'

interface EyesProps {
  /** Centres des deux yeux et taille de l'œil. */
  left: number
  right: number
  y: number
  size: number
  mood: Mood
  /** Paupières mi-closes (personnage sceptique ou hautain). */
  lidded?: boolean
}

/** Yeux expressifs, partagés par tous les portraits de dialogue. */
export function Eyes({ left, right, y, size, mood, lidded }: EyesProps) {
  if (mood === 'sourire') {
    return (
      <g fill="none" stroke={LINE} strokeWidth={size * 0.35} strokeLinecap="round">
        {[left, right].map((x) => (
          <path key={x} d={`M${x - size} ${y + size * 0.2} Q${x} ${y - size * 0.9} ${x + size} ${y + size * 0.2}`} />
        ))}
      </g>
    )
  }
  const r = mood === 'surpris' ? size * 1.15 : size
  const pupil = mood === 'surpris' ? size * 0.38 : size * 0.55
  const dx = mood === 'pensif' ? size * 0.4 : 0
  const dy = mood === 'pensif' ? -size * 0.4 : 0
  return (
    <g>
      {[left, right].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy={y} rx={r} ry={r * 0.85} fill="#ffffff" stroke={LINE} strokeWidth={size * 0.22} />
          <circle cx={x + dx} cy={y + dy} r={pupil} fill={LINE} />
          <circle cx={x + dx - pupil * 0.35} cy={y + dy - pupil * 0.35} r={pupil * 0.3} fill="#ffffff" />
          {(lidded || mood === 'contrarie') && <path d={`M${x - r * 1.1} ${y - r * 0.2} Q${x} ${y - r * 0.75} ${x + r * 1.1} ${y - r * 0.2} L${x + r * 1.1} ${y - r} L${x - r * 1.1} ${y - r} Z`} fill="currentColor" stroke={LINE} strokeWidth={size * 0.2} />}
        </g>
      ))}
    </g>
  )
}

interface BrowsProps {
  left: number
  right: number
  y: number
  width: number
  thickness: number
  color: string
  mood: Mood
  /** Sourcil droit levé au repos (scepticisme). */
  arched?: boolean
}

export function Brows({ left, right, y, width, thickness, color, mood, arched }: BrowsProps) {
  const w = width / 2
  // Inclinaison de chaque sourcil : positif = extrémité intérieure plus basse.
  const tilt = mood === 'contrarie' ? 0.35 : mood === 'surpris' ? -0.15 : 0
  const lift = mood === 'surpris' ? -width * 0.35 : mood === 'sourire' ? -width * 0.12 : 0
  const brow = (cx: number, side: -1 | 1, raised: number) => {
    const inner = cx - side * w
    const outer = cx + side * w
    const yi = y + lift + raised + tilt * width
    const yo = y + lift + raised - tilt * width * 0.3
    return <path key={cx} d={`M${inner} ${yi} Q${cx} ${Math.min(yi, yo) - width * 0.25} ${outer} ${yo}`} />
  }
  const rightRaise = arched || mood === 'pensif' ? -width * 0.25 : 0
  return (
    <g fill="none" stroke={color} strokeWidth={thickness} strokeLinecap="round">
      {brow(left, -1, 0)}
      {brow(right, 1, rightRaise)}
    </g>
  )
}

interface MouthProps {
  x: number
  y: number
  width: number
  mood: Mood
  lip?: string
}

export function Mouth({ x, y, width, mood, lip = '#9a4a3a' }: MouthProps) {
  const w = width / 2
  switch (mood) {
    case 'sourire':
      return <path d={`M${x - w} ${y} Q${x} ${y + width * 0.7} ${x + w} ${y} Q${x} ${y + width * 0.25} ${x - w} ${y} Z`} fill="#7a2e22" stroke={LINE} strokeWidth="2" />
    case 'surpris':
      return <ellipse cx={x} cy={y + width * 0.15} rx={w * 0.45} ry={w * 0.6} fill="#7a2e22" stroke={LINE} strokeWidth="2" />
    case 'contrarie':
      return <path d={`M${x - w} ${y + width * 0.15} Q${x} ${y - width * 0.25} ${x + w} ${y + width * 0.15}`} fill="none" stroke={lip} strokeWidth="3" strokeLinecap="round" />
    case 'pensif':
      return <path d={`M${x - w * 0.8} ${y + 2} Q${x} ${y + 4} ${x + w * 0.6} ${y - 3}`} fill="none" stroke={lip} strokeWidth="3" strokeLinecap="round" />
    default:
      return <path d={`M${x - w} ${y} Q${x} ${y + width * 0.2} ${x + w} ${y}`} fill="none" stroke={lip} strokeWidth="3" strokeLinecap="round" />
  }
}
