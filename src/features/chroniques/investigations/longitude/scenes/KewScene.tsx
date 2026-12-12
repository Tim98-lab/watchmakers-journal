import { PaperGrain } from '../../../scenes/EngravingDefs'

/** Trait des contours : brun profond, jamais noir. */
const OUT = '#3b2414'

/** Arbres du parc vus par la fenêtre : centre, rayon, teinte. */
const TREES: readonly (readonly [number, number, number, string])[] = [
  [340, 360, 46, '#5f7a4a'],
  [400, 340, 58, '#4e6a3e'],
  [560, 350, 52, '#5f7a4a'],
  [600, 372, 36, '#6c8656'],
]

/**
 * Observatoire du roi, Richmond (Kew), juillet 1772 (décor original, viewBox 1600 × 1000).
 * Blanc de stuc et vert de jardin, grand jour. Les zones tactiles de adventure.ts reprennent
 * les coordonnées des objets dessinés ici.
 * Reconstitution : le bâtiment est historique (achevé en 1769), l'aménagement de la salle est imaginé.
 */
export function KewScene() {
  const dentils = Array.from({ length: 54 }, (_, i) => i * 30)
  const panels = Array.from({ length: 8 }, (_, i) => i * 200)
  return (
    <g stroke={OUT} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="kew-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f1ede2" />
          <stop offset="1" stopColor="#d6d0c0" />
        </linearGradient>
        <linearGradient id="kew-wainscot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6a8262" />
          <stop offset="1" stopColor="#425840" />
        </linearGradient>
        <linearGradient id="kew-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9d2c0" />
          <stop offset="1" stopColor="#9c947f" />
        </linearGradient>
        <linearGradient id="kew-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9fc0dc" />
          <stop offset="1" stopColor="#e2ecf0" />
        </linearGradient>
        <linearGradient id="kew-lawn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fae6a" />
          <stop offset="1" stopColor="#6a8a4a" />
        </linearGradient>
        <linearGradient id="kew-mahogany" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7a3f24" />
          <stop offset="1" stopColor="#4f2814" />
        </linearGradient>
        <linearGradient id="kew-gilt" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3dc9c" />
          <stop offset="1" stopColor="#b08a40" />
        </linearGradient>
        <linearGradient id="kew-stone" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#d2cfc4" />
          <stop offset="0.5" stopColor="#ece9de" />
          <stop offset="1" stopColor="#c2bfb4" />
        </linearGradient>
        <linearGradient id="kew-coat" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2f4030" />
          <stop offset="0.6" stopColor="#4c6448" />
          <stop offset="1" stopColor="#2c3c2c" />
        </linearGradient>
        <radialGradient id="kew-daylight" cx="460" cy="330" r="900" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fffbe8" stopOpacity="0.4" />
          <stop offset="1" stopColor="#fffbe8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="kew-vignette" cx="0.5" cy="0.5" r="0.78">
          <stop offset="0.55" stopColor="#2a2418" stopOpacity="0" />
          <stop offset="1" stopColor="#2a2418" stopOpacity="0.5" />
        </radialGradient>
        <radialGradient id="kew-cheek" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#d9785a" stopOpacity="0.5" />
          <stop offset="1" stopColor="#d9785a" stopOpacity="0" />
        </radialGradient>
        <filter id="kew-blur" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <clipPath id="kew-trunk">
          <rect x="112" y="372" width="76" height="400" rx="6" />
        </clipPath>
        <clipPath id="kew-view">
          <rect x="318" y="118" width="284" height="424" />
        </clipPath>
      </defs>

      {/* Murs de stuc, corniche à denticules, lambris vert */}
      <rect width="1600" height="720" fill="url(#kew-wall)" stroke="none" />
      <rect width="1600" height="40" fill="#e6e1d4" strokeWidth="2.5" />
      {dentils.map((x) => (
        <rect key={x} x={x + 6} y="40" width="16" height="14" fill="#e6e1d4" strokeWidth="1.5" />
      ))}
      <line x1="0" y1="62" x2="1600" y2="62" strokeWidth="2" />
      <rect y="600" width="1600" height="120" fill="url(#kew-wainscot)" stroke="none" />
      {panels.map((x) => (
        <rect key={x} x={x + 22} y="618" width="156" height="84" rx="4" fill="#ffffff" fillOpacity="0.06" strokeWidth="2.2" strokeOpacity="0.6" />
      ))}
      <rect y="590" width="1600" height="14" fill="#e6e1d4" strokeWidth="2.5" />

      {/* Dallage clair */}
      <rect y="720" width="1600" height="280" fill="url(#kew-floor)" stroke="none" />
      {Array.from({ length: 11 }, (_, i) => i * 160).map((x) => (
        <line key={x} x1={x} y1="720" x2={800 + (x - 800) * 1.45} y2="1000" strokeWidth="1.8" strokeOpacity="0.35" />
      ))}
      {[770, 840, 930].map((y) => (
        <line key={y} x1="0" y1={y} x2="1600" y2={y} strokeWidth="1.6" strokeOpacity="0.3" />
      ))}
      <rect y="710" width="1600" height="14" fill="#5a6e52" strokeWidth="2.5" />

      {/* Grande fenêtre à guillotine sur l'Old Deer Park */}
      <g>
        <rect x="300" y="100" width="320" height="460" rx="3" fill="#efeadc" strokeWidth="3" />
        <g clipPath="url(#kew-view)">
          <rect x="318" y="118" width="284" height="424" fill="url(#kew-sky)" stroke="none" />
          <path d="M340 190 q30 -18 60 0 q26 -14 52 4 q-12 14 -52 10 q-30 8 -60 -14 Z" fill="#ffffff" opacity="0.85" stroke="none" />
          <path d="M500 160 q22 -12 44 0 q18 -8 36 4 q-8 10 -36 8 q-22 6 -44 -12 Z" fill="#ffffff" opacity="0.75" stroke="none" />
          <rect x="318" y="380" width="284" height="162" fill="url(#kew-lawn)" stroke="none" />
          <path d="M318 384 Q420 372 602 388" fill="none" stroke="#4e6a3e" strokeWidth="2" />
          {/* La Tamise, au loin */}
          <path d="M318 400 Q430 392 602 404 L602 414 Q430 404 318 412 Z" fill="#a9c0cc" stroke="#6e8a98" strokeWidth="1.2" />
          <g className="scene-shimmer" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.5">
            <path d="M330 406 h22 M380 404 h30 M450 405 h24 M520 407 h28 M580 408 h22" fill="none" />
          </g>
          {TREES.map(([x, y, r, fill], i) => (
            <g key={x} className={i % 2 ? 'scene-sway scene-sway--slow' : 'scene-sway'} style={{ transformOrigin: `${x}px ${y + r + 40}px` }}>
              <rect x={x - 5} y={y + r - 10} width="10" height="50" fill="#5a4630" strokeWidth="1.5" />
              <circle cx={x} cy={y} r={r} fill={fill} strokeWidth="1.8" />
              <path d={`M${x - r / 2} ${y} q${r / 3} -${r / 3} ${r / 1.5} 0`} fill="none" strokeWidth="1.2" strokeOpacity="0.5" />
            </g>
          ))}
          <path d="M318 470 Q460 452 602 478" fill="none" stroke="#5f7a4a" strokeWidth="2" />
          {/* Allée de gravier */}
          <path d="M440 542 Q470 500 520 470 L530 472 Q486 504 470 542 Z" fill="#d8ccb0" strokeWidth="1.2" />
        </g>
        <path d="M460 118 L460 542 M318 330 L602 330" stroke="#efeadc" strokeWidth="10" fill="none" />
        <path d="M318 224 L602 224 M318 436 L602 436 M389 118 L389 542 M531 118 L531 542" stroke="#efeadc" strokeWidth="5" fill="none" />
        <rect x="290" y="552" width="340" height="18" rx="2" fill="#e6e1d4" strokeWidth="2.5" />
      </g>

      {/* Lumière du jour */}
      <rect width="1600" height="1000" fill="url(#kew-daylight)" stroke="none" pointerEvents="none" />

      {/* La pendule astronomique, son balancier qui bat la seconde */}
      <g>
        <ellipse cx="150" cy="898" rx="96" ry="12" fill="#2a2418" opacity="0.35" stroke="none" filter="url(#kew-blur)" />
        <path d="M74 176 Q150 128 226 176 Z" fill="url(#kew-mahogany)" strokeWidth="2.5" />
        <circle cx="150" cy="146" r="7" fill="url(#kew-gilt)" strokeWidth="1.5" />
        <rect x="70" y="176" width="160" height="176" rx="4" fill="url(#kew-mahogany)" strokeWidth="2.5" />
        <rect x="84" y="190" width="132" height="148" fill="#f8f0d8" strokeWidth="2" />
        <circle cx="150" cy="248" r="52" fill="none" strokeWidth="2" />
        {Array.from({ length: 12 }, (_, i) => i * 30).map((a) => (
          <line key={a} x1="150" y1="200" x2="150" y2="208" transform={`rotate(${a} 150 248)`} strokeWidth="2" />
        ))}
        {/* Petit cadran des secondes */}
        <circle cx="150" cy="226" r="15" fill="none" strokeWidth="1.2" />
        <line x1="150" y1="226" x2="160" y2="216" stroke="#8a2f22" strokeWidth="1.6" />
        <line x1="150" y1="248" x2="150" y2="208" strokeWidth="2.6" />
        <line x1="150" y1="248" x2="178" y2="262" strokeWidth="3.4" />
        <circle cx="150" cy="248" r="3.5" fill={OUT} />
        <text x="150" y="324" fontSize="10" textAnchor="middle" fill={OUT} stroke="none" fontFamily="'Cormorant Garamond', serif" fontStyle="italic">
          Shelton London
        </text>
        <rect x="92" y="352" width="116" height="440" fill="url(#kew-mahogany)" strokeWidth="2.5" />
        <rect x="112" y="372" width="76" height="400" rx="6" fill="#26140a" strokeWidth="2" />
        <g clipPath="url(#kew-trunk)">
          <g className="scene-pendulum" style={{ transformOrigin: '150px 376px' }}>
            <line x1="150" y1="376" x2="150" y2="720" stroke="#c9ced2" strokeWidth="3" />
            <circle cx="150" cy="738" r="22" fill="url(#kew-gilt)" strokeWidth="2" />
          </g>
          <path d="M116 376 L138 376 L116 500 Z" fill="#ffffff" opacity="0.1" stroke="none" />
        </g>
        <rect x="80" y="792" width="140" height="104" rx="3" fill="url(#kew-mahogany)" strokeWidth="2.5" />
      </g>

      {/* Le passage de Vénus, encadré */}
      <g>
        <rect x="684" y="152" width="200" height="180" rx="3" fill="url(#kew-gilt)" strokeWidth="2.5" />
        <rect x="698" y="166" width="172" height="152" fill="#f4ecd6" strokeWidth="1.8" />
        <circle cx="784" cy="238" r="58" fill="#f8e6b0" strokeWidth="2" />
        <circle cx="784" cy="238" r="58" fill="url(#eng-hatch)" opacity="0.25" stroke="none" />
        <circle cx="830" cy="212" r="6" fill={OUT} stroke="none" />
        <path d="M712 306 h40 M800 306 h56" strokeWidth="1" strokeOpacity="0.5" />
        <text x="784" y="312" fontSize="9" textAnchor="middle" fill={OUT} stroke="none" fontFamily="'Cormorant Garamond', serif" fontStyle="italic">
          3 juin 1769
        </text>
      </g>

      {/* Table de travail et cahier des comparaisons */}
      <g>
        <ellipse cx="790" cy="896" rx="170" ry="14" fill="#2a2418" opacity="0.35" stroke="none" filter="url(#kew-blur)" />
        <path d="M668 640 h20 l-6 250 h-12 Z M892 640 h20 l-6 250 h-12 Z" fill="#4f2814" strokeWidth="2.5" />
        <path d="M680 760 L900 760" stroke="#4f2814" strokeWidth="8" />
        <rect x="654" y="616" width="272" height="26" rx="3" fill="url(#kew-mahogany)" strokeWidth="2.5" />
        <path d="M646 604 L934 604 L938 620 L642 620 Z" fill="#7a3f24" strokeWidth="2.5" />
        {/* Cahier ouvert : colonnes de chiffres */}
        <path d="M704 602 L790 604 L788 562 L710 556 Z" fill="#fbf6e6" strokeWidth="2" />
        <path d="M790 604 L876 602 L868 556 L792 562 Z" fill="#fbf6e6" strokeWidth="2" />
        {[568, 576, 584, 592].map((y) => (
          <g key={y} strokeOpacity="0.5" strokeWidth="1.1">
            <path d={`M720 ${y} h12 M740 ${y} h16 M764 ${y} h16`} />
            <path d={`M802 ${y} h12 M822 ${y} h16 M846 ${y} h16`} />
          </g>
        ))}
        <line x1="790" y1="562" x2="790" y2="604" strokeWidth="2.5" />
        {/* Une montre d'épreuve et la plume */}
        <circle cx="900" cy="594" r="12" fill="#d8d3c4" strokeWidth="2" />
        <circle cx="900" cy="594" r="8" fill="#fbf6e8" strokeWidth="1" />
        <path d="M900 594 v-6 M900 594 l4 2" strokeWidth="1.2" />
        <path d="M676 598 Q690 570 716 548" fill="none" stroke="#f4efe2" strokeWidth="3" />
      </g>

      {/* L'armoire fermée où repose H5 */}
      <g>
        <ellipse cx="1030" cy="896" rx="100" ry="12" fill="#2a2418" opacity="0.35" stroke="none" filter="url(#kew-blur)" />
        <path d="M948 300 L1112 300 L1120 286 L940 286 Z" fill="#7a3f24" strokeWidth="2.5" />
        <rect x="952" y="300" width="156" height="590" rx="3" fill="url(#kew-mahogany)" strokeWidth="2.5" />
        <rect x="968" y="318" width="124" height="250" rx="3" fill="#cfe0e6" fillOpacity="0.55" strokeWidth="2.2" />
        <rect x="982" y="470" width="96" height="40" rx="6" fill="#6a1e2a" strokeWidth="1.8" />
        {/* H5 sur son coussin */}
        <circle cx="1030" cy="462" r="30" fill="#e2e2dc" strokeWidth="2.5" />
        <circle cx="1030" cy="462" r="24" fill="#fbf8ee" strokeWidth="1.5" />
        {Array.from({ length: 12 }, (_, i) => i * 30).map((a) => (
          <line key={a} x1="1030" y1="440" x2="1030" y2="444" transform={`rotate(${a} 1030 462)`} strokeWidth="1.5" />
        ))}
        <path d="M1030 462 v-16 M1030 462 l10 6" strokeWidth="1.8" />
        <rect x="1024" y="424" width="12" height="10" rx="3" fill="#e2e2dc" strokeWidth="1.5" />
        <path d="M978 330 L1010 330 L978 420 Z" fill="#ffffff" opacity="0.35" stroke="none" />
        <rect x="1084" y="430" width="10" height="20" rx="2" fill="url(#kew-gilt)" strokeWidth="1.2" />
        <rect x="968" y="588" width="58" height="280" rx="3" fill="none" strokeWidth="2" strokeOpacity="0.7" />
        <rect x="1034" y="588" width="58" height="280" rx="3" fill="none" strokeWidth="2" strokeOpacity="0.7" />
        <circle cx="1020" cy="728" r="4" fill="url(#kew-gilt)" strokeWidth="1" />
        <circle cx="1040" cy="728" r="4" fill="url(#kew-gilt)" strokeWidth="1" />
      </g>

      {/* Lunette méridienne entre ses piliers, sous la trappe du toit */}
      <g>
        <rect x="1446" y="0" width="64" height="110" fill="url(#kew-sky)" strokeWidth="2.5" />
        <path d="M1438 110 L1518 110 L1530 96 L1426 96 Z" fill="#cfc8b4" strokeWidth="2" />
        <path d="M1510 4 L1576 40 L1576 54 L1510 22 Z" fill="#b9b2a0" strokeWidth="2" />
        <rect x="1380" y="380" width="46" height="380" fill="url(#kew-stone)" strokeWidth="2.5" />
        <rect x="1532" y="380" width="46" height="380" fill="url(#kew-stone)" strokeWidth="2.5" />
        <rect x="1372" y="370" width="62" height="14" fill="#e0dcd0" strokeWidth="2" />
        <rect x="1524" y="370" width="62" height="14" fill="#e0dcd0" strokeWidth="2" />
        <path d="M1426 410 L1478 398 L1532 410 L1478 422 Z" fill="url(#kew-gilt)" strokeWidth="2" />
        <g transform="rotate(-8 1478 410)">
          <rect x="1466" y="160" width="24" height="420" rx="5" fill="url(#kew-gilt)" strokeWidth="2.5" />
          <rect x="1462" y="150" width="32" height="18" rx="3" fill="#a47b35" strokeWidth="2" />
          <rect x="1470" y="578" width="16" height="22" rx="3" fill="#6b5a3a" strokeWidth="2" />
          <circle cx="1478" cy="410" r="15" fill="url(#kew-gilt)" strokeWidth="2" />
        </g>
        <path d="M1436 470 L1452 520 M1522 470 L1506 520" stroke="#a47b35" strokeWidth="3" fill="none" />
      </g>

      {/* Stephen Demainbray, en habit vert, un feuillet à la main */}
      <g>
        <ellipse cx="1232" cy="900" rx="85" ry="12" fill="#2a2418" opacity="0.4" stroke="none" filter="url(#kew-blur)" />
        <path d="M1204 820 h22 v62 h-22 Z M1238 820 h22 v62 h-22 Z" fill="#efe8d8" strokeWidth="2.5" />
        <path d="M1196 880 h40 l2 16 h-46 Z M1234 880 h40 l4 16 h-46 Z" fill="#2a1d14" strokeWidth="2.5" />
        <rect x="1210" y="878" width="12" height="7" fill="url(#kew-gilt)" strokeWidth="1" />
        <rect x="1246" y="878" width="12" height="7" fill="url(#kew-gilt)" strokeWidth="1" />
        <path d="M1200 770 L1264 770 L1262 826 L1202 826 Z" fill="#3a3a32" strokeWidth="2.5" />
        <path d="M1184 556 Q1232 538 1280 556 L1300 826 Q1232 842 1164 826 Z" fill="url(#kew-coat)" strokeWidth="3" />
        <path d="M1214 556 L1250 556 L1254 750 L1210 750 Z" fill="#e8dcb8" strokeWidth="2.5" />
        {[586, 616, 646, 676, 706].map((y) => (
          <circle key={y} cx="1232" cy={y} r="3.2" fill="url(#kew-gilt)" strokeWidth="1" />
        ))}
        <path d="M1186 568 Q1160 640 1168 712 Q1180 724 1194 716 Q1188 650 1202 600 Z" fill="url(#kew-coat)" strokeWidth="2.5" />
        <circle cx="1180" cy="724" r="12" fill="#efc8a4" strokeWidth="2.5" />
        <path d="M1278 568 Q1310 610 1304 664 Q1294 676 1280 670 Q1284 628 1266 600 Z" fill="url(#kew-coat)" strokeWidth="2.5" />
        <circle cx="1292" cy="676" r="12" fill="#efc8a4" strokeWidth="2.5" />
        <path d="M1280 668 L1326 650 L1336 694 L1290 712 Z" fill="#fbf6e6" strokeWidth="2" />
        <path d="M1294 680 L1322 670 M1297 690 L1325 680" strokeWidth="1" strokeOpacity="0.5" />
        {/* Jabot et cou */}
        <path d="M1220 498 h24 v42 h-24 Z" fill="#efc8a4" strokeWidth="2.5" />
        <path d="M1214 530 Q1232 550 1250 530 L1254 574 Q1232 586 1210 574 Z" fill="#fbf7ee" strokeWidth="2.5" />
        {/* Tête : grande perruque à rouleaux */}
        <g transform="translate(0 14)">
        <path d="M1188 460 Q1186 404 1232 396 Q1278 404 1276 460 Q1272 492 1280 514 L1260 514 L1258 470 L1206 470 L1204 514 L1184 514 Q1192 492 1188 460 Z" fill="#f1eee6" strokeWidth="2.8" />
        <ellipse cx="1232" cy="470" rx="31" ry="40" fill="#efc8a4" strokeWidth="3" />
        <ellipse cx="1212" cy="486" rx="9" ry="6" fill="url(#kew-cheek)" stroke="none" />
        <ellipse cx="1252" cy="486" rx="9" ry="6" fill="url(#kew-cheek)" stroke="none" />
        {[462, 480, 498].map((y) => (
          <g key={y}>
            <ellipse cx="1194" cy={y} rx="11" ry="8" fill="#f1eee6" strokeWidth="2.2" />
            <ellipse cx="1270" cy={y} rx="11" ry="8" fill="#f1eee6" strokeWidth="2.2" />
          </g>
        ))}
        <path d="M1212 454 Q1220 448 1228 453 M1236 453 Q1244 448 1252 454" fill="none" stroke="#cfc8ba" strokeWidth="4" />
        <ellipse cx="1220" cy="464" rx="4.5" ry="3.6" fill="#ffffff" strokeWidth="1.4" />
        <ellipse cx="1244" cy="464" rx="4.5" ry="3.6" fill="#ffffff" strokeWidth="1.4" />
        <circle cx="1219" cy="465" r="2.2" fill={OUT} stroke="none" />
        <circle cx="1243" cy="465" r="2.2" fill={OUT} stroke="none" />
        <path d="M1214 460 Q1220 457 1226 460 M1238 460 Q1244 457 1250 460" fill="none" strokeWidth="1.4" />
        <path d="M1232 462 Q1227 480 1224 487 Q1232 492 1240 487" fill="#e4b490" strokeWidth="2.2" />
        <path d="M1222 498 Q1232 502 1242 497" fill="none" stroke="#8a4a3a" strokeWidth="2.4" />
        <path d="M1208 490 Q1212 504 1222 508 M1256 490 Q1252 504 1242 508" fill="none" strokeWidth="1.4" strokeOpacity="0.5" />
        </g>
      </g>

      <rect width="1600" height="1000" fill="url(#kew-vignette)" stroke="none" pointerEvents="none" />
      <PaperGrain width={1600} height={1000} />
    </g>
  )
}
