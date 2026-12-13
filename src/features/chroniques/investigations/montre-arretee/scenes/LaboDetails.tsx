/**
 * Objets examinables du laboratoire de mesure de l'atelier Fabre pour LaboScene (repère
 * 1600 × 1000). Chaque objet est dessiné à l'intérieur de sa zone tactile (adventure.ts).
 * Fiction : le laboratoire est inventé ; le relevé reprend les données construites de
 * l'énigme « Six positions » (CH +4, CB +6, PH −2, PB +1, PG 0, PD +3 s/j). Le balancier
 * grossi est celui du 6497 (grand balancier à deux bras, spiral plat, raquette).
 */

import { Jewel, Screw } from './Calibre6497'
import { hullPath, MA_LINE, spiralPath } from './geometry6497'

const SCREEN = '#16222a'
const TRACE = '#7fe0a0'

/** Données construites du relevé, dans l'ordre du document « releve-positions ». */
const RELEVE: readonly (readonly [string, string])[] = [
  ['CH', '+4'],
  ['CB', '+6'],
  ['PH', '−2'],
  ['PB', '+1'],
  ['PG', '0'],
  ['PD', '+3'],
]

/**
 * Chronocomparateur (zone 560,480 – 800,690) : boîtier de table à écran ; deux traces de
 * points bien droites (montre régulière, faible repère) défilent lentement vers la gauche.
 */
export function Chronocomparateur() {
  const dots = Array.from({ length: 19 }, (_, i) => 592 + i * 12)
  return (
    <g>
      <defs>
        <clipPath id="ma-la-trace-clip">
          <rect x="592" y="534" width="176" height="64" />
        </clipPath>
      </defs>
      <ellipse cx="680" cy="686" rx="110" ry="6" fill="#1c2328" opacity="0.2" stroke="none" />
      {/* Boîtier incliné, pieds */}
      <path d="M574 498 L786 498 L792 680 L568 680 Z" fill="#e9ecee" strokeWidth="2.4" />
      <path d="M568 680 L792 680 L788 688 L572 688 Z" fill="#9aa4ab" strokeWidth="1.6" />
      {/* Écran */}
      <rect x="584" y="510" width="192" height="120" rx="4" fill="#3c4248" strokeWidth="2" />
      <rect x="590" y="516" width="180" height="108" rx="2" fill={SCREEN} strokeWidth="1.2" />
      {/* Bandeau de valeurs (marche, amplitude, repère) : blocs illisibles */}
      <g stroke="none">
        {[598, 656, 714].map((x) => (
          <g key={x}>
            <rect x={x} y="520" width="22" height="4" rx="1" fill="#4c6470" />
            <rect x={x} y="526" width="44" height="6" rx="1" fill="#cfe9f2" opacity="0.85" />
          </g>
        ))}
      </g>
      {/* Grille et traces */}
      <g clipPath="url(#ma-la-trace-clip)">
        <rect x="592" y="534" width="176" height="64" fill="#1b2a33" stroke="none" />
        {[550, 566, 582].map((y) => (
          <path key={y} d={`M592 ${y} h176`} stroke="#2e4450" strokeWidth="1" />
        ))}
        <g className="scene-ma-trace" stroke="none">
          {dots.map((x) => (
            <g key={x}>
              <circle cx={x} cy="562" r="2" fill={TRACE} />
              <circle cx={x + 6} cy="569" r="2" fill={TRACE} opacity="0.85" />
            </g>
          ))}
        </g>
      </g>
      {/* Pied de l'écran : petite courbe d'amplitude */}
      <path d="M596 614 L620 608 L644 606 L668 606 L692 607 L716 606 L740 606 L764 607" fill="none" stroke="#e0a94a" strokeWidth="1.4" />
      <rect x="592" y="600" width="176" height="20" fill="none" stroke="#2e4450" strokeWidth="1" />
      {/* Touches et molette */}
      {[596, 626, 656, 686].map((x) => (
        <rect key={x} x={x} y="644" width="24" height="14" rx="3" fill="#cfd5d9" strokeWidth="1.4" />
      ))}
      <circle cx="752" cy="652" r="14" fill="#3c4248" strokeWidth="1.8" />
      <circle cx="752" cy="652" r="5" fill="#8a949b" strokeWidth="1" />
      <circle cx="722" cy="651" r="3" fill="#5ec27a" strokeWidth="1" />
    </g>
  )
}

