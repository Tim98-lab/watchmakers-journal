import { QZ, SWISS_FONT } from './QuartzStyle2'

/**
 * Détails de la rédaction de la revue, à Bienne (avril 1970) : télex et son ruban perforé,
 * machine à écrire, maquette de la page, pendule murale à balancier, bibliothèque, calendrier.
 * Repère 1600 × 1000. Aucun titre de revue ni marque n'est représenté.
 */

const PAPER = '#f6f2e2'
const TAPE = '#efe4c0'

/* ------------------------------------------------------------------------------------------ */
/* Télex (zone `telex` : 60–300 × 300–760)                                                     */
/* ------------------------------------------------------------------------------------------ */

/** Boucles du ruban perforé entassé au pied du télex : cx, cy, rx, ry. */
const TAPE_LOOPS: readonly (readonly [number, number, number, number])[] = [
  [112, 742, 34, 12],
  [150, 748, 40, 10],
  [128, 730, 30, 14],
  [170, 736, 28, 12],
  [104, 722, 22, 10],
  [146, 718, 26, 12],
]

/**
 * Téléscripteur sur son pupitre métallique : capot arrondi, clavier incliné, rouleau de
 * papier dont la feuille imprimée sort par le haut (`scene-qz-telex` : avance ligne à ligne),
 * perforateur latéral d'où le ruban perforé descend et s'entasse sur le sol.
 */
export function TelexMachine() {
  return (
    <g>
      <ellipse cx="180" cy="762" rx="120" ry="10" fill="#1e2020" opacity="0.25" stroke="none" />
      {/* Pupitre */}
      <path d="M96 556 H264 V756 H96 Z" fill="#bdb8a6" strokeWidth="2.2" />
      <path d="M96 740 H264 V756 H96 Z" fill="#6f7573" strokeWidth="1.8" />
      <path d="M232 556 H264 V740 H232 Z" fill="#a8a392" stroke="none" />
      <path d="M96 556 H264 V756 H96 Z" fill="none" strokeWidth="2.2" />
      <path d="M112 590 H248 V650 H112 Z" fill="none" strokeWidth="1.2" strokeOpacity="0.5" />
      <circle cx="180" cy="620" r="4" fill="#6f7573" strokeWidth="1.2" />
      {/* Feuille imprimée qui sort du capot et retombe vers l'arrière */}
      <g className="scene-qz-telex">
        <path d="M128 400 L124 330 Q124 312 150 306 L222 300 Q232 300 234 312 L236 400 Z" fill={PAPER} strokeWidth="1.8" />
        <path d="M150 306 Q130 300 136 286 Q142 278 160 282" fill="none" strokeWidth="1.6" />
        {[326, 338, 350, 362, 374].map((y, i) => (
          <path key={y} d={`M138 ${y} h${[70, 84, 52, 78, 64][i]}`} stroke="#4a4c4c" strokeWidth="2.2" strokeDasharray="4 2" strokeLinecap="butt" />
        ))}
      </g>
      {/* Capot arrondi, fenêtre de lecture */}
      <path d="M92 456 L100 404 Q104 384 128 382 H232 Q256 384 260 404 L268 456 Z" fill="#cfcabb" strokeWidth="2.2" />
      <path d="M124 400 H236 V426 H124 Z" fill="#e6efe9" fillOpacity="0.6" strokeWidth="1.6" />
      <path d="M132 412 h60 M132 420 h40" stroke="#4a4c4c" strokeWidth="1.6" strokeDasharray="3 2" />
      {/* Corps de la machine et clavier incliné */}
      <path d="M80 456 H280 V530 H80 Z" fill="#bdb8a6" strokeWidth="2.2" />
      <path d="M80 530 H280 L292 560 H68 Z" fill="#a8a392" strokeWidth="2.2" />
      {[0, 1, 2].map((r) => (
        <g key={r}>
          {Array.from({ length: 11 - r }, (_, i) => 102 + r * 8 + i * 15).map((x) => (
            <circle key={x} cx={x} cy={536 + r * 8} r="4" fill="#3a3c3e" strokeWidth="0.8" />
          ))}
        </g>
      ))}
      <path d="M128 558 H232" stroke="#3a3c3e" strokeWidth="4" />
      {/* Voyant et plaque des commandes */}
      <path d="M220 470 H268 V500 H220 Z" fill="#a8a392" strokeWidth="1.4" />
      <circle cx="232" cy="485" r="5" fill={QZ.orange} strokeWidth="1.2" />
      <circle cx="252" cy="485" r="5" fill="#3a3c3e" strokeWidth="1.2" />
      <path d="M96 476 H200" strokeWidth="1" strokeOpacity="0.4" />
      {/* Perforateur latéral et ruban qui descend jusqu'au sol */}
      <path d="M60 470 H82 V520 H60 Z" fill="#a8a392" strokeWidth="1.8" />
      <g className="scene-qz-telex">
        <path d="M64 512 Q56 560 70 610 Q84 660 72 700 Q64 722 90 730" fill="none" strokeWidth="13" />
        <path d="M64 512 Q56 560 70 610 Q84 660 72 700 Q64 722 90 730" fill="none" stroke={TAPE} strokeWidth="10" />
        <path d="M64 516 Q56 560 70 610 Q84 660 72 700" fill="none" stroke="#6a6c6a" strokeWidth="2" strokeDasharray="1.5 5" />
      </g>
      {/* Ruban entassé au pied */}
      {TAPE_LOOPS.map(([cx, cy, rx, ry]) => (
        <g key={`${cx}-${cy}`}>
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" strokeWidth="9" />
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={TAPE} strokeWidth="6.5" />
        </g>
      ))}
    </g>
  )
}

