/**
 * Objets examinables de l'atelier Dufresne pour AtelierScene (repère 1600 × 1000). Chaque objet
 * est dessiné à l'intérieur de sa zone tactile (adventure.ts). Les dégradés `tr-at-*` sont
 * définis par AtelierScene. Fiction : l'atelier et ses objets sont inventés, du type des
 * montres de tranchée documentées (anses en fil, cadran luminescent, grille de protection).
 */

const OUT = '#3a332b'
const SILVER = '#c3c6c2'
const LUME = '#d8dcb4'

/** Montre de poche ouverte, posée à plat (cadran émail, aiguilles), centre (cx, cy). */
function PocketWatch({ cx, cy, r, gold = false, open = false }: { cx: number; cy: number; r: number; gold?: boolean; open?: boolean }) {
  return (
    <g>
      <rect x={cx - 3} y={cy - r - 7} width="6" height="6" rx="1.5" fill={gold ? 'url(#tr-at-gold)' : SILVER} strokeWidth="1.2" />
      <circle cx={cx} cy={cy - r - 9} r="3.5" fill="none" stroke={gold ? '#a88a4a' : '#9a9e9c'} strokeWidth="1.8" />
      <circle cx={cx} cy={cy} r={r} fill={gold ? 'url(#tr-at-gold)' : SILVER} strokeWidth="1.8" />
      {open ? (
        <g>
          <circle cx={cx} cy={cy} r={r * 0.78} fill="#b89a5a" strokeWidth="1.2" />
          <circle cx={cx - r * 0.25} cy={cy - r * 0.1} r={r * 0.3} fill="#d9c68e" strokeWidth="1" />
          <path d={`M${cx - r * 0.25} ${cy - r * 0.1} m-${r * 0.3} 0 h${r * 0.6}`} strokeWidth="0.8" />
          <circle cx={cx + r * 0.35} cy={cy + r * 0.3} r={r * 0.15} fill="#8e2f2a" strokeWidth="0.6" />
        </g>
      ) : (
        <g>
          <circle cx={cx} cy={cy} r={r * 0.8} fill="#f1ede0" strokeWidth="1.1" />
          <path d={`M${cx} ${cy} L${cx} ${cy - r * 0.6} M${cx} ${cy} L${cx + r * 0.42} ${cy + r * 0.12}`} strokeWidth="1.3" />
          <circle cx={cx} cy={cy + r * 0.4} r={r * 0.18} fill="none" strokeWidth="0.7" strokeOpacity="0.6" />
        </g>
      )}
    </g>
  )
}

/**
 * Montre de tranchée, cadran noir à chiffres et aiguilles luminescents, anses de fil soudées
 * à 3 h et 9 h, couronne à 12 h, bracelet de cuir. `guard` ajoute la grille ajourée à charnière.
 */