/**
 * Support orientable (zone 820,580 – 960,690) : microphone à pince tenant la montre, pivot
 * gradué permettant de la placer dans les six positions ; ici inclinée, couronne en haut.
 */
export function SupportMicro() {
  const px = 890
  const py = 630
  return (
    <g>
      <ellipse cx={px} cy="684" rx="56" ry="6" fill="#1c2328" opacity="0.2" stroke="none" />
      {/* Socle lesté */}
      <path d={`M${px - 52} 668 L${px + 52} 668 L${px + 56} 684 L${px - 56} 684 Z`} fill="#3c4248" strokeWidth="2" />
      {/* Colonne et secteur gradué */}
      <rect x={px - 6} y={py} width="12" height="40" fill="#9aa4ab" strokeWidth="1.6" />
      <path d={`M${px - 44} ${py} A44 44 0 0 1 ${px + 44} ${py}`} fill="none" stroke="#c3cacf" strokeWidth="6" />
      {Array.from({ length: 7 }, (_, i) => i * 30).map((a) => (
        <line key={a} x1={px - 44} y1={py} x2={px - 38} y2={py} transform={`rotate(${a} ${px} ${py})`} strokeWidth="1.4" />
      ))}
      {/* Tête du micro, tournée de 30° : pince et montre */}
      <g transform={`rotate(-30 ${px} ${py})`}>
        <rect x={px - 30} y={py - 6} width="60" height="12" rx="3" fill="#6c767d" strokeWidth="1.6" />
        <rect x={px - 34} y={py - 16} width="8" height="28" rx="2" fill="#c3cacf" strokeWidth="1.4" />
        <rect x={px + 26} y={py - 16} width="8" height="28" rx="2" fill="#c3cacf" strokeWidth="1.4" />
        {/* Bracelet de cuir replié derrière la boîte */}
        <path d={`M${px - 12} ${py - 40} L${px - 12} ${py - 49} Q${px} ${py - 52} ${px + 12} ${py - 49} L${px + 12} ${py - 40} Z`} fill="#6b4a32" strokeWidth="1.6" />
        <circle cx={px} cy={py - 18} r="24" fill="#c3cacf" strokeWidth="2" />
        <circle cx={px} cy={py - 18} r="19" fill="#f4f5f2" strokeWidth="1.4" />
        {Array.from({ length: 12 }, (_, i) => i * 30).map((a) => (
          <line key={a} x1={px} y1={py - 35} x2={px} y2={py - 32} transform={`rotate(${a} ${px} ${py - 18})`} strokeWidth="1.2" />
        ))}
        <path d={`M${px} ${py - 18} L${px} ${py - 31} M${px} ${py - 18} L${px + 9} ${py - 14}`} strokeWidth="1.8" />
        <rect x={px + 24} y={py - 22} width="6" height="8" rx="1.5" fill="#9aa4ab" strokeWidth="1.2" />
      </g>
      <circle cx={px} cy={py} r="7" fill="#3c4248" strokeWidth="1.6" />
      <circle cx={px} cy={py} r="2.5" fill="#c3cacf" stroke="none" />
      {/* Câble vers le chronocomparateur */}
      <path d={`M${px - 20} 676 Q840 690 822 674`} fill="none" stroke="#3c4248" strokeWidth="2.4" />
    </g>
  )
}

