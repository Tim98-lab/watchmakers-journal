/**
 * Détails de la boutique Siffert pour PalaisRoyalScene (repère 1600 × 1000) : la vitrine,
 * la porte vitrée ouverte sur les galeries, et l'horloger en pied. Les dégradés `pal-*` sont
 * définis par PalaisRoyalScene.
 */

const OUT = '#3b3442'
const SKIN = '#efc6a0'

/** Montres de la vitrine, par rayon : abscisse, or (vrai) ou argent (faux). */
const SHELF_WATCHES: readonly (readonly [number, boolean])[] = [
  [140, true],
  [192, false],
  [244, true],
  [296, true],
  [348, false],
  [396, true],
]

/** Vitrine d'acajou à trois rayons de verre, sur un comptoir à tiroirs (zone 90–440 × 260–700). */
export function Vitrine() {
  return (
    <g>
      <ellipse cx="265" cy="896" rx="200" ry="12" fill="#1a2230" opacity="0.35" stroke="none" filter="url(#pal-blur)" />
      {/* Comptoir */}
      <rect x="80" y="700" width="370" height="188" fill="url(#pal-acajou)" strokeWidth="2.5" />
      {[96, 218, 340].map((x) => (
        <g key={x}>
          <rect x={x} y="716" width="100" height="70" rx="2" fill="none" strokeWidth="1.8" />
          <circle cx={x + 50} cy="751" r="5" fill="url(#pal-gilt)" strokeWidth="1.2" />
          <rect x={x} y="798" width="100" height="74" rx="2" fill="none" strokeWidth="1.8" />
        </g>
      ))}
      {/* Caisse vitrée */}
      <rect x="80" y="244" width="370" height="20" rx="2" fill="url(#pal-acajou)" strokeWidth="2.5" />
      <rect x="86" y="236" width="358" height="10" fill="url(#pal-gilt)" strokeWidth="1.8" />
      <rect x="90" y="264" width="350" height="436" fill="url(#pal-acajou)" strokeWidth="2.5" />
      <rect x="104" y="276" width="322" height="412" fill="#e8eef0" strokeWidth="2" />
      {[380, 500, 620].map((y) => (
        <g key={y}>
          <path d={`M106 ${y - 30} L424 ${y - 30} L424 ${y} L106 ${y} Z`} fill="url(#pal-velvet)" strokeWidth="1.5" />
          <rect x="104" y={y} width="322" height="6" fill="#cfe0e6" strokeWidth="1.5" />
          {SHELF_WATCHES.map(([cx, gold], i) => {
            return (
              <g key={cx}>
                <circle cx={cx} cy={y - 28} r="3.5" fill="none" stroke={gold ? '#b08a3e' : '#8a959c'} strokeWidth="2" />
                <circle cx={cx} cy={y - 12} r="15" fill={gold ? 'url(#pal-gilt)' : 'url(#pal-silver)'} strokeWidth="1.8" />
                <circle cx={cx} cy={y - 12} r="11" fill="#fbf8ee" strokeWidth="1" />
                <path d={`M${cx} ${y - 12} l0 -8 M${cx} ${y - 12} l${4 + (i % 3)} 3`} strokeWidth="1.2" />
              </g>
            )
          })}
        </g>
      ))}
      {/* Fond de vitrine : chaînes et clés de remontoir */}
      <path d="M116 676 Q150 690 184 676 Q218 690 252 676" fill="none" stroke="#c9a13e" strokeWidth="2" strokeDasharray="3 2" />
      <path d="M272 678 Q310 692 348 678" fill="none" stroke="#9aa4aa" strokeWidth="2" strokeDasharray="3 2" />
      {[368, 388, 408].map((x) => (
        <path key={x} d={`M${x} 684 v-16 m-5 0 h10 v-8 h-10 Z`} fill="url(#pal-gilt)" strokeWidth="1.2" />
      ))}
      <circle cx="244" cy="356" r="2.5" fill="#ffffff" stroke="none" className="scene-star" />
      <circle cx="140" cy="596" r="2.5" fill="#ffffff" stroke="none" className="scene-star" style={{ animationDelay: '2.4s' }} />
      {/* Reflets du verre et montants */}
      <path d="M120 280 L170 280 L120 400 Z M300 280 L330 280 L220 520 L200 520 Z" fill="#ffffff" opacity="0.28" stroke="none" />
      <rect x="262" y="276" width="6" height="412" fill="url(#pal-acajou)" strokeWidth="1.2" />
      <circle cx="256" cy="480" r="3" fill="url(#pal-gilt)" strokeWidth="1" />
      {/* Sur la vitrine : écrins et globe de verre */}
      {(
        [
          [104, 40, 22, '#2f4a6a'],
          [148, 30, 30, '#6a2a34'],
          [182, 46, 18, '#e6dcc4'],
        ] as const
      ).map(([x, w, h, c]) => (
        <rect key={x} x={x} y={236 - h} width={w} height={h} rx="3" fill={c} strokeWidth="1.8" />
      ))}
      <path d="M330 236 v-50 a34 34 0 0 1 68 0 v50 Z" fill="#e6f0f4" fillOpacity="0.5" strokeWidth="2" />
      <rect x="324" y="230" width="80" height="8" rx="2" fill="url(#pal-acajou)" strokeWidth="1.5" />
      <circle cx="364" cy="206" r="18" fill="url(#pal-gilt)" strokeWidth="1.5" />
      <circle cx="364" cy="206" r="7" fill="none" strokeWidth="1.2" />
      <path d="M342 180 q6 -14 18 -18" fill="none" stroke="#ffffff" strokeWidth="3" />
    </g>
  )
}

