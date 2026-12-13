/**
 * Objets examinables de la salle d'expertise de l'atelier Fabre pour ExpertiseScene (repère
 * 1600 × 1000). Chaque objet est dessiné à l'intérieur de sa zone tactile (adventure.ts).
 * Fiction : la salle est inventée ; les pièces du plateau sont celles d'un 6497 déposé, le
 * ressort cassé près de l'œil est celui de l'enquête.
 */

import { Jewel, Screw } from './Calibre6497'
import { gearPath, hullPath, MA_LINE, spiralPath } from './geometry6497'

/**
 * Loupe binoculaire (zone 600,480 – 800,690) : statif à colonne, tête à deux oculaires,
 * éclairage annulaire LED ; sur la platine, le ressort-moteur sorti du barillet, rompu près de
 * son œil central (le fragment intérieur est à part).
 */
export function Binoculaire() {
  return (
    <g>
      <ellipse cx="702" cy="688" rx="96" ry="6" fill="#1c2328" opacity="0.2" stroke="none" />
      {/* Socle et platine de verre dépoli */}
      <path d="M612 666 L792 666 L796 686 L608 686 Z" fill="#3c4248" strokeWidth="2.2" />
      <ellipse cx="712" cy="666" rx="54" ry="9" fill="#e9eef0" strokeWidth="1.6" />
      {/* Le ressort cassé, posé à plat sur la platine (vu très incliné) */}
      <g transform="translate(712 664) scale(1 0.24)">
        <path d={spiralPath(0, 0, 9, 34, 5, 0.6)} fill="none" stroke="#5b6670" strokeWidth="2.2" />
        <path d={spiralPath(0, 0, 3, 6.5, 0.8, 2.2)} fill="none" stroke="#5b6670" strokeWidth="2.2" />
        <circle cx="0" cy="0" r="2" fill="#5b6670" stroke="none" />
      </g>
      {/* Colonne et bloc de mise au point */}
      <rect x="628" y="494" width="16" height="172" fill="#c3cacf" strokeWidth="2" />
      <rect x="620" y="560" width="34" height="52" rx="4" fill="#e9ecee" strokeWidth="2" />
      <circle cx="616" cy="590" r="10" fill="#3c4248" strokeWidth="1.8" />
      <circle cx="616" cy="590" r="4" fill="#8a949b" strokeWidth="1" />
      {/* Bras porte-tête */}
      <path d="M646 566 L700 566 L700 588 L646 588 Z" fill="#e9ecee" strokeWidth="2" />
      {/* Tête optique */}
      <path d="M684 548 L744 548 L750 606 L678 606 Z" fill="#f2f3f1" strokeWidth="2.2" />
      <path d="M684 560 h60" strokeWidth="1" strokeOpacity="0.35" />
      {/* Deux oculaires inclinés vers l'observateur */}
      {[0, 1].map((i) => (
        <g key={i}>
          <path d={`M${694 + i * 26} 550 L${676 + i * 24} 506 L${692 + i * 24} 500 L${708 + i * 26} 548 Z`} fill="#3c4248" strokeWidth="1.8" />
          <path d={`M${672 + i * 24} 508 L${694 + i * 24} 498 L${690 + i * 24} 488 L${668 + i * 24} 498 Z`} fill="#2b3238" strokeWidth="1.6" />
        </g>
      ))}
      {/* Objectif et anneau de LED */}
      <rect x="696" y="606" width="32" height="12" fill="#3c4248" strokeWidth="1.6" />
      <ellipse cx="712" cy="622" rx="30" ry="7" fill="#ffffff" strokeWidth="2" />
      <ellipse cx="712" cy="622" rx="20" ry="4" fill="#cfe9f2" strokeWidth="1" />
      <path d="M690 626 L734 626 L762 664 L662 664 Z" fill="#f2fbff" opacity="0.35" stroke="none" />
      {/* Câble de l'éclairage */}
      <path d="M742 622 Q790 630 784 666" fill="none" stroke="#3c4248" strokeWidth="2.4" />
    </g>
  )
}

/**
 * Plateau des pièces déposées (zone 820,580 – 1000,690) : boîte à compartiments, couvercle
 * transparent relevé, pièces rangées dans l'ordre de dépose (ponts, roues, vis, rubis).
 */