/**
 * Relevé imprimé (zone 300,180 – 560,420) : feuille de l'imprimante thermique punaisée,
 * en-tête, vignette de trace, puis les six positions avec leur marche en s/j.
 */
export function ReleveImprime() {
  return (
    <g>
      <path d="M346 196 L516 196 L516 404 L346 404 Z" fill="#000" opacity="0.08" stroke="none" transform="translate(5 5)" />
      <path d="M346 196 L516 196 L516 398 L506 404 L496 398 L486 404 L476 398 L466 404 L456 398 L446 404 L436 398 L426 404 L416 398 L406 404 L396 398 L386 404 L376 398 L366 404 L356 398 L346 404 Z" fill="#fbfbf8" strokeWidth="2" />
      <circle cx="431" cy="206" r="6" fill="#4a7fb0" strokeWidth="1.4" />
      <g stroke="none">
        <rect x="360" y="218" width="90" height="7" rx="2" fill="#56616a" />
        <rect x="460" y="218" width="42" height="7" rx="2" fill="#aab3ba" />
      </g>
      {/* Vignette de trace */}
      <rect x="360" y="234" width="142" height="34" fill="none" strokeWidth="1" strokeOpacity="0.6" />
      <g fill="#56616a" stroke="none">
        {Array.from({ length: 14 }, (_, i) => (
          <g key={i}>
            <circle cx={366 + i * 10} cy="249" r="1.4" />
            <circle cx={370 + i * 10} cy="254" r="1.4" />
          </g>
        ))}
      </g>
      {/* Les six positions */}
      <g fontFamily="'JetBrains Mono', 'Courier New', monospace" fontSize="14" fill="#2b3238" stroke="none">
        {RELEVE.map(([pos, val], i) => (
          <g key={pos}>
            <text x="364" y={294 + i * 18}>
              {pos}
            </text>
            <rect x="396" y={286 + i * 18} width={30 + ((i * 37) % 40)} height="4" rx="1" fill="#aab3ba" />
            <text x="500" y={294 + i * 18} textAnchor="end">
              {val}
            </text>
          </g>
        ))}
      </g>
      <path d="M360 280 h142 M360 386 h142" strokeWidth="1" strokeOpacity="0.5" />
    </g>
  )
}

/**
 * Le balancier qui bat (zone 1240,300 – 1500,700) : écran d'une caméra de contrôle braquée
 * sur la montre ouverte. À l'écran, le grand balancier du 6497 grossi, sous son pont : la
 * serge et les bras oscillent (animation au rythme réel de 5 alternances par seconde, mais
 * d'amplitude visuelle réduite) ; spiral, pont et raquette restent fixes.
 */
