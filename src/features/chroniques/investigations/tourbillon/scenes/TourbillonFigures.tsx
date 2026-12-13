/**
 * Personnages en pied de « L'invention du tourbillon », dessinés en coordonnées locales :
 * axe du corps en x = 0, pieds au sol en y = 0. Chaque décor les place par `translate`.
 * Silhouettes légèrement caricaturales, dans la mode du Consulat ; leur apparence suit
 * celle des portraits de dialogue (mêmes coiffures, mêmes habits, mêmes couleurs).
 */

/** Trait des personnages : brun profond, jamais noir. */
const LINE = '#3b2a24'
const SKIN = '#efcfae'

interface Pos {
  x: number
  y: number
}

/** Œil : blanc, pupille, reflet ; paupière supérieure tombante si `lid`. */
function Eye({ cx, cy, r, lid, look = 0 }: { cx: number; cy: number; r: number; lid?: boolean; look?: number }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.8} fill="#ffffff" strokeWidth="1.4" />
      <circle cx={cx + look} cy={cy + 0.4} r={r * 0.5} fill={LINE} stroke="none" />
      <circle cx={cx + look - r * 0.18} cy={cy - r * 0.15} r={r * 0.16} fill="#ffffff" stroke="none" />
      {lid && <path d={`M${cx - r * 1.1} ${cy - r * 0.1} Q${cx} ${cy - r * 0.95} ${cx + r * 1.1} ${cy - r * 0.1}`} fill={SKIN} strokeWidth="1.6" />}
    </g>
  )
}

/** Ombre portée au sol. */
function Shadow({ rx }: { rx: number }) {
  return <ellipse cx="0" cy="0" rx={rx} ry="12" fill="#1a2230" opacity="0.32" stroke="none" />
}

/** Souliers à boucle et bas clairs (mode d'Ancien Régime encore portée en 1801). */
function Stockings({ hose, top }: { hose: string; top: number }) {
  return (
    <g>
      <path d={`M-30 ${top} L-10 ${top} L-12 -14 L-27 -14 Z M10 ${top} L30 ${top} L27 -14 L12 -14 Z`} fill={hose} strokeWidth="2.5" />
      <path d="M-38 -16 L-8 -16 L-6 0 L-44 0 Z M8 -16 L38 -16 L44 0 L6 0 Z" fill="#2c2622" strokeWidth="2.5" />
      <rect x="-30" y="-14" width="12" height="7" rx="1.5" fill="#d8c27a" strokeWidth="1.2" />
      <rect x="18" y="-14" width="12" height="7" rx="1.5" fill="#d8c27a" strokeWidth="1.2" />
    </g>
  )
}

/**
 * Abraham-Louis Breguet, 54 ans : visage long et mince, front haut dégarni, cheveux gris
 * ramenés en arrière, habit brun foncé, gilet clair, cravate blanche montante ; un peu voûté,
 * une loupe à la main. D'après le portrait du domaine public (public/images/chroniques).
 */
