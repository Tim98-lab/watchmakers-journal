/**
 * Personnage en pied du « Mystère de la montre arrêtée » rencontré à l'établi : Odile Fabre,
 * horlogère et patronne de l'atelier (personnage inventé). Coordonnées locales : axe du corps
 * en x = 0, pieds au sol en y = 0 ; le décor la place par `translate`.
 * Même facture que les figures des autres enquêtes (trait net, aplats, légère caricature),
 * dans la gamme froide et contemporaine de l'enquête.
 */

/** Trait des personnages : anthracite froid, jamais noir. */
const LINE = '#2e3338'
const SKIN = '#eccdb0'
const HAIR = '#b9bcbd'
const SMOCK = '#eef0f0'
const SMOCK_SHADE = '#d3d8da'
const TOP = '#363d48'

interface Pos {
  x: number
  y: number
}

/** Œil : blanc, pupille, reflet ; paupière supérieure si `lid`. */
function Eye({ cx, cy, r, lid, look = 0 }: { cx: number; cy: number; r: number; lid?: boolean; look?: number }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.8} fill="#fbfaf6" strokeWidth="1.3" />
      <circle cx={cx + look} cy={cy + 0.4} r={r * 0.5} fill={LINE} stroke="none" />
      <circle cx={cx + look - r * 0.18} cy={cy - r * 0.15} r={r * 0.16} fill="#ffffff" stroke="none" />
      {lid && <path d={`M${cx - r * 1.1} ${cy - r * 0.15} Q${cx} ${cy - r * 0.9} ${cx + r * 1.1} ${cy - r * 0.15}`} fill={SKIN} strokeWidth="1.5" />}
    </g>
  )
}

/**
 * Odile Fabre, la soixantaine : cheveux gris coupés au carré court, lunettes retenues par une
 * chaînette, une loupe d'horloger à pince relevée sur la branche des lunettes. Blouse d'atelier
 * gris très clair ouverte sur un haut sombre, pantalon gris anthracite, chaussures plates.
 * Bras croisés : rigoureuse, mais l'œil bienveillant.
 */