export function PlateauPieces() {
  const cols = 5
  const x0 = 830
  const y0 = 608
  const cw = 32
  const ch = 34
  return (
    <g>
      {/* Couvercle relevé à l'arrière */}
      <path d="M830 604 L990 604 L984 586 L836 586 Z" fill="#d6e7ee" fillOpacity="0.6" strokeWidth="1.6" />
      <path d="M826 604 L994 604 L996 684 L824 684 Z" fill="#e9ecee" strokeWidth="2.2" />
      {Array.from({ length: 2 }, (_, r) =>
        Array.from({ length: cols }, (_, c) => (
          <rect key={`${r}-${c}`} x={x0 + c * cw} y={y0 + r * ch} width={cw - 4} height={ch - 4} rx="3" fill="#cfd5d9" strokeWidth="1.2" />
        )),
      )}
      {/* Rangée du haut : pont de barillet, rochet, roue de couronne, cliquet, vis */}
      <path d={hullPath([[844, 624, 9], [852, 616, 4]])} fill="#c6ccd1" strokeWidth="1.2" />
      <Jewel x={850} y={620} r={2.2} />
      <path d={gearPath(876, 622, 10, 24, 0.12, true)} fill="#9aa4ab" strokeWidth="1" />
      <path d={gearPath(908, 622, 7, 18, 0.16)} fill="#9aa4ab" strokeWidth="1" />
      <path d="M932 616 L946 624 L942 630 L930 624 Z" fill="#7f8991" strokeWidth="1" />
      <Screw x={966} y={616} r={3} slot={20} />
      <Screw x={976} y={626} r={3} slot={-30} />
      <Screw x={964} y={630} r={2.6} slot={60} />
      {/* Rangée du bas : roues dorées du rouage, ancre, balancier, ressort cassé à part */}
      <path d={gearPath(844, 656, 11, 30, 0.1)} fill="#c9a964" strokeWidth="1" />
      <path d={gearPath(876, 656, 8, 24, 0.12)} fill="#c9a964" strokeWidth="1" />
      <path d={gearPath(908, 656, 7, 15, 0.22, true)} fill="#b9c0c5" strokeWidth="1" />
      <circle cx="940" cy="656" r="11" fill="none" stroke="#c9a964" strokeWidth="3" />
      <path d="M929 656 h22" stroke="#c9a964" strokeWidth="2" />
      <circle cx="972" cy="656" r="11" fill="#f2f3f1" strokeWidth="1" />
      <path d={spiralPath(972, 656, 2, 9, 2.4, 0.5)} fill="none" stroke="#5b6670" strokeWidth="1.1" />
      {/* Étiquette du plateau (illisible) */}
      <rect x="904" y="674" width="44" height="7" rx="1" fill="#fbfbf9" strokeWidth="0.8" />
      <path d="M908 677.5 h30" stroke="#8a949b" strokeWidth="1.2" />
    </g>
  )
}

/**
 * Le dossier de la montre (zone 380,600 – 540,700) : chemise cartonnée posée de biais, d'où
 * dépassent le ticket jauni de l'horlogerie Verdier et le petit carnet toilé du père.
 */
export function DossierMontre() {
  return (
    <g>
      <g transform="rotate(-4 460 652)">
        {/* Carnet toilé, sous la chemise */}
        <rect x="474" y="612" width="54" height="70" rx="3" fill="#3f5d6e" strokeWidth="1.8" />
        <path d="M482 612 v70" strokeWidth="1" strokeOpacity="0.4" />
        <path d="M520 612 L520 690 L516 684 L512 690 L512 612" fill="#c45a4a" strokeWidth="1" />
        {/* Ticket jauni */}
        <path d="M404 616 L456 610 L460 650 L408 656 Z" fill="#ecdca0" strokeWidth="1.6" />
        <g stroke="#8c7a4e" strokeWidth="1.3">
          <path d="M412 622 l30 -3 M413 630 l36 -4 M414 638 l22 -2" />
        </g>
        {/* Chemise cartonnée, rabat, élastique */}
        <path d="M392 632 L506 632 L510 694 L390 694 Z" fill="#c9b38a" strokeWidth="2" />
        <path d="M392 632 L506 632 L504 642 L394 642 Z" fill="#b8a07a" strokeWidth="1.4" />
        <path d="M392 666 h118" stroke="#2b3238" strokeWidth="2.4" />
        <rect x="420" y="672" width="50" height="14" rx="1" fill="#fbfbf9" strokeWidth="1" />
        <path d="M426 679 h34" stroke="#56616a" strokeWidth="1.6" />
      </g>
    </g>
  )
}

