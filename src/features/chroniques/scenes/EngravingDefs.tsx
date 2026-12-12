import { INK } from './ink'

/**
 * Motifs communs aux décors et portraits, dans le style de la gravure rehaussée :
 * tailles parallèles, tailles croisées, traits horizontaux (eau, ciel) et grain de papier.
 * Rendu une seule fois par page (les identifiants doivent être uniques dans le document).
 */
export function EngravingDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }} focusable="false">
      <defs>
        <pattern id="eng-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" stroke={INK} strokeWidth="0.9" />
        </pattern>
        <pattern id="eng-hatch-dense" width="3.5" height="3.5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="3.5" stroke={INK} strokeWidth="0.9" />
        </pattern>
        <pattern id="eng-cross" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
          <path d="M0 0V5M0 0H5" stroke={INK} strokeWidth="0.8" fill="none" />
        </pattern>
        <pattern id="eng-hlines" width="10" height="7" patternUnits="userSpaceOnUse">
          <line x1="0" y1="3.5" x2="10" y2="3.5" stroke={INK} strokeWidth="0.8" />
        </pattern>
        <pattern id="eng-vlines" width="5" height="10" patternUnits="userSpaceOnUse">
          <line x1="2.5" y1="0" x2="2.5" y2="10" stroke={INK} strokeWidth="0.7" />
        </pattern>
        <filter id="eng-paper" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="7" result="noise" />
          <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0.17  0 0 0 0 0.11  0 0 0 0 0.07  0 0 0 0.55 -0.2" />
        </filter>
      </defs>
    </svg>
  )
}

/** Grain de papier posé sur tout le décor (statique : calculé une seule fois par le navigateur). */
export function PaperGrain({ width, height }: { width: number; height: number }) {
  return <rect width={width} height={height} filter="url(#eng-paper)" opacity="0.35" pointerEvents="none" />
}

/** Sablier de bord, centré en `cx`, de `top` à `top + h`. */
export function Hourglass({ cx, top, h, w }: { cx: number; top: number; h: number; w: number }) {
  const half = w / 2
  const mid = top + h / 2
  const inner = half - 6
  return (
    <g stroke={INK} strokeWidth="1.6">
      <rect x={cx - half} y={top} width={w} height="7" fill="#6a4428" />
      <rect x={cx - half} y={top + h - 7} width={w} height="7" fill="#6a4428" />
      <path
        d={`M${cx - inner} ${top + 7} C${cx - inner} ${mid - 10} ${cx - 3} ${mid - 4} ${cx - 3} ${mid} C${cx - 3} ${mid + 4} ${cx - inner} ${mid + 10} ${cx - inner} ${top + h - 7} L${cx + inner} ${top + h - 7} C${cx + inner} ${mid + 10} ${cx + 3} ${mid + 4} ${cx + 3} ${mid} C${cx + 3} ${mid - 4} ${cx + inner} ${mid - 10} ${cx + inner} ${top + 7} Z`}
        fill="#e9e4d4"
        fillOpacity="0.8"
      />
      <path d={`M${cx - inner + 3} ${top + h - 8} Q${cx} ${top + h - 24} ${cx + inner - 3} ${top + h - 8} Z`} fill="#c8a76a" stroke="none" />
      <path d={`M${cx - inner + 4} ${top + 12} L${cx + inner - 4} ${top + 12} L${cx} ${mid - 3} Z`} fill="#c8a76a" stroke="none" />
      <line x1={cx - half + 3} y1={top + 7} x2={cx - half + 3} y2={top + h - 7} strokeWidth="3" />
      <line x1={cx + half - 3} y1={top + 7} x2={cx + half - 3} y2={top + h - 7} strokeWidth="3" />
    </g>
  )
}
