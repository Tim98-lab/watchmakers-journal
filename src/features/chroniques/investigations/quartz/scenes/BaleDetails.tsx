import { QZ, SWISS_FONT } from './QuartzStyle2'

/**
 * Détails de la foire de Bâle (avril 1970) : compte rendu imprimé du concours de Neuchâtel,
 * stand blanc du Beta 21 au graphisme suisse, bulletin de marche sur le comptoir de Jaquet,
 * vitrine de chronomètres mécaniques, visiteurs. Repère 1600 × 1000.
 * Aucun logo ni nom de marque : les montres de la vitrine du Beta 21 n'ont que des cadrans
 * nus, et le compte rendu de Neuchâtel ne porte aucun classement lisible (non vérifié).
 */

const INK = '#262624'
const WHITE = '#f4f2ea'

/* ------------------------------------------------------------------------------------------ */
/* Compte rendu de Neuchâtel (zone `neuchatel` : 60–300 × 180–520)                             */
/* ------------------------------------------------------------------------------------------ */

/** Longueurs (relatives) des trois colonnes de chaque ligne du tableau : illisibles à dessein. */
const ROWS: readonly (readonly [number, number, number])[] = [
  [10, 82, 30],
  [12, 70, 34],
  [10, 90, 28],
  [12, 64, 32],
  [10, 78, 30],
  [12, 86, 26],
  [10, 60, 34],
  [12, 74, 30],
  [10, 84, 28],
  [12, 68, 32],
  [10, 80, 30],
  [12, 72, 26],
]

/**
 * Tirage encadré du compte rendu du concours chronométrique de l'Observatoire de Neuchâtel,
 * 1967, accroché à un pilier : titre lisible, tableau volontairement illisible.
 */
export function NeuchatelReport() {
  return (
    <g>
      <path d="M86 206 H286 V508 H86 Z" fill="#1e2020" opacity="0.25" stroke="none" transform="translate(6 6)" />
      {/* Cadre d'aluminium noir, passe-partout blanc */}
      <rect x="80" y="198" width="204" height="306" fill="#3a3c3e" strokeWidth="2" />
      <rect x="88" y="206" width="188" height="290" fill={WHITE} strokeWidth="1.2" />
      <rect x="96" y="214" width="172" height="274" fill="#fbfaf4" strokeWidth="0.8" strokeOpacity="0.5" />
      <g fontFamily={SWISS_FONT} fill={INK} stroke="none">
        <text x="104" y="240" fontSize="17" fontWeight="700" letterSpacing="0.5">OBSERVATOIRE</text>
        <text x="104" y="259" fontSize="17" fontWeight="700" letterSpacing="0.5">DE NEUCHÂTEL</text>
        <text x="104" y="280" fontSize="11">Concours chronométrique</text>
        <text x="104" y="318" fontSize="34" fontWeight="700" fill={QZ.orange}>1967</text>
      </g>
      <path d="M104 290 H260 M104 328 H260" stroke={INK} strokeWidth="1.6" />
      {/* Tableau des résultats : traits gris, aucun nom, aucun chiffre lisible */}
      <path d="M104 340 H260" stroke={INK} strokeWidth="3" />
      {ROWS.map(([a, b, c], i) => {
        const y = 352 + i * 11
        return (
          <g key={i} stroke="#6a6c6a" strokeWidth="3" strokeLinecap="butt">
            <path d={`M104 ${y} h${a}`} />
            <path d={`M124 ${y} h${b}`} strokeWidth="2.4" />
            <path d={`M${260 - c} ${y} h${c}`} />
          </g>
        )
      })}
      <path d="M104 484 H260" stroke={INK} strokeWidth="1" />
      {/* Vis de fixation au pilier */}
      <circle cx="182" cy="192" r="4" fill="#8f9594" strokeWidth="1.2" />
      <path d="M182 192 L130 200 M182 192 L234 200" strokeWidth="1.2" />
    </g>
  )
}

