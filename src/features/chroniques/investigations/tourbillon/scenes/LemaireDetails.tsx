/**
 * Régulateur et personnages du cabinet Lemaire (en pied) pour LemaireScene (repère 1600 × 1000).
 * Les dégradés `lem-*` sont définis par LemaireScene. Fiction : Théodore Lemaire et son valet
 * Baptiste sont inventés ; leur costume suit la mode civile du Consulat.
 */

const OUT = '#3b2c2a'
const SKIN = '#f0c6a2'

/**
 * Régulateur de cabinet dans sa gaine d'acajou (zone 1400–1560 × 230–900) : cadran émaillé à
 * trotteuse, balancier compensé à gril qui bat la seconde derrière la vitre de la gaine.
 * Référence de Lemaire pour noter la marche de sa montre.
 */
export function Regulateur() {
  return (
    <g stroke="#3b3442">
      <ellipse cx="1480" cy="900" rx="96" ry="12" fill="#1a2230" opacity="0.4" stroke="none" filter="url(#lem-blur)" />
      <path d="M1468 264 h24 l-4 -14 q10 -10 0 -18 h-16 q-10 8 0 18 Z" fill="url(#lem-gilt)" strokeWidth="1.8" />
      <path d="M1406 290 L1480 262 L1554 290 Z" fill="url(#lem-acajou)" strokeWidth="2.2" />
      <rect x="1408" y="290" width="144" height="134" fill="url(#lem-acajou)" strokeWidth="2.5" />
      <circle cx="1480" cy="356" r="56" fill="url(#lem-gilt)" strokeWidth="2.2" />
      <circle cx="1480" cy="356" r="47" fill="#fbf8ee" strokeWidth="1.8" />
      {Array.from({ length: 60 }, (_, i) => i * 6).map((a) => (
        <line key={a} x1="1480" y1="312" x2="1480" y2={a % 30 === 0 ? 320 : 315} transform={`rotate(${a} 1480 356)`} strokeWidth={a % 30 === 0 ? 2 : 0.8} />
      ))}
      <circle cx="1480" cy="374" r="12" fill="none" strokeWidth="1" />
      <path d="M1480 356 L1480 322 M1480 356 L1458 346" strokeWidth="2.6" />
      <path d="M1480 374 l0 -10" stroke="#a8322a" strokeWidth="1.2" />
      <circle cx="1480" cy="356" r="3" fill="#3b3442" />
      <rect x="1422" y="424" width="116" height="396" fill="url(#lem-acajou)" strokeWidth="2.5" />
      <rect x="1436" y="440" width="88" height="352" rx="6" fill="#4a2c1c" strokeWidth="2" />
      <g clipPath="url(#lem-trunk)">
        <g className="scene-pendulum" style={{ transformOrigin: '1480px 444px' }}>
          {[1468, 1474, 1480, 1486, 1492].map((x, i) => (
            <line key={x} x1={x} y1={i % 2 ? 470 : 452} x2={x} y2={i % 2 ? 690 : 676} stroke={i % 2 ? '#d8b46a' : '#b8c2c8'} strokeWidth="3" />
          ))}
          <rect x="1462" y="448" width="36" height="7" rx="2" fill="#b8c2c8" strokeWidth="1.2" />
          <rect x="1462" y="684" width="36" height="7" rx="2" fill="#b8c2c8" strokeWidth="1.2" />
          <line x1="1480" y1="690" x2="1480" y2="726" stroke="#b8c2c8" strokeWidth="3.5" />
          <ellipse cx="1480" cy="748" rx="26" ry="22" fill="url(#lem-gilt)" strokeWidth="2" />
        </g>
        <path d="M1442 446 L1462 446 L1442 560 Z" fill="#ffffff" opacity="0.12" stroke="none" />
      </g>
      <rect x="1436" y="440" width="88" height="352" rx="6" fill="none" stroke="url(#lem-gilt)" strokeWidth="4" />
      <rect x="1412" y="820" width="136" height="70" fill="url(#lem-acajou)" strokeWidth="2.5" />
      <path d="M1430 836 h100 v38 h-100 Z" fill="none" stroke="#c9a13e" strokeWidth="1.5" />
      <rect x="1404" y="886" width="152" height="12" rx="2" fill="#7e4228" strokeWidth="2" />
    </g>
  )
}

/**
 * Théodore Lemaire, debout dans la zone 980–1160 × 360–905 : la cinquantaine, rond et rougeaud,
 * crâne chauve et favoris gris, petites lunettes rondes, cravate très haute, frac vert bouteille,
 * gilet chamois barré d'une chaîne de montre en or, culotte sombre, bas blancs, souliers à boucle.
 */
