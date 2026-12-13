/**
 * Objets examinables de l'établi de l'atelier Fabre pour EtabliScene (repère 1600 × 1000).
 * Chaque objet est dessiné à l'intérieur de sa zone tactile (adventure.ts). Facture de dessin
 * d'atelier contemporain : aplats froids, trait anthracite net. Fiction : l'atelier est
 * inventé ; le mouvement est le Unitas 6497 de l'Atelier (voir Calibre6497).
 */

import { Calibre6497, Screw } from './Calibre6497'
import { C6497, gearPath, MA_LINE } from './geometry6497'

const SCREEN = '#1d2830'
const SCREEN_LINE = '#8fc6cf'

/**
 * Poste d'entraînement (zone 60,200 – 340,700) : écran sur bras articulé au bout de l'établi,
 * affichant le schéma au trait d'un mouvement (le cas d'atelier), clavier et souris posés.
 */
export function PosteAtelier() {
  const { barrel, balance, crownWheel, third, seconds, escape } = C6497
  const s = 3.6
  const ox = 196
  const oy = 334
  const p = (pt: readonly [number, number]) => [ox + pt[0] * s, oy + pt[1] * s] as const
  const [bx, by] = p(barrel)
  const [lx, ly] = p(balance)
  const [cx, cy] = p(crownWheel)
  return (
    <g>
      {/* Pied et bras articulé fixés au bord de l'établi */}
      <rect x="182" y="580" width="40" height="14" rx="3" fill="#8a949b" strokeWidth="2" />
      <path d="M202 580 L202 500 L196 452" fill="none" stroke="#6c767d" strokeWidth="9" />
      <path d="M202 580 L202 500 L196 452" fill="none" strokeWidth="1.4" strokeOpacity="0.5" />
      <circle cx="202" cy="500" r="7" fill="#9aa4ab" strokeWidth="1.8" />
      {/* Écran : cadre fin, dalle sombre */}
      <rect x="78" y="226" width="246" height="226" rx="8" fill="#3a434a" strokeWidth="2.6" />
      <rect x="88" y="236" width="226" height="200" rx="3" fill={SCREEN} strokeWidth="1.6" />
      <circle cx="201" cy="444" r="2.2" fill="#5ec27a" stroke="none" />
      {/* Barre d'outils de l'application d'entraînement, sans texte lisible */}
      <rect x="88" y="236" width="226" height="18" fill="#26343d" stroke="none" />
      {[100, 116, 132].map((x) => (
        <rect key={x} x={x} y="241" width="10" height="8" rx="2" fill="#4c6470" stroke="none" />
      ))}
      <rect x="262" y="241" width="44" height="8" rx="2" fill="#4c6470" stroke="none" />
      {/* Schéma au trait du mouvement, côté ponts */}
      <g fill="none" stroke={SCREEN_LINE} strokeWidth="1.3">
        <circle cx={ox} cy={oy} r={C6497.R * s} />
        <circle cx={bx} cy={by} r={6 * s} />
        <path d={gearPath(bx, by, 6 * s, 30, 0.07, true)} strokeOpacity="0.6" />
        <circle cx={cx} cy={cy} r={3 * s} />
        <circle cx={lx} cy={ly} r={6 * s} />
        <path d={`M${lx - 5.6 * s} ${ly} H${lx + 5.6 * s}`} />
        <circle cx={ox + third[0] * s} cy={oy + third[1] * s} r={4} />
        <circle cx={ox + seconds[0] * s} cy={oy + seconds[1] * s} r={4} />
        <circle cx={ox + escape[0] * s} cy={oy + escape[1] * s} r={4} />
        <path d={`M${ox} ${oy - C6497.R * s} v-10`} />
      </g>
      {/* Pièce surlignée : le barillet, en orange de signalisation */}
      <circle cx={bx} cy={by} r={6 * s + 4} fill="none" stroke="#e8a04a" strokeWidth="2" strokeDasharray="5 4" />
      <path d={`M${bx - 6 * s - 4} ${by} L104 ${by + 40} H120`} fill="none" stroke="#e8a04a" strokeWidth="1.4" />
      <rect x="96" y={by + 44} width="44" height="6" rx="2" fill="#e8a04a" stroke="none" opacity="0.8" />
      {/* Panneau latéral : liste d'étapes (lignes illisibles), étape courante cochée */}
      {[300, 318, 336, 354, 372, 390, 408].map((y, i) => (
        <g key={y} stroke="none">
          <rect x="272" y={y} width="8" height="8" rx="1.5" fill={i < 3 ? '#5ec27a' : '#4c6470'} />
          <rect x="284" y={y + 2} width={20 - (i % 3) * 4} height="4" rx="1" fill="#4c6470" />
        </g>
      ))}
      {/* Clavier et souris sur l'établi */}
      <path d="M86 640 L300 640 L310 676 L76 676 Z" fill="#dfe3e6" strokeWidth="2" />
      {Array.from({ length: 4 }, (_, r) => (
        <path key={r} d={`M${92 - r * 2.5} ${646 + r * 7.5} H${296 + r * 2.5}`} strokeWidth="1" strokeOpacity="0.4" strokeDasharray="10 3" />
      ))}
      <ellipse cx="326" cy="664" rx="11" ry="15" fill="#dfe3e6" strokeWidth="1.8" />
      <path d="M326 650 v8" strokeWidth="1.2" />
    </g>
  )
}