export function TrenchWatch({ cx, cy, r, gold = false, guard = true, strap = 70 }: { cx: number; cy: number; r: number; gold?: boolean; guard?: boolean; strap?: number }) {
  const caseFill = gold ? 'url(#tr-at-gold)' : 'url(#tr-at-silver)'
  const wire = gold ? '#a88a4a' : '#9a9e9c'
  const id = gold ? 'tr-at-clip-gold' : 'tr-at-clip-silver'
  return (
    <g>
      {/* Bracelet de cuir, passé dans les anses */}
      <path d={`M${cx - r - strap} ${cy - r * 0.42} L${cx - r} ${cy - r * 0.42} L${cx - r} ${cy + r * 0.42} L${cx - r - strap} ${cy + r * 0.42} Z`} fill="url(#tr-at-leather)" strokeWidth="1.8" />
      <path d={`M${cx + r} ${cy - r * 0.42} L${cx + r + strap} ${cy - r * 0.42} L${cx + r + strap} ${cy + r * 0.42} L${cx + r} ${cy + r * 0.42} Z`} fill="url(#tr-at-leather)" strokeWidth="1.8" />
      <path d={`M${cx - r - strap + 6} ${cy - r * 0.3} L${cx - r - 4} ${cy - r * 0.3} M${cx + r + 4} ${cy - r * 0.3} L${cx + r + strap - 6} ${cy - r * 0.3}`} stroke="#c9b08a" strokeWidth="0.9" strokeDasharray="3 3" />
      {/* Boucle et trous */}
      <rect x={cx + r + strap * 0.55} y={cy - r * 0.55} width={r * 0.4} height={r * 1.1} rx="2" fill="none" stroke={wire} strokeWidth="2.2" />
      {[0.25, 0.4, 0.55].map((f) => (
        <circle key={f} cx={cx - r - strap * f} cy={cy} r="1.6" fill="#2e2118" stroke="none" />
      ))}
      {/* Anses en fil soudées */}
      <path d={`M${cx - r * 0.85} ${cy - r * 0.5} L${cx - r - 6} ${cy - r * 0.5} L${cx - r - 6} ${cy + r * 0.5} L${cx - r * 0.85} ${cy + r * 0.5}`} fill="none" stroke={wire} strokeWidth="2.4" />
      <path d={`M${cx + r * 0.85} ${cy - r * 0.5} L${cx + r + 6} ${cy - r * 0.5} L${cx + r + 6} ${cy + r * 0.5} L${cx + r * 0.85} ${cy + r * 0.5}`} fill="none" stroke={wire} strokeWidth="2.4" />
      {/* Couronne et pendant à 12 h */}
      <rect x={cx - r * 0.14} y={cy - r - r * 0.22} width={r * 0.28} height={r * 0.24} fill={caseFill} strokeWidth="1.4" />
      <rect x={cx - r * 0.2} y={cy - r - r * 0.42} width={r * 0.4} height={r * 0.22} rx="2" fill={caseFill} strokeWidth="1.4" />
      {/* Boîtier et cadran noir luminescent */}
      <circle cx={cx} cy={cy} r={r} fill={caseFill} strokeWidth="2" />
      <circle cx={cx} cy={cy} r={r * 0.84} fill="#22211f" strokeWidth="1.2" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((h) => {
        const a = (h * Math.PI) / 6
        const big = h % 3 === 0
        return <circle key={h} cx={cx + Math.sin(a) * r * 0.66} cy={cy - Math.cos(a) * r * 0.66} r={big ? r * 0.09 : r * 0.05} fill={LUME} stroke="none" />
      })}
      <path d={`M${cx} ${cy} L${cx + r * 0.3} ${cy - r * 0.3} M${cx} ${cy} L${cx - r * 0.12} ${cy - r * 0.58}`} stroke={LUME} strokeWidth={Math.max(1.6, r * 0.09)} />
      <circle cx={cx} cy={cy} r={r * 0.06} fill={LUME} stroke="none" />
      <circle cx={cx} cy={cy + r * 0.42} r={r * 0.16} fill="none" stroke="#6d6c64" strokeWidth="0.8" />
      {guard && (
        <g>
          <clipPath id={id}>
            <circle cx={cx} cy={cy} r={r * 0.86} />
          </clipPath>
          {/* Grille ajourée : anneau, rayons et barreaux croisés, charnière à 6 h */}
          <g clipPath={`url(#${id})`} stroke={gold ? '#c8a85e' : '#d6d9d4'} strokeWidth={Math.max(1.2, r * 0.045)} fill="none">
            <circle cx={cx} cy={cy} r={r * 0.36} />
            {[-0.55, 0.55].map((f) => (
              <g key={f}>
                <line x1={cx + f * r} y1={cy - r} x2={cx + f * r} y2={cy + r} />
                <line x1={cx - r} y1={cy + f * r} x2={cx + r} y2={cy + f * r} />
              </g>
            ))}
          </g>
          <circle cx={cx} cy={cy} r={r * 0.86} fill="none" stroke={gold ? '#c8a85e' : '#d6d9d4'} strokeWidth={Math.max(2, r * 0.1)} />
          <circle cx={cx} cy={cy} r={r * 0.92} fill="none" stroke={OUT} strokeWidth="1" />
          <rect x={cx - r * 0.18} y={cy + r * 0.84} width={r * 0.36} height={r * 0.16} rx="1.5" fill={caseFill} strokeWidth="1" />
        </g>
      )}
    </g>
  )
}

