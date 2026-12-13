/**
 * Détails de l'atelier Breguet, répartis en plans pour que BreguetScene les intercale au bon
 * niveau, et dessin aquarellé du régulateur à tourbillon (repris dans le dossier de brevet).
 * Repère 1600 × 1000 ; les dégradés `bre-*` sont définis par BreguetScene.
 */

/** Trait du décor parisien : gris-bleu sombre, jamais noir. */
export const PARIS_OUT = '#39404f'
const OUT = PARIS_OUT

/** Encre et lavis du dessin : bleu d'acier, ocre de laiton. */
const WASH_STEEL = '#8fa6c4'
const WASH_BRASS = '#e6cf8a'
const DRAW = '#4a4e66'

/**
 * Dessin du régulateur à tourbillon, à la manière d'une planche aquarellée : vue en plan
 * (roue fixe, cage tournante à trois bras portant l'échappement et le balancier) et
 * élévation de la cage. Rendu simplifié, sans légende lisible. Centré en (cx, cy), ~180 × 170.
 */
export function CageDrawing({ cx, cy, scale = 1 }: { cx: number; cy: number; scale?: number }) {
  const teeth = Array.from({ length: 48 }, (_, i) => i * 7.5)
  const escape = Array.from({ length: 15 }, (_, i) => i * 24)
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`} stroke={DRAW} fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* Vue en plan : roue fixe dentée */}
      <circle cx="-14" cy="-16" r="66" fill={WASH_BRASS} fillOpacity="0.45" strokeWidth="1.4" />
      {teeth.map((a) => (
        <path key={a} d="M-14 -82 v-4" strokeWidth="1.1" transform={`rotate(${a} -14 -16)`} />
      ))}
      <circle cx="-14" cy="-16" r="56" fill="#f4f1e6" strokeWidth="1.1" />
      {/* Cage : trois bras d'acier bleui autour de l'axe */}
      <circle cx="-14" cy="-16" r="50" fill={WASH_STEEL} fillOpacity="0.28" strokeWidth="1.4" strokeDasharray="5 3" />
      {[0, 120, 240].map((a) => (
        <path key={a} d="M-14 -16 L-14 -64 M-20 -62 h12" stroke="#3c5a8a" strokeWidth="3.4" transform={`rotate(${a + 30} -14 -16)`} />
      ))}
      {/* Balancier et spiral */}
      <circle cx="-14" cy="-16" r="30" fill={WASH_BRASS} fillOpacity="0.5" strokeWidth="2.4" />
      <path d="M-14 -46 V14 M-40 -1 L12 -31" strokeWidth="1.4" />
      <path d="M-14 -16 m-3 0 a3 3 0 1 1 6 0 a6 6 0 1 1 -12 0 a9 9 0 1 1 18 0 a12 12 0 1 1 -24 0" stroke="#2e4a7a" strokeWidth="1.1" />
      <circle cx="-14" cy="-16" r="3" fill={DRAW} />
      {/* Roue d'échappement et ancre, portées par la cage */}
      <circle cx="22" cy="20" r="11" fill={WASH_STEEL} fillOpacity="0.6" strokeWidth="1.2" />
      {escape.map((a) => (
        <path key={a} d="M22 9 l2 -3" strokeWidth="1" transform={`rotate(${a} 22 20)`} />
      ))}
      <path d="M8 8 L18 2 L28 8 M18 2 L6 -6" stroke="#3c5a8a" strokeWidth="2" />
      {/* Flèche de rotation de la cage */}
      <path d="M44 -66 A62 62 0 0 1 52 -36" stroke="#a0402e" strokeWidth="1.4" />
      <path d="M52 -36 l-7 -3 M52 -36 l2 -7" stroke="#a0402e" strokeWidth="1.4" />
      {/* Élévation de la cage, à droite */}
      <g transform="translate(70 0)">
        <rect x="-4" y="-62" width="22" height="4" fill="#3c5a8a" fillOpacity="0.5" strokeWidth="1.1" />
        <rect x="-4" y="-18" width="22" height="4" fill="#3c5a8a" fillOpacity="0.5" strokeWidth="1.1" />
        <path d="M-2 -58 v40 M16 -58 v40 M7 -70 v66" strokeWidth="1.2" />
        <rect x="-2" y="-42" width="18" height="4" fill={WASH_BRASS} strokeWidth="1" />
        <path d="M2 -4 h10 v6 h-10 Z" fill={WASH_BRASS} strokeWidth="1" />
      </g>
      {/* Traits de cote et lignes d'écriture, illisibles */}
      <path d="M-80 66 H52 M-80 62 v8 M52 62 v8" strokeWidth="0.9" />
      <path d="M-76 78 q20 -3 40 0 t40 0 M-20 86 q18 -3 36 0 t36 0" strokeWidth="0.9" strokeOpacity="0.55" />
    </g>
  )
}

/** Petits tiroirs de fournitures : rangées × colonnes. */
const DRAWER_ROWS = [0, 1, 2]
const DRAWER_COLS = [0, 1, 2, 3, 4, 5, 6, 7, 8]

/** Registres anciens rangés sur les tablettes de droite : x, largeur, hauteur, teinte. */
const LEDGERS: readonly (readonly [number, number, number, string])[] = [
  [1196, 22, 92, '#5e3a2a'],
  [1220, 26, 98, '#3f4d5e'],
  [1248, 20, 88, '#6a4a2e'],
  [1270, 28, 100, '#4a3a30'],
  [1300, 22, 94, '#3f4d5e'],
  [1324, 24, 86, '#5e3a2a'],
  [1350, 26, 96, '#6a4a2e'],
]

/**
 * Mur du fond : corniche à denticules, pilastres à chapiteaux dorés, casier à tiroirs,
 * tablette aux cloches de verre, râtelier d'outils, registres, établi du fond et son compagnon.
 */
export function BreguetWall() {
  const dentils = Array.from({ length: 100 }, (_, i) => i * 16)
  return (
    <g>
      {/* Corniche et frise à denticules, filet doré */}
      <rect width="1600" height="48" fill="#ece8dc" strokeWidth="2" />
      <rect y="48" width="1600" height="22" fill="#dcdcd2" strokeWidth="2" />
      {dentils.map((x) => (
        <rect key={x} x={x + 3} y="50" width="9" height="12" fill="#efece2" strokeWidth="1" />
      ))}
      <rect y="70" width="1600" height="6" fill="url(#bre-gilt)" strokeWidth="1.5" />

      {/* Pilastres cannelés */}
      {[548, 1400].map((x) => (
        <g key={x}>
          <rect x={x} y="96" width="30" height="464" fill="#ece8dc" strokeWidth="2" />
          {[8, 15, 22].map((d) => (
            <line key={d} x1={x + d} y1="110" x2={x + d} y2="546" strokeWidth="1.2" strokeOpacity="0.4" />
          ))}
          <path d={`M${x - 8} 96 h46 v-12 h-46 Z`} fill="url(#bre-gilt)" strokeWidth="1.8" />
          <circle cx={x - 2} cy="90" r="6" fill="url(#bre-gilt)" strokeWidth="1.4" />
          <circle cx={x + 32} cy="90" r="6" fill="url(#bre-gilt)" strokeWidth="1.4" />
          <rect x={x - 6} y="548" width="42" height="12" fill="#dcdcd2" strokeWidth="1.8" />
        </g>
      ))}

      {/* Casier à fournitures, petits tiroirs à boutons de laiton */}
      <g>
        <rect x="606" y="104" width="552" height="138" rx="3" fill="url(#bre-acajou)" strokeWidth="2.5" />
        <rect x="598" y="96" width="568" height="12" rx="2" fill="#a06a44" strokeWidth="2" />
        {DRAWER_ROWS.flatMap((r) =>
          DRAWER_COLS.map((c) => (
            <g key={`${r}-${c}`}>
              <rect x={616 + c * 60} y={114 + r * 41} width="52" height="34" rx="2" fill="#ffffff" fillOpacity="0.07" strokeWidth="1.6" />
              <rect x={632 + c * 60} y={120 + r * 41} width="20" height="8" fill="#efe9da" strokeWidth="0.8" />
              <circle cx={642 + c * 60} cy={138 + r * 41} r="3.2" fill="url(#bre-brass)" strokeWidth="0.9" />
            </g>
          )),
        )}
      </g>

      {/* Tablette : cloches de verre sur des mouvements en cours, boîtes */}
      <g>
        <rect x="600" y="298" width="560" height="12" rx="2" fill="#a06a44" strokeWidth="2" />
        {[630, 1130].map((x) => (
          <path key={x} d={`M${x} 310 v24 l18 -24`} fill="none" strokeWidth="3" />
        ))}
        {[668, 760, 1046].map((x, i) => (
          <g key={x}>
            <ellipse cx={x} cy="292" rx="24" ry="5" fill="url(#bre-brass)" strokeWidth="1.5" />
            <circle cx={x} cy="284" r={10 + i * 2} fill="url(#bre-brass)" strokeWidth="1.2" />
            <path d={`M${x - 26} 296 L${x - 26} 266 Q${x} 246 ${x + 26} 266 L${x + 26} 296`} fill="#e8f0f4" fillOpacity="0.35" strokeWidth="1.8" />
            <path d={`M${x - 16} 284 L${x - 16} 268`} stroke="#ffffff" strokeWidth="2.4" strokeOpacity="0.7" />
          </g>
        ))}
        {[
          [820, 54, 30, '#c8c2ae'],
          [880, 40, 40, '#aeb4b2'],
          [926, 64, 26, '#c8c2ae'],
          [996, 30, 34, '#9aa6ae'],
        ].map(([x, w, h, fill]) => (
          <rect key={x} x={x} y={298 - Number(h)} width={w} height={h} rx="2" fill={String(fill)} strokeWidth="1.6" />
        ))}
      </g>

      {/* Râtelier d'outils : limes, pinces, tournevis, compas */}
      <g>
        <rect x="610" y="352" width="540" height="12" rx="2" fill="#a06a44" strokeWidth="2" />
        {Array.from({ length: 18 }, (_, i) => 628 + i * 29).map((x, i) => {
          const kind = i % 3
          return (
            <g key={x}>
              <circle cx={x} cy="360" r="2.4" fill="url(#bre-brass)" strokeWidth="0.8" />
              {kind === 0 && <path d={`M${x} 364 v26 M${x - 3} 390 h6 v40 h-6 Z`} fill="#7e8a94" strokeWidth="1.4" />}
              {kind === 1 && <path d={`M${x - 6} 364 L${x} 420 L${x + 6} 364`} fill="none" stroke="#6e7a84" strokeWidth="2.4" />}
              {kind === 2 && <path d={`M${x} 364 v18 M${x - 4} 382 h8 v14 h-8 Z M${x} 396 v30`} fill="#a06a44" strokeWidth="1.4" />}
            </g>
          )
        })}
      </g>

      {/* Patère : chapeau rond, redingote et canne du maître */}
      <g transform="translate(-4 14)">
        <rect x="300" y="404" width="90" height="10" rx="3" fill="#a06a44" strokeWidth="1.8" />
        <circle cx="318" cy="420" r="4.5" fill="url(#bre-brass)" strokeWidth="1.2" />
        <circle cx="372" cy="420" r="4.5" fill="url(#bre-brass)" strokeWidth="1.2" />
        <path d="M318 424 Q296 440 300 500 L304 548 L340 548 L338 490 Q336 440 318 424 Z" fill="#4a5568" strokeWidth="2.2" />
        <path d="M318 430 L322 546" strokeWidth="1.2" strokeOpacity="0.5" />
        <path d="M356 400 L358 368 Q372 362 388 368 L390 400 Z" fill="#2e2a2a" strokeWidth="2" />
        <path d="M346 403 Q372 392 400 403 Q372 410 346 403 Z" fill="#2e2a2a" strokeWidth="2" />
        <path d="M358 394 h30" stroke="#8a7a5a" strokeWidth="2.4" />
        <path d="M384 424 L392 552" stroke="#5a3c24" strokeWidth="4" />
        <circle cx="384" cy="422" r="5" fill="url(#bre-gilt)" strokeWidth="1.2" />
      </g>

      {/* Registres anciens, sur deux tablettes */}
      <g>
        {[222, 352].map((y) => (
          <rect key={y} x="1186" y={y} width="200" height="10" rx="2" fill="#a06a44" strokeWidth="2" />
        ))}
        {LEDGERS.map(([x, w, h, fill]) => (
          <g key={x}>
            <rect x={x} y={222 - h} width={w} height={h} rx="2" fill={fill} strokeWidth="1.6" />
            <path d={`M${x + 2} ${222 - h + 14} h${w - 4} M${x + 2} ${222 - 14} h${w - 4}`} stroke="#d8c27a" strokeWidth="1.4" />
          </g>
        ))}
        {LEDGERS.slice(0, 5).map(([x, w, h, fill]) => (
          <g key={x}>
            <rect x={x + 8} y={352 - h + 8} width={w} height={h - 8} rx="2" fill={fill} strokeWidth="1.6" />
            <path d={`M${x + 10} ${352 - h + 20} h${w - 4}`} stroke="#d8c27a" strokeWidth="1.4" />
          </g>
        ))}
        <path d="M1352 352 L1378 270 L1384 272 L1360 352 Z" fill="#3f4d5e" strokeWidth="1.6" />
      </g>
    </g>
  )
}

/**
 * Établi du fond, le long du mur, et un compagnon vu de dos, penché sur son ouvrage :
 * les rangées d'établis de la maison.
 */
export function BreguetBackBench() {
  return (
    <g>
      <rect x="580" y="536" width="840" height="14" rx="2" fill="#b98a5e" strokeWidth="2.2" />
      <rect x="590" y="550" width="820" height="56" fill="url(#bre-acajou)" strokeWidth="2.2" />
      {[600, 806, 1012, 1218].map((x) => (
        <g key={x}>
          <rect x={x} y="558" width="190" height="40" rx="2" fill="none" strokeWidth="1.6" strokeOpacity="0.6" />
          <circle cx={x + 95} cy="578" r="4" fill="url(#bre-brass)" strokeWidth="1" />
        </g>
      ))}
      {[596, 1396].map((x) => (
        <rect key={x} x={x} y="606" width="16" height="86" fill="#7a4a30" strokeWidth="2" />
      ))}
      {/* Tour à pivoter et petit étau sur l'établi du fond */}
      <rect x="620" y="514" width="70" height="22" rx="2" fill="#7e8a94" strokeWidth="1.8" />
      <path d="M632 514 v-14 h10 v14 M668 514 v-14 h10 v14" fill="url(#bre-steel)" strokeWidth="1.5" />
      <rect x="1300" y="510" width="34" height="26" fill="#6e7a84" strokeWidth="1.6" />
      <path d="M1296 510 h42 M1317 510 v-12" strokeWidth="3" />

      {/* Tabouret vide */}
      <path d="M760 612 L752 690 M800 612 L808 690" stroke="#7a4a30" strokeWidth="6" />
      <ellipse cx="780" cy="610" rx="34" ry="8" fill="#a8764c" strokeWidth="2" />

      {/* Compagnon vu de dos, assis */}
      <g>
        <path d="M1066 616 L1058 690 M1118 616 L1126 690" stroke="#7a4a30" strokeWidth="6" />
        <ellipse cx="1092" cy="612" rx="38" ry="9" fill="#a8764c" strokeWidth="2" />
        <path d="M1048 604 Q1044 520 1060 488 Q1092 470 1124 488 Q1140 520 1136 604 Z" fill="#5a6474" strokeWidth="2.5" />
        <path d="M1092 486 V600" strokeWidth="1.4" strokeOpacity="0.5" />
        <path d="M1050 500 Q1030 520 1040 540 L1056 532 Z M1134 500 Q1150 520 1144 540 L1128 532 Z" fill="#5a6474" strokeWidth="2" />
        <path d="M1078 474 h28 v16 h-28 Z" fill="#f4efe2" strokeWidth="1.8" />
        <ellipse cx="1092" cy="452" rx="24" ry="27" fill="#6a4a32" strokeWidth="2.5" />
        <path d="M1074 440 q8 -10 18 -4 q8 -8 16 2" fill="none" strokeWidth="1.4" strokeOpacity="0.6" />
        <ellipse cx="1068" cy="456" rx="4" ry="7" fill="#efcfae" strokeWidth="1.5" />
      </g>
    </g>
  )
}

/** Régulateur de l'atelier, caisse d'acajou clair et bronzes dorés ; son balancier bat la seconde. */
export function BreguetRegulator() {
  return (
    <g>
      <ellipse cx="1500" cy="902" rx="86" ry="11" fill="#1a2230" opacity="0.35" stroke="none" filter="url(#bre-blur)" />
      <path d="M1436 186 L1500 148 L1564 186 Z" fill="url(#bre-acajou)" strokeWidth="2.5" />
      <circle cx="1500" cy="140" r="9" fill="url(#bre-gilt)" strokeWidth="1.6" />
      <rect x="1440" y="186" width="120" height="112" rx="3" fill="url(#bre-acajou)" strokeWidth="2.5" />
      <circle cx="1500" cy="242" r="44" fill="url(#bre-gilt)" strokeWidth="2.2" />
      <circle cx="1500" cy="242" r="38" fill="#f7f3e8" strokeWidth="1.8" />
      {Array.from({ length: 60 }, (_, i) => i * 6).map((a) => (
        <line key={a} x1="1500" y1="206" x2="1500" y2={a % 30 === 0 ? 213 : 209} transform={`rotate(${a} 1500 242)`} strokeWidth={a % 30 === 0 ? 2 : 0.8} />
      ))}
      <circle cx="1500" cy="226" r="10" fill="none" strokeWidth="1" />
      <path d="M1500 242 L1500 212 M1500 242 L1518 254" stroke="#2e4a7a" strokeWidth="2.4" />
      <circle cx="1500" cy="242" r="3" fill={OUT} />
      <rect x="1456" y="298" width="88" height="470" fill="url(#bre-acajou)" strokeWidth="2.5" />
      <rect x="1472" y="316" width="56" height="430" rx="4" fill="#2a2f3a" strokeWidth="2" />
      <g className="scene-pendulum" style={{ transformOrigin: '1500px 318px' }}>
        <line x1="1500" y1="318" x2="1500" y2="680" stroke="#c9ced2" strokeWidth="3" />
        <circle cx="1500" cy="694" r="17" fill="url(#bre-gilt)" strokeWidth="2" />
      </g>
      <path d="M1478 322 L1478 740" stroke="#ffffff" strokeWidth="3" strokeOpacity="0.25" />
      <rect x="1446" y="768" width="108" height="124" rx="3" fill="url(#bre-acajou)" strokeWidth="2.5" />
      <path d="M1470 800 h60 M1470 860 h60" stroke="url(#bre-gilt)" strokeWidth="3" />
      <ellipse cx="1500" cy="830" rx="16" ry="10" fill="url(#bre-gilt)" strokeWidth="1.5" />
    </g>
  )
}
