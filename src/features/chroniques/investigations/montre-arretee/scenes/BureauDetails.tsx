import type { ReactNode } from 'react'

/**
 * Objets du bureau de Robert Marchal (décor chaleureux, repère 1600 × 1000), dessinés en
 * coordonnées absolues à l'intérieur des zones tactiles de adventure.ts (rappelées en tête de
 * chaque composant). Bois, papier jauni, toile, cuir : la seule pièce nostalgique de l'enquête.
 * Tout est inventé : le manuel, le carnet, le ticket et les photographies.
 */

/** Trait du bureau : brun chaud. */
export const INK = '#3a2a20'
const WOOD = '#7e5234'
const WOOD_DARK = '#5a3822'
const WOOD_LIGHT = '#a06e46'
const SERIF = "'Cormorant Garamond', Georgia, serif"
const MONO = "'IBM Plex Mono', ui-monospace, Menlo, monospace"

/** Dos de livres d'une tablette : largeur, hauteur, teinte (déterministe). */
const SPINES: readonly (readonly [number, number, string])[] = [
  [18, 96, '#6e3a2e'],
  [24, 104, '#3e4e3a'],
  [14, 88, '#8a6a3e'],
  [22, 100, '#2e3a4e'],
  [16, 92, '#7a5a3a'],
  [26, 106, '#5a2e2a'],
  [12, 84, '#9a8a6a'],
  [20, 98, '#4a3a2e'],
  [18, 102, '#6a5a3a'],
  [24, 90, '#3a4a52'],
]

/** Une rangée de livres posés sur une tablette (ligne des pieds `base`), de `x0` à `x1`. */
function BookRow({ x0, x1, base, offset, skip }: { x0: number; x1: number; base: number; offset: number; skip?: readonly [number, number] }) {
  const books: { x: number; w: number; h: number; c: string }[] = []
  let x = x0
  let i = offset
  while (x < x1) {
    const spine = SPINES[i % SPINES.length]
    if (!spine) break
    const [w, h, c] = spine
    if (x + w > x1) break
    if (!skip || x + w <= skip[0] || x >= skip[1]) books.push({ x, w, h, c })
    x += w
    i += 1
  }
  return (
    <g>
      {books.map((b) => (
        <g key={b.x}>
          <rect x={b.x} y={base - b.h} width={b.w} height={b.h} fill={b.c} strokeWidth="1.4" />
          <path d={`M${b.x + 2} ${base - b.h + 12} h${b.w - 4} M${b.x + 2} ${base - 14} h${b.w - 4}`} stroke="#c8a86a" strokeWidth="1.2" strokeOpacity="0.7" />
        </g>
      ))}
    </g>
  )
}

/**
 * Bibliothèque (zone 60,200 – 340,700) : grand meuble de bois clair à tablettes, rangées de
 * livres. Sur la deuxième tablette, un vieux manuel d'horlogerie à la toile claire, à moitié
 * tiré hors du rang, d'où dépasse un marque-page de papier.
 */
export function Bibliotheque() {
  const shelves = [300, 420, 540, 660, 780]
  return (
    <g>
      {/* Bâti */}
      <rect x="52" y="170" width="296" height="712" fill={WOOD} strokeWidth="2.6" />
      <rect x="52" y="160" width="296" height="18" fill={WOOD_DARK} strokeWidth="2.2" />
      <rect x="44" y="152" width="312" height="12" fill={WOOD} strokeWidth="2" />
      <rect x="70" y="182" width="260" height="676" fill="#3e2a1c" strokeWidth="1.8" />
      {shelves.map((y) => (
        <g key={y}>
          <rect x="70" y={y} width="260" height="12" fill={WOOD_LIGHT} strokeWidth="1.6" />
        </g>
      ))}
      <BookRow x0={74} x1={326} base={300} offset={0} />
      <BookRow x0={74} x1={326} base={420} offset={3} skip={[180, 232]} />
      <BookRow x0={74} x1={250} base={540} offset={6} />
      <BookRow x0={74} x1={326} base={660} offset={2} />
      <BookRow x0={74} x1={326} base={780} offset={8} />
      {/* Objets : livres couchés, petite boîte, pot de bruyère */}
      <rect x="258" y="520" width="66" height="10" fill="#6a4a30" strokeWidth="1.4" />
      <rect x="262" y="510" width="60" height="10" fill="#3a4a52" strokeWidth="1.4" />
      <rect x="266" y="500" width="52" height="10" fill="#8a6a3e" strokeWidth="1.4" />
      <rect x="74" y="840" width="252" height="18" fill={WOOD_DARK} strokeWidth="1.4" />
      {/* Le manuel tiré hors du rang : dos clair, titre, marque-page qui dépasse */}
      <g>
        <path d="M176 322 L186 314 L232 314 L222 322 Z" fill="#e8dcc0" strokeWidth="1.4" />
        <path d="M190 316 L186 256 L204 254 L206 316 Z" fill="#f4eedc" strokeWidth="1.4" />
        <path d="M189 270 h14 M189 280 h12" stroke="#8a7a5a" strokeWidth="0.9" />
        <rect x="176" y="322" width="46" height="108" fill="#c9b48a" strokeWidth="2" />
        <path d="M222 322 L232 314 L232 422 L222 430 Z" fill="#a8946a" strokeWidth="1.8" />
        <rect x="182" y="330" width="34" height="6" fill="#6a2e26" stroke="none" />
        <rect x="182" y="416" width="34" height="6" fill="#6a2e26" stroke="none" />
        <text x="199" y="379" fontSize="9" textAnchor="middle" letterSpacing="0.5" fill={INK} stroke="none" fontFamily={MONO} fontWeight="600" transform="rotate(-90 199 376)">
          HORLOGERIE
        </text>
      </g>
    </g>
  )
}