/** Vitrine d'acajou (zone 60–300 × 120–700) : montres d'occasion, chaînes, montre de tranchée en or. */
export function Vitrine() {
  const shelves = [268, 400, 520]
  return (
    <g stroke={OUT}>
      <defs>
        <clipPath id="tr-at-vitrine-glass">
          <rect x="84" y="164" width="192" height="378" />
        </clipPath>
      </defs>
      <ellipse cx="180" cy="900" rx="140" ry="12" fill="#1e1b18" opacity="0.35" stroke="none" />
      {/* Fronton et corps */}
      <path d="M64 160 L72 128 L288 128 L296 160 Z" fill="url(#tr-at-wood)" strokeWidth="2.5" />
      <rect x="70" y="150" width="220" height="400" fill="url(#tr-at-wood)" strokeWidth="2.5" />
      <rect x="84" y="164" width="192" height="378" fill="#3c362e" strokeWidth="2" />
      <g clipPath="url(#tr-at-vitrine-glass)">
        <rect x="84" y="164" width="192" height="378" fill="url(#tr-at-velvet)" stroke="none" />
        {/* Étagères de verre */}
        {shelves.map((y) => (
          <g key={y}>
            <rect x="84" y={y} width="192" height="6" fill="#b9c0bc" fillOpacity="0.7" strokeWidth="1.2" />
            <rect x="84" y={y + 6} width="192" height="8" fill="#1e1b18" opacity="0.25" stroke="none" />
          </g>
        ))}
        {/* Rayon haut : trois montres de poche sur leurs chevalets */}
        {[116, 180, 244].map((x, i) => (
          <g key={x}>
            <path d={`M${x - 10} 268 L${x} 236 L${x + 10} 268`} fill="none" stroke="#6a5a44" strokeWidth="2" />
            <PocketWatch cx={x} cy={236} r={18} gold={i === 1} />
            <rect x={x - 9} y="252" width="18" height="9" fill="#efe9d8" strokeWidth="0.8" />
            <line x1={x - 5} y1="256" x2={x + 5} y2="256" strokeWidth="0.8" strokeOpacity="0.6" />
          </g>
        ))}
        {/* Rayon du milieu : la montre de tranchée en or sur son coussin, chaînes de part et d'autre */}
        <path d="M150 400 Q148 382 160 378 L200 378 Q212 382 210 400 Z" fill="#5c4a48" strokeWidth="1.6" />
        <g transform="translate(180 352)">
          <TrenchWatch cx={0} cy={0} r={19} gold strap={24} />
        </g>
        <path d="M94 330 Q104 380 118 330 Q126 300 134 330 Q138 372 144 396" fill="none" stroke="#b89a5a" strokeWidth="2.2" strokeDasharray="3 2" />
        <path d="M266 330 Q256 378 244 332 Q236 304 228 334 Q224 372 218 396" fill="none" stroke="#a9aca8" strokeWidth="2.2" strokeDasharray="3 2" />
        <circle cx="94" cy="330" r="4" fill="none" stroke="#b89a5a" strokeWidth="2" />
        <circle cx="266" cy="330" r="4" fill="none" stroke="#a9aca8" strokeWidth="2" />
        {/* Rayon bas : montres couchées, chaîne enroulée */}
        <PocketWatch cx={112} cy={496} r={16} open />
        <PocketWatch cx={168} cy={500} r={14} />
        <path d="M200 514 q10 -16 22 -4 q12 12 24 -2 q10 -12 18 2" fill="none" stroke="#b89a5a" strokeWidth="2.4" strokeDasharray="3 2" />
        <PocketWatch cx={236} cy={490} r={15} gold />
        {/* Reflets du verre */}
        <path d="M100 164 L150 164 L84 300 L84 220 Z M210 164 L232 164 L120 542 L100 542 Z" fill="#ffffff" opacity="0.12" stroke="none" />
      </g>
      {/* Montants */}
      <rect x="84" y="164" width="192" height="378" fill="none" strokeWidth="2" />
      <line x1="180" y1="164" x2="180" y2="542" stroke="#5a3e2a" strokeWidth="4" />
      <circle cx="186" cy="460" r="3" fill="#a8915a" strokeWidth="1" />
      {/* Soubassement à tiroirs */}
      <rect x="66" y="548" width="228" height="12" fill="url(#tr-at-wood)" strokeWidth="2.2" />
      <rect x="72" y="560" width="216" height="330" fill="url(#tr-at-wood)" strokeWidth="2.5" />
      {[574, 634].map((y) => (
        <g key={y}>
          <rect x="84" y={y} width="192" height="50" fill="none" strokeWidth="1.8" />
          <circle cx="180" cy={y + 25} r="4" fill="#a8915a" strokeWidth="1" />
        </g>
      ))}
      <rect x="84" y="696" width="192" height="180" fill="none" strokeWidth="1.6" strokeOpacity="0.6" />
      <rect x="64" y="884" width="232" height="12" fill="#3e2c20" strokeWidth="2" />
    </g>
  )
}

