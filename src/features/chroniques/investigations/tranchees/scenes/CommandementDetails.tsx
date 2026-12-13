/**
 * Détails du poste de commandement du bataillon (fin juin 1916) : carte d'état-major punaisée,
 * téléphone de campagne dans sa boîte de bois, cahier des messages, fiche vierge, lampe
 * tempête. Repère 1600 × 1000 ; les dégradés `tr-pc-*` sont définis par CommandementScene.
 */

const PAPER = '#e6dcc4'
const PENCIL = '#3a3630'

/** Villages de la carte : groupes de petits îlots bâtis (x, y). Aucun nom porté. */
const VILLAGES: readonly (readonly [number, number])[] = [
  [330, 250],
  [470, 230],
  [410, 330],
  [300, 370],
  [510, 380],
]

/**
 * Carte d'état-major de la vallée de l'Ancre, punaisée à la paroi (zone `carte-ancre` :
 * 260–560 × 180–420) : quadrillage, courbes de niveau, rivière, villages, routes, et la ligne
 * de front tracée au crayon gras. Volontairement schématique : aucun détail tactique.
 */
export function StaffMap() {
  return (
    <g>
      <path d="M270 192 L552 186 L556 414 L266 418 Z" fill="#2a241e" opacity="0.35" stroke="none" transform="translate(6 6)" />
      <path d="M270 192 L552 186 L556 414 L266 418 Z" fill={PAPER} strokeWidth="2.2" />
      {/* Quadrillage */}
      {[330, 390, 450, 510].map((x) => (
        <path key={x} d={`M${x} ${189 + (x - 270) * -0.02} L${x + 1} ${416}`} stroke="#8a7a5a" strokeWidth="0.8" strokeOpacity="0.6" />
      ))}
      {[240, 290, 340, 390].map((y) => (
        <path key={y} d={`M268 ${y} L554 ${y - 5}`} stroke="#8a7a5a" strokeWidth="0.8" strokeOpacity="0.6" />
      ))}
      {/* Courbes de niveau */}
      <path d="M280 220 Q330 206 380 226 Q420 244 470 214 Q510 196 548 210" fill="none" stroke="#a0805a" strokeWidth="1" strokeOpacity="0.7" />
      <path d="M280 300 Q320 280 350 300 Q380 320 420 296" fill="none" stroke="#a0805a" strokeWidth="1" strokeOpacity="0.7" />
      <path d="M440 400 Q470 360 520 366 Q540 368 552 350" fill="none" stroke="#a0805a" strokeWidth="1" strokeOpacity="0.7" />
      {/* Rivière et ses bras */}
      <path d="M552 262 Q500 268 470 290 Q440 314 400 306 Q350 296 320 330 Q296 358 268 364" fill="none" stroke="#5f7c94" strokeWidth="4" />
      <path d="M470 290 Q486 316 520 324" fill="none" stroke="#5f7c94" strokeWidth="1.6" />
      {/* Routes */}
      <path d="M268 250 Q330 252 410 330 Q470 384 554 390" fill="none" stroke="#7a6a4a" strokeWidth="1.4" strokeDasharray="6 3" />
      <path d="M330 194 Q336 300 300 416" fill="none" stroke="#7a6a4a" strokeWidth="1.4" strokeDasharray="6 3" />
      {VILLAGES.map(([x, y]) => (
        <g key={x} fill="#4a4238" stroke="none">
          <rect x={x - 7} y={y - 5} width="6" height="5" />
          <rect x={x} y={y - 8} width="5" height="6" />
          <rect x={x + 2} y={y + 1} width="7" height="5" />
          <rect x={x - 5} y={y + 2} width="5" height="4" />
        </g>
      ))}
      {/* La ligne de front, au crayon gras */}
      <path d="M496 192 Q486 230 500 256 Q514 286 492 318 Q476 344 492 372 Q504 396 496 414" fill="none" stroke={PENCIL} strokeWidth="5" />
      <path d="M494 196 Q484 232 498 258" fill="none" stroke={PENCIL} strokeWidth="2" strokeOpacity="0.6" transform="translate(4 0)" />
      {/* Cartouche, sans texte lisible */}
      <rect x="282" y="198" width="70" height="20" fill="none" stroke="#5a5040" strokeWidth="1" />
      <path d="M288 205 h50 M288 211 h36" stroke="#5a5040" strokeWidth="1.2" />
      {/* Punaises */}
      {[
        [276, 198],
        [546, 192],
        [550, 408],
        [272, 412],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="4.5" fill="#9a8450" strokeWidth="1.2" />
      ))}
    </g>
  )
}