/* ------------------------------------------------------------------------------------------ */
/* Machine à écrire (zone `machine` : 560–760 × 580–690)                                       */
/* ------------------------------------------------------------------------------------------ */

/** Machine à écrire portative vert d'eau, une feuille engagée où le titre est tapé. */
export function Typewriter() {
  return (
    <g>
      <ellipse cx="660" cy="688" rx="92" ry="7" fill="#1e2020" opacity="0.28" stroke="none" />
      {/* Feuille engagée derrière le rouleau */}
      <path d="M616 590 H704 L706 628 H614 Z" fill={PAPER} strokeWidth="1.6" />
      <path d="M626 602 h60" stroke="#2a2c2c" strokeWidth="2.4" strokeDasharray="3 1.4" strokeLinecap="butt" />
      <path d="M626 610 h24" stroke="#2a2c2c" strokeWidth="2.4" strokeDasharray="3 1.4" strokeLinecap="butt" />
      {/* Chariot et rouleau */}
      <path d="M586 624 H734 V640 H586 Z" fill="#2a2c2c" strokeWidth="1.8" />
      <path d="M590 628 H730" stroke="#5a5e5c" strokeWidth="2" />
      <rect x="574" y="622" width="12" height="20" rx="3" fill="#3a3c3e" strokeWidth="1.4" />
      <rect x="734" y="622" width="12" height="20" rx="3" fill="#3a3c3e" strokeWidth="1.4" />
      {/* Levier de retour du chariot */}
      <path d="M586 624 L566 608 L560 612" fill="none" stroke="#c9ccc9" strokeWidth="3.4" />
      <path d="M586 624 L566 608 L560 612" fill="none" strokeWidth="0.8" />
      {/* Carrosserie vert d'eau */}
      <path d="M592 640 H728 L748 686 H572 Z" fill="#9bbcaa" strokeWidth="2.2" />
      <path d="M598 640 H722 L726 650 H594 Z" fill="#7f9e8e" strokeWidth="1.2" />
      {/* Corbeille des barres à caractères */}
      <path d="M636 648 Q660 640 684 648" fill="none" stroke="#2a2c2c" strokeWidth="3" />
      {/* Clavier : quatre rangées de touches rondes, barre d'espacement */}
      {[0, 1, 2, 3].map((r) => (
        <g key={r}>
          {Array.from({ length: 11 - (r % 2) }, (_, i) => 598 + r * 4 + (r % 2) * 6 + i * 12).map((x) => (
            <circle key={x} cx={x} cy={656 + r * 7} r="3.6" fill="#f2efe4" strokeWidth="1" />
          ))}
        </g>
      ))}
      <path d="M626 684 H694" stroke="#f2efe4" strokeWidth="4" />
      <path d="M626 684 H694" strokeWidth="0.8" />
    </g>
  )
}