/**
 * Le carnet du père (zone 600,580 – 760,690) : petit carnet à couverture de toile bleu
 * nuit, fermé par son élastique, posé de biais sur le sous-main ; un stylo-plume à côté.
 */
export function CarnetPere() {
  return (
    <g>
      <g transform="rotate(-8 676 634)">
        <rect x="628" y="600" width="98" height="70" rx="4" fill="#1e1410" opacity="0.3" stroke="none" transform="translate(5 5)" />
        {/* Tranche des pages */}
        <rect x="628" y="602" width="98" height="70" rx="4" fill="#efe6cc" strokeWidth="1.6" />
        <rect x="626" y="596" width="98" height="70" rx="4" fill="#2e3c58" strokeWidth="2.2" />
        {/* Grain de la toile */}
        {[606, 616, 626, 636, 646, 656].map((y) => (
          <path key={y} d={`M630 ${y} h90`} stroke="#4a5a78" strokeWidth="0.8" strokeOpacity="0.7" />
        ))}
        <path d="M640 598 v66" stroke="#1e2840" strokeWidth="1.6" />
        {/* Élastique et étiquette */}
        <path d="M708 596 v70" stroke="#1a1a1e" strokeWidth="3.4" />
        <rect x="652" y="618" width="40" height="20" fill="#efe6cc" strokeWidth="1.2" />
        <path d="M658 626 q6 -3 12 0 t12 0 M660 632 h22" fill="none" stroke="#5a4a3a" strokeWidth="1" />
      </g>
      {/* Stylo-plume */}
      <path d="M740 600 L752 678" stroke="#1e1a1a" strokeWidth="5" />
      <path d="M750 668 L752 682" stroke="#c9a85a" strokeWidth="3" />
      <path d="M741 606 L742 614" stroke="#c9a85a" strokeWidth="5.5" />
    </g>
  )
}

/**
 * Le ticket Verdier (zone 800,580 – 940,690) : ticket de réparation jauni, talon perforé à
 * gauche, numéro, en-tête de l'horlogerie (inventée), quelques lignes manuscrites et la date.
 */
export function TicketVerdier() {
  return (
    <g transform="rotate(5 870 634)">
      <rect x="808" y="600" width="124" height="68" fill="#1e1410" opacity="0.25" stroke="none" transform="translate(4 4)" />
      <rect x="808" y="600" width="124" height="68" fill="#e8d7a4" strokeWidth="1.6" />
      <path d="M834 600 v68" stroke={INK} strokeWidth="1.2" strokeDasharray="2 3" />
      <text x="821" y="634" fontSize="8.5" textAnchor="middle" fill="#7a3a2e" stroke="none" fontFamily={MONO} transform="rotate(-90 821 634)">
        N° 2318
      </text>
      <text x="883" y="614" fontSize="8.5" textAnchor="middle" textLength="80" lengthAdjust="spacingAndGlyphs" fill="#7a3a2e" stroke="none" fontFamily={SERIF} fontWeight="700">
        HORLOGERIE VERDIER
      </text>
      <path d="M844 619 h78" stroke="#7a3a2e" strokeWidth="0.8" />
      <path d="M850 630 q5 -3 10 0 t10 0 t10 0 m4 0 q4 -2 8 0 t8 0 M850 642 q5 -3 10 0 t10 0 m4 0 q4 -3 8 0 t8 0 t8 0 M850 654 q5 -3 10 0 t10 0" fill="none" stroke="#3a4a6a" strokeWidth="1" />
      <text x="922" y="662" fontSize="8" textAnchor="end" fill="#3a4a6a" stroke="none" fontFamily={MONO}>
        03/2006
      </text>
      {/* Taches et coin corné */}
      <circle cx="904" cy="640" r="7" fill="#c8a868" opacity="0.35" stroke="none" />
      <path d="M916 600 L928 600 L928 610 Z" fill="#d6c48e" strokeWidth="1" />
    </g>
  )
}