/**
 * Téléphone de campagne dans sa boîte de bois au couvercle ouvert, combiné posé devant
 * (zone `telephone` : 560–720 × 560–680). Le fil part le long de la paroi vers l'entrée.
 */
export function FieldTelephone() {
  return (
    <g>
      {/* Fil du téléphone : de la borne, le long du poteau, puis sous le plafond vers l'entrée */}
      <path d="M598 608 Q590 590 604 560 L606 150 Q500 140 380 146 Q280 150 214 140" fill="none" stroke="#2a2620" strokeWidth="2" />
      {[500, 400, 300].map((y) => (
        <path key={y} d={`M600 ${y} h12`} stroke="#8a8a84" strokeWidth="2" />
      ))}
      {/* Couvercle ouvert, rabattu vers l'arrière */}
      <path d="M582 612 L700 612 L708 566 L592 566 Z" fill="url(#tr-pc-wood-light)" strokeWidth="2" />
      <path d="M600 574 h90 v28 h-90 Z" fill="#d8ceb2" strokeWidth="1.2" />
      <path d="M608 582 h70 M608 590 h54" strokeWidth="1" strokeOpacity="0.5" />
      {/* Boîte */}
      <path d="M578 612 L704 612 L704 676 L578 676 Z" fill="url(#tr-pc-wood)" strokeWidth="2.2" />
      <path d="M704 612 L716 604 L716 668 L704 676 Z" fill="#5a4430" strokeWidth="2" />
      <path d="M578 612 L590 604 L716 604 L704 612 Z" fill="#8a6f4a" strokeWidth="1.6" />
      <path d="M578 644 h126" strokeWidth="1" strokeOpacity="0.45" />
      {/* Bornes et magnéto à manivelle */}
      <circle cx="596" cy="608" r="4" fill="#b89a58" strokeWidth="1.2" />
      <circle cx="612" cy="608" r="4" fill="#b89a58" strokeWidth="1.2" />
      <path d="M716 636 h10 v16" fill="none" stroke="#3a3630" strokeWidth="3" />
      <circle cx="726" cy="654" r="4" fill="#6a4a30" strokeWidth="1.2" />
      {/* Combiné posé sur la boîte : écouteur, poignée, microphone */}
      <path d="M612 600 Q650 586 690 600" fill="none" stroke="#2c2824" strokeWidth="8" />
      <ellipse cx="610" cy="598" rx="12" ry="8" fill="#2c2824" strokeWidth="1.4" />
      <ellipse cx="692" cy="598" rx="11" ry="7" fill="#2c2824" strokeWidth="1.4" />
      <path d="M690 604 Q700 640 690 660 Q670 676 640 668" fill="none" stroke="#2a2620" strokeWidth="2" />
      {/* Plaque de laiton, sans inscription */}
      <rect x="626" y="654" width="30" height="12" fill="#b89a58" strokeWidth="1.2" />
    </g>
  )
}

/** Cahier des messages ouvert, papier carbone, crayon (zone `cahier-messages` : 740–920 × 580–680). */
export function MessageBook() {
  return (
    <g>
      <path d="M752 666 L830 670 L908 664 L900 620 L830 624 L758 618 Z" fill="#4a5664" strokeWidth="1.8" />
      <path d="M760 660 L830 664 L826 618 L768 612 Z" fill={PAPER} strokeWidth="1.6" />
      <path d="M830 664 L900 658 L892 612 L834 618 Z" fill={PAPER} strokeWidth="1.6" />
      <path d="M834 618 L892 612 L894 628 L836 634 Z" fill="#3a3e48" opacity="0.35" stroke="none" />
      {/* Colonnes heure / message : lignes au crayon */}
      <path d="M786 614 L788 662 M852 618 L854 662" stroke="#8a3a2c" strokeWidth="1" strokeOpacity="0.6" />
      {[626, 636, 646, 654].map((v, i) => (
        <g key={v} strokeWidth="1" strokeOpacity="0.7">
          <path d={`M772 ${v - 2 + i * 0.3} h10 M792 ${v - 1} L${822 - i * 2} ${v + 1}`} />
          <path d={`M840 ${v + 2} h8 M858 ${v + 1} L${888 - i * 3} ${v - 2}`} />
        </g>
      ))}
      {/* Une ligne soulignée */}
      <path d="M792 640 L824 642" stroke="#3a3630" strokeWidth="1.6" />
      <path d="M876 650 L916 626" stroke="#b8923e" strokeWidth="3.2" />
      <path d="M916 626 L920 623" stroke="#3a3630" strokeWidth="1.6" />
    </g>
  )
}