/**
 * Porte vitrée de la boutique (zone 1260–1560 × 140–760) : la galerie, les arcades de pierre
 * ouvertes sur le jardin et ses tilleuls, une lanterne, des promeneurs à la mode du Consulat.
 */
export function ArcadeView() {
  return (
    <g>
      <rect x="1254" y="92" width="312" height="42" rx="3" fill="#2f4a48" strokeWidth="2.5" />
      <text x="1410" y="120" fontSize="20" textAnchor="middle" fill="#e8cf8e" stroke="none" fontFamily="'Cormorant Garamond', serif" fontWeight="700" letterSpacing="3">
        SIFFERT · HORLOGER
      </text>
      <rect x="1250" y="134" width="318" height="766" fill="#8a9c98" strokeWidth="2.5" />
      <g clipPath="url(#pal-door)">
        <rect x="1272" y="152" width="276" height="606" fill="url(#pal-stone)" stroke="none" />
        {/* Plafond de la galerie et arcades sur le jardin */}
        <rect x="1272" y="152" width="276" height="60" fill="#c9c2b0" stroke="none" />
        <path d="M1272 212 L1548 212" strokeWidth="2" />
        {[1300, 1420, 1540].map((x) => (
          <g key={x}>
            <path d={`M${x - 46} 620 L${x - 46} 330 A46 46 0 0 1 ${x + 46} 330 L${x + 46} 620 Z`} fill="url(#pal-garden)" strokeWidth="2" />
            {[0, 1, 2].map((k) => (
              <ellipse key={k} cx={x - 24 + k * 24} cy={400 + (k % 2) * 30} rx="26" ry="38" fill={k % 2 ? '#8fa68a' : '#7e9878'} strokeWidth="1.2" strokeOpacity="0.6" />
            ))}
            <path d={`M${x - 46} 560 L${x + 46} 560 L${x + 46} 620 L${x - 46} 620 Z`} fill="#c8c4a8" strokeWidth="1" />
          </g>
        ))}
        {[1360, 1480].map((x) => (
          <g key={x}>
            <rect x={x - 14} y="230" width="28" height="390" fill="#e2dbc8" strokeWidth="2" />
            <rect x={x - 18} y="226" width="36" height="12" fill="#ece6d6" strokeWidth="1.5" />
          </g>
        ))}
        <path d="M1272 620 L1548 620 L1548 758 L1272 758 Z" fill="#d8d2c0" strokeWidth="1.5" />
        {[650, 690, 734].map((y) => (
          <line key={y} x1="1272" y1={y} x2="1548" y2={y} strokeWidth="1" strokeOpacity="0.4" />
        ))}
        {/* Lanterne de la galerie */}
        <path d="M1420 212 v34" strokeWidth="2" />
        <path d="M1408 246 h24 l-4 34 h-16 Z" fill="#f4ecd0" fillOpacity="0.8" strokeWidth="2" />
        <path d="M1404 246 l16 -10 l16 10 Z" fill="#4a5450" strokeWidth="1.5" />
        {/* Promeneurs : une merveilleuse en robe à taille haute, un incroyable en bicorne */}
        <g className="scene-stroll">
          <path d="M1318 712 L1330 600 L1350 600 L1362 712 Z" fill="#f6f4ee" strokeWidth="1.8" />
          <path d="M1326 610 Q1340 596 1354 610 L1358 640 Q1340 650 1322 640 Z" fill="#b8453a" strokeWidth="1.5" />
          <circle cx="1340" cy="584" r="11" fill={SKIN} strokeWidth="1.5" />
          <path d="M1326 584 Q1328 562 1342 562 Q1358 564 1356 584 Q1346 572 1326 584 Z" fill="#e8dcc0" strokeWidth="1.5" />
          <path d="M1328 636 Q1310 660 1316 690" fill="none" stroke="#b8453a" strokeWidth="4" />
        </g>
        <g className="scene-stroll scene-stroll--rev">
          <path d="M1470 712 l4 -52 h10 l2 52 Z M1490 712 l0 -52 h10 l4 52 Z" fill="#e8d6a8" strokeWidth="1.5" />
          <path d="M1466 666 L1472 606 Q1488 596 1504 606 L1510 666 Z" fill="#4e6a54" strokeWidth="1.8" />
          <path d="M1474 600 Q1488 616 1502 600 L1500 586 L1476 586 Z" fill="#ffffff" strokeWidth="1.5" />
          <circle cx="1488" cy="574" r="10" fill={SKIN} strokeWidth="1.5" />
          <path d="M1462 566 Q1488 544 1514 566 Q1488 560 1462 566 Z" fill="#2e2a30" strokeWidth="1.5" />
          <line x1="1514" y1="620" x2="1524" y2="712" strokeWidth="2.5" />
        </g>
        <g opacity="0.75">
          <path d="M1416 700 l3 -40 h12 l3 40 Z" fill="#6a5a7a" strokeWidth="1.2" />
          <circle cx="1425" cy="652" r="7" fill={SKIN} strokeWidth="1.2" />
          <path d="M1416 648 h18 l-3 -10 h-12 Z" fill="#3a3640" strokeWidth="1" />
        </g>
      </g>
      {/* Châssis de la porte */}
      <g strokeWidth="2">
        <rect x="1406" y="152" width="8" height="606" fill="#8a9c98" />
        {[330, 560].map((y) => (
          <rect key={y} x="1272" y={y - 3} width="276" height="6" fill="#8a9c98" />
        ))}
        <rect x="1272" y="152" width="276" height="606" fill="none" strokeWidth="3" />
      </g>
      <path d="M1284 170 L1320 170 L1284 260 Z M1430 170 L1456 170 L1430 236 Z" fill="#ffffff" opacity="0.3" stroke="none" />
      <rect x="1272" y="772" width="276" height="110" rx="3" fill="none" strokeWidth="2" />
      <rect x="1290" y="790" width="240" height="74" rx="3" fill="none" strokeWidth="1.5" strokeOpacity="0.6" />
      <circle cx="1394" cy="700" r="7" fill="url(#pal-gilt)" strokeWidth="1.5" />
    </g>
  )
}

