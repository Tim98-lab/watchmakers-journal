import { PaperGrain } from '../../../scenes/EngravingDefs'

/** Trait des contours : brun profond, jamais noir. */
const OUT = '#3b2414'

/** Nuages lents : centre, largeur, hauteur. */
const CLOUDS: readonly (readonly [number, number, number, number])[] = [
  [260, 120, 260, 60],
  [760, 90, 320, 70],
  [1240, 150, 280, 56],
  [1500, 70, 200, 46],
]

/** Toits de Plymouth : x, largeur, hauteur. */
const ROOFS: readonly (readonly [number, number, number])[] = [
  [1336, 34, 26],
  [1372, 28, 34],
  [1402, 40, 22],
  [1446, 30, 30],
  [1480, 44, 24],
  [1528, 30, 32],
  [1560, 36, 22],
]

/** Profil d'un nuage à partir de son centre. */
function cloudPath(cx: number, cy: number, w: number, h: number) {
  const l = cx - w / 2
  const r = cx + w / 2
  return `M${l} ${cy} Q${l + w * 0.1} ${cy - h * 0.7} ${l + w * 0.3} ${cy - h * 0.6} Q${l + w * 0.42} ${cy - h * 1.1} ${cx + w * 0.05} ${cy - h * 0.8} Q${r - w * 0.2} ${cy - h * 1.05} ${r - w * 0.1} ${cy - h * 0.4} Q${r + w * 0.02} ${cy - h * 0.1} ${r} ${cy} Z`
}

/**
 * Rade de Plymouth, le 12 juillet 1772, sur le pont du HMS Resolution au mouillage (décor original,
 * viewBox 1600 × 1000). Gris d'ardoise, sel et vent marin ; au loin l'île de Drake, l'Adventure et
 * la ville. Les zones tactiles de adventure.ts reprennent les coordonnées des objets dessinés ici.
 * Reconstitution : le navire, la rade et la date sont historiques ; la scène est imaginée.
 */
