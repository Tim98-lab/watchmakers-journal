import { PaperGrain } from '../../../scenes/EngravingDefs'

/** Trait des contours : brun profond, jamais noir. */
const OUT = '#3b2414'

/** Poussières dans le rai de lumière : position, rayon. */
const DUST: readonly (readonly [number, number, number])[] = [
  [300, 300, 2.2],
  [420, 380, 1.6],
  [520, 260, 1.8],
  [610, 450, 2],
  [700, 640, 1.6],
  [460, 520, 1.4],
  [780, 720, 2],
]

/** Boîtes de fournitures sur l'étagère : x, y du dessus de la planche, largeur, hauteur, couleur. */
const BOXES: readonly (readonly [number, number, number, number, string])[] = [
  [1310, 200, 70, 46, '#a88456'],
  [1386, 200, 52, 60, '#7a5a3a'],
  [1444, 200, 90, 40, '#b8946a'],
  [1310, 310, 46, 54, '#8e6a42'],
  [1362, 310, 84, 44, '#a88456'],
  [1452, 310, 56, 62, '#6e4e30'],
  [1514, 310, 40, 36, '#b8946a'],
  [1316, 420, 96, 48, '#7a5a3a'],
  [1418, 420, 60, 40, '#a88456'],
  [1484, 420, 70, 58, '#8e6a42'],
]

/**
 * Atelier de Larcum Kendall, Furnival's Inn Court, Holborn, début juillet 1772 (décor original,
 * viewBox 1600 × 1000). Brun clair, acier ; lumière du jour rasante tombant de la fenêtre d'établi.
 * Les zones tactiles de adventure.ts reprennent les coordonnées des objets dessinés ici.
 * Reconstitution : l'adresse est historique, l'intérieur est imaginé.
 */