/** Réclame découpée dans un journal anglais (zone 420–620 × 170–400). */
export function Publicite() {
  return (
    <g stroke={OUT} transform="rotate(-2 520 286)">
      <path d="M440 188 L600 186 L602 388 L590 384 L576 390 L560 385 L540 390 L520 384 L500 389 L478 384 L458 390 L442 386 Z" fill="#e6dfc8" strokeWidth="1.8" />
      <path d="M440 188 L600 186 L602 388" fill="none" stroke="#b8ad90" strokeWidth="3" strokeOpacity="0.5" />
      {/* Épingles */}
      <circle cx="452" cy="196" r="4" fill="#8e8a82" strokeWidth="1" />
      <circle cx="588" cy="195" r="4" fill="#8e8a82" strokeWidth="1" />
      <g fill="#2e2a26" stroke="none" fontFamily="'Cormorant Garamond', Georgia, serif" textAnchor="middle">
        {/* Titre repris de la publicité Mappin & Webb de 1915 (dossier : campaign-1915). */}
        <text x="520" y="214" fontSize="11" letterSpacing="1">MAPPIN &amp; WEBB</text>
        <text x="520" y="238" fontSize="17" fontWeight="700" fontStyle="italic" letterSpacing="0.5">Mappin’s Famed</text>
        <text x="520" y="262" fontSize="19" fontWeight="700" letterSpacing="0.5">‘Campaign’</text>
        <text x="520" y="279" fontSize="15" fontWeight="700" letterSpacing="2">Watch</text>
      </g>
      <line x1="452" y1="284" x2="588" y2="284" strokeWidth="1" />
      {/* Gravure : la montre au poignet, sur son bracelet */}
      <path d="M492 290 L548 290 L548 380 L492 380 Z" fill="none" strokeWidth="0.8" strokeOpacity="0.5" />
      <path d="M512 292 L528 292 L528 378 L512 378 Z" fill="url(#eng-hatch)" strokeWidth="1.4" />
      <circle cx="520" cy="334" r="17" fill="#efe9d6" strokeWidth="2" />
      <circle cx="520" cy="334" r="13" fill="none" strokeWidth="1" />
      <path d="M520 334 v-9 M520 334 l6 4" strokeWidth="1.6" />
      <rect x="517" y="313" width="6" height="4" fill="#efe9d6" strokeWidth="1" />
      {/* Colonnes de texte illisibles */}
      {[298, 308, 318, 328, 338, 348, 358, 368].map((y) => (
        <g key={y} strokeWidth="1.4" strokeOpacity="0.5">
          <line x1="452" y1={y} x2="486" y2={y} />
          <line x1="554" y1={y} x2="590" y2={y} />
        </g>
      ))}
    </g>
  )
}