/**
 * Fiche vierge à l'en-tête du bataillon (zone `fiche-synchro` : 940–1100 × 580–680) :
 * filets imprimés, cases vides. Aucun insigne réel.
 */
export function SyncForm() {
  return (
    <g>
      <path d="M956 664 L1088 664 L1078 604 L966 604 Z" fill="#2a241e" opacity="0.3" stroke="none" transform="translate(4 4)" />
      <path d="M956 664 L1088 664 L1078 604 L966 604 Z" fill="#efe6cc" strokeWidth="1.8" />
      <path d="M974 612 L1070 612" stroke="#3a3630" strokeWidth="3" />
      <path d="M986 619 L1058 619" stroke="#3a3630" strokeWidth="1.2" strokeOpacity="0.7" />
      <path d="M968 626 L1076 626" stroke="#3a3630" strokeWidth="1.4" />
      {[636, 646, 656].map((v) => (
        <path key={v} d={`M${966 - (v - 626) * 0.16} ${v} L${1078 + (v - 626) * 0.16} ${v}`} stroke="#5a5040" strokeWidth="0.9" strokeOpacity="0.6" />
      ))}
      <path d="M996 626 L994 662 M1036 626 L1038 662" stroke="#5a5040" strokeWidth="0.9" strokeOpacity="0.6" />
    </g>
  )
}

/**
 * Lampe tempête suspendue à la poutre (zone `lampe` : 1300–1440 × 140–320) : anse de fil,
 * chapeau, globe de verre et sa flamme, réservoir.
 */
export function StormLantern({ cx }: { cx: number }) {
  return (
    <g>
      {/* Crochet et anse */}
      <path d={`M${cx} 124 v18 q0 8 -6 8`} fill="none" stroke="#4a4a46" strokeWidth="3" />
      <path d={`M${cx - 34} 214 Q${cx - 36} 150 ${cx} 150 Q${cx + 36} 150 ${cx + 34} 214`} fill="none" stroke="#5a5a56" strokeWidth="2.4" />
      {/* Chapeau et cheminée */}
      <path d={`M${cx - 10} 170 h20 v14 h-20 Z`} fill="#6a6e6c" strokeWidth="1.6" />
      <path d={`M${cx - 34} 210 Q${cx} 178 ${cx + 34} 210 Z`} fill="#7a7e7a" strokeWidth="2" />
      <path d={`M${cx - 36} 210 h72 v6 h-72 Z`} fill="#5a5e5c" strokeWidth="1.6" />
      {/* Globe de verre */}
      <path d={`M${cx - 22} 216 Q${cx - 36} 250 ${cx - 22} 284 H${cx + 22} Q${cx + 36} 250 ${cx + 22} 216 Z`} fill="#f4dc9a" fillOpacity="0.85" strokeWidth="2" />
      <path d={`M${cx - 12} 226 Q${cx - 20} 250 ${cx - 12} 274`} fill="none" stroke="#fff6dc" strokeWidth="3" strokeOpacity="0.8" />
      <path className="scene-flame" d={`M${cx} 236 Q${cx + 9} 256 ${cx + 6} 266 Q${cx} 272 ${cx - 6} 266 Q${cx - 9} 256 ${cx} 236 Z`} fill="#f6b24a" stroke="#c0702a" strokeWidth="1" />
      <path d={`M${cx - 6} 268 h12 v6 h-12 Z`} fill="#8a7a5a" strokeWidth="1" />
      {/* Montants latéraux et réservoir */}
      <path d={`M${cx - 30} 216 V292 M${cx + 30} 216 V292`} stroke="#5a5e5c" strokeWidth="3" />
      <path d={`M${cx - 36} 284 h72 l-4 24 h-64 Z`} fill="#6e7270" strokeWidth="2" />
      <path d={`M${cx + 36} 292 h10 v6 h-10`} fill="none" stroke="#5a5e5c" strokeWidth="2" />
    </g>
  )
}
