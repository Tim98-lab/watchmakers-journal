/**
 * Éléments du laboratoire d'électronique horlogère de Suwa (fin décembre 1969), en coordonnées
 * absolues du décor 1600 × 1000. Chaque objet interactif reste dans sa zone tactile
 * (adventure.ts) : schéma du diviseur (300–560 × 180–420), oscilloscope (560–780 × 520–680),
 * résonateur sous la loupe (820–960 × 580–690), fenêtre sur le lac (1240–1540 × 140–520).
 * Instruments génériques de l'époque, sans marque ni affichage numérique.
 */

export const OUT = '#2b2824'
export const STEEL = '#7d8a8c'
export const STEEL_D = '#596468'
export const OCHRE = '#c9973f'
export const TEAL = '#2f6f73'
export const ORANGE = '#c2582b'
export const IVORY = '#efe8d8'
const BLUE = '#2c4f8a'
const MONO = "'IBM Plex Mono', 'Courier New', monospace"
const MINCHO = "'Hiragino Mincho ProN', 'Yu Mincho', 'MS Mincho', serif"

/** Sinusoïde de période 40 (unités du décor) : la classe `scene-trace` la décale d'une période. */
function sine(x0: number, x1: number, cy: number, amp: number) {
  const pts: string[] = []
  for (let x = x0; x <= x1; x += 2) pts.push(`${x} ${(cy - amp * Math.sin(((x - x0) / 40) * 2 * Math.PI)).toFixed(1)}`)
  return `M${pts.join(' L')}`
}

/**
 * Schéma du diviseur punaisé au mur, tirage diazo à traits bleus : à gauche le quartz et
 * « 8192 Hz », une chaîne de cases « ÷2 » dont les étages intermédiaires sont élidés (« · · · »,
 * pour ne pas donner le compte), à droite « 1 Hz » et le symbole du moteur.
 */
export function SchemaDiviseur() {
  const row1 = [362, 400, 438, 476]
  const row2 = [376, 414]
  const box = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="28" height="22" fill="#f4f6f6" stroke={BLUE} strokeWidth="1.6" />
      <text x={x + 14} y={y + 15.5} textAnchor="middle" fontSize="11" fill={BLUE} stroke="none" fontFamily={MONO} fontWeight="700">
        ÷2
      </text>
    </g>
  )
  return (
    <g>
      <rect x="314" y="194" width="240" height="220" fill="#1c1916" opacity="0.15" stroke="none" />
      <rect x="310" y="190" width="240" height="220" fill="#eef0ee" strokeWidth="1.6" />
      <path d="M302 186 l26 8 l-4 12 l-26 -8 Z M532 186 l26 -6 l3 12 l-26 6 Z" fill={OCHRE} opacity="0.55" strokeWidth="0.8" />
      <text x="324" y="214" fontSize="13" fill={BLUE} stroke="none" fontFamily={MINCHO}>
        分周回路
      </text>
      <text x="536" y="214" textAnchor="end" fontSize="9" fill={BLUE} stroke="none" fontFamily={MONO}>
        No. 7
      </text>
      <path d="M318 222 H542" stroke={BLUE} strokeWidth="0.8" />
      {/* Quartz : lame entre deux électrodes */}
      <g stroke={BLUE} strokeWidth="1.8" fill="none">
        <path d="M326 266 V292 M346 266 V292" />
        <rect x="330" y="270" width="12" height="18" fill="#f4f6f6" />
        <path d="M346 279 H362" />
      </g>
      <text x="318" y="256" fontSize="13" fill={BLUE} stroke="none" fontFamily={MONO} fontWeight="700">
        8192 Hz
      </text>
      {row1.map((x) => box(x, 268))}
      <path d="M390 279 H400 M428 279 H438 M466 279 H476" stroke={BLUE} strokeWidth="1.6" />
      {/* Étages élidés */}
      <path d="M504 279 H528 V318 H348 V351 H376" fill="none" stroke={BLUE} strokeWidth="1.6" strokeDasharray="5 4" />
      <rect x="410" y="308" width="56" height="20" fill="#eef0ee" stroke="none" />
      <text x="438" y="323" textAnchor="middle" fontSize="16" fill={BLUE} stroke="none" fontFamily={MONO} fontWeight="700">
        · · ·
      </text>
      {row2.map((x) => box(x, 340))}
      <path d="M404 351 H414 M442 351 H500" stroke={BLUE} strokeWidth="1.6" />
      <path d="M494 347 L502 351 L494 355" fill="none" stroke={BLUE} strokeWidth="1.6" />
      <circle cx="516" cy="351" r="13" fill="#f4f6f6" stroke={BLUE} strokeWidth="1.8" />
      <text x="516" y="356" textAnchor="middle" fontSize="13" fill={BLUE} stroke="none" fontFamily={MONO} fontWeight="700">
        M
      </text>
      <text x="472" y="342" textAnchor="middle" fontSize="13" fill={BLUE} stroke="none" fontFamily={MONO} fontWeight="700">
        1 Hz
      </text>
      {/* Cartouche du dessin */}
      <rect x="456" y="378" width="88" height="26" fill="none" stroke={BLUE} strokeWidth="1" />
      <path d="M456 391 H544 M500 378 V404" stroke={BLUE} strokeWidth="0.8" />
      <path d="M322 388 h90 M322 398 h70" stroke={BLUE} strokeWidth="0.8" strokeOpacity="0.6" />
    </g>
  )
}

