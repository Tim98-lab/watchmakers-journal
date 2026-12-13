/**
 * Objets du comptoir de l'atelier Fabre (décor contemporain, repère 1600 × 1000). Chaque objet
 * est dessiné en coordonnées absolues, à l'intérieur de la zone tactile que lui attribue
 * adventure.ts (indiquée en tête de chaque composant). Dessin au trait net, aplats froids.
 * Tout est inventé : aucune marque, aucun logo.
 */

/** Trait des objets : graphite froid. */
export const INK = '#3a3f44'
const STEEL = '#aab2b8'
const STEEL_DARK = '#6c757c'
const PAPER = '#f7f7f3'
const MONO = "'IBM Plex Mono', ui-monospace, Menlo, monospace"

/** Une montre de vitrine sur son coussin, avec son ticket pendu à un fil. */
function VitrineWatch({ x, y, dial, strap, n }: { x: number; y: number; dial: string; strap: string; n: string }) {
  return (
    <g>
      {/* Coussin et bracelet refermé autour */}
      <path d={`M${x - 20} ${y + 22} Q${x} ${y + 30} ${x + 20} ${y + 22} L${x + 18} ${y - 6} Q${x} ${y + 2} ${x - 18} ${y - 6} Z`} fill={strap} strokeWidth="1.6" />
      <circle cx={x} cy={y} r="16" fill={STEEL} strokeWidth="1.8" />
      <circle cx={x} cy={y} r="12.5" fill={dial} strokeWidth="1.1" />
      <path d={`M${x} ${y} L${x - 3} ${y - 8} M${x} ${y} L${x + 7} ${y + 2}`} stroke={dial === '#f2f1ec' ? INK : '#e8ebec'} strokeWidth="1.6" />
      <rect x={x + 15.5} y={y - 2.5} width="4" height="5" fill={STEEL_DARK} strokeWidth="0.8" />
      {/* Ticket de réparation pendu au fil */}
      <path d={`M${x + 8} ${y + 24} Q${x + 14} ${y + 34} ${x + 20} ${y + 40}`} fill="none" stroke="#8a8f94" strokeWidth="1" />
      <g transform={`rotate(-8 ${x + 22} ${y + 48})`}>
        <rect x={x + 12} y={y + 40} width="22" height="16" fill={PAPER} strokeWidth="1.1" />
        <text x={x + 23} y={y + 52} fontSize="8.5" textAnchor="middle" fill={INK} stroke="none" fontFamily={MONO}>
          {n}
        </text>
      </g>
    </g>
  )
}

/**
 * Vitrine murale de l'atelier (zone 60,200 – 340,700) : caisson clair, vitrage, trois tablettes
 * de verre éclairées par un ruban LED ; des montres révisées attendent leur propriétaire, chacune
 * avec son ticket numéroté ; sur la tablette du bas, la petite affiche « Diagnostic avant tout
 * devis ». En dessous, un meuble bas à tiroirs.
 */
