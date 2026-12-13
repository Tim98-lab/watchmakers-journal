/**
 * Détails du poste de secours de l'arrière (juin 1916) : grande tente-salle aux lits de camp
 * faits, pendule de bureau accrochée au mât, caisses de pansements ouvertes. Aucun blessé,
 * aucune trace de soins : le poste attend. Repère 1600 × 1000 ; les dégradés `tr-ps-*` sont
 * définis par PosteSecoursScene.
 */

const CANVAS = '#d9d3c1'
const CANVAS_SHADE = '#b8b19d'
const RED = '#a8382c'
const SHEET = '#f2f0e8'

/** Croix rouge sur fond blanc, centrée en (cx, cy), de côté `s`. */
export function RedCross({ cx, cy, s, round = false }: { cx: number; cy: number; s: number; round?: boolean }) {
  const a = s * 0.13
  const b = s * 0.36
  return (
    <g>
      {round ? <circle cx={cx} cy={cy} r={s / 2} fill={SHEET} strokeWidth="1.6" /> : <rect x={cx - s / 2} y={cy - s / 2} width={s} height={s} fill={SHEET} strokeWidth="1.6" />}
      <path d={`M${cx - a} ${cy - b} h${2 * a} v${b - a} h${b - a} v${2 * a} h${a - b} v${b - a} h${-2 * a} v${a - b} h${a - b} v${-2 * a} h${b - a} Z`} fill={RED} strokeWidth="1" />
    </g>
  )
}

/** Lit de camp vu de flanc : cadre de bois, drap tiré, oreiller, couverture pliée au pied. */
function CampBed({ x, y, w }: { x: number; y: number; w: number }) {
  return (
    <g>
      <path d={`M${x + 10} ${y + 22} L${x + 24} ${y + 64} M${x + 24} ${y + 22} L${x + 10} ${y + 64} M${x + w - 24} ${y + 22} L${x + w - 10} ${y + 64} M${x + w - 10} ${y + 22} L${x + w - 24} ${y + 64}`} stroke="#6a5438" strokeWidth="3" />
      <rect x={x} y={y + 14} width={w} height="9" fill="#8a6f4a" strokeWidth="1.6" />
      <path d={`M${x + 2} ${y + 14} Q${x + w / 2} ${y + 4} ${x + w - 2} ${y + 14} Z`} fill={SHEET} strokeWidth="1.6" />
      <path d={`M${x} ${y + 14} h${w} v8 h${-w} Z`} fill={SHEET} strokeWidth="1.4" />
      <path d={`M${x + 4} ${y + 12} q12 -12 30 -6 q4 6 -2 8 Z`} fill="#ffffff" strokeWidth="1.4" />
      <rect x={x + w - 40} y={y + 6} width="36" height="16" rx="3" fill="#7e8286" strokeWidth="1.4" />
      <path d={`M${x + w - 40} ${y + 12} h36`} stroke="#5e6266" strokeWidth="1.2" />
    </g>
  )
}

/**
 * Grande tente-salle marquée de la croix rouge, un pan de paroi relevé sur deux lits de camp
 * faits ; derrière, une seconde tente (zone `tentes-croix` : 60–420 × 140–700).
 */
export function WardTents() {
  return (
    <g>
      {/* Seconde tente, en retrait */}
      <path d="M140 320 L180 156 L340 156 L380 320 Z" fill={CANVAS_SHADE} strokeWidth="1.8" />
      <path d="M180 156 L340 156" strokeWidth="2.6" />
      <RedCross cx={262} cy={196} s={40} round />
      {/* Haubans de la grande tente */}
      {[80, 150, 330, 400].map((x) => (
        <path key={x} d={`M${x < 240 ? x + 30 : x - 30} 330 L${x < 240 ? x - 10 : x + 10} 430`} strokeWidth="1" strokeOpacity="0.7" />
      ))}
      {/* Grande tente-salle vue de flanc : toit à deux pans, parois droites */}
      <path d="M72 420 L124 236 L398 236 L414 420 Z" fill={CANVAS} strokeWidth="2.4" />
      <path d="M124 236 L72 420 L102 420 L140 236 Z" fill={CANVAS_SHADE} stroke="none" opacity="0.7" />
      <path d="M124 236 H398" strokeWidth="3" />
      {[170, 220, 270, 320, 370].map((x) => (
        <path key={x} d={`M${x} 236 L${x - 22} 420`} strokeWidth="0.9" strokeOpacity="0.35" />
      ))}
      <RedCross cx={262} cy={326} s={70} />
      {/* Bord du toit à festons */}
      <path d="M72 420 q12 10 24 0 q12 10 24 0 q12 10 24 0 q12 10 24 0 q12 10 24 0 q12 10 24 0 q12 10 24 0 q12 10 24 0 q12 10 24 0 q12 10 24 0 q12 10 24 0 q12 10 24 0 q12 10 24 0 q12 10 24 0" fill={CANVAS} strokeWidth="1.6" />
      {/* Paroi : intérieur ouvert, pan relevé en rouleau */}
      <rect x="76" y="430" width="336" height="262" fill="#6e6658" strokeWidth="2.2" />
      <rect x="84" y="444" width="320" height="120" fill="#9a917e" stroke="none" opacity="0.7" />
      <path d="M84 564 H404" strokeWidth="1" strokeOpacity="0.4" />
      <rect x="72" y="424" width="344" height="20" rx="10" fill={CANVAS} strokeWidth="2" />
      <path d="M100 444 v14 M240 444 v14 M380 444 v14" strokeWidth="1.6" />
      {/* Mâts intérieurs */}
      <path d="M244 444 V692" stroke="#6a5438" strokeWidth="5" />
      {/* Sol de planches à l'intérieur */}
      <rect x="76" y="672" width="336" height="20" fill="#8d7a5a" strokeWidth="1.6" />
      <CampBed x={92} y={600} w={140} />
      <CampBed x={258} y={600} w={140} />
      {/* Caisse-chevet, cuvette émaillée, broc */}
      <rect x="226" y="640" width="30" height="34" fill="#8a6f4a" strokeWidth="1.4" />
      <path d="M228 640 q13 -10 26 0 Z" fill="#e8ebea" strokeWidth="1.2" />
      {/* Paroi avant en bas, attachée */}
      <path d="M72 692 H416" strokeWidth="2.4" />
    </g>
  )
}