/** Un cadre photo : moulure, passe-partout, image au fond sépia. */
function Frame({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children: ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#4a3020" strokeWidth="2" />
      <rect x={x + 5} y={y + 5} width={w - 10} height={h - 10} fill="#f0e8d4" strokeWidth="1" />
      <rect x={x + 10} y={y + 10} width={w - 20} height={h - 20} fill="#c8b48e" strokeWidth="1.2" />
      <g stroke="none">{children}</g>
    </g>
  )
}

/**
 * Photographies (zone 960,180 – 1140,380) : quatre cadres au mur, images effacées en silhouettes
 * simples. Le mariage d'Hélène, Robert au poignet montré, la pêche avec Julien, le jardin ; la
 * montre est sur toutes, d'un trait clair au poignet.
 */
export function Photos() {
  const watch = '#f4ecd0'
  return (
    <g>
      {/* Mariage : la mariée en blanc, le père à côté */}
      <Frame x={966} y={188} w={80} h={90}>
        <rect x="976" y="198" width="60" height="70" fill="#b8c2b4" />
        <path d="M992 268 L998 226 Q1002 218 1006 226 L1012 268 Z" fill="#f4f0e4" />
        <circle cx="1002" cy="216" r="6" fill="#8a6a50" />
        <path d="M1014 268 L1016 228 L1032 228 L1034 268 Z" fill="#3a3a40" />
        <circle cx="1024" cy="218" r="6" fill="#d8b89a" />
        <path d="M1018 240 h4" stroke={watch} strokeWidth="2.4" />
      </Frame>
      {/* Portrait : Robert montre la montre à son poignet */}
      <Frame x={1054} y={182} w={80} h={96}>
        <rect x="1064" y="192" width="60" height="76" fill="#a8b0b8" />
        <path d="M1074 268 Q1076 236 1094 232 Q1112 236 1114 268 Z" fill="#6a5a4a" />
        <circle cx="1094" cy="218" r="11" fill="#d8b89a" />
        <path d="M1086 210 Q1094 202 1102 210 Z" fill="#9a9a9a" />
        <path d="M1110 250 L1116 226" stroke="#6a5a4a" strokeWidth="7" />
        <path d="M1113 236 L1118 238" stroke={watch} strokeWidth="3.6" />
      </Frame>
      {/* La pêche avec Julien enfant */}
      <Frame x={966} y={288} w={86} h={86}>
        <rect x="976" y="298" width="66" height="40" fill="#b8c8cc" />
        <rect x="976" y="338" width="66" height="26" fill="#7a8a76" />
        <path d="M986 364 L988 330 L1002 330 L1004 364 Z" fill="#5a5040" />
        <circle cx="995" cy="322" r="7" fill="#d8b89a" />
        <path d="M1012 364 L1013 342 L1022 342 L1023 364 Z" fill="#8a4a3a" />
        <circle cx="1017" cy="336" r="5" fill="#d8b89a" />
        <path d="M1000 338 L1036 302" stroke="#3a2a20" strokeWidth="1.6" />
        <path d="M1036 302 L1038 330" stroke="#3a2a20" strokeWidth="0.6" />
        <path d="M1000 340 h4" stroke={watch} strokeWidth="2.4" />
      </Frame>
      {/* Au jardin, devant un arbre */}
      <Frame x={1060} y={292} w={74} h={82}>
        <rect x="1070" y="302" width="54" height="62" fill="#b4bea0" />
        <circle cx="1110" cy="320" r="14" fill="#6a7a52" />
        <rect x="1108" y="330" width="5" height="34" fill="#5a4a3a" />
        <path d="M1080 364 L1082 336 L1096 336 L1098 364 Z" fill="#4a5a6a" />
        <circle cx="1089" cy="328" r="6.5" fill="#d8b89a" />
        <path d="M1096 344 h4" stroke={watch} strokeWidth="2.4" />
      </Frame>
    </g>
  )
}