export function Vitrine() {
  const shelves = [
    { y: 300, w: [['#f2f1ec', '#5a3e30', '118'], ['#27323c', '#2a2a2c', '121'], ['#f2f1ec', '#7a7f84', '124']] },
    { y: 410, w: [['#2f4a3e', '#4a3628', '127'], ['#f2f1ec', '#2a2a2c', '130'], ['#27323c', '#8a5a3a', '131']] },
  ] as const
  return (
    <g>
      {/* Caisson et cadre d'aluminium */}
      <rect x="70" y="208" width="262" height="392" fill="#eceeed" strokeWidth="2.4" />
      <rect x="84" y="222" width="234" height="364" fill="#dfe8ea" strokeWidth="1.6" />
      {/* Ruban LED sous le chapeau et halo froid */}
      <rect x="90" y="226" width="222" height="5" fill="#ffffff" strokeWidth="0.8" />
      <path d="M92 231 L310 231 L318 330 L84 330 Z" fill="#ffffff" opacity="0.35" stroke="none" />
      {/* Tablettes de verre */}
      {[340, 450, 556].map((y) => (
        <g key={y}>
          <path d={`M84 ${y} L318 ${y}`} stroke="#9fb3b8" strokeWidth="4" />
          <path d={`M84 ${y + 2} L318 ${y + 2}`} stroke="#ffffff" strokeWidth="1" strokeOpacity="0.8" />
        </g>
      ))}
      {shelves.map(({ y, w }) =>
        w.map(([dial, strap, n], i) => <VitrineWatch key={n} x={130 + i * 72} y={y} dial={dial} strap={strap} n={n} />),
      )}
      {/* Tablette du bas : deux montres et la petite affiche de l'atelier */}
      <VitrineWatch x={128} y={516} dial="#f2f1ec" strap="#3a3a3c" n="133" />
      <g transform="rotate(-3 238 526)">
        <rect x="180" y="490" width="122" height="62" fill={PAPER} strokeWidth="1.6" />
        <rect x="186" y="496" width="110" height="50" fill="none" stroke="#4f7b65" strokeWidth="1.2" />
        <text x="241" y="516" fontSize="12.5" textAnchor="middle" fill={INK} stroke="none" fontFamily={MONO} fontWeight="600">
          DIAGNOSTIC
        </text>
        <text x="241" y="534" fontSize="11" textAnchor="middle" fill={INK} stroke="none" fontFamily={MONO}>
          avant tout devis
        </text>
        <path d="M206 540 h70" stroke="#4f7b65" strokeWidth="1" />
      </g>
      {/* Reflet sur le vitrage */}
      <path d="M100 236 L140 236 L96 420 L90 420 Z M290 400 L312 400 L280 580 L262 580 Z" fill="#ffffff" opacity="0.4" stroke="none" />
      <line x1="201" y1="222" x2="201" y2="586" stroke="#b8c4c8" strokeWidth="1.2" />
      {/* Meuble bas à tiroirs */}
      <rect x="64" y="600" width="274" height="96" fill="#d8dcdb" strokeWidth="2.4" />
      <path d="M64 648 L338 648" strokeWidth="1.6" />
      {[624, 672].map((y) => (
        <rect key={y} x="180" y={y - 3} width="42" height="6" rx="3" fill={STEEL} strokeWidth="1.2" />
      ))}
    </g>
  )
}

/**
 * La montre du père (zone 600,580 – 760,690) : montre-bracelet de grand diamètre posée cadran
 * vers le haut sur le tapis vert, vue en légère perspective. Boîte d'acier, grosse couronne à
 * 3 h, petite seconde à 9 h comme sur un 6497 en disposition lépine ; bracelet de cuir ouvert,
 * boucle vers l'avant. Arrêtée : aucune aiguille n'est animée.
 */
