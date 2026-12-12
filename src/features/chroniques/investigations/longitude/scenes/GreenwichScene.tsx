import { PaperGrain } from '../../../scenes/EngravingDefs'

/** Trait des contours : brun profond, jamais noir. */
const OUT = '#3b2414'

/** Étoiles du ciel nocturne : position, rayon. */
const STARS: readonly (readonly [number, number, number])[] = [
  [96, 150, 2.4],
  [150, 210, 1.6],
  [190, 140, 2],
  [372, 160, 1.8],
  [410, 230, 2.6],
  [120, 300, 1.6],
  [360, 330, 1.8],
  [230, 360, 1.4],
  [86, 420, 2],
  [400, 420, 1.6],
]

/**
 * Observatoire royal de Greenwich, juin 1772, à la nuit tombée (décor original, viewBox 1600 × 1000).
 * Pierre claire et bleu-gris, clair de lune et lampe de travail. Les zones tactiles de
 * adventure.ts reprennent les coordonnées des objets dessinés ici.
 * Reconstitution : le lieu est historique, l'aménagement de la pièce est imaginé.
 */
export function GreenwichScene() {
  const flags = Array.from({ length: 9 }, (_, i) => i * 200)
  const panels = Array.from({ length: 8 }, (_, i) => i * 200)
  return (
    <g stroke={OUT} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="grw-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#aeb3b2" />
          <stop offset="1" stopColor="#868d8f" />
        </linearGradient>
        <linearGradient id="grw-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5d4a36" />
          <stop offset="1" stopColor="#3a2c20" />
        </linearGradient>
        <linearGradient id="grw-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7f827e" />
          <stop offset="1" stopColor="#4c4f4d" />
        </linearGradient>
        <linearGradient id="grw-night" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#141c33" />
          <stop offset="1" stopColor="#3a4766" />
        </linearGradient>
        <linearGradient id="grw-river" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#33425e" />
          <stop offset="1" stopColor="#1c2538" />
        </linearGradient>
        <linearGradient id="grw-stone" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#c9c6bc" />
          <stop offset="0.5" stopColor="#e2dfd5" />
          <stop offset="1" stopColor="#b8b5ab" />
        </linearGradient>
        <linearGradient id="grw-mahogany" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6e3a22" />
          <stop offset="1" stopColor="#452312" />
        </linearGradient>
        <linearGradient id="grw-coat" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#222125" />
          <stop offset="0.6" stopColor="#3d3c44" />
          <stop offset="1" stopColor="#1e1d21" />
        </linearGradient>
        <linearGradient id="grw-brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0d793" />
          <stop offset="1" stopColor="#a47b35" />
        </linearGradient>
        <radialGradient id="grw-moonlight" cx="260" cy="260" r="700" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#dfe8ff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#dfe8ff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="grw-lamp" cx="965" cy="520" r="620" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffd98a" stopOpacity="0.5" />
          <stop offset="0.5" stopColor="#ffcf7a" stopOpacity="0.14" />
          <stop offset="1" stopColor="#ffcf7a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="grw-vignette" cx="0.52" cy="0.5" r="0.76">
          <stop offset="0.5" stopColor="#0c101c" stopOpacity="0" />
          <stop offset="1" stopColor="#0c101c" stopOpacity="0.7" />
        </radialGradient>
        <radialGradient id="grw-cheek" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#d9785a" stopOpacity="0.45" />
          <stop offset="1" stopColor="#d9785a" stopOpacity="0" />
        </radialGradient>
        <filter id="grw-blur" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id="grw-haze" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <clipPath id="grw-door">
          <rect x="482" y="340" width="56" height="420" rx="6" />
        </clipPath>
      </defs>

      {/* Mur de pierre, lambris, plafond */}
      <rect width="1600" height="720" fill="url(#grw-wall)" stroke="none" />
      {[140, 280, 420].map((y) => (
        <line key={y} x1="0" y1={y} x2="1600" y2={y} strokeWidth="1.2" strokeOpacity="0.18" />
      ))}
      <rect y="560" width="1600" height="160" fill="url(#grw-wood)" stroke="none" />
      {panels.map((x) => (
        <rect key={x} x={x + 20} y="582" width="160" height="114" rx="6" fill="#ffffff" fillOpacity="0.04" strokeWidth="2.5" strokeOpacity="0.5" />
      ))}
      <rect y="546" width="1600" height="16" fill="#4a3a2a" strokeWidth="2.5" />
      <rect width="1600" height="62" fill="#2e2a26" strokeWidth="3" />

      {/* Dalles de pierre et ligne méridienne */}
      <rect y="720" width="1600" height="280" fill="url(#grw-floor)" stroke="none" />
      {flags.map((x) => (
        <line key={x} x1={x} y1="720" x2={800 + (x - 800) * 1.4} y2="1000" strokeWidth="2" strokeOpacity="0.4" />
      ))}
      {[780, 860, 950].map((y) => (
        <line key={y} x1="0" y1={y} x2="1600" y2={y} strokeWidth="1.8" strokeOpacity="0.35" />
      ))}
      <path d="M676 720 L690 720 L700 1000 L670 1000 Z" fill="url(#grw-brass)" strokeWidth="1.5" opacity="0.85" />
      <rect y="708" width="1600" height="16" fill="#2e2a26" strokeWidth="2.5" />

      {/* Grande fenêtre sur le ciel, à gauche */}
      <g>
        <path d="M48 712 L48 160 Q48 90 250 88 Q452 90 452 160 L452 712 Z" fill="#5d4a36" strokeWidth="3" />
        <svg x="64" y="104" width="372" height="596" viewBox="64 104 372 596" overflow="hidden">
          <rect x="64" y="104" width="372" height="596" fill="url(#grw-night)" stroke="none" />
          <circle cx="290" cy="250" r="90" fill="#dfe8ff" opacity="0.25" stroke="none" filter="url(#grw-haze)" />
          <circle cx="290" cy="250" r="38" fill="#f4f1e2" stroke="#c9c4b0" strokeWidth="2" />
          <path d="M276 236 a8 6 0 1 0 0.1 0 M300 262 a6 5 0 1 0 0.1 0 M296 232 a4 3 0 1 0 0.1 0" fill="#d8d3c0" stroke="none" />
          {STARS.map(([x, y, r], i) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#fff8e0" stroke="none" className="scene-star" style={{ animationDelay: `${(i * 1.3) % 5}s` }} />
          ))}
          <path d="M64 640 Q140 600 220 622 Q300 590 436 618 L436 700 L64 700 Z" fill="#141a28" stroke="none" />
          <path d="M64 668 Q200 650 436 664" fill="none" stroke="#8fa0c0" strokeOpacity="0.5" strokeWidth="3" />
        </svg>
        <path d="M250 104 L250 700 M64 400 L436 400" stroke="#4a3a2a" strokeWidth="9" fill="none" />
        <path d="M64 252 L436 252 M64 552 L436 552" stroke="#4a3a2a" strokeWidth="6" fill="none" />
      </g>

      {/* Lunette sur son pied */}
      <g>
        <ellipse cx="250" cy="892" rx="100" ry="12" fill="#0c101c" opacity="0.45" stroke="none" filter="url(#grw-blur)" />
        <path d="M250 700 L170 886 M250 700 L252 892 M250 700 L332 886" fill="none" stroke="#4a3a2a" strokeWidth="9" />
        <rect x="242" y="600" width="16" height="104" fill="#4a3a2a" strokeWidth="2" />
        <circle cx="250" cy="600" r="12" fill="url(#grw-brass)" strokeWidth="2" />
        <g transform="rotate(-56 250 600)">
          <rect x="150" y="586" width="260" height="28" rx="6" fill="url(#grw-brass)" strokeWidth="2.5" />
          <rect x="400" y="582" width="30" height="36" rx="4" fill="#a47b35" strokeWidth="2.5" />
          <rect x="128" y="592" width="26" height="16" rx="3" fill="#6b5a3a" strokeWidth="2" />
          <rect x="230" y="568" width="80" height="10" rx="4" fill="#c9a45c" strokeWidth="1.5" />
          {[200, 290, 370].map((x) => (
            <line key={x} x1={x} y1="586" x2={x} y2="614" stroke="#7a5a26" strokeWidth="2" />
          ))}
        </g>
      </g>

      {/* La pendule de l'Observatoire */}
      <g>
        <ellipse cx="510" cy="892" rx="80" ry="11" fill="#0c101c" opacity="0.4" stroke="none" filter="url(#grw-blur)" />
        <path d="M446 228 Q510 196 574 228 Z" fill="url(#grw-mahogany)" strokeWidth="2.5" />
        <rect x="444" y="228" width="132" height="110" rx="4" fill="url(#grw-mahogany)" strokeWidth="2.5" />
        <circle cx="510" cy="282" r="44" fill="#f5ead0" strokeWidth="2.5" />
        <circle cx="510" cy="264" r="15" fill="none" strokeWidth="1.2" />
        {Array.from({ length: 12 }, (_, i) => i * 30).map((a) => (
          <line key={a} x1="510" y1="242" x2="510" y2="249" transform={`rotate(${a} 510 282)`} strokeWidth="2" />
        ))}
        <line x1="510" y1="264" x2="510" y2="251" strokeWidth="1.6" stroke="#8a2f22" />
        <line x1="510" y1="282" x2="528" y2="300" strokeWidth="3" />
        <circle cx="510" cy="282" r="3.5" fill={OUT} />
        <rect x="462" y="338" width="96" height="440" fill="url(#grw-mahogany)" strokeWidth="2.5" />
        <rect x="482" y="340" width="56" height="420" rx="6" fill="#1a0f08" strokeWidth="2" />
        <g clipPath="url(#grw-door)">
          <g className="scene-pendulum" style={{ transformOrigin: '510px 344px' }}>
            <line x1="510" y1="344" x2="510" y2="700" stroke="#c9ced2" strokeWidth="3" />
            <circle cx="510" cy="716" r="18" fill="url(#grw-brass)" strokeWidth="2" />
          </g>
        </g>
        <rect x="450" y="778" width="120" height="110" rx="3" fill="url(#grw-mahogany)" strokeWidth="2.5" />
      </g>

      {/* Instrument des passages entre ses piliers, sous la fente du toit */}
      <g>
        <rect x="652" y="0" width="56" height="94" fill="url(#grw-night)" strokeWidth="2.5" />
        {[
          [668, 24],
          [690, 52],
          [676, 78],
        ].map(([x, y], i) => (
          <circle key={x} cx={x} cy={y} r="2" fill="#fff8e0" stroke="none" className="scene-star" style={{ animationDelay: `${i * 1.7}s` }} />
        ))}
        <rect x="640" y="90" width="80" height="10" fill="#4a3a2a" strokeWidth="2" />
        <rect x="600" y="300" width="42" height="420" fill="url(#grw-stone)" strokeWidth="2.5" />
        <rect x="718" y="300" width="42" height="420" fill="url(#grw-stone)" strokeWidth="2.5" />
        <rect x="594" y="292" width="54" height="14" fill="#d8d4c8" strokeWidth="2" />
        <rect x="712" y="292" width="54" height="14" fill="#d8d4c8" strokeWidth="2" />
        <path d="M640 332 L680 322 L720 332 L680 342 Z" fill="url(#grw-brass)" strokeWidth="2" />
        <g transform="rotate(6 680 332)">
          <rect x="668" y="130" width="24" height="390" rx="5" fill="url(#grw-brass)" strokeWidth="2.5" />
          <rect x="664" y="122" width="32" height="18" rx="3" fill="#a47b35" strokeWidth="2" />
          <rect x="672" y="516" width="16" height="22" rx="3" fill="#6b5a3a" strokeWidth="2" />
          <circle cx="680" cy="332" r="14" fill="url(#grw-brass)" strokeWidth="2" />
        </g>
        <path d="M642 390 L660 450 M718 390 L700 450" stroke="#a47b35" strokeWidth="3" fill="none" />
      </g>

      {/* Carte du ciel encadrée */}
      <g>
        <rect x="800" y="150" width="270" height="200" rx="3" fill="url(#grw-mahogany)" strokeWidth="2.5" />
        <rect x="812" y="162" width="246" height="176" fill="#1e2840" strokeWidth="1.5" />
        <circle cx="935" cy="250" r="78" fill="none" stroke="#c9b27a" strokeWidth="1.5" />
        <path d="M857 250 H1013 M935 172 V328" stroke="#c9b27a" strokeWidth="1" strokeOpacity="0.6" />
        {[
          [900, 210],
          [960, 230],
          [980, 290],
          [910, 300],
          [870, 260],
          [940, 190],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="2.5" fill="#f4e6b8" stroke="none" />
        ))}
        <path d="M900 210 L940 190 L960 230 L980 290" fill="none" stroke="#c9b27a" strokeWidth="1" strokeOpacity="0.7" />
      </g>

      {/* Lumière de la lampe et clair de lune */}
      <rect width="1600" height="1000" fill="url(#grw-moonlight)" stroke="none" pointerEvents="none" />
      <rect width="1600" height="1000" fill="url(#grw-lamp)" stroke="none" pointerEvents="none" />

      {/* Table de travail */}
      <g>
        <ellipse cx="940" cy="892" rx="200" ry="16" fill="#0c101c" opacity="0.45" stroke="none" filter="url(#grw-blur)" />
        <path d="M782 700 h22 l-4 188 h-14 Z" fill="#3a2c20" strokeWidth="2.5" />
        <path d="M1080 700 h22 l-4 188 h-14 Z" fill="#3a2c20" strokeWidth="2.5" />
        <rect x="770" y="614" width="344" height="86" rx="3" fill="url(#grw-mahogany)" strokeWidth="2.5" />
        <rect x="790" y="628" width="140" height="56" rx="3" fill="none" strokeWidth="2" strokeOpacity="0.6" />
        <rect x="954" y="628" width="140" height="56" rx="3" fill="none" strokeWidth="2" strokeOpacity="0.6" />
        <path d="M760 596 L1124 596 L1128 616 L756 616 Z" fill="#5d3a22" strokeWidth="2.5" />
      </g>

      {/* Le compte rendu ouvert */}
      <g strokeWidth="2">
        <path d="M790 594 L870 596 L868 556 L798 550 Z" fill="#f2e8d0" />
        <path d="M870 596 L950 594 L942 550 L872 556 Z" fill="#f2e8d0" />
        {[564, 572, 580, 588].map((y) => (
          <g key={y} strokeOpacity="0.45" strokeWidth="1.1">
            <line x1="806" y1={y} x2="862" y2={y} />
            <line x1="878" y1={y} x2="934" y2={y} />
          </g>
        ))}
        {[826, 846, 898, 918].map((x) => (
          <line key={x} x1={x} y1="558" x2={x} y2="592" strokeOpacity="0.3" strokeWidth="1" />
        ))}
        <line x1="870" y1="556" x2="870" y2="596" strokeWidth="2.5" />
      </g>

      {/* Bougeoir */}
      <g>
        <path d="M946 596 Q962 584 978 596 Z" fill="url(#grw-brass)" strokeWidth="2" />
        <rect x="956" y="542" width="12" height="50" rx="2" fill="#f8f0dc" strokeWidth="2" />
        <path d="M962 542 Q953 526 962 508 Q971 526 962 542 Z" fill="#ffc861" stroke="#e0902a" strokeWidth="1.5" className="scene-flame" />
        <circle cx="962" cy="520" r="44" fill="#ffd98a" opacity="0.35" stroke="none" filter="url(#grw-haze)" />
      </g>

      {/* Les almanachs */}
      <g>
        {(
          [
            [990, 582, '#5a2a22'],
            [994, 568, '#3e4a38'],
            [988, 554, '#6a4a2a'],
            [996, 540, '#5a2a22'],
          ] as const
        ).map(([x, y, fill]) => (
          <g key={y}>
            <rect x={x} y={y} width="100" height="14" rx="2" fill={fill} strokeWidth="2" />
            <line x1={x + 6} y1={y + 7} x2={x + 94} y2={y + 7} stroke="#e2c27a" strokeWidth="1" />
          </g>
        ))}
        <rect x="1004" y="526" width="82" height="14" rx="2" fill="#efe2c2" strokeWidth="1.8" />
        <text x="1045" y="536" fontSize="7" textAnchor="middle" fill={OUT} stroke="none" fontFamily="'Cormorant Garamond', serif" letterSpacing="0.4">
          NAUTICAL ALMANAC
        </text>
      </g>

      {/* Fenêtre sur la Tamise, à droite */}
      <g>
        <rect x="1330" y="104" width="264" height="424" rx="4" fill="#5d4a36" strokeWidth="3" />
        <svg x="1344" y="118" width="236" height="396" viewBox="1344 118 236 396" overflow="hidden">
          <rect x="1344" y="118" width="236" height="396" fill="url(#grw-night)" stroke="none" />
          {[
            [1370, 150],
            [1450, 180],
            [1530, 140],
            [1560, 220],
            [1400, 240],
          ].map(([x, y], i) => (
            <circle key={x} cx={x} cy={y} r="1.8" fill="#fff8e0" stroke="none" className="scene-star" style={{ animationDelay: `${i * 0.9}s` }} />
          ))}
          <rect x="1344" y="380" width="236" height="134" fill="url(#grw-river)" stroke="none" />
          {/* L'hôpital royal des marins et ses deux dômes */}
          <path d="M1344 380 L1344 340 L1400 340 L1400 318 L1416 318 L1416 340 L1500 340 L1500 318 L1516 318 L1516 340 L1580 340 L1580 380 Z" fill="#4a5068" stroke="#232838" strokeWidth="1.5" />
          {[1408, 1508].map((x) => (
            <g key={x}>
              <rect x={x - 10} y="290" width="20" height="30" fill="#4a5068" stroke="#232838" strokeWidth="1.5" />
              <path d={`M${x - 12} 292 Q${x} 268 ${x + 12} 292 Z`} fill="#4a5068" stroke="#232838" strokeWidth="1.5" />
              <line x1={x} y1="274" x2={x} y2="262" stroke="#232838" strokeWidth="1.5" />
            </g>
          ))}
          {[1360, 1384, 1440, 1464, 1536, 1560].map((x) => (
            <rect key={x} x={x} y="352" width="8" height="12" fill="#ffd98a" stroke="none" opacity="0.8" />
          ))}
          <g className="scene-shimmer" stroke="#c8d4ee" strokeOpacity="0.5" strokeWidth="2">
            {[402, 430, 462, 492].map((y, i) => (
              <path key={y} d={`M${1350 + i * 14} ${y} h34 M${1430 - i * 8} ${y + 8} h44 M${1510 + i * 6} ${y + 4} h30`} fill="none" />
            ))}
          </g>
          <circle cx="1470" cy="420" r="3" fill="#ffd98a" stroke="none" />
          <line x1="1470" y1="420" x2="1470" y2="398" stroke="#232838" strokeWidth="2" />
        </svg>
        <path d="M1462 118 L1462 514 M1344 316 L1580 316" stroke="#4a3a2a" strokeWidth="7" fill="none" />
        <rect x="1320" y="526" width="284" height="20" rx="3" fill="#6a5640" strokeWidth="2.5" />
      </g>

      {/* La boîte vitrée */}
      <g>
        <ellipse cx="1412" cy="660" rx="80" ry="8" fill="#0c101c" opacity="0.4" stroke="none" filter="url(#grw-blur)" />
        <rect x="1346" y="596" width="132" height="58" rx="3" fill="url(#grw-mahogany)" strokeWidth="2.5" />
        <path d="M1346 596 L1478 596 L1466 566 L1358 566 Z" fill="#9fb4c8" fillOpacity="0.55" strokeWidth="2.5" />
        <ellipse cx="1412" cy="582" rx="26" ry="8" fill="#6a1e2a" strokeWidth="1.5" />
        <path d="M1366 572 L1394 572" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="2.5" />
        <rect x="1380" y="614" width="12" height="16" rx="2" fill="url(#grw-brass)" strokeWidth="1.2" />
        <rect x="1432" y="614" width="12" height="16" rx="2" fill="url(#grw-brass)" strokeWidth="1.2" />
      </g>

      {/* Nevil Maskelyne : grand, sec, rabat blanc de clergyman */}
      <g>
        <ellipse cx="1212" cy="900" rx="85" ry="12" fill="#0c101c" opacity="0.45" stroke="none" filter="url(#grw-blur)" />
        <path d="M1184 820 h22 v62 h-22 Z M1218 820 h22 v62 h-22 Z" fill="#2a2a30" strokeWidth="2.5" />
        <path d="M1176 880 h40 l2 16 h-46 Z M1214 880 h40 l4 16 h-46 Z" fill="#141418" strokeWidth="2.5" />
        <rect x="1188" y="878" width="12" height="7" fill="url(#grw-brass)" strokeWidth="1" />
        <rect x="1226" y="878" width="12" height="7" fill="url(#grw-brass)" strokeWidth="1" />
        <path d="M1166 556 Q1212 538 1258 556 L1278 826 Q1212 840 1146 826 Z" fill="url(#grw-coat)" strokeWidth="3" />
        {[590, 630, 670, 710, 750].map((y) => (
          <circle key={y} cx="1214" cy={y} r="3" fill="#4a4950" strokeWidth="1" />
        ))}
        <path d="M1168 568 Q1146 640 1160 704 Q1176 716 1188 704 Q1180 650 1188 596 Z" fill="url(#grw-coat)" strokeWidth="2.5" />
        <circle cx="1176" cy="712" r="12" fill="#efcdae" strokeWidth="2.5" />
        <path d="M1256 568 Q1288 610 1278 660 Q1266 672 1252 664 Q1260 624 1246 596 Z" fill="url(#grw-coat)" strokeWidth="2.5" />
        <circle cx="1266" cy="668" r="12" fill="#efcdae" strokeWidth="2.5" />
        <path d="M1260 676 L1296 590" stroke="#f4efe2" strokeWidth="3" />
        <path d="M1292 594 Q1310 570 1300 560 Q1296 580 1288 590 Z" fill="#f4efe2" strokeWidth="1.5" />
        <path d="M1202 544 h9 v34 h-9 Z M1213 544 h9 v34 h-9 Z" fill="#fbf9f2" strokeWidth="2" />
        <path d="M1202 500 h20 v46 h-20 Z" fill="#efcdae" strokeWidth="2.5" />
        {/* Tête */}
        <g transform="translate(0 60)">
        <path d="M1172 420 Q1170 370 1212 362 Q1254 370 1252 420 Q1250 452 1256 476 L1238 476 L1236 430 L1188 430 L1186 476 L1168 476 Q1174 452 1172 420 Z" fill="#c9c7c2" strokeWidth="2.8" />
        <ellipse cx="1212" cy="432" rx="28" ry="44" fill="#efcdae" strokeWidth="3" />
        <ellipse cx="1194" cy="452" rx="8" ry="6" fill="url(#grw-cheek)" stroke="none" />
        <ellipse cx="1230" cy="452" rx="8" ry="6" fill="url(#grw-cheek)" stroke="none" />
        {[436, 454].map((y) => (
          <g key={y}>
            <ellipse cx="1176" cy={y} rx="10" ry="8" fill="#c9c7c2" strokeWidth="2.2" />
            <ellipse cx="1248" cy={y} rx="10" ry="8" fill="#c9c7c2" strokeWidth="2.2" />
          </g>
        ))}
        <path d="M1194 416 Q1201 411 1208 415 M1216 413 Q1224 406 1232 412" fill="none" stroke="#6a5a4a" strokeWidth="3.5" />
        <ellipse cx="1201" cy="426" rx="4.5" ry="3.6" fill="#ffffff" strokeWidth="1.4" />
        <ellipse cx="1223" cy="426" rx="4.5" ry="3.6" fill="#ffffff" strokeWidth="1.4" />
        <circle cx="1202" cy="427" r="2.2" fill={OUT} stroke="none" />
        <circle cx="1222" cy="427" r="2.2" fill={OUT} stroke="none" />
        <path d="M1212 426 L1218 452 L1208 454" fill="none" strokeWidth="2.2" />
        <path d="M1204 464 Q1212 467 1220 463" fill="none" stroke="#8a4a3a" strokeWidth="2.4" />
        </g>
      </g>

      <rect width="1600" height="1000" fill="url(#grw-vignette)" stroke="none" pointerEvents="none" />
      <PaperGrain width={1600} height={1000} />
    </g>
  )
}