export function BreguetFigure({ x, y }: Pos) {
  return (
    <g transform={`translate(${x} ${y})`} stroke={LINE} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="fig-bre-coat" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#35241b" />
          <stop offset="0.55" stopColor="#5a3f2f" />
          <stop offset="1" stopColor="#33221a" />
        </linearGradient>
      </defs>
      <Shadow rx={88} />
      <Stockings hose="#d6d6d0" top={-134} />
      {/* Culotte */}
      <path d="M-40 -230 L40 -230 L36 -126 L8 -126 L0 -176 L-8 -126 L-36 -126 Z" fill="#4a3a30" strokeWidth="2.5" />
      {/* Habit à basques */}
      <path d="M-52 -350 Q0 -366 56 -348 L66 -250 L64 -118 L40 -124 L30 -226 L-30 -226 L-40 -124 L-62 -118 L-62 -250 Z" fill="url(#fig-bre-coat)" strokeWidth="3" />
      {/* Gilet clair */}
      <path d="M-27 -340 L29 -340 L32 -218 L2 -206 L-30 -218 Z" fill="#e4d9bd" strokeWidth="2.5" />
      {[-316, -292, -268, -244].map((v) => (
        <circle key={v} cx="2" cy={v} r="2.6" fill="#b49a5a" strokeWidth="1" />
      ))}
      <path d="M-24 -256 h16 M10 -256 h16" strokeWidth="1.5" strokeOpacity="0.6" />
      {/* Revers et col montant */}
      <path d="M-30 -346 L-12 -330 L-22 -286 L-34 -232 Z M32 -346 L14 -330 L24 -286 L34 -232 Z" fill="#664836" strokeWidth="2.2" />
      <path d="M-42 -348 Q0 -338 42 -348 L38 -384 Q0 -372 -36 -384 Z" fill="#3a271d" strokeWidth="2.5" />
      {/* Cravate blanche montante, nœud */}
      <path d="M-22 -380 Q0 -374 24 -380 L26 -344 Q2 -334 -22 -344 Z" fill="#f6f2e8" strokeWidth="2.5" />
      <path d="M-2 -350 Q-16 -346 -14 -330 L-2 -340 Z M4 -350 Q18 -346 16 -332 L4 -340 Z" fill="#f6f2e8" strokeWidth="1.8" />
      {/* Bras gauche, le long du corps */}
      <path d="M-52 -348 Q-76 -280 -70 -196 L-50 -192 Q-52 -268 -36 -318 Z" fill="#3e2a20" strokeWidth="2.5" />
      <path d="M-72 -200 L-48 -196 L-48 -184 L-72 -188 Z" fill="#4e3628" strokeWidth="2" />
      <ellipse cx="-60" cy="-174" rx="11" ry="13" fill={SKIN} strokeWidth="2.2" />
      {/* Bras droit replié : la loupe devant la poitrine */}
      <path d="M54 -346 Q80 -292 70 -246 Q48 -226 26 -256 L36 -270 Q52 -262 52 -290 Z" fill="#3e2a20" strokeWidth="2.5" />
      <circle cx="24" cy="-262" r="11" fill={SKIN} strokeWidth="2.2" />
      <path d="M18 -268 L4 -288" stroke="#6b5a48" strokeWidth="4" />
      <circle cx="-2" cy="-298" r="12" fill="#d8e6ee" fillOpacity="0.7" strokeWidth="2.5" />
      <path d="M-8 -302 q4 -4 9 -3" fill="none" stroke="#ffffff" strokeWidth="1.6" />
      {/* Cou et tête, penchée en avant */}
      <path d="M-11 -398 h22 v24 h-22 Z" fill={SKIN} strokeWidth="2.2" />
      <g transform="translate(8 18) rotate(6 0 -420)">
        {/* Cheveux gris ramenés en arrière, bouclés sur les tempes */}
        <ellipse cx="0" cy="-434" rx="35" ry="30" fill="#bfc1c2" strokeWidth="2.5" />
        <ellipse cx="-29" cy="-414" rx="12" ry="18" fill="#c9cacb" strokeWidth="2" />
        <ellipse cx="29" cy="-414" rx="12" ry="18" fill="#c9cacb" strokeWidth="2" />
        <path d="M-34 -424 q6 -6 10 2 M-34 -410 q6 -6 10 2 M24 -424 q6 -6 10 2 M24 -410 q6 -6 10 2" fill="none" strokeWidth="1.4" />
        {/* Visage long et mince, front haut */}
        <ellipse cx="0" cy="-424" rx="26" ry="42" fill={SKIN} strokeWidth="2.8" />
        <path d="M-12 -452 q12 -4 24 0 M-10 -460 q10 -3 20 0" fill="none" strokeWidth="1.1" strokeOpacity="0.45" />
        <path d="M-17 -438 q7 -4 13 -1 M5 -439 q7 -3 13 1" fill="none" stroke="#9a9a98" strokeWidth="2.6" />
        <Eye cx={-10} cy={-428} r={5} lid />
        <Eye cx={11} cy={-428} r={5} lid />
        <path d="M1 -428 Q0 -410 -4 -402 Q1 -398 7 -401" fill="#e6b896" strokeWidth="2" />
        <path d="M-8 -392 Q1 -388 10 -393" fill="none" stroke="#8a4a3a" strokeWidth="2.4" />
        <path d="M-20 -404 q4 8 10 10 M20 -404 q-4 8 -10 10" fill="none" strokeWidth="1" strokeOpacity="0.35" />
      </g>
    </g>
  )
}