/**
 * Établi (zone 560–880 × 560–670) : petites montres de poche à transformer, fils coupés pour
 * les anses, fer à souder sur son support, pot de peinture luminescente et grille neuve.
 */
export function Etabli() {
  return (
    <g stroke={OUT}>
      <ellipse cx="720" cy="902" rx="190" ry="12" fill="#1e1b18" opacity="0.35" stroke="none" />
      {/* Plateau et casiers à tiroirs */}
      <rect x="548" y="628" width="344" height="16" fill="url(#tr-at-wood)" strokeWidth="2.5" />
      <rect x="556" y="644" width="328" height="248" fill="url(#tr-at-wood)" strokeWidth="2.5" />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3, 4].map((c) => (
          <g key={`${r}-${c}`}>
            <rect x={566 + c * 62} y={652 + r * 34} width="56" height="28" fill="#5e4532" strokeWidth="1.5" />
            <circle cx={594 + c * 62} cy={666 + r * 34} r="2.6" fill="#a8915a" strokeWidth="0.8" />
          </g>
        )),
      )}
      <rect x="566" y="790" width="308" height="94" fill="none" strokeWidth="1.6" strokeOpacity="0.6" />
      {/* Tapis de travail */}
      <path d="M568 628 L586 604 L852 604 L872 628 Z" fill="#6d7466" strokeWidth="2" />
      {/* Trois montres de poche en attente */}
      <g transform="translate(0 -2)">
        <PocketWatch cx={606} cy={604} r={15} />
        <PocketWatch cx={646} cy={610} r={13} open />
        <PocketWatch cx={684} cy={602} r={14} />
      </g>
      {/* Fils coupés à longueur, pliés en anse */}
      <g fill="none" stroke="#d0d2cc" strokeWidth="2.2">
        <path d="M708 620 l0 -10 l14 0 l0 10" />
        <path d="M712 600 l16 0" />
        <path d="M726 616 l0 -10 l14 0 l0 10" />
        <path d="M716 592 l18 -2" />
      </g>
      {/* Grille neuve, brillante */}
      <g>
        <circle cx="764" cy="600" r="16" fill="none" stroke="#e6e8e2" strokeWidth="3" />
        <circle cx="764" cy="600" r="8" fill="none" stroke="#e6e8e2" strokeWidth="2" />
        <path d="M748 600 h32 M764 584 v32 M753 589 l22 22 M775 589 l-22 22" stroke="#e6e8e2" strokeWidth="1.8" />
        <circle cx="764" cy="600" r="17.5" fill="none" strokeWidth="0.8" />
        <circle cx="756" cy="590" r="2.5" fill="#ffffff" stroke="none" className="scene-star" />
      </g>
      {/* Pot de peinture luminescente, pinceau fin */}
      <path d="M792 624 L794 596 L816 596 L818 624 Z" fill="#cfd2c4" fillOpacity="0.85" strokeWidth="1.8" />
      <path d="M795 608 L815 608 L817 624 L793 624 Z" fill={LUME} stroke="none" />
      <ellipse cx="805" cy="596" rx="11" ry="3" fill="#e2e4d8" strokeWidth="1.4" />
      <path d="M806 600 L822 568" stroke="#7a5c3c" strokeWidth="2.4" />
      <path d="M805 602 l1 -4" stroke={LUME} strokeWidth="2" />
      {/* Fer à souder sur son support */}
      <path d="M836 622 L842 600 M868 622 L862 600" stroke="#5a5a56" strokeWidth="2.4" />
      <path d="M826 606 L878 590" stroke="#6a6a66" strokeWidth="3" />
      <path d="M826 606 l-12 4 l-4 -6 l12 -4 Z" fill="#a8683e" strokeWidth="1.6" />
      <path d="M854 598 l24 -8 l4 8 l-24 8 Z" fill="#6e4a2e" strokeWidth="1.6" />
    </g>
  )
}

