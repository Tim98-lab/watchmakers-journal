import { PaperGrain } from '../../../scenes/EngravingDefs'

/** Trait des contours : brun profond, jamais noir. */
const OUT = '#3b2414'

/**
 * Maison-atelier de John Harrison, Red Lion Square, juin 1772 (décor original, viewBox 1600 × 1000).
 * Soir, lumière de chandelle et de cheminée : acajou, laiton, ocre. Les zones tactiles de
 * adventure.ts reprennent les coordonnées des objets dessinés ici.
 * Reconstitution : le lieu est historique, l'intérieur est imaginé.
 */
export function RedLionScene() {
  const planks = Array.from({ length: 17 }, (_, i) => i * 100)
  const panels = Array.from({ length: 8 }, (_, i) => i * 200)
  return (
    <g stroke={OUT} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="rls-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b98d5c" />
          <stop offset="1" stopColor="#94683e" />
        </linearGradient>
        <linearGradient id="rls-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6e4126" />
          <stop offset="1" stopColor="#452614" />
        </linearGradient>
        <linearGradient id="rls-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a5e3a" />
          <stop offset="1" stopColor="#4a2f1a" />
        </linearGradient>
        <linearGradient id="rls-dusk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6f7896" />
          <stop offset="0.6" stopColor="#b99a9a" />
          <stop offset="1" stopColor="#e6b88a" />
        </linearGradient>
        <linearGradient id="rls-mahogany" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7a3f24" />
          <stop offset="1" stopColor="#4f2814" />
        </linearGradient>
        <linearGradient id="rls-coat" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5a3a22" />
          <stop offset="0.6" stopColor="#8a6040" />
          <stop offset="1" stopColor="#4e3220" />
        </linearGradient>
        <linearGradient id="rls-coat2" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#36424f" />
          <stop offset="0.6" stopColor="#56677e" />
          <stop offset="1" stopColor="#36424f" />
        </linearGradient>
        <linearGradient id="rls-chair" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3f4a33" />
          <stop offset="0.5" stopColor="#5e6a48" />
          <stop offset="1" stopColor="#3f4a33" />
        </linearGradient>
        <linearGradient id="rls-brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0d793" />
          <stop offset="1" stopColor="#a47b35" />
        </linearGradient>
        <radialGradient id="rls-candle" cx="770" cy="520" r="760" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffd98a" stopOpacity="0.55" />
          <stop offset="0.45" stopColor="#ffcf7a" stopOpacity="0.18" />
          <stop offset="1" stopColor="#ffcf7a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="rls-fire" cx="1520" cy="820" r="460" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ff9a4a" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ff9a4a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="rls-vignette" cx="0.52" cy="0.5" r="0.76">
          <stop offset="0.5" stopColor="#1c0e06" stopOpacity="0" />
          <stop offset="1" stopColor="#1c0e06" stopOpacity="0.72" />
        </radialGradient>
        <radialGradient id="rls-cheek" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#d9785a" stopOpacity="0.5" />
          <stop offset="1" stopColor="#d9785a" stopOpacity="0" />
        </radialGradient>
        <filter id="rls-blur" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id="rls-haze" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <clipPath id="rls-door">
          <rect x="100" y="296" width="90" height="470" rx="6" />
        </clipPath>
      </defs>

      {/* Mur, lambris, plafond */}
      <rect width="1600" height="720" fill="url(#rls-wall)" stroke="none" />
      <rect y="560" width="1600" height="160" fill="url(#rls-wood)" stroke="none" />
      {panels.map((x) => (
        <rect key={x} x={x + 20} y="582" width="160" height="114" rx="6" fill="#ffffff" fillOpacity="0.04" strokeWidth="2.5" strokeOpacity="0.55" />
      ))}
      <rect y="546" width="1600" height="16" fill="#5e341c" strokeWidth="2.5" />
      <rect width="1600" height="62" fill="#3e2213" strokeWidth="3" />
      {[260, 640, 1020, 1400].map((x) => (
        <rect key={x} x={x} y="0" width="46" height="74" fill="#4a2a17" strokeWidth="2.5" />
      ))}

      {/* Plancher */}
      <rect y="720" width="1600" height="280" fill="url(#rls-floor)" stroke="none" />
      {planks.map((x) => (
        <line key={x} x1={x} y1="720" x2={800 + (x - 800) * 1.35} y2="1000" strokeWidth="2" strokeOpacity="0.45" />
      ))}
      <rect y="708" width="1600" height="16" fill="#3e2213" strokeWidth="2.5" />

      {/* Pendule à grille */}
      <g>
        <ellipse cx="145" cy="902" rx="95" ry="12" fill="#1c0e06" opacity="0.4" stroke="none" filter="url(#rls-blur)" />
        <path d="M70 160 Q145 112 220 160 Z" fill="url(#rls-mahogany)" strokeWidth="2.5" />
        <circle cx="145" cy="132" r="7" fill="url(#rls-brass)" strokeWidth="1.5" />
        <rect x="66" y="160" width="158" height="116" rx="4" fill="url(#rls-mahogany)" strokeWidth="2.5" />
        <circle cx="145" cy="218" r="46" fill="#f5ead0" strokeWidth="2.5" />
        <circle cx="145" cy="218" r="38" fill="none" strokeWidth="1" strokeOpacity="0.5" />
        {Array.from({ length: 12 }, (_, i) => i * 30).map((a) => (
          <line key={a} x1="145" y1="176" x2="145" y2="184" transform={`rotate(${a} 145 218)`} strokeWidth="2" />
        ))}
        <circle cx="145" cy="240" r="10" fill="none" strokeWidth="1.2" />
        <line x1="145" y1="218" x2="145" y2="186" strokeWidth="3" />
        <line x1="145" y1="218" x2="166" y2="230" strokeWidth="3.5" />
        <circle cx="145" cy="218" r="3.5" fill={OUT} />
        <rect x="84" y="276" width="122" height="520" fill="url(#rls-mahogany)" strokeWidth="2.5" />
        <rect x="100" y="296" width="90" height="470" rx="6" fill="#24120a" strokeWidth="2" />
        <g clipPath="url(#rls-door)">
          <g className="scene-pendulum" style={{ transformOrigin: '145px 300px' }}>
            {[127, 133, 139, 145, 151, 157, 163].map((x, i) => (
              <line key={x} x1={x} y1={i % 2 ? 320 : 304} x2={x} y2={i % 2 ? 690 : 676} stroke={i % 2 ? '#d8b46a' : '#a7b0b5'} strokeWidth="3.5" />
            ))}
            <rect x="122" y="300" width="46" height="8" rx="2" fill="#a7b0b5" strokeWidth="1.5" />
            <rect x="122" y="684" width="46" height="8" rx="2" fill="#a7b0b5" strokeWidth="1.5" />
            <line x1="145" y1="692" x2="145" y2="716" stroke="#a7b0b5" strokeWidth="4" />
            <circle cx="145" cy="736" r="22" fill="url(#rls-brass)" strokeWidth="2" />
          </g>
          <path d="M106 300 L130 300 L106 420 Z" fill="#ffffff" opacity="0.08" stroke="none" />
        </g>
        <rect x="72" y="796" width="146" height="104" rx="3" fill="url(#rls-mahogany)" strokeWidth="2.5" />
        <rect x="88" y="812" width="114" height="72" rx="3" fill="none" strokeWidth="1.8" strokeOpacity="0.6" />
      </g>

      {/* Fenêtre sur Red Lion Square, au crépuscule */}
      <g>
        <rect x="288" y="98" width="284" height="434" rx="4" fill="url(#rls-mahogany)" strokeWidth="3" />
        <svg x="304" y="114" width="252" height="402" viewBox="304 114 252 402" overflow="hidden">
          <rect x="304" y="114" width="252" height="402" fill="url(#rls-dusk)" stroke="none" />
          <circle cx="500" cy="170" r="3" fill="#fff6dc" stroke="none" />
          {/* Maisons de brique de l'autre côté de la place */}
          <path d="M304 516 L304 318 L352 318 L352 300 L420 300 L420 326 L470 326 L470 292 L530 292 L530 320 L556 320 L556 516 Z" fill="#7a4e3e" stroke="#4a2a20" strokeWidth="2" />
          {[322, 362, 402, 442, 482, 522].map((x, i) => (
            <g key={x}>
              <rect x={x} y="346" width="16" height="24" fill={i % 3 === 1 ? '#ffd98a' : '#3e2a26'} stroke="#4a2a20" strokeWidth="1" />
              <rect x={x} y="394" width="16" height="24" fill={i % 2 ? '#ffd98a' : '#3e2a26'} stroke="#4a2a20" strokeWidth="1" />
            </g>
          ))}
          {/* Jardin clos de grilles */}
          {[330, 400, 470, 540].map((x) => (
            <circle key={x} cx={x} cy="452" r="34" fill="#3e4a32" stroke="#2a3322" strokeWidth="2" />
          ))}
          <rect x="304" y="470" width="252" height="46" fill="#5a5448" stroke="none" />
          {Array.from({ length: 22 }, (_, i) => 308 + i * 12).map((x) => (
            <line key={x} x1={x} y1="470" x2={x} y2="500" stroke="#1e1a16" strokeWidth="2" />
          ))}
          <line x1="304" y1="474" x2="556" y2="474" stroke="#1e1a16" strokeWidth="2" />
          <line x1="430" y1="500" x2="430" y2="436" stroke="#1e1a16" strokeWidth="3" />
          <circle cx="430" cy="432" r="7" fill="#ffd98a" stroke="#1e1a16" strokeWidth="2" />
        </svg>
        {[388, 472].map((x) => (
          <rect key={x} x={x - 4} y="114" width="8" height="402" fill="#5a2f19" stroke="none" />
        ))}
        {[248, 382].map((y) => (
          <rect key={y} x="304" y={y - 4} width="252" height="8" fill="#5a2f19" stroke="none" />
        ))}
        <rect x="278" y="524" width="304" height="18" rx="3" fill="#6b3f22" strokeWidth="2.5" />
        <path d="M282 90 Q300 96 318 90 L322 300 Q308 420 324 540 L282 540 Z" fill="#6e2a24" strokeWidth="2.5" />
        <path d="M542 90 Q560 96 578 90 L578 540 L538 540 Q552 420 538 300 Z" fill="#6e2a24" strokeWidth="2.5" />
      </g>

      {/* Rayonnage : les « Principles » et des dessins roulés */}
      <g>
        <ellipse cx="750" cy="362" rx="140" ry="7" fill="#1c0e06" opacity="0.3" stroke="none" filter="url(#rls-blur)" />
        <rect x="625" y="350" width="250" height="13" rx="2" fill="#5e341c" strokeWidth="2.5" />
        <path d="M650 363 L650 392 L672 363 M850 363 L850 392 L828 363" fill="none" strokeWidth="4" />
        {(
          [
            [636, 16, 74, '#6a2a22'],
            [653, 20, 82, '#3e4a38'],
            [674, 14, 66, '#7a5a2a'],
          ] as const
        ).map(([x, w, h, fill]) => (
          <g key={x}>
            <rect x={x} y={350 - h} width={w} height={h} rx="2" fill={fill} strokeWidth="2" />
            <line x1={x + 2} y1={360 - h} x2={x + w - 2} y2={360 - h} stroke="#e2c27a" strokeWidth="1.5" />
          </g>
        ))}
        <g transform="rotate(-8 742 300)">
          <rect x="694" y="256" width="96" height="92" rx="3" fill="#7d5a36" strokeWidth="2.5" />
          <rect x="702" y="266" width="80" height="20" fill="#efe2c2" strokeWidth="1.5" />
          <text x="742" y="280" fontSize="9" textAnchor="middle" fill={OUT} stroke="none" fontFamily="'Cormorant Garamond', serif" letterSpacing="0.6">
            PRINCIPLES
          </text>
        </g>
        {[812, 832, 852].map((x, i) => (
          <g key={x} transform={`rotate(${-12 + i * 6} ${x} 350)`}>
            <rect x={x - 7} y="270" width="14" height="80" rx="7" fill="#f1e2c0" strokeWidth="2" />
            <ellipse cx={x} cy="270" rx="7" ry="3" fill="#e0cca2" strokeWidth="1.2" />
          </g>
        ))}
      </g>

      {/* Râtelier d'outils */}
      <g>
        <rect x="620" y="420" width="350" height="16" rx="3" fill="#5e341c" strokeWidth="2.5" />
        {[650, 690, 730, 770, 810, 850, 890, 930].map((x, i) => (
          <g key={x}>
            <circle cx={x} cy="428" r="3" fill="url(#rls-brass)" strokeWidth="1" />
            {i % 3 === 0 && <path d={`M${x} 432 L${x - 4} 500 L${x + 4} 500 Z`} fill="#9aa3a8" strokeWidth="1.5" />}
            {i % 3 === 1 && <path d={`M${x - 8} 500 L${x} 436 L${x + 8} 500`} fill="none" stroke="#9aa3a8" strokeWidth="3" />}
            {i % 3 === 2 && <path d={`M${x} 434 v20 M${x - 12} 454 h24 v24 h-24 Z`} fill="#7d5a36" strokeWidth="1.8" />}
          </g>
        ))}
      </g>

      {/* Lumière de la chandelle */}
      <rect width="1600" height="1000" fill="url(#rls-candle)" stroke="none" pointerEvents="none" />

      {/* Établi */}
      <g>
        <ellipse cx="775" cy="898" rx="260" ry="20" fill="#1c0e06" opacity="0.45" stroke="none" filter="url(#rls-blur)" />
        <path d="M570 700 h24 l-4 190 h-16 Z" fill="#452614" strokeWidth="2.5" />
        <path d="M955 700 h24 l-4 190 h-16 Z" fill="#452614" strokeWidth="2.5" />
        <path d="M594 704 Q775 790 955 704" fill="#b89068" fillOpacity="0.85" strokeWidth="2" />
        <rect x="556" y="616" width="436" height="86" rx="3" fill="url(#rls-mahogany)" strokeWidth="2.5" />
        {[580, 720, 860].map((x) => (
          <g key={x}>
            <rect x={x} y="630" width="118" height="56" rx="3" fill="none" strokeWidth="2" strokeOpacity="0.7" />
            <circle cx={x + 59} cy="658" r="5" fill="url(#rls-brass)" strokeWidth="1.2" />
          </g>
        ))}
        <path d="M548 598 L1000 598 L1004 618 L544 618 Z" fill="#7a4a2a" strokeWidth="2.5" />
      </g>

      {/* Le pamphlet de 1767 */}
      <g>
        <path d="M600 596 L702 592 L708 566 L606 570 Z" fill="#e8dcc0" strokeWidth="1.8" />
        <path d="M606 590 L704 586 L712 558 L612 562 Z" fill="#f4ead2" strokeWidth="1.8" />
        <text x="660" y="576" fontSize="9" textAnchor="middle" fill={OUT} stroke="none" fontFamily="'Cormorant Garamond', serif" fontWeight="700" transform="rotate(-2 660 576)">
          REMARKS
        </text>
        {[580, 584].map((y) => (
          <line key={y} x1="628" y1={y} x2="694" y2={y - 2} strokeWidth="1" strokeOpacity="0.45" />
        ))}
        <path d="M640 560 Q660 600 690 596" fill="none" stroke="#8a2f22" strokeWidth="2.5" />
      </g>

      {/* Chandelier */}
      <g>
        <path d="M744 598 Q762 584 780 598 Z" fill="url(#rls-brass)" strokeWidth="2" />
        <rect x="756" y="540" width="12" height="54" rx="2" fill="#f8f0dc" strokeWidth="2" />
        <path d="M762 540 Q753 524 762 506 Q771 524 762 540 Z" fill="#ffc861" stroke="#e0902a" strokeWidth="1.5" className="scene-flame" />
        <circle cx="762" cy="518" r="44" fill="#ffd98a" opacity="0.35" stroke="none" filter="url(#rls-haze)" />
      </g>

      {/* Le coffret vide de H5 */}
      <g>
        <path d="M828 540 L948 540 L940 568 L836 568 Z" fill="#6a1e2a" strokeWidth="2" transform="rotate(-4 888 568)" />
        <rect x="826" y="566" width="124" height="32" rx="3" fill="url(#rls-mahogany)" strokeWidth="2.5" />
        <rect x="834" y="570" width="108" height="10" fill="#7a2030" strokeWidth="1.2" />
        <ellipse cx="888" cy="574" rx="22" ry="5" fill="#4a1018" strokeWidth="1.2" />
        <circle cx="888" cy="590" r="3.5" fill="url(#rls-brass)" strokeWidth="1" />
      </g>

      {/* Une montre ordinaire ouverte et sa loupe */}
      <g>
        <circle cx="982" cy="590" r="14" fill="#d8d3c4" strokeWidth="2" />
        <circle cx="982" cy="590" r="8" fill="#e8c27a" strokeWidth="1.2" />
        <path d="M962 598 a8 8 0 1 1 0.1 0" fill="#3a3530" strokeWidth="1.5" />
      </g>

      {/* Portrait du maître de maison */}
      <g>
        <rect x="1140" y="110" width="180" height="210" rx="4" fill="url(#rls-brass)" strokeWidth="3" />
        <rect x="1154" y="124" width="152" height="182" fill="#3a2a1e" strokeWidth="2" />
        <path d="M1172 306 C1176 262 1200 246 1230 244 C1260 246 1284 262 1288 306 Z" fill="#6e4a2c" strokeWidth="2" />
        <path d="M1206 226 Q1204 178 1230 172 Q1256 178 1254 226 Q1250 250 1230 252 Q1210 250 1206 226 Z" fill="#d9b08c" strokeWidth="2" />
        <path d="M1202 214 Q1198 168 1230 164 Q1262 168 1258 214 L1250 200 Q1248 180 1230 178 Q1212 180 1210 200 Z" fill="#e4e0d6" strokeWidth="2" />
        <path d="M1188 150 Q1230 140 1272 150" fill="none" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="6" />
      </g>

      {/* Cheminée */}
      <g>
        <rect width="1600" height="1000" fill="url(#rls-fire)" stroke="none" pointerEvents="none" />
        <rect x="1420" y="462" width="180" height="18" rx="3" fill="#d6cdb8" strokeWidth="2.5" />
        <rect x="1436" y="480" width="34" height="420" fill="#cfc5ae" strokeWidth="2.5" />
        <rect x="1570" y="480" width="34" height="420" fill="#cfc5ae" strokeWidth="2.5" />
        <rect x="1470" y="480" width="100" height="110" fill="#c6bba3" strokeWidth="2.5" />
        <rect x="1470" y="590" width="100" height="310" fill="#1a0d06" strokeWidth="2.5" />
        <path d="M1478 880 L1562 880 L1556 896 L1484 896 Z" fill="#3a3530" strokeWidth="2" />
        <path d="M1484 872 l70 -12 M1488 860 l64 8" stroke="#4a2a17" strokeWidth="10" />
        <g className="scene-flame">
          <path d="M1490 868 Q1494 830 1510 812 Q1508 840 1520 846 Q1522 806 1540 790 Q1536 830 1552 840 Q1556 852 1548 868 Z" fill="#ff9a3c" stroke="#d0602a" strokeWidth="2" />
          <path d="M1506 866 Q1510 846 1520 836 Q1524 852 1532 846 Q1536 858 1532 866 Z" fill="#ffd36a" stroke="none" />
        </g>
        {/* Pendule de cheminée et bougeoirs */}
        <rect x="1494" y="396" width="52" height="66" rx="6" fill="url(#rls-mahogany)" strokeWidth="2.2" />
        <circle cx="1520" cy="424" r="16" fill="#f5ead0" strokeWidth="1.8" />
        <path d="M1520 424 v-11 M1520 424 l8 4" strokeWidth="2" />
        {[1442, 1588].map((x) => (
          <g key={x}>
            <path d={`M${x - 10} 462 Q${x} 452 ${x + 10} 462 Z`} fill="url(#rls-brass)" strokeWidth="1.5" />
            <rect x={x - 4} y="420" width="8" height="38" fill="#f8f0dc" strokeWidth="1.5" />
            <path d={`M${x} 420 Q${x - 6} 410 ${x} 398 Q${x + 6} 410 ${x} 420 Z`} fill="#ffc861" stroke="#e0902a" strokeWidth="1.2" className="scene-flame" />
          </g>
        ))}
      </g>

      {/* John Harrison, assis dans son fauteuil */}
      <g>
        <ellipse cx="1090" cy="900" rx="110" ry="14" fill="#1c0e06" opacity="0.45" stroke="none" filter="url(#rls-blur)" />
        <path d="M1000 770 L1000 452 Q1000 408 1044 404 L1136 404 Q1180 408 1180 452 L1180 770 Z" fill="url(#rls-chair)" strokeWidth="3" />
        <path d="M992 640 Q984 590 1012 580 L1020 700 Z M1188 640 Q1196 590 1168 580 L1160 700 Z" fill="#4f5a3e" strokeWidth="2.5" />
        <path d="M1010 770 L1010 892 M1170 770 L1170 892" stroke="#452614" strokeWidth="10" />
        <path d="M996 742 L1184 742 L1188 790 L992 790 Z" fill="#4f5a3e" strokeWidth="2.5" />
        {/* Jambes */}
        <path d="M1040 742 L1140 742 L1146 800 L1034 800 Z" fill="#5e3e26" strokeWidth="2.5" />
        <path d="M1044 798 h30 v80 h-30 Z M1106 798 h30 v80 h-30 Z" fill="#efe8d8" strokeWidth="2.5" />
        <path d="M1036 878 h44 l2 18 h-50 Z M1100 878 h44 l4 18 h-50 Z" fill="#2a1d14" strokeWidth="2.5" />
        <rect x="1050" y="878" width="14" height="8" fill="url(#rls-brass)" strokeWidth="1" />
        <rect x="1114" y="878" width="14" height="8" fill="url(#rls-brass)" strokeWidth="1" />
        {/* Habit, gilet, canne */}
        <path d="M1042 560 Q1090 540 1138 560 L1150 760 Q1090 778 1030 760 Z" fill="url(#rls-coat)" strokeWidth="3" />
        <path d="M1072 560 L1108 560 L1112 718 L1068 718 Z" fill="#b48a52" strokeWidth="2.5" />
        {[590, 620, 650, 680].map((y) => (
          <circle key={y} cx="1090" cy={y} r="3.5" fill="url(#rls-brass)" strokeWidth="1" />
        ))}
        <line x1="1094" y1="712" x2="1106" y2="900" stroke="#3a2416" strokeWidth="7" />
        <path d="M1044 572 Q1020 640 1036 700 Q1060 720 1084 712 L1080 690 Q1060 690 1056 670 Q1056 620 1066 590 Z" fill="url(#rls-coat)" strokeWidth="2.5" />
        <path d="M1136 572 Q1160 640 1144 700 Q1120 720 1100 712 L1102 690 Q1120 690 1124 670 Q1124 620 1114 590 Z" fill="url(#rls-coat)" strokeWidth="2.5" />
        <ellipse cx="1090" cy="712" rx="20" ry="13" fill="#e2b994" strokeWidth="2.5" />
        <path d="M1074 532 Q1090 552 1106 532 L1110 572 Q1090 584 1070 572 Z" fill="#f6f1e4" strokeWidth="2.5" />
        {/* Tête */}
        <path d="M1078 506 h24 v34 h-24 Z" fill="#e2b994" strokeWidth="2.5" />
        <path d="M1046 470 Q1044 420 1090 412 Q1136 420 1134 470 Q1130 500 1136 520 L1118 520 L1116 478 L1064 478 L1062 520 L1044 520 Q1050 500 1046 470 Z" fill="#ece8e0" strokeWidth="2.8" />
        <ellipse cx="1090" cy="480" rx="32" ry="42" fill="#e9c3a0" strokeWidth="3" />
        <ellipse cx="1068" cy="496" rx="9" ry="6" fill="url(#rls-cheek)" stroke="none" />
        <ellipse cx="1112" cy="496" rx="9" ry="6" fill="url(#rls-cheek)" stroke="none" />
        {[484, 500].map((y) => (
          <g key={y}>
            <ellipse cx="1052" cy={y} rx="11" ry="8" fill="#ece8e0" strokeWidth="2.2" />
            <ellipse cx="1128" cy={y} rx="11" ry="8" fill="#ece8e0" strokeWidth="2.2" />
          </g>
        ))}
        <path d="M1068 466 Q1076 460 1084 465 M1096 465 Q1104 460 1112 466" fill="none" stroke="#d8d2c6" strokeWidth="5" />
        <path d="M1070 476 Q1076 472 1082 476 M1098 476 Q1104 472 1110 476" fill="none" strokeWidth="2.5" />
        <path d="M1090 474 Q1086 494 1082 500 Q1090 506 1098 500" fill="#e2b18e" strokeWidth="2.5" />
        <path d="M1078 512 Q1090 508 1102 512" fill="none" stroke="#8a4a3a" strokeWidth="2.5" />
        <path d="M1066 500 Q1068 512 1078 518 M1114 500 Q1112 512 1102 518" fill="none" strokeWidth="1.5" strokeOpacity="0.55" />
      </g>

      {/* William Harrison, debout, une lettre à la main */}
      <g>
        <ellipse cx="1325" cy="900" rx="85" ry="12" fill="#1c0e06" opacity="0.45" stroke="none" filter="url(#rls-blur)" />
        <path d="M1296 820 h24 v62 h-24 Z M1330 820 h24 v62 h-24 Z" fill="#efe8d8" strokeWidth="2.5" />
        <path d="M1288 880 h40 l2 16 h-46 Z M1326 880 h40 l4 16 h-46 Z" fill="#2a1d14" strokeWidth="2.5" />
        <path d="M1292 770 L1358 770 L1356 826 L1294 826 Z" fill="#3a3a40" strokeWidth="2.5" />
        <path d="M1278 560 Q1325 540 1372 560 L1392 820 Q1325 836 1258 820 Z" fill="url(#rls-coat2)" strokeWidth="3" />
        <path d="M1308 560 L1342 560 L1346 760 L1304 760 Z" fill="#d9c08a" strokeWidth="2.5" />
        {[590, 625, 660, 695, 730].map((y) => (
          <circle key={y} cx="1325" cy={y} r="3.5" fill="url(#rls-brass)" strokeWidth="1" />
        ))}
        <path d="M1280 572 Q1256 650 1262 730 Q1272 744 1286 736 Q1286 660 1298 600 Z" fill="url(#rls-coat2)" strokeWidth="2.5" />
        <circle cx="1274" cy="748" r="13" fill="#efc8a2" strokeWidth="2.5" />
        <path d="M1370 572 Q1406 620 1400 676 Q1390 690 1376 684 Q1380 640 1360 600 Z" fill="url(#rls-coat2)" strokeWidth="2.5" />
        <circle cx="1390" cy="690" r="13" fill="#efc8a2" strokeWidth="2.5" />
        <path d="M1376 676 L1424 660 L1432 700 L1384 716 Z" fill="#f4ead2" strokeWidth="2" />
        <line x1="1392" y1="684" x2="1420" y2="675" strokeWidth="1" strokeOpacity="0.5" />
        <line x1="1395" y1="694" x2="1423" y2="685" strokeWidth="1" strokeOpacity="0.5" />
        <path d="M1310 532 Q1325 550 1340 532 L1344 568 Q1325 578 1306 568 Z" fill="#fbf7ee" strokeWidth="2.5" />
        <path d="M1314 500 h22 v36 h-22 Z" fill="#efc8a2" strokeWidth="2.5" />
        {/* Tête */}
        <g transform="translate(0 70)">
        <path d="M1286 404 Q1284 360 1325 352 Q1366 360 1364 404 L1358 410 Q1352 378 1325 376 Q1298 378 1292 410 Z" fill="#d6d2ca" strokeWidth="2.8" />
        <ellipse cx="1325" cy="418" rx="33" ry="40" fill="#f0c9a3" strokeWidth="3" />
        <ellipse cx="1304" cy="432" rx="9" ry="6" fill="url(#rls-cheek)" stroke="none" />
        <ellipse cx="1346" cy="432" rx="9" ry="6" fill="url(#rls-cheek)" stroke="none" />
        {[418, 436].map((y) => (
          <g key={y}>
            <ellipse cx="1290" cy={y} rx="10" ry="8" fill="#d6d2ca" strokeWidth="2.2" />
            <ellipse cx="1360" cy={y} rx="10" ry="8" fill="#d6d2ca" strokeWidth="2.2" />
          </g>
        ))}
        <path d="M1304 404 Q1312 398 1320 403 M1330 403 Q1338 398 1346 404" fill="none" stroke="#8a7258" strokeWidth="4" />
        <ellipse cx="1312" cy="414" rx="5" ry="4" fill="#ffffff" strokeWidth="1.5" />
        <ellipse cx="1338" cy="414" rx="5" ry="4" fill="#ffffff" strokeWidth="1.5" />
        <circle cx="1313" cy="415" r="2.4" fill={OUT} stroke="none" />
        <circle cx="1337" cy="415" r="2.4" fill={OUT} stroke="none" />
        <path d="M1325 416 L1333 434 L1323 436" fill="none" strokeWidth="2.2" />
        <path d="M1314 446 Q1325 452 1336 446" fill="none" stroke="#9a4a3a" strokeWidth="2.5" />
        </g>
      </g>

      <rect width="1600" height="1000" fill="url(#rls-vignette)" stroke="none" pointerEvents="none" />
      <PaperGrain width={1600} height={1000} />
    </g>
  )
}