/* ------------------------------------------------------------------------------------------ */
/* Stand du Beta 21 (zone `stand-beta` : 400–760 × 200–700)                                    */
/* ------------------------------------------------------------------------------------------ */

/** Une montre de la vitrine, cadran nu sans marque. `shape` : forme de boîte. */
function ShowWatch({ x, y, shape, metal }: { x: number; y: number; shape: 'round' | 'tv' | 'cushion' | 'oval'; metal: string }) {
  const caseD =
    shape === 'round'
      ? `M${x - 19} ${y} a19 19 0 1 0 38 0 a19 19 0 1 0 -38 0`
      : shape === 'tv'
        ? `M${x - 18} ${y - 16} Q${x} ${y - 22} ${x + 18} ${y - 16} Q${x + 23} ${y} ${x + 18} ${y + 16} Q${x} ${y + 22} ${x - 18} ${y + 16} Q${x - 23} ${y} ${x - 18} ${y - 16} Z`
        : shape === 'cushion'
          ? `M${x - 20} ${y - 14} Q${x - 20} ${y - 20} ${x - 14} ${y - 20} H${x + 14} Q${x + 20} ${y - 20} ${x + 20} ${y - 14} V${y + 14} Q${x + 20} ${y + 20} ${x + 14} ${y + 20} H${x - 14} Q${x - 20} ${y + 20} ${x - 20} ${y + 14} Z`
          : `M${x - 15} ${y} a15 22 0 1 0 30 0 a15 22 0 1 0 -30 0`
  const r = shape === 'oval' ? 11 : 13
  return (
    <g>
      {/* Bracelet ou cuir, vers le haut et vers le bas */}
      <path d={`M${x - 9} ${y - 18} L${x - 8} ${y - 36} H${x + 8} L${x + 9} ${y - 18} Z M${x - 9} ${y + 18} L${x - 8} ${y + 34} H${x + 8} L${x + 9} ${y + 18} Z`} fill={metal === QZ.brass ? '#5e3e2a' : '#8f9594'} strokeWidth="1.4" />
      <path d={caseD} fill={metal} strokeWidth="1.8" />
      <ellipse cx={x} cy={y} rx={r} ry={shape === 'oval' ? 16 : r} fill={shape === 'tv' ? '#2c4a4c' : '#f2efe4'} strokeWidth="1.2" />
      <path d={`M${x} ${y} L${x} ${y - (shape === 'oval' ? 12 : 10)} M${x} ${y} L${x + 7} ${y + 3}`} stroke={shape === 'tv' ? '#f2efe4' : INK} strokeWidth="1.6" />
      <path d={`M${x} ${y} L${x - 4} ${y + 9}`} stroke={QZ.orange} strokeWidth="1" />
      <rect x={x + 18} y={y - 3} width="4" height="6" fill={metal} strokeWidth="1" />
    </g>
  )
}

/**
 * Stand blanc du Beta 21 : bandeau noir, grand titre en grotesque, grille d'affiche avec les
 * ondes d'un oscillateur, schéma d'un mouvement à quartz, vitrine de cinq montres de marques
 * différentes (boîtes variées, sans logo) qui partagent le même mouvement.
 */
