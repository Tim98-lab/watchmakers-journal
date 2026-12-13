/**
 * Personnages en pied du « Mystère de la montre arrêtée » (Hélène et Julien Marchal), dessinés
 * en coordonnées locales : axe du corps en x = 0, pieds au sol en y = 0. Chaque décor les place
 * par `translate`. Même facture que les figures des enquêtes précédentes (trait brun-gris, aplats
 * à peine ombrés), en vêtements d'aujourd'hui ; teintes reprises des portraits de dialogue
 * (portraits.tsx) : trench mastic et pull marine pour Hélène, pull brique pour Julien.
 * Fiction : les deux personnages sont inventés. Aucune marque ni logo.
 */

/** Trait des personnages : brun-gris, jamais noir. */
const LINE = '#33302e'
const SKIN = '#ecccb2'

interface Pos {
  x: number
  y: number
}

/** Œil : blanc, pupille, reflet ; `look` décale la pupille (x, y). */
function Eye({ cx, cy, r, look = [0, 0] }: { cx: number; cy: number; r: number; look?: readonly [number, number] }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.78} fill="#f7f5f0" strokeWidth="1.4" />
      <circle cx={cx + look[0]} cy={cy + 0.4 + look[1]} r={r * 0.5} fill={LINE} stroke="none" />
      <circle cx={cx + look[0] - r * 0.18} cy={cy - r * 0.15 + look[1]} r={r * 0.16} fill="#ffffff" stroke="none" />
    </g>
  )
}

/** Ombre portée au sol, nette et froide (éclairage LED zénithal). */
function Shadow({ rx }: { rx: number }) {
  return <ellipse cx="0" cy="0" rx={rx} ry="11" fill="#1c2024" opacity="0.26" stroke="none" />
}

/**
 * Hélène Marchal, la cinquantaine : cheveux châtains coupés court, quelques fils gris, petites
 * boucles d'oreilles dorées ; trench mastic ceinturé sur un pull marine, pantalon sombre,
 * bottines. Le sac à l'épaule, une main crispée sur la anse, l'autre posée sur la ceinture :
 * attachée à la montre, et méfiante, elle regarde vers le comptoir.
 */