export function BalancierEcran() {
  const cx = 1370
  const cy = 428
  const s = 14
  return (
    <g>
      <defs>
        <clipPath id="ma-la-screen">
          <rect x="1256" y="318" width="228" height="216" />
        </clipPath>
      </defs>
      {/* Pied de l'écran, posé sur la table */}
      <rect x="1292" y="548" width="18" height="138" fill="#8a949b" strokeWidth="1.8" />
      <path d="M1266 684 L1336 684 L1342 696 L1260 696 Z" fill="#6c767d" strokeWidth="1.8" />
      {/* Écran */}
      <rect x="1246" y="308" width="248" height="240" rx="6" fill="#3a434a" strokeWidth="2.4" />
      <g clipPath="url(#ma-la-screen)">
        <rect x="1256" y="318" width="228" height="216" fill="#8d969d" stroke="none" />
        {/* Platine en arrière-plan, avec un pont de rouage qui entre dans le champ */}
        <path d="M1256 496 Q1300 500 1322 534 L1256 534 Z" fill="#c6ccd1" strokeWidth="1.6" />
        <circle cx="1276" cy="518" r="5" fill="#b33a4c" strokeWidth="1.2" />
        <circle cx={cx} cy={cy} r="104" fill="#a2abb2" strokeWidth="1" strokeOpacity="0.4" />
        {/* Serge et bras du balancier : la partie qui bat */}
        <g className="scene-ma-balance" style={{ transformOrigin: `${cx}px ${cy}px` }}>
          <circle cx={cx} cy={cy} r="84" fill="none" stroke={MA_LINE} strokeWidth="14" />
          <circle cx={cx} cy={cy} r="84" fill="none" stroke="#c9a85a" strokeWidth="11" />
          <circle cx={cx} cy={cy} r="80" fill="none" stroke="#e2c88a" strokeWidth="2" />
          <path d={`M${cx - 80} ${cy - 4} H${cx + 80} V${cy + 4} H${cx - 80} Z`} fill="#c9a85a" strokeWidth="1.6" />
          <circle cx={cx} cy={cy} r="11" fill="#c9a85a" strokeWidth="1.6" />
          {/* Repères de serge (pour voir la rotation) */}
          <circle cx={cx} cy={cy - 84} r="3" fill={MA_LINE} stroke="none" />
          <circle cx={cx} cy={cy + 84} r="3" fill={MA_LINE} stroke="none" />
        </g>
        {/* Spiral plat */}
        <path d={spiralPath(cx, cy, 10, 46, 11)} fill="none" stroke="#3c4248" strokeWidth="1.2" />
        {/* Pont de balancier et raquette, vus de dessus */}
        <path d={hullPath([[cx, cy, 1.7 * s], [cx + 5.2 * s, cy - 4 * s, 2.1 * s]])} fill="#c6ccd1" strokeWidth="2" />
        <path d={`M${cx} ${cy} L${cx - 2 * s} ${cy - 1.4 * s}`} stroke="#7e878e" strokeWidth="7" />
        <path d={`M${cx} ${cy} L${cx - 2 * s} ${cy - 1.4 * s}`} strokeWidth="1.2" strokeOpacity="0.6" />
        <circle cx={cx} cy={cy} r="16" fill="none" stroke="#7e878e" strokeWidth="3" />
        <Jewel x={cx} y={cy} r={9} />
        <Screw x={cx + 5.2 * s} y={cy - 4 * s} r={9} slot={-40} />
        {/* Réticule discret de la caméra */}
        <path d={`M1262 ${cy} h14 M1464 ${cy} h14 M${cx} 324 v14 M${cx} 518 v14`} stroke="#e8f4f8" strokeWidth="1.4" strokeOpacity="0.8" />
      </g>
      <circle cx="1370" cy="541" r="2.2" fill="#5ec27a" stroke="none" />
      {/* Caméra de contrôle sur statif, au-dessus de la montre ouverte */}
      <rect x="1466" y="574" width="10" height="114" fill="#9aa4ab" strokeWidth="1.6" />
      <path d="M1470 584 L1420 584 L1420 598 L1470 598 Z" fill="#c3cacf" strokeWidth="1.6" />
      <rect x="1402" y="576" width="28" height="44" rx="4" fill="#3c4248" strokeWidth="1.8" />
      <ellipse cx="1416" cy="622" rx="12" ry="4" fill="#cfe9f2" strokeWidth="1.2" />
      <path d="M1400 626 L1432 626 L1446 670 L1386 670 Z" fill="#f2fbff" opacity="0.35" stroke="none" />
      <ellipse cx="1416" cy="676" rx="30" ry="8" fill="#c3cacf" strokeWidth="1.8" />
      <ellipse cx="1416" cy="674" rx="22" ry="5" fill="#a8873e" fillOpacity="0.5" strokeWidth="1" />
      <path d="M1370 688 L1488 688 L1492 696 L1366 696 Z" fill="#3c4248" strokeWidth="1.6" />
      <path d="M1430 580 Q1440 552 1404 552" fill="none" stroke="#3c4248" strokeWidth="2" />
    </g>
  )
}