/**
 * Antoine-Louis Breguet, 25 ans : cheveux bruns bouclés coupés courts « à la Titus »,
 * favoris, œil vif ; habit brun aux manches retroussées sur la chemise, tablier de cuir.
 * Il présente une roue de laiton, comme pour la faire voir.
 */
export function AntoineFigure({ x, y }: Pos) {
  const curls: readonly (readonly [number, number])[] = [
    [-24, -428],
    [-12, -438],
    [2, -440],
    [16, -436],
    [26, -424],
    [-30, -414],
    [30, -410],
  ]
  return (
    <g transform={`translate(${x} ${y})`} stroke={LINE} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="fig-ant-apron" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6e4a2c" />
          <stop offset="0.55" stopColor="#a0744a" />
          <stop offset="1" stopColor="#6e4a2c" />
        </linearGradient>
      </defs>
      <Shadow rx={84} />
      {/* Pantalon gris-bleu et bottes courtes */}
      <path d="M-38 -236 L38 -236 L34 -96 L10 -96 L2 -180 L-6 -96 L-34 -96 Z" fill="#7d8794" strokeWidth="2.5" />
      <path d="M-35 -104 L-9 -104 L-8 -16 L-36 -16 Z M9 -104 L35 -104 L36 -16 L8 -16 Z" fill="#3a2e28" strokeWidth="2.5" />
      <path d="M-40 -18 L-6 -18 L-4 0 L-46 0 Z M6 -18 L40 -18 L46 0 L4 0 Z" fill="#2c2420" strokeWidth="2.5" />
      {/* Habit brun */}
      <path d="M-50 -344 Q0 -360 50 -344 L58 -240 L54 -150 L-54 -150 L-58 -240 Z" fill="#7a5232" strokeWidth="3" />
      <path d="M-22 -346 L0 -300 L22 -346" fill="#f4efe2" strokeWidth="2" />
      {/* Tablier de cuir */}
      <path d="M-36 -312 L36 -312 L48 -130 L-48 -130 Z" fill="url(#fig-ant-apron)" strokeWidth="2.8" />
      <path d="M-34 -312 L-20 -350 M34 -312 L20 -350" fill="none" stroke="#5a3c24" strokeWidth="3" />
      <path d="M-18 -240 h36 v30 h-36 Z" fill="none" strokeWidth="1.6" strokeOpacity="0.55" />
      <path d="M-6 -240 v30" strokeWidth="1.2" strokeOpacity="0.5" />
      {/* Cravate blanche nouée lâche */}
      <path d="M-18 -376 Q0 -370 18 -376 L18 -346 Q0 -338 -18 -346 Z" fill="#f6f2e8" strokeWidth="2.2" />
      {/* Bras gauche : manche retroussée, chemise, brucelles à la main */}
      <path d="M-50 -342 Q-70 -300 -68 -262 L-48 -258 Q-50 -290 -36 -316 Z" fill="#7a5232" strokeWidth="2.5" />
      <path d="M-70 -266 L-46 -260 L-48 -248 L-72 -254 Z" fill="#8e6440" strokeWidth="2" />
      <path d="M-70 -252 Q-74 -210 -66 -186 L-50 -188 Q-52 -220 -48 -250 Z" fill="#f4efe2" strokeWidth="2.2" />
      <ellipse cx="-58" cy="-176" rx="10" ry="12" fill={SKIN} strokeWidth="2.2" />
      <path d="M-56 -168 L-50 -132 M-60 -168 L-54 -132" stroke="#9aa3ab" strokeWidth="2" />
      {/* Bras droit levé : la roue de laiton montrée du bout des doigts */}
      <path d="M50 -342 Q74 -318 82 -292 L64 -280 Q58 -300 36 -316 Z" fill="#7a5232" strokeWidth="2.5" />
      <path d="M82 -296 L62 -282 L68 -272 L88 -286 Z" fill="#8e6440" strokeWidth="2" />
      <path d="M86 -288 Q84 -320 72 -344 L60 -336 Q70 -316 68 -280 Z" fill="#f4efe2" strokeWidth="2.2" />
      <ellipse cx="66" cy="-350" rx="10" ry="11" fill={SKIN} strokeWidth="2.2" />
      <circle cx="66" cy="-374" r="16" fill="#e2c072" strokeWidth="2.2" />
      <circle cx="66" cy="-374" r="11" fill="none" strokeWidth="1.2" />
      <path d="M66 -385 v22 M55 -374 h22 M58 -382 l16 16 M74 -382 l-16 16" strokeWidth="1.1" />
      <circle cx="66" cy="-374" r="2.5" fill={LINE} stroke="none" />
      {/* Cou et tête */}
      <path d="M-10 -398 h20 v26 h-20 Z" fill={SKIN} strokeWidth="2.2" />
      <ellipse cx="0" cy="-416" rx="33" ry="30" fill="#3e2a1c" strokeWidth="2.5" />
      <ellipse cx="0" cy="-404" rx="27" ry="34" fill={SKIN} strokeWidth="2.8" />
      {/* Favoris */}
      <path d="M-28 -418 Q-30 -392 -22 -384 L-18 -388 Q-22 -400 -20 -418 Z M28 -418 Q30 -392 22 -384 L18 -388 Q22 -400 20 -418 Z" fill="#3e2a1c" strokeWidth="1.6" />
      {/* Boucles « à la Titus », ramenées sur le front */}
      {curls.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="10" fill="#4a3222" strokeWidth="1.8" />
      ))}
      <path d="M-18 -428 q5 -6 10 0 M0 -430 q5 -6 10 0 M14 -426 q4 -5 8 1" fill="none" strokeWidth="1.4" />
      <path d="M-17 -414 q7 -6 14 -2 M4 -416 q7 -4 14 2" fill="none" stroke="#3e2a1c" strokeWidth="3" />
      <Eye cx={-10} cy={-403} r={5.6} look={1} />
      <Eye cx={11} cy={-403} r={5.6} look={1} />
      <path d="M1 -402 Q0 -392 -3 -388 Q1 -385 6 -388" fill="#e6b896" strokeWidth="2" />
      <path d="M-9 -380 Q1 -372 11 -381" fill="#9a4a3a" strokeWidth="2" />
      <ellipse cx="-17" cy="-390" rx="6" ry="4" fill="#e08a6a" opacity="0.35" stroke="none" />
      <ellipse cx="18" cy="-390" rx="6" ry="4" fill="#e08a6a" opacity="0.35" stroke="none" />
    </g>
  )
}

