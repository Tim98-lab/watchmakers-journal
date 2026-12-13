/**
 * Personnages en pied du « Temps des tranchées » (atelier et gare d'Amiens), dessinés en
 * coordonnées locales : axe du corps en x = 0, pieds au sol en y = 0. Chaque décor les place
 * par `translate`. Même facture que les figures des enquêtes précédentes, mais dans une palette
 * éteinte de croquis d'artiste de guerre : kaki, gris de boue, brun sépia.
 * Fiction : Germaine Dufresne, Edward Hale et M. Roussel sont inventés ; leur tenue suit les
 * usages de 1916 (aucun insigne de régiment réel n'est représenté).
 */

/** Trait des personnages : brun-gris, jamais noir. */
const LINE = '#342c24'
const SKIN = '#e4c8aa'

interface Pos {
  x: number
  y: number
}

/** Œil : blanc, pupille, reflet ; paupière supérieure tombante si `lid`. */
function Eye({ cx, cy, r, lid, look = 0 }: { cx: number; cy: number; r: number; lid?: boolean; look?: number }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.8} fill="#f6f3ea" strokeWidth="1.4" />
      <circle cx={cx + look} cy={cy + 0.4} r={r * 0.5} fill={LINE} stroke="none" />
      <circle cx={cx + look - r * 0.18} cy={cy - r * 0.15} r={r * 0.16} fill="#ffffff" stroke="none" />
      {lid && <path d={`M${cx - r * 1.1} ${cy - r * 0.1} Q${cx} ${cy - r * 0.95} ${cx + r * 1.1} ${cy - r * 0.1}`} fill={SKIN} strokeWidth="1.6" />}
    </g>
  )
}

/** Ombre portée au sol. */
function Shadow({ rx }: { rx: number }) {
  return <ellipse cx="0" cy="0" rx={rx} ry="12" fill="#1e1b18" opacity="0.3" stroke="none" />
}

/**
 * Germaine Dufresne, la quarantaine : robe sombre, tablier de travail à bavette, manches
 * retroussées aux coudes, cheveux relevés en chignon où pointe une mèche grise, loupe
 * d'horloger pendue à un cordon. Elle tient une petite montre de poche, comme on tend une preuve.
 */