/**
 * Oscilloscope cathodique sur l'établi : coffret gris-bleu à poignée, écran rond à réticule,
 * trace verte sinusoïdale (la vibration du quartz entretenue par son circuit), boutons et prises.
 */
export function Oscilloscope() {
  return (
    <g>
      <defs>
        <clipPath id="qz-la-screen">
          <rect x="602" y="560" width="82" height="92" rx="10" />
        </clipPath>
      </defs>
      <ellipse cx="670" cy="686" rx="104" ry="6" fill="#1c1916" opacity="0.25" stroke="none" />
      <path d="M612 530 V516 H730 V530" fill="none" stroke="#3d4446" strokeWidth="5" />
      <rect x="574" y="528" width="194" height="156" rx="6" fill="#5f7680" strokeWidth="2.4" />
      <rect x="582" y="538" width="178" height="138" rx="3" fill="#d6d0bc" strokeWidth="1.6" />
      <rect x="594" y="550" width="98" height="114" rx="14" fill="#1c1e1e" strokeWidth="2" />
      <rect x="602" y="560" width="82" height="92" rx="10" fill="#143027" strokeWidth="1" />
      <g clipPath="url(#qz-la-screen)">
        {[575, 590, 606, 621, 636].map((y) => (
          <line key={y} x1="602" y1={y} x2="684" y2={y} stroke="#2f5a48" strokeWidth={y === 606 ? 1.4 : 0.8} />
        ))}
        {[614, 628, 643, 657, 671].map((x) => (
          <line key={x} x1={x} y1="560" x2={x} y2="652" stroke="#2f5a48" strokeWidth={x === 643 ? 1.4 : 0.8} />
        ))}
        <g className="scene-trace">
          <path d={sine(602, 730, 606, 22)} fill="none" stroke="#8fe08a" strokeWidth="6" strokeOpacity="0.25" />
          <path d={sine(602, 730, 606, 22)} fill="none" stroke="#b8f5a8" strokeWidth="2" />
        </g>
      </g>
      <path d="M606 566 Q620 560 640 562" fill="none" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="2" />
      {/* Commandes */}
      {(
        [
          [716, 568],
          [742, 568],
          [716, 600],
          [742, 600],
        ] as const
      ).map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="10" fill="#26292b" strokeWidth="1.4" />
          <line x1={x} y1={y} x2={x + 4} y2={y - 7} stroke={IVORY} strokeWidth="1.6" />
        </g>
      ))}
      <rect x="708" y="622" width="14" height="8" rx="2" fill={ORANGE} strokeWidth="1" />
      <circle cx="716" cy="648" r="6" fill="#c4c7c6" strokeWidth="1.2" />
      <circle cx="742" cy="648" r="6" fill="#c4c7c6" strokeWidth="1.2" />
      <text x="708" y="664" fontSize="7" fill={OUT} stroke="none" fontFamily={MONO}>
        CH1
      </text>
      {/* Câble de sonde jusqu'à la plaque d'essai */}
      <path d="M742 654 Q750 690 700 692 Q600 694 540 680" fill="none" stroke="#26292b" strokeWidth="3" />
    </g>
  )
}