export function MontrePere() {
  const cx = 676
  const cy = 634
  const ticks = Array.from({ length: 12 }, (_, i) => (i * Math.PI) / 6)
  return (
    <g>
      {/* Ombre portée sur le tapis */}
      <ellipse cx={cx + 6} cy={cy + 8} rx="50" ry="30" fill="#1c3328" opacity="0.35" stroke="none" />
      {/* Bracelet de cuir : brin du fond et brin à boucle vers l'avant */}
      <path d={`M${cx - 16} ${cy - 24} L${cx - 14} 588 Q${cx} 584 ${cx + 14} 588 L${cx + 16} ${cy - 24} Z`} fill="#6a4630" strokeWidth="2" />
      <path d={`M${cx - 10} 596 L${cx + 10} 596 M${cx - 11} 606 L${cx + 11} 606`} stroke="#4a2e20" strokeWidth="1.2" />
      <path d={`M${cx - 18} ${cy + 24} L${cx - 20} 680 L${cx + 20} 680 L${cx + 18} ${cy + 24} Z`} fill="#6a4630" strokeWidth="2" />
      <rect x={cx - 23} y="674" width="46" height="12" rx="3" fill="none" stroke={STEEL_DARK} strokeWidth="3.2" />
      <path d={`M${cx} 674 L${cx} 686`} stroke={STEEL_DARK} strokeWidth="2.2" />
      {/* Cornes, boîte, flanc */}
      <path d={`M${cx - 30} ${cy - 18} L${cx - 22} ${cy - 30} M${cx + 30} ${cy - 18} L${cx + 22} ${cy - 30} M${cx - 30} ${cy + 18} L${cx - 22} ${cy + 30} M${cx + 30} ${cy + 18} L${cx + 22} ${cy + 30}`} stroke={STEEL_DARK} strokeWidth="6" />
      <ellipse cx={cx} cy={cy + 5} rx="46" ry="30" fill={STEEL_DARK} strokeWidth="2" />
      <ellipse cx={cx} cy={cy} rx="46" ry="30" fill={STEEL} strokeWidth="2.2" />
      {/* Couronne oignon à 3 h */}
      <rect x={cx + 44} y={cy - 6} width="7" height="12" fill={STEEL} strokeWidth="1.6" />
      <rect x={cx + 50} y={cy - 9} width="10" height="18" rx="3" fill={STEEL} strokeWidth="1.8" />
      <path d={`M${cx + 53} ${cy - 8} v16 M${cx + 57} ${cy - 8} v16`} strokeWidth="0.9" strokeOpacity="0.6" />
      {/* Cadran ardoise, index, petite seconde à 9 h */}
      <ellipse cx={cx} cy={cy} rx="38" ry="24.5" fill="#2e3a46" strokeWidth="1.4" />
      {ticks.map((a) => (
        <line
          key={a}
          x1={cx + Math.sin(a) * 33}
          y1={cy - Math.cos(a) * 21}
          x2={cx + Math.sin(a) * 28}
          y2={cy - Math.cos(a) * 18}
          stroke="#e6e9ea"
          strokeWidth={a === 0 ? 3 : 1.6}
        />
      ))}
      <ellipse cx={cx - 18} cy={cy} rx="9" ry="6" fill="#26313b" stroke="#9aa6ae" strokeWidth="0.9" />
      <path d={`M${cx - 18} ${cy} L${cx - 22} ${cy - 4}`} stroke="#e6e9ea" strokeWidth="1" />
      {/* Aiguilles figées */}
      <path d={`M${cx} ${cy} L${cx + 17} ${cy - 10} M${cx} ${cy} L${cx - 5} ${cy - 18}`} stroke="#eef0f0" strokeWidth="2.6" />
      <circle cx={cx} cy={cy} r="2" fill="#eef0f0" stroke="none" />
      {/* Reflet de la glace */}
      <path d={`M${cx - 26} ${cy - 12} Q${cx - 10} ${cy - 22} ${cx + 8} ${cy - 21}`} fill="none" stroke="#ffffff" strokeWidth="2" strokeOpacity="0.45" />
    </g>
  )
}

/**
 * Clé à fond et loupe (zone 780,580 – 920,690) : clé réglable à trois mors (barre d'acier,
 * vis de serrage centrale, ergots qui prennent dans les encoches d'un fond vissé), et loupe
 * d'horloger couchée sur le côté.
 */
export function CleEtLoupe() {
  return (
    <g>
      <ellipse cx="850" cy="664" rx="66" ry="10" fill="#1c3328" opacity="0.3" stroke="none" />
      {/* Clé à fond : barre, molette, mors coulissants et leurs ergots */}
      <path d="M792 652 L904 640 L906 654 L794 666 Z" fill={STEEL} strokeWidth="2" />
      <path d="M796 660 L902 648" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.6" />
      <ellipse cx="846" cy="652" rx="15" ry="11" fill={STEEL_DARK} strokeWidth="2" />
      <ellipse cx="846" cy="650" rx="11" ry="8" fill={STEEL} strokeWidth="1.4" />
      {[-6, -2, 2, 6].map((d) => (
        <path key={d} d={`M${846 + d} 643 L${846 + d} 657`} strokeWidth="0.8" strokeOpacity="0.6" />
      ))}
      {[806, 886].map((x) => (
        <g key={x}>
          <rect x={x - 8} y={x === 806 ? 646 : 637} width="16" height="22" fill="#8e979d" strokeWidth="1.6" />
          <path d={`M${x} ${x === 806 ? 646 : 637} L${x} ${x === 806 ? 638 : 629}`} stroke={STEEL_DARK} strokeWidth="3.5" />
        </g>
      ))}
      {/* Loupe d'horloger : cône noir, verre bleuté */}
      <g transform="rotate(-14 868 610)">
        <path d="M842 596 L884 600 L884 626 L842 630 Z" fill="#26292c" strokeWidth="2" />
        <ellipse cx="842" cy="613" rx="6" ry="17" fill="#33373b" strokeWidth="1.8" />
        <ellipse cx="886" cy="613" rx="5" ry="13" fill="#9fb4bc" strokeWidth="1.8" />
        <path d="M852 600 L878 602" stroke="#6a7076" strokeWidth="1.2" />
      </g>
    </g>
  )
}