export function OdileFigure({ x, y }: Pos) {
  return (
    <g transform={`translate(${x} ${y})`} stroke={LINE} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="ma-fig2-odile-smock" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={SMOCK_SHADE} />
          <stop offset="0.5" stopColor={SMOCK} />
          <stop offset="1" stopColor={SMOCK_SHADE} />
        </linearGradient>
      </defs>
      {/* Ombre portée au sol */}
      <ellipse cx="0" cy="0" rx="76" ry="11" fill="#1c2024" opacity="0.22" stroke="none" />
      {/* Chaussures plates */}
      <path d="M-34 -16 L-8 -16 L-6 0 L-42 0 Z M8 -16 L34 -16 L42 0 L6 0 Z" fill="#2c3036" strokeWidth="2.3" />
      {/* Pantalon droit anthracite */}
      <path d="M-36 -250 L36 -250 L32 -16 L6 -16 L1 -180 L-4 -16 L-32 -16 Z" fill="#4a5058" strokeWidth="2.5" />
      <path d="M-20 -150 L-19 -20 M20 -150 L19 -20" strokeWidth="1" strokeOpacity="0.35" />
      {/* Blouse d'atelier : longue, ouverte, tombant sous les hanches */}
      <path d="M-48 -360 Q0 -374 48 -360 Q60 -300 58 -230 L62 -128 L-62 -128 L-58 -230 Q-60 -300 -48 -360 Z" fill="url(#ma-fig2-odile-smock)" strokeWidth="2.8" />
      {/* Haut sombre visible dans l'ouverture */}
      <path d="M-18 -364 L18 -364 L14 -250 L-14 -250 Z" fill={TOP} strokeWidth="2" />
      {/* Revers et pans de la blouse */}
      <path d="M-18 -364 L-30 -340 L-12 -250 L-14 -130" fill="none" strokeWidth="2" />
      <path d="M18 -364 L30 -340 L12 -250 L14 -130" fill="none" strokeWidth="2" />
      {[-236, -196, -158].map((v) => (
        <circle key={v} cx="-15" cy={v} r="2.6" fill="#ffffff" strokeWidth="1" />
      ))}
      {/* Poches basses, un stylo et une brucelle dans la poche de poitrine */}
      <path d="M-50 -196 h32 v38 h-32 Z M18 -196 h32 v38 h-32 Z" fill="#e2e6e8" strokeWidth="1.8" />
      <path d="M26 -330 L28 -352 M33 -330 L36 -356" stroke="#6b7680" strokeWidth="2.6" />
      <path d="M22 -332 h22 v24 h-22 Z" fill="#e2e6e8" strokeWidth="1.6" />
      {/* Bras croisés : avant-bras de la blouse l'un sur l'autre */}
      <path d="M-48 -356 Q-74 -310 -64 -270 Q-40 -252 16 -268 L14 -290 Q-30 -284 -40 -300 Z" fill={SMOCK_SHADE} strokeWidth="2.5" />
      <path d="M48 -356 Q76 -312 66 -272 Q40 -248 -18 -260 L-16 -284 Q30 -280 40 -302 Z" fill={SMOCK} strokeWidth="2.5" />
      <path d="M-18 -260 L-16 -284" strokeWidth="2" />
      {/* Mains : la droite de l'image posée sur le bras, la gauche dépasse sous le coude */}
      <ellipse cx="-24" cy="-272" rx="10" ry="8" fill={SKIN} strokeWidth="2" />
      <path d="M46 -300 q12 -4 16 4 q-2 8 -14 8 Z" fill={SKIN} strokeWidth="1.8" />
      <path d="M50 -296 h8 M50 -291 h8" strokeWidth="0.9" strokeOpacity="0.5" />
      <path d="M-30 -276 q4 4 10 2" fill="none" strokeWidth="1" strokeOpacity="0.5" />
      {/* Montre-bracelet sobre au poignet droit de l'image */}
      <rect x="-14" y="-282" width="8" height="18" rx="2" fill="#3e444c" strokeWidth="1.2" />
      <circle cx="-10" cy="-273" r="5.5" fill="#cfd5d9" strokeWidth="1.3" />
      <path d="M-10 -273 v-3 M-10 -273 h2.5" strokeWidth="0.9" />
      {/* Col de la blouse */}
      <path d="M-26 -372 Q0 -362 26 -372 L32 -352 L18 -360 L0 -352 L-18 -360 L-32 -352 Z" fill="#f6f7f7" strokeWidth="2" />
      {/* Cou et tête */}
      <path d="M-9 -394 h18 v26 h-18 Z" fill={SKIN} strokeWidth="2.2" />
      <ellipse cx="0" cy="-420" rx="26" ry="31" fill={SKIN} strokeWidth="2.6" />
      {/* Carré court gris : volume sur les côtés, frange de côté */}
      <path d="M-30 -396 Q-38 -440 -18 -456 Q2 -466 20 -456 Q38 -442 31 -396 Q30 -386 22 -392 Q26 -420 18 -436 Q2 -440 -14 -430 Q-22 -414 -20 -392 Q-28 -386 -30 -396 Z" fill={HAIR} strokeWidth="2.2" />
      <path d="M-14 -430 Q2 -446 18 -436" fill="none" strokeWidth="1.2" strokeOpacity="0.5" />
      <path d="M-24 -406 q-2 -14 4 -24 M24 -404 q2 -14 -4 -26" fill="none" stroke="#8e9294" strokeWidth="1.2" />
      {/* Sourcils gris, yeux derrière les lunettes */}
      <path d="M-16 -428 q6 -3 11 -1 M4 -429 q6 -2 11 1" fill="none" stroke="#7d8184" strokeWidth="2.2" />
      <Eye cx={-10} cy={-418} r={4.3} lid look={-0.6} />
      <Eye cx={10} cy={-418} r={4.3} lid look={-0.6} />
      {/* Lunettes à monture fine, chaînette tombant sur les épaules */}
      <g fill="none" strokeWidth="1.8">
        <rect x="-21" y="-425" width="18" height="13" rx="5" fill="#dfe9ee" fillOpacity="0.35" />
        <rect x="3" y="-425" width="18" height="13" rx="5" fill="#dfe9ee" fillOpacity="0.35" />
        <path d="M-3 -420 q3 -3 6 0 M-21 -420 L-26 -418 M21 -420 L26 -418" />
      </g>
      <path d="M-26 -418 Q-36 -380 -22 -364 M26 -418 Q36 -380 22 -364" fill="none" stroke="#a3a9ad" strokeWidth="1.3" strokeDasharray="2 2" />
      {/* Loupe à pince relevée sur la branche droite des lunettes */}
      <path d="M22 -422 L30 -440" strokeWidth="2" />
      <rect x="24" y="-456" width="14" height="18" rx="4" transform="rotate(-24 31 -447)" fill="#3e444c" strokeWidth="1.6" />
      <ellipse cx="34" cy="-456" rx="4" ry="2.5" transform="rotate(-24 34 -456)" fill="#cfe0e8" strokeWidth="1.2" />
      {/* Nez, bouche, joues : un demi-sourire */}
      <path d="M1 -412 Q0 -406 -3 -404 Q1 -401 6 -404" fill="#e0b597" strokeWidth="1.7" />
      <path d="M-7 -397 Q1 -392 8 -398" fill="none" stroke="#9a5a4a" strokeWidth="2" />
      <ellipse cx="-15" cy="-403" rx="5" ry="3.5" fill="#e08a6a" opacity="0.22" stroke="none" />
      <ellipse cx="16" cy="-403" rx="5" ry="3.5" fill="#e08a6a" opacity="0.22" stroke="none" />
    </g>
  )
}
