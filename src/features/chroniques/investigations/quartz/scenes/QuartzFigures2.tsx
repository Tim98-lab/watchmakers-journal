/**
 * Personnages en pied de « La révolution du quartz » rencontrés à Suwa, à Bâle et à Bienne :
 * la monteuse Keiko Mori, le régleur Pierre-Alain Jaquet et le rédacteur en chef (tous
 * inventés). Coordonnées locales : axe du corps en x = 0, pieds au sol en y = 0 ; chaque décor
 * les place par `translate`.
 * Même facture que les figures des autres enquêtes (trait sombre, légère caricature), mais en
 * aplats francs, sans dégradé, à la manière d'une illustration imprimée de la fin des années
 * 1960 : une ombre plate par volume. Aucun logo ni insigne réel.
 */

/** Trait des personnages : gris ardoise profond, jamais noir. */
const LINE = '#2f3230'
const SKIN = '#ebcdaa'
const SKIN_SHADE = '#d9b38e'

interface Pos {
  x: number
  y: number
}

/** Œil : blanc, pupille, reflet ; paupière supérieure tombante si `lid`. */
function Eye({ cx, cy, r, lid, look = 0, skin = SKIN }: { cx: number; cy: number; r: number; lid?: boolean; look?: number; skin?: string }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.8} fill="#fbfaf4" strokeWidth="1.4" />
      <circle cx={cx + look} cy={cy + 0.4} r={r * 0.5} fill={LINE} stroke="none" />
      <circle cx={cx + look - r * 0.18} cy={cy - r * 0.15} r={r * 0.16} fill="#ffffff" stroke="none" />
      {lid && <path d={`M${cx - r * 1.1} ${cy - r * 0.1} Q${cx} ${cy - r * 0.95} ${cx + r * 1.1} ${cy - r * 0.1}`} fill={skin} strokeWidth="1.6" />}
    </g>
  )
}

/** Ombre portée au sol. */
function Shadow({ rx }: { rx: number }) {
  return <ellipse cx="0" cy="0" rx={rx} ry="12" fill="#1e2020" opacity="0.28" stroke="none" />
}

/**
 * Keiko Mori, monteuse à Suwa, la trentaine : blouse de travail claire boutonnée, manchettes
 * de protection bleu-vert aux avant-bras, cheveux noirs entièrement couverts d'une charlotte
 * blanche, loupe d'horloger relevée sur le front et tenue par un fil-ressort. Elle tient des
 * brucelles dans la main droite, prête à reprendre le travail.
 */
