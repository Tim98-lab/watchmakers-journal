/**
 * Détails du comptoir Penrose, répartis en plans (fond, sol, premier plan) pour que
 * WappingScene les intercale au bon niveau. Repère 1600 × 1000 ; les dégradés `wap-*`
 * sont définis par WappingScene.
 */

const OUT = '#3b2414'

/** Corniche, tableau d'affichage, patère, rideaux, lanterne, horloge, vue des quais. */
export function WappingWall() {
  return (
    <g>
      {/* Corniche et solives */}
      <rect y="62" width="1600" height="16" fill="#7a4a2a" strokeWidth="2" />
      {[120, 420, 720, 1020, 1320].map((x) => (
        <path key={x} d={`M${x} 0 v62 M${x + 30} 0 v62`} strokeWidth="2" strokeOpacity="0.5" />
      ))}

      {/* Patère : manteau et tricorne */}
      <g>
        <rect x="14" y="128" width="62" height="12" rx="3" fill="#6b3f22" strokeWidth="2" />
        <circle cx="30" cy="146" r="5" fill="url(#wap-brass)" strokeWidth="1.5" />
        <circle cx="60" cy="146" r="5" fill="url(#wap-brass)" strokeWidth="1.5" />
        <path d="M18 150 Q30 144 44 150 L54 330 Q40 350 22 340 Q8 260 18 150 Z" fill="#5d3a2a" strokeWidth="2.5" />
        <path d="M30 160 L34 330" strokeWidth="1.5" strokeOpacity="0.5" />
        <path d="M34 120 Q60 96 86 120 Q72 112 60 116 Q48 112 34 120 Z" fill="#2e211a" strokeWidth="2.5" />
        <path d="M30 124 Q60 104 92 124 L86 132 Q60 118 36 132 Z" fill="#3a2a20" strokeWidth="2" />
      </g>

      {/* Tableau d'affichage : connaissements, lettres, liste d'équipage */}
      <g>
        <rect x="872" y="112" width="118" height="200" rx="3" fill="#8a5a36" strokeWidth="2.5" />
        <rect x="880" y="120" width="102" height="184" fill="#b88b5c" strokeWidth="1.5" />
        {(
          [
            [886, 128, 48, 62, -4],
            [930, 134, 44, 56, 5],
            [890, 196, 58, 44, 3],
            [944, 196, 34, 70, -3],
            [888, 248, 46, 50, -6],
          ] as const
        ).map(([x, y, w, h, r]) => (
          <g key={`${x}-${y}`} transform={`rotate(${r} ${x + w / 2} ${y + h / 2})`}>
            <rect x={x} y={y} width={w} height={h} fill="#f5e9cf" strokeWidth="1.5" />
            {Array.from({ length: Math.floor(h / 9) }, (_, i) => (
              <line key={i} x1={x + 5} y1={y + 10 + i * 8} x2={x + w - 6} y2={y + 10 + i * 8} strokeWidth="1" strokeOpacity="0.4" />
            ))}
            <circle cx={x + w / 2} cy={y + 4} r="3" fill="#8a2f22" strokeWidth="1" />
          </g>
        ))}
      </g>

      {/* Lanterne suspendue */}
      <g>
        <line x1="760" y1="78" x2="760" y2="122" strokeWidth="2.5" />
        <path d="M744 122 h32 l-6 -8 h-20 Z" fill="#5a4a3a" strokeWidth="2" />
        <path d="M742 124 h36 l-4 56 h-28 Z" fill="#f8e3a6" fillOpacity="0.85" strokeWidth="2.5" />
        <path d="M760 128 v48 M748 126 l2 52 M772 126 l-2 52" strokeWidth="1.5" strokeOpacity="0.7" />
        <ellipse cx="760" cy="160" rx="6" ry="10" fill="#ffc861" stroke="none" className="scene-flame" />
        <path d="M744 180 h32 l-8 10 h-16 Z" fill="#5a4a3a" strokeWidth="2" />
        <circle cx="760" cy="155" r="40" fill="#ffd98a" opacity="0.25" stroke="none" filter="url(#wap-haze)" />
      </g>

      {/* Rideaux de la fenêtre */}
      <g>
        <path d="M968 88 Q990 92 1012 88 L1018 300 Q1004 430 1024 600 L972 604 Q962 420 976 300 Z" fill="#8a3a2c" strokeWidth="2.5" />
        <path d="M984 100 Q980 300 988 596 M1000 96 Q1006 320 1004 598" fill="none" strokeWidth="1.5" strokeOpacity="0.45" />
        <path d="M1442 88 Q1452 92 1462 88 L1462 600 L1440 600 Q1446 420 1438 300 Z" fill="#8a3a2c" strokeWidth="2.5" />
        <rect x="960" y="82" width="512" height="10" rx="5" fill="url(#wap-brass)" strokeWidth="2" />
        <path d="M972 300 Q996 286 1020 300" fill="none" stroke="#d8b46a" strokeWidth="5" />
      </g>

      {/* Maquette de navire sur l'appui de fenêtre */}
      <g>
        <path d="M1302 586 L1424 586 Q1414 600 1400 602 L1322 602 Q1310 600 1302 586 Z" fill="#7a4526" strokeWidth="2" />
        <line x1="1348" y1="586" x2="1348" y2="520" strokeWidth="2.5" />
        <line x1="1384" y1="586" x2="1384" y2="530" strokeWidth="2.5" />
        <path d="M1330 532 Q1348 540 1366 532 L1364 566 Q1348 572 1332 566 Z M1368 542 Q1384 550 1400 542 L1398 574 Q1384 578 1370 574 Z" fill="#f4ead2" strokeWidth="1.8" />
        <path d="M1348 520 L1424 586 M1384 530 L1302 586" strokeWidth="1" strokeOpacity="0.6" />
        <rect x="1340" y="602" width="46" height="6" fill="#4f2814" strokeWidth="1.5" />
      </g>

      {/* Horloge de parquet : le pendule bat la seconde */}
      <g>
        <ellipse cx="1528" cy="904" rx="70" ry="10" fill="#24120a" opacity="0.35" stroke="none" filter="url(#wap-blur)" />
        <path d="M1478 372 Q1528 340 1578 372 L1578 384 L1478 384 Z" fill="url(#wap-mahogany)" strokeWidth="2.5" />
        <rect x="1474" y="384" width="108" height="118" rx="4" fill="url(#wap-mahogany)" strokeWidth="2.5" />
        <circle cx="1528" cy="442" r="40" fill="#f5ead0" strokeWidth="2.5" />
        <circle cx="1528" cy="442" r="33" fill="none" strokeWidth="1" strokeOpacity="0.5" />
        {Array.from({ length: 12 }, (_, i) => i * 30).map((a) => (
          <line key={a} x1="1528" y1="406" x2="1528" y2="413" transform={`rotate(${a} 1528 442)`} strokeWidth="2" />
        ))}
        <line x1="1528" y1="442" x2="1528" y2="414" strokeWidth="3" />
        <line x1="1528" y1="442" x2="1548" y2="452" strokeWidth="3.5" />
        <circle cx="1528" cy="442" r="3.5" fill={OUT} />
        <rect x="1486" y="502" width="84" height="300" fill="url(#wap-mahogany)" strokeWidth="2.5" />
        <rect x="1504" y="530" width="48" height="230" rx="24" fill="#2a160a" strokeWidth="2" />
        <g className="scene-pendulum" style={{ transformOrigin: '1528px 510px' }}>
          <line x1="1528" y1="510" x2="1528" y2="712" stroke="#d8b46a" strokeWidth="3" />
          <circle cx="1528" cy="720" r="15" fill="url(#wap-brass)" strokeWidth="2" />
        </g>
        <rect x="1476" y="802" width="104" height="96" rx="3" fill="url(#wap-mahogany)" strokeWidth="2.5" />
        <rect x="1490" y="818" width="76" height="62" rx="3" fill="none" strokeWidth="1.8" strokeOpacity="0.6" />
      </g>
    </g>
  )
}