/**
 * Fiche de réception (zone 960,580 – 1120,690) : feuille sur une planchette à pince, en
 * perspective sur le tapis ; titre, cases cochées, lignes remplies, signature ; un stylo à côté.
 */
export function FicheReception() {
  return (
    <g>
      <path d="M972 592 L1104 592 L1112 686 L966 686 Z" fill="#1c3328" opacity="0.25" stroke="none" transform="translate(5 4)" />
      {/* Planchette */}
      <path d="M970 590 L1102 590 L1110 684 L964 684 Z" fill="#8c8f8a" strokeWidth="2" />
      {/* Feuille */}
      <path d="M978 598 L1094 598 L1100 678 L974 678 Z" fill={PAPER} strokeWidth="1.4" />
      <text x="1036" y="614" fontSize="8.5" textAnchor="middle" fill={INK} stroke="none" fontFamily={MONO} fontWeight="600">
        FICHE DE RÉCEPTION
      </text>
      {[624, 634, 644].map((y, i) => (
        <g key={y}>
          <rect x={982 + i * 0.4} y={y - 6} width="6" height="6" fill="none" strokeWidth="0.9" />
          <path d={`M${992} ${y - 2} L${1030 + i * 10} ${y - 2}`} stroke="#8a9096" strokeWidth="1" />
        </g>
      ))}
      <path d="M983 616 l2 3 l5 -6 M983 626 l2 3 l5 -6" fill="none" stroke="#2f5a8a" strokeWidth="1.4" />
      {[654, 662].map((y) => (
        <path key={y} d={`M982 ${y} L1094 ${y}`} stroke="#8a9096" strokeWidth="0.9" />
      ))}
      <path d="M986 652 q6 -4 12 0 t12 0 t12 -2 q8 2 14 -1 M986 660 q8 -3 14 0 t14 -1" fill="none" stroke="#2f5a8a" strokeWidth="1.1" />
      <path d="M1050 674 q6 -10 10 -2 q4 6 8 -4 q4 -6 10 2" fill="none" stroke="#2f5a8a" strokeWidth="1.2" />
      {/* Pince d'acier */}
      <path d="M1010 584 L1062 584 L1066 600 L1006 600 Z" fill={STEEL} strokeWidth="1.8" />
      <ellipse cx="1036" cy="590" rx="8" ry="3" fill={STEEL_DARK} strokeWidth="1" />
      {/* Stylo */}
      <path d="M1104 612 L1114 674" stroke="#2a3440" strokeWidth="5" />
      <path d="M1104 612 L1106 624" stroke={STEEL} strokeWidth="5.5" />
    </g>
  )
}

/**
 * Pendule de l'atelier (zone 1180,160 – 1360,360) : régulateur mural dans une caisse de noyer
 * sombre, cadran émaillé, trotteuse qui avance de seconde en seconde, et balancier qui bat
 * derrière la porte vitrée. Seule pièce ancienne de la boutique.
 */