/* ------------------------------------------------------------------------------------------ */
/* Maquette de la page (zone `maquette` : 820–1000 × 580–690)                                  */
/* ------------------------------------------------------------------------------------------ */

/**
 * Maquette du prochain numéro posée à plat : bandeau de titre, deux colonnes de lignes de
 * texte simulées, cadre de la photographie barré d'une croix (emplacement réservé), règle
 * d'acier et crayon bleu de maquettiste.
 */
export function PageMockup() {
  return (
    <g>
      <path d="M842 604 L982 604 L996 686 L828 686 Z" fill="#1e2020" opacity="0.25" stroke="none" transform="translate(3 4)" />
      <path d="M842 604 L982 604 L996 686 L828 686 Z" fill={PAPER} strokeWidth="1.8" />
      {/* Bandeau de titre */}
      <path d="M852 612 L972 612 L974 622 L851 622 Z" fill="#3a3c3e" stroke="none" />
      {/* Colonne de gauche : lignes de texte */}
      {[630, 637, 644, 651, 658, 665, 672].map((y) => (
        <path key={y} d={`M${852 - (y - 612) * 0.17} ${y} L${906 - (y - 612) * 0.05} ${y}`} stroke="#8a8c8a" strokeWidth="2.2" strokeLinecap="butt" />
      ))}
      {/* Colonne de droite : cadre de la photographie (croix), puis la légende vide */}
      <path d="M914 628 L974 628 L978 660 L916 660 Z" fill="#dcd9d0" strokeWidth="1.4" />
      <path d="M914 628 L978 660 M974 628 L916 660" strokeWidth="1" strokeOpacity="0.7" />
      <path d="M917 666 H962" stroke={QZ.orange} strokeWidth="1.4" strokeDasharray="3 2" />
      {[672, 679].map((y) => (
        <path key={y} d={`M918 ${y} L${982 + (y - 672) * 0.15} ${y}`} stroke="#8a8c8a" strokeWidth="2.2" strokeLinecap="butt" />
      ))}
      {/* Règle d'acier et crayon bleu */}
      <path d="M834 692 L992 676" stroke="#c9ccc9" strokeWidth="5" />
      <path d="M834 692 L992 676" strokeWidth="0.8" />
      <path d="M960 648 L1002 616" stroke="#3e6a8a" strokeWidth="4" />
      <path d="M1002 616 L1006 613" strokeWidth="2" />
    </g>
  )
}

/* ------------------------------------------------------------------------------------------ */
/* Pendule murale (zone `pendule-redaction` : 1300–1480 × 160–360)                             */
/* ------------------------------------------------------------------------------------------ */

