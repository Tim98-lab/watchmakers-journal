/** Encre de la carte : brun très sombre d'imprimerie. */
const INK = '#2b2824'
const PAPER = '#efe8d8'
const SEA = '#8fb3b0'
const LAND = '#dcc48e'
const LAND_OTHER = '#cfc3a4'
const RAIL = '#c2582b'
const FLIGHT = '#2f6f73'
const SANS = "'Helvetica Neue', Helvetica, Arial, sans-serif"

const label = { fill: INK, stroke: 'none', fontFamily: SANS } as const

/** Honshū central : côte de la mer du Japon (Noto, Toyama, Jōetsu, Niigata). */
const JP_NORTH = 'M24 290 C60 280 90 286 110 270 L104 240 C100 214 112 196 128 192 C138 206 132 236 128 256 C140 270 160 262 176 236 C186 214 196 192 214 178 C236 160 250 130 262 112 C268 104 274 100 280 100'

/** Côte pacifique, d'est en ouest : Chōshi, Bōsō, baie de Tokyo, Miura, Sagami, Izu, Suruga. */
const JP_SOUTH =
  'M370 100 C364 160 360 230 364 290 C366 320 372 346 380 362 C372 380 360 398 348 410 C336 424 322 436 310 438 C304 426 304 414 308 404 C316 394 326 382 326 372 C320 368 314 368 308 370 C302 378 296 386 296 393 C296 400 298 406 294 410 C284 412 272 412 262 414 C256 424 252 440 248 454 C242 446 240 428 242 410 C228 420 214 440 198 454 C186 450 174 446 162 446 C120 444 70 444 24 446'

/** Terre ferme : la côte nord, la côte sud et les bords du panneau la referment. */
const JP_LAND = `${JP_NORTH} L370 100 ${JP_SOUTH.replace(/^M370 100 /, '')} L24 290 Z`

/** Ligne Chūō, de Tokyo à Kami-Suwa par Hachiōji et Kōfu. */
const JP_RAIL = 'M300 366 C285 368 262 370 245 370 C232 370 222 368 214 358 C206 348 200 342 198 338'

/** Le Rhin, du lac de Constance (hors cadre, à l'est) à Bâle, puis vers le nord. */
const RHINE = 'M976 326 C920 336 860 330 810 340 C780 346 760 352 744 350 C736 332 734 300 730 260 C726 210 724 150 722 100'

/** Frontière nord et ouest de la Suisse (simplifiée), de Bâle vers Genève. */
const CH_BORDER = 'M744 352 C720 352 700 352 690 344 C672 336 650 340 636 352 C616 366 596 380 580 398 C560 420 544 450 534 480 C526 506 518 530 512 540'

/** Territoire suisse dans le cadre : sous la frontière, puis le Rhin (frontière nord) jusqu'à Bâle. */
const CH_LAND = `${CH_BORDER} L512 590 L976 590 L976 326 C920 336 860 330 810 340 C780 346 760 352 744 352 Z`

/** Voie ferrée Bâle – Delémont – Bienne, à travers le Jura. */
const CH_RAIL = 'M740 350 C724 362 708 366 696 374 C686 384 694 396 700 406'

/** Reliefs : x, y, échelle. */
const JP_PEAKS: readonly (readonly [number, number, number])[] = [
  [112, 300, 1],
  [130, 336, 1.05],
  [110, 352, 0.9],
  [196, 394, 1],
  [168, 410, 0.9],
  [254, 300, 0.9],
  [150, 270, 0.85],
]
const CH_PEAKS: readonly (readonly [number, number, number])[] = [
  [830, 540, 1.1],
  [870, 556, 1],
  [910, 534, 1.2],
  [790, 560, 0.9],
  [944, 566, 0.9],
]

function Peak({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth="1.2" strokeLinejoin="round">
      <path d="M-16 8 L0 -16 L16 8 Z" fill="#a88a5a" />
      <path d="M-6 -7 L0 -16 L6 -7 L2 -9 L0 -6 L-3 -9 Z" fill="#f8f4ea" strokeWidth="0.8" />
    </g>
  )
}

