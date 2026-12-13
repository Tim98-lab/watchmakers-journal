/**
 * Détails du cantonnement près d'Albert (juin 1916) : tentes coniques, tranchées d'exercice,
 * peupliers, clocher de la basilique d'Albert, table de campagne et caisse à munitions.
 * Repère 1600 × 1000 ; les dégradés `tr-ca-*` sont définis par CantonnementScene.
 * Facture de croquis d'artiste de guerre : traits gris-sépia, lavis éteints.
 */

/** Trait des décors de la Somme : gris-sépia sombre, jamais noir. */
export const SOMME_OUT = '#3a362f'
const OUT = SOMME_OUT

const CANVAS = '#d6d0bd'
const CANVAS_SHADE = '#b3ac98'
const KHAKI = '#857a55'
const SKIN = '#e2c4a2'

type Pt = readonly [number, number]

/**
 * Points régulièrement espacés le long d'une ligne brisée, décalés de `offset` vers la
 * normale « gauche » du parcours (vers le haut pour un segment orienté vers la droite).
 */
function alongPolyline(pts: readonly Pt[], step: number, offset: number): [number, number, number][] {
  const res: [number, number, number][] = []
  let prev: Pt | null = null
  for (const pt of pts) {
    if (!prev) {
      prev = pt
      continue
    }
    const [ax, ay] = prev
    const [bx, by] = pt
    prev = pt
    const len = Math.hypot(bx - ax, by - ay)
    const ux = (bx - ax) / len
    const uy = (by - ay) / len
    const angle = (Math.atan2(uy, ux) * 180) / Math.PI
    for (let d = step / 2; d < len; d += step) {
      res.push([ax + ux * d + uy * offset, ay + uy * d - ux * offset, angle])
    }
  }
  return res
}

