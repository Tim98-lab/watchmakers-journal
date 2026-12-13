/**
 * Personnages en pied de « La révolution du quartz » (boutique de Ginza et laboratoire de Suwa),
 * dessinés en coordonnées locales : axe du corps en x = 0, pieds au sol en y = 0. Chaque décor
 * les place par `translate`. Même facture que les figures des enquêtes précédentes (trait et
 * ombres posées), mais en aplats francs d'illustration imprimée de la fin des années 1960 :
 * ocre, sarcelle, orange brûlé, gris béton, teck.
 * Fiction : Fumiko et Shōta Arai, Hiroshi Tanabe sont inventés ; leur tenue suit les usages
 * japonais de 1969, sans aucun logo ni marque.
 */

/** Trait des personnages : brun très sombre, jamais noir pur. */
const LINE = '#2b2622'
const SKIN = '#e3c4a2'
const SKIN_SH = '#cba684'

interface Pos {
  x: number
  y: number
}

/** Œil : blanc, pupille, reflet ; paupière supérieure posée si `lid`. */
function Eye({ cx, cy, r, lid, look = 0 }: { cx: number; cy: number; r: number; lid?: boolean; look?: number }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.72} fill="#f6f2e8" strokeWidth="1.3" />
      <circle cx={cx + look} cy={cy + 0.3} r={r * 0.52} fill={LINE} stroke="none" />
      <circle cx={cx + look - r * 0.18} cy={cy - r * 0.16} r={r * 0.15} fill="#ffffff" stroke="none" />
      {lid && <path d={`M${cx - r * 1.1} ${cy - r * 0.05} Q${cx} ${cy - r * 0.9} ${cx + r * 1.1} ${cy - r * 0.05}`} fill={SKIN} strokeWidth="1.5" />}
    </g>
  )
}

/** Ombre portée au sol, en aplat. */
function Shadow({ rx }: { rx: number }) {
  return <ellipse cx="0" cy="0" rx={rx} ry="11" fill="#1c1916" opacity="0.28" stroke="none" />
}

/**
 * Fumiko Arai, la cinquantaine : robe sombre mi-mollet, gilet de laine moutarde ouvert, rang de
 * perles (elle est aussi bijoutière), chignon serré où courent des fils gris, loupe d'horloger
 * pendue à un cordon. Mains croisées devant elle, sourcils un peu froncés.
 */