export function MoriFigure({ x, y }: Pos) {
  const smock = '#ecebe2'
  const smockShade = '#cfd0c6'
  const sleeve = '#9fbcb4'
  return (
    <g transform={`translate(${x} ${y})`} stroke={LINE} strokeLinejoin="round" strokeLinecap="round">
      <Shadow rx={70} />
      {/* Chaussures plates et pantalon bleu ardoise */}
      <path d="M-30 -18 L-6 -18 L-4 0 L-40 0 Z M6 -18 L30 -18 L40 0 L4 0 Z" fill="#3a3c3e" strokeWidth="2.4" />
      <path d="M-30 -200 L30 -200 L28 -18 L6 -18 L1 -150 L-4 -18 L-28 -18 Z" fill="#4c5866" strokeWidth="2.4" />
      <path d="M-14 -150 L-16 -24" strokeWidth="1" strokeOpacity="0.4" />
      {/* Blouse de travail : longue, évasée, fermée par des boutons-pression */}
      <path d="M-40 -356 Q0 -368 40 -356 L54 -160 L-54 -160 Z" fill={smock} strokeWidth="2.8" />
      <path d="M14 -356 Q30 -358 40 -356 L54 -160 L24 -160 Q30 -260 14 -356 Z" fill={smockShade} stroke="none" />
      <path d="M2 -350 L2 -164" strokeWidth="1.4" strokeOpacity="0.6" />
      {[-334, -300, -266, -232, -198].map((v) => (
        <circle key={v} cx="2" cy={v} r="2.6" fill="#d8d8d0" strokeWidth="1" />
      ))}
      {/* Poches basses et poche de poitrine, un stylo à bille */}
      <path d="M-44 -236 h30 v32 h-30 Z M18 -236 h30 v32 h-30 Z" fill={smockShade} strokeWidth="1.6" />
      <path d="M-34 -330 h24 v24 h-24 Z" fill={smockShade} strokeWidth="1.4" />
      <path d="M-28 -338 v14" stroke="#3f7a7a" strokeWidth="3" />
      {/* Col officier */}
      <path d="M-18 -366 Q0 -358 18 -366 L20 -352 Q0 -346 -20 -352 Z" fill={smock} strokeWidth="2" />
      {/* Bras gauche de l'image, le long du corps, manchette de protection */}
      <path d="M-40 -354 Q-62 -300 -60 -250 L-42 -246 Q-44 -290 -30 -322 Z" fill={smock} strokeWidth="2.4" />
      <path d="M-61 -252 L-41 -248 L-40 -186 L-60 -188 Z" fill={sleeve} strokeWidth="2.2" />
      <path d="M-61 -246 h20 M-60 -194 h20" strokeWidth="1.2" strokeOpacity="0.6" />
      <ellipse cx="-50" cy="-176" rx="10" ry="12" fill={SKIN} strokeWidth="2.2" />
      {/* Bras droit de l'image, replié : brucelles levées à hauteur de poitrine */}
      <path d="M40 -354 Q64 -304 60 -262 L42 -258 Q44 -290 30 -320 Z" fill={smock} strokeWidth="2.4" />
      <path d="M60 -266 L42 -260 L22 -298 L36 -310 Z" fill={sleeve} strokeWidth="2.2" />
      <path d="M56 -270 L38 -262 M30 -300 L40 -308" strokeWidth="1.2" strokeOpacity="0.6" />
      {/* Brucelles amagnétiques, teinte bronze clair */}
      <path d="M26 -312 L14 -360 M30 -312 L20 -361" strokeWidth="5" />
      <path d="M26 -312 L14 -360 M30 -312 L20 -361" stroke="#c4a96e" strokeWidth="2.6" />
      <ellipse cx="28" cy="-308" rx="10" ry="9" fill={SKIN} strokeWidth="2.1" />
      {/* Cou et tête */}
      <path d="M-8 -388 h16 v24 h-16 Z" fill={SKIN} strokeWidth="2.2" />
      <ellipse cx="0" cy="-414" rx="24" ry="30" fill={SKIN} strokeWidth="2.6" />
      {/* Charlotte blanche : couvre toute la chevelure, élastique sur le front */}
      <path d="M-32 -424 Q-40 -470 0 -474 Q40 -470 32 -424 Q16 -434 0 -434 Q-16 -434 -32 -424 Z" fill="#f6f5ee" strokeWidth="2.2" />
      <path d="M-30 -428 Q0 -440 30 -428" fill="none" strokeWidth="1.2" strokeOpacity="0.5" />
      <path d="M-24 -424 q-4 12 0 20 M24 -424 q4 12 0 20" fill="none" stroke="#1e1c1c" strokeWidth="3" />
      {/* Loupe relevée sur le front, tenue par un fil-ressort */}
      <path d="M-28 -430 Q0 -446 28 -430" fill="none" stroke="#7a7d7a" strokeWidth="1.8" />
      <g transform="rotate(-18 8 -440)">
        <path d="M2 -452 L15 -452 L14 -436 L3 -436 Z" fill="#2a2c2c" strokeWidth="1.6" />
        <ellipse cx="8.5" cy="-452" rx="7.5" ry="2.8" fill="#5a6e70" strokeWidth="1.4" />
        <path d="M5 -452 q3 -1.5 6 0" fill="none" stroke="#cfe0e0" strokeWidth="1" />
      </g>
      {/* Visage : sourcils droits, regard franc, léger sourire */}
      <path d="M-15 -416 q6 -2 11 0 M4 -416 q6 -2 11 0" fill="none" stroke="#1e1c1c" strokeWidth="2.2" />
      <Eye cx={-9} cy={-408} r={4.2} lid />
      <Eye cx={10} cy={-408} r={4.2} lid />
      <path d="M1 -404 Q0 -396 -3 -393 Q1 -390 5 -393" fill={SKIN_SHADE} strokeWidth="1.6" />
      <path d="M-7 -384 Q1 -379 9 -384" fill="none" stroke="#9a5a4a" strokeWidth="2" />
      <ellipse cx="-14" cy="-392" rx="5" ry="3.4" fill="#e08a6a" opacity="0.22" stroke="none" />
      <ellipse cx="15" cy="-392" rx="5" ry="3.4" fill="#e08a6a" opacity="0.22" stroke="none" />
    </g>
  )
}

/**
 * Pierre-Alain Jaquet, régleur de chronomètres, la cinquantaine : complet gris anthracite à un
 * rang, chemise blanche, cravate étroite, lunettes de lecture en demi-lune, cheveux gris
 * dégarnis sur le front. Une loupe d'horloger dépasse de la poche de poitrine. Il joint les
 * mains devant lui, courtois, mais le front plissé d'inquiétude.
 */