/**
 * Résonateur sous la loupe : loupe ronde sur pied à bras, au-dessus d'une coupelle de céramique
 * où repose une capsule métallique minuscule à deux fils ; dans la lentille, la capsule grossie
 * laisse deviner l'éclat de cristal taillé.
 */
export function ResonateurLoupe() {
  const lx = 872
  const ly = 620
  return (
    <g>
      <ellipse cx="890" cy="684" rx="54" ry="7" fill="#3a3f42" strokeWidth="1.6" />
      <rect x="926" y="596" width="7" height="86" fill="#7d8287" strokeWidth="1.4" />
      <path d="M929 604 L896 614" stroke="#7d8287" strokeWidth="5" />
      <circle cx="929" cy="603" r="5" fill="#4a4f52" strokeWidth="1.2" />
      {/* Coupelle et capsule réelle */}
      <ellipse cx={lx} cy="676" rx="24" ry="5" fill="#f2f0ea" strokeWidth="1.2" />
      <rect x="868" y="663" width="8" height="12" rx="3" fill="#c4c7c6" strokeWidth="1" />
      <path d="M870 675 l-4 6 M874 675 l4 6" strokeWidth="0.8" />
      {/* Lentille : capsule grossie, cristal entrevu */}
      <circle cx={lx} cy={ly} r="26" fill="#d8ecea" strokeWidth="1" />
      <rect x="860" y="598" width="24" height="34" rx="9" fill="#c4c7c6" strokeWidth="1.4" />
      <rect x="865" y="603" width="14" height="24" rx="6" fill="#e6f0f2" strokeWidth="0.8" />
      <path d="M869 606 L875 606 L874 624 L870 624 Z" fill="#bcd6dc" strokeWidth="0.8" />
      <path d="M866 632 V644 M878 632 V644" strokeWidth="1.4" />
      <circle cx={lx} cy={ly} r="26" fill="#ffffff" opacity="0.15" stroke="none" />
      <path d="M856 604 A20 20 0 0 1 870 597" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeOpacity="0.8" />
      <circle cx={lx} cy={ly} r="27" fill="none" stroke="#4a4f52" strokeWidth="5" />
    </g>
  )
}

/**
 * Fenêtre à châssis d'acier sur le lac Suwa en hiver : ciel pâle, montagnes enneigées, coteaux
 * de conifères, rive lointaine et ses toits, plaques de glace sur le lac.
 */
export function FenetreSuwa() {
  return (
    <g>
      <defs>
        <clipPath id="qz-la-view">
          <rect x="1252" y="152" width="276" height="356" />
        </clipPath>
        <linearGradient id="qz-la-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b9c9d0" />
          <stop offset="1" stopColor="#e4e8e4" />
        </linearGradient>
      </defs>
      <rect x="1240" y="140" width="300" height="380" fill={STEEL_D} strokeWidth="2.4" />
      <g clipPath="url(#qz-la-view)">
        <rect x="1252" y="152" width="276" height="356" fill="url(#qz-la-sky)" stroke="none" />
        {/* Chaîne enneigée */}
        <path d="M1252 330 L1300 262 L1330 290 L1378 226 L1420 280 L1452 250 L1500 300 L1528 280 L1528 380 L1252 380 Z" fill="#8a9aa4" strokeWidth="1.4" />
        <path d="M1286 282 L1300 262 L1314 280 L1306 276 L1298 286 Z M1360 250 L1378 226 L1398 252 L1388 246 L1378 256 L1368 246 Z M1440 262 L1452 250 L1468 268 L1458 264 L1450 272 Z" fill="#f6f6f2" strokeWidth="1" />
        {/* Coteaux de conifères */}
        <path d="M1252 380 Q1320 336 1400 364 Q1460 340 1528 360 L1528 420 L1252 420 Z" fill="#4c5d58" strokeWidth="1.4" />
        {[1270, 1296, 1330, 1362, 1420, 1452, 1490, 1514].map((x, i) => (
          <path key={x} d={`M${x} ${390 - (i % 3) * 6} l8 -22 l8 22 Z`} fill="#3a4a46" strokeWidth="0.8" />
        ))}
        {/* Rive, toits, lac et glace */}
        <rect x="1252" y="414" width="276" height="12" fill="#c9c6b8" strokeWidth="1" />
        {[1270, 1300, 1342, 1470, 1500].map((x) => (
          <path key={x} d={`M${x} 418 l10 -8 l10 8 Z`} fill="#6a5a50" strokeWidth="0.8" />
        ))}
        <rect x="1252" y="426" width="276" height="82" fill="#8aa3a8" stroke="none" />
        <path d="M1280 450 h70 l-10 10 h-60 Z M1400 470 h90 l-14 12 h-70 Z M1300 494 h50 l-8 8 h-40 Z" fill="#dfe6e6" stroke="none" />
        <path d="M1260 440 h40 M1440 446 h50 M1350 486 h30" stroke="#b8cdd0" strokeWidth="2" />
      </g>
      {/* Meneaux d'acier et neige sur l'appui extérieur */}
      <path d="M1390 152 V508 M1252 330 H1528" stroke={STEEL_D} strokeWidth="8" />
      <rect x="1252" y="152" width="276" height="356" fill="none" strokeWidth="1.6" />
      <path d="M1254 326 h134 M1394 326 h132 M1254 504 h134 M1394 504 h132" stroke="#f6f6f2" strokeWidth="4" />
      <rect x="1232" y="514" width="316" height="14" fill="#a9aba2" strokeWidth="2" />
    </g>
  )
}