const toPath = (pts: readonly Pt[]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ')

/* ------------------------------------------------------------------ */
/* Tentes coniques                                                      */
/* ------------------------------------------------------------------ */

/** Tente conique (« bell tent ») de toile, porte relevée, haubans et piquets. */
function BellTent({ cx, base, h, w }: { cx: number; base: number; h: number; w: number }) {
  const r = w / 2
  const top = base - h
  const wall = base - h * 0.1
  const body = `M${cx - r} ${base} L${cx - r + 2} ${wall} Q${cx - r * 0.55} ${base - h * 0.62} ${cx - 4} ${top} L${cx + 4} ${top} Q${cx + r * 0.55} ${base - h * 0.62} ${cx + r - 2} ${wall} L${cx + r} ${base} Z`
  const shade = `M${cx + 4} ${top} Q${cx + r * 0.55} ${base - h * 0.62} ${cx + r - 2} ${wall} L${cx + r} ${base} L${cx + r * 0.3} ${base} Q${cx + r * 0.2} ${base - h * 0.5} ${cx + 4} ${top} Z`
  const ropes = [0.72, 0.5, -0.5, -0.72]
  return (
    <g>
      {ropes.map((k) => (
        <g key={k}>
          <path d={`M${cx + r * k * 0.8} ${base - h * 0.42} L${cx + (r + 34) * Math.sign(k) + r * k * 0.4} ${base + 8}`} strokeWidth="1" strokeOpacity="0.7" />
          <path d={`M${cx + (r + 34) * Math.sign(k) + r * k * 0.4} ${base + 2} v10`} strokeWidth="2.4" />
        </g>
      ))}
      <path d={body} fill={CANVAS} strokeWidth="2.2" />
      <path d={shade} fill={CANVAS_SHADE} stroke="none" opacity="0.8" />
      <path d={`M${cx - r + 2} ${wall} Q${cx} ${wall + h * 0.05} ${cx + r - 2} ${wall}`} fill="none" strokeWidth="1.4" />
      {/* Coutures rayonnantes de la toile */}
      {[-0.6, -0.25, 0.25, 0.6].map((k) => (
        <path key={k} d={`M${cx} ${top} L${cx + r * k} ${wall + 2}`} strokeWidth="0.9" strokeOpacity="0.35" />
      ))}
      {/* Porte relevée : l'ombre de l'intérieur et le pan rabattu */}
      <path d={`M${cx - r * 0.3} ${base} L${cx - 2} ${base - h * 0.52} L${cx + r * 0.22} ${base} Z`} fill="#4d473c" strokeWidth="1.8" />
      <path d={`M${cx - 2} ${base - h * 0.52} L${cx + r * 0.22} ${base} L${cx + r * 0.42} ${base - h * 0.12} Z`} fill="#c9c2ad" strokeWidth="1.6" />
      <path d={`M${cx} ${top} v-16`} strokeWidth="3" />
      <circle cx={cx} cy={top - 18} r="3" fill="#8a7a5a" strokeWidth="1.2" />
    </g>
  )
}

/** Petit soldat assis, en croquis : il graisse son fusil, ou écrit sur ses genoux. */
function SeatedSoldier({ x, y, task, flip = false }: { x: number; y: number; task: 'fusil' | 'lettre'; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`} strokeWidth="1.6">
      {/* Caisse servant de siège */}
      <rect x="-18" y="-22" width="30" height="22" fill="#8b7656" />
      <path d="M-18 -11 h30" strokeOpacity="0.5" />
      {/* Jambes repliées, bandes molletières, brodequins */}
      <path d="M-6 -30 L18 -30 L22 -4 L14 -4 L10 -22 L-2 -22 Z" fill="#6a6044" />
      <path d="M14 -6 h12 l2 6 h-14 Z" fill="#3a2e26" />
      {/* Buste, penché en avant */}
      <path d="M-14 -64 Q-2 -70 8 -62 L10 -30 L-10 -28 Z" fill={KHAKI} />
      <circle cx="2" cy="-74" r="8" fill={SKIN} />
      <path d="M-8 -78 Q2 -88 12 -78 Z" fill="#6a6044" />
      <path d="M-8 -78 h22" strokeWidth="2.4" />
      {task === 'fusil' ? (
        <g>
          {/* Fusil en travers des genoux, un chiffon à la main */}
          <path d="M-30 -28 L46 -40" stroke="#6a4a30" strokeWidth="4" />
          <path d="M10 -34 L46 -40" stroke="#8a9096" strokeWidth="2" />
          <path d="M6 -56 L20 -38" stroke={KHAKI} strokeWidth="6" />
          <rect x="16" y="-44" width="8" height="6" fill="#ece8dc" strokeWidth="1" />
        </g>
      ) : (
        <g>
          {/* Carnet ouvert sur les genoux, crayon */}
          <path d="M4 -36 L24 -40 L26 -32 L6 -28 Z" fill="#ece6d2" />
          <path d="M4 -56 L14 -36" stroke={KHAKI} strokeWidth="6" />
          <path d="M14 -38 L20 -46" stroke="#8a6a3a" strokeWidth="1.6" />
        </g>
      )}
    </g>
  )
}

/** Pieds des trois fusils du faisceau, relatifs au sommet : dx, dy. */
const RIFLE_FEET: readonly Pt[] = [
  [-20, 0],
  [18, 2],
  [2, 6],
]

/** Faisceau de trois fusils, crosses au sol. */
function PiledArms({ x, y }: { x: number; y: number }) {
  return (
    <g strokeWidth="1.6">
      {RIFLE_FEET.map(([dx, dy]) => (
        <g key={dx}>
          <path d={`M${x + dx} ${y + dy} L${x} ${y - 58}`} stroke="#6a4a30" strokeWidth="3.6" />
          <path d={`M${x + dx * 0.45} ${y + dy * 0.45 - 32} L${x} ${y - 64}`} stroke="#8a9096" strokeWidth="1.6" />
        </g>
      ))}
    </g>
  )
}

/**
 * Rangée de tentes coniques du cantonnement (zone `tentes` : 80–520 × 160–520) ;
 * devant, deux hommes au repos et un faisceau de fusils.
 */
export function CampTents() {
  return (
    <g>
      <BellTent cx={478} base={446} h={178} w={86} />
      <BellTent cx={370} base={466} h={232} w={140} />
      <BellTent cx={196} base={494} h={300} w={196} />
      <PiledArms x={316} y={506} />
      <SeatedSoldier x={262} y={512} task="fusil" />
      <SeatedSoldier x={440} y={490} task="lettre" flip />
      {/* Linge à sécher sur une corde, entre deux tentes */}
      <path d="M290 404 Q330 414 352 408" fill="none" strokeWidth="1.2" />
      <path d="M302 406 h12 v18 h-12 Z M326 410 h10 v14 h-10 Z" fill="#d8d2c0" strokeWidth="1.2" />
    </g>
  )
}

/* ------------------------------------------------------------------ */
/* Tranchées d'exercice                                                 */
/* ------------------------------------------------------------------ */

/** Tracé en créneaux (pare-éclats et traverses) de la tranchée d'exercice. */
const TRENCH: readonly Pt[] = [
  [72, 692],
  [138, 692],
  [162, 738],
  [252, 738],
  [276, 692],
  [350, 692],
  [374, 738],
  [460, 738],
  [484, 692],
  [512, 692],
]

/** Boyau de communication qui part vers l'arrière (bas de l'image). */
const BOYAU: readonly Pt[] = [
  [214, 744],
  [204, 772],
  [222, 792],
]

/**
 * Tranchées d'exercice creusées dans la craie (zone `tranchees-exercice` : 60–520 × 600–800) :
 * déblais blancs, parapet de sacs à terre, caillebotis au fond, deux échelles. Vides.
 */
export function PracticeTrenches() {
  const d = toPath(TRENCH)
  const b = toPath(BOYAU)
  const bags = alongPolyline(TRENCH, 15, 30)
  const rear = alongPolyline(TRENCH, 22, -30).filter((_, i) => i % 2 === 0)
  return (
    <g>
      {/* Déblais de craie, très blancs sur la Somme */}
      <path d="M64 664 Q90 630 160 640 Q260 620 360 640 Q460 628 518 652 L518 770 Q470 796 380 786 Q260 800 150 788 Q80 790 64 760 Z" fill="#ddd7c6" strokeWidth="1.6" strokeOpacity="0.5" />
      <path d="M90 650 q20 -6 40 0 M300 636 q24 -6 48 0 M420 640 q16 -4 32 0 M110 780 q20 6 44 2 M380 780 q30 6 60 0" fill="none" strokeWidth="1" strokeOpacity="0.4" />
      {/* Le fossé, puis la paroi éclairée et le caillebotis */}
      <path d={d} fill="none" stroke="#4f483d" strokeWidth="36" strokeLinejoin="miter" strokeLinecap="butt" />
      <path d={b} fill="none" stroke="#4f483d" strokeWidth="24" strokeLinecap="butt" />
      <path d={d} transform="translate(0 -11)" fill="none" stroke="#a89e88" strokeWidth="12" strokeLinejoin="miter" strokeLinecap="butt" />
      <path d={d} transform="translate(0 7)" fill="none" stroke="#5f5240" strokeWidth="12" strokeLinejoin="miter" strokeLinecap="butt" />
      <path d={d} transform="translate(0 7)" fill="none" stroke="#9a8664" strokeWidth="11" strokeDasharray="4 5" strokeLinejoin="miter" strokeLinecap="butt" />
      <path d={b} transform="translate(0 3)" fill="none" stroke="#9a8664" strokeWidth="9" strokeDasharray="4 5" strokeLinecap="butt" />
      {/* Clayonnage des parois, en hachures */}
      <path d={d} transform="translate(0 -11)" fill="none" stroke={OUT} strokeWidth="12" strokeDasharray="1 7" strokeOpacity="0.45" strokeLinejoin="miter" strokeLinecap="butt" />
      {/* Parapet de sacs à terre, côté ennemi supposé (haut), et parados plus bas */}
      {bags.map(([x, y, a]) => (
        <rect key={`${x}-${y}`} x={x - 8} y={y - 5} width="16" height="10" rx="4" fill="#b7aa8a" strokeWidth="1.3" transform={`rotate(${a} ${x} ${y})`} />
      ))}
      {rear.map(([x, y, a]) => (
        <rect key={`${x}-${y}`} x={x - 8} y={y - 5} width="16" height="10" rx="4" fill="#a99c7e" strokeWidth="1.2" transform={`rotate(${a} ${x} ${y})`} />
      ))}
      {/* Deux échelles appuyées contre le parapet */}
      {[198, 410].map((x) => (
        <g key={x} stroke="#6a5438" strokeWidth="3">
          <path d={`M${x} 736 L${x - 6} 668 M${x + 16} 736 L${x + 10} 668`} />
          {[724, 710, 696, 682].map((v) => (
            <path key={v} d={`M${x - 1 - (736 - v) * 0.09} ${v} h16`} strokeWidth="2.2" />
          ))}
        </g>
      ))}
      {/* Piquet et planchette de repère, sans inscription */}
      <path d="M494 760 v-40" stroke="#6a5438" strokeWidth="3" />
      <rect x="480" y="716" width="30" height="14" fill="#c9bb98" strokeWidth="1.4" />
    </g>
  )
}

/* ------------------------------------------------------------------ */
/* Lointains : peupliers, poteaux télégraphiques, Albert               */
/* ------------------------------------------------------------------ */

/** Peuplier d'Italie, silhouette étroite. */
export function Poplar({ x, base, h }: { x: number; base: number; h: number }) {
  const w = h * 0.12
  return (
    <g>
      <path d={`M${x} ${base} V${base - h * 0.25}`} stroke="#5a5244" strokeWidth="3" />
      <path d={`M${x} ${base - h} Q${x + w * 1.1} ${base - h * 0.55} ${x + w * 0.7} ${base - h * 0.14} Q${x} ${base - h * 0.08} ${x - w * 0.7} ${base - h * 0.14} Q${x - w * 1.1} ${base - h * 0.55} ${x} ${base - h} Z`} fill="#848b7a" strokeWidth="1.4" />
      <path d={`M${x} ${base - h} Q${x + w * 1.1} ${base - h * 0.55} ${x + w * 0.7} ${base - h * 0.14} Q${x + w * 0.2} ${base - h * 0.12} ${x + 2} ${base - h * 0.4} Z`} fill="#6c7364" stroke="none" />
      {[0.3, 0.45, 0.6, 0.75].map((k) => (
        <path key={k} d={`M${x - w * 0.4} ${base - h * k} q${w * 0.4} -6 ${w * 0.8} 0`} fill="none" strokeWidth="0.9" strokeOpacity="0.4" />
      ))}
    </g>
  )
}

/** Poteau télégraphique à deux traverses. */
export function TelegraphPole({ x, base, h }: { x: number; base: number; h: number }) {
  return (
    <g stroke="#5a5244">
      <path d={`M${x} ${base} V${base - h}`} strokeWidth="2.6" />
      <path d={`M${x - h * 0.12} ${base - h + 6} h${h * 0.24} M${x - h * 0.1} ${base - h + 16} h${h * 0.2}`} strokeWidth="2" />
    </g>
  )
}

/** Maisons d'Albert autour de la basilique : x, largeur, hauteur. */
const ROOFS: readonly (readonly [number, number, number])[] = [
  [1300, 40, 30],
  [1338, 34, 40],
  [1508, 46, 36],
  [1552, 48, 26],
]

/**
 * Albert à l'horizon (zone `clocher-albert` : 1360–1560 × 120–520) : toits, nef éventrée et
 * haut clocher de la basilique Notre-Dame-de-Brebières, dont la statue dorée de la Vierge à
 * l'Enfant, frappée par un obus en janvier 1915, pend presque à l'horizontale au sommet du
 * dôme. Dessin simplifié, d'après les photographies et croquis de l'époque.
 */
export function AlbertBasilica() {
  return (
    <g>
      {/* Toits de la ville */}
      {ROOFS.map(([x, w, h]) => (
        <path key={x} d={`M${x} 476 V${476 - h + 10} L${x + w / 2} ${476 - h - 6} L${x + w} ${476 - h + 10} V476 Z`} fill="#a9a597" strokeWidth="1.3" strokeOpacity="0.8" />
      ))}
      {/* Nef de la basilique, toiture crevée (charpente à nu) */}
      <path d="M1372 478 V412 L1404 382 L1440 412 V478 Z" fill="#b2a998" strokeWidth="1.6" />
      <path d="M1384 400 L1404 382 L1420 396 L1410 404 L1398 396 Z" fill="#8f8676" strokeWidth="1" />
      <path d="M1392 404 v-8 M1400 398 v-10 M1408 396 v-8" strokeWidth="1" />
      {[1384, 1404, 1424].map((x) => (
        <path key={x} d={`M${x - 5} 470 v-28 q5 -8 10 0 v28`} fill="#7f786a" strokeWidth="1.1" />
      ))}
      {/* Tour carrée, contreforts */}
      <path d="M1442 480 V300 H1498 V480 Z" fill="#b8ae9c" strokeWidth="1.8" />
      <path d="M1442 480 V300 H1454 V480 Z" fill="#9e9584" stroke="none" />
      <path d="M1452 480 V306 M1488 480 V306" strokeWidth="1" strokeOpacity="0.5" />
      {[340, 380, 420].map((v) => (
        <path key={v} d={`M1442 ${v} h56`} strokeWidth="1" strokeOpacity="0.45" />
      ))}
      <path d="M1462 470 v-40 q8 -12 16 0 v40" fill="#6f685c" strokeWidth="1.2" />
      {/* Étage du beffroi, baies en plein cintre */}
      <path d="M1446 300 V244 H1494 V300 Z" fill="#c1b8a6" strokeWidth="1.8" />
      {[1452, 1466, 1480].map((x) => (
        <path key={x} d={`M${x} 294 v-30 q4 -7 8 0 v30 Z`} fill="#5e584e" strokeWidth="1" />
      ))}
      <path d="M1440 300 h60 M1442 244 h56" strokeWidth="2.4" />
      {/* Tambour et dôme */}
      <path d="M1454 244 V214 H1486 V244 Z" fill="#b8ae9c" strokeWidth="1.6" />
      <path d="M1450 214 Q1452 186 1470 182 Q1488 186 1490 214 Z" fill="#a2998a" strokeWidth="1.6" />
      <path d="M1460 212 Q1462 194 1470 186 M1480 212 Q1478 194 1470 186" fill="none" strokeWidth="0.9" strokeOpacity="0.5" />
      {/* La Vierge penchée : socle tordu, statue presque horizontale, l'Enfant tendu vers le bas */}
      <path d="M1466 184 L1470 172 L1476 176 L1472 186 Z" fill="#8a7a50" strokeWidth="1.2" />
      <g>
        <path d="M1472 172 Q1450 164 1424 170 Q1410 174 1402 182 Q1418 186 1440 184 Q1458 182 1474 180 Z" fill="url(#tr-ca-gilt)" strokeWidth="1.5" />
        <path d="M1460 170 Q1440 176 1420 176 M1450 182 q-10 -6 -22 -4" fill="none" strokeWidth="0.9" strokeOpacity="0.6" />
        <circle cx="1398" cy="180" r="7" fill="url(#tr-ca-gilt)" strokeWidth="1.4" />
        {/* Bras tendus et l'Enfant */}
        <path d="M1404 176 L1384 184 M1406 184 L1386 190" stroke="#a88a40" strokeWidth="3" />
        <path d="M1386 178 Q1376 180 1372 190 Q1378 198 1388 194 Q1392 186 1386 178 Z" fill="url(#tr-ca-gilt)" strokeWidth="1.3" />
        <circle cx="1370" cy="194" r="4.4" fill="url(#tr-ca-gilt)" strokeWidth="1.1" />
      </g>
    </g>
  )
}

/* ------------------------------------------------------------------ */
/* Premiers plans : table de campagne, caisse à munitions              */
/* ------------------------------------------------------------------ */

/**
 * Table pliante de campagne (zone `rapport-observateur` : 700–880 × 600–700) : la copie du
 * rapport au crayon, tenue par un caillou, un crayon et un quart de fer-blanc.
 */
export function FieldTable() {
  return (
    <g>
      <ellipse cx="790" cy="700" rx="96" ry="8" fill="#2a2620" opacity="0.25" stroke="none" />
      {/* Pieds en X */}
      <path d="M722 648 L766 698 M766 648 L722 698 M814 648 L858 698 M858 648 L814 698" stroke="#6a5438" strokeWidth="5" />
      <circle cx="744" cy="673" r="3" fill="#8a8a84" strokeWidth="1" />
      <circle cx="836" cy="673" r="3" fill="#8a8a84" strokeWidth="1" />
      {/* Plateau vu un peu de haut */}
      <path d="M716 616 L866 616 L876 644 L706 644 Z" fill="#a88c62" strokeWidth="2.2" />
      <path d="M706 644 L876 644 L876 652 L706 652 Z" fill="#7c6444" strokeWidth="2" />
      <path d="M740 620 L732 642 M800 620 V642 M850 620 L858 642" strokeWidth="0.9" strokeOpacity="0.35" />
      {/* Le rapport : feuille de carnet de messages, lignes au crayon */}
      <path d="M744 610 L818 606 L828 638 L738 642 Z" fill="#ece4cc" strokeWidth="1.8" />
      <path d="M748 616 L816 612" stroke="#a07a4a" strokeWidth="2" strokeOpacity="0.7" />
      {[621, 627, 633].map((v, i) => (
        <path key={v} d={`M${750 - i} ${v} L${804 + i * 3} ${v - 3}`} strokeWidth="1.1" strokeOpacity="0.6" />
      ))}
      <path d="M752 638 q10 -4 20 0" fill="none" strokeWidth="1.1" />
      <ellipse cx="814" cy="634" rx="9" ry="5" fill="#8f8a80" strokeWidth="1.4" />
      {/* Crayon et quart */}
      <path d="M832 630 L860 620" stroke="#b8923e" strokeWidth="3.4" />
      <path d="M860 620 L866 618" stroke={OUT} strokeWidth="1.6" />
      <path d="M718 606 h18 v18 q-9 5 -18 0 Z" fill="#9a9c98" strokeWidth="1.6" />
      <path d="M736 610 q8 2 0 10" fill="none" strokeWidth="1.6" />
    </g>
  )
}

/**
 * Caisse à munitions vide, couvercle remis (zone `carnet-pike` : 1180–1340 × 600–700) ;
 * dessus, le carnet noir du sergent-major et son crayon.
 */
export function AmmoCrate() {
  return (
    <g>
      <ellipse cx="1262" cy="700" rx="84" ry="7" fill="#2a2620" opacity="0.25" stroke="none" />
      {/* Corps de la caisse, planches et ferrures */}
      <path d="M1196 640 L1316 640 L1316 698 L1196 698 Z" fill="#8f7550" strokeWidth="2.2" />
      <path d="M1316 640 L1334 628 L1334 684 L1316 698 Z" fill="#735c3e" strokeWidth="2.2" />
      <path d="M1196 659 h120 M1196 678 h120" strokeWidth="1" strokeOpacity="0.5" />
      <path d="M1206 640 v58 M1306 640 v58" stroke="#5a5a56" strokeWidth="3" />
      {/* Poignée de corde */}
      <path d="M1320 652 q8 10 0 20" fill="none" stroke="#b8a676" strokeWidth="2.6" />
      {/* Marquage au pochoir : la flèche du War Department et des traits illisibles */}
      <path d="M1232 676 v-16 M1224 668 l8 -8 l8 8" fill="none" stroke="#3a3630" strokeWidth="2.4" strokeOpacity="0.7" />
      <path d="M1252 664 h34 M1252 674 h22" stroke="#3a3630" strokeWidth="2.4" strokeOpacity="0.55" />
      {/* Couvercle */}
      <path d="M1192 632 L1314 632 L1336 620 L1214 620 Z" fill="#a8895e" strokeWidth="2" />
      <path d="M1192 632 L1314 632 L1314 642 L1192 642 Z" fill="#8a6f4a" strokeWidth="2" />
      {/* Carnet noir, tranche claire, signet, crayon */}
      <path d="M1236 626 L1282 626 L1296 614 L1250 614 Z" fill="#e8e0c8" strokeWidth="1.4" />
      <path d="M1234 622 L1280 622 L1294 610 L1248 610 Z" fill="#26231f" strokeWidth="1.8" />
      <path d="M1234 622 L1280 622 L1282 626 L1236 626 Z" fill="#e8e0c8" strokeWidth="1.2" />
      <path d="M1264 622 L1260 634" stroke="#8a3a2c" strokeWidth="2.4" />
      <path d="M1274 610 L1266 622" stroke="#5a564e" strokeWidth="1.6" />
      <path d="M1290 626 L1324 618" stroke="#b8923e" strokeWidth="3.2" />
      <path d="M1324 618 L1330 617" stroke={OUT} strokeWidth="1.6" />
    </g>
  )
}
