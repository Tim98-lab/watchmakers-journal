/**
 * Objets examinables de la réserve de pièces de l'atelier Fabre pour ReserveScene (repère
 * 1600 × 1000). Chaque objet est dessiné à l'intérieur de sa zone tactile (adventure.ts).
 * Fiction : la réserve et ses fournitures sont inventées ; les trois remplaçants sont ceux de
 * l'énigme « La bonne pièce ».
 */

import { Screw } from './Calibre6497'
import { C6497, gearPath, hullPath, spiralPath } from './geometry6497'

/**
 * Meuble à tiroirs : `cols` × `rows` petits tiroirs à étiquette blanche et poignée, dans un
 * bâti gris. Étiquettes illisibles ; `mark` signale le tiroir du 6497 (étiquette orange).
 */
export function DrawerCabinet({ x, y, w, h, cols, rows, mark }: { x: number; y: number; w: number; h: number; cols: number; rows: number; mark?: readonly [number, number] }) {
  const pad = 8
  const cw = (w - pad * 2) / cols
  const ch = (h - pad * 2) / rows
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="3" fill="#8f9aa2" strokeWidth="2.2" />
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => {
          const dx = x + pad + c * cw
          const dy = y + pad + r * ch
          const hit = mark && mark[0] === c && mark[1] === r
          return (
            <g key={`${r}-${c}`}>
              <rect x={dx + 2} y={dy + 2} width={cw - 4} height={ch - 4} rx="2" fill={hit ? '#e3e7ea' : '#cfd5d9'} strokeWidth="1.4" />
              <rect x={dx + cw * 0.18} y={dy + ch * 0.2} width={cw * 0.64} height={ch * 0.3} rx="1" fill={hit ? '#f0b46c' : '#fbfbf9'} strokeWidth="0.9" />
              <path d={`M${dx + cw * 0.26} ${dy + ch * 0.35} h${cw * (0.2 + ((r + c) % 3) * 0.08)}`} stroke="#8a949b" strokeWidth="1.2" />
              <path d={`M${dx + cw * 0.38} ${dy + ch * 0.72} h${cw * 0.24}`} stroke="#5b6670" strokeWidth="3" />
            </g>
          )
        }),
      )}
    </g>
  )
}

/** Tiroirs de fournitures (zone 60,200 – 340,700) : haute colonne de petits tiroirs. */
export function TiroirsFournitures() {
  return (
    <g>
      <rect x="74" y="206" width="256" height="14" rx="2" fill="#7c8790" strokeWidth="2" />
      <DrawerCabinet x={80} y={220} w={244} h={470} cols={4} rows={13} mark={[2, 6]} />
      {/* Le tiroir du 6497, tiré : intérieur et sachets visibles, façade avancée */}
      <path d="M208 437 L260 437 L266 452 L202 452 Z" fill="#3c4248" strokeWidth="1.4" />
      <path d="M210 440 L258 440 L262 452 L206 452 Z" fill="#e9ecee" strokeWidth="1" />
      <rect x="214" y="441" width="12" height="9" rx="1" fill="#e8f1f4" strokeWidth="0.8" />
      <rect x="230" y="442" width="12" height="8" rx="1" fill="#d9c49a" strokeWidth="0.8" />
      <rect x="246" y="441" width="10" height="9" rx="1" fill="#e8f1f4" strokeWidth="0.8" />
      <rect x="200" y="452" width="68" height="34" rx="2" fill="#e3e7ea" strokeWidth="1.6" />
      <rect x="212" y="458" width="44" height="11" rx="1" fill="#f0b46c" strokeWidth="0.9" />
      <path d="M222 478 h24" stroke="#5b6670" strokeWidth="3" />
    </g>
  )
}

/** Barillet de 6497 vu de dessus : tambour denté, couvercle, arbre. */
function BarrelTop({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <path d={gearPath(x, y, r, 48, 0.08)} fill="#c9a964" strokeWidth="1.3" />
      <circle cx={x} cy={y} r={r * 0.86} fill="#d8bd7c" strokeWidth="1.1" />
      <circle cx={x} cy={y} r={r * 0.22} fill="#b7bfc5" strokeWidth="1.1" />
      <rect x={x - r * 0.1} y={y - r * 0.1} width={r * 0.2} height={r * 0.2} fill="#7f8991" stroke="none" />
    </g>
  )
}

