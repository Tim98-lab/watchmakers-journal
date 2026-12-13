/**
 * Personnages en pied du « Temps des tranchées » rencontrés près d'Albert : le sergent-major
 * Pike, l'infirmière Laing et le caporal Davies (tous inventés). Coordonnées locales : axe du
 * corps en x = 0, pieds au sol en y = 0 ; chaque décor les place par `translate`.
 * Même facture que les figures des autres enquêtes (trait brun, aplats, légère caricature),
 * mais dans une gamme éteinte de kaki, de gris et de blanc cassé. Aucun insigne régimentaire
 * réel n'est représenté.
 */

/** Trait des personnages : brun-gris profond, jamais noir. */
const LINE = '#35302a'
const SKIN = '#e9cbaa'
const KHAKI = '#857a55'
const KHAKI_DARK = '#6a6044'
const PUTTEE = '#6f6548'
const BOOT = '#3a2e26'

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
  return <ellipse cx="0" cy="0" rx={rx} ry="12" fill="#1e1c1a" opacity="0.3" stroke="none" />
}

/**
 * Jambes de soldat britannique : bandes molletières enroulées en spirale de la cheville au
 * genou, brodequins de cuir. `half` : demi-écart des jambes, `w` : largeur d'une jambe.
 */
function Puttees({ half, w, top }: { half: number; w: number; top: number }) {
  const legs = [-half, half]
  const wraps = Array.from({ length: 6 }, (_, i) => top + 12 + i * ((-30 - top) / 6))
  return (
    <g>
      {legs.map((cx) => (
        <g key={cx}>
          <path d={`M${cx - w / 2} ${top} L${cx + w / 2} ${top} L${cx + w / 2 - 2} -18 L${cx - w / 2 + 2} -18 Z`} fill={PUTTEE} strokeWidth="2.4" />
          {wraps.map((v) => (
            <path key={v} d={`M${cx - w / 2 + 1} ${v + 6} L${cx + w / 2 - 1} ${v - 3}`} strokeWidth="1.1" strokeOpacity="0.55" />
          ))}
        </g>
      ))}
      <path d={`M${-half - w / 2 - 8} -20 L${-half + w / 2 + 2} -20 L${-half + w / 2 + 4} 0 L${-half - w / 2 - 14} 0 Z`} fill={BOOT} strokeWidth="2.4" />
      <path d={`M${half - w / 2 - 2} -20 L${half + w / 2 + 8} -20 L${half + w / 2 + 14} 0 L${half - w / 2 - 4} 0 Z`} fill={BOOT} strokeWidth="2.4" />
    </g>
  )
}

/**
 * Albert Pike, sergent-major de B Company, la cinquantaine : trapu et ventru, visage rougeaud,
 * grosse moustache grise hérissée, casquette de service à visière de cuir, vareuse kaki à
 * quatre poches, ceinturon, bandes molletières. Couronne de sergent-major (adjudant de
 * 2e classe) à l'avant-bras. Il tient sa montre de poche au bout de sa chaîne.
 */