export function FumikoFigure({ x, y }: Pos) {
  const hair = '#26221f'
  const dress = '#2e3542'
  const dressSh = '#232934'
  const cardi = '#b98b3c'
  const cardiSh = '#9a7230'
  return (
    <g transform={`translate(${x} ${y})`} stroke={LINE} strokeLinejoin="round" strokeLinecap="round">
      <Shadow rx={70} />
      {/* Escarpins à talon bas */}
      <path d="M-30 -16 L-8 -16 L-6 0 L-36 0 Q-38 -8 -30 -16 Z M8 -16 L30 -16 Q38 -8 36 0 L6 0 Z" fill="#231f1d" strokeWidth="2.4" />
      {/* Jambes en bas fumés */}
      <path d="M-26 -122 L-10 -122 L-9 -14 L-25 -14 Z M10 -122 L26 -122 L25 -14 L9 -14 Z" fill="#b99a7e" strokeWidth="2.2" />
      {/* Robe sombre, légèrement évasée */}
      <path d="M-38 -384 Q0 -394 38 -384 L44 -240 Q54 -170 58 -112 Q0 -102 -58 -112 Q-54 -170 -44 -240 Z" fill={dress} strokeWidth="2.8" />
      <path d="M22 -236 Q40 -170 44 -108 L58 -112 Q54 -170 44 -240 Z" fill={dressSh} stroke="none" />
      <path d="M-20 -200 Q-26 -150 -30 -110 M8 -190 Q12 -150 14 -106" fill="none" strokeWidth="1.2" strokeOpacity="0.45" />
      {/* Encolure ronde et rang de perles */}
      <path d="M-15 -392 Q0 -378 15 -392" fill="none" strokeWidth="1.6" />
      {[-12, -8, -4, 0, 4, 8, 12].map((d) => (
        <circle key={d} cx={d} cy={-384 + Math.abs(d) * -0.55 + 6} r="2.1" fill="#f1ece0" strokeWidth="0.7" />
      ))}
      {/* Gilet de laine ouvert, boutonné de petits boutons de corne */}
      <path d="M-42 -384 Q-28 -392 -14 -393 L-12 -330 Q-14 -262 -18 -214 L-50 -218 Q-52 -300 -42 -384 Z" fill={cardi} strokeWidth="2.5" />
      <path d="M42 -384 Q28 -392 14 -393 L12 -330 Q14 -262 18 -214 L50 -218 Q52 -300 42 -384 Z" fill={cardi} strokeWidth="2.5" />
      <path d="M34 -380 Q46 -300 48 -220 L50 -218 Q52 -300 42 -384 Z" fill={cardiSh} stroke="none" />
      <path d="M-50 -228 L-18 -224 M18 -224 L50 -228" fill="none" strokeWidth="1.2" strokeOpacity="0.6" />
      {[-360, -332, -304, -276, -248].map((v) => (
        <circle key={v} cx="-16" cy={v} r="2.6" fill="#5a4024" strokeWidth="0.8" />
      ))}
      {/* Loupe d'horloger à son cordon */}
      <path d="M-11 -394 Q-9 -352 -3 -318 M11 -394 Q9 -352 3 -318" fill="none" stroke="#1d1a18" strokeWidth="1.4" />
      <path d="M-9 -320 L9 -320 L7 -300 L-7 -300 Z" fill="#1e1c1b" strokeWidth="1.6" />
      <ellipse cx="0" cy="-300" rx="6" ry="2.2" fill="#9fb7b8" strokeWidth="1" />
      {/* Manches du gilet, bras ramenés : mains croisées à la taille */}
      <path d="M-42 -384 Q-64 -340 -60 -290 Q-52 -262 -22 -252 L-16 -268 Q-38 -278 -42 -300 Q-44 -340 -32 -366 Z" fill={cardi} strokeWidth="2.4" />
      <path d="M42 -384 Q64 -340 60 -290 Q52 -262 22 -252 L16 -268 Q38 -278 42 -300 Q44 -340 32 -366 Z" fill={cardi} strokeWidth="2.4" />
      <path d="M52 -350 Q60 -320 56 -292 Q50 -276 36 -268 Q48 -290 46 -320 Z" fill={cardiSh} stroke="none" />
      <path d="M-24 -268 L-18 -250 M24 -268 L18 -250" strokeWidth="3" stroke="#9a7230" />
      <ellipse cx="-8" cy="-252" rx="13" ry="9" fill={SKIN} strokeWidth="2" />
      <ellipse cx="8" cy="-249" rx="13" ry="9" fill={SKIN} strokeWidth="2" />
      <path d="M-2 -256 q6 2 10 0 M0 -250 q6 2 10 0" fill="none" strokeWidth="1" strokeOpacity="0.5" />
      {/* Cou et tête ; chignon serré derrière */}
      <path d="M-9 -408 h18 v24 h-18 Z" fill={SKIN} strokeWidth="2" />
      <ellipse cx="0" cy="-469" rx="17" ry="12" fill={hair} strokeWidth="2" />
      <ellipse cx="-22" cy="-428" rx="4.5" ry="7" fill={SKIN} strokeWidth="1.6" />
      <ellipse cx="22" cy="-428" rx="4.5" ry="7" fill={SKIN} strokeWidth="1.6" />
      <ellipse cx="0" cy="-430" rx="21.5" ry="27" fill={SKIN} strokeWidth="2.6" />
      <path d="M8 -404 Q18 -410 20 -428 Q21 -414 14 -406 Z" fill={SKIN_SH} stroke="none" />
      <path d="M-23 -434 Q-26 -466 0 -468 Q26 -466 23 -434 Q20 -452 8 -456 Q-6 -452 -16 -456 Q-21 -448 -23 -434 Z" fill={hair} strokeWidth="2" />
      <path d="M-15 -459 Q-4 -464 9 -461 M4 -466 Q12 -466 18 -458" fill="none" stroke="#8d8984" strokeWidth="1.6" />
      <circle cx="-22" cy="-421" r="2.3" fill="#f1ece0" strokeWidth="0.8" />
      <circle cx="22" cy="-421" r="2.3" fill="#f1ece0" strokeWidth="0.8" />
      {/* Visage exigeant : sourcils rapprochés, bouche pincée */}
      <path d="M-15 -440 L-5 -442 M5 -442 L15 -440" fill="none" stroke={hair} strokeWidth="2.2" />
      <Eye cx={-9} cy={-431} r={4} lid />
      <Eye cx={9} cy={-431} r={4} lid />
      <path d="M1 -429 Q0 -420 -2 -417 Q1 -415 5 -417" fill={SKIN_SH} strokeWidth="1.6" />
      <path d="M-6 -409 Q0 -411 6 -409" fill="none" stroke="#8a4a40" strokeWidth="2" />
      <path d="M-14 -420 q2 6 5 9 M14 -420 q-2 6 -5 9 M-15 -432 l-3 -1" fill="none" strokeWidth="0.9" strokeOpacity="0.4" />
    </g>
  )
}