export function BetaStand() {
  return (
    <g>
      <ellipse cx="580" cy="702" rx="200" ry="12" fill="#1e2020" opacity="0.22" stroke="none" />
      {/* Plancher du stand, podium bas */}
      <path d="M420 620 H740 L760 690 H400 Z" fill="#dcd9d0" strokeWidth="2" />
      <path d="M400 690 H760 V702 H400 Z" fill="#b9b6ab" strokeWidth="2" />
      {/* Paroi du fond et joues latérales */}
      <rect x="420" y="236" width="320" height="384" fill={WHITE} strokeWidth="2" />
      <path d="M400 236 L420 236 L420 620 L400 690 Z" fill="#dedbd2" strokeWidth="2" />
      <path d="M760 236 L740 236 L740 620 L760 690 Z" fill="#d2cfc6" strokeWidth="2" />
      {/* Bandeau noir */}
      <rect x="400" y="200" width="360" height="36" fill={INK} strokeWidth="2" />
      <g fontFamily={SWISS_FONT} stroke="none">
        <text x="416" y="224" fontSize="15" fontWeight="700" letterSpacing="3" fill={WHITE} textLength="232">
          MOUVEMENT À QUARTZ
        </text>
        <text x="436" y="318" fontSize="72" fontWeight="700" letterSpacing="-2" fill={INK} textLength="286" lengthAdjust="spacingAndGlyphs">
          BETA 21
        </text>
        <text x="532" y="368" fontSize="26" fontWeight="700" fill={INK}>
          QUARTZ
        </text>
        <text x="532" y="402" fontSize="26" fontWeight="700" fill={QZ.teal}>
          8192 Hz
        </text>
      </g>
      {/* Grille de l'affiche : filets */}
      <path d="M436 334 H724 M436 424 H724" stroke={INK} strokeWidth="2" />
      {/* Carré orange : ondes concentriques d'un oscillateur */}
      <rect x="436" y="340" width="80" height="80" fill={QZ.orange} stroke="none" />
      {[8, 16, 24, 32].map((r) => (
        <circle key={r} cx="476" cy="380" r={r} fill="none" stroke={WHITE} strokeWidth="3" />
      ))}
      <circle cx="476" cy="380" r="3" fill={WHITE} stroke="none" />
      {/* Petits blocs de texte (illisibles), colonne de droite */}
      {[350, 360, 370, 380, 390, 400, 410].map((y, i) => (
        <path key={y} d={`M654 ${y} h${i % 3 === 2 ? 46 : 64}`} stroke="#6a6c6a" strokeWidth="2.6" strokeLinecap="butt" />
      ))}
      {/* Schéma du mouvement : platine ronde, pile, quartz en diapason, moteur */}
      <circle cx="486" cy="486" r="46" fill="none" stroke={INK} strokeWidth="2.4" />
      <circle cx="470" cy="474" r="14" fill="none" stroke={INK} strokeWidth="1.6" />
      <path d="M494 456 v34 M504 456 v34 M494 490 h10" fill="none" stroke={INK} strokeWidth="2" />
      <rect x="474" y="500" width="22" height="12" fill="none" stroke={QZ.orange} strokeWidth="2" />
      <circle cx="510" cy="506" r="5" fill={QZ.orange} stroke="none" />
      <path d="M548 444 H724 M548 488 H724 M548 532 H724" stroke={INK} strokeWidth="1" />
      {[454, 464, 474, 498, 508, 518].map((y, i) => (
        <path key={y} d={`M548 ${y} h${[150, 120, 160, 140, 110, 150][i]}`} stroke="#8a8c8a" strokeWidth="2.4" strokeLinecap="butt" />
      ))}
      {/* Vitrine : socle blanc, caisson de verre */}
      <path d="M456 640 H704 V690 H456 Z" fill="#e8e5dc" strokeWidth="2" />
      <path d="M456 650 H704" strokeWidth="1" strokeOpacity="0.5" />
      <path d="M446 640 H714 V548 H446 Z" fill="#6c7774" strokeWidth="2" />
      {/* Tapis de feutre gris, montres sur leurs coussins */}
      <path d="M450 600 H710 V636 H450 Z" fill="#59625f" stroke="none" />
      <ShowWatch x={482} y={594} shape="round" metal={QZ.brass} />
      <ShowWatch x={532} y={594} shape="cushion" metal="#c9ccc9" />
      <ShowWatch x={582} y={594} shape="tv" metal="#c9ccc9" />
      <ShowWatch x={630} y={594} shape="oval" metal={QZ.brass} />
      <ShowWatch x={680} y={594} shape="round" metal="#c9ccc9" />
      {/* Verre : reflets */}
      <path d="M446 548 H714 V640 H446 Z" fill="#e6f0ee" fillOpacity="0.16" strokeWidth="2.4" />
      <path d="M456 630 L486 556 M470 632 L496 568 M690 630 L708 586" stroke="#ffffff" strokeWidth="2.4" strokeOpacity="0.55" />
    </g>
  )
}