export function PikeFigure({ x, y }: Pos) {
  const ruddy = '#e4b796'
  return (
    <g transform={`translate(${x} ${y})`} stroke={LINE} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="tr-fig-pike-tunic" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6c6245" />
          <stop offset="0.55" stopColor="#918561" />
          <stop offset="1" stopColor="#675d41" />
        </linearGradient>
        <linearGradient id="tr-fig-pike-watch" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2f2ee" />
          <stop offset="1" stopColor="#9da2a3" />
        </linearGradient>
      </defs>
      <Shadow rx={92} />
      <Puttees half={22} w={30} top={-124} />
      {/* Pantalon de drap kaki */}
      <path d="M-50 -244 L50 -244 L40 -118 L8 -118 L1 -186 L-6 -118 L-40 -118 Z" fill={KHAKI_DARK} strokeWidth="2.5" />
      {/* Vareuse : carrure large, ventre rond */}
      <path d="M-58 -352 Q0 -368 58 -352 Q76 -290 72 -212 L68 -196 L-68 -196 L-72 -212 Q-76 -290 -58 -352 Z" fill="url(#tr-fig-pike-tunic)" strokeWidth="3" />
      <path d="M0 -360 L0 -200" strokeWidth="1.6" strokeOpacity="0.6" />
      {[-338, -306, -276, -226].map((v) => (
        <circle key={v} cx="0" cy={v} r="3.2" fill="#a88c4a" strokeWidth="1" />
      ))}
      {/* Poches de poitrine à soufflet, poches basses */}
      {[-46, 12].map((px) => (
        <g key={px} strokeWidth="1.8">
          <rect x={px} y="-326" width="34" height="38" rx="2" fill="#8a7e58" />
          <path d={`M${px - 2} -326 h38 l-4 12 h-30 Z`} fill="#7c7150" />
          <circle cx={px + 17} cy="-318" r="2.4" fill="#a88c4a" strokeWidth="0.8" />
          <path d={`M${px + 17} -310 v22`} strokeOpacity="0.5" strokeWidth="1.1" />
        </g>
      ))}
      {[-58, 18].map((px) => (
        <g key={px} strokeWidth="1.8">
          <rect x={px} y="-236" width="40" height="36" rx="2" fill="#8a7e58" />
          <path d={`M${px - 2} -236 h44 l-3 10 h-38 Z`} fill="#7c7150" />
        </g>
      ))}
      {/* Ceinturon de cuir */}
      <rect x="-70" y="-258" width="140" height="13" rx="2" fill="#6a4a2e" strokeWidth="2" />
      <rect x="-9" y="-260" width="18" height="17" rx="2" fill="#b89a58" strokeWidth="1.6" />
      {/* Col rabattu et pattes d'épaule */}
      <path d="M-30 -370 Q0 -360 30 -370 L34 -350 L10 -340 L0 -352 L-10 -340 L-34 -350 Z" fill="#7a7050" strokeWidth="2.2" />
      <path d="M-56 -354 L-30 -364 M56 -354 L30 -364" stroke="#5e563c" strokeWidth="6" />
      {/* Bras gauche de l'image, le long du corps, poing fermé */}
      <path d="M-58 -350 Q-86 -290 -82 -200 L-60 -196 Q-62 -272 -46 -318 Z" fill="#7e734f" strokeWidth="2.5" />
      <path d="M-84 -214 L-60 -210 L-60 -198 L-84 -202 Z" fill="#6a6044" strokeWidth="1.8" />
      <ellipse cx="-72" cy="-184" rx="13" ry="14" fill={ruddy} strokeWidth="2.2" />
      <path d="M-80 -186 q8 4 16 0" fill="none" strokeWidth="1.2" strokeOpacity="0.5" />
      {/* Bras droit levé : la montre de poche présentée devant la poitrine */}
      <path d="M58 -350 Q88 -300 80 -262 Q66 -244 40 -262 L46 -280 Q58 -276 60 -300 Z" fill="#7e734f" strokeWidth="2.5" />
      {/* Couronne de l'avant-bras, sans insigne d'unité */}
      <path d="M62 -278 l3 -9 l4 6 l4 -8 l4 8 l4 -6 l3 9 Z" fill="#c2a660" strokeWidth="1.1" />
      <ellipse cx="38" cy="-270" rx="12" ry="12" fill={ruddy} strokeWidth="2.2" />
      {/* Chaîne : de la boutonnière à la montre */}
      <path d="M2 -306 Q14 -286 26 -286 Q30 -294 32 -300" fill="none" stroke="#b7b9b4" strokeWidth="2" strokeDasharray="3 2" />
      <circle cx="30" cy="-312" r="5" fill="none" stroke="#9da2a3" strokeWidth="2.4" />
      <circle cx="30" cy="-332" r="19" fill="url(#tr-fig-pike-watch)" strokeWidth="2.2" />
      <circle cx="30" cy="-332" r="14.5" fill="#f6f2e4" strokeWidth="1.2" />
      {Array.from({ length: 12 }, (_, i) => i * 30).map((a) => (
        <line key={a} x1="30" y1="-345" x2="30" y2="-342" transform={`rotate(${a} 30 -332)`} strokeWidth="1" />
      ))}
      <path d="M30 -332 L30 -343 M30 -332 L37 -330" strokeWidth="1.6" />
      <path d="M26 -280 q6 -6 16 -8" fill="none" strokeWidth="1.2" strokeOpacity="0.5" />
      {/* Cou épais et tête */}
      <path d="M-15 -386 h30 v22 h-30 Z" fill={ruddy} strokeWidth="2.2" />
      <g transform="translate(0 2)">
        <ellipse cx="0" cy="-416" rx="34" ry="36" fill={ruddy} strokeWidth="2.8" />
        <ellipse cx="-33" cy="-414" rx="6" ry="9" fill={ruddy} strokeWidth="1.8" />
        <ellipse cx="33" cy="-414" rx="6" ry="9" fill={ruddy} strokeWidth="1.8" />
        {/* Tempes grises sous la casquette */}
        <path d="M-32 -432 q-2 10 2 18 M32 -432 q2 10 -2 18" fill="none" stroke="#a7a6a0" strokeWidth="4" />
        {/* Casquette de service, visière de cuir brun, plaque de bronze anonyme */}
        <path d="M-40 -446 Q-44 -476 0 -478 Q44 -476 40 -446 Z" fill="#7d7350" strokeWidth="2.5" />
        <rect x="-36" y="-452" width="72" height="12" rx="3" fill="#6a6044" strokeWidth="2" />
        <path d="M-34 -442 Q0 -428 36 -442 Q20 -432 0 -430 Q-20 -432 -34 -442 Z" fill="#4a3424" strokeWidth="2" />
        <ellipse cx="0" cy="-458" rx="6" ry="7" fill="#8a7444" strokeWidth="1.2" />
        {/* Sourcils broussailleux, regard sévère */}
        <path d="M-22 -426 l14 2 M8 -424 l14 -2" stroke="#8f8e88" strokeWidth="4.4" />
        <Eye cx={-12} cy={-416} r={4.4} lid skin={ruddy} />
        <Eye cx={13} cy={-416} r={4.4} lid skin={ruddy} />
        <path d="M1 -416 Q0 -400 -5 -394 Q1 -389 8 -393" fill="#d9a080" strokeWidth="2" />
        <ellipse cx="-20" cy="-398" rx="7" ry="5" fill="#c86a50" opacity="0.35" stroke="none" />
        <ellipse cx="21" cy="-398" rx="7" ry="5" fill="#c86a50" opacity="0.35" stroke="none" />
        {/* Grosse moustache grise hérissée */}
        <path d="M-30 -384 Q-18 -398 0 -390 Q18 -398 30 -384 Q18 -380 0 -384 Q-18 -380 -30 -384 Z" fill="#b2b0a8" strokeWidth="2" />
        <path d="M-24 -386 l-4 4 M-16 -388 l-3 5 M-8 -388 l-1 5 M8 -388 l1 5 M16 -388 l3 5 M24 -386 l4 4" strokeWidth="1.1" strokeOpacity="0.7" />
        <path d="M-7 -374 Q1 -377 8 -374" fill="none" stroke="#7a4a3a" strokeWidth="2.2" />
        <path d="M-26 -392 Q-24 -372 -10 -364 Q0 -360 10 -364 Q24 -372 26 -392" fill="none" strokeWidth="1.1" strokeOpacity="0.35" />
      </g>
    </g>
  )
}