/**
 * Shōta Arai, dix-neuf ans : pull à col roulé orange brûlé, pantalon étroit, ceinture fine,
 * chaussures montantes en daim, cheveux un peu longs à frange (la mode de 1969). Il tient sous
 * le bras un disque 33 tours à la pochette graphique, sans titre ni marque.
 */
export function ShotaFigure({ x, y }: Pos) {
  const hair = '#1f1c1a'
  const sweater = '#b9572e'
  const sweaterSh = '#97441f'
  const trousers = '#34464e'
  return (
    <g transform={`translate(${x} ${y})`} stroke={LINE} strokeLinejoin="round" strokeLinecap="round">
      <Shadow rx={66} />
      {/* Chaussures montantes en daim */}
      <path d="M-30 -24 L-8 -24 L-6 0 L-38 0 Q-40 -12 -30 -24 Z M8 -24 L30 -24 Q40 -12 38 0 L6 0 Z" fill="#8a6a46" strokeWidth="2.4" />
      {/* Pantalon étroit */}
      <path d="M-32 -258 L32 -258 L28 -20 L8 -20 L2 -192 L-2 -192 L-8 -20 L-28 -20 Z" fill={trousers} strokeWidth="2.5" />
      <path d="M14 -240 L18 -24 L28 -20 L32 -258 Z" fill="#283840" stroke="none" />
      <path d="M-18 -230 L-18 -24 M18 -230 L18 -24" fill="none" strokeWidth="1" strokeOpacity="0.35" />
      <path d="M-33 -264 h66 v10 h-66 Z" fill="#3a2a1e" strokeWidth="1.6" />
      <rect x="-6" y="-266" width="12" height="13" fill="none" stroke="#b39a5c" strokeWidth="2" />
      {/* Pull à col roulé, côtes au bas et aux poignets */}
      <path d="M-40 -392 Q0 -402 40 -392 Q46 -320 38 -254 Q0 -246 -38 -254 Q-46 -320 -40 -392 Z" fill={sweater} strokeWidth="2.8" />
      <path d="M24 -390 Q40 -330 34 -256 L38 -254 Q46 -320 40 -392 Z" fill={sweaterSh} stroke="none" />
      {[-30, -20, -10, 0, 10, 20, 30].map((d) => (
        <line key={d} x1={d} y1="-266" x2={d} y2="-252" strokeWidth="1" strokeOpacity="0.45" />
      ))}
      <path d="M-16 -428 L16 -428 L19 -392 Q0 -385 -19 -392 Z" fill={sweater} strokeWidth="2.2" />
      {[-12, -6, 0, 6, 12].map((d) => (
        <line key={d} x1={d} y1="-426" x2={d} y2="-391" strokeWidth="1" strokeOpacity="0.45" />
      ))}
      {/* Bras droit (à gauche de l'image), ballant */}
      <path d="M-40 -390 Q-60 -330 -57 -240 L-41 -238 Q-41 -312 -30 -362 Z" fill={sweater} strokeWidth="2.4" />
      <path d="M-57 -252 L-41 -250" strokeWidth="1.4" strokeOpacity="0.6" />
      <ellipse cx="-49" cy="-227" rx="10" ry="12" fill={SKIN} strokeWidth="2" />
      {/* Bras gauche replié : le 33 tours serré contre la hanche */}
      <path d="M40 -390 Q62 -340 60 -292 Q56 -266 46 -258 L32 -268 Q42 -290 42 -320 Q40 -350 30 -364 Z" fill={sweater} strokeWidth="2.4" />
      <g transform="rotate(-6 47 -273)">
        <rect x="14" y="-306" width="66" height="66" fill="#2f6f73" strokeWidth="2" />
        <circle cx="40" cy="-280" r="18" fill="#d8a640" stroke="none" />
        <circle cx="40" cy="-280" r="7" fill="#efe8d8" stroke="none" />
        <path d="M14 -256 H80 M14 -250 H80" stroke="#efe8d8" strokeWidth="3" />
        <path d="M80 -306 v66" strokeWidth="3" stroke="#1d4446" />
      </g>
      <ellipse cx="58" cy="-262" rx="10" ry="12" fill={SKIN} strokeWidth="2" />
      {/* Cou, chevelure à frange couvrant le haut des oreilles */}
      <path d="M-9 -436 h18 v10 h-18 Z" fill={SKIN} strokeWidth="2" />
      <path d="M-26 -448 Q-31 -492 0 -494 Q31 -492 26 -448 Q26 -442 23 -438 L15 -444 L-15 -444 L-23 -438 Q-26 -442 -26 -448 Z" fill={hair} strokeWidth="2" />
      <ellipse cx="-21" cy="-446" rx="4.5" ry="7" fill={SKIN} strokeWidth="1.6" />
      <ellipse cx="21" cy="-446" rx="4.5" ry="7" fill={SKIN} strokeWidth="1.6" />
      <ellipse cx="0" cy="-452" rx="21.5" ry="28" fill={SKIN} strokeWidth="2.6" />
      <path d="M8 -426 Q18 -432 20 -450 Q21 -436 14 -428 Z" fill={SKIN_SH} stroke="none" />
      <path d="M-24 -450 Q-28 -486 0 -488 Q28 -486 24 -450 Q22 -462 14 -459 Q8 -467 0 -461 Q-8 -467 -14 -459 Q-22 -462 -24 -450 Z" fill={hair} strokeWidth="2" />
      <path d="M-25 -454 Q-27 -446 -23 -440 L-19 -442 Q-21 -448 -20 -454 Z M25 -454 Q27 -446 23 -440 L19 -442 Q21 -448 20 -454 Z" fill={hair} strokeWidth="1.6" />
      {/* Visage enjoué */}
      <path d="M-14 -455 Q-9 -458 -5 -456 M5 -456 Q9 -458 14 -455" fill="none" stroke={hair} strokeWidth="2.2" />
      <Eye cx={-9} cy={-448} r={4.2} look={0.6} />
      <Eye cx={9} cy={-448} r={4.2} look={0.6} />
      <path d="M1 -446 Q0 -438 -2 -435 Q1 -433 4 -435" fill={SKIN_SH} strokeWidth="1.6" />
      <path d="M-8 -431 Q0 -423 8 -431 Q0 -428 -8 -431 Z" fill="#f4efe6" stroke="#8a4a40" strokeWidth="1.8" />
    </g>
  )
}