/**
 * Le mouvement sur son support (zone 600,560 – 780,690) : porte-mouvement en anneau à mâchoires,
 * le 6497 posé côté ponts, vu légèrement incliné. Le rochet et le cliquet sont au premier plan.
 */
export function MouvementSupport() {
  const cx = 690
  const cy = 620
  const s = 3.95
  const tilt = 0.66
  const R = C6497.R * s
  return (
    <g>
      {/* Ombre et socle du porte-mouvement */}
      <ellipse cx={cx} cy={cy + 46} rx="82" ry="12" fill="#1c2a24" opacity="0.25" stroke="none" />
      <path d={`M${cx - 84} ${cy} L${cx - 84} ${cy + 12} A84 ${84 * tilt} 0 0 0 ${cx + 84} ${cy + 12} L${cx + 84} ${cy} Z`} fill="#55606a" strokeWidth="2" />
      <ellipse cx={cx} cy={cy} rx="84" ry={84 * tilt} fill="#6d7882" strokeWidth="2.2" />
      <ellipse cx={cx} cy={cy} rx={R + 4} ry={(R + 4) * tilt} fill="#3a434a" strokeWidth="1.6" />
      {/* Mâchoires de serrage */}
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M${cx + d * (R - 2)} ${cy - 10} L${cx + d * 84} ${cy - 8} L${cx + d * 84} ${cy + 8} L${cx + d * (R - 2)} ${cy + 10} Z`} fill="#9aa4ab" strokeWidth="1.8" />
          <circle cx={cx + d * 76} cy={cy} r="4" fill="#c3cacf" strokeWidth="1.4" />
        </g>
      ))}
      <Calibre6497 x={cx} y={cy} s={s} tilt={tilt} rot={-90} id="ma-et-mvt" />
    </g>
  )
}

/**
 * Loupe sur pied (zone 820,580 – 960,690) : détail grossi de la roue de couronne et de sa vis
 * centrale, une flèche courbe indiquant le sens horaire, sans texte.
 */
export function LoupeRoueCouronne() {
  const cx = 888
  const cy = 622
  const r = 40
  return (
    <g>
      <defs>
        <clipPath id="ma-et-loupe-clip">
          <circle cx={cx} cy={cy} r={r} />
        </clipPath>
      </defs>
      {/* Socle et col de cygne */}
      <ellipse cx="924" cy="682" rx="30" ry="7" fill="#55606a" strokeWidth="2" />
      <path d="M926 680 C952 664 954 630 930 622" fill="none" stroke="#6c767d" strokeWidth="7" />
      <path d="M926 680 C952 664 954 630 930 622" fill="none" strokeWidth="1.2" strokeOpacity="0.5" />
      {/* Cerclage de la lentille */}
      <circle cx={cx} cy={cy} r={r + 6} fill="#3a434a" strokeWidth="2.2" />
      <g clipPath="url(#ma-et-loupe-clip)">
        <rect x={cx - r} y={cy - r} width={r * 2} height={r * 2} fill="#c6ccd1" stroke="none" />
        {/* Bord du rochet, en bas à gauche */}
        <path d={gearPath(cx - 44, cy + 56, 56, 60, 0.06, true)} fill="#848e96" strokeWidth="1.4" />
        <circle cx={cx - 44} cy={cy + 56} r="44" fill="none" strokeWidth="1" strokeOpacity="0.3" />
        {/* Roue de couronne grossie */}
        <path d={gearPath(cx + 4, cy - 2, 27, 36, 0.11)} fill="#a5aeb5" strokeWidth="1.4" />
        <circle cx={cx + 4} cy={cy - 2} r="20" fill="none" strokeWidth="1" strokeOpacity="0.3" />
        <circle cx={cx + 4} cy={cy - 2} r="11" fill="#b8c0c6" strokeWidth="1.4" />
        <Screw x={cx + 4} y={cy - 2} r={7.5} slot={40} fill="#d0d6da" />
        {/* Flèche courbe : sens des aiguilles d'une montre */}
        <path d={`M${cx - 12} ${cy - 18} A17 17 0 0 1 ${cx + 21} ${cy - 6}`} fill="none" stroke="#d9772e" strokeWidth="2.6" />
        <path d={`M${cx + 15} ${cy - 9} L${cx + 22} ${cy - 2} L${cx + 26} ${cy - 11} Z`} fill="#d9772e" stroke="#d9772e" strokeWidth="1.4" />
      </g>
      {/* Reflet sur le verre */}
      <path d={`M${cx - 28} ${cy - 18} A32 32 0 0 1 ${cx - 10} ${cy - 32}`} fill="none" stroke="#ffffff" strokeWidth="3" strokeOpacity="0.55" />
      <circle cx={cx} cy={cy} r={r} fill="#e4f1f6" fillOpacity="0.08" strokeWidth="1.6" />
    </g>
  )
}

/**
 * Note de travail épinglée au mur (zone 300,180 – 560,420) : feuille imprimée, titre, lignes
 * illisibles et deux points à puce surlignés, punaisée par deux aimants.
 */
export function NoteTravail() {
  return (
    <g>
      <path d="M356 208 L536 202 L540 404 L360 410 Z" fill="#000" opacity="0.08" stroke="none" transform="translate(5 5)" />
      <path d="M356 208 L536 202 L540 404 L360 410 Z" fill="#fbfbf8" strokeWidth="2" />
      <g transform="rotate(-1.9 448 306)" stroke="none">
        {/* En-tête : bandeau gris, pictogramme de mouvement */}
        <rect x="372" y="222" width="150" height="20" rx="2" fill="#d9dee2" />
        <circle cx="384" cy="232" r="6" fill="none" stroke={MA_LINE} strokeWidth="1.4" />
        <rect x="396" y="228" width="80" height="7" rx="2" fill="#7c8790" />
        {/* Paragraphes illisibles */}
        {[256, 266, 276].map((y, i) => (
          <rect key={y} x="372" y={y} width={[146, 132, 98][i]} height="4" rx="2" fill="#aab3ba" />
        ))}
        {/* Deux points à puce, surlignés */}
        {[298, 340].map((y, i) => (
          <g key={y}>
            <rect x="380" y={y - 4} width="140" height={i ? 26 : 30} rx="2" fill="#f3e39a" opacity="0.65" />
            <circle cx="374" cy={y + 2} r="3.4" fill={MA_LINE} />
            <rect x="384" y={y} width={[124, 116][i]} height="4.5" rx="2" fill="#56616a" />
            <rect x="384" y={y + 10} width={[104, 96][i]} height="4.5" rx="2" fill="#56616a" />
            {i === 0 && <rect x="384" y={y + 20} width="64" height="4.5" rx="2" fill="#56616a" />}
          </g>
        ))}
        {[374, 384].map((y, i) => (
          <rect key={y} x="372" y={y} width={[120, 84][i]} height="4" rx="2" fill="#aab3ba" />
        ))}
      </g>
      {/* Aimants */}
      <circle cx="372" cy="214" r="7" fill="#d9772e" strokeWidth="1.6" />
      <circle cx="522" cy="208" r="7" fill="#d9772e" strokeWidth="1.6" />
    </g>
  )
}

/**
 * Porte-tournevis tournant (zone 380,600 – 540,700) : plateau rond sur pied, neuf tournevis
 * d'horloger debout, têtes à molette, manches colorés par largeur de lame.
 */
export function PorteTournevis() {
  const cx = 460
  const colors = ['#c45a4a', '#e0a94a', '#5d9a6e', '#4a7fb0', '#8a6bb0', '#d9d9d9', '#3c3c3c', '#c45a4a', '#5d9a6e']
  const back = [-48, -24, 0, 24, 48]
  const front = [-36, -12, 12, 36]
  const driver = (dx: number, y0: number, i: number) => (
    <g key={`${dx}-${y0}`}>
      {/* Manche cannelé, tête pivotante */}
      <rect x={cx + dx - 4.5} y={y0} width="9" height="50" rx="2" fill="#b7bfc5" strokeWidth="1.6" />
      {[12, 20, 28, 36].map((v) => (
        <path key={v} d={`M${cx + dx - 4} ${y0 + v} h8`} strokeWidth="0.8" strokeOpacity="0.5" />
      ))}
      <ellipse cx={cx + dx} cy={y0} rx="6" ry="3" fill={colors[i % colors.length]} strokeWidth="1.4" />
    </g>
  )
  return (
    <g>
      <ellipse cx={cx} cy="690" rx="44" ry="7" fill="#1c2a24" opacity="0.25" stroke="none" />
      {/* Pied central */}
      <rect x={cx - 6} y="664" width="12" height="24" fill="#8a949b" strokeWidth="1.6" />
      <ellipse cx={cx} cy="688" rx="34" ry="7" fill="#6d7882" strokeWidth="1.8" />
      {/* Rangée arrière, plateau, rangée avant */}
      {back.map((dx, i) => driver(dx, 610 + Math.abs(dx) * 0.08, i))}
      <ellipse cx={cx} cy="664" rx="64" ry="13" fill="#9aa4ab" strokeWidth="2" />
      <ellipse cx={cx} cy="662" rx="56" ry="9" fill="#b7bfc5" strokeWidth="1.2" />
      {front.map((dx, i) => driver(dx, 622 + Math.abs(dx) * 0.06, i + 5))}
      {/* Lames des tournevis avant, qui dépassent sous le plateau */}
      {front.map((dx) => (
        <path key={dx} d={`M${cx + dx} 672 v8`} stroke="#5b6670" strokeWidth="2" />
      ))}
    </g>
  )
}
