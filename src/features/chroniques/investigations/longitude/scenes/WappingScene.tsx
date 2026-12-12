import { Hourglass, PaperGrain } from '../../../scenes/EngravingDefs'
import { WappingCat, WappingDesk, WappingFloor, WappingWall } from './WappingDetails'

/** Trait des contours : brun profond, jamais noir. */
const OUT = '#3b2414'

/**
 * Comptoir Penrose à Wapping, fin juin 1772 (décor original, viewBox 1600 × 1000).
 * Style « livre d'images » : aquarelle chaude, lumière de fenêtre, personnages caricaturaux.
 * Les zones tactiles de adventure.ts reprennent les coordonnées des objets dessinés ici.
 * Reconstitution : un comptoir d'armateur sur les quais de la Tamise ; la maison Penrose est inventée.
 */
export function WappingScene() {
  const planks = Array.from({ length: 17 }, (_, i) => i * 100)
  const panels = Array.from({ length: 8 }, (_, i) => i * 200)
  return (
    <g stroke={OUT} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="wap-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9b98a" />
          <stop offset="1" stopColor="#c99c63" />
        </linearGradient>
        <linearGradient id="wap-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8e5a34" />
          <stop offset="1" stopColor="#5f3a20" />
        </linearGradient>
        <linearGradient id="wap-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a9774a" />
          <stop offset="1" stopColor="#6b4426" />
        </linearGradient>
        <linearGradient id="wap-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7e6c0" />
          <stop offset="1" stopColor="#d5e0d6" />
        </linearGradient>
        <linearGradient id="wap-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bccbc1" />
          <stop offset="1" stopColor="#8a9e97" />
        </linearGradient>
        <linearGradient id="wap-mahogany" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7a3f24" />
          <stop offset="1" stopColor="#4f2814" />
        </linearGradient>
        <linearGradient id="wap-coat" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3a4a62" />
          <stop offset="0.6" stopColor="#4c5f7a" />
          <stop offset="1" stopColor="#2e3a4d" />
        </linearGradient>
        <linearGradient id="wap-dress" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4e5b45" />
          <stop offset="0.7" stopColor="#728068" />
          <stop offset="1" stopColor="#56634c" />
        </linearGradient>
        <linearGradient id="wap-brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0d793" />
          <stop offset="1" stopColor="#a47b35" />
        </linearGradient>
        <radialGradient id="wap-light" cx="1230" cy="380" r="900" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff6dc" stopOpacity="0.75" />
          <stop offset="0.5" stopColor="#ffeec6" stopOpacity="0.25" />
          <stop offset="1" stopColor="#ffeec6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="wap-vignette" cx="0.55" cy="0.48" r="0.78">
          <stop offset="0.55" stopColor="#24120a" stopOpacity="0" />
          <stop offset="1" stopColor="#24120a" stopOpacity="0.62" />
        </radialGradient>
        <radialGradient id="wap-cheek" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#d9785a" stopOpacity="0.55" />
          <stop offset="1" stopColor="#d9785a" stopOpacity="0" />
        </radialGradient>
        <filter id="wap-blur" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id="wap-haze" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
      </defs>

      {/* Mur, lambris, plafond */}
      <rect width="1600" height="720" fill="url(#wap-wall)" stroke="none" />
      <rect y="560" width="1600" height="160" fill="url(#wap-wood)" stroke="none" />
      {panels.map((x) => (
        <rect key={x} x={x + 20} y="582" width="160" height="114" rx="6" fill="#ffffff" fillOpacity="0.05" strokeWidth="2.5" strokeOpacity="0.55" />
      ))}
      <rect y="546" width="1600" height="16" fill="#6b3f22" strokeWidth="2.5" />
      <rect width="1600" height="62" fill="#4a2a17" strokeWidth="3" />
      <path d="M0 62 H1600" strokeWidth="2" stroke="#2a160a" />

      {/* Plancher */}
      <rect y="720" width="1600" height="280" fill="url(#wap-floor)" stroke="none" />
      {planks.map((x) => (
        <line key={x} x1={x} y1="720" x2={800 + (x - 800) * 1.35} y2="1000" strokeWidth="2" strokeOpacity="0.45" />
      ))}
      <rect y="708" width="1600" height="16" fill="#4a2a17" strokeWidth="2.5" />

      {/* Carte de l'Atlantique */}
      <g>
        <rect x="80" y="115" width="355" height="280" rx="4" fill="url(#wap-mahogany)" strokeWidth="3" />
        <rect x="94" y="129" width="327" height="252" fill="#f3e4c2" strokeWidth="2" />
        <rect x="94" y="129" width="327" height="252" fill="#c9a56a" fillOpacity="0.18" stroke="none" />
        {[134, 174, 214, 254, 294, 334, 374, 414].map((x) => (
          <line key={x} x1={x} y1="129" x2={x} y2="381" strokeWidth="0.8" strokeOpacity="0.3" />
        ))}
        {[170, 230, 290, 350].map((y) => (
          <line key={y} x1="94" y1={y} x2="421" y2={y} strokeWidth="0.8" strokeOpacity="0.3" />
        ))}
        <path d="M100 134 C150 175 128 228 168 262 S160 330 205 378 L94 381 L94 129 Z" fill="#b8a473" fillOpacity="0.7" strokeWidth="2.5" />
        <path d="M418 135 C392 170 402 205 382 238 S396 305 418 380 L421 381 L421 129 Z" fill="#b8a473" fillOpacity="0.7" strokeWidth="2.5" />
        <ellipse cx="214" cy="332" rx="9" ry="4" fill="#b8a473" strokeWidth="1.8" />
        <ellipse cx="240" cy="342" rx="12" ry="4" fill="#b8a473" strokeWidth="1.8" />
        <path d="M368 160 c6 -8 14 -6 15 2 c2 10 -4 22 -12 20 c-6 -2 -6 -14 -3 -22 Z" fill="#b8a473" strokeWidth="1.8" />
        <path d="M244 338 C300 318 322 262 364 194" fill="none" stroke="#8a2f22" strokeWidth="2.5" strokeDasharray="7 6" />
        <g transform="translate(180 200)" strokeWidth="1.5">
          <circle r="22" fill="#f3e4c2" />
          {[0, 45, 90, 135].map((a) => (
            <line key={a} x1="-28" y1="0" x2="28" y2="0" transform={`rotate(${a})`} />
          ))}
          <path d="M0 -32 L6 -20 L-6 -20 Z" fill="#8a2f22" />
        </g>
        <text x="258" y="152" fontSize="16" fontStyle="italic" fill={OUT} stroke="none" textAnchor="middle" fontFamily="'Cormorant Garamond', serif">
          Mer Atlantique
        </text>
      </g>

      {/* Octant suspendu */}
      <g>
        <circle cx="570" cy="104" r="5" fill={OUT} />
        <path d="M570 110 L612 212 A110 110 0 0 1 528 212 Z" fill="none" stroke="#6b3f22" strokeWidth="9" />
        <path d="M570 110 L612 212 A110 110 0 0 1 528 212 Z" fill="none" strokeWidth="2" />
        <path d="M535 200 A98 98 0 0 0 605 200" fill="none" stroke="url(#wap-brass)" strokeWidth="7" />
        <line x1="570" y1="110" x2="596" y2="205" stroke="url(#wap-brass)" strokeWidth="5" />
        <rect x="561" y="113" width="18" height="12" rx="2" fill="#dde6e6" strokeWidth="1.5" />
        <rect x="544" y="150" width="13" height="11" rx="2" fill="#dde6e6" strokeWidth="1.5" />
      </g>

      {/* Étagère : livres, Almanach, ampoulettes */}
      <g>
        <ellipse cx="685" cy="318" rx="220" ry="8" fill="#3b2414" opacity="0.25" stroke="none" filter="url(#wap-blur)" />
        <rect x="470" y="300" width="430" height="13" rx="2" fill="#6b3f22" strokeWidth="2.5" />
        <path d="M500 313 L500 342 L522 313 M870 313 L870 342 L848 313" fill="none" strokeWidth="4" />
        {(
          [
            [482, 18, 62, '#8a3326'],
            [501, 14, 54, '#46583f'],
            [516, 22, 68, '#9a6a2c'],
            [539, 16, 58, '#354058'],
            [556, 19, 64, '#8a3326'],
            [576, 15, 50, '#6c5638'],
          ] as const
        ).map(([x, w, h, fill]) => (
          <g key={x}>
            <rect x={x} y={300 - h} width={w} height={h} rx="2" fill={fill} strokeWidth="2" />
            <line x1={x + 2} y1={310 - h} x2={x + w - 2} y2={310 - h} stroke="#e2c27a" strokeWidth="1.5" />
          </g>
        ))}
        <rect x="615" y="282" width="110" height="18" rx="2" fill="#7d6a4c" strokeWidth="2" />
        <rect x="622" y="266" width="96" height="16" rx="2" fill="#efe2c2" strokeWidth="2" />
        <text x="670" y="278" fontSize="8" textAnchor="middle" fill={OUT} stroke="none" fontFamily="'Cormorant Garamond', serif" letterSpacing="0.5">
          NAUTICAL ALMANAC
        </text>
        <Hourglass cx={785} top={212} h={88} w={56} />
        <Hourglass cx={850} top={250} h={50} w={34} />
      </g>

      {/* Fenêtre à guillotine sur la Tamise */}
      <g>
        <rect x="1000" y="100" width="455" height="510" rx="4" fill="url(#wap-mahogany)" strokeWidth="3" />
        <svg x="1020" y="120" width="415" height="470" viewBox="1020 120 415 470" overflow="hidden">
          <rect x="1020" y="120" width="415" height="300" fill="url(#wap-sky)" stroke="none" />
          <circle cx="1380" cy="190" r="70" fill="#fff6d8" opacity="0.8" stroke="none" filter="url(#wap-haze)" />
          <path d="M1060 200 q30 -18 60 0 q25 -12 45 4" fill="none" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="6" />
          <path d="M1020 418 L1020 398 L1050 398 L1050 384 L1092 384 L1092 402 L1130 402 L1130 380 L1160 370 L1190 380 L1190 400 L1250 400 L1250 388 L1300 388 L1300 405 L1340 405 L1340 392 L1390 392 L1390 404 L1435 404 L1435 418 Z" fill="#a8b4ac" stroke="#7c8a85" strokeWidth="1.5" />
          <rect x="1020" y="418" width="415" height="172" fill="url(#wap-water)" stroke="none" />
          <g className="scene-shimmer" stroke="#eef4ee" strokeOpacity="0.7" strokeWidth="2">
            {[440, 470, 505, 540, 570].map((y, i) => (
              <path key={y} d={`M${1000 + i * 30} ${y} h40 M${1110 + i * 20} ${y + 8} h60 M${1260 - i * 10} ${y + 3} h50 M${1360 + i * 8} ${y + 10} h40`} fill="none" />
            ))}
          </g>
          <g className="scene-sway" style={{ transformOrigin: '1180px 495px' }} stroke="#3b2414">
            <line x1="1150" y1="485" x2="1150" y2="140" strokeWidth="5" />
            <line x1="1212" y1="485" x2="1212" y2="170" strokeWidth="4.5" />
            {[190, 260, 330].map((y) => (
              <line key={y} x1="1112" y1={y} x2="1188" y2={y} strokeWidth="3" />
            ))}
            {[215, 280, 345].map((y) => (
              <line key={y} x1="1180" y1={y} x2="1244" y2={y} strokeWidth="2.5" />
            ))}
            <path d="M1150 140 L1250 470 M1150 140 L1095 470 M1212 170 L1270 470" fill="none" strokeWidth="1.2" strokeOpacity="0.7" />
            <path d="M1086 468 L1272 468 Q1262 500 1248 508 L1114 508 Q1098 500 1086 468 Z" fill="#5a3a22" strokeWidth="2" />
            <line x1="1098" y1="481" x2="1262" y2="481" stroke="#d8b46a" strokeWidth="2.5" />
          </g>
          <g className="scene-sway scene-sway--slow" style={{ transformOrigin: '1375px 468px' }}>
            <line x1="1372" y1="462" x2="1372" y2="250" strokeWidth="4" />
            <line x1="1340" y1="300" x2="1404" y2="300" strokeWidth="2.5" />
            <line x1="1345" y1="350" x2="1400" y2="350" strokeWidth="2.5" />
            <path d="M1328 454 L1427 454 Q1420 472 1412 477 L1344 477 Q1334 472 1328 454 Z" fill="#6a4a30" strokeWidth="1.8" />
          </g>
          <path d="M1232 545 L1310 545 Q1304 560 1296 562 L1246 562 Q1238 560 1232 545 Z" fill="#6a4a30" strokeWidth="1.8" />
          <line x1="1262" y1="545" x2="1262" y2="512" strokeWidth="2" />
        </svg>
        <rect x="1020" y="350" width="415" height="13" fill="#5a2f19" strokeWidth="2" />
        {[1156, 1294].map((x) => (
          <rect key={x} x={x} y="120" width="8" height="470" fill="#5a2f19" stroke="none" />
        ))}
        {[235, 470].map((y) => (
          <rect key={y} x="1020" y={y} width="415" height="7" fill="#5a2f19" stroke="none" />
        ))}
        <rect x="986" y="598" width="484" height="20" rx="3" fill="#7a4526" strokeWidth="2.5" />
      </g>

      {/* Gazette encadrée */}
      <g>
        <rect x="1455" y="175" width="140" height="170" rx="3" fill="url(#wap-mahogany)" strokeWidth="2.5" />
        <rect x="1466" y="186" width="118" height="148" fill="#f1e2c0" strokeWidth="1.5" />
        <text x="1525" y="206" fontSize="12" textAnchor="middle" fill={OUT} stroke="none" fontFamily="'Cormorant Garamond', serif" fontWeight="700">
          LONGITUDE
        </text>
        <text x="1525" y="221" fontSize="10" textAnchor="middle" fill={OUT} stroke="none" fontFamily="'Cormorant Garamond', serif" fontStyle="italic">
          Anno 1714
        </text>
        {Array.from({ length: 10 }, (_, i) => 233 + i * 9).map((y) => (
          <line key={y} x1="1474" y1={y} x2={y % 2 ? 1572 : 1578} y2={y} strokeWidth="1.2" strokeOpacity="0.45" />
        ))}
      </g>

      <WappingWall />

      {/* Lumière de la fenêtre : halo et rais sur le plancher */}
      <rect width="1600" height="1000" fill="url(#wap-light)" stroke="none" pointerEvents="none" />
      <g fill="#fff3d2" opacity="0.28" stroke="none" filter="url(#wap-haze)" pointerEvents="none">
        <path d="M1025 600 L1150 600 L1050 1000 L760 1000 Z" />
        <path d="M1170 600 L1290 600 L1300 1000 L1080 1000 Z" />
        <path d="M1305 600 L1430 600 L1560 1000 L1330 1000 Z" />
      </g>

      <WappingFloor />

      {/* Bureau et objets */}
      <ellipse cx="630" cy="895" rx="330" ry="26" fill="#24120a" opacity="0.35" stroke="none" filter="url(#wap-blur)" />
      <g>
        <path d="M355 700 h26 l-4 190 h-18 Z" fill="#4f2814" strokeWidth="2.5" />
        <path d="M879 700 h26 l-4 190 h-18 Z" fill="#4f2814" strokeWidth="2.5" />
        <rect x="345" y="628" width="570" height="74" rx="3" fill="url(#wap-mahogany)" strokeWidth="2.5" />
        <rect x="380" y="641" width="220" height="48" rx="4" fill="none" strokeWidth="2" strokeOpacity="0.7" />
        <rect x="660" y="641" width="220" height="48" rx="4" fill="none" strokeWidth="2" strokeOpacity="0.7" />
        <circle cx="490" cy="665" r="6" fill="url(#wap-brass)" strokeWidth="1.5" />
        <circle cx="770" cy="665" r="6" fill="url(#wap-brass)" strokeWidth="1.5" />
        <path d="M360 598 L900 598 L918 630 L342 630 Z" fill="#8a4a2a" strokeWidth="2.5" />
        <path d="M368 604 L892 604" stroke="#c98b5e" strokeOpacity="0.6" strokeWidth="2" />
      </g>
      {/* Journal de bord ouvert */}
      <g strokeWidth="2">
        <path d="M432 602 L530 604 L528 566 L444 558 Z" fill="#f6ead0" />
        <path d="M530 604 L628 602 L616 558 L532 566 Z" fill="#f6ead0" />
        {[570, 578, 586, 594].map((y) => (
          <g key={y} strokeOpacity="0.45" strokeWidth="1.2">
            <line x1="452" y1={y} x2="520" y2={y} />
            <line x1="540" y1={y} x2="608" y2={y} />
          </g>
        ))}
        <line x1="530" y1="566" x2="530" y2="604" strokeWidth="2.5" />
      </g>
      <g>
        <rect x="632" y="576" width="20" height="24" rx="3" fill="#2f3340" strokeWidth="2" />
        <path d="M642 576 C648 558 660 536 674 514 C666 540 656 560 646 578" fill="#fbf7ec" strokeWidth="1.5" />
      </g>
      {/* Montre du capitaine */}
      <g>
        <path d="M712 596 C730 606 748 602 752 592 C756 584 744 580 738 588" fill="none" stroke="#a7a294" strokeWidth="2.5" strokeDasharray="3 2" />
        <circle cx="705" cy="565" r="6" fill="none" stroke="#a7a294" strokeWidth="3" />
        <circle cx="705" cy="590" r="22" fill="#d8d3c4" strokeWidth="2.5" />
        <circle cx="705" cy="590" r="16" fill="#fbf6e8" strokeWidth="1.2" />
        <line x1="705" y1="590" x2="714" y2="585" strokeWidth="2" />
        <line x1="705" y1="590" x2="703" y2="578" strokeWidth="1.5" />
        <circle cx="698" cy="582" r="4" fill="#ffffff" opacity="0.8" stroke="none" />
      </g>
      {/* Compas de route dans sa boîte */}
      <g>
        <rect x="785" y="555" width="90" height="46" rx="4" fill="#8a5330" strokeWidth="2.5" />
        <ellipse cx="830" cy="572" rx="34" ry="13" fill="#f3e6c8" strokeWidth="2" />
        <path d="M830 562 L837 572 L830 582 L823 572 Z" fill="#8a2f22" strokeWidth="1" />
        <ellipse cx="820" cy="568" rx="8" ry="3" fill="#ffffff" opacity="0.7" stroke="none" />
      </g>
      <WappingDesk />

      {/* Loch : touret, ligne et bateau de loch */}
      <g>
        <ellipse cx="180" cy="918" rx="80" ry="12" fill="#24120a" opacity="0.35" stroke="none" filter="url(#wap-blur)" />
        <line x1="165" y1="742" x2="165" y2="915" strokeWidth="8" stroke="#4f2814" />
        <circle cx="165" cy="805" r="47" fill="#b48a58" strokeWidth="2.5" />
        {[16, 23, 30, 37].map((r) => (
          <circle key={r} cx="165" cy="805" r={r} fill="none" strokeWidth="1.8" stroke="#7c6040" />
        ))}
        <circle cx="165" cy="805" r="8" fill="#4f2814" strokeWidth="1.5" />
        <path d="M206 820 C226 850 210 880 226 902" fill="none" strokeWidth="2" />
        <path d="M200 915 L246 915 A46 46 0 0 0 200 869 Z" fill="#a8723f" strokeWidth="2.5" />
        <path d="M246 915 A46 46 0 0 0 200 869" fill="none" stroke="#7d8184" strokeWidth="5" />
      </g>
      {/* Plomb de sonde */}
      <g>
        <ellipse cx="1250" cy="918" rx="80" ry="12" fill="#24120a" opacity="0.3" stroke="none" filter="url(#wap-blur)" />
        {[0, 6, 12, 18].map((d) => (
          <ellipse key={d} cx="1240" cy={905 - d} rx={58 - d} ry={17 - d / 3} fill="none" strokeWidth="2.2" stroke="#7c6040" />
        ))}
        <path d="M1294 842 L1312 842 L1320 908 L1288 908 Z" fill="#80878b" strokeWidth="2.2" />
        <path d="M1297 848 L1301 848 L1303 900 L1296 900 Z" fill="#ffffff" opacity="0.5" stroke="none" />
        <path d="M1303 842 C1300 828 1286 822 1276 830 C1268 838 1270 870 1262 890" fill="none" strokeWidth="2" />
      </g>

      {/* Samuel Rook : trapu, barbu, bonnet de laine */}
      <g>
        <ellipse cx="312" cy="898" rx="95" ry="14" fill="#24120a" opacity="0.4" stroke="none" filter="url(#wap-blur)" />
        <ellipse cx="280" cy="884" rx="32" ry="16" fill="#2e1d12" strokeWidth="2.5" />
        <ellipse cx="346" cy="884" rx="32" ry="16" fill="#2e1d12" strokeWidth="2.5" />
        <path d="M268 838 h26 v44 h-26 Z M332 838 h26 v44 h-26 Z" fill="#cfc4ad" strokeWidth="2.5" />
        <path d="M252 770 Q312 790 374 770 L370 842 Q342 848 326 842 L314 800 L300 842 Q282 848 256 842 Z" fill="#ddd2b8" strokeWidth="2.5" />
        <path d="M245 600 Q232 700 250 790 Q312 818 376 790 Q392 700 380 600 Q312 572 245 600 Z" fill="url(#wap-coat)" strokeWidth="3" />
        <path d="M250 742 Q312 762 378 742 L378 762 Q312 782 248 762 Z" fill="#4a2a17" strokeWidth="2" />
        <rect x="300" y="744" width="24" height="18" rx="3" fill="none" stroke="#e2c27a" strokeWidth="3" />
        {[630, 668, 706].map((y) => (
          <circle key={y} cx="330" cy={y} r="5" fill="url(#wap-brass)" strokeWidth="1.5" />
        ))}
        <path d="M250 612 Q228 680 228 744 Q240 756 252 744 Q256 690 268 640 Z" fill="url(#wap-coat)" strokeWidth="2.5" />
        <circle cx="238" cy="758" r="17" fill="#e3b48a" strokeWidth="2.5" />
        <path d="M374 614 Q410 650 406 690 Q392 716 370 720 L364 700 Q384 690 384 668 Q376 645 362 636 Z" fill="url(#wap-coat)" strokeWidth="2.5" />
        <circle cx="368" cy="714" r="15" fill="#e3b48a" strokeWidth="2.5" />
        <path d="M282 574 Q312 600 344 574 L336 606 L312 594 L288 606 Z" fill="#a8412a" strokeWidth="2.5" />
        {/* Tête */}
        <ellipse cx="262" cy="512" rx="9" ry="14" fill="#e3b48a" strokeWidth="2.5" />
        <ellipse cx="362" cy="512" rx="9" ry="14" fill="#e3b48a" strokeWidth="2.5" />
        <ellipse cx="312" cy="505" rx="50" ry="56" fill="#e8bc92" strokeWidth="3" />
        <ellipse cx="282" cy="522" rx="14" ry="10" fill="url(#wap-cheek)" stroke="none" />
        <ellipse cx="342" cy="522" rx="14" ry="10" fill="url(#wap-cheek)" stroke="none" />
        <path d="M264 512 Q262 560 290 578 Q300 590 312 584 Q324 590 334 578 Q362 560 360 512 Q350 540 336 538 Q312 548 288 538 Q274 540 264 512 Z" fill="#8a7258" strokeWidth="2.5" />
        <path d="M290 540 Q300 532 312 538 Q324 532 334 540 Q324 546 312 543 Q300 546 290 540 Z" fill="#6e5a46" strokeWidth="2" />
        <circle cx="312" cy="520" r="13" fill="#df9a74" strokeWidth="2.5" />
        <circle cx="308" cy="515" r="3.5" fill="#ffffff" opacity="0.7" stroke="none" />
        <ellipse cx="292" cy="497" rx="7" ry="6" fill="#ffffff" strokeWidth="2" />
        <ellipse cx="332" cy="497" rx="7" ry="6" fill="#ffffff" strokeWidth="2" />
        <circle cx="294" cy="498" r="3.5" fill={OUT} stroke="none" />
        <circle cx="330" cy="498" r="3.5" fill={OUT} stroke="none" />
        <path d="M278 484 Q292 474 304 484 M320 484 Q332 474 346 484" fill="none" stroke="#6e5a46" strokeWidth="6" />
        <path d="M260 494 Q258 440 312 432 Q366 440 364 494 Q340 480 312 482 Q284 480 260 494 Z" fill="#9a3e28" strokeWidth="3" />
        <path d="M258 494 Q312 474 366 494 L362 480 Q312 462 262 480 Z" fill="#7e3020" strokeWidth="2.5" />
        {[284, 300, 316, 332, 348].map((x) => (
          <line key={x} x1={x} y1={442 + Math.abs(x - 316) / 4} x2={x - 2} y2={476} stroke="#6e2618" strokeWidth="1.5" />
        ))}
      </g>

      {/* Margaret Penrose : grande, élancée, sourcil levé */}
      <g>
        <ellipse cx="956" cy="902" rx="80" ry="12" fill="#24120a" opacity="0.4" stroke="none" filter="url(#wap-blur)" />
        <path d="M920 650 C900 760 888 860 896 898 L1016 898 C1024 860 1012 760 992 650 Z" fill="url(#wap-dress)" strokeWidth="3" />
        {[928, 950, 972, 994].map((x) => (
          <path key={x} d={`M${x} 668 C${x - 6} 760 ${x - 8} 840 ${x - 4} 894`} fill="none" strokeWidth="1.6" strokeOpacity="0.45" />
        ))}
        <path d="M932 534 L980 534 L992 658 L920 658 Z" fill="#4b5843" strokeWidth="3" />
        <path d="M928 536 L984 536 L956 600 Z" fill="#fbf6ea" strokeWidth="2" />
        <path d="M934 540 Q916 590 926 640 Q938 652 950 644 Q944 600 950 560 Z" fill="#4b5843" strokeWidth="2.5" />
        <path d="M978 540 Q996 590 986 640 Q974 652 962 644 Q968 600 962 560 Z" fill="#4b5843" strokeWidth="2.5" />
        <ellipse cx="956" cy="644" rx="17" ry="10" fill="#efcaa6" strokeWidth="2.5" />
        <path d="M947 470 h18 v68 h-18 Z" fill="#efcaa6" strokeWidth="2.5" />
        <g transform="translate(956 490) scale(1.3) translate(-956 -478)">
        <ellipse cx="956" cy="442" rx="27" ry="35" fill="#f2cfab" strokeWidth="3" />
        <ellipse cx="940" cy="456" rx="8" ry="6" fill="url(#wap-cheek)" stroke="none" />
        <ellipse cx="972" cy="456" rx="8" ry="6" fill="url(#wap-cheek)" stroke="none" />
        <path d="M930 432 Q934 414 948 410 M982 432 Q978 414 964 410" fill="none" stroke="#5a3a22" strokeWidth="6" />
        <path d="M921 438 Q906 396 932 380 Q956 362 980 380 Q1006 396 991 438 Q982 420 956 418 Q930 420 921 438 Z" fill="#fbf7ee" strokeWidth="3" />
        <path d="M921 438 q-6 -8 0 -14 q-6 -8 2 -14 M991 438 q6 -8 0 -14 q6 -8 -2 -14" fill="none" strokeWidth="2" />
        <path d="M926 418 Q956 400 986 418" fill="none" stroke="#8a3b3a" strokeWidth="4" />
        <path d="M938 438 Q944 434 950 437 M962 435 Q970 428 978 433" fill="none" strokeWidth="3" />
        <path d="M940 445 Q945 441 950 445" fill="#ffffff" strokeWidth="2" />
        <path d="M962 445 Q967 441 972 445" fill="#ffffff" strokeWidth="2" />
        <circle cx="945" cy="445" r="2.4" fill={OUT} stroke="none" />
        <circle cx="967" cy="445" r="2.4" fill={OUT} stroke="none" />
        <path d="M956 446 L966 460 L956 462" fill="none" strokeWidth="2" />
        <path d="M948 470 Q956 466 964 469" fill="none" stroke="#9a4a3a" strokeWidth="2.5" />
        </g>
      </g>

      <WappingCat />

      {/* Poussière dans la lumière */}
      <g className="scene-dust" fill="#fff6dc" stroke="none" pointerEvents="none">
        {[
          [1080, 640],
          [1140, 700],
          [1210, 660],
          [1260, 760],
          [1330, 690],
          [1180, 820],
        ].map(([x, y], i) => (
          <circle key={x} cx={x} cy={y} r={i % 2 ? 2.5 : 3.5} opacity="0.7" style={{ animationDelay: `${i * -1.7}s` }} />
        ))}
      </g>

      <rect width="1600" height="1000" fill="url(#wap-vignette)" stroke="none" pointerEvents="none" />
      <PaperGrain width={1600} height={1000} />
    </g>
  )
}