export function JaquetFigure({ x, y }: Pos) {
  const suit = '#73777a'
  const suitShade = '#5d6164'
  return (
    <g transform={`translate(${x} ${y})`} stroke={LINE} strokeLinejoin="round" strokeLinecap="round">
      <Shadow rx={76} />
      {/* Chaussures de ville */}
      <path d="M-34 -20 L-6 -20 L-4 0 L-44 0 Z M6 -20 L34 -20 L44 0 L4 0 Z" fill="#2a2624" strokeWidth="2.4" />
      {/* Pantalon à pli */}
      <path d="M-40 -230 L40 -230 L34 -20 L6 -20 L1 -170 L-4 -20 L-34 -20 Z" fill={suit} strokeWidth="2.5" />
      <path d="M-20 -200 L-20 -24 M20 -200 L20 -24" strokeWidth="1" strokeOpacity="0.45" />
      {/* Veston */}
      <path d="M-50 -360 Q0 -374 50 -360 L56 -270 L52 -196 L-52 -196 L-56 -270 Z" fill={suit} strokeWidth="3" />
      <path d="M22 -364 Q40 -362 50 -360 L56 -270 L52 -196 L28 -196 Q34 -290 22 -364 Z" fill={suitShade} stroke="none" />
      {/* Chemise, cravate étroite et revers */}
      <path d="M-18 -368 L18 -368 L4 -276 L-4 -276 Z" fill="#f4f3ec" strokeWidth="1.8" />
      <path d="M-5 -360 L5 -360 L8 -292 L0 -280 L-8 -292 Z" fill="#2c4a4c" strokeWidth="1.6" />
      <path d="M-5 -360 L5 -360 L3 -350 L-3 -350 Z" fill="#244042" strokeWidth="1.2" />
      <path d="M-20 -370 L-4 -276 L-18 -300 L-30 -336 L-22 -340 Z" fill={suitShade} strokeWidth="2" />
      <path d="M20 -370 L4 -276 L18 -300 L30 -336 L22 -340 Z" fill={suitShade} strokeWidth="2" />
      <path d="M0 -276 L0 -198" strokeWidth="1.4" strokeOpacity="0.6" />
      <circle cx="2" cy="-252" r="3" fill="#3a3c3e" strokeWidth="1" />
      {/* Poche de poitrine (côté gauche du personnage) : la loupe qui dépasse */}
      <path d="M22 -320 L23 -334 L31 -334 L32 -320 Z" fill="#2a2c2c" strokeWidth="1.4" />
      <ellipse cx="27" cy="-334" rx="5.5" ry="2" fill="#4a5a5c" strokeWidth="1.2" />
      <path d="M16 -318 h30" strokeWidth="2" />
      {/* Poches basses à rabat */}
      <path d="M-46 -238 h30 l-1 8 h-28 Z M18 -238 h30 l-1 8 h-28 Z" fill={suitShade} strokeWidth="1.6" />
      {/* Bras : mains jointes devant la ceinture */}
      <path d="M-50 -358 Q-72 -300 -62 -248 Q-44 -226 -16 -236 L-14 -254 Q-36 -252 -42 -292 Z" fill={suit} strokeWidth="2.5" />
      <path d="M50 -358 Q72 -300 62 -248 Q44 -226 16 -236 L14 -254 Q36 -252 42 -292 Z" fill={suitShade} strokeWidth="2.5" />
      <path d="M-20 -254 L-14 -236 M20 -254 L14 -236" stroke="#f4f3ec" strokeWidth="4" />
      <ellipse cx="-6" cy="-238" rx="13" ry="10" fill={SKIN} strokeWidth="2.1" />
      <ellipse cx="7" cy="-242" rx="12" ry="9" fill={SKIN} strokeWidth="2.1" />
      <path d="M-2 -246 q8 2 14 -2" fill="none" strokeWidth="1.1" strokeOpacity="0.5" />
      {/* Cou et tête */}
      <path d="M-10 -398 h20 v28 h-20 Z" fill={SKIN} strokeWidth="2.2" />
      <path d="M-20 -376 Q0 -368 20 -376 L18 -364 Q0 -358 -18 -364 Z" fill="#f4f3ec" strokeWidth="1.8" />
      <ellipse cx="0" cy="-424" rx="27" ry="33" fill={SKIN} strokeWidth="2.6" />
      <ellipse cx="-27" cy="-420" rx="5" ry="8" fill={SKIN} strokeWidth="1.8" />
      <ellipse cx="27" cy="-420" rx="5" ry="8" fill={SKIN} strokeWidth="1.8" />
      {/* Cheveux gris, front dégarni, tempes fournies */}
      <path d="M-27 -424 Q-30 -452 -14 -458 Q-20 -446 -22 -428 Z M27 -424 Q30 -452 14 -458 Q20 -446 22 -428 Z" fill="#b4b4ae" strokeWidth="1.8" />
      <path d="M-14 -458 Q0 -462 14 -458" fill="none" stroke="#b4b4ae" strokeWidth="3" />
      {/* Rides du front et sourcils relevés vers l'intérieur : l'inquiétude */}
      <path d="M-10 -446 q10 -3 20 0 M-8 -440 q8 -2 16 0" fill="none" strokeWidth="1" strokeOpacity="0.45" />
      <path d="M-18 -428 Q-12 -432 -5 -434 M5 -434 Q12 -432 18 -428" fill="none" stroke="#8f8f8a" strokeWidth="2.8" />
      <Eye cx={-10} cy={-420} r={4.2} lid />
      <Eye cx={10} cy={-420} r={4.2} lid />
      {/* Lunettes de lecture en demi-lune, basses sur le nez */}
      <path d="M-20 -412 Q-11 -400 -3 -412 Z M3 -412 Q11 -400 20 -412 Z" fill="#dfe8e6" fillOpacity="0.5" stroke="#5e5a50" strokeWidth="1.8" />
      <path d="M-3 -412 h6 M-20 -412 L-27 -418 M20 -412 L27 -418" fill="none" stroke="#5e5a50" strokeWidth="1.6" />
      <path d="M1 -418 Q0 -406 -3 -401 Q1 -398 6 -401" fill={SKIN_SHADE} strokeWidth="1.6" />
      {/* Bouche pincée */}
      <path d="M-7 -388 Q0 -391 7 -388" fill="none" stroke="#8a5a4a" strokeWidth="2" />
      <path d="M-16 -402 q2 8 6 12 M16 -402 q-2 8 -6 12" fill="none" strokeWidth="1" strokeOpacity="0.35" />
    </g>
  )
}