/* ------------------------------------------------------------------------------------------ */
/* Comptoir de Jaquet et bulletin de marche (zone `bulletin` : 820–980 × 580–690)              */
/* ------------------------------------------------------------------------------------------ */

/** Comptoir de teck et de stratifié blanc ; le bulletin encadré posé sur un chevalet. */
export function CounterWithCertificate() {
  return (
    <g>
      <ellipse cx="900" cy="884" rx="130" ry="10" fill="#1e2020" opacity="0.22" stroke="none" />
      {/* Caisson du comptoir */}
      <path d="M796 704 H1004 V880 H796 Z" fill={WHITE} strokeWidth="2.2" />
      <path d="M796 740 H1004 M796 748 H1004" stroke={QZ.teak} strokeWidth="5" />
      <path d="M796 704 H1004 V880 H796 Z" fill="none" strokeWidth="2.2" />
      <path d="M970 704 V880" strokeWidth="1" strokeOpacity="0.4" />
      {/* Plateau de teck */}
      <path d="M800 686 H1000 L1010 696 H790 Z" fill="#b48452" strokeWidth="2" />
      <path d="M790 696 H1010 V706 H790 Z" fill={QZ.teak} strokeWidth="2" />
      {/* Chevalet */}
      <path d="M900 640 L916 690" stroke={QZ.teakDark} strokeWidth="5" />
      {/* Cadre du bulletin */}
      <path d="M836 600 L964 600 L968 684 L832 684 Z" fill={QZ.teakDark} strokeWidth="2" />
      <path d="M842 606 L958 606 L962 678 L838 678 Z" fill="#f6f1de" strokeWidth="1.2" />
      <g fontFamily={SWISS_FONT} fill={INK} stroke="none" textAnchor="middle">
        <text x="900" y="620" fontSize="8.5" fontWeight="700" letterSpacing="0.8">
          BULLETIN DE MARCHE
        </text>
      </g>
      <path d="M856 625 H944" stroke={INK} strokeWidth="1" />
      {/* Colonnes de marches diurnes : traits illisibles */}
      {[633, 640, 647, 654, 661].map((y) => (
        <path key={y} d={`M852 ${y} h18 M876 ${y} h40 M924 ${y} h22`} stroke="#6a6c6a" strokeWidth="2" strokeLinecap="butt" />
      ))}
      {/* Cachet et signature */}
      <circle cx="938" cy="667" r="8" fill="none" stroke={QZ.orange} strokeWidth="1.8" />
      <circle cx="938" cy="667" r="4.5" fill="none" stroke={QZ.orange} strokeWidth="1" />
      <path d="M852 671 q6 -8 10 0 q4 6 8 -2 q4 -6 10 2" fill="none" stroke="#2c4a6c" strokeWidth="1.2" />
    </g>
  )
}

/* ------------------------------------------------------------------------------------------ */
/* Vitrine des chronomètres mécaniques (zone `vitrine-mecanique` : 1300–1540 × 300–760)        */
/* ------------------------------------------------------------------------------------------ */

/**
 * Mouvement de chronomètre présenté fond ouvert sur un petit pupitre : boîte, platine,
 * ponts, rubis, et balancier annulaire qui oscille (`scene-qz-balance`).
 */