/**
 * Hiroshi Tanabe, la quarantaine : blouse blanche de laboratoire, chemise blanche et cravate
 * étroite, lunettes à monture épaisse en haut (très portées par les ingénieurs japonais de
 * l'époque), cheveux courts à raie. Fatigué (cernes, épaules un peu basses), mais le sourire
 * bienveillant. Il serre contre lui une planchette à pince et ses relevés.
 */
export function TanabeFigure({ x, y }: Pos) {
  const hair = '#24211f'
  const coat = '#ebe9e1'
  const coatSh = '#cfcdc3'
  return (
    <g transform={`translate(${x} ${y})`} stroke={LINE} strokeLinejoin="round" strokeLinecap="round">
      <Shadow rx={74} />
      {/* Chaussures de ville et pantalon gris */}
      <path d="M-32 -16 L-8 -16 L-6 0 L-40 0 Q-40 -10 -32 -16 Z M8 -16 L32 -16 Q40 -10 40 0 L6 0 Z" fill="#221f1d" strokeWidth="2.4" />
      <path d="M-30 -200 L30 -200 L30 -14 L8 -14 L3 -150 L-3 -150 L-8 -14 L-30 -14 Z" fill="#5e6366" strokeWidth="2.4" />
      <path d="M16 -150 L20 -16 L30 -14 L30 -150 Z" fill="#4c5154" stroke="none" />
      {/* Blouse de laboratoire, aux genoux */}
      <path d="M-46 -388 Q0 -400 46 -388 Q54 -290 58 -150 L-58 -150 Q-54 -290 -46 -388 Z" fill={coat} strokeWidth="2.8" />
      <path d="M30 -380 Q46 -290 50 -152 L58 -150 Q54 -290 46 -388 Z" fill={coatSh} stroke="none" />
      <path d="M2 -340 L4 -150" fill="none" strokeWidth="1.6" />
      {[-308, -270, -232, -194].map((v) => (
        <circle key={v} cx="3" cy={v} r="2.8" fill="#f8f7f2" strokeWidth="1" />
      ))}
      <path d="M-48 -222 h28 M20 -222 h28" fill="none" strokeWidth="1.6" />
      <path d="M-40 -160 Q-20 -170 -10 -200 M30 -170 Q36 -190 40 -210" fill="none" strokeWidth="1" strokeOpacity="0.3" />
      {/* Chemise, cravate étroite, revers de la blouse */}
      <path d="M-16 -398 L0 -340 L16 -398 Z" fill="#f6f4ee" strokeWidth="1.8" />
      <path d="M-4 -392 L4 -392 L6 -352 L0 -344 L-6 -352 Z" fill="#2d3a4a" strokeWidth="1.4" />
      <path d="M-11 -408 L0 -394 L-6 -386 L-15 -398 Z M11 -408 L0 -394 L6 -386 L15 -398 Z" fill="#f6f4ee" strokeWidth="1.4" />
      <path d="M-22 -400 L-16 -398 L0 -340 L-4 -330 L-30 -370 Z M22 -400 L16 -398 L0 -340 L4 -330 L30 -370 Z" fill={coat} strokeWidth="2" />
      {/* Poche de poitrine et stylos */}
      <rect x="20" y="-368" width="3.5" height="18" fill="#2b3a6a" strokeWidth="1" />
      <rect x="27" y="-364" width="3.5" height="14" fill="#9a2a22" strokeWidth="1" />
      <path d="M14 -350 h26 v4 h-26 Z" fill={coat} strokeWidth="1.4" />
      {/* Bras droit (à gauche de l'image), ballant */}
      <path d="M-46 -386 Q-68 -320 -64 -202 L-46 -200 Q-46 -300 -34 -360 Z" fill={coat} strokeWidth="2.4" />
      <path d="M-64 -214 L-46 -212" strokeWidth="1.4" strokeOpacity="0.6" />
      <ellipse cx="-55" cy="-190" rx="10" ry="12" fill={SKIN} strokeWidth="2" />
      {/* Planchette à pince serrée contre la poitrine */}
      <g transform="rotate(-8 36 -292)">
        <rect x="8" y="-334" width="56" height="78" rx="3" fill="#9a6a3a" strokeWidth="2" />
        <rect x="13" y="-324" width="46" height="64" fill="#f2eee2" strokeWidth="1.2" />
        {[-314, -306, -298, -290, -282, -274].map((v) => (
          <path key={v} d={`M17 ${v} h${v % 16 === 0 ? 30 : 38}`} strokeWidth="1" strokeOpacity="0.55" />
        ))}
        <path d="M17 -268 q8 -10 14 -2 t14 -4" fill="none" stroke="#2f6f73" strokeWidth="1.4" />
        <rect x="26" y="-340" width="20" height="10" rx="2" fill="#a9acac" strokeWidth="1.4" />
      </g>
      <path d="M46 -386 Q70 -340 66 -290 Q58 -262 36 -264 L34 -280 Q48 -284 50 -300 Q50 -340 36 -366 Z" fill={coat} strokeWidth="2.4" />
      <path d="M56 -350 Q64 -320 62 -292 Q56 -274 44 -270 Q54 -292 52 -320 Z" fill={coatSh} stroke="none" />
      <ellipse cx="30" cy="-268" rx="12" ry="10" fill={SKIN} strokeWidth="2" />
      {/* Cou et tête, cheveux courts à raie, tempes grisonnantes */}
      <path d="M-9 -420 h18 v24 h-18 Z" fill={SKIN} strokeWidth="2" />
      <ellipse cx="-22" cy="-446" rx="4.5" ry="7.5" fill={SKIN} strokeWidth="1.6" />
      <ellipse cx="22" cy="-446" rx="4.5" ry="7.5" fill={SKIN} strokeWidth="1.6" />
      <ellipse cx="0" cy="-448" rx="22" ry="29" fill={SKIN} strokeWidth="2.6" />
      <path d="M8 -421 Q19 -428 21 -446 Q22 -432 15 -424 Z" fill={SKIN_SH} stroke="none" />
      <path d="M-23 -450 Q-26 -482 0 -484 Q26 -482 23 -450 Q22 -466 14 -468 Q-2 -470 -10 -464 Q-18 -470 -22 -460 Z" fill={hair} strokeWidth="2" />
      <path d="M-10 -482 Q-13 -474 -10 -465" fill="none" stroke="#5a5550" strokeWidth="1.4" />
      <path d="M-23 -452 l2 -8 M23 -452 l-2 -8" stroke="#9a958d" strokeWidth="2" />
      {/* Sourcils, lunettes à monture épaisse en haut, cernes, sourire las et bienveillant */}
      <path d="M-17 -459 Q-10 -462 -4 -459 M4 -459 Q10 -462 17 -459" fill="none" stroke={hair} strokeWidth="2" />
      <Eye cx={-9.5} cy={-447} r={3.6} lid />
      <Eye cx={9.5} cy={-447} r={3.6} lid />
      <path d="M-14 -441 q4.5 2.5 9 0 M5 -441 q4.5 2.5 9 0" fill="none" strokeWidth="0.9" strokeOpacity="0.45" />
      <g fill="none">
        <rect x="-18" y="-454" width="16" height="13" rx="4" strokeWidth="1.4" />
        <rect x="2" y="-454" width="16" height="13" rx="4" strokeWidth="1.4" />
        <path d="M-18 -452 Q-10 -456 -2 -452 M2 -452 Q10 -456 18 -452" strokeWidth="3.4" />
        <path d="M-2 -450 Q0 -452 2 -450 M-18 -450 L-22 -448 M18 -450 L22 -448" strokeWidth="1.4" />
      </g>
      <path d="M1 -440 Q0 -432 -2 -429 Q1 -427 4 -429" fill={SKIN_SH} strokeWidth="1.6" />
      <path d="M-7 -425 Q0 -420 7 -425" fill="none" stroke="#8a4a40" strokeWidth="1.9" />
    </g>
  )
}