/**
 * Le rédacteur en chef, la soixantaine : gilet de laine moutarde boutonné sur une chemise et
 * une cravate brun-orangé, pantalon de flanelle brune, lunettes remontées sur le crâne
 * dégarni, couronne de cheveux blancs. Pressé, il tient une liasse d'épreuves et un crayon
 * rouge, le menton en avant.
 */
export function RedacteurFigure({ x, y }: Pos) {
  const knit = '#c29a48'
  const knitShade = '#a7823a'
  return (
    <g transform={`translate(${x} ${y})`} stroke={LINE} strokeLinejoin="round" strokeLinecap="round">
      <Shadow rx={82} />
      <path d="M-36 -20 L-6 -20 L-4 0 L-46 0 Z M6 -20 L36 -20 L46 0 L4 0 Z" fill="#3a2a22" strokeWidth="2.4" />
      {/* Pantalon de flanelle brune */}
      <path d="M-46 -226 L46 -226 L36 -20 L6 -20 L1 -166 L-4 -20 L-36 -20 Z" fill="#5e4a3a" strokeWidth="2.5" />
      <path d="M-22 -196 L-22 -24 M22 -196 L22 -24" strokeWidth="1" strokeOpacity="0.4" />
      {/* Chemise : épaules, col, et le ventre que le gilet laisse deviner */}
      <path d="M-54 -352 Q0 -366 54 -352 L60 -268 Q62 -222 50 -210 L-50 -210 Q-62 -222 -60 -268 Z" fill="#f2efe4" strokeWidth="3" />
      {/* Gilet de laine (cardigan) ouvert sur la cravate */}
      <path d="M-54 -352 Q-30 -362 -14 -364 L-6 -270 L-8 -206 L-50 -208 Q-62 -222 -60 -268 Z" fill={knit} strokeWidth="2.8" />
      <path d="M54 -352 Q30 -362 14 -364 L6 -270 L8 -206 L50 -208 Q62 -222 60 -268 Z" fill={knitShade} strokeWidth="2.8" />
      <path d="M-50 -216 L-8 -214 M50 -216 L8 -214" strokeWidth="1.2" strokeOpacity="0.55" />
      {[-326, -296, -266, -236].map((v) => (
        <circle key={v} cx="-11" cy={v} r="3" fill="#6e4a2a" strokeWidth="1" />
      ))}
      {/* Cravate brun-orangé */}
      <path d="M-6 -366 L6 -366 L10 -290 L0 -278 L-10 -290 Z" fill="#a5532a" strokeWidth="1.6" />
      <path d="M-6 -366 L6 -366 L4 -354 L-4 -354 Z" fill="#8a4422" strokeWidth="1.2" />
      {/* Bras gauche de l'image : la liasse d'épreuves */}
      <path d="M-54 -350 Q-80 -300 -72 -252 Q-56 -234 -30 -244 L-30 -262 Q-50 -262 -52 -296 Z" fill={knit} strokeWidth="2.5" />
      <path d="M-70 -256 L-50 -238" stroke="#8f7134" strokeWidth="5" />
      <path d="M-46 -296 L-2 -306 L4 -238 L-42 -228 Z" fill="#f6f2e2" strokeWidth="2" />
      <path d="M-42 -292 L-6 -300 L0 -242 L-38 -234 Z" fill="none" strokeWidth="1" strokeOpacity="0.4" transform="translate(-4 4)" />
      {[-284, -274, -264, -254].map((v) => (
        <path key={v} d={`M-36 ${v + 4} L-10 ${v - 2}`} strokeWidth="1" strokeOpacity="0.5" />
      ))}
      <ellipse cx="-30" cy="-252" rx="11" ry="10" fill={SKIN} strokeWidth="2.1" />
      {/* Bras droit de l'image : crayon rouge brandi */}
      <path d="M54 -350 Q80 -302 74 -258 L56 -254 Q58 -292 44 -318 Z" fill={knitShade} strokeWidth="2.5" />
      <path d="M74 -262 L56 -256 L46 -290 L62 -300 Z" fill={knitShade} strokeWidth="2" />
      <path d="M48 -306 L70 -348" stroke="#b0402a" strokeWidth="4" />
      <path d="M70 -348 L73 -354" strokeWidth="2" />
      <ellipse cx="52" cy="-296" rx="11" ry="10" fill={SKIN} strokeWidth="2.1" />
      {/* Cou et tête, menton en avant */}
      <path d="M-11 -396 h22 v26 h-22 Z" fill={SKIN} strokeWidth="2.2" />
      <path d="M-16 -374 Q0 -366 16 -374 L14 -362 Q0 -356 -14 -362 Z" fill="#f2efe4" strokeWidth="1.8" />
      <ellipse cx="0" cy="-422" rx="28" ry="33" fill={SKIN} strokeWidth="2.6" />
      <ellipse cx="-28" cy="-418" rx="5" ry="8" fill={SKIN} strokeWidth="1.8" />
      <ellipse cx="28" cy="-418" rx="5" ry="8" fill={SKIN} strokeWidth="1.8" />
      {/* Couronne de cheveux blancs, crâne chauve */}
      <path d="M-28 -420 Q-34 -444 -22 -450 Q-24 -436 -22 -424 Z M28 -420 Q34 -444 22 -450 Q24 -436 22 -424 Z" fill="#e8e6de" strokeWidth="1.8" />
      {/* Lunettes remontées sur le crâne */}
      <path d="M-24 -452 h18 v-10 h-18 Z M6 -452 h18 v-10 h-18 Z" fill="#dfe8e6" fillOpacity="0.5" stroke="#3a3430" strokeWidth="2.4" />
      <path d="M-6 -458 h12 M-24 -456 L-28 -444 M24 -456 L28 -444" fill="none" stroke="#3a3430" strokeWidth="2" />
      {/* Sourcils broussailleux froncés, regard pressé */}
      <path d="M-20 -428 L-6 -424 M6 -424 L20 -428" stroke="#d8d6ce" strokeWidth="4" />
      <Eye cx={-11} cy={-416} r={4.2} lid look={1.4} />
      <Eye cx={11} cy={-416} r={4.2} lid look={1.4} />
      <path d="M1 -416 Q0 -402 -4 -397 Q1 -393 7 -397" fill={SKIN_SHADE} strokeWidth="1.8" />
      <path d="M-8 -384 Q1 -380 10 -386" fill="none" stroke="#8a5a4a" strokeWidth="2.2" />
      <path d="M-20 -398 Q-18 -380 -6 -374 M20 -398 Q18 -380 6 -374" fill="none" strokeWidth="1" strokeOpacity="0.35" />
      <ellipse cx="-17" cy="-398" rx="6" ry="4" fill="#d87a5a" opacity="0.3" stroke="none" />
      <ellipse cx="18" cy="-398" rx="6" ry="4" fill="#d87a5a" opacity="0.3" stroke="none" />
    </g>
  )
}