function OpenChronometer({ x, y, gold, phase }: { x: number; y: number; gold?: boolean; phase: number }) {
  const bx = x + 9
  const by = y + 8
  return (
    <g>
      {/* Pupitre */}
      <path d={`M${x - 22} ${y + 36} L${x + 22} ${y + 36} L${x + 14} ${y + 18} L${x - 14} ${y + 18} Z`} fill="#3e4242" strokeWidth="1.4" />
      <circle cx={x} cy={y} r="31" fill={gold ? QZ.brass : '#c9ccc9'} strokeWidth="2" />
      <circle cx={x} cy={y} r="25" fill="#d8d6cc" strokeWidth="1.4" />
      {/* Ponts du rouage et du barillet */}
      <path d={`M${x - 22} ${y - 8} Q${x - 10} ${y - 24} ${x + 8} ${y - 20} L${x + 4} ${y - 8} Q${x - 8} ${y - 10} ${x - 18} ${y + 2} Z`} fill="#bfbdb2" strokeWidth="1.2" />
      <path d={`M${x - 20} ${y + 8} L${x - 4} ${y + 4} L${x - 2} ${y + 18} L${x - 14} ${y + 18} Z`} fill="#bfbdb2" strokeWidth="1.2" />
      {[
        [x - 12, y - 14],
        [x - 4, y - 16],
        [x - 10, y + 12],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.8" fill="#b0283a" strokeWidth="0.6" />
      ))}
      {/* Coq du balancier */}
      <path d={`M${bx + 4} ${by - 14} L${bx + 18} ${by - 6} L${bx + 4} ${by + 2} Z`} fill="#bfbdb2" strokeWidth="1.1" />
      {/* Balancier oscillant : serge, deux bras, vis */}
      <g className="scene-qz-balance" style={{ transformOrigin: `${bx}px ${by}px`, animationDelay: `${phase}s` }}>
        <circle cx={bx} cy={by} r="11" fill="none" stroke={QZ.brass} strokeWidth="3" />
        <circle cx={bx} cy={by} r="11" fill="none" strokeWidth="0.8" />
        <path d={`M${bx - 10} ${by} H${bx + 10}`} stroke={QZ.brass} strokeWidth="2" />
        <circle cx={bx} cy={by - 11} r="1.6" fill={QZ.line} stroke="none" />
        <circle cx={bx} cy={by + 11} r="1.6" fill={QZ.line} stroke="none" />
      </g>
      <circle cx={bx} cy={by} r="2" fill="#b0283a" strokeWidth="0.6" />
    </g>
  )
}

/** Vitrine haute en teck et verre : six chronomètres sur trois étagères. */
export function MechanicalVitrine() {
  const rows = [384, 494, 600]
  return (
    <g>
      <ellipse cx="1420" cy="760" rx="130" ry="10" fill="#1e2020" opacity="0.22" stroke="none" />
      {/* Socle de teck */}
      <path d="M1306 650 H1534 V758 H1306 Z" fill={QZ.teak} strokeWidth="2.2" />
      <path d="M1320 664 H1520 V744 H1320 Z" fill="none" strokeWidth="1.2" strokeOpacity="0.5" />
      {/* Caisson vitré, fond de velours bleu-vert */}
      <path d="M1312 318 H1528 V650 H1312 Z" fill={QZ.tealDark} strokeWidth="2" />
      <path d="M1312 318 H1528 V340 H1312 Z" fill="#244a4c" stroke="none" />
      {/* Étagères de verre */}
      {rows.map((y) => (
        <path key={y} d={`M1316 ${y + 38} H1524`} stroke="#cfe0de" strokeWidth="3" />
      ))}
      {rows.map((y, i) => (
        <g key={y}>
          <OpenChronometer x={1370} y={y} gold={i === 1} phase={i * 0.07} />
          <OpenChronometer x={1470} y={y} gold={i !== 1} phase={i * 0.07 + 0.11} />
        </g>
      ))}
      {/* Petites étiquettes de prix, vierges */}
      {rows.map((y) => (
        <path key={y} d={`M1406 ${y + 30} h24 v8 h-24 Z`} fill={WHITE} strokeWidth="1" />
      ))}
      {/* Chapeau de teck */}
      <path d="M1302 300 H1538 V318 H1302 Z" fill={QZ.teak} strokeWidth="2.2" />
      {/* Verre : montants et reflets */}
      <path d="M1312 318 H1528 V650 H1312 Z" fill="#e6f0ee" fillOpacity="0.1" strokeWidth="2.4" />
      <path d="M1420 318 V650" strokeWidth="1.4" strokeOpacity="0.6" />
      <path d="M1326 620 L1350 340 M1338 630 L1360 370 M1500 600 L1516 420" stroke="#ffffff" strokeWidth="2.4" strokeOpacity="0.35" />
    </g>
  )
}