/**
 * Armoire des huiles (zone 1300,300 – 1540,760) : vitrine haute à étagères de petits flacons
 * datés, plan de travail avec le porte-huiles (godets et huiloirs), tiroirs en bas.
 */
export function ArmoireHuiles() {
  const bottles = [
    ['#e0a94a', '#d9c49a', '#e0a94a', '#4a7fb0', '#d9c49a', '#c45a4a'],
    ['#4a7fb0', '#5d9a6e', '#e0a94a', '#d9c49a', '#4a7fb0', '#8a6bb0'],
    ['#d9c49a', '#c45a4a', '#5d9a6e', '#e0a94a', '#4a7fb0', '#d9c49a'],
  ]
  return (
    <g>
      {/* Bâti */}
      <rect x="1310" y="310" width="220" height="436" rx="3" fill="#c3cacf" strokeWidth="2.4" />
      {/* Vitrine haute */}
      <rect x="1322" y="322" width="196" height="232" fill="#e9eef0" strokeWidth="1.8" />
      {[396, 470].map((y) => (
        <rect key={y} x="1322" y={y} width="196" height="6" fill="#aab3ba" strokeWidth="1.2" />
      ))}
      <rect x="1322" y="548" width="196" height="6" fill="#aab3ba" strokeWidth="1.2" />
      {bottles.map((row, r) =>
        row.map((cap, i) => {
          const x = 1336 + i * 30
          const base = 396 + r * 74
          const tall = i % 2 ? 40 : 46
          return (
            <g key={`${r}-${i}`}>
              <rect x={x} y={base - tall} width="20" height={tall} rx="3" fill="#f6e7c2" fillOpacity="0.9" strokeWidth="1.4" />
              <rect x={x + 1} y={base - tall + 10} width="18" height={tall - 12} fill="#d9a44a" opacity="0.35" stroke="none" />
              <rect x={x + 3} y={base - tall - 10} width="14" height="10" rx="2" fill={cap} strokeWidth="1.2" />
              <rect x={x + 3} y={base - 22} width="14" height="8" fill="#fbfbf9" strokeWidth="0.8" />
            </g>
          )
        }),
      )}
      {/* Portes vitrées, reflets */}
      <path d="M1420 322 v232" strokeWidth="2" />
      <path d="M1340 340 L1372 330 M1438 344 L1478 330" stroke="#ffffff" strokeWidth="4" strokeOpacity="0.7" />
      <rect x="1410" y="430" width="6" height="30" rx="2" fill="#8a949b" strokeWidth="1" />
      <rect x="1424" y="430" width="6" height="30" rx="2" fill="#8a949b" strokeWidth="1" />
      {/* Plan de travail : porte-huiles à godets et huiloirs */}
      <rect x="1316" y="560" width="208" height="70" fill="#dde1e3" strokeWidth="1.6" />
      <ellipse cx="1420" cy="614" rx="64" ry="12" fill="#9aa4ab" strokeWidth="1.8" />
      {[1376, 1406, 1436, 1466].map((x, i) => (
        <g key={x}>
          <ellipse cx={x} cy="608" rx="11" ry="5" fill="#e9eef0" strokeWidth="1.4" />
          <ellipse cx={x} cy="608" rx="5" ry="2.2" fill={['#e0a94a', '#d9c49a', '#c45a4a', '#4a7fb0'][i]} stroke="none" />
        </g>
      ))}
      {[1390, 1420, 1450].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 604 L${x + 6 + i * 4} 570`} stroke="#9aa4ab" strokeWidth="1.4" />
          <rect x={x + 4 + i * 4} y="560" width="6" height="14" rx="2" transform={`rotate(10 ${x + 7 + i * 4} 567)`} fill={['#e0a94a', '#4a7fb0', '#c45a4a'][i]} strokeWidth="1" />
        </g>
      ))}
      {/* Tiroirs bas */}
      {[640, 692].map((y) => (
        <g key={y}>
          <rect x="1322" y={y} width="196" height="44" rx="2" fill="#d1d6d9" strokeWidth="1.6" />
          <rect x="1396" y={y + 18} width="48" height="8" rx="3" fill="#5b6670" strokeWidth="1" />
        </g>
      ))}
      <path d="M1310 746 h220" stroke={MA_LINE} strokeWidth="2.4" />
    </g>
  )
}