/**
 * Jacob Siffert, debout dans la zone 1040–1220 × 360–905 : la quarantaine, beau parleur,
 * cheveux noirs bouclés coupés courts à la Titus, nez pointu, habit jaune moutarde, cravate
 * bouffante, loupe d'horloger pendue à un cordon noir. Il désigne l'établi d'un geste large.
 */
export function SiffertFigure() {
  return (
    <g stroke={OUT}>
      <ellipse cx="1131" cy="900" rx="80" ry="12" fill="#1a2230" opacity="0.4" stroke="none" filter="url(#pal-blur)" />
      {/* Basques de l'habit */}
      <path d="M1094 640 Q1078 750 1086 842 L1116 832 L1114 680 Z M1168 640 Q1184 750 1176 842 L1146 832 L1148 680 Z" fill="#a8822a" strokeWidth="2.5" />
      {/* Bottes à revers, culotte de nankin */}
      <path d="M1100 806 h26 v76 h-26 Z M1136 806 h26 v76 h-26 Z" fill="#2e2a32" strokeWidth="2.5" />
      <path d="M1098 802 h30 v20 h-30 Z M1134 802 h30 v20 h-30 Z" fill="#c89a64" strokeWidth="2" />
      <path d="M1094 880 h36 l2 16 h-42 Z M1132 880 h36 l6 16 h-42 Z" fill="#2e2a32" strokeWidth="2.5" />
      <path d="M1096 726 L1166 726 L1166 806 L1138 806 L1131 768 L1124 806 L1096 806 Z" fill="#e6d4a2" strokeWidth="2.5" />
      {/* Gilet blanc rayé */}
      <path d="M1106 560 L1156 560 L1160 728 L1102 728 Z" fill="#f4efe2" strokeWidth="2.5" />
      {[1112, 1120, 1142, 1150].map((x) => (
        <line key={x} x1={x} y1="572" x2={x} y2="724" stroke="#9ab4a0" strokeWidth="2" />
      ))}
      {[620, 650, 680, 708].map((y) => (
        <circle key={y} cx="1131" cy={y} r="2.8" fill="url(#pal-gilt)" strokeWidth="1" />
      ))}
      {/* Habit moutarde, grands revers, col montant */}
      <path d="M1090 556 Q1131 536 1172 556 L1182 650 Q1178 690 1166 704 Q1160 640 1150 598 L1131 612 L1112 598 Q1102 640 1096 704 Q1084 690 1080 650 Z" fill="url(#pal-mustard)" strokeWidth="2.8" />
      <path d="M1112 562 L1096 626 L1126 594 Z M1150 562 L1166 626 L1136 594 Z" fill="#d8b448" strokeWidth="2" />
      <path d="M1098 540 Q1131 518 1164 540 L1160 568 L1102 568 Z" fill="#a8822a" strokeWidth="2.5" />
      {[636, 664].map((y) => (
        <g key={y}>
          <circle cx="1100" cy={y} r="4" fill="url(#pal-gilt)" strokeWidth="1" />
          <circle cx="1162" cy={y} r="4" fill="url(#pal-gilt)" strokeWidth="1" />
        </g>
      ))}
      {/* Bras gauche tendu vers l'établi, la paume ouverte */}
      <path d="M1094 566 Q1066 592 1058 630 L1078 642 Q1086 612 1110 598 Z" fill="url(#pal-mustard)" strokeWidth="2.5" />
      <path d="M1054 626 q-6 10 0 20 l14 -4 q-4 -8 2 -14 Z" fill="#fbfaf4" strokeWidth="1.6" />
      <path d="M1048 640 Q1042 636 1046 628 L1060 632 Q1068 644 1062 650 Q1052 652 1048 640 Z" fill={SKIN} strokeWidth="2.2" />
      {/* Bras droit, poing sur la hanche */}
      <path d="M1168 562 Q1202 610 1188 664 Q1180 686 1164 686 L1160 668 Q1172 660 1174 640 Q1176 610 1156 592 Z" fill="url(#pal-mustard)" strokeWidth="2.5" />
      <ellipse cx="1162" cy="684" rx="12" ry="11" fill={SKIN} strokeWidth="2.2" />
      {/* Cravate bouffante et loupe pendue à son cordon */}
      <path d="M1120 494 h22 v36 h-22 Z" fill={SKIN} strokeWidth="2.5" />
      <path d="M1116 562 Q1098 612 1110 652" fill="none" stroke="#2a2430" strokeWidth="1.8" />
      <rect x="1101" y="650" width="18" height="22" rx="3" fill="#2e2a32" strokeWidth="1.6" />
      <ellipse cx="1110" cy="673" rx="10" ry="4" fill="#cfe4ee" stroke="#b08a3e" strokeWidth="2" />
      <path d="M1104 516 Q1131 504 1158 516 Q1168 542 1152 562 Q1131 572 1110 562 Q1094 542 1104 516 Z" fill="#fbfaf4" strokeWidth="2.5" />
      <path d="M1112 528 Q1122 540 1116 554 M1150 528 Q1140 540 1146 554 M1131 520 v12" fill="none" strokeWidth="1.3" strokeOpacity="0.5" />
      <path d="M1131 566 Q1108 550 1104 572 Q1112 584 1131 570 Q1150 584 1158 572 Q1154 550 1131 566 Z" fill="#fbfaf4" strokeWidth="2" />
      <path d="M1126 572 Q1116 596 1120 618 L1128 612 L1131 574 L1136 610 L1144 616 Q1146 594 1136 572 Z" fill="#fbfaf4" strokeWidth="1.8" />
      {/* Tête : boucles à la Titus, nez pointu, sourire engageant */}
      <ellipse cx="1101" cy="472" rx="7" ry="11" fill={SKIN} strokeWidth="2" />
      <ellipse cx="1161" cy="472" rx="7" ry="11" fill={SKIN} strokeWidth="2" />
      <ellipse cx="1131" cy="466" rx="30" ry="38" fill={SKIN} strokeWidth="3" />
      <path d="M1102 456 Q1103 476 1110 490 L1113 486 Q1108 472 1108 456 Z M1160 456 Q1159 476 1152 490 L1149 486 Q1154 472 1154 456 Z" fill="#2a2430" strokeWidth="1.2" />
      <g fill="#2a2430" stroke="#4a4250" strokeWidth="1.2">
        {(
          [
            [1105, 450, 7],
            [1110, 435, 9],
            [1123, 426, 9],
            [1139, 425, 9],
            [1153, 433, 9],
            [1158, 448, 7],
            [1120, 440, 7],
            [1134, 438, 7],
            [1147, 442, 6],
          ] as const
        ).map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
        ))}
      </g>
      <path d="M1110 456 Q1118 447 1126 453 M1136 453 Q1144 447 1152 456" fill="none" stroke="#2a2430" strokeWidth="3.2" />
      <path d="M1111 468 Q1118 460 1125 468 M1137 468 Q1144 460 1151 468" fill="none" strokeWidth="2.8" />
      <path d="M1130 466 Q1133 474 1143 481 Q1136 485 1129 482" fill="#e6b08a" strokeWidth="2.2" />
      <path d="M1116 489 Q1132 504 1148 487 Q1132 494 1116 489 Z" fill="#7a2e22" strokeWidth="2" />
      <ellipse cx="1114" cy="484" rx="7" ry="5" fill="url(#pal-cheek)" stroke="none" />
      <ellipse cx="1150" cy="484" rx="7" ry="5" fill="url(#pal-cheek)" stroke="none" />
    </g>
  )
}