export function GermaineFigure({ x, y }: Pos) {
  const hair = '#4b3b30'
  return (
    <g transform={`translate(${x} ${y})`} stroke={LINE} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="tr-fig-ger-dress" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2c2a2b" />
          <stop offset="0.55" stopColor="#4a4546" />
          <stop offset="1" stopColor="#2a2829" />
        </linearGradient>
        <linearGradient id="tr-fig-ger-apron" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#b3a88f" />
          <stop offset="0.55" stopColor="#d3c9b0" />
          <stop offset="1" stopColor="#afa48a" />
        </linearGradient>
      </defs>
      <Shadow rx={84} />
      {/* Bottines lacées */}
      <path d="M-34 -24 L-8 -24 L-6 0 L-42 0 Z M8 -24 L34 -24 L42 0 L6 0 Z" fill="#2a2522" strokeWidth="2.5" />
      {/* Jupe longue, à la cheville */}
      <path d="M-40 -292 L40 -292 Q58 -150 70 -22 Q0 -12 -70 -22 Q-58 -150 -40 -292 Z" fill="url(#tr-fig-ger-dress)" strokeWidth="3" />
      <path d="M-30 -200 Q-40 -110 -48 -30 M50 -120 Q56 -80 60 -30" fill="none" strokeWidth="1.4" strokeOpacity="0.5" />
      {/* Tablier de travail, poche à outils */}
      <path d="M-34 -292 L34 -292 Q44 -180 50 -68 Q0 -58 -50 -68 Q-44 -180 -34 -292 Z" fill="url(#tr-fig-ger-apron)" strokeWidth="2.5" />
      <path d="M-14 -250 Q-18 -160 -20 -76 M16 -200 Q18 -140 22 -74" fill="none" strokeWidth="1.2" strokeOpacity="0.35" />
      <path d="M-40 -170 h32 v36 h-32 Z" fill="#c4b99f" strokeWidth="1.8" />
      <path d="M-32 -170 l-3 -18 M-22 -170 l1 -15" stroke="#7d8287" strokeWidth="2.2" />
      {/* Corsage sombre */}
      <path d="M-46 -388 Q0 -400 46 -388 L40 -290 L-40 -290 Z" fill="url(#tr-fig-ger-dress)" strokeWidth="3" />
      {/* Bavette et bretelles */}
      <path d="M-26 -372 L26 -372 L32 -290 L-32 -290 Z" fill="url(#tr-fig-ger-apron)" strokeWidth="2.4" />
      <path d="M-24 -372 L-34 -392 M24 -372 L34 -392" stroke="#a69c82" strokeWidth="5" />
      <path d="M-42 -292 L42 -292" stroke="#9a8f76" strokeWidth="6" />
      {/* Col blanc */}
      <path d="M-16 -404 Q0 -396 16 -404 L14 -390 Q0 -384 -14 -390 Z" fill="#ece8dc" strokeWidth="2" />
      {/* Bras droit (à gauche de l'image), ballant : manche roulée au coude */}
      <path d="M-46 -388 Q-66 -350 -64 -302 L-46 -298 Q-46 -340 -36 -370 Z" fill="url(#tr-fig-ger-dress)" strokeWidth="2.5" />
      <path d="M-67 -308 L-44 -302 L-44 -288 L-67 -294 Z" fill="#5a5452" strokeWidth="2" />
      <path d="M-65 -294 Q-67 -250 -61 -222 L-47 -222 Q-47 -256 -45 -290 Z" fill={SKIN} strokeWidth="2.2" />
      <ellipse cx="-54" cy="-212" rx="10" ry="12" fill={SKIN} strokeWidth="2.2" />
      {/* Bras gauche replié : une petite montre de poche dans la main */}
      <path d="M46 -388 Q68 -350 66 -304 L48 -300 Q50 -340 36 -370 Z" fill="url(#tr-fig-ger-dress)" strokeWidth="2.5" />
      <path d="M68 -310 L46 -304 L46 -290 L68 -296 Z" fill="#5a5452" strokeWidth="2" />
      <path d="M66 -296 Q60 -270 30 -260 L24 -274 Q46 -282 48 -292 Z" fill={SKIN} strokeWidth="2.2" />
      <circle cx="16" cy="-278" r="12" fill="#c9cbc8" strokeWidth="2" />
      <circle cx="16" cy="-278" r="8.5" fill="#f2eee2" strokeWidth="1.2" />
      <path d="M16 -278 v-6 M16 -278 l4 2" strokeWidth="1.2" />
      <path d="M16 -290 v-4" strokeWidth="2.4" />
      <ellipse cx="24" cy="-268" rx="11" ry="9" fill={SKIN} strokeWidth="2.2" />
      {/* Loupe d'horloger à son cordon */}
      <path d="M-11 -396 Q-16 -362 -13 -340 M11 -396 Q4 -364 -9 -340" fill="none" stroke="#2a2522" strokeWidth="1.5" />
      <path d="M-21 -340 L-3 -340 L-6 -322 L-18 -322 Z" fill="#262321" strokeWidth="1.8" />
      <ellipse cx="-12" cy="-321" rx="7" ry="2.5" fill="#9fb0b6" strokeWidth="1.2" />
      {/* Cou et tête */}
      <path d="M-10 -420 h20 v22 h-20 Z" fill={SKIN} strokeWidth="2.2" />
      <ellipse cx="0" cy="-456" rx="30" ry="32" fill={hair} strokeWidth="2.5" />
      <ellipse cx="-25" cy="-446" rx="5" ry="8" fill={SKIN} strokeWidth="1.8" />
      <ellipse cx="25" cy="-446" rx="5" ry="8" fill={SKIN} strokeWidth="1.8" />
      <ellipse cx="0" cy="-448" rx="24" ry="31" fill={SKIN} strokeWidth="2.8" />
      {/* Chignon et bandeaux relevés, mèche grise */}
      <ellipse cx="0" cy="-497" rx="18" ry="12" fill={hair} strokeWidth="2.2" />
      <path d="M-26 -454 Q-28 -488 0 -490 Q28 -488 26 -454 Q18 -474 0 -474 Q-18 -474 -26 -454 Z" fill={hair} strokeWidth="2.2" />
      <path d="M-16 -482 Q-4 -478 6 -486" fill="none" stroke="#a8a49c" strokeWidth="3" />
      <path d="M-8 -500 q8 -4 16 0" fill="none" strokeWidth="1.2" />
      {/* Visage ferme */}
      <path d="M-17 -460 L-4 -462 M4 -462 L17 -460" fill="none" stroke={hair} strokeWidth="2.8" />
      <Eye cx={-10} cy={-450} r={4.6} lid />
      <Eye cx={10} cy={-450} r={4.6} lid />
      <path d="M1 -450 Q0 -436 -3 -431 Q1 -428 6 -431" fill="#d9b394" strokeWidth="2" />
      <path d="M-8 -419 Q1 -421 10 -419" fill="none" stroke="#7a4638" strokeWidth="2.4" />
      <path d="M-15 -432 q2 7 6 11 M15 -432 q-2 7 -6 11 M-18 -446 l-4 -1 M18 -446 l4 -1" fill="none" strokeWidth="1" strokeOpacity="0.35" />
    </g>
  )
}