export function LemaireFigure() {
  return (
    <g stroke={OUT}>
      <ellipse cx="1070" cy="900" rx="88" ry="12" fill="#1a2230" opacity="0.4" stroke="none" filter="url(#lem-blur)" />
      {/* Basques du frac, derrière les jambes */}
      <path d="M1010 640 Q990 740 1000 836 L1036 826 L1034 660 Z" fill="#24463a" strokeWidth="2.5" />
      <path d="M1130 640 Q1150 740 1140 836 L1104 826 L1106 660 Z" fill="#24463a" strokeWidth="2.5" />
      {/* Bas blancs, souliers à boucle */}
      <path d="M1036 800 h28 q4 40 -2 82 h-24 q-6 -42 -2 -82 Z M1078 800 h28 q4 40 -2 82 h-24 q-6 -42 -2 -82 Z" fill="#f4f2ec" strokeWidth="2.5" />
      <path d="M1028 880 h40 l4 16 h-48 Z M1074 880 h40 l6 16 h-48 Z" fill="#2c2830" strokeWidth="2.5" />
      <rect x="1042" y="881" width="14" height="9" rx="2" fill="url(#lem-gilt)" strokeWidth="1.2" />
      <rect x="1088" y="881" width="14" height="9" rx="2" fill="url(#lem-gilt)" strokeWidth="1.2" />
      {/* Culotte sombre */}
      <path d="M1026 728 L1116 728 L1112 810 L1080 810 L1072 772 L1064 810 L1030 810 Z" fill="#3c3a46" strokeWidth="2.5" />
      <circle cx="1040" cy="802" r="2.5" fill="url(#lem-gilt)" strokeWidth="0.8" />
      <circle cx="1102" cy="802" r="2.5" fill="url(#lem-gilt)" strokeWidth="0.8" />
      {/* Gilet chamois, bien rempli */}
      <path d="M1022 572 Q1002 650 1014 704 Q1030 752 1070 754 Q1110 752 1126 704 Q1138 650 1118 572 Z" fill="url(#lem-buff)" strokeWidth="2.8" />
      {[604, 630, 656, 682, 708].map((y) => (
        <circle key={y} cx="1070" cy={y} r="3" fill="#e8d6a8" strokeWidth="1" />
      ))}
      <path d="M1032 690 l16 2 M1092 692 l16 -2" strokeWidth="1.6" />
      {/* Chaîne de montre et breloques */}
      <path d="M1040 692 Q1064 718 1100 692" fill="none" stroke="#c9a13e" strokeWidth="2.6" />
      <path d="M1070 712 v22" stroke="#c9a13e" strokeWidth="2" />
      <path d="M1064 734 h12 l-2 12 h-8 Z" fill="url(#lem-gilt)" strokeWidth="1.2" />
      <circle cx="1084" cy="726" r="4" fill="url(#lem-gilt)" strokeWidth="1" />
      {/* Frac vert bouteille : corps, revers, col montant */}
      <path d="M1002 566 Q1070 540 1138 566 L1148 650 Q1144 684 1130 694 Q1124 630 1106 594 L1070 606 L1034 594 Q1016 630 1010 694 Q996 684 992 650 Z" fill="url(#lem-green)" strokeWidth="2.8" />
      <path d="M1034 566 L1050 622 L1066 576 Z M1106 566 L1090 622 L1074 576 Z" fill="#2c5644" strokeWidth="2" />
      <path d="M1028 542 Q1070 522 1112 542 L1106 570 L1034 570 Z" fill="#24463a" strokeWidth="2.5" />
      {[612, 640, 668].map((y) => (
        <g key={y}>
          <circle cx="1022" cy={y} r="3.5" fill="url(#lem-gilt)" strokeWidth="1" />
          <circle cx="1118" cy={y} r="3.5" fill="url(#lem-gilt)" strokeWidth="1" />
        </g>
      ))}
      {/* Bras gauche le long du corps, bras droit la main sur le ventre */}
      <path d="M1004 572 Q976 650 984 752 Q998 766 1014 756 Q1010 680 1026 612 Z" fill="url(#lem-green)" strokeWidth="2.5" />
      <path d="M984 744 h30 v10 h-30 Z" fill="#f4f2ec" strokeWidth="1.5" />
      <ellipse cx="998" cy="768" rx="13" ry="14" fill={SKIN} strokeWidth="2.5" />
      <path d="M1136 572 Q1166 640 1134 694 L1110 684 Q1128 644 1118 606 Z" fill="url(#lem-green)" strokeWidth="2.5" />
      <path d="M1112 676 l20 12 l-6 8 l-20 -12 Z" fill="#f4f2ec" strokeWidth="1.5" />
      <ellipse cx="1102" cy="690" rx="16" ry="11" fill={SKIN} strokeWidth="2.5" />
      {/* Cravate très haute, nouée court */}
      <path d="M1036 516 Q1070 504 1104 516 L1108 562 Q1070 576 1032 562 Z" fill="#fbfaf4" strokeWidth="2.5" />
      <path d="M1046 528 Q1070 536 1094 528 M1044 546 Q1070 554 1096 546" fill="none" strokeWidth="1.2" strokeOpacity="0.45" />
      <path d="M1060 564 L1070 572 L1080 564 L1084 590 L1070 580 L1056 590 Z" fill="#fbfaf4" strokeWidth="2" />
      {/* Tête : crâne chauve, favoris gris, lunettes rondes */}
      <ellipse cx="1028" cy="484" rx="9" ry="13" fill={SKIN} strokeWidth="2.2" />
      <ellipse cx="1112" cy="484" rx="9" ry="13" fill={SKIN} strokeWidth="2.2" />
      <path d="M1028 480 Q1026 432 1070 430 Q1114 432 1112 480 Q1114 520 1070 528 Q1026 520 1028 480 Z" fill={SKIN} strokeWidth="3" />
      <path d="M1048 444 Q1060 436 1076 438" fill="none" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="5" />
      <path d="M1030 470 Q1022 452 1034 446 Q1032 460 1042 462 Q1036 492 1044 516 Q1030 506 1030 470 Z" fill="#cfd0cc" strokeWidth="2" />
      <path d="M1110 470 Q1118 452 1106 446 Q1108 460 1098 462 Q1104 492 1096 516 Q1110 506 1110 470 Z" fill="#cfd0cc" strokeWidth="2" />
      <ellipse cx="1050" cy="498" rx="11" ry="8" fill="url(#lem-cheek)" stroke="none" />
      <ellipse cx="1090" cy="498" rx="11" ry="8" fill="url(#lem-cheek)" stroke="none" />
      <path d="M1044 462 Q1054 456 1064 462 M1076 462 Q1086 456 1096 462" fill="none" stroke="#b9b8b2" strokeWidth="4.5" />
      <circle cx="1055" cy="476" r="3" fill={OUT} stroke="none" />
      <circle cx="1085" cy="476" r="3" fill={OUT} stroke="none" />
      <g fill="#dfeaf0" fillOpacity="0.35" stroke="#9a7a3a" strokeWidth="2">
        <circle cx="1055" cy="476" r="10" />
        <circle cx="1085" cy="476" r="10" />
      </g>
      <path d="M1065 476 Q1070 472 1075 476 M1045 474 L1034 470 M1095 474 L1106 470" fill="none" stroke="#9a7a3a" strokeWidth="1.8" />
      <ellipse cx="1070" cy="494" rx="10" ry="9" fill="#e8a088" strokeWidth="2.2" />
      <path d="M1058 512 Q1070 506 1082 512" fill="none" stroke="#8a3a2e" strokeWidth="2.6" />
      <path d="M1050 520 Q1070 532 1090 520" fill="none" strokeWidth="1.4" strokeOpacity="0.5" />
    </g>
  )
}