/**
 * Margaret Laing, infirmière, la trentaine : calme et droite, robe grise jusqu'aux chevilles,
 * col et manchettes blancs, tablier blanc à bavette marquée d'une croix rouge, voile blanc
 * tombant sur les épaules. Les mains jointes devant la taille laissent voir la petite montre
 * qu'elle porte au poignet.
 */
export function LaingFigure({ x, y }: Pos) {
  return (
    <g transform={`translate(${x} ${y})`} stroke={LINE} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="tr-fig-laing-dress" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6f7478" />
          <stop offset="0.55" stopColor="#959a9c" />
          <stop offset="1" stopColor="#6a6f73" />
        </linearGradient>
        <linearGradient id="tr-fig-laing-veil" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#d9d6cc" />
          <stop offset="0.5" stopColor="#f6f4ec" />
          <stop offset="1" stopColor="#d4d1c6" />
        </linearGradient>
      </defs>
      <Shadow rx={78} />
      {/* Bottines noires */}
      <path d="M-30 -20 L-6 -20 L-4 0 L-38 0 Z M6 -20 L30 -20 L38 0 L4 0 Z" fill="#2c2824" strokeWidth="2.4" />
      {/* Voile : le pan qui tombe dans le dos */}
      <path d="M-34 -440 Q-56 -380 -54 -318 L54 -318 Q56 -380 34 -440 Z" fill="url(#tr-fig-laing-veil)" strokeWidth="2.2" />
      {/* Jupe longue */}
      <path d="M-40 -256 L40 -256 L60 -20 L-60 -20 Z" fill="url(#tr-fig-laing-dress)" strokeWidth="2.8" />
      <path d="M-20 -250 L-30 -24 M20 -250 L30 -24" strokeWidth="1.2" strokeOpacity="0.4" />
      {/* Corsage gris */}
      <path d="M-42 -350 Q0 -364 42 -350 L42 -252 L-42 -252 Z" fill="url(#tr-fig-laing-dress)" strokeWidth="2.8" />
      {/* Tablier blanc : jupe, ceinture, bavette à croix rouge, bretelles */}
      <path d="M-36 -256 L36 -256 L46 -46 L-46 -46 Z" fill="#f1efe6" strokeWidth="2.4" />
      <path d="M-10 -250 L-14 -52 M12 -250 L16 -52" strokeWidth="1" strokeOpacity="0.3" />
      <path d="M-26 -346 L26 -346 L28 -258 L-28 -258 Z" fill="#f4f2ea" strokeWidth="2.2" />
      <path d="M-26 -346 L-38 -352 M26 -346 L38 -352" stroke="#e8e6dc" strokeWidth="6" />
      <rect x="-44" y="-264" width="88" height="12" rx="2" fill="#ebe9df" strokeWidth="2" />
      <path d="M-5 -326 h10 v9 h9 v10 h-9 v9 h-10 v-9 h-9 v-10 h9 Z" fill="#a8382c" strokeWidth="1.2" />
      {/* Col blanc */}
      <path d="M-20 -364 Q0 -356 20 -364 L22 -350 Q0 -342 -22 -350 Z" fill="#fbfaf4" strokeWidth="2" />
      {/* Bras gauche de l'image, replié : la main sous l'autre */}
      <path d="M-42 -348 Q-66 -300 -56 -262 Q-36 -244 -10 -254 L-12 -270 Q-34 -268 -38 -296 Z" fill="#83888b" strokeWidth="2.4" />
      <path d="M-22 -270 L-12 -270 L-10 -254 L-20 -252 Z" fill="#fbfaf4" strokeWidth="1.6" />
      <ellipse cx="-2" cy="-258" rx="11" ry="8" fill={SKIN} strokeWidth="2" />
      {/* Bras droit de l'image, replié par-dessus : manchette blanche, montre au poignet */}
      <path d="M42 -348 Q66 -302 58 -266 Q42 -250 18 -262 L22 -278 Q40 -274 40 -300 Z" fill="#83888b" strokeWidth="2.4" />
      <path d="M26 -280 L34 -278 L32 -260 L24 -262 Z" fill="#fbfaf4" strokeWidth="1.6" />
      <rect x="12" y="-278" width="10" height="20" rx="2" fill="#4a3a2c" strokeWidth="1.4" />
      <circle cx="17" cy="-268" r="6.5" fill="#d8d8d2" strokeWidth="1.4" />
      <circle cx="17" cy="-268" r="4.6" fill="#fbf8ee" strokeWidth="0.8" />
      <path d="M17 -268 v-3.5 M17 -268 h3" strokeWidth="1" />
      <ellipse cx="4" cy="-266" rx="11" ry="8" fill={SKIN} strokeWidth="2" />
      {/* Cou et tête */}
      <path d="M-9 -388 h18 v26 h-18 Z" fill={SKIN} strokeWidth="2.2" />
      <ellipse cx="0" cy="-414" rx="25" ry="31" fill={SKIN} strokeWidth="2.6" />
      {/* Cheveux bruns, en bandeaux sous le voile */}
      <path d="M-25 -418 Q-24 -444 0 -446 Q24 -444 25 -418 Q16 -432 0 -432 Q-16 -432 -25 -418 Z" fill="#5a4030" strokeWidth="1.8" />
      {/* Coiffe blanche nouée sur le front */}
      <path d="M-34 -440 Q-30 -470 0 -472 Q30 -470 34 -440 Q18 -446 0 -446 Q-18 -446 -34 -440 Z" fill="#f8f6ee" strokeWidth="2.2" />
      <path d="M-30 -442 L-40 -396 L-30 -404 Z M30 -442 L40 -396 L30 -404 Z" fill="#eceae0" strokeWidth="1.8" />
      <path d="M-14 -420 q6 -3 11 -1 M4 -421 q6 -2 11 1" fill="none" stroke="#5a4030" strokeWidth="2.2" />
      <Eye cx={-9} cy={-412} r={4.6} lid />
      <Eye cx={10} cy={-412} r={4.6} lid />
      <path d="M1 -410 Q0 -400 -3 -396 Q1 -393 6 -396" fill="#e0b494" strokeWidth="1.8" />
      <path d="M-7 -386 Q1 -381 9 -386" fill="none" stroke="#9a5a4a" strokeWidth="2" />
      <ellipse cx="-14" cy="-394" rx="5" ry="3.5" fill="#e08a6a" opacity="0.25" stroke="none" />
      <ellipse cx="15" cy="-394" rx="5" ry="3.5" fill="#e08a6a" opacity="0.25" stroke="none" />
    </g>
  )
}