/**
 * Chiffonnier et tiroir du secrétaire (zone du tiroir : 380,600 – 540,700) : meuble à tiroirs
 * à gauche du plan de travail ; le tiroir du haut est entrouvert, une peau de chamois jaune
 * pâle déborde sur le bord, le coin d'un écrin vide apparaît.
 */
export function Chiffonnier() {
  return (
    <g>
      {/* Dessus et façade */}
      <path d="M374 578 L560 578 L564 600 L370 600 Z" fill={WOOD_LIGHT} strokeWidth="2" />
      <rect x="370" y="600" width="194" height="268" fill={WOOD} strokeWidth="2.4" />
      {[704, 786].map((y) => (
        <g key={y}>
          <rect x="384" y={y} width="166" height="72" fill={WOOD} strokeWidth="1.8" />
          <rect x="452" y={y + 30} width="30" height="9" rx="3" fill="#b49a5c" strokeWidth="1.2" />
        </g>
      ))}
      <rect x="366" y="864" width="202" height="16" fill={WOOD_DARK} strokeWidth="2" />
      {/* Tiroir du haut entrouvert : intérieur sombre, chamois, écrin */}
      {/* Le tiroir tiré : ses côtés et son fond, vus d'en haut */}
      <path d="M384 604 L540 604 L546 626 L378 626 Z" fill="#2e1e14" strokeWidth="1.6" />
      <path d="M378 626 L384 604 M546 626 L540 604" stroke={WOOD_LIGHT} strokeWidth="4" />
      <path d="M396 622 L402 608 L452 607 L466 614 L470 622 Z" fill="#7a2e2a" strokeWidth="1.4" />
      <path d="M412 618 L414 612 L440 611 L446 618 Z" fill="#4a1c18" strokeWidth="1" />
      {/* Façade du tiroir tirée vers l'avant */}
      <path d="M378 626 L546 626 L546 696 L378 696 Z" fill={WOOD_LIGHT} strokeWidth="2.2" />
      <rect x="388" y="634" width="148" height="54" fill="none" stroke={WOOD_DARK} strokeWidth="1.4" />
      <rect x="420" y="656" width="30" height="9" rx="3" fill="#b49a5c" strokeWidth="1.2" />
      {/* Peau de chamois qui déborde par-dessus la façade */}
      <path d="M472 624 Q480 602 502 608 Q520 600 532 616 Q536 640 530 676 Q520 686 510 674 Q500 684 490 668 Q482 650 486 630 Z" fill="#ead79a" strokeWidth="1.6" />
      <path d="M490 628 Q504 634 520 626 M494 648 Q506 654 524 646 M498 664 Q508 668 520 662" fill="none" stroke="#c8b070" strokeWidth="1.2" />
    </g>
  )
}

/**
 * Lampe de bureau articulée, posée sur le chiffonnier : abat-jour de laiton dirigé vers le
 * sous-main, faisceau chaud et poussière qui danse dans la lumière (animation désactivée si
 * l'utilisateur réduit les animations).
 */
export function LampeBureau() {
  const motes: readonly (readonly [number, number, number])[] = [
    [612, 520, 2.2],
    [648, 470, 1.6],
    [690, 560, 2],
    [720, 500, 1.4],
    [660, 610, 1.8],
    [748, 590, 1.6],
    [604, 590, 1.4],
    [700, 450, 1.2],
  ]
  return (
    <g>
      {/* Faisceau */}
      <path d="M592 430 L660 418 L800 690 L560 698 Z" fill="url(#ma-bu-beam)" stroke="none" />
      <g className="scene-dust" fill="#fff4cc" stroke="none">
        {motes.map(([cx, cy, r], i) => (
          <circle key={cx} cx={cx} cy={cy} r={r} style={{ animationDelay: `${-i * 1.4}s` }} />
        ))}
      </g>
      {/* Socle, bras, rotule, abat-jour */}
      <ellipse cx="470" cy="588" rx="30" ry="8" fill="#6a5432" strokeWidth="1.8" />
      <path d="M470 586 L494 446 L604 410" fill="none" stroke="#6a5432" strokeWidth="6" />
      <path d="M470 586 L494 446 L604 410" fill="none" stroke="#b49a5c" strokeWidth="2" />
      <circle cx="494" cy="446" r="6" fill="#b49a5c" strokeWidth="1.6" />
      <path d="M592 398 L644 386 L670 424 L586 440 Z" fill="#b49a5c" strokeWidth="2" />
      <path d="M592 398 L644 386 L648 392 L596 404 Z" fill="#d8c080" stroke="none" />
      <ellipse cx="628" cy="432" rx="42" ry="6" fill="#fff0c0" strokeWidth="1.4" transform="rotate(-10 628 432)" />
    </g>
  )
}