/**
 * Trois remplaçants sur un plateau (zone 600,580 – 760,690) : le barillet complet d'origine
 * sous sachet scellé, un ressort « adaptable » dans une pochette de papier, le ressort de
 * l'épave, piqué de rouille.
 */
export function TroisRemplacants() {
  return (
    <g>
      {/* Plateau de présentation, feutrine grise */}
      <path d="M606 604 L754 604 L758 684 L602 684 Z" fill="#3f474e" strokeWidth="2.2" />
      <path d="M612 610 L748 610 L751 678 L609 678 Z" fill="#5b6670" strokeWidth="1.2" />
      {/* 1. Sachet scellé : soudure en haut, fermeture, barillet doré dedans */}
      <rect x="614" y="614" width="44" height="58" rx="2" fill="#e8f1f4" fillOpacity="0.85" strokeWidth="1.6" />
      <rect x="614" y="614" width="44" height="8" fill="#c8d6dc" strokeWidth="1.2" />
      <path d="M614 626 h44" stroke="#4a7fb0" strokeWidth="1.6" />
      <BarrelTop x={636} y={650} r={14} />
      <rect x="618" y="662" width="18" height="6" rx="1" fill="#fbfbf9" strokeWidth="0.8" />
      {/* 2. Pochette de papier kraft, le ressort neuf qui en dépasse */}
      <path d="M664 618 L706 618 L706 672 L664 672 Z" fill="#d9c49a" strokeWidth="1.6" />
      <path d="M664 618 L685 634 L706 618" fill="none" strokeWidth="1.2" />
      <path d={spiralPath(685, 652, 3, 14, 4.5, 0.4)} fill="none" stroke="#6f7a83" strokeWidth="1.4" />
      <path d="M699 652 q6 -2 8 -8" fill="none" stroke="#6f7a83" strokeWidth="1.4" />
      {/* 3. Ressort de l'épave, posé nu, piqué de rouille */}
      <path d={spiralPath(730, 646, 3, 15, 4.5, 1.2)} fill="none" stroke="#6b5a4a" strokeWidth="1.6" />
      {[
        [722, 640],
        [738, 652],
        [726, 657],
        [742, 638],
        [731, 633],
      ].map(([px, py]) => (
        <circle key={`${px}-${py}`} cx={px} cy={py} r="2.6" fill="#b2632e" opacity="0.8" stroke="none" />
      ))}
      <path d="M745 646 q5 6 2 14" fill="none" stroke="#6b5a4a" strokeWidth="1.6" />
      {/* Petites cales numérotées devant chaque pièce (illisibles) */}
      {[636, 685, 730].map((x) => (
        <rect key={x} x={x - 7} y="674" width="14" height="6" rx="1" fill="#fbfbf9" strokeWidth="0.8" />
      ))}
    </g>
  )
}

/**
 * L'épave (zone 800,580 – 940,690) : un 6497 rouillé dans une boîte en carton ouverte,
 * rouage incomplet, taches de rouille sur les ponts.
 */