/**
 * Pendule de bureau à cadran rond (« drop dial ») accrochée au mât (zone `pendule-poste` :
 * 700–880 × 150–330). La lentille du balancier bat dans la fenêtre du coffre.
 */
export function PostClock({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      {/* Sangle autour du mât */}
      <path d={`M${cx - 14} ${cy - 76} L${cx} ${cy - 62} L${cx + 14} ${cy - 76}`} fill="none" stroke="#5a4430" strokeWidth="3" />
      <rect x={cx - 16} y={cy - 84} width="32" height="10" rx="2" fill="#6a5438" strokeWidth="1.6" />
      {/* Coffre en goutte et fenêtre du balancier */}
      <path d={`M${cx - 34} ${cy + 30} L${cx + 34} ${cy + 30} L${cx + 26} ${cy + 84} Q${cx} ${cy + 96} ${cx - 26} ${cy + 84} Z`} fill="url(#tr-ps-wood)" strokeWidth="2.2" />
      <path d={`M${cx - 12} ${cy + 52} h24 v26 h-24 Z`} fill="#3c352c" strokeWidth="1.6" />
      <g className="scene-pendulum" style={{ transformOrigin: `${cx}px ${cy}px` }}>
        <path d={`M${cx} ${cy + 30} V${cy + 64}`} stroke="#9a8450" strokeWidth="1.6" />
        <circle cx={cx} cy={cy + 66} r="7" fill="url(#tr-ps-brass)" strokeWidth="1.2" />
      </g>
      <path d={`M${cx - 12} ${cy + 52} h24 v26 h-24 Z`} fill="#c8d4d6" fillOpacity="0.18" strokeWidth="1.6" />
      {/* Lunette de bois et cadran */}
      <circle cx={cx} cy={cy} r="62" fill="url(#tr-ps-wood)" strokeWidth="2.4" />
      <circle cx={cx} cy={cy} r="52" fill="#a8885a" strokeWidth="1.6" />
      <circle cx={cx} cy={cy} r="47" fill="#f2ecdc" strokeWidth="1.8" />
      {Array.from({ length: 60 }, (_, i) => i * 6).map((a) => (
        <line key={a} x1={cx} y1={cy - 45} x2={cx} y2={cy - (a % 30 === 0 ? 36 : 42)} transform={`rotate(${a} ${cx} ${cy})`} strokeWidth={a % 30 === 0 ? 2.6 : 0.8} />
      ))}
      <circle cx={cx} cy={cy} r="30" fill="none" strokeWidth="0.8" strokeOpacity="0.4" />
      {/* Neuf heures cinq */}
      <path d={`M${cx} ${cy} L${cx - 26} ${cy - 2}`} strokeWidth="4" />
      <path d={`M${cx} ${cy} L${cx + 18} ${cy - 34}`} strokeWidth="2.6" />
      <circle cx={cx} cy={cy} r="3.5" fill="#35302a" stroke="none" />
    </g>
  )
}

/** Rouleaux de pansement vus de face. */
function Rolls({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => i).map((i) => (
        <g key={i}>
          <circle cx={x + i * 26} cy={y} r="11" fill={SHEET} strokeWidth="1.4" />
          <circle cx={x + i * 26} cy={y} r="3.5" fill="#d6d2c4" strokeWidth="1" />
        </g>
      ))}
    </g>
  )
}

/** Flacons étiquetés : x, hauteur, teinte du verre. */
const BOTTLES: readonly (readonly [number, number, string])[] = [
  [1338, 62, '#6e5a3a'],
  [1366, 52, '#5a6e70'],
  [1392, 66, '#6e5a3a'],
  [1420, 46, '#7c7a6c'],
  [1446, 58, '#5a6e70'],
]