/**
 * Owen Davies, caporal transmetteur, 25 ans : mince et soigné, tête nue dans l'abri, cheveux
 * bruns coiffés avec une raie, crayon glissé derrière l'oreille. Vareuse kaki, deux galons de
 * caporal ; un bloc de messages à la main.
 */
export function DaviesFigure({ x, y }: Pos) {
  return (
    <g transform={`translate(${x} ${y})`} stroke={LINE} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="tr-fig-davies-tunic" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6a6044" />
          <stop offset="0.55" stopColor="#8f835e" />
          <stop offset="1" stopColor="#655b40" />
        </linearGradient>
      </defs>
      <Shadow rx={70} />
      <Puttees half={17} w={24} top={-128} />
      <path d="M-38 -246 L38 -246 L30 -122 L6 -122 L0 -190 L-6 -122 L-30 -122 Z" fill={KHAKI_DARK} strokeWidth="2.5" />
      {/* Vareuse étroite */}
      <path d="M-44 -360 Q0 -374 44 -360 L48 -270 L46 -204 L-46 -204 L-48 -270 Z" fill="url(#tr-fig-davies-tunic)" strokeWidth="3" />
      <path d="M0 -366 L0 -206" strokeWidth="1.5" strokeOpacity="0.6" />
      {[-344, -314, -286, -228].map((v) => (
        <circle key={v} cx="0" cy={v} r="2.8" fill="#a88c4a" strokeWidth="1" />
      ))}
      {[-36, 8].map((px) => (
        <g key={px} strokeWidth="1.6">
          <rect x={px} y="-334" width="28" height="32" rx="2" fill="#887c56" />
          <path d={`M${px - 2} -334 h32 l-3 10 h-26 Z`} fill="#7a6f4e" />
        </g>
      ))}
      <rect x="-48" y="-262" width="96" height="11" rx="2" fill="#7a6a4a" strokeWidth="1.8" />
      <rect x="-7" y="-264" width="14" height="15" rx="2" fill="#a8925a" strokeWidth="1.4" />
      <path d="M-24 -378 Q0 -368 24 -378 L28 -358 L8 -348 L0 -360 L-8 -348 L-28 -358 Z" fill="#7a7050" strokeWidth="2.2" />
      {/* Bras gauche de l'image, main le long du corps (pas de brassard : son usage par les
          transmetteurs de bataillon en 1916 n'est pas établi) */}
      <path d="M-44 -358 Q-66 -300 -62 -206 L-44 -204 Q-46 -280 -32 -324 Z" fill="#7e734f" strokeWidth="2.4" />
      <ellipse cx="-54" cy="-192" rx="10" ry="13" fill={SKIN} strokeWidth="2.2" />
      {/* Bras droit de l'image, replié : deux galons de caporal, bloc de messages */}
      <path d="M44 -358 Q70 -306 64 -264 Q50 -246 24 -258 L28 -276 Q46 -272 46 -300 Z" fill="#7e734f" strokeWidth="2.4" />
      <path d="M50 -320 l8 8 l8 -8 M50 -310 l8 8 l8 -8" fill="none" stroke="#e8e2cc" strokeWidth="3" />
      <path d="M2 -284 L40 -290 L44 -238 L6 -232 Z" fill="#ece4cc" strokeWidth="2" />
      <path d="M2 -284 L40 -290 L41 -282 L3 -276 Z" fill="#c9b98a" strokeWidth="1.4" />
      {[-268, -258, -248].map((v) => (
        <path key={v} d={`M10 ${v} L36 ${v - 4}`} strokeWidth="1" strokeOpacity="0.5" />
      ))}
      <ellipse cx="42" cy="-258" rx="9" ry="11" fill={SKIN} strokeWidth="2.2" />
      {/* Cou et tête */}
      <path d="M-9 -398 h18 v24 h-18 Z" fill={SKIN} strokeWidth="2.2" />
      <ellipse cx="0" cy="-424" rx="25" ry="33" fill={SKIN} strokeWidth="2.6" />
      <ellipse cx="-25" cy="-420" rx="5" ry="8" fill={SKIN} strokeWidth="1.8" />
      <ellipse cx="25" cy="-420" rx="5" ry="8" fill={SKIN} strokeWidth="1.8" />
      {/* Crayon derrière l'oreille */}
      <path d="M18 -446 L40 -412" stroke="#c9a456" strokeWidth="5" />
      <path d="M40 -412 L43 -406" stroke={LINE} strokeWidth="2" />
      {/* Cheveux bruns courts, raie sur le côté */}
      <path d="M-26 -424 Q-30 -460 0 -462 Q28 -460 26 -424 Q22 -444 8 -446 Q-12 -450 -26 -424 Z" fill="#4a3424" strokeWidth="2" />
      <path d="M-8 -460 Q-4 -452 -10 -444" fill="none" stroke="#6a5038" strokeWidth="1.4" />
      <path d="M-15 -430 q6 -3 11 -1 M4 -431 q6 -2 11 1" fill="none" stroke="#4a3424" strokeWidth="2.2" />
      <Eye cx={-9} cy={-422} r={4.6} look={1} />
      <Eye cx={10} cy={-422} r={4.6} look={1} />
      <path d="M1 -420 Q0 -408 -3 -403 Q1 -400 6 -403" fill="#e0b494" strokeWidth="1.8" />
      <path d="M-6 -392 h12" stroke="#8a5a4a" strokeWidth="2" />
      <path d="M-14 -404 q2 6 6 9 M14 -404 q-2 6 -6 9" fill="none" strokeWidth="1" strokeOpacity="0.35" />
    </g>
  )
}

/** Teinte kaki commune, reprise par les petites silhouettes des décors. */
export const TR_KHAKI = KHAKI