export function HeleneFigure({ x, y }: Pos) {
  const hair = '#6a4630'
  const coat = '#c9b690'
  const coatDark = '#a8946c'
  return (
    <g transform={`translate(${x} ${y})`} stroke={LINE} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="ma-fig-hel-coat" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#b4a17a" />
          <stop offset="0.5" stopColor={coat} />
          <stop offset="1" stopColor="#a8946c" />
        </linearGradient>
        <linearGradient id="ma-fig-hel-bag" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6a3c30" />
          <stop offset="1" stopColor="#4c2a22" />
        </linearGradient>
      </defs>
      <Shadow rx={78} />
      {/* Bottines et pantalon sombre */}
      <path d="M-32 -22 L-8 -22 L-6 0 L-40 0 Z M8 -22 L32 -22 L40 0 L6 0 Z" fill="#2a2624" strokeWidth="2.5" />
      <path d="M-30 -170 L-6 -170 L-8 -20 L-31 -20 Z M6 -170 L30 -170 L31 -20 L8 -20 Z" fill="#2e3440" strokeWidth="2.4" />
      <path d="M-19 -150 L-20 -30 M19 -150 L20 -30" strokeWidth="1" strokeOpacity="0.3" />
      {/* Trench : pans évasés jusqu'au genou, fente arrière visible au bas */}
      <path d="M-46 -392 Q0 -404 46 -392 L54 -282 L66 -150 Q0 -138 -66 -150 L-54 -282 Z" fill="url(#ma-fig-hel-coat)" strokeWidth="3" />
      {/* Pan croisé et double boutonnage */}
      <path d="M-4 -340 L22 -282 L30 -146" fill="none" strokeWidth="2" />
      {[-326, -300].map((v) => (
        <g key={v}>
          <circle cx="-16" cy={v} r="3.4" fill="#5a4a36" strokeWidth="1.2" />
          <circle cx="16" cy={v} r="3.4" fill="#5a4a36" strokeWidth="1.2" />
        </g>
      ))}
      <path d="M-40 -250 Q-44 -200 -50 -156 M44 -240 Q48 -196 52 -156" fill="none" strokeWidth="1.2" strokeOpacity="0.3" />
      {/* Ceinture nouée, boucle et pan qui pend */}
      <path d="M-54 -288 Q0 -280 54 -288 L54 -272 Q0 -264 -54 -272 Z" fill={coatDark} strokeWidth="2" />
      <rect x="-12" y="-290" width="18" height="20" rx="2" fill="none" stroke="#6a5a40" strokeWidth="2.4" />
      <path d="M6 -276 Q14 -248 10 -226 L18 -226 Q22 -250 14 -276 Z" fill={coatDark} strokeWidth="1.8" />
      {/* Pull marine dans l'encolure */}
      <path d="M-20 -398 L0 -340 L20 -398 Z" fill="#2c3850" strokeWidth="2" />
      <path d="M-14 -398 Q0 -390 14 -398" fill="none" strokeWidth="1.2" strokeOpacity="0.5" />
      {/* Revers et col relevé */}
      <path d="M-24 -404 L-18 -398 L0 -340 L-8 -334 L-34 -378 Z M24 -404 L18 -398 L0 -340 L8 -334 L34 -378 Z" fill="#bca882" strokeWidth="2.2" />
      <path d="M-22 -426 L-14 -400 L-26 -398 L-30 -420 Z M22 -426 L14 -400 L26 -398 L30 -420 Z" fill="#d6c6a2" strokeWidth="2" />
      {/* Bandoulière du sac, de l'épaule gauche de l'image à la hanche */}
      <path d="M-34 -396 Q-56 -330 -72 -258" fill="none" stroke="#4c2a22" strokeWidth="5" />
      {/* Bras droit (à gauche de l'image) : la main serre la anse */}
      <path d="M-46 -392 Q-70 -330 -68 -262 L-50 -258 Q-50 -320 -36 -362 Z" fill="url(#ma-fig-hel-coat)" strokeWidth="2.5" />
      <path d="M-68 -270 L-50 -266" stroke={coatDark} strokeWidth="5" />
      {/* Sac à main en cuir brique sombre, rabat et fermoir */}
      <path d="M-98 -258 L-48 -258 L-44 -196 L-102 -196 Z" fill="url(#ma-fig-hel-bag)" strokeWidth="2.4" />
      <path d="M-98 -258 L-48 -258 L-50 -226 Q-73 -218 -96 -226 Z" fill="#5c3428" strokeWidth="2" />
      <rect x="-77" y="-230" width="8" height="8" rx="1.5" fill="#b49a5c" strokeWidth="1.2" />
      <ellipse cx="-62" cy="-252" rx="10" ry="11" fill={SKIN} strokeWidth="2.2" />
      {/* Bras gauche replié : la main à plat sur la ceinture */}
      <path d="M46 -392 Q70 -340 66 -292 Q52 -276 22 -282 L24 -298 Q46 -296 52 -318 Q48 -344 36 -362 Z" fill="url(#ma-fig-hel-coat)" strokeWidth="2.5" />
      <path d="M30 -298 L26 -282" stroke={coatDark} strokeWidth="5" />
      <ellipse cx="16" cy="-286" rx="12" ry="9" fill={SKIN} strokeWidth="2.2" />
      <path d="M8 -284 h12 M8 -289 h12" strokeWidth="1" strokeOpacity="0.4" />
      {/* Cou et tête */}
      <path d="M-10 -420 h20 v24 h-20 Z" fill={SKIN} strokeWidth="2.2" />
      <ellipse cx="0" cy="-458" rx="29" ry="31" fill={hair} strokeWidth="2.5" />
      <ellipse cx="-24" cy="-448" rx="5" ry="8" fill={SKIN} strokeWidth="1.8" />
      <ellipse cx="24" cy="-448" rx="5" ry="8" fill={SKIN} strokeWidth="1.8" />
      <circle cx="-24" cy="-438" r="2.4" fill="#d0ac5a" strokeWidth="1" />
      <circle cx="24" cy="-438" r="2.4" fill="#d0ac5a" strokeWidth="1" />
      <ellipse cx="0" cy="-450" rx="23" ry="30" fill={SKIN} strokeWidth="2.8" />
      {/* Coupe courte, mèche balayée, nuque dégagée, fils gris */}
      <path d="M-25 -452 Q-30 -490 0 -492 Q30 -490 25 -452 Q24 -466 20 -470 Q12 -468 4 -474 Q-2 -466 -12 -466 Q-20 -464 -25 -452 Z" fill={hair} strokeWidth="2.2" />
      <path d="M-14 -484 Q-2 -488 10 -486 M-6 -476 Q6 -482 18 -478" fill="none" stroke="#aaa098" strokeWidth="1.5" />
      {/* Visage direct, sourcils droits et bas, regard vers le comptoir */}
      <path d="M-17 -459 L-5 -458 M5 -458 L17 -459" fill="none" stroke="#4a3020" strokeWidth="2.8" />
      <Eye cx={-10} cy={-450} r={4.6} look={[1.4, 0]} />
      <Eye cx={10} cy={-450} r={4.6} look={[1.4, 0]} />
      <path d="M1 -449 Q1 -440 -2 -437 Q2 -435 6 -437" fill="#ddb498" strokeWidth="1.8" />
      <path d="M-7 -428 L8 -428" stroke="#9a4e46" strokeWidth="2.4" />
      <path d="M-14 -438 q1 6 4 9 M14 -438 q-1 6 -4 9" fill="none" strokeWidth="1" strokeOpacity="0.35" />
    </g>
  )
}