/**
 * Baptiste, debout dans la zone 320–500 × 400–905 : une vingtaine d'années, grand et maigre,
 * inquiet, cheveux bruns courts, livrée gris-bleu à boutons de laiton, gilet rayé rouge et blanc,
 * culotte noire. Il serre la clé de remontoir entre ses mains.
 */
export function BaptisteFigure() {
  return (
    <g stroke={OUT}>
      <ellipse cx="410" cy="900" rx="62" ry="10" fill="#1a2230" opacity="0.4" stroke="none" filter="url(#lem-blur)" />
      {/* Jambes maigres, bas blancs, souliers */}
      <path d="M392 792 h16 v90 h-16 Z M416 792 h16 v90 h-16 Z" fill="#f4f2ec" strokeWidth="2.5" />
      <path d="M382 880 h30 l2 16 h-36 Z M412 880 h30 l6 16 h-36 Z" fill="#2c2830" strokeWidth="2.5" />
      <path d="M384 728 L436 728 L438 800 L414 800 L410 770 L406 800 L382 800 Z" fill="#2e2c34" strokeWidth="2.5" />
      {/* Basques de la livrée */}
      <path d="M372 640 Q362 720 368 790 L392 782 L392 660 Z M448 640 Q458 720 452 790 L428 782 L428 660 Z" fill="#6c7e94" strokeWidth="2.5" />
      {/* Gilet rayé rouge et blanc */}
      <path d="M392 546 L428 546 L432 730 L388 730 Z" fill="url(#lem-stripe)" strokeWidth="2.5" />
      {/* Livrée gris-bleu */}
      <path d="M374 540 Q410 524 446 540 L452 700 Q446 712 436 716 L428 556 L392 556 L384 716 Q374 712 368 700 Z" fill="url(#lem-livery)" strokeWidth="2.8" />
      <path d="M382 528 Q410 516 438 528 L432 552 L388 552 Z" fill="#5a6c82" strokeWidth="2.2" />
      <path d="M384 532 Q410 522 436 532" fill="none" stroke="#c9a13e" strokeWidth="2" />
      {[576, 606, 636, 666, 696].map((y) => (
        <g key={y}>
          <circle cx="380" cy={y} r="3.5" fill="url(#lem-gilt)" strokeWidth="1" />
          <circle cx="440" cy={y} r="3.5" fill="url(#lem-gilt)" strokeWidth="1" />
        </g>
      ))}
      {/* Bras ramenés devant, mains serrées sur la clé */}
      <path d="M376 546 Q352 622 372 698 Q390 716 406 708 L402 690 Q388 684 386 660 Q384 612 394 572 Z" fill="url(#lem-livery)" strokeWidth="2.5" />
      <path d="M444 546 Q468 622 448 698 Q430 716 414 708 L418 690 Q432 684 434 660 Q436 612 426 572 Z" fill="url(#lem-livery)" strokeWidth="2.5" />
      <path d="M396 690 l-8 14 M424 690 l8 14" stroke="#c9a13e" strokeWidth="2" />
      <ellipse cx="410" cy="712" rx="18" ry="11" fill={SKIN} strokeWidth="2.5" />
      <path d="M404 708 q6 -4 12 0" fill="none" strokeWidth="1.4" />
      <path d="M422 704 l10 -8 m-3 -3 l6 6" stroke="#b08a3e" strokeWidth="3" />
      {/* Cou long, cravate simple */}
      <path d="M400 488 h20 v40 h-20 Z" fill={SKIN} strokeWidth="2.5" />
      <path d="M396 520 Q410 532 424 520 L426 546 Q410 556 394 546 Z" fill="#fbfaf4" strokeWidth="2.2" />
      {/* Tête étroite, cheveux bruns courts, air inquiet */}
      <ellipse cx="383" cy="466" rx="6" ry="10" fill={SKIN} strokeWidth="2" />
      <ellipse cx="437" cy="466" rx="6" ry="10" fill={SKIN} strokeWidth="2" />
      <ellipse cx="410" cy="462" rx="27" ry="36" fill={SKIN} strokeWidth="3" />
      <path d="M382 456 Q378 420 410 418 Q442 420 438 456 Q432 438 424 440 Q418 432 408 438 Q396 432 390 444 Q384 446 382 456 Z" fill="#6a4a30" strokeWidth="2.5" />
      <path d="M398 448 Q402 442 408 446 M414 446 Q420 440 424 446" fill="none" stroke="#5a3e28" strokeWidth="2.8" />
      <ellipse cx="400" cy="460" rx="6" ry="5" fill="#ffffff" strokeWidth="1.4" />
      <ellipse cx="420" cy="460" rx="6" ry="5" fill="#ffffff" strokeWidth="1.4" />
      <circle cx="402" cy="461" r="2" fill={OUT} stroke="none" />
      <circle cx="422" cy="461" r="2" fill={OUT} stroke="none" />
      <path d="M410 462 L414 478 L406 480" fill="none" strokeWidth="2" />
      <path d="M400 488 q5 -3 10 0 q5 3 10 0" fill="none" stroke="#8a3a2e" strokeWidth="2.2" />
      <ellipse cx="396" cy="476" rx="6" ry="4" fill="url(#lem-cheek)" stroke="none" />
      {/* Goutte d'inquiétude */}
      <path d="M440 436 q-5 8 0 11 q5 -3 0 -11 Z" fill="#cfe4f0" strokeWidth="1.4" />
    </g>
  )
}