export function PenduleAtelier() {
  const cx = 1270
  const cy = 222
  const hours = Array.from({ length: 12 }, (_, i) => (i * Math.PI) / 6)
  return (
    <g>
      {/* Caisse : fronton, corps, porte vitrée */}
      <path d="M1202 178 L1270 158 L1338 178 Z" fill="#4e3626" strokeWidth="2.2" />
      <rect x="1206" y="176" width="128" height="184" fill="#5c3f2c" strokeWidth="2.4" />
      <rect x="1206" y="176" width="128" height="10" fill="#4e3626" strokeWidth="1.6" />
      <rect x="1214" y="350" width="112" height="10" fill="#4e3626" strokeWidth="1.6" />
      {/* Cadran émaillé */}
      <circle cx={cx} cy={cy} r="42" fill="#3e2a1e" strokeWidth="2" />
      <circle cx={cx} cy={cy} r="37" fill="#f4f2ea" strokeWidth="1.6" />
      {hours.map((a) => (
        <line key={a} x1={cx + Math.sin(a) * 33} y1={cy - Math.cos(a) * 33} x2={cx + Math.sin(a) * 28} y2={cy - Math.cos(a) * 28} stroke={INK} strokeWidth={a % (Math.PI / 2) === 0 ? 3 : 1.6} />
      ))}
      <circle cx={cx} cy={cy + 16} r="8" fill="none" strokeWidth="0.9" strokeOpacity="0.6" />
      {/* Heures et minutes : 9 h 42 */}
      <path d={`M${cx} ${cy} L${cx - 19} ${cy - 6}`} stroke={INK} strokeWidth="3.2" />
      <path d={`M${cx} ${cy} L${cx - 26} ${cy + 17}`} stroke={INK} strokeWidth="2" />
      {/* Petite trotteuse qui avance, sur le cadran auxiliaire */}
      <g className="scene-seconds" style={{ transformOrigin: `${cx}px ${cy + 16}px` }}>
        <path d={`M${cx} ${cy + 18} L${cx} ${cy + 9}`} stroke="#9a3a30" strokeWidth="1.4" />
        <circle cx={cx} cy={cy + 16} r="1.4" fill="#9a3a30" stroke="none" />
      </g>
      <circle cx={cx} cy={cy} r="2.4" fill={INK} stroke="none" />
      {/* Porte vitrée du balancier */}
      <rect x="1226" y="270" width="88" height="78" fill="#2e2a26" strokeWidth="1.8" />
      <g className="scene-pendulum" style={{ transformOrigin: `${cx}px 268px` }}>
        <line x1={cx} y1="268" x2={cx} y2="322" stroke="#b49a5c" strokeWidth="2.4" />
        <circle cx={cx} cy="328" r="13" fill="#c2a764" strokeWidth="1.8" />
        <circle cx={cx - 4} cy="324" r="4" fill="#e6d29a" stroke="none" />
      </g>
      <path d="M1232 276 L1252 276 L1236 342 L1230 342 Z" fill="#ffffff" opacity="0.18" stroke="none" />
      <rect x="1226" y="270" width="88" height="78" fill="none" stroke="#4e3626" strokeWidth="4" />
    </g>
  )
}

/**
 * Registre des réparations (zone 1380,560 – 1540,690) : grand cahier ouvert sur le bureau
 * latéral, toile vert foncé, pages lignées couvertes d'écritures ; la dernière ligne, à droite,
 * est la plus fraîche ; un stylo posé en travers.
 */
export function RegistreReparations() {
  const lines = [608, 620, 632, 644, 656, 668]
  return (
    <g>
      <path d="M1388 590 L1530 584 L1538 684 L1384 688 Z" fill="#1c2024" opacity="0.18" stroke="none" transform="translate(4 4)" />
      {/* Couverture de toile */}
      <path d="M1386 588 L1460 582 L1534 588 L1538 684 L1460 680 L1382 686 Z" fill="#2f4a3e" strokeWidth="2" />
      {/* Pages, cahier ouvert */}
      <path d="M1392 592 Q1426 586 1460 590 L1460 676 Q1424 672 1390 680 Z" fill={PAPER} strokeWidth="1.4" />
      <path d="M1460 590 Q1494 586 1528 592 L1530 680 Q1494 672 1460 676 Z" fill={PAPER} strokeWidth="1.4" />
      <path d="M1460 590 L1460 676" strokeWidth="1.8" />
      <path d="M1412 590 L1412 678 M1480 589 L1480 676" stroke="#c0605a" strokeWidth="0.8" />
      {lines.map((y) => (
        <g key={y} stroke="#9aa6b0" strokeWidth="0.8">
          <path d={`M1394 ${y} L1458 ${y - 1}`} />
          <path d={`M1462 ${y - 1} L1528 ${y}`} />
        </g>
      ))}
      {/* Écritures : pleine page à gauche, quatre lignes à droite */}
      <g fill="none" stroke="#3a4a6a" strokeWidth="1">
        {lines.map((y) => (
          <path key={y} d={`M1398 ${y - 3} q5 -3 9 0 t9 0 m5 0 q4 -3 8 0 t8 0 t8 0 m4 0 q4 -2 8 0`} />
        ))}
        {lines.slice(0, 4).map((y, i) => (
          <path key={y} d={`M1466 ${y - 4} q5 -3 9 0 t9 0 m5 0 q4 -3 8 0 t8 0${i < 3 ? ' m4 0 q4 -2 8 0 t8 0' : ''}`} />
        ))}
      </g>
      {/* Stylo en travers de la page de droite */}
      <path d="M1486 666 L1530 646" stroke="#2a3440" strokeWidth="4.5" />
      <path d="M1486 666 L1494 662" stroke={STEEL} strokeWidth="5" />
    </g>
  )
}