/**
 * Julien Marchal, la quarantaine passée : cheveux bruns en bataille, barbe de deux jours ; pull
 * de laine brique sur un tee-shirt gris, jean, baskets usées. Les mains enfoncées dans les poches,
 * les épaules rentrées, le regard au sol : il se croit coupable.
 */
export function JulienFigure({ x, y }: Pos) {
  const hair = '#3e2c22'
  const knit = '#a35846'
  const knitDark = '#7c3e32'
  const denim = '#4c5d78'
  return (
    <g transform={`translate(${x} ${y})`} stroke={LINE} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="ma-fig-jul-knit" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8e4838" />
          <stop offset="0.5" stopColor={knit} />
          <stop offset="1" stopColor="#87443a" />
        </linearGradient>
        <linearGradient id="ma-fig-jul-denim" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3e4c64" />
          <stop offset="0.5" stopColor={denim} />
          <stop offset="1" stopColor="#3a475e" />
        </linearGradient>
      </defs>
      <Shadow rx={78} />
      {/* Baskets grises à semelle blanche */}
      <path d="M-40 -22 L-8 -22 L-6 -6 L-46 -6 Z M8 -22 L40 -22 L46 -6 L6 -6 Z" fill="#7e868c" strokeWidth="2.4" />
      <path d="M-47 -6 L-5 -6 L-5 0 L-47 0 Z M5 -6 L47 -6 L47 0 L5 0 Z" fill="#eceae4" strokeWidth="2" />
      {/* Jean droit, un peu fatigué aux genoux */}
      <path d="M-38 -232 L38 -232 L34 -20 L8 -20 L2 -178 L-2 -178 L-8 -20 L-34 -20 Z" fill="url(#ma-fig-jul-denim)" strokeWidth="2.6" />
      <path d="M-22 -120 q4 4 10 0 M14 -116 q4 4 10 0 M-20 -210 L-21 -26 M20 -210 L21 -26" fill="none" stroke="#8a9ab2" strokeWidth="1.2" strokeOpacity="0.6" />
      {/* Pull brique tombant sur les hanches, côtes du bas */}
      <path d="M-48 -388 Q0 -402 48 -388 Q58 -320 54 -226 Q0 -216 -54 -226 Q-58 -320 -48 -388 Z" fill="url(#ma-fig-jul-knit)" strokeWidth="3" />
      <path d="M-54 -238 Q0 -228 54 -238 L54 -224 Q0 -214 -54 -224 Z" fill={knitDark} strokeWidth="2" />
      {[-40, -28, -16, -4, 8, 20, 32, 44].map((v) => (
        <path key={v} d={`M${v} -236 L${v} -222`} strokeWidth="1" strokeOpacity="0.4" />
      ))}
      <path d="M-26 -360 Q-30 -300 -32 -244 M0 -370 L0 -244 M26 -360 Q30 -300 32 -244" fill="none" strokeWidth="1.2" strokeOpacity="0.2" />
      {/* Tee-shirt gris et encolure côtelée */}
      <path d="M-16 -402 Q0 -392 16 -402 L14 -392 Q0 -384 -14 -392 Z" fill="#9aa2a6" strokeWidth="1.8" />
      <path d="M-24 -400 Q0 -380 24 -400 L28 -392 Q0 -370 -28 -392 Z" fill={knitDark} strokeWidth="2.2" />
      {/* Bras le long du corps, épaules rentrées : mains dans les poches du jean */}
      <path d="M-48 -388 Q-66 -330 -62 -246 L-44 -238 Q-46 -312 -36 -360 Z" fill="url(#ma-fig-jul-knit)" strokeWidth="2.5" />
      <path d="M48 -388 Q66 -330 62 -246 L44 -238 Q46 -312 36 -360 Z" fill="url(#ma-fig-jul-knit)" strokeWidth="2.5" />
      <path d="M-62 -252 L-44 -244 L-42 -232 L-60 -238 Z M62 -252 L44 -244 L42 -232 L60 -238 Z" fill={knitDark} strokeWidth="2" />
      {/* Poignets qui disparaissent dans les poches */}
      <path d="M-58 -236 L-42 -230 L-40 -212 L-54 -214 Z M58 -236 L42 -230 L40 -212 L54 -214 Z" fill={SKIN} strokeWidth="2" />
      <path d="M-58 -216 Q-46 -206 -30 -214 M58 -216 Q46 -206 30 -214" fill="none" stroke="#2c3648" strokeWidth="2.6" />
      {/* Cou, tête un peu baissée */}
      <path d="M-11 -414 h22 v22 h-22 Z" fill={SKIN} strokeWidth="2.2" />
      <path d="M-30 -450 Q-36 -500 0 -504 Q36 -500 30 -450 Z" fill={hair} strokeWidth="2.5" />
      <ellipse cx="-26" cy="-438" rx="5.5" ry="8.5" fill={SKIN} strokeWidth="1.8" />
      <ellipse cx="26" cy="-438" rx="5.5" ry="8.5" fill={SKIN} strokeWidth="1.8" />
      <path d="M-26 -446 Q-26 -478 0 -480 Q26 -478 26 -446 Q27 -418 16 -410 Q0 -402 -16 -410 Q-27 -418 -26 -446 Z" fill={SKIN} strokeWidth="2.8" />
      {/* Barbe de deux jours */}
      <path d="M-24 -430 Q-22 -414 -14 -409 Q0 -401 14 -409 Q22 -414 24 -430 Q18 -420 10 -420 Q0 -424 -10 -420 Q-18 -420 -24 -430 Z" fill="#5a463a" opacity="0.28" stroke="none" />
      {/* Cheveux en bataille */}
      <path d="M-26 -448 Q-32 -494 0 -496 Q32 -494 26 -448 Q25 -462 21 -468 L24 -476 L14 -472 L12 -482 L4 -474 L-2 -486 L-8 -474 L-16 -482 L-17 -470 L-24 -474 Q-24 -460 -26 -448 Z" fill={hair} strokeWidth="2.4" />
      <path d="M-28 -478 L-20 -484 L-24 -492 M-4 -496 L0 -506 L4 -496 M16 -494 L24 -502 L24 -490" fill={hair} strokeWidth="2" />
      {/* Sourcils relevés vers l'intérieur, regard au sol, cernes */}
      <path d="M-18 -452 L-6 -458 M6 -458 L18 -452" fill="none" stroke={hair} strokeWidth="3" />
      <Eye cx={-10} cy={-445} r={4.8} look={[0, 1.6]} />
      <Eye cx={10} cy={-445} r={4.8} look={[0, 1.6]} />
      <path d="M-15 -438 Q-10 -435 -5 -438 M5 -438 Q10 -435 15 -438" fill="none" strokeWidth="1" strokeOpacity="0.4" />
      <path d="M1 -444 Q1 -432 -2 -428 Q2 -425 6 -428" fill="#ddb498" strokeWidth="1.8" />
      <path d="M-7 -416 Q0 -419 8 -415" fill="none" stroke="#8a4a42" strokeWidth="2.4" />
    </g>
  )
}