/** Tapis, cartes roulées, coffre de marin, papiers tombés, bougeoir sur le bureau. */
export function WappingFloor() {
  return (
    <g>
      {/* Tapis sous le bureau */}
      <path d="M300 760 L980 760 L1050 968 L220 968 Z" fill="#7a3a2c" strokeWidth="2.5" />
      <path d="M322 774 L958 774 L1018 952 L252 952 Z" fill="none" stroke="#d8b46a" strokeWidth="3" strokeOpacity="0.7" />
      <path d="M346 790 L934 790 L986 936 L284 936 Z" fill="#8f4a36" stroke="none" />
      {[420, 560, 700, 840].map((x) => (
        <path key={x} d={`M${x} 830 l30 30 l-30 30 l-30 -30 Z`} fill="none" stroke="#d8b46a" strokeWidth="2" strokeOpacity="0.6" />
      ))}

      {/* Cartes roulées dans un panier */}
      <g>
        <path d="M22 800 L88 800 L82 912 L28 912 Z" fill="#a8824e" strokeWidth="2.5" />
        {[810, 840, 870, 900].map((y) => (
          <line key={y} x1="24" y1={y} x2="86" y2={y} strokeWidth="1.2" strokeOpacity="0.5" />
        ))}
        {(
          [
            [34, 700, -8],
            [52, 690, 4],
            [70, 712, 10],
          ] as const
        ).map(([x, y, r]) => (
          <g key={x} transform={`rotate(${r} ${x} 800)`}>
            <rect x={x - 9} y={y} width="18" height="110" rx="9" fill="#f1e2c0" strokeWidth="2" />
            <ellipse cx={x} cy={y} rx="9" ry="4" fill="#e0cca2" strokeWidth="1.5" />
          </g>
        ))}
      </g>

      {/* Coffre de marin */}
      <g>
        <ellipse cx="1404" cy="904" rx="72" ry="10" fill="#24120a" opacity="0.35" stroke="none" filter="url(#wap-blur)" />
        <path d="M1344 800 L1462 800 L1458 900 L1348 900 Z" fill="#5f3a20" strokeWidth="2.5" />
        <path d="M1340 800 Q1403 768 1466 800 L1462 812 L1344 812 Z" fill="#7a4a2a" strokeWidth="2.5" />
        <path d="M1356 806 V896 M1450 806 V896" stroke="#2a160a" strokeWidth="6" />
        <rect x="1392" y="820" width="22" height="26" rx="3" fill="url(#wap-brass)" strokeWidth="1.5" />
        <path d="M1346 852 Q1334 852 1334 866" fill="none" strokeWidth="3" />
        <text x="1403" y="878" fontSize="14" textAnchor="middle" fill="#e2c27a" stroke="none" fontFamily="'Cormorant Garamond', serif" fontWeight="700">
          M · P
        </text>
      </g>

      {/* Papiers tombés */}
      <path d="M612 940 l64 -8 l6 32 l-62 10 Z" fill="#f5e9cf" strokeWidth="1.8" />
      <path d="M690 952 l46 6 l-4 24 l-48 -4 Z" fill="#efe0bf" strokeWidth="1.8" />
    </g>
  )
}