/** Comptoir et montre de Hale, posée sur un tapis de feutre (zone 900–1040 × 560–670). */
export function MontreHale() {
  return (
    <g stroke={OUT}>
      <ellipse cx="985" cy="902" rx="110" ry="12" fill="#1e1b18" opacity="0.35" stroke="none" />
      {/* Comptoir */}
      <rect x="892" y="632" width="186" height="16" fill="url(#tr-at-wood)" strokeWidth="2.5" />
      <rect x="900" y="648" width="170" height="244" fill="url(#tr-at-wood)" strokeWidth="2.5" />
      <rect x="914" y="664" width="142" height="100" fill="none" strokeWidth="1.8" />
      <rect x="914" y="778" width="142" height="100" fill="none" strokeWidth="1.8" />
      {/* Tapis de feutre */}
      <path d="M906 632 L918 610 L1024 610 L1036 632 Z" fill="#4d5a52" strokeWidth="2" />
      {/* La montre du lieutenant, grille rabattue sur le verre */}
      <TrenchWatch cx={970} cy={603} r={30} strap={32} />
      <circle cx="956" cy="580" r="2.5" fill="#ffffff" stroke="none" className="scene-star" />
    </g>
  )
}

/** Guéridon et lettre du front, pliée en trois (zone 1360–1540 × 560–680). */
export function Lettre() {
  return (
    <g stroke={OUT}>
      <ellipse cx="1450" cy="902" rx="90" ry="11" fill="#1e1b18" opacity="0.35" stroke="none" />
      <path d="M1450 820 Q1416 850 1392 896 M1450 820 Q1484 850 1508 896 M1450 820 L1450 900" fill="none" stroke="#4e3828" strokeWidth="8" />
      <rect x="1443" y="660" width="14" height="164" fill="url(#tr-at-wood)" strokeWidth="2" />
      <path d="M1366 640 L1366 656 A84 28 0 0 0 1534 656 L1534 640" fill="#4e3828" strokeWidth="2" />
      <ellipse cx="1450" cy="640" rx="84" ry="28" fill="url(#tr-at-wood)" strokeWidth="2.2" />
      {/* Enveloppe, timbre */}
      <path d="M1460 618 L1522 616 L1528 646 L1466 650 Z" fill="#d9d0b8" strokeWidth="1.6" />
      <path d="M1508 620 l12 0 l1 10 l-12 0 Z" fill="#a0675a" strokeWidth="1" />
      <path d="M1474 628 h30 M1476 636 h24" stroke="#3e4a6a" strokeWidth="1.1" strokeOpacity="0.6" />
      {/* La lettre : une feuille dépliée à plat, ses deux plis, quatre lignes et une signature */}
      <path d="M1390 656 L1402 616 L1482 618 L1474 660 Z" fill="#efe9d8" strokeWidth="1.8" />
      <path d="M1398 629 L1479 631 M1394 643 L1477 646" stroke="#b8ad92" strokeWidth="1.3" />
      {[622, 627, 635, 640].map((y, i) => (
        <path key={y} d={`M${1408 - i * 1.5} ${y} q8 -2 15 0 t15 0 t15 0 t15 0`} fill="none" stroke="#3e4a6a" strokeWidth="1.2" strokeOpacity="0.8" />
      ))}
      <path d="M1436 653 q5 -6 10 -2 q4 3 7 -2 q4 -3 9 1" fill="none" stroke="#3e4a6a" strokeWidth="1.4" />
    </g>
  )
}