/* ------------------------------------------------------------------------------------------ */
/* Visiteurs de la foire, à l'arrière-plan                                                     */
/* ------------------------------------------------------------------------------------------ */

type VisitorKind = 'suit' | 'coat' | 'mini' | 'turtleneck'

/**
 * Visiteur schématique de 1970, vu de face ou de trois quarts : complet sombre, manteau
 * trapèze, robe courte et bottes, col roulé. Pieds en (x, y), hauteur ≈ 480 × s.
 */
export function Visitor({ x, y, s, kind, hair = '#4a3424' }: { x: number; y: number; s: number; kind: VisitorKind; hair?: string }) {
  const body =
    kind === 'suit' ? '#4c5866' : kind === 'coat' ? QZ.ochre : kind === 'mini' ? QZ.orange : '#3a3c3e'
  const female = kind === 'coat' || kind === 'mini'
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeWidth={2 / s}>
      <ellipse cx="0" cy="0" rx="56" ry="10" fill="#1e2020" opacity="0.22" stroke="none" />
      {/* Jambes : bottes hautes pour la robe courte, pantalon sinon */}
      {female ? (
        <g>
          <path d="M-26 -190 h18 v190 h-22 Z M8 -190 h18 l4 190 h-22 Z" fill="#ebcdaa" />
          {kind === 'mini' && <path d="M-28 -110 h22 v110 h-26 Z M6 -110 h22 l4 110 h-24 Z" fill="#f2efe4" />}
          {kind === 'coat' && <path d="M-28 -60 h22 v60 h-26 Z M6 -60 h22 l4 60 h-24 Z" fill="#3a2a22" />}
        </g>
      ) : (
        <path d="M-34 -220 H34 L30 0 H6 L0 -150 L-6 0 H-30 Z" fill={kind === 'suit' ? '#4c5866' : '#6e5a44'} />
      )}
      {/* Buste et manteau ou robe */}
      {female ? (
        <path d={kind === 'mini' ? 'M-30 -360 Q0 -372 30 -360 L52 -180 H-52 Z' : 'M-32 -362 Q0 -374 32 -362 L58 -130 H-58 Z'} fill={body} />
      ) : (
        <path d="M-44 -364 Q0 -378 44 -364 L48 -210 H-48 Z" fill={body} />
      )}
      {kind === 'suit' && <path d="M-12 -370 L0 -300 L12 -370 Z" fill="#f2efe4" />}
      {kind === 'suit' && <path d="M-4 -366 h8 l3 60 l-7 8 l-7 -8 Z" fill={QZ.orange} />}
      {kind === 'turtleneck' && <path d="M-16 -386 h32 v20 h-32 Z" fill="#3a3c3e" />}
      {kind === 'coat' && [-330, -290, -250].map((v) => <circle key={v} cx="0" cy={v} r="5" fill="#6e4a2a" />)}
      {/* Bras le long du corps */}
      <path d={female ? 'M-32 -356 L-50 -230 L-36 -226 L-22 -330 Z M32 -356 L50 -230 L36 -226 L22 -330 Z' : 'M-44 -360 L-58 -220 L-42 -216 L-30 -330 Z M44 -360 L58 -220 L42 -216 L30 -330 Z'} fill={body} />
      {/* Tête et coiffure */}
      <path d="M-10 -396 h20 v26 h-20 Z" fill="#ebcdaa" />
      <ellipse cx="0" cy="-424" rx="26" ry="32" fill="#ebcdaa" />
      {female ? (
        <path d="M-34 -380 Q-40 -466 0 -464 Q40 -466 34 -380 Q26 -420 0 -434 Q-26 -420 -34 -380 Z" fill={hair} />
      ) : (
        <path d="M-27 -424 Q-30 -460 0 -462 Q30 -460 27 -424 Q20 -444 0 -446 Q-20 -444 -27 -424 Z" fill={hair} />
      )}
    </g>
  )
}