export function PlymouthScene() {
  const planks = Array.from({ length: 17 }, (_, i) => i * 100)
  const stanchions = Array.from({ length: 17 }, (_, i) => 20 + i * 100)
  return (
    <g stroke={OUT} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="ply-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6f7c88" />
          <stop offset="0.7" stopColor="#aeb7bc" />
          <stop offset="1" stopColor="#cdd2d2" />
        </linearGradient>
        <linearGradient id="ply-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6c7c84" />
          <stop offset="1" stopColor="#3c4a52" />
        </linearGradient>
        <linearGradient id="ply-land" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7c8870" />
          <stop offset="1" stopColor="#5a6652" />
        </linearGradient>
        <linearGradient id="ply-deck" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b2a184" />
          <stop offset="1" stopColor="#77684e" />
        </linearGradient>
        <linearGradient id="ply-rail" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a4632" />
          <stop offset="1" stopColor="#3a2c1e" />
        </linearGradient>
        <linearGradient id="ply-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6e4a2c" />
          <stop offset="1" stopColor="#44301c" />
        </linearGradient>
        <linearGradient id="ply-brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0d793" />
          <stop offset="1" stopColor="#a47b35" />
        </linearGradient>
        <linearGradient id="ply-coat" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4a3626" />
          <stop offset="0.6" stopColor="#6e5440" />
          <stop offset="1" stopColor="#443222" />
        </linearGradient>
        <radialGradient id="ply-vignette" cx="0.5" cy="0.5" r="0.78">
          <stop offset="0.55" stopColor="#141a1e" stopOpacity="0" />
          <stop offset="1" stopColor="#141a1e" stopOpacity="0.55" />
        </radialGradient>
        <radialGradient id="ply-cheek" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#d9785a" stopOpacity="0.55" />
          <stop offset="1" stopColor="#d9785a" stopOpacity="0" />
        </radialGradient>
        <filter id="ply-blur" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id="ply-soft" x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>

      {/* Ciel d'ardoise et nuages lents */}
      <rect width="1600" height="440" fill="url(#ply-sky)" stroke="none" />
      {CLOUDS.map(([x, y, w, h], i) => (
        <g key={x} className="scene-sway scene-sway--slow" style={{ transformOrigin: `${x}px 900px`, animationDelay: `${i * 2}s` }}>
          <path d={cloudPath(x, y + 12, w, h)} fill="#5e6a74" opacity="0.35" stroke="none" filter="url(#ply-soft)" />
          <path d={cloudPath(x, y, w, h)} fill="#e6e9e8" opacity="0.85" strokeWidth="1.4" strokeOpacity="0.4" />
        </g>
      ))}
      {/* Goélands */}
      {([
        [560, 210],
        [600, 236],
        [1080, 190],
      ] as const).map(([x, y]) => (
        <path key={x} d={`M${x - 12} ${y} q6 -8 12 0 q6 -8 12 0`} fill="none" strokeWidth="2" />
      ))}

      {/* Côtes de la rade */}
      <path d="M0 410 Q120 370 240 392 Q380 372 520 398 Q700 380 900 402 Q1100 386 1300 380 Q1450 360 1600 372 L1600 450 L0 450 Z" fill="url(#ply-land)" strokeWidth="2" />
      <path d="M0 430 Q300 418 600 426 Q900 432 1200 420 Q1400 414 1600 418" fill="none" strokeWidth="1.2" strokeOpacity="0.4" />

      {/* Plymouth, la citadelle et le Hoe */}
      <g strokeWidth="1.6">
        <path d="M1330 392 L1360 360 L1420 352 L1440 332 L1500 330 L1520 350 L1580 352 L1600 340 L1600 420 L1330 420 Z" fill="#8c9280" />
        <path d="M1440 332 L1452 318 L1488 318 L1500 330" fill="none" strokeWidth="2.2" />
        <path d="M1446 340 L1494 340 M1452 318 L1452 340 M1488 318 L1488 340" fill="none" />
        {ROOFS.map(([x, w, h]) => (
          <g key={x}>
            <rect x={x} y={392 - h} width={w} height={h} fill="#b0a690" />
            <path d={`M${x - 2} ${392 - h} L${x + w / 2} ${380 - h} L${x + w + 2} ${392 - h} Z`} fill="#6e6a64" />
          </g>
        ))}
        <rect x="1418" y="330" width="14" height="40" fill="#b0a690" />
        <path d="M1416 330 L1425 312 L1434 330 Z" fill="#6e6a64" />
        <path d="M1330 404 Q1400 396 1460 410" fill="none" stroke="#9aaa80" strokeWidth="5" />
      </g>

      {/* L'île de Drake, sa tente et son pavillon */}
      <g strokeWidth="1.8">
        <path d="M262 444 Q280 404 330 398 Q380 380 430 396 Q480 400 500 444 Z" fill="#6e7262" />
        <path d="M300 420 l14 -10 M420 410 l18 8 M360 404 l10 12" fill="none" strokeOpacity="0.5" />
        <path d="M370 398 L392 366 L414 398 Z" fill="#efe9da" />
        <line x1="392" y1="366" x2="392" y2="398" strokeWidth="1.2" />
        <line x1="440" y1="396" x2="440" y2="348" strokeWidth="2" />
        <path d="M440 350 L466 356 L440 364 Z" fill="#a8412a" className="scene-sway" style={{ transformOrigin: '440px 356px' }} />
        <rect x="336" y="384" width="22" height="16" fill="#9a8e74" />
      </g>

      {/* La mer et ses rides */}
      <rect y="440" width="1600" height="180" fill="url(#ply-sea)" stroke="none" />
      <g className="scene-shimmer" stroke="#dfe6e8" strokeOpacity="0.55" strokeWidth="2" fill="none">
        {[462, 490, 522, 556, 590].map((y, i) => (
          <path key={y} d={`M${40 + i * 30} ${y} q20 -6 40 0 M${380 - i * 20} ${y + 8} q24 -6 48 0 M${700 + i * 26} ${y} q20 -6 40 0 M${1040 - i * 16} ${y + 6} q24 -6 48 0 M${1360 + i * 18} ${y + 2} q20 -6 40 0`} />
        ))}
      </g>

      {/* L'Adventure, au mouillage */}
      <g className="scene-sway" style={{ transformOrigin: '800px 470px' }}>
        <path d="M712 446 L888 446 L872 470 L728 470 Z" fill="#3e3228" strokeWidth="2" />
        <path d="M712 446 L888 446" stroke="#c9b27a" strokeWidth="2.5" />
        <path d="M884 446 L920 432" strokeWidth="2" />
        {([
          [756, 250],
          [806, 214],
          [852, 262],
        ] as const).map(([x, top]) => (
          <g key={x}>
            <line x1={x} y1={top} x2={x} y2="446" strokeWidth="2.5" />
            <line x1={x - 26} y1={top + 40} x2={x + 26} y2={top + 40} strokeWidth="2" />
            <line x1={x - 32} y1={top + 100} x2={x + 32} y2={top + 100} strokeWidth="2" />
            <path d={`M${x - 24} ${top + 40} Q${x} ${top + 52} ${x + 24} ${top + 40}`} fill="#e6e2d4" strokeWidth="1.4" />
            <path d={`M${x - 30} ${top + 100} Q${x} ${top + 114} ${x + 30} ${top + 100}`} fill="#e6e2d4" strokeWidth="1.4" />
          </g>
        ))}
        <path d="M756 250 L712 446 M806 214 L920 432 M852 262 L888 446" fill="none" strokeWidth="0.9" strokeOpacity="0.6" />
        <path d="M806 214 L806 200 L828 206 L806 212" fill="#a8412a" strokeWidth="1" />
      </g>

      {/* Le mât d'artimon du Resolution et ses haubans */}
      <g>
        <rect x="104" y="0" width="38" height="640" fill="url(#ply-wood)" strokeWidth="2.5" />
        <rect x="98" y="120" width="50" height="16" rx="3" fill="#3a2c1e" strokeWidth="2" />
        <path d="M0 150 L300 150" stroke="#4a3626" strokeWidth="12" />
        <path d="M10 156 Q150 190 290 156" fill="#ddd6c4" strokeWidth="2" />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1="123" y1="136" x2={-20 + i * 14} y2="612" strokeWidth="2" strokeOpacity="0.8" />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={`r${i}`} x1="123" y1="136" x2={210 + i * 16} y2="612" strokeWidth="2" strokeOpacity="0.8" />
        ))}
        {[240, 320, 400, 480, 560].map((y) => (
          <path key={y} d={`M${123 - (y - 136) * 0.27} ${y} L${123 - (y - 136) * 0.16} ${y} M${123 + (y - 136) * 0.2} ${y} L${123 + (y - 136) * 0.34} ${y}`} strokeWidth="1.2" strokeOpacity="0.6" />
        ))}
        <path d="M142 20 L1600 60" fill="none" strokeWidth="1.4" strokeOpacity="0.5" />
        <path d="M142 60 L700 0" fill="none" strokeWidth="1.2" strokeOpacity="0.4" />
      </g>

      {/* Pavois et lisse du Resolution */}
      <rect y="600" width="1600" height="56" fill="url(#ply-rail)" strokeWidth="2.5" />
      <rect y="594" width="1600" height="12" fill="#6e5440" strokeWidth="2.5" />
      {stanchions.map((x) => (
        <rect key={x} x={x} y="606" width="14" height="50" fill="#4a3626" strokeWidth="1.5" />
      ))}

      {/* Pont */}
      <rect y="656" width="1600" height="344" fill="url(#ply-deck)" stroke="none" />
      {planks.map((x) => (
        <line key={x} x1={x} y1="656" x2={800 + (x - 800) * 1.5} y2="1000" strokeWidth="1.8" strokeOpacity="0.4" />
      ))}
      {[700, 760, 840, 940].map((y) => (
        <line key={y} x1="0" y1={y} x2="1600" y2={y} strokeWidth="1" strokeOpacity="0.2" />
      ))}

      {/* Claire-voie, et sur elle le coffre de K1 */}
      <g>
        <ellipse cx="670" cy="818" rx="150" ry="14" fill="#141a1e" opacity="0.35" stroke="none" filter="url(#ply-blur)" />
        <path d="M560 740 L780 740 L790 806 L550 806 Z" fill="url(#ply-wood)" strokeWidth="2.5" />
        {[590, 640, 690, 740].map((x) => (
          <line key={x} x1={x} y1="744" x2={x + 2} y2="804" strokeWidth="1.6" strokeOpacity="0.6" />
        ))}
        {/* Le coffre */}
        <rect x="596" y="672" width="150" height="70" rx="4" fill="#4e3220" strokeWidth="2.8" />
        <path d="M590 672 L752 672 L742 650 L600 650 Z" fill="#6a4428" strokeWidth="2.8" />
        {[
          [596, 672],
          [734, 672],
          [596, 730],
          [734, 730],
        ].map(([x, y]) => (
          <path key={`${x}-${y}`} d={`M${x} ${y} h12 v12 h-12 Z`} fill="url(#ply-brass)" strokeWidth="1.2" />
        ))}
        <path d="M620 686 H722 M620 726 H722" strokeWidth="1.2" strokeOpacity="0.5" />
        <path d="M660 650 Q671 638 682 650" fill="none" stroke="url(#ply-brass)" strokeWidth="4" />
      </g>

      {/* Tablette pliante et registre des montres */}
      <g>
        <path d="M818 732 L926 732 L934 744 L810 744 Z" fill="#6a4428" strokeWidth="2.2" />
        <path d="M824 744 L816 796 M920 744 L928 796 M830 770 L914 770" stroke="#4e3220" strokeWidth="5" />
        <path d="M818 730 L870 732 L868 702 L824 698 Z" fill="#f2ead2" strokeWidth="1.8" />
        <path d="M870 732 L922 730 L916 698 L872 702 Z" fill="#f2ead2" strokeWidth="1.8" />
        {[708, 716, 724].map((y) => (
          <g key={y} strokeWidth="1" strokeOpacity="0.5">
            <line x1="830" y1={y} x2="864" y2={y + 1} />
            <line x1="876" y1={y + 1} x2="912" y2={y} />
          </g>
        ))}
        <line x1="846" y1="702" x2="846" y2="730" strokeWidth="0.9" strokeOpacity="0.5" />
        <line x1="894" y1="702" x2="894" y2="730" strokeWidth="0.9" strokeOpacity="0.5" />
      </g>

      {/* Habitacle du compas, l'octant posé dessus */}
      <g>
        <ellipse cx="1028" cy="800" rx="80" ry="10" fill="#141a1e" opacity="0.35" stroke="none" filter="url(#ply-blur)" />
        <path d="M980 690 L1076 690 L1084 796 L972 796 Z" fill="url(#ply-wood)" strokeWidth="2.5" />
        <path d="M972 690 Q1028 664 1084 690 Z" fill="#7a5634" strokeWidth="2.2" />
        <rect x="1006" y="720" width="44" height="30" rx="3" fill="#cfe0e6" fillOpacity="0.6" strokeWidth="1.8" />
        <circle cx="1028" cy="735" r="9" fill="#f5ead0" strokeWidth="1.2" />
        <path d="M1028 728 L1031 735 L1028 742 L1025 735 Z" fill="#8a2f22" strokeWidth="0.8" />
        {/* L'octant */}
        <g transform="rotate(-12 1028 650)">
          <path d="M1028 612 L980 676 Q1028 694 1076 676 Z" fill="#8a6a46" fillOpacity="0.35" strokeWidth="3" />
          <path d="M980 676 Q1028 694 1076 676" fill="none" stroke="url(#ply-brass)" strokeWidth="5" />
          <line x1="1028" y1="612" x2="1046" y2="684" stroke="#3a2c1e" strokeWidth="3" />
          <rect x="1020" y="606" width="16" height="12" fill="#cfe0e6" strokeWidth="1.5" />
          <rect x="992" y="640" width="12" height="16" fill="#cfe0e6" strokeWidth="1.5" />
        </g>
      </g>

      {/* Roue du gouvernail et glène de cordage */}
      <g>
        <ellipse cx="1470" cy="900" rx="110" ry="12" fill="#141a1e" opacity="0.35" stroke="none" filter="url(#ply-blur)" />
        <rect x="1452" y="720" width="36" height="180" fill="url(#ply-wood)" strokeWidth="2.5" />
        <circle cx="1470" cy="690" r="92" fill="none" stroke="#5a4632" strokeWidth="10" />
        <circle cx="1470" cy="690" r="92" fill="none" strokeWidth="1.5" />
        <circle cx="1470" cy="690" r="22" fill="#6e4a2c" strokeWidth="2.5" />
        {Array.from({ length: 10 }, (_, i) => i * 36).map((a) => (
          <path key={a} d="M1470 668 L1470 576 M1466 586 L1466 566 Q1470 552 1474 566 L1474 586" fill="#6e4a2c" strokeWidth="2.5" transform={`rotate(${a} 1470 690)`} />
        ))}
        <ellipse cx="1330" cy="930" rx="70" ry="22" fill="#c9b994" strokeWidth="2.5" />
        <ellipse cx="1330" cy="924" rx="48" ry="14" fill="none" strokeWidth="2" />
        <ellipse cx="1330" cy="920" rx="26" ry="8" fill="none" strokeWidth="2" />
      </g>

      {/* William Wales, en habit de voyage, désignant l'île de Drake */}
      <g>
        <ellipse cx="1220" cy="900" rx="85" ry="12" fill="#141a1e" opacity="0.4" stroke="none" filter="url(#ply-blur)" />
        <path d="M1192 820 h22 v62 h-22 Z M1226 820 h22 v62 h-22 Z" fill="#e4dcc8" strokeWidth="2.5" />
        <path d="M1184 880 h40 l2 16 h-46 Z M1222 880 h40 l4 16 h-46 Z" fill="#2a1d14" strokeWidth="2.5" />
        <path d="M1188 770 L1252 770 L1250 826 L1190 826 Z" fill="#4a4238" strokeWidth="2.5" />
        <path d="M1172 556 Q1220 538 1268 556 L1290 830 Q1220 846 1150 830 Z" fill="url(#ply-coat)" strokeWidth="3" />
        {/* Pan de l'habit soulevé par le vent */}
        <path d="M1268 700 Q1300 760 1318 822 L1290 830 Z" fill="#5a4432" strokeWidth="2.5" />
        <path d="M1204 556 L1236 556 L1240 750 L1200 750 Z" fill="#a8946a" strokeWidth="2.5" />
        {[586, 616, 646, 676, 706].map((y) => (
          <circle key={y} cx="1220" cy={y} r="3.2" fill="url(#ply-brass)" strokeWidth="1" />
        ))}
        {/* Bras gauche tendu vers la rade */}
        <path d="M1176 566 Q1120 586 1080 576 Q1072 592 1082 604 Q1130 610 1190 600 Z" fill="url(#ply-coat)" strokeWidth="2.5" />
        <path d="M1080 578 Q1062 580 1058 588 Q1066 596 1080 600 Z" fill="#e8bf98" strokeWidth="2.2" />
        <path d="M1060 586 L1040 580" strokeWidth="4" stroke="#e8bf98" />
        <path d="M1060 586 L1040 580" strokeWidth="1.2" />
        {/* Bras droit, une lunette de poche à la main */}
        <path d="M1266 568 Q1296 640 1290 716 Q1280 728 1266 722 Q1270 660 1252 602 Z" fill="url(#ply-coat)" strokeWidth="2.5" />
        <circle cx="1278" cy="728" r="12" fill="#e8bf98" strokeWidth="2.5" />
        <rect x="1270" y="736" width="16" height="56" rx="3" fill="url(#ply-brass)" strokeWidth="2" />
        {/* Cravate et cou */}
        <path d="M1208 498 h24 v42 h-24 Z" fill="#e8bf98" strokeWidth="2.5" />
        <path d="M1204 530 Q1220 548 1236 530 L1240 566 Q1220 576 1200 566 Z" fill="#f4efe2" strokeWidth="2.5" />
        {/* Tête : cheveux naturels noués, le visage descend sur le cou */}
        <g transform="translate(0 14)">
        <path d="M1184 470 Q1180 410 1220 402 Q1262 410 1258 470 L1252 474 Q1252 444 1236 434 Q1220 446 1198 436 Q1188 446 1190 474 Z" fill="#5a3e28" strokeWidth="2.8" />
        <path d="M1254 458 Q1274 470 1282 490 Q1270 492 1258 478 Z" fill="#5a3e28" strokeWidth="2" />
        <ellipse cx="1220" cy="468" rx="31" ry="40" fill="#edc39c" strokeWidth="3" />
        <path d="M1192 446 Q1196 428 1212 424 Q1220 432 1230 424 Q1246 428 1250 446 Q1238 436 1230 436 Q1220 444 1210 436 Q1200 436 1192 446 Z" fill="#5a3e28" strokeWidth="2" />
        <ellipse cx="1200" cy="484" rx="9" ry="6" fill="url(#ply-cheek)" stroke="none" />
        <ellipse cx="1240" cy="484" rx="9" ry="6" fill="url(#ply-cheek)" stroke="none" />
        <path d="M1198 452 Q1206 446 1214 451 M1226 451 Q1234 446 1242 452" fill="none" stroke="#4a3220" strokeWidth="4" />
        <ellipse cx="1206" cy="462" rx="4.5" ry="3.6" fill="#ffffff" strokeWidth="1.4" />
        <ellipse cx="1234" cy="462" rx="4.5" ry="3.6" fill="#ffffff" strokeWidth="1.4" />
        <circle cx="1204" cy="463" r="2.2" fill={OUT} stroke="none" />
        <circle cx="1232" cy="463" r="2.2" fill={OUT} stroke="none" />
        <path d="M1220 462 L1228 482 L1217 484" fill="none" strokeWidth="2.2" />
        <path d="M1209 494 Q1220 500 1231 493" fill="none" stroke="#9a4a3a" strokeWidth="2.4" />
        </g>
      </g>

      <rect width="1600" height="1000" fill="url(#ply-vignette)" stroke="none" pointerEvents="none" />
      <PaperGrain width={1600} height={1000} />
    </g>
  )
}