/** Pendule murale à balancier en noyer, cadran crème, lentille de laiton visible sous le verre. */
export function WallPendulumClock() {
  const cx = 1390
  return (
    <g>
      <path d="M1338 186 H1442 V352 H1338 Z" fill="#1e2020" opacity="0.2" stroke="none" transform="translate(6 6)" />
      {/* Fronton */}
      <path d={`M1332 190 Q1332 168 ${cx} 166 Q1448 168 1448 190 Z`} fill={QZ.teakDark} strokeWidth="2" />
      {/* Caisse */}
      <path d="M1336 190 H1444 V350 H1336 Z" fill="#7e5434" strokeWidth="2.2" />
      <path d="M1330 346 H1450 V356 H1330 Z" fill={QZ.teakDark} strokeWidth="2" />
      {/* Porte vitrée, fond clair, balancier oscillant (`scene-pendulum`) */}
      <path d="M1352 270 H1428 V340 H1352 Z" fill="#e8dcc0" strokeWidth="1.8" />
      <g className="scene-pendulum" style={{ transformOrigin: `${cx}px 262px` }}>
        <path d={`M${cx} 262 V318`} stroke={QZ.brass} strokeWidth="3" />
        <circle cx={cx} cy="322" r="12" fill={QZ.brass} strokeWidth="1.8" />
        <path d={`M${cx - 5} 316 q4 -3 9 -1`} fill="none" stroke="#f4e0a0" strokeWidth="2" />
      </g>
      <path d="M1352 270 H1428 V340 H1352 Z" fill="#e6f0ee" fillOpacity="0.15" strokeWidth="1.8" />
      <path d="M1360 334 L1376 278" stroke="#ffffff" strokeWidth="2" strokeOpacity="0.5" />
      {/* Cadran */}
      <circle cx={cx} cy="228" r="36" fill={QZ.brass} strokeWidth="2" />
      <circle cx={cx} cy="228" r="31" fill="#f4efdc" strokeWidth="1.4" />
      {Array.from({ length: 12 }, (_, i) => i * 30).map((a) => (
        <line key={a} x1={cx} y1="199" x2={cx} y2={a % 90 === 0 ? 206 : 203} transform={`rotate(${a} ${cx} 228)`} strokeWidth={a % 90 === 0 ? 2.4 : 1.4} />
      ))}
      {/* Aiguilles : 15 h 52 environ */}
      <path d={`M${cx} 228 L${cx + 18} 226`} strokeWidth="3" />
      <path d={`M${cx} 228 L${cx - 13} 211`} strokeWidth="2" />
      <circle cx={cx} cy="228" r="2.4" fill={QZ.line} stroke="none" />
    </g>
  )
}

/* ------------------------------------------------------------------------------------------ */
/* Décor : bibliothèque, calendrier, couverture encadrée, classeur                             */
/* ------------------------------------------------------------------------------------------ */

/** Couleurs des dos de reliure des années de la revue. */
const SPINES = [QZ.teal, QZ.ochre, '#7e5434', QZ.orange, '#4c5866', QZ.tealDark, '#a7823a', '#6a6c6a']

/** Bibliothèque de teck : années reliées de la revue, boîtes d'archives, revues empilées. */
export function Bookshelf() {
  const shelves = [250, 350, 450, 550]
  return (
    <g>
      <path d="M330 150 H530 V640 H330 Z" fill={QZ.teakDark} strokeWidth="2.2" />
      <path d="M342 160 H518 V632 H342 Z" fill="#5a3c22" stroke="none" />
      {shelves.map((y, si) => (
        <g key={y}>
          {/* Volumes reliés : hauteur et largeur variées, pas d'inscription */}
          {Array.from({ length: si === 2 ? 6 : 10 }, (_, i) => i).map((i) => {
            const w = 14 + ((i * 7 + si * 3) % 6)
            const x = 346 + Array.from({ length: i }, (_, k) => 14 + ((k * 7 + si * 3) % 6) + 1).reduce((a, b) => a + b, 0)
            const h = 72 + ((i * 5 + si) % 4) * 6
            return (
              <g key={i}>
                <rect x={x} y={y - h} width={w} height={h} fill={SPINES[(i + si * 3) % SPINES.length]} strokeWidth="1.2" />
                <path d={`M${x + 3} ${y - h + 12} h${w - 6} M${x + 3} ${y - 14} h${w - 6}`} stroke={QZ.brass} strokeWidth="1.4" />
              </g>
            )
          })}
          {si === 2 && (
            <g>
              {/* Revues couchées en pile */}
              {[0, 1, 2, 3, 4].map((k) => (
                <rect key={k} x={448 - (k % 2) * 4} y={y - 8 - k * 8} width="64" height="8" fill={k % 2 ? '#f2efe4' : '#dcd9d0'} strokeWidth="1" />
              ))}
            </g>
          )}
          <path d={`M334 ${y} H526 V${y + 10} H334 Z`} fill={QZ.teak} strokeWidth="1.6" />
        </g>
      ))}
      {/* Boîtes d'archives en bas */}
      {[350, 410, 470].map((x) => (
        <g key={x}>
          <rect x={x} y="574" width="54" height="58" fill="#c9c6bb" strokeWidth="1.4" />
          <rect x={x + 14} y="586" width="26" height="12" fill={PAPER} strokeWidth="1" />
          <circle cx={x + 27} cy="616" r="5" fill="none" strokeWidth="1.2" />
        </g>
      ))}
    </g>
  )
}