/**
 * Le commis des brevets (personnage inventé), vers 45 ans : maigre et jaune, crâne chauve
 * cerclé d'une frange sombre, plume d'oie derrière l'oreille, manchettes de lustrine noire,
 * habit gris, petite cocarde tricolore au revers. Il serre un registre contre lui.
 */
export function CommisFigure({ x, y }: Pos) {
  const sallow = '#e4d0a2'
  return (
    <g transform={`translate(${x} ${y})`} stroke={LINE} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="fig-com-coat" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5e636c" />
          <stop offset="0.55" stopColor="#8b9099" />
          <stop offset="1" stopColor="#5a5f68" />
        </linearGradient>
        <linearGradient id="fig-com-lustrine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1e2026" />
          <stop offset="0.5" stopColor="#4a4e58" />
          <stop offset="1" stopColor="#1e2026" />
        </linearGradient>
      </defs>
      <Shadow rx={72} />
      <Stockings hose="#8a8c90" top={-130} />
      <path d="M-34 -226 L34 -226 L32 -124 L8 -124 L0 -170 L-8 -124 L-32 -124 Z" fill="#3e4048" strokeWidth="2.5" />
      {/* Habit gris étroit, à basques */}
      <path d="M-44 -346 Q0 -360 44 -346 L52 -250 L50 -122 L32 -128 L24 -222 L-24 -222 L-32 -128 L-50 -122 L-52 -250 Z" fill="url(#fig-com-coat)" strokeWidth="3" />
      {/* Gilet rayé */}
      <path d="M-22 -338 L22 -338 L25 -218 L0 -208 L-25 -218 Z" fill="#ece6d4" strokeWidth="2.4" />
      {[-14, -6, 2, 10, 18].map((v) => (
        <path key={v} d={`M${v} -336 L${v} -212`} stroke="#6e7a8a" strokeWidth="2" strokeOpacity="0.6" />
      ))}
      <path d="M-24 -344 L-10 -330 L-18 -282 L-26 -230 Z M24 -344 L10 -330 L18 -282 L26 -230 Z" fill="#7a7f88" strokeWidth="2.2" />
      {/* Cocarde tricolore au revers */}
      <circle cx="-17" cy="-312" r="7.5" fill="#b03a2e" strokeWidth="1.2" />
      <circle cx="-17" cy="-312" r="5" fill="#f4f1ea" stroke="none" />
      <circle cx="-17" cy="-312" r="2.6" fill="#2e4a8a" stroke="none" />
      <path d="M-40 -346 Q0 -336 40 -346 L36 -378 Q0 -368 -34 -378 Z" fill="#6a6f78" strokeWidth="2.4" />
      <path d="M-18 -376 Q0 -370 18 -376 L20 -344 Q0 -336 -18 -344 Z" fill="#f6f2e8" strokeWidth="2.2" />
      {/* Bras droit (côté gauche de l'image) : registre serré contre le flanc */}
      <path d="M-58 -322 L-20 -334 L-18 -200 L-56 -190 Z" fill="#2f5a3c" strokeWidth="2.5" />
      <path d="M-20 -334 L-13 -329 L-11 -203 L-18 -200 Z" fill="#efe8d4" strokeWidth="1.6" />
      <path d="M-54 -316 L-24 -326 M-52 -200 L-22 -208" stroke="#c8b474" strokeWidth="2" />
      <path d="M-44 -344 Q-66 -296 -62 -252 L-44 -250 Q-46 -290 -32 -320 Z" fill="#6a6f78" strokeWidth="2.5" />
      <path d="M-62 -256 Q-60 -232 -34 -228 L-30 -246 Q-42 -248 -44 -258 Z" fill="url(#fig-com-lustrine)" strokeWidth="2.2" />
      <ellipse cx="-28" cy="-238" rx="9" ry="10" fill={sallow} strokeWidth="2" />
      {/* Bras gauche, ballant, manchette de lustrine */}
      <path d="M44 -344 Q64 -290 60 -246 L42 -244 Q42 -290 32 -320 Z" fill="#6a6f78" strokeWidth="2.5" />
      <path d="M60 -250 Q64 -214 58 -180 L42 -182 Q46 -214 42 -248 Z" fill="url(#fig-com-lustrine)" strokeWidth="2.2" />
      <ellipse cx="50" cy="-170" rx="9" ry="12" fill={sallow} strokeWidth="2" />
      {/* Tête : crâne chauve, frange sombre, plume derrière l'oreille */}
      <g transform="translate(0 12)">
      <path d="M-9 -408 h18 v24 h-18 Z" fill={sallow} strokeWidth="2.2" />
      <path d="M44 -480 Q30 -452 26 -420 L30 -418 Q36 -452 50 -476 Z" fill="#f4f1ea" strokeWidth="1.6" />
      <path d="M46 -476 L28 -420" strokeWidth="1" />
      <ellipse cx="0" cy="-422" rx="24" ry="38" fill={sallow} strokeWidth="2.8" />
      <path d="M-25 -432 Q-28 -406 -20 -398 L-16 -404 Q-20 -420 -18 -434 Z M25 -432 Q28 -406 20 -398 L16 -404 Q20 -420 18 -434 Z" fill="#3a2c24" strokeWidth="1.6" />
      <ellipse cx="-25" cy="-418" rx="5" ry="8" fill={sallow} strokeWidth="1.8" />
      <ellipse cx="25" cy="-418" rx="5" ry="8" fill={sallow} strokeWidth="1.8" />
      <path d="M-8 -452 q8 -3 16 0" fill="none" strokeWidth="1" strokeOpacity="0.4" />
      <path d="M-15 -432 q6 -3 11 0 M4 -432 q6 -3 11 0" fill="none" stroke="#3a2c24" strokeWidth="2.6" />
      <Eye cx={-9} cy={-424} r={4.2} lid />
      <Eye cx={10} cy={-424} r={4.2} lid />
      <path d="M1 -424 Q0 -408 -3 -403 Q1 -400 6 -403" fill="#d8bc8a" strokeWidth="2" />
      <path d="M-6 -392 h12" stroke="#7a4a3a" strokeWidth="2.4" />
      <path d="M-14 -410 q2 8 6 12 M14 -410 q-2 8 -6 12" fill="none" strokeWidth="1" strokeOpacity="0.4" />
      </g>
    </g>
  )
}