export function Epave() {
  const cx = 870
  const cy = 638
  const s = 1.85
  const { barrel, balance, crownWheel } = C6497
  return (
    <g>
      {/* Boîte en carton ouverte, vue d'en haut : rabat arrière relevé, fond, bord avant */}
      <path d="M818 600 L826 582 L914 582 L922 600 Z" fill="#cbb084" strokeWidth="1.8" />
      <path d="M810 598 L930 598 L938 684 L802 684 Z" fill="#b89a6e" strokeWidth="2" />
      <path d="M818 606 L922 606 L927 672 L813 672 Z" fill="#8f764f" strokeWidth="1.2" />
      <path d="M818 606 L922 606 L921 614 L819 614 Z" fill="#7c6544" stroke="none" />
      {/* Mouvement rouillé, vu de biais */}
      <g transform={`translate(${cx} ${cy}) scale(${s} ${s * 0.62}) rotate(-90)`} vectorEffect="non-scaling-stroke">
        <circle cx="0" cy="0" r={C6497.R} fill="#9a9690" strokeWidth={2 / s} />
        <path d={hullPath([[barrel[0], barrel[1], 8.2], [0, 0, 2.6], [crownWheel[0], crownWheel[1], 3.4]])} fill="#aaa59c" strokeWidth={1.6 / s} />
        <path d={gearPath(barrel[0], barrel[1], 6, 40, 0.08, true)} fill="#857c70" strokeWidth={1.2 / s} />
        <circle cx={barrel[0]} cy={barrel[1]} r="1" fill="#6e6458" stroke="none" />
        <path d={hullPath([[balance[0], balance[1], 2.2], [15.2, 1.0, 2.6]])} fill="#aaa59c" strokeWidth={1.6 / s} />
        {/* Le balancier manque : on voit son logement vide */}
        <circle cx={balance[0]} cy={balance[1]} r="5.8" fill="none" strokeWidth={1 / s} strokeDasharray="1.5 1.2" />
        <path d={hullPath([[-2.4, 7.6, 2.0], [0, 11.7, 2.3], [4.3, 12.2, 2.4]])} fill="#aaa59c" strokeWidth={1.6 / s} />
        {[
          [-12, -2, 3],
          [-5, 2, 2],
          [3, 10, 2.6],
          [13, 2, 2],
          [-8, -10, 2],
          [6, -8, 3],
        ].map(([px, py, r]) => (
          <circle key={`${px}-${py}`} cx={px} cy={py} r={r} fill="#a5562a" opacity="0.6" stroke="none" />
        ))}
      </g>
      {/* Une vis et une roue détachées, au fond de la boîte */}
      <Screw x={914} y={662} r={3} slot={20} fill="#8a6a50" />
      <path d={gearPath(828, 660, 7, 14, 0.18)} fill="#9a8a6e" strokeWidth="1" />    </g>
  )
}

/**
 * Bon de sortie de pièces sur planchette à pince (zone 960,180 – 1140,380) : en-tête, tableau
 * à lignes illisibles, une case de signature, crayon attaché à une ficelle.
 */
export function BonSortie() {
  return (
    <g>
      <circle cx="1050" cy="196" r="3.5" fill="#6c767d" strokeWidth="1" />
      <path d="M1050 196 L1050 206" strokeWidth="1.4" />
      {/* Planchette et pince métallique */}
      <rect x="984" y="206" width="132" height="168" rx="6" fill="#9a8a6e" strokeWidth="2.2" />
      <rect x="994" y="222" width="112" height="144" fill="#fbfbf9" strokeWidth="1.4" />
      <rect x="1026" y="200" width="48" height="22" rx="4" fill="#b7bfc5" strokeWidth="1.8" />
      <circle cx="1050" cy="210" r="4" fill="#8a949b" strokeWidth="1.2" />
      {/* En-tête et tableau */}
      <g stroke="none">
        <rect x="1002" y="230" width="60" height="7" rx="2" fill="#56616a" />
        <rect x="1070" y="230" width="28" height="7" rx="2" fill="#d9772e" />
      </g>
      <rect x="1002" y="246" width="96" height="84" fill="none" strokeWidth="1" />
      {[260, 274, 288, 302, 316].map((y) => (
        <path key={y} d={`M1002 ${y} h96`} strokeWidth="0.8" strokeOpacity="0.6" />
      ))}
      <path d="M1032 246 v84 M1074 246 v84" strokeWidth="0.8" strokeOpacity="0.6" />
      <g stroke="#56616a" strokeWidth="1.6">
        <path d="M1006 253 h20 M1036 253 h30 M1078 253 h14" />
        <path d="M1006 267 h16 M1036 267 h34" strokeOpacity="0.7" />
      </g>
      {/* Case de signature */}
      <rect x="1050" y="338" width="48" height="20" fill="none" strokeWidth="1" />
      <path d="M1054 352 q6 -10 12 0 q6 -8 12 -2" fill="none" stroke="#4a7fb0" strokeWidth="1.2" strokeOpacity="0.6" />
      {/* Crayon pendu à sa ficelle */}
      <path d="M1116 230 Q1132 290 1128 330" fill="none" strokeWidth="1" strokeOpacity="0.6" />
      <path d="M1124 330 L1132 330 L1132 372 L1128 380 L1124 372 Z" fill="#e0a94a" strokeWidth="1.4" />
    </g>
  )
}