/**
 * Edward Hale, sous-lieutenant britannique de vingt ans, mince et nerveux : vareuse d'officier
 * kaki à col ouvert (chemise et cravate kaki), quatre poches, ceinturon Sam Browne et sa bretelle,
 * culotte de cheval, bandes molletières, brodequins bruns, casquette de service à visière dont
 * l'insigne est un simple rond terni, sans régiment identifiable.
 */
export function HaleFigure({ x, y }: Pos) {
  const khaki = '#857c58'
  const leather = '#5c3a20'
  const brass = '#a8915a'
  const hair = '#7a5c3c'
  return (
    <g transform={`translate(${x} ${y})`} stroke={LINE} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="tr-fig-hale-tunic" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6c6545" />
          <stop offset="0.55" stopColor="#938a62" />
          <stop offset="1" stopColor="#6a6344" />
        </linearGradient>
      </defs>
      <Shadow rx={74} />
      {/* Brodequins bruns */}
      <path d="M-32 -20 L-8 -20 L-6 0 L-40 0 Z M8 -20 L32 -20 L40 0 L6 0 Z" fill="#4a3020" strokeWidth="2.5" />
      {/* Bandes molletières */}
      <path d="M-30 -134 L-10 -134 L-9 -20 L-31 -20 Z M10 -134 L30 -134 L31 -20 L9 -20 Z" fill="#6f6a4e" strokeWidth="2.4" />
      {[-120, -104, -88, -72, -56, -40].map((v) => (
        <path key={v} d={`M-30 ${v} L-10 ${v - 8} M10 ${v} L30 ${v - 8}`} strokeWidth="1.2" strokeOpacity="0.5" />
      ))}
      {/* Culotte de cheval, évasée aux cuisses */}
      <path d="M-34 -262 L34 -262 Q54 -214 42 -168 L30 -130 L8 -130 L2 -206 L-2 -206 L-8 -130 L-30 -130 L-42 -168 Q-54 -214 -34 -262 Z" fill={khaki} strokeWidth="2.6" />
      {/* Vareuse d'officier, à basques */}
      <path d="M-44 -388 Q0 -400 44 -388 L48 -296 L50 -212 Q0 -202 -50 -212 L-48 -296 Z" fill="url(#tr-fig-hale-tunic)" strokeWidth="3" />
      {/* Col ouvert : chemise et cravate kaki */}
      <path d="M-16 -396 L0 -354 L16 -396 Z" fill="#b5aa86" strokeWidth="2" />
      <path d="M-4 -388 L4 -388 L6 -360 L0 -352 L-6 -360 Z" fill="#6e6648" strokeWidth="1.6" />
      <path d="M-22 -398 L-16 -396 L0 -354 L-6 -348 L-28 -380 Z M22 -398 L16 -396 L0 -354 L6 -348 L28 -380 Z" fill="#7d7552" strokeWidth="2" />
      {/* Boutonnage et quatre poches à rabat */}
      {[-334, -306, -276, -240].map((v) => (
        <circle key={v} cx="0" cy={v} r="3" fill={brass} strokeWidth="1" />
      ))}
      <path d="M0 -350 L0 -210" strokeWidth="1.4" strokeOpacity="0.6" />
      {[-1, 1].map((s) => (
        <g key={s}>
          <path d={`M${s * 10} -344 L${s * 36} -344 L${s * 36} -312 L${s * 10} -312 Z`} fill="none" strokeWidth="1.6" />
          <path d={`M${s * 9} -348 L${s * 37} -348 L${s * 37} -336 L${s * 23} -332 L${s * 9} -336 Z`} fill="#7d7552" strokeWidth="1.6" />
          <circle cx={s * 23} cy="-337" r="2.2" fill={brass} strokeWidth="0.8" />
          <path d={`M${s * 12} -258 L${s * 44} -258 L${s * 46} -218 L${s * 12} -216 Z`} fill="none" strokeWidth="1.6" />
          <path d={`M${s * 11} -262 L${s * 45} -262 L${s * 45} -248 L${s * 11} -248 Z`} fill="#7d7552" strokeWidth="1.6" />
        </g>
      ))}
      {/* Ceinturon Sam Browne et sa bretelle sur l'épaule droite */}
      <path d="M-50 -284 L50 -284 L50 -268 L-50 -268 Z" fill={leather} strokeWidth="2" />
      <rect x="-9" y="-287" width="18" height="22" rx="2" fill="none" stroke={brass} strokeWidth="2.6" />
      <path d="M-36 -394 L-26 -398 L44 -284 L32 -284 Z" fill={leather} strokeWidth="2" />
      <circle cx="40" cy="-276" r="3" fill={brass} strokeWidth="1" />
      {/* Bras droit (à gauche de l'image) : la main tourmente le bas de la vareuse */}
      <path d="M-44 -386 Q-64 -330 -62 -270 L-46 -266 Q-46 -320 -34 -362 Z" fill="url(#tr-fig-hale-tunic)" strokeWidth="2.5" />
      <path d="M-62 -276 Q-62 -238 -44 -228 L-36 -244 Q-46 -252 -46 -272 Z" fill="url(#tr-fig-hale-tunic)" strokeWidth="2.4" />
      <path d="M-60 -254 Q-52 -246 -42 -246" fill="none" stroke="#5e5838" strokeWidth="3" />
      <ellipse cx="-34" cy="-232" rx="10" ry="9" fill={SKIN} strokeWidth="2.2" />
      {/* Bras gauche ballant, poing serré */}
      <path d="M44 -386 Q66 -320 64 -232 L46 -230 Q46 -310 34 -362 Z" fill="url(#tr-fig-hale-tunic)" strokeWidth="2.5" />
      <path d="M64 -246 L46 -244" stroke="#5e5838" strokeWidth="3" />
      <ellipse cx="55" cy="-218" rx="10" ry="12" fill={SKIN} strokeWidth="2.2" />
      {/* Cou et tête, cheveux courts sous la casquette */}
      <path d="M-9 -420 h18 v26 h-18 Z" fill={SKIN} strokeWidth="2.2" />
      <ellipse cx="-24" cy="-448" rx="5" ry="8" fill={SKIN} strokeWidth="1.8" />
      <ellipse cx="24" cy="-448" rx="5" ry="8" fill={SKIN} strokeWidth="1.8" />
      <ellipse cx="0" cy="-450" rx="23" ry="32" fill={SKIN} strokeWidth="2.8" />
      <path d="M-24 -458 Q-26 -472 -20 -476 L20 -476 Q26 -472 24 -458 Q20 -468 12 -470 Q-6 -466 -18 -470 Q-22 -466 -24 -458 Z" fill={hair} strokeWidth="2" />
      {/* Casquette de service à visière : calot plat, bandeau, insigne terni sans régiment */}
      <path d="M-25 -474 L25 -474 L26 -490 L-26 -490 Z" fill="#6c6545" strokeWidth="2.2" />
      <path d="M-26 -490 Q-40 -500 -34 -508 Q0 -518 34 -508 Q40 -500 26 -490 Z" fill={khaki} strokeWidth="2.4" />
      <path d="M-30 -504 Q0 -512 30 -504" fill="none" strokeWidth="1" strokeOpacity="0.4" />
      <ellipse cx="0" cy="-490" rx="5" ry="6" fill="#8f8466" strokeWidth="1.2" />
      <path d="M-27 -476 Q0 -470 27 -476 L22 -466 Q0 -460 -22 -466 Z" fill="#3e2a1a" strokeWidth="2" />
      {/* Sourcils inquiets, regard qui fuit */}
      <path d="M-17 -456 L-5 -461 M5 -461 L17 -456" fill="none" stroke={hair} strokeWidth="2.6" />
      <Eye cx={-10} cy={-451} r={5} look={-1.5} />
      <Eye cx={10} cy={-451} r={5} look={-1.5} />
      <path d="M0 -450 Q-1 -438 -3 -434 Q0 -432 4 -434" fill="#d9b394" strokeWidth="1.8" />
      <path d="M-7 -422 q4 -2 7 0 q4 2 7 0" fill="none" stroke="#7a4638" strokeWidth="2.2" />
    </g>
  )
}