/**
 * Ferdinand Berthoud, 74 ans : vieil homme grave et un peu lourd, cheveux blancs poudrés
 * à l'ancienne (ailes de pigeon, queue nouée d'un ruban), long habit bleu foncé à grands
 * parements, jabot de dentelle, canne à pommeau.
 */
export function BerthoudFigure({ x, y }: Pos) {
  return (
    <g transform={`translate(${x} ${y})`} stroke={LINE} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="fig-ber-coat" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1c2840" />
          <stop offset="0.55" stopColor="#34486e" />
          <stop offset="1" stopColor="#1a253c" />
        </linearGradient>
      </defs>
      <Shadow rx={96} />
      <Stockings hose="#ecebe4" top={-128} />
      <path d="M-42 -214 L42 -214 L38 -122 L8 -122 L0 -160 L-8 -122 L-38 -122 Z" fill="#26324a" strokeWidth="2.5" />
      {/* Long habit à l'ancienne, jupes jusqu'aux genoux */}
      <path d="M-56 -346 Q0 -362 56 -346 Q72 -260 76 -116 L44 -110 L36 -200 L-36 -200 L-44 -110 L-76 -116 Q-72 -260 -56 -346 Z" fill="url(#fig-ber-coat)" strokeWidth="3" />
      {/* Long gilet brodé, sur un ventre rond */}
      <path d="M-34 -338 L34 -338 Q50 -270 40 -196 L0 -186 L-40 -196 Q-50 -270 -34 -338 Z" fill="#e6dcc0" strokeWidth="2.5" />
      <path d="M-30 -210 Q-36 -260 -28 -320 M30 -210 Q36 -260 28 -320" fill="none" stroke="#b8963c" strokeWidth="2" strokeDasharray="4 3" />
      {[-300, -276, -252, -228].map((v) => (
        <circle key={v} cx="0" cy={v} r="2.8" fill="#c9a84e" strokeWidth="1" />
      ))}
      {/* Boutons dorés de l'habit */}
      {[-320, -290, -260, -230].map((v) => (
        <g key={v}>
          <circle cx="-46" cy={v} r="3.4" fill="#d4b058" strokeWidth="1" />
          <circle cx="46" cy={v} r="3.4" fill="#d4b058" strokeWidth="1" />
        </g>
      ))}
      {/* Jabot de dentelle */}
      <path d="M-10 -346 Q-22 -330 -12 -318 Q-22 -306 -10 -294 Q-16 -284 0 -276 Q16 -284 10 -294 Q22 -306 12 -318 Q22 -330 10 -346 Z" fill="#fbf8f0" strokeWidth="1.8" />
      <path d="M-6 -330 q6 4 12 0 M-6 -306 q6 4 12 0" fill="none" strokeWidth="1" strokeOpacity="0.5" />
      <path d="M-22 -374 Q0 -368 22 -374 L22 -344 Q0 -338 -22 -344 Z" fill="#f6f2e8" strokeWidth="2.2" />
      {/* Bras gauche de l'image : main posée sur le gilet */}
      <path d="M-56 -344 Q-80 -290 -70 -240 Q-50 -222 -26 -244 L-34 -262 Q-50 -256 -50 -290 Z" fill="#26344f" strokeWidth="2.5" />
      <path d="M-74 -258 L-52 -236 L-40 -250 L-62 -272 Z" fill="#3a4e76" strokeWidth="2" />
      <ellipse cx="-26" cy="-252" rx="11" ry="10" fill={SKIN} strokeWidth="2.2" />
      {/* Bras droit : la canne */}
      <path d="M86 -6 L70 -196" stroke="#4a3426" strokeWidth="6" />
      <circle cx="69" cy="-204" r="8" fill="#d8c07a" strokeWidth="1.8" />
      <path d="M56 -344 Q82 -290 80 -230 L60 -226 Q60 -280 40 -320 Z" fill="#26344f" strokeWidth="2.5" />
      <path d="M58 -248 L84 -248 L84 -222 L58 -222 Z" fill="#3a4e76" strokeWidth="2" />
      <path d="M62 -222 q-6 10 4 10" fill="none" stroke="#fbf8f0" strokeWidth="3" />
      <ellipse cx="70" cy="-210" rx="12" ry="11" fill={SKIN} strokeWidth="2.2" />
      {/* Tête : cheveux poudrés, ailes de pigeon, ruban de la queue */}
      <g transform="translate(0 10)">
      <path d="M-12 -404 h24 v22 h-24 Z" fill={SKIN} strokeWidth="2.2" />
      <ellipse cx="0" cy="-436" rx="34" ry="30" fill="#efeee8" strokeWidth="2.5" />
      <ellipse cx="0" cy="-418" rx="30" ry="38" fill={SKIN} strokeWidth="2.8" />
      <path d="M-30 -440 Q-26 -470 0 -470 Q26 -470 30 -440 Q16 -456 0 -456 Q-16 -456 -30 -440 Z" fill="#f4f3ee" strokeWidth="2" />
      {[-430, -412].map((v) => (
        <g key={v}>
          <ellipse cx="-33" cy={v} rx="12" ry="7.5" fill="#f4f3ee" strokeWidth="2" />
          <ellipse cx="33" cy={v} rx="12" ry="7.5" fill="#f4f3ee" strokeWidth="2" />
        </g>
      ))}
      <path d="M-14 -446 q14 -4 28 0 M-10 -454 q10 -3 20 0" fill="none" strokeWidth="1.1" strokeOpacity="0.45" />
      <path d="M-20 -430 q8 2 14 4 M6 -426 q6 -2 14 -4" fill="none" stroke="#c8c6c0" strokeWidth="3.4" />
      <Eye cx={-11} cy={-420} r={4.8} lid />
      <Eye cx={12} cy={-420} r={4.8} lid />
      <path d="M-18 -412 q6 4 12 2 M6 -410 q6 2 12 -2" fill="none" strokeWidth="1" strokeOpacity="0.45" />
      <path d="M1 -420 Q-2 -400 -6 -396 Q1 -390 9 -395" fill="#e6b896" strokeWidth="2.2" />
      <path d="M-10 -384 Q1 -388 12 -384" fill="none" stroke="#7a4a3a" strokeWidth="2.6" />
      <path d="M-24 -396 q2 12 12 18 M24 -396 q-2 12 -12 18" fill="none" strokeWidth="1.2" strokeOpacity="0.45" />
      </g>
    </g>
  )
}