/**
 * Caisses de bois ouvertes, empilées (zone `armoire` : 1300–1540 × 300–800) : rouleaux de
 * pansement, attelles, flacons étiquetés ; le couvercle, appuyé contre la pile, porte
 * l'inventaire tenu au crayon.
 */
export function DressingCrates() {
  return (
    <g>
      <ellipse cx="1420" cy="800" rx="130" ry="10" fill="#2a2620" opacity="0.25" stroke="none" />
      {/* Couvercle appuyé, inventaire punaisé */}
      <path d="M1340 476 L1360 318 L1500 322 L1488 480 Z" fill="url(#tr-ps-wood-light)" strokeWidth="2.2" />
      <path d="M1356 360 L1494 364 M1350 420 L1490 424" strokeWidth="1" strokeOpacity="0.4" />
      <path d="M1374 338 L1478 342 L1472 452 L1366 448 Z" fill="#ece4cc" strokeWidth="1.8" />
      <path d="M1388 352 L1462 355" stroke="#5a5040" strokeWidth="2.4" />
      {[372, 386, 400, 414, 428].map((v, i) => (
        <g key={v} strokeWidth="1.1" strokeOpacity="0.65">
          <path d={`M${1386 - i * 0.3} ${v} L${1430} ${v + 1.5}`} />
          <path d={`M${1446} ${v + 2} L${1460} ${v + 2.4}`} />
        </g>
      ))}
      {[
        [1378, 342],
        [1474, 346],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="3" fill="#8a8a84" strokeWidth="1" />
      ))}
      {/* Caisse du haut : flacons */}
      <path d="M1320 480 H1500 V570 H1320 Z" fill="url(#tr-ps-wood)" strokeWidth="2.2" />
      <path d="M1330 488 H1490 V562 H1330 Z" fill="#4c4234" strokeWidth="1.4" />
      {BOTTLES.map(([x, h, c]) => (
        <g key={x}>
          <path d={`M${x - 9} 562 V${562 - h + 12} Q${x - 9} ${562 - h + 4} ${x - 4} ${562 - h + 2} V${562 - h - 6} H${x + 4} V${562 - h + 2} Q${x + 9} ${562 - h + 4} ${x + 9} ${562 - h + 12} V562 Z`} fill={c} strokeWidth="1.4" />
          <rect x={x - 4} y={562 - h - 10} width="8" height="5" fill="#d8cfb4" strokeWidth="1" />
          <rect x={x - 7} y={562 - h * 0.6} width="14" height="14" fill="#eee8d6" strokeWidth="1" />
          <path d={`M${x - 4} ${562 - h * 0.6 + 5} h8 M${x - 4} ${562 - h * 0.6 + 9} h6`} strokeWidth="0.7" strokeOpacity="0.6" />
        </g>
      ))}
      <rect x="1464" y="520" width="20" height="40" fill={SHEET} strokeWidth="1.2" />
      <path d="M1468 530 h12 M1468 538 h12" strokeWidth="0.8" strokeOpacity="0.5" />
      {/* Caisse du milieu : rouleaux de pansement */}
      <path d="M1310 570 H1520 V684 H1310 Z" fill="url(#tr-ps-wood)" strokeWidth="2.2" />
      <path d="M1320 580 H1510 V676 H1320 Z" fill="#4c4234" strokeWidth="1.4" />
      <Rolls x={1340} y={662} n={7} />
      <Rolls x={1353} y={640} n={6} />
      <Rolls x={1340} y={618} n={7} />
      <Rolls x={1366} y={596} n={3} />
      {/* Caisse du bas : attelles et paquets de pansements */}
      <path d="M1300 684 H1540 V800 H1300 Z" fill="url(#tr-ps-wood)" strokeWidth="2.4" />
      <path d="M1310 694 H1530 V792 H1310 Z" fill="#4c4234" strokeWidth="1.4" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={1318 + i * 2} y={772 - i * 13} width="120" height="11" rx="2" fill={i % 2 ? '#c4ad84' : '#b89f74'} strokeWidth="1.3" />
      ))}
      <path d="M1340 704 v80 M1400 704 v80" stroke="#e8e2d0" strokeWidth="3" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={1450 + (i % 2) * 6} y={754 - i * 28} width="72" height="26" fill="#e6dfca" strokeWidth="1.4" />
          <path d={`M${1486 + (i % 2) * 6} ${754 - i * 28} v26`} stroke={RED} strokeWidth="1.6" />
        </g>
      ))}
      {/* Planches et ferrures des caisses */}
      {[570, 684].map((v) => (
        <path key={v} d={`M1300 ${v} h240`} strokeWidth="2" />
      ))}
      <path d="M1306 726 h-6 M1306 756 h-6 M1534 726 h6" stroke="#5a5a56" strokeWidth="3" />
    </g>
  )
}