/** Objets posés sur le bureau, devant le mur mais derrière les personnages. */
export function WappingDesk() {
  return (
    <g>
      {/* Bougeoir et lettres */}
      <path d="M368 598 Q386 586 404 598 Z" fill="url(#wap-brass)" strokeWidth="2" />
      <rect x="380" y="548" width="12" height="46" rx="2" fill="#f8f0dc" strokeWidth="2" />
      <path d="M386 548 Q378 534 386 518 Q394 534 386 548 Z" fill="#ffc861" stroke="#e0902a" strokeWidth="1.5" className="scene-flame" />
      <circle cx="386" cy="530" r="34" fill="#ffd98a" opacity="0.3" stroke="none" filter="url(#wap-haze)" />
      <path d="M402 596 l24 -14 l10 6 l-24 14 Z" fill="#f5e9cf" strokeWidth="1.5" />
      <path d="M406 600 l24 -14 l10 6 l-24 14 Z" fill="#efe0bf" strokeWidth="1.5" />
      <circle cx="420" cy="594" r="3.5" fill="#8a2f22" stroke="none" />
    </g>
  )
}

/** Le chat du comptoir, endormi dans le rai de lumière. */
export function WappingCat() {
  return (
    <g>
      <ellipse cx="1104" cy="922" rx="70" ry="9" fill="#24120a" opacity="0.3" stroke="none" filter="url(#wap-blur)" />
      <path d="M1048 918 Q1040 872 1090 862 Q1142 854 1160 890 Q1168 916 1150 920 Z" fill="#c88a4a" strokeWidth="2.5" />
      <path d="M1060 890 Q1070 880 1082 888 M1096 872 Q1108 866 1118 874 M1126 880 Q1138 876 1146 886" fill="none" stroke="#9a6430" strokeWidth="4" />
      <path d="M1150 920 Q1178 922 1176 904 Q1172 892 1160 898" fill="none" stroke="#c88a4a" strokeWidth="9" />
      <path d="M1150 920 Q1178 922 1176 904 Q1172 892 1160 898" fill="none" strokeWidth="2" />
      <ellipse cx="1060" cy="902" rx="24" ry="20" fill="#d29857" strokeWidth="2.5" />
      <path d="M1042 890 L1040 868 L1056 884 Z M1066 884 L1078 866 L1080 890 Z" fill="#d29857" strokeWidth="2" />
      <path d="M1048 904 q5 4 10 0 M1064 904 q5 4 10 0" fill="none" strokeWidth="2" />
      <circle cx="1061" cy="910" r="2" fill="#8a3a2c" stroke="none" />
      <text x="1094" y="852" fontSize="20" fill={OUT} stroke="none" fontFamily="'Cormorant Garamond', serif" fontStyle="italic" className="scene-zzz">
        z
      </text>
    </g>
  )
}