/** Chaîne du Jura : arête plissée à petites hachures. */
function Ridge({ d }: { d: string }) {
  return (
    <g fill="none" stroke="#8a6a3a">
      <path d={d} strokeWidth="5" strokeOpacity="0.35" />
      <path d={d} strokeWidth="1.4" strokeDasharray="2 4" />
    </g>
  )
}

/**
 * Carte de l'enquête (viewBox 1000 × 700) : deux panneaux côte à côte, à la manière d'une carte
 * imprimée de la fin des années 1960 (aplats sarcelle et ocre, lettrage sans empattement, trame
 * de points). À gauche, le centre de Honshū : Tokyo au fond de sa baie, la ligne Chūō vers
 * l'ouest, Suwa et son lac dans les montagnes de Nagano. À droite, le nord-ouest de la Suisse :
 * Bâle au coude du Rhin, le Jura, Bienne et Neuchâtel au bord de leurs lacs. Un arc tireté figure
 * le long vol de Tokyo vers l'Europe. Tracé dessiné pour l'application, sans échelle commune.
 * Les épingles du moteur (adventure.ts, `locations[].map`, en % de la largeur et de la hauteur)
 * tombent : la boutique à Tokyo (Ginza), le laboratoire et l'atelier au bord du lac Suwa, la
 * foire à Bâle, la rédaction à Bienne.
 */