/** Baie d'instruments à gauche : deux galvanomètres, générateur à grand cadran, enregistreur. */
export function BaieInstruments() {
  return (
    <g>
      <ellipse cx="160" cy="898" rx="120" ry="8" fill="#1c1916" opacity="0.25" stroke="none" />
      <rect x="50" y="218" width="220" height="672" fill={STEEL_D} strokeWidth="2.6" />
      {/* Galvanomètres */}
      <rect x="62" y="232" width="196" height="104" fill="#c9cbc0" strokeWidth="1.6" />
      {[110, 210].map((x, i) => (
        <g key={x}>
          <rect x={x - 38} y="246" width="76" height="62" fill={IVORY} strokeWidth="1.6" />
          <path d={`M${x - 28} 290 A32 32 0 0 1 ${x + 28} 290`} fill="none" strokeWidth="1.2" />
          {[-60, -30, 0, 30, 60].map((a) => (
            <line key={a} x1={x} y1="258" x2={x} y2="264" strokeWidth="1" transform={`rotate(${a} ${x} 298)`} />
          ))}
          <line x1={x} y1="298" x2={x} y2="262" stroke={ORANGE} strokeWidth="1.6" transform={`rotate(${i ? 24 : -18} ${x} 298)`} />
          <circle cx={x} cy="324" r="6" fill="#26292b" strokeWidth="1" />
        </g>
      ))}
      {/* Générateur à grand cadran */}
      <rect x="62" y="346" width="196" height="110" fill="#c9cbc0" strokeWidth="1.6" />
      <circle cx="124" cy="400" r="40" fill={IVORY} strokeWidth="1.8" />
      {Array.from({ length: 24 }, (_, i) => i * 15).map((a) => (
        <line key={a} x1="124" y1="362" x2="124" y2={a % 45 === 0 ? 372 : 367} strokeWidth="1" transform={`rotate(${a} 124 400)`} />
      ))}
      <circle cx="124" cy="400" r="16" fill="#26292b" strokeWidth="1.4" />
      <line x1="124" y1="400" x2="124" y2="364" stroke={ORANGE} strokeWidth="1.8" transform="rotate(38 124 400)" />
      {[
        [204, 378],
        [236, 378],
        [204, 420],
        [236, 420],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="9" fill="#26292b" strokeWidth="1.2" />
      ))}
      {/* Enregistreur à papier */}
      <rect x="62" y="466" width="196" height="120" fill="#c9cbc0" strokeWidth="1.6" />
      <rect x="78" y="480" width="164" height="72" fill="#f4f0e2" strokeWidth="1.4" />
      {[492, 504, 516, 528, 540].map((y) => (
        <line key={y} x1="78" y1={y} x2="242" y2={y} stroke="#d9a090" strokeWidth="0.7" />
      ))}
      <path d="M78 520 L100 518 L122 521 L144 519 L166 520 L188 518 L210 521 L242 520" fill="none" stroke={TEAL} strokeWidth="1.6" />
      <rect x="78" y="558" width="164" height="12" fill="#8a8c84" strokeWidth="1" />
      {/* Grilles d'aération et portes basses */}
      <rect x="62" y="596" width="196" height="96" fill="#c9cbc0" strokeWidth="1.6" />
      {Array.from({ length: 6 }, (_, i) => 612 + i * 12).map((y) => (
        <line key={y} x1="86" y1={y} x2="234" y2={y} stroke="#6a6e70" strokeWidth="3" />
      ))}
      <rect x="62" y="702" width="94" height="176" fill={STEEL} strokeWidth="1.6" />
      <rect x="164" y="702" width="94" height="176" fill={STEEL} strokeWidth="1.6" />
      <rect x="140" y="780" width="6" height="22" fill="#c4c7c6" strokeWidth="1" />
      <rect x="174" y="780" width="6" height="22" fill="#c4c7c6" strokeWidth="1" />
    </g>
  )
}