/**
 * M. Roussel, chef de gare d'Amiens, la cinquantaine : tunique sombre à double rangée de
 * boutons, col droit, galons dorés au képi et aux manches, forte moustache grise. Raide et
 * réglementaire, il tient sa montre de poche à hauteur de poitrine.
 */
export function RousselFigure({ x, y }: Pos) {
  const gold = '#b39a5c'
  const grey = '#bdb8ae'
  return (
    <g transform={`translate(${x} ${y})`} stroke={LINE} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="tr-fig-rou-coat" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#22252e" />
          <stop offset="0.55" stopColor="#3c414e" />
          <stop offset="1" stopColor="#20232b" />
        </linearGradient>
      </defs>
      <Shadow rx={86} />
      {/* Souliers et pantalon sombre */}
      <path d="M-38 -16 L-8 -16 L-6 0 L-44 0 Z M8 -16 L38 -16 L44 0 L6 0 Z" fill="#1f1d1f" strokeWidth="2.5" />
      <path d="M-36 -232 L36 -232 L34 -14 L8 -14 L2 -170 L-2 -170 L-8 -14 L-34 -14 Z" fill="#2b2e36" strokeWidth="2.5" />
      {/* Tunique longue, à double boutonnage */}
      <path d="M-50 -392 Q0 -404 50 -392 Q66 -300 60 -186 L-60 -186 Q-66 -300 -50 -392 Z" fill="url(#tr-fig-rou-coat)" strokeWidth="3" />
      <path d="M4 -392 L4 -186" strokeWidth="1.6" strokeOpacity="0.7" />
      {[-366, -336, -306, -276, -246, -216].map((v) => (
        <g key={v}>
          <circle cx="-14" cy={v} r="3.4" fill={gold} strokeWidth="1" />
          <circle cx="22" cy={v} r="3.4" fill={gold} strokeWidth="1" />
        </g>
      ))}
      {/* Chaîne de montre */}
      <path d="M-14 -306 Q2 -288 14 -300" fill="none" stroke={gold} strokeWidth="2" />
      {/* Col droit galonné */}
      <path d="M-20 -412 Q0 -404 20 -412 L22 -388 Q0 -382 -22 -388 Z" fill="#23262e" strokeWidth="2.2" />
      <path d="M-20 -396 Q0 -390 20 -396" fill="none" stroke={gold} strokeWidth="1.6" />
      {/* Bras droit (à gauche de l'image), le long du corps, galons de manche */}
      <path d="M-50 -390 Q-72 -310 -66 -222 L-48 -220 Q-50 -300 -38 -360 Z" fill="url(#tr-fig-rou-coat)" strokeWidth="2.5" />
      <path d="M-67 -238 L-48 -236 M-67 -230 L-48 -228" stroke={gold} strokeWidth="2" />
      <ellipse cx="-57" cy="-208" rx="11" ry="13" fill={SKIN} strokeWidth="2.2" />
      {/* Bras gauche replié : la montre de poche, consultée */}
      <path d="M50 -390 Q74 -340 70 -288 Q52 -272 28 -290 L36 -306 Q52 -298 54 -330 Z" fill="url(#tr-fig-rou-coat)" strokeWidth="2.5" />
      <path d="M40 -304 L32 -290 M46 -300 L38 -286" stroke={gold} strokeWidth="2" />
      <circle cx="16" cy="-310" r="12" fill="#c9cbc8" strokeWidth="2" />
      <circle cx="16" cy="-310" r="8.5" fill="#f2eee2" strokeWidth="1.2" />
      <path d="M16 -310 v-6 M16 -310 l5 1" strokeWidth="1.2" />
      <path d="M16 -322 v-4" strokeWidth="2.4" />
      <ellipse cx="26" cy="-298" rx="12" ry="10" fill={SKIN} strokeWidth="2.2" />
      {/* Cou, tête pleine, cheveux gris ras sur les tempes */}
      <path d="M-12 -416 h24 v20 h-24 Z" fill={SKIN} strokeWidth="2.2" />
      <ellipse cx="-27" cy="-438" rx="6" ry="9" fill={SKIN} strokeWidth="1.8" />
      <ellipse cx="27" cy="-438" rx="6" ry="9" fill={SKIN} strokeWidth="1.8" />
      <path d="M-28 -444 Q-32 -400 0 -398 Q32 -400 28 -444 Q26 -470 0 -472 Q-26 -470 -28 -444 Z" fill={SKIN} strokeWidth="2.8" />
      <path d="M-28 -446 L-26 -462 L-22 -462 L-22 -440 Z M28 -446 L26 -462 L22 -462 L22 -440 Z" fill={grey} strokeWidth="1.6" />
      {/* Képi galonné, visière noire */}
      <path d="M-28 -462 L-25 -494 Q0 -500 25 -494 L28 -462 Z" fill="#262a34" strokeWidth="2.5" />
      <ellipse cx="0" cy="-494" rx="25" ry="6" fill="#30343f" strokeWidth="2" />
      <path d="M-27.5 -472 Q0 -468 27.5 -472 M-27 -480 Q0 -476 27 -480" fill="none" stroke={gold} strokeWidth="2.4" />
      <path d="M0 -488 v-6 M-5 -491 h10" stroke={gold} strokeWidth="1.6" />
      <path d="M-30 -464 Q0 -468 30 -464 L34 -454 Q0 -446 -34 -454 Z" fill="#151619" strokeWidth="2" />
      {/* Sourcils broussailleux, moustache grise tombante */}
      <path d="M-19 -446 q7 -6 14 -2 M5 -448 q7 -4 14 2" fill="none" stroke={grey} strokeWidth="4" />
      <Eye cx={-10} cy={-438} r={4.4} lid />
      <Eye cx={11} cy={-438} r={4.4} lid />
      <path d="M1 -438 Q0 -424 -5 -418 Q1 -414 8 -418" fill="#dcae92" strokeWidth="2" />
      <path d="M-24 -404 Q-14 -420 1 -414 Q16 -420 26 -404 Q16 -408 1 -406 Q-14 -408 -24 -404 Z" fill={grey} strokeWidth="1.8" />
      <path d="M-6 -400 h12" stroke="#7a4638" strokeWidth="2" />
      <path d="M-22 -420 q-2 10 4 18 M22 -420 q2 10 -4 18" fill="none" strokeWidth="1" strokeOpacity="0.35" />
    </g>
  )
}