export function QuartzMap() {
  return (
    <svg viewBox="0 0 1000 700" className="map__svg" aria-hidden="true">
      <defs>
        <pattern id="qz-map-dots" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(25)">
          <circle cx="3" cy="3" r="1" fill={INK} />
        </pattern>
        <clipPath id="qz-map-jp">
          <rect x="24" y="100" width="464" height="490" />
        </clipPath>
        <clipPath id="qz-map-ch">
          <rect x="512" y="100" width="464" height="490" />
        </clipPath>
      </defs>
      <rect width="1000" height="700" fill={PAPER} />

      {/* ---------- Japon ---------- */}
      <g clipPath="url(#qz-map-jp)">
        <rect x="24" y="100" width="464" height="490" fill={SEA} />
        <path d={JP_LAND} fill={LAND} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        {/* Lignes d'eau le long des côtes */}
        <path d={JP_SOUTH} fill="none" stroke="#f4efe2" strokeWidth="1" strokeOpacity="0.7" transform="translate(4 8)" />
        <path d={JP_NORTH} fill="none" stroke="#f4efe2" strokeWidth="1" strokeOpacity="0.7" transform="translate(-6 -6)" />
        {JP_PEAKS.map(([x, y, s]) => (
          <Peak key={`${x}-${y}`} x={x} y={y} s={s} />
        ))}
        {/* Mont Fuji */}
        <path d="M216 400 L233 376 L250 400 Z" fill="#8a9aa4" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M226 386 L233 376 L240 386 L236 384 L233 388 L230 384 Z" fill="#f8f4ea" stroke={INK} strokeWidth="0.8" />
        {/* Lac Suwa */}
        <ellipse cx="190" cy="336" rx="13" ry="9" fill={SEA} stroke={INK} strokeWidth="1.4" />
        {/* Ligne Chūō */}
        <path d={JP_RAIL} fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
        <path d={JP_RAIL} fill="none" stroke={RAIL} strokeWidth="2.6" strokeLinecap="round" />
        {/* Tokyo */}
        <circle cx="304" cy="362" r="9" fill="#c9a46a" stroke={INK} strokeWidth="1.2" opacity="0.85" />
        {/* Rose des vents, en mer */}
        <g transform="translate(440 520)" stroke={INK} fill="none" strokeWidth="1.2">
          <circle r="20" />
          <path d="M0 -28 L6 0 L0 28 L-6 0 Z" fill={FLIGHT} />
          <path d="M-28 0 L0 -5 L28 0 L0 5 Z" fill={PAPER} />
          <text y="-34" textAnchor="middle" fontSize="12" fontWeight="700" {...label}>
            N
          </text>
        </g>
      </g>
      <rect x="24" y="100" width="464" height="490" fill="none" stroke={INK} strokeWidth="2" />
      <g {...label}>
        <text x="38" y="124" fontSize="17" fontWeight="700" letterSpacing="3">
          JAPON
        </text>
        <text x="38" y="142" fontSize="11" letterSpacing="1">
          Honshū central
        </text>
        <text x="190" y="160" fontSize="13" fontStyle="italic" fill="#29595c">
          Mer du Japon
        </text>
        <text x="300" y="560" fontSize="14" fontStyle="italic" fill="#29595c" textAnchor="middle">
          Océan Pacifique
        </text>
        <text x="280" y="252" fontSize="15" fontWeight="700" letterSpacing="5" fill="#7a5a30">
          HONSHŪ
        </text>
        <text x="328" y="350" fontSize="15" fontWeight="700" letterSpacing="1.5">
          TOKYO
        </text>
        <text x="330" y="364" fontSize="10.5" fontStyle="italic">
          Ginza
        </text>
        <text x="174" y="320" fontSize="13" fontWeight="700" textAnchor="end">
          Suwa
        </text>
        <text x="233" y="414" fontSize="10" fontStyle="italic" textAnchor="middle">
          mont Fuji
        </text>
        <text x="96" y="392" fontSize="11" fontStyle="italic" fill="#5a4024">
          Alpes japonaises
        </text>
        <text x="196" y="262" fontSize="10" letterSpacing="2" fill="#5a4024">
          NAGANO
        </text>
      </g>

      {/* ---------- Suisse ---------- */}
      <g clipPath="url(#qz-map-ch)">
        <rect x="512" y="100" width="464" height="490" fill={LAND_OTHER} />
        <path d={CH_LAND} fill={LAND} stroke="none" />
        <path d={CH_BORDER} fill="none" stroke={INK} strokeWidth="2" strokeDasharray="10 4 2 4" />
        {/* Léman, lacs de Neuchâtel et de Bienne */}
        <path d="M530 566 Q580 540 640 552 Q610 572 560 580 Q540 582 530 566 Z" fill={SEA} stroke={INK} strokeWidth="1.4" />
        <ellipse cx="622" cy="478" rx="52" ry="11" fill={SEA} stroke={INK} strokeWidth="1.4" transform="rotate(-40 622 478)" />
        <ellipse cx="679" cy="425" rx="19" ry="6.5" fill={SEA} stroke={INK} strokeWidth="1.4" transform="rotate(-39 679 425)" />
        {/* Jura */}
        <Ridge d="M600 440 Q640 410 676 390" />
        <Ridge d="M590 414 Q624 392 660 374" />
        <Ridge d="M598 382 Q626 366 660 352" />
        <Ridge d="M762 394 Q792 382 824 382" />
        {CH_PEAKS.map(([x, y, s]) => (
          <Peak key={`${x}-${y}`} x={x} y={y} s={s} />
        ))}
        {/* Le Rhin */}
        <path d={RHINE} fill="none" stroke={SEA} strokeWidth="7" strokeLinecap="round" />
        <path d={RHINE} fill="none" stroke={INK} strokeWidth="1" strokeOpacity="0.6" />
        {/* Bâle – Bienne */}
        <path d={CH_RAIL} fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
        <path d={CH_RAIL} fill="none" stroke={RAIL} strokeWidth="2.6" strokeLinecap="round" />
        {/* Villes */}
        <circle cx="744" cy="346" r="8" fill="#c9a46a" stroke={INK} strokeWidth="1.2" opacity="0.85" />
        <circle cx="638" cy="456" r="4" fill={INK} />
        <circle cx="724" cy="444" r="4" fill={INK} />
      </g>
      <rect x="512" y="100" width="464" height="490" fill="none" stroke={INK} strokeWidth="2" />
      <g {...label}>
        <text x="962" y="124" fontSize="17" fontWeight="700" letterSpacing="3" textAnchor="end">
          SUISSE
        </text>
        <text x="962" y="142" fontSize="11" letterSpacing="1" textAnchor="end">
          Jura et Plateau
        </text>
        <text x="580" y="300" fontSize="13" letterSpacing="3" fill="#6a5a40">
          FRANCE
        </text>
        <text x="830" y="230" fontSize="13" letterSpacing="3" fill="#6a5a40">
          ALLEMAGNE
        </text>
        <text x="820" y="470" fontSize="17" fontWeight="700" letterSpacing="6" fill="#7a5a30">
          SUISSE
        </text>
        <text x="760" y="340" fontSize="15" fontWeight="700" letterSpacing="1.5">
          BÂLE
        </text>
        <text x="716" y="414" fontSize="13" fontWeight="700">
          Bienne
        </text>
        <text x="630" y="452" fontSize="11" fontStyle="italic" textAnchor="end">
          Neuchâtel
        </text>
        <text x="734" y="448" fontSize="10" fontStyle="italic">
          Berne
        </text>
        <text x="742" y="200" fontSize="11" fontStyle="italic" fill="#29595c" transform="rotate(-86 742 200)">
          le Rhin
        </text>
        <text x="870" y="324" fontSize="11" fontStyle="italic" fill="#29595c">
          le Rhin
        </text>
        <text x="596" y="404" fontSize="11" fontStyle="italic" fill="#6a4a24" transform="rotate(-30 596 404)">
          le Jura
        </text>
        <text x="880" y="584" fontSize="11" fontStyle="italic" fill="#5a4024">
          Alpes
        </text>
        <text x="560" y="548" fontSize="9.5" fontStyle="italic" fill="#29595c">
          Léman
        </text>
      </g>

      {/* Vol long-courrier, de Tokyo vers l'Europe */}
      <path d="M314 346 Q520 -40 734 330" fill="none" stroke={FLIGHT} strokeWidth="2.4" strokeDasharray="10 7" />
      <path d="M726 316 L734 330 L719 324" fill="none" stroke={FLIGHT} strokeWidth="2.4" strokeLinejoin="round" />
      <g {...label} fill={FLIGHT}>
        <text x="530" y="200" fontSize="12" fontStyle="italic">
          long vol vers l’Europe
        </text>
      </g>

      {/* Titre */}
      <g {...label}>
        <text x="500" y="46" textAnchor="middle" fontSize="24" fontWeight="700" letterSpacing="4">
          DE TOKYO À BÂLE
        </text>
        <text x="500" y="70" textAnchor="middle" fontSize="12" fontStyle="italic">
          Croquis d’interprétation, dessiné pour l’enquête
        </text>
      </g>

      {/* Légende */}
      <g stroke={INK} fill="none" strokeWidth="1.2">
        <rect x="40" y="606" width="300" height="72" fill={PAPER} />
        <line x1="54" y1="626" x2="100" y2="626" strokeWidth="4.5" />
        <line x1="54" y1="626" x2="100" y2="626" stroke={RAIL} strokeWidth="2.6" />
        <line x1="54" y1="646" x2="100" y2="646" stroke={FLIGHT} strokeWidth="2.4" strokeDasharray="10 7" />
        <line x1="54" y1="666" x2="100" y2="666" strokeWidth="2" strokeDasharray="10 4 2 4" />
      </g>
      <g {...label} fontSize="11.5">
        <text x="110" y="630">voie ferrée (ligne Chūō ; Bâle – Bienne)</text>
        <text x="110" y="650">vol long-courrier</text>
        <text x="110" y="670">frontière</text>
      </g>

      {/* Cartouche */}
      <g stroke={INK} fill="none" strokeWidth="1.4">
        <rect x="600" y="606" width="360" height="72" fill={PAPER} />
        <rect x="606" y="612" width="348" height="60" />
      </g>
      <g {...label}>
        <text x="780" y="638" textAnchor="middle" fontSize="16" fontWeight="700" letterSpacing="0.5">
          Tokyo, décembre 1969 · Bâle, avril 1970
        </text>
        <text x="780" y="660" textAnchor="middle" fontSize="11.5" fontStyle="italic">
          positions relatives, sans échelle
        </text>
      </g>

      {/* Trame de points de l'impression */}
      <rect width="1000" height="700" fill="url(#qz-map-dots)" opacity="0.07" />
    </svg>
  )
}