export function KendallScene() {
  const planks = Array.from({ length: 17 }, (_, i) => i * 100)
  const mullions = Array.from({ length: 7 }, (_, i) => 76 + (i + 1) * 66)
  const transoms = Array.from({ length: 5 }, (_, i) => 116 + (i + 1) * 64)
  return (
    <g stroke={OUT} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="ken-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cdb28a" />
          <stop offset="1" stopColor="#a88a62" />
        </linearGradient>
        <linearGradient id="ken-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7a5634" />
          <stop offset="1" stopColor="#4e341e" />
        </linearGradient>
        <linearGradient id="ken-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9a7a52" />
          <stop offset="1" stopColor="#5a4128" />
        </linearGradient>
        <linearGradient id="ken-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e4ebec" />
          <stop offset="1" stopColor="#c4ced0" />
        </linearGradient>
        <linearGradient id="ken-bench" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a07a4c" />
          <stop offset="1" stopColor="#6a4a2c" />
        </linearGradient>
        <linearGradient id="ken-steel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e2e8ec" />
          <stop offset="1" stopColor="#7f8a92" />
        </linearGradient>
        <linearGradient id="ken-brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0d793" />
          <stop offset="1" stopColor="#a47b35" />
        </linearGradient>
        <linearGradient id="ken-beam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff6dc" stopOpacity="0.42" />
          <stop offset="1" stopColor="#fff6dc" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ken-apron" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6e4a2c" />
          <stop offset="0.55" stopColor="#9a6c42" />
          <stop offset="1" stopColor="#6e4a2c" />
        </linearGradient>
        <linearGradient id="ken-shirt" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#d9d2c2" />
          <stop offset="0.6" stopColor="#f4efe2" />
          <stop offset="1" stopColor="#cfc7b6" />
        </linearGradient>
        <radialGradient id="ken-vignette" cx="0.5" cy="0.5" r="0.76">
          <stop offset="0.5" stopColor="#1c120a" stopOpacity="0" />
          <stop offset="1" stopColor="#1c120a" stopOpacity="0.62" />
        </radialGradient>
        <radialGradient id="ken-cheek" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#d9785a" stopOpacity="0.45" />
          <stop offset="1" stopColor="#d9785a" stopOpacity="0" />
        </radialGradient>
        <filter id="ken-blur" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <clipPath id="ken-glass">
          <rect x="76" y="116" width="528" height="388" />
        </clipPath>
      </defs>

      {/* Mur enduit, lambris bas, solives */}
      <rect width="1600" height="720" fill="url(#ken-wall)" stroke="none" />
      {[180, 340, 470].map((y) => (
        <path key={y} d={`M640 ${y} q40 -6 80 2 M980 ${y + 30} q50 6 90 -4`} fill="none" strokeWidth="1.2" strokeOpacity="0.2" />
      ))}
      <rect y="620" width="1600" height="100" fill="url(#ken-wood)" stroke="none" />
      <rect y="608" width="1600" height="14" fill="#5e3e22" strokeWidth="2.5" />
      <rect width="1600" height="56" fill="#4a3220" strokeWidth="3" />
      {[140, 520, 900, 1280].map((x) => (
        <rect key={x} x={x} y="0" width="40" height="70" fill="#5a3c24" strokeWidth="2.5" />
      ))}

      {/* Plancher */}
      <rect y="720" width="1600" height="280" fill="url(#ken-floor)" stroke="none" />
      {planks.map((x) => (
        <line key={x} x1={x} y1="720" x2={800 + (x - 800) * 1.35} y2="1000" strokeWidth="2" strokeOpacity="0.4" />
      ))}
      <rect y="710" width="1600" height="14" fill="#4a3220" strokeWidth="2.5" />

      {/* Fenêtre d'établi à petits carreaux, sur la cour de Furnival's Inn */}
      <g>
        <rect x="60" y="100" width="560" height="420" rx="3" fill="#6e4e30" strokeWidth="3" />
        <g clipPath="url(#ken-glass)">
          <rect x="76" y="116" width="528" height="388" fill="url(#ken-sky)" stroke="none" />
          <path d="M120 170 q30 -18 60 0 q24 -14 50 4 q-10 14 -50 10 q-30 8 -60 -14 Z" fill="#ffffff" opacity="0.7" stroke="none" />
          <path d="M420 150 q26 -14 52 0 q20 -10 40 4 q-8 12 -40 8 q-26 6 -52 -12 Z" fill="#ffffff" opacity="0.6" stroke="none" />
          {/* Façade de brique de l'autre côté de la cour */}
          <path d="M76 504 L76 250 L250 250 L250 226 L420 226 L420 250 L604 250 L604 504 Z" fill="#9a5a44" stroke="#5a3428" strokeWidth="2" />
          <path d="M76 250 L250 250 L250 226 L420 226 L420 250 L604 250" fill="none" stroke="#e4d6bc" strokeWidth="6" />
          {[100, 168, 236, 304, 372, 440, 508, 560].map((x) => (
            <g key={x}>
              <rect x={x} y="280" width="30" height="50" fill="#3e3634" stroke="#5a3428" strokeWidth="1.5" />
              <rect x={x} y="366" width="30" height="50" fill={x % 3 === 0 ? '#c9d3d4' : '#3e3634'} stroke="#5a3428" strokeWidth="1.5" />
              <line x1={x} y1="305" x2={x + 30} y2="305" stroke="#5a3428" strokeWidth="1" />
            </g>
          ))}
          <path d="M300 504 L300 440 Q330 410 360 440 L360 504 Z" fill="#4e3424" stroke="#3a2418" strokeWidth="2" />
          <rect x="76" y="470" width="528" height="34" fill="#8a8478" stroke="none" />
          {[90, 150, 210, 270, 390, 450, 510, 570].map((x) => (
            <path key={x} d={`M${x} 478 h40 M${x + 20} 492 h40`} stroke="#5e594e" strokeWidth="1.5" fill="none" />
          ))}
        </g>
        {mullions.map((x) => (
          <line key={x} x1={x} y1="116" x2={x} y2="504" stroke="#5a3c24" strokeWidth="4" />
        ))}
        {transoms.map((y) => (
          <line key={y} x1="76" y1={y} x2="604" y2={y} stroke="#5a3c24" strokeWidth="4" />
        ))}
        <rect x="50" y="512" width="580" height="18" rx="2" fill="#7a5634" strokeWidth="2.5" />
      </g>

      {/* La planche de H4, épinglée au mur */}
      <g>
        <path d="M684 156 L896 150 L900 378 L680 384 Z" fill="#efe4c8" strokeWidth="2.5" />
        {[
          [690, 160],
          [890, 156],
          [892, 372],
          [688, 378],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="url(#ken-brass)" strokeWidth="1.2" />
        ))}
        <g strokeWidth="1.6" fill="none">
          <circle cx="790" cy="264" r="84" />
          <circle cx="790" cy="264" r="78" strokeOpacity="0.5" />
          <circle cx="808" cy="236" r="40" strokeDasharray="3 3" />
          <circle cx="808" cy="236" r="4" fill={OUT} />
          <path d="M808 236 m-30 0 a30 30 0 1 0 60 0 a30 30 0 1 0 -60 0" strokeOpacity="0.4" />
          {[
            [752, 290, 18],
            [776, 316, 12],
            [826, 302, 15],
            [756, 238, 10],
          ].map(([x, y, r]) => (
            <g key={x}>
              <circle cx={x} cy={y} r={r} />
              <circle cx={x} cy={y} r="2.5" fill={OUT} />
            </g>
          ))}
          <path d="M716 264 L864 264 M790 190 L790 338" strokeOpacity="0.25" />
        </g>
        <path d="M700 362 L760 362 M820 362 L880 360 M716 176 l20 0" stroke="#6a6a6a" strokeWidth="1.2" />
        <text x="790" y="372" fontSize="10" textAnchor="middle" fill={OUT} stroke="none" fontFamily="'Cormorant Garamond', serif" fontStyle="italic">
          Tab. I
        </text>
      </g>

      {/* Porte de l'atelier, derrière l'horloger */}
      <g>
        <rect x="1010" y="140" width="250" height="476" fill="#5a3c24" strokeWidth="3" />
        <rect x="1028" y="158" width="214" height="458" fill="url(#ken-wood)" strokeWidth="2.5" />
        {[
          [1046, 176],
          [1144, 176],
          [1046, 400],
          [1144, 400],
        ].map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="80" height="196" rx="4" fill="#ffffff" fillOpacity="0.05" strokeWidth="2" strokeOpacity="0.6" />
        ))}
        <circle cx="1228" cy="400" r="7" fill="url(#ken-brass)" strokeWidth="1.5" />
        {/* Habit pendu à une patère */}
        <circle cx="1060" cy="190" r="5" fill="url(#ken-brass)" strokeWidth="1.2" />
        <path d="M1060 192 Q1030 200 1030 260 L1028 380 L1094 380 L1090 260 Q1090 200 1060 192 Z" fill="#4a3a2c" strokeWidth="2.5" />
      </g>

      {/* Étagère des fournitures */}
      <g>
        {[200, 310, 420].map((y) => (
          <g key={y}>
            <rect x="1296" y={y} width="270" height="12" rx="2" fill="#6e4e30" strokeWidth="2.2" />
            <path d={`M1312 ${y + 12} L1312 ${y + 40} L1334 ${y + 12} M1550 ${y + 12} L1550 ${y + 40} L1528 ${y + 12}`} fill="none" strokeWidth="3.5" />
          </g>
        ))}
        {BOXES.map(([x, y, w, h, fill]) => (
          <g key={`${x}-${y}`}>
            <rect x={x} y={y - h} width={w} height={h} rx="2" fill={fill} strokeWidth="2" />
            <rect x={x + w / 2 - 14} y={y - h + 10} width="28" height="12" fill="#efe4c8" strokeWidth="1" />
            <line x1={x + w / 2 - 9} y1={y - h + 16} x2={x + w / 2 + 9} y2={y - h + 16} strokeWidth="1" strokeOpacity="0.6" />
          </g>
        ))}
        {/* Feuilles de laiton roulées */}
        <ellipse cx="1340" cy="128" rx="10" ry="6" fill="url(#ken-brass)" strokeWidth="1.5" />
        <rect x="1330" y="128" width="20" height="60" fill="url(#ken-brass)" strokeWidth="1.5" transform="rotate(8 1340 160)" />
      </g>

      {/* Meuble à tiroirs */}
      <g>
        <ellipse cx="1430" cy="902" rx="150" ry="14" fill="#1c120a" opacity="0.35" stroke="none" filter="url(#ken-blur)" />
        <rect x="1300" y="520" width="260" height="376" rx="3" fill="url(#ken-bench)" strokeWidth="2.5" />
        <rect x="1292" y="508" width="276" height="16" rx="2" fill="#7a5634" strokeWidth="2.5" />
        {Array.from({ length: 6 }, (_, r) => r).flatMap((r) =>
          [0, 1, 2].map((c) => (
            <g key={`${r}-${c}`}>
              <rect x={1312 + c * 82} y={534 + r * 58} width="74" height="50" rx="2" fill="#ffffff" fillOpacity="0.05" strokeWidth="1.8" />
              <circle cx={1349 + c * 82} cy={559 + r * 58} r="4" fill="url(#ken-brass)" strokeWidth="1" />
            </g>
          )),
        )}
        {/* Une pendule de voyage posée dessus */}
        <rect x="1400" y="440" width="60" height="68" rx="6" fill="#5e3e22" strokeWidth="2.2" />
        <circle cx="1430" cy="468" r="18" fill="#f5ead0" strokeWidth="1.8" />
        <path d="M1430 468 v-12 M1430 468 l9 4" strokeWidth="2" />
      </g>

      {/* Rai de lumière et poussières */}
      <path d="M76 116 L604 116 L1000 900 L230 900 Z" fill="url(#ken-beam)" stroke="none" pointerEvents="none" />
      <g className="scene-dust" fill="#fff6dc" stroke="none" pointerEvents="none">
        {DUST.map(([x, y, r], i) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} style={{ animationDelay: `${(i * 1.6) % 9}s` }} />
        ))}
      </g>

      {/* L'établi */}
      <g>
        <ellipse cx="520" cy="900" rx="460" ry="20" fill="#1c120a" opacity="0.4" stroke="none" filter="url(#ken-blur)" />
        {[50, 960].map((x) => (
          <path key={x} d={`M${x} 700 h28 l-4 192 h-20 Z`} fill="#4e341e" strokeWidth="2.5" />
        ))}
        <path d="M80 860 L960 860" stroke="#4e341e" strokeWidth="12" />
        <rect x="36" y="612" width="960" height="90" rx="3" fill="url(#ken-bench)" strokeWidth="2.5" />
        {[56, 246, 436, 626, 816].map((x) => (
          <g key={x}>
            <rect x={x} y="626" width="162" height="62" rx="3" fill="none" strokeWidth="2" strokeOpacity="0.7" />
            <circle cx={x + 81} cy="657" r="5" fill="url(#ken-brass)" strokeWidth="1.2" />
          </g>
        ))}
        <path d="M26 590 L1006 590 L1010 614 L22 614 Z" fill="#8e6a42" strokeWidth="2.5" />
        {/* Cheville d'établi */}
        <path d="M200 590 L214 560 L250 560 L262 590 Z" fill="#b8946a" strokeWidth="2" />
      </g>

      {/* Pièces sous la loupe, sur un papier de soie */}
      <g>
        <path d="M296 590 L486 590 L476 566 L306 566 Z" fill="#fbf8f0" strokeWidth="1.5" />
        {/* Roue d'échappement en acier trempé */}
        <circle cx="336" cy="574" r="15" fill="url(#ken-steel)" strokeWidth="1.8" />
        {Array.from({ length: 12 }, (_, i) => i * 30).map((a) => (
          <path key={a} d="M336 557 l3 -5 l1 6" fill="none" strokeWidth="1.2" transform={`rotate(${a} 336 574)`} />
        ))}
        <circle cx="336" cy="574" r="3" fill={OUT} />
        {/* Petite fusée */}
        <path d="M392 586 L418 586 L412 562 L398 562 Z" fill="url(#ken-brass)" strokeWidth="1.5" />
        {[568, 574, 580].map((y) => (
          <line key={y} x1="396" y1={y} x2="414" y2={y + 2} strokeWidth="0.9" />
        ))}
        {/* Spiral bleui */}
        <path d="M452 578 m-3 0 a3 3 0 1 1 6 0 a6 6 0 1 1 -12 0 a9 9 0 1 1 18 0 a12 12 0 1 1 -24 0" fill="none" stroke="#2e4a7a" strokeWidth="1.4" />
        {/* Palettes de diamant, qui scintillent */}
        <path d="M364 584 l5 -6 l5 6 l-5 4 Z" fill="#eef6ff" strokeWidth="1.2" />
        <path d="M378 584 l5 -6 l5 6 l-5 4 Z" fill="#eef6ff" strokeWidth="1.2" />
        <circle cx="369" cy="580" r="2.2" fill="#ffffff" stroke="none" className="scene-star" />
        <circle cx="383" cy="580" r="2.2" fill="#ffffff" stroke="none" className="scene-star" style={{ animationDelay: '2.1s' }} />
        {/* Loupe sur pied */}
        <path d="M466 590 L466 516 L404 516" fill="none" stroke="#5a4a3a" strokeWidth="4" />
        <circle cx="390" cy="530" r="18" fill="#cfe0ea" fillOpacity="0.45" strokeWidth="3" />
        <path d="M380 522 q6 -4 12 -2" fill="none" stroke="#ffffff" strokeWidth="2" />
      </g>

      {/* Tour d'horloger mû à l'archet */}
      <g>
        <rect x="532" y="570" width="160" height="20" rx="2" fill="#5a4a3a" strokeWidth="2" />
        <rect x="552" y="526" width="22" height="46" rx="3" fill="url(#ken-steel)" strokeWidth="2" />
        <rect x="652" y="526" width="22" height="46" rx="3" fill="url(#ken-steel)" strokeWidth="2" />
        <line x1="574" y1="540" x2="652" y2="540" stroke="#9aa3a8" strokeWidth="3" />
        <circle cx="610" cy="540" r="8" fill="url(#ken-brass)" strokeWidth="1.5" />
        <path d="M528 500 Q610 470 694 500" fill="none" stroke="#7a5634" strokeWidth="5" />
        <path d="M528 500 L602 536 M694 500 L618 544" fill="none" strokeWidth="1.2" />
        <path d="M676 592 L700 592 L700 600 L676 600 Z" fill="#9aa3a8" strokeWidth="1.2" />
      </g>

      {/* Le livre de comptes, l'encrier et la plume */}
      <g>
        <path d="M784 590 L860 592 L858 560 L790 554 Z" fill="#f2e8d0" strokeWidth="2" />
        <path d="M860 592 L936 590 L930 554 L862 560 Z" fill="#f2e8d0" strokeWidth="2" />
        {[566, 574, 582].map((y) => (
          <g key={y} strokeOpacity="0.45" strokeWidth="1.1">
            <line x1="798" y1={y} x2="852" y2={y + 1} />
            <line x1="868" y1={y + 1} x2="924" y2={y} />
          </g>
        ))}
        <line x1="836" y1="558" x2="836" y2="590" stroke="#8a2f22" strokeWidth="1" strokeOpacity="0.6" />
        <line x1="910" y1="558" x2="910" y2="590" stroke="#8a2f22" strokeWidth="1" strokeOpacity="0.6" />
        <rect x="940" y="570" width="18" height="20" rx="3" fill="#2a2420" strokeWidth="1.8" />
        <path d="M950 572 Q962 540 978 512 Q970 544 954 574 Z" fill="#f4efe2" strokeWidth="1.2" />
      </g>

      {/* Tabouret */}
      <g>
        <ellipse cx="760" cy="900" rx="70" ry="10" fill="#1c120a" opacity="0.35" stroke="none" filter="url(#ken-blur)" />
        <path d="M720 790 L706 896 M800 790 L814 896 M742 796 L736 896 M778 796 L784 896" stroke="#5a3c24" strokeWidth="8" />
        <ellipse cx="760" cy="786" rx="56" ry="14" fill="#8e6a42" strokeWidth="2.5" />
      </g>

      {/* Larcum Kendall, debout, tenant une platine de montre */}
      <g>
        <ellipse cx="1135" cy="900" rx="90" ry="12" fill="#1c120a" opacity="0.45" stroke="none" filter="url(#ken-blur)" />
        <path d="M1104 820 h24 v62 h-24 Z M1142 820 h24 v62 h-24 Z" fill="#e8e0cc" strokeWidth="2.5" />
        <path d="M1096 880 h40 l2 16 h-46 Z M1134 880 h40 l4 16 h-46 Z" fill="#2a1d14" strokeWidth="2.5" />
        <path d="M1098 760 L1172 760 L1170 826 L1100 826 Z" fill="#5e4a36" strokeWidth="2.5" />
        {/* Chemise, gilet, tablier de cuir */}
        <path d="M1084 556 Q1135 538 1186 556 L1198 780 Q1135 796 1072 780 Z" fill="url(#ken-shirt)" strokeWidth="3" />
        <path d="M1104 556 L1166 556 L1174 740 L1096 740 Z" fill="#7a5232" strokeWidth="2.5" />
        {[588, 618, 648, 678, 708].map((y) => (
          <circle key={y} cx="1135" cy={y} r="3" fill="url(#ken-brass)" strokeWidth="1" />
        ))}
        <path d="M1092 646 L1178 646 L1194 834 L1076 834 Z" fill="url(#ken-apron)" strokeWidth="2.8" />
        <path d="M1098 648 L1116 560 M1172 648 L1154 560" stroke="#5a3c24" strokeWidth="3" fill="none" />
        <path d="M1112 690 h46 v28 h-46 Z" fill="none" strokeWidth="1.8" strokeOpacity="0.6" />
        {/* Bras gauche, tendu, la platine à la main */}
        <path d="M1088 568 Q1058 632 1060 698 Q1072 712 1088 704 Q1084 650 1104 602 Z" fill="url(#ken-shirt)" strokeWidth="2.5" />
        <circle cx="1072" cy="708" r="12" fill="#e6bb96" strokeWidth="2.5" />
        <circle cx="1056" cy="700" r="12" fill="url(#ken-brass)" strokeWidth="2" />
        <circle cx="1056" cy="700" r="5" fill="none" strokeWidth="1.2" />
        {/* Bras droit, le long du corps */}
        <path d="M1182 568 Q1212 640 1206 718 Q1196 732 1180 724 Q1186 660 1166 602 Z" fill="url(#ken-shirt)" strokeWidth="2.5" />
        <circle cx="1194" cy="730" r="12" fill="#e6bb96" strokeWidth="2.5" />
        {/* Cravate et cou */}
        <path d="M1124 494 h22 v44 h-22 Z" fill="#e6bb96" strokeWidth="2.5" />
        <path d="M1118 530 Q1135 548 1152 530 L1156 566 Q1135 576 1114 566 Z" fill="#f6f1e4" strokeWidth="2.5" />
        {/* Tête : le menton recouvre le haut du cou */}
        <g transform="translate(0 14)">
        <path d="M1093 460 Q1091 410 1135 402 Q1179 410 1177 460 L1171 464 Q1165 430 1135 428 Q1105 430 1099 464 Z" fill="#b9b4aa" strokeWidth="2.8" />
        <ellipse cx="1135" cy="468" rx="32" ry="40" fill="#ebc29c" strokeWidth="3" />
        <ellipse cx="1115" cy="482" rx="9" ry="6" fill="url(#ken-cheek)" stroke="none" />
        <ellipse cx="1155" cy="482" rx="9" ry="6" fill="url(#ken-cheek)" stroke="none" />
        {[466, 484].map((y) => (
          <g key={y}>
            <ellipse cx="1101" cy={y} rx="10" ry="8" fill="#b9b4aa" strokeWidth="2.2" />
            <ellipse cx="1169" cy={y} rx="10" ry="8" fill="#b9b4aa" strokeWidth="2.2" />
          </g>
        ))}
        <rect x="1138" y="428" width="20" height="14" rx="5" fill="#2a2420" strokeWidth="2" />
        <path d="M1114 452 Q1122 447 1130 451 M1140 451 Q1148 447 1156 452" fill="none" stroke="#7a6a58" strokeWidth="3.5" />
        <ellipse cx="1122" cy="462" rx="4.5" ry="3.6" fill="#ffffff" strokeWidth="1.4" />
        <ellipse cx="1148" cy="462" rx="4.5" ry="3.6" fill="#ffffff" strokeWidth="1.4" />
        <circle cx="1121" cy="463" r="2.2" fill={OUT} stroke="none" />
        <circle cx="1147" cy="463" r="2.2" fill={OUT} stroke="none" />
        <path d="M1135 462 Q1131 478 1128 484 Q1135 489 1142 484" fill="#e0b08a" strokeWidth="2.2" />
        <path d="M1124 496 Q1135 500 1146 495" fill="none" stroke="#8a4a3a" strokeWidth="2.4" />
        </g>
      </g>

      <rect width="1600" height="1000" fill="url(#ken-vignette)" stroke="none" pointerEvents="none" />
      <PaperGrain width={1600} height={1000} />
    </g>
  )
}