/**
 * Calendrier mural japonais de décembre 1969 (Shōwa 44) : une gravure de montagne en haut, la
 * grille des jours en bas. Le 1ᵉʳ décembre 1969 était un lundi.
 */
export function Calendrier() {
  const x0 = 1056
  const y0 = 254
  return (
    <g>
      <rect x="1050" y="170" width="112" height="160" fill="#f4f0e2" strokeWidth="1.6" />
      <rect x="1058" y="178" width="96" height="58" fill="#b9c9d0" strokeWidth="1" />
      <path d="M1058 236 L1086 200 L1100 214 L1116 192 L1154 236 Z" fill="#6a7a84" strokeWidth="1" />
      <path d="M1110 200 L1116 192 L1122 200 L1116 198 Z" fill="#f6f6f2" strokeWidth="0.6" />
      <text x="1106" y="250" textAnchor="middle" fontSize="11" fill={OUT} stroke="none" fontFamily={MINCHO}>
        昭和44年 12月
      </text>
      {Array.from({ length: 31 }, (_, i) => {
        // Lundi 1ᵉʳ décembre 1969 : colonnes du dimanche au samedi, le 1ᵉʳ en 2ᵉ colonne.
        const n = i + 1
        const col = (i + 1) % 7
        const row = Math.floor((i + 1) / 7)
        return (
          <text key={n} x={x0 + 7 + col * 14.5} y={y0 + 12 + row * 13} textAnchor="middle" fontSize="7.5" fill={col === 0 ? '#b8402a' : OUT} stroke="none" fontFamily={MONO}>
            {n}
          </text>
        )
      })}
      <circle cx="1106" cy="168" r="3" fill="#3a3a3a" stroke="none" />
    </g>
  )
}

/**
 * Poêle à pétrole rond (chauffage courant au Japon en 1969) et sa bouilloire d'aluminium : la
 * fenêtre de combustion rougeoie, un filet de vapeur monte.
 */
export function Poele() {
  return (
    <g>
      <ellipse cx="1420" cy="900" rx="70" ry="8" fill="#1c1916" opacity="0.25" stroke="none" />
      <rect x="1372" y="782" width="96" height="114" rx="10" fill="#4f7a8a" strokeWidth="2.2" />
      <ellipse cx="1420" cy="782" rx="48" ry="10" fill="#6a94a2" strokeWidth="2" />
      <rect x="1392" y="812" width="56" height="44" rx="6" fill="#26292b" strokeWidth="1.6" />
      <rect x="1398" y="818" width="44" height="32" rx="4" fill="#e08a3a" stroke="none" className="scene-glow" />
      {[1404, 1412, 1420, 1428, 1436].map((x) => (
        <line key={x} x1={x} y1="818" x2={x} y2="850" stroke="#8a3a1e" strokeWidth="1.4" />
      ))}
      <path d="M1396 778 Q1394 750 1420 748 Q1446 750 1444 778 Z" fill="#c4c7c6" strokeWidth="1.8" />
      <path d="M1444 766 L1468 752" stroke="#a9adad" strokeWidth="5" />
      <path d="M1404 750 Q1420 728 1436 750" fill="none" stroke="#3a3a3a" strokeWidth="2.4" />
      <g className="scene-steam" fill="#f4f6f4" stroke="none" opacity="0.55" pointerEvents="none">
        <ellipse cx="1474" cy="736" rx="10" ry="6" />
        <ellipse cx="1482" cy="716" rx="14" ry="8" style={{ animationDelay: '-4s' }} />
      </g>
    </g>
  )
}