/** Calendrier mural d'avril 1970 : mois et année lisibles, quadrillage des jours simplifié. */
export function WallCalendar() {
  return (
    <g>
      <path d="M1116 186 H1196 V300 H1116 Z" fill="#1e2020" opacity="0.2" stroke="none" transform="translate(4 4)" />
      <path d="M1116 186 H1196 V300 H1116 Z" fill={PAPER} strokeWidth="1.8" />
      <path d="M1116 186 H1196 V228 H1116 Z" fill={QZ.orange} strokeWidth="1.8" />
      <circle cx="1156" cy="178" r="3" fill="#6f7573" strokeWidth="1" />
      <g fontFamily={SWISS_FONT} stroke="none" fill={PAPER} textAnchor="middle">
        <text x="1156" y="205" fontSize="15" fontWeight="700" letterSpacing="1">
          AVRIL
        </text>
        <text x="1156" y="222" fontSize="12" fontWeight="700">
          1970
        </text>
      </g>
      {/* Grille des jours, semaine commençant le lundi : 1er avril 1970 = mercredi (3e colonne),
          30 avril = jeudi ; dimanches en orange */}
      {Array.from({ length: 30 }, (_, d) => d + 2).map((k) => {
        const col = k % 7
        const row = Math.floor(k / 7)
        return <circle key={k} cx={1124 + col * 10.7} cy={240 + row * 12} r="2" fill={col === 6 ? QZ.orange : '#6a6c6a'} stroke="none" />
      })}
    </g>
  )
}

/** Couverture d'un ancien numéro, encadrée : composition graphique sans titre lisible. */
export function FramedCover() {
  return (
    <g>
      <path d="M1214 182 H1284 V286 H1214 Z" fill="#1e2020" opacity="0.2" stroke="none" transform="translate(4 4)" />
      <path d="M1214 182 H1284 V286 H1214 Z" fill="#2a2c2c" strokeWidth="1.8" />
      <path d="M1220 188 H1278 V280 H1220 Z" fill="#f4f2ea" strokeWidth="1" />
      <path d="M1226 196 H1272" stroke="#2a2c2c" strokeWidth="6" />
      <circle cx="1249" cy="236" r="20" fill={QZ.teal} strokeWidth="1.2" />
      <circle cx="1249" cy="236" r="13" fill="#f4f2ea" strokeWidth="1" />
      <path d="M1249 236 V226 M1249 236 L1256 240" strokeWidth="1.6" />
      <path d="M1226 266 h30 M1226 272 h20" stroke="#6a6c6a" strokeWidth="2" />
    </g>
  )
}

/** Classeur métallique à quatre tiroirs, revues et plante grasse posées dessus. */
export function FilingCabinet() {
  return (
    <g>
      <ellipse cx="1360" cy="898" rx="80" ry="8" fill="#1e2020" opacity="0.25" stroke="none" />
      <path d="M1290 540 H1430 V896 H1290 Z" fill="#7d9289" strokeWidth="2.2" />
      {[540, 629, 718, 807].map((y) => (
        <g key={y}>
          <path d={`M1298 ${y + 8} H1422 V${y + 82} H1298 Z`} fill="#8fa49b" strokeWidth="1.6" />
          <path d={`M1340 ${y + 24} h40`} stroke="#d6d9d6" strokeWidth="5" />
          <path d={`M1348 ${y + 40} h24 v10 h-24 Z`} fill={PAPER} strokeWidth="1" />
        </g>
      ))}
      {/* Revues empilées */}
      {[0, 1, 2].map((k) => (
        <rect key={k} x={1300 + k * 3} y={530 - k * 7} width="70" height="7" fill={k === 1 ? QZ.ochreLight : '#f2efe4'} strokeWidth="1" />
      ))}
      {/* Plante en pot */}
      <path d="M1392 540 L1388 512 H1420 L1416 540 Z" fill={QZ.orange} strokeWidth="1.6" />
      <path d="M1404 512 Q1390 480 1372 470 Q1392 474 1404 500 Q1408 470 1426 458 Q1416 484 1408 512 Z" fill="#6a8a52" strokeWidth="1.4" />
    </g>
  )
}
