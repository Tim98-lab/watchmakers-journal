/**
 * Éléments de la boutique Arai à Ginza (soir du 25 décembre 1969), dessinés en coordonnées
 * absolues du décor 1600 × 1000. Chaque objet interactif reste à l'intérieur de sa zone tactile
 * (adventure.ts) : vitrine de l'Astron (60–340 × 200–700), étiquette (110–310 × 705–810),
 * coffret (600–760 × 580–690), Accutron (780–920 × 580–690), registre (960–1120 × 580–690),
 * télégramme (960–1120 × 180–360), enceinte (1380–1560 × 300–820).
 * Aucun logo ni marque réelle : les montres sont génériques, sans inscription au cadran.
 */

export const OUT = '#2b2824'
export const TEAK = '#7a4a2a'
export const TEAK_D = '#5a3520'
export const TEAK_L = '#9c663b'
export const OCHRE = '#c9973f'
export const TEAL = '#2f6f73'
export const ORANGE = '#c2582b'
export const IVORY = '#efe8d8'
const GOLD = '#c9a24a'
const GOLD_D = '#9a7a30'

/** Fenêtres éclairées des immeubles d'en face : x, y, allumée. */
const WINDOWS: readonly (readonly [number, number, boolean])[] = [
  [436, 200, true],
  [472, 200, false],
  [508, 200, true],
  [436, 250, false],
  [508, 250, true],
  [436, 300, true],
  [508, 300, false],
  [436, 350, true],
  [472, 350, true],
  [508, 350, false],
  [436, 400, false],
  [508, 400, true],
  [576, 250, true],
  [576, 300, false],
  [576, 350, true],
  [670, 250, false],
  [670, 300, true],
  [670, 400, true],
  [720, 240, true],
  [756, 240, false],
  [792, 240, true],
  [828, 240, true],
  [864, 240, false],
  [900, 240, true],
  [720, 300, false],
  [756, 300, true],
  [828, 300, false],
  [864, 300, true],
  [900, 300, false],
  [720, 360, true],
  [792, 360, true],
  [864, 360, false],
  [900, 360, true],
  [756, 420, true],
  [828, 420, false],
]

/** Texte néon : halo élargi puis tube clair. */
function Neon({ x, y, text, size, color, vertical }: { x: number; y: number; text: string; size: number; color: string; vertical?: boolean }) {
  const chars = vertical ? [...text] : [text]
  return (
    <g fontFamily="'Hiragino Mincho ProN', 'Yu Mincho', 'MS Mincho', serif" fontSize={size} textAnchor="middle" fontWeight="700">
      {chars.map((c, i) => (
        <g key={i}>
          <text x={x} y={y + i * size * 1.1} fill="none" stroke={color} strokeWidth="7" strokeOpacity="0.28">
            {c}
          </text>
          <text x={x} y={y + i * size * 1.1} fill={color} stroke="#fff6e8" strokeWidth="0.8" strokeOpacity="0.6">
            {c}
          </text>
        </g>
      ))}
    </g>
  )
}

/**
 * Devanture vitrée sur la rue de Ginza, à la tombée de la nuit : immeubles de béton, enseignes
 * au néon (horlogerie, café, pâtisserie), un réverbère, une berline, des passants en manteau.
 * Le nom de la boutique, inventé, est peint à l'or sur la vitre : on le lit à l'envers.
 */
export function Devanture() {
  return (
    <g>
      <defs>
        <linearGradient id="qz-bo-dusk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1c2a3e" />
          <stop offset="0.55" stopColor="#30445a" />
          <stop offset="1" stopColor="#6c5a56" />
        </linearGradient>
        <clipPath id="qz-bo-glass">
          <rect x="424" y="114" width="512" height="422" />
        </clipPath>
      </defs>
      {/* Châssis de teck */}
      <rect x="410" y="100" width="540" height="450" fill={TEAK_D} strokeWidth="2.5" />
      <g clipPath="url(#qz-bo-glass)">
        <rect x="424" y="114" width="512" height="422" fill="url(#qz-bo-dusk)" stroke="none" />
        {/* Immeubles d'en face, béton et carrelage */}
        <rect x="424" y="166" width="136" height="320" fill="#4b4f58" strokeWidth="1.5" />
        <rect x="560" y="222" width="140" height="264" fill="#5d6064" strokeWidth="1.5" />
        <rect x="700" y="146" width="236" height="340" fill="#454a53" strokeWidth="1.5" />
        <path d="M560 236 H700 M700 166 H936" stroke="#6a6e74" strokeWidth="3" />
        {WINDOWS.map(([x, y, lit]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="24" height="30" fill={lit ? '#d9b765' : '#33363d'} stroke="#2a2c31" strokeWidth="1" />
        ))}
        {/* Enseignes au néon */}
        <rect x="448" y="180" width="44" height="168" rx="4" fill="#241e24" strokeWidth="1.5" />
        <Neon x={470} y={226} text="時計" size={40} color="#f2a35e" vertical />
        <rect x="610" y="236" width="40" height="150" rx="4" fill="#1f2426" strokeWidth="1.5" />
        <g className="scene-neon">
          <Neon x={630} y={276} text="喫茶" size={32} color="#86d2c8" vertical />
        </g>
        <rect x="818" y="170" width="108" height="46" rx="5" fill="#261f22" strokeWidth="1.5" />
        <Neon x={872} y={204} text="洋菓子" size={27} color="#e4a7a0" />
        {/* Réverbère */}
        <path d="M904 486 V320 Q904 300 884 300 H872" fill="none" stroke="#2c2f35" strokeWidth="5" />
        <path d="M858 296 h28 l-4 12 h-20 Z" fill="#2c2f35" strokeWidth="1.5" />
        <ellipse cx="872" cy="312" rx="16" ry="6" fill="#f3dfa0" stroke="none" opacity="0.9" />
        <ellipse cx="872" cy="330" rx="40" ry="26" fill="#f3dfa0" stroke="none" opacity="0.12" />
        {/* Trottoir et chaussée */}
        <rect x="424" y="486" width="512" height="18" fill="#57585c" strokeWidth="1.5" />
        <rect x="424" y="504" width="512" height="40" fill="#34363b" stroke="none" />
        {/* Berline de passage, phares allumés */}
        <path d="M586 532 L590 510 Q596 498 612 496 L640 480 Q660 472 700 472 Q730 474 744 490 L770 496 Q784 500 786 514 L786 532 Z" fill="#2a2e35" strokeWidth="1.8" />
        <path d="M646 484 Q664 478 698 478 L706 494 L640 494 Z M712 478 Q728 480 738 494 L712 494 Z" fill="#6a7684" strokeWidth="1.2" />
        <circle cx="614" cy="536" r="11" fill="#1a1b1e" strokeWidth="1.5" />
        <circle cx="756" cy="536" r="11" fill="#1a1b1e" strokeWidth="1.5" />
        <ellipse cx="592" cy="514" rx="6" ry="4" fill="#f6e6b0" stroke="none" />
        <path d="M588 514 L540 500 L540 530 Z" fill="#f6e6b0" stroke="none" opacity="0.2" />
        <rect x="780" y="508" width="6" height="8" fill="#c0402e" stroke="none" />
        {/* Passants en manteau */}
        {[
          [520, 486, 1],
          [548, 486, 0.92],
          [880, 486, 1],
        ].map(([x, y, s]) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${s})`} fill="#1e2028" strokeWidth="1.2">
            <path d="M-12 0 L-10 -34 Q-12 -58 0 -62 Q12 -58 10 -34 L12 0 Z" />
            <circle cx="0" cy="-70" r="8" />
            <path d="M-10 -74 h20 l-3 -8 h-14 Z" />
          </g>
        ))}
        {/* Nom de la boutique peint à l'or, vu de l'intérieur (donc à l'envers) */}
        <text
          transform="translate(606 452) scale(-1 1)"
          textAnchor="middle"
          fontSize="30"
          fontWeight="700"
          fill={GOLD}
          stroke={GOLD_D}
          strokeWidth="0.8"
          fontFamily="'Hiragino Mincho ProN', 'Yu Mincho', 'MS Mincho', serif"
        >
          荒井時計店
        </text>
        {/* Reflets sur le verre */}
        <path d="M470 114 L540 114 L440 330 L424 330 Z M860 114 L900 114 L820 300 L800 300 Z" fill="#ffffff" opacity="0.07" stroke="none" />
      </g>
      {/* Meneau, porte vitrée et sa longue poignée de laiton */}
      <rect x="790" y="114" width="12" height="422" fill={TEAK_D} strokeWidth="2" />
      <rect x="804" y="118" width="128" height="414" fill="none" stroke={TEAK} strokeWidth="6" />
      <rect x="814" y="290" width="7" height="120" rx="3" fill={GOLD} strokeWidth="1.5" />
      {/* Guirlande de Noël en papier, discrète */}
      <path d="M424 124 Q458 146 492 124 Q526 146 560 124 Q594 146 628 124 Q662 146 696 124 Q730 146 764 124 Q790 140 790 124" fill="none" stroke={OCHRE} strokeWidth="3" />
      {[458, 526, 594, 662, 730].map((x, i) => (
        <circle key={x} cx={x} cy="139" r="6" fill={i % 2 ? TEAL : ORANGE} strokeWidth="1.2" />
      ))}
      {/* Rebord de vitrine */}
      <rect x="404" y="540" width="552" height="18" fill={TEAK_L} strokeWidth="2" />
    </g>
  )
}

/**
 * Vitrine à colonne de la Seiko Quartz Astron : boîte de verre éclairée par le haut, fond de
 * tissu sarcelle, l'Astron sur un coussin de velours (boîtier rond en or, cadran sobre sans
 * inscription, aiguilles à 10 h 10 comme en vitrine), sa trotteuse qui SAUTE chaque seconde.
 * Sous la vitrine, dans un porte-carte de laiton, l'étiquette de prix calligraphiée.
 */
export function VitrineAstron() {
  const cx = 200
  const cy = 420
  return (
    <g>
      {/* Meuble de teck, portes et pieds fuselés */}
      <path d="M86 866 L96 900 L104 900 L100 866 Z M300 866 L296 900 L304 900 L314 866 Z" fill={TEAK_D} strokeWidth="2" />
      <ellipse cx="200" cy="902" rx="140" ry="8" fill="#1c1916" opacity="0.22" stroke="none" />
      <rect x="70" y="524" width="260" height="344" fill={TEAK} strokeWidth="2.5" />
      <rect x="70" y="524" width="260" height="12" fill={TEAK_L} strokeWidth="2" />
      <rect x="84" y="548" width="112" height="152" fill="none" strokeWidth="1.6" />
      <rect x="204" y="548" width="112" height="152" fill="none" strokeWidth="1.6" />
      <circle cx="186" cy="624" r="4" fill={GOLD} strokeWidth="1" />
      <circle cx="214" cy="624" r="4" fill={GOLD} strokeWidth="1" />
      <path d="M290 540 V860 L330 860 V524 Z" fill={TEAK_D} opacity="0.35" stroke="none" />
      {/* Étiquette de prix dans son porte-carte */}
      <g>
        <rect x="118" y="714" width="184" height="90" fill={GOLD} strokeWidth="1.8" />
        <rect x="124" y="720" width="172" height="78" fill="#f4eedc" strokeWidth="1.4" />
        <g fill={OUT} stroke="none" fontFamily="'Hiragino Mincho ProN', 'Yu Mincho', 'MS Mincho', serif" textAnchor="middle">
          <text x="210" y="740" fontSize="13">
            クオーツ アストロン 35SQ
          </text>
          <text x="198" y="758" fontSize="12">
            十八金 側
          </text>
          <text x="198" y="788" fontSize="25" fontWeight="700">
            ￥450,000
          </text>
        </g>
        <rect x="268" y="764" width="20" height="20" fill="none" stroke="#b8402a" strokeWidth="1.8" />
        <text x="278" y="779" fontSize="13" textAnchor="middle" fill="#b8402a" stroke="none" fontFamily="serif">
          荒
        </text>
      </g>

      {/* Boîte de verre et fond de tissu */}
      <rect x="76" y="236" width="248" height="288" fill="#264244" strokeWidth="2" />
      <path d="M76 236 H324 L300 260 H100 Z" fill="#1d3436" stroke="none" />
      {/* Faisceau de la lampe de vitrine */}
      <path d="M130 238 H270 L300 520 H100 Z" fill="#fff4d0" opacity="0.13" stroke="none" />
      {/* Étagère haute : présentoir à bagues, broche, petite montre de dame */}
      <rect x="80" y="328" width="240" height="5" fill="#d8e6e2" opacity="0.8" strokeWidth="1" />
      <path d="M112 328 L124 288 L136 328 Z" fill="#e8e0cc" strokeWidth="1.4" />
      <ellipse cx="124" cy="300" rx="8" ry="3" fill="none" stroke={GOLD} strokeWidth="2.4" />
      <ellipse cx="124" cy="314" rx="10" ry="3.5" fill="none" stroke="#d6d8d6" strokeWidth="2.4" />
      <circle cx="122" cy="297" r="2.5" fill="#e6f2f6" strokeWidth="0.8" />
      <path d="M186 328 L192 300 L208 300 L214 328" fill="none" strokeWidth="1.6" />
      <circle cx="200" cy="302" r="9" fill={GOLD} strokeWidth="1.4" />
      <circle cx="200" cy="302" r="4" fill="#8e2a22" strokeWidth="0.8" />
      <path d="M262 328 Q262 300 276 300 Q290 300 290 328" fill="none" stroke="#e8e0cc" strokeWidth="4" />
      <circle cx="276" cy="302" r="9" fill="#d6d8d6" strokeWidth="1.4" />
      <circle cx="276" cy="302" r="6" fill="#f2eee2" strokeWidth="0.8" />
      {/* Socle et coussin de velours de l'Astron */}
      <path d="M128 520 L136 474 H264 L272 520 Z" fill="#5a2026" strokeWidth="2" />
      <ellipse cx={cx} cy="468" rx="62" ry="17" fill="#7a2c32" strokeWidth="2" />
      <path d="M150 472 Q200 486 250 472" fill="none" stroke="#5a2026" strokeWidth="1.5" />
      {/* Bracelet de cuir : le haut passe derrière le boîtier, le bas sur le coussin */}
      <path d="M186 396 L188 372 Q200 366 212 372 L214 396 Z" fill="#4a2e1e" strokeWidth="1.5" />
      <path d="M185 444 L184 476 Q200 482 216 476 L215 444 Z" fill="#4a2e1e" strokeWidth="1.5" />
      <path d="M188 462 h24" stroke={GOLD} strokeWidth="2" />
      {/* Boîtier en or 18 carats, couronne à 3 h, cadran champagne sans inscription */}
      <rect x="182" y="382" width="36" height="12" rx="3" fill={GOLD} strokeWidth="1.4" />
      <rect x="182" y="446" width="36" height="12" rx="3" fill={GOLD} strokeWidth="1.4" />
      <rect x="233" y="415" width="7" height="10" rx="1.5" fill={GOLD} strokeWidth="1.2" />
      <circle cx={cx} cy={cy} r="34" fill={GOLD} strokeWidth="2" />
      <circle cx={cx} cy={cy} r="30" fill="#e2c46a" strokeWidth="1" />
      <circle cx={cx} cy={cy} r="27" fill="#efe3c4" strokeWidth="1.2" />
      {Array.from({ length: 12 }, (_, i) => i * 30).map((a) => (
        <line key={a} x1={cx} y1={cy - 25} x2={cx} y2={cy - (a === 0 ? 17 : 20)} stroke={GOLD_D} strokeWidth={a === 0 ? 3 : 2} transform={`rotate(${a} ${cx} ${cy})`} />
      ))}
      {/* Aiguilles dauphine à 10 h 10 */}
      <path d={`M${cx} ${cy - 19} L${cx + 2.5} ${cy} L${cx} ${cy + 3} L${cx - 2.5} ${cy} Z`} fill={GOLD_D} strokeWidth="0.8" transform={`rotate(60 ${cx} ${cy})`} />
      <path d={`M${cx} ${cy - 14} L${cx + 2.8} ${cy} L${cx} ${cy + 3} L${cx - 2.8} ${cy} Z`} fill={GOLD_D} strokeWidth="0.8" transform={`rotate(-55 ${cx} ${cy})`} />
      {/* Trotteuse : un saut par seconde, comme le moteur pas à pas */}
      <g className="scene-seconds" style={{ transformOrigin: `${cx}px ${cy}px` }}>
        <line x1={cx} y1={cy + 5} x2={cx} y2={cy - 24} stroke="#8a2f22" strokeWidth="1.2" />
      </g>
      <circle cx={cx} cy={cy} r="2" fill={GOLD_D} strokeWidth="0.6" />
      {/* Fond de vitrine : bagues sur un plateau */}
      <rect x="96" y="508" width="58" height="12" fill="#5a2026" strokeWidth="1.2" />
      <ellipse cx="112" cy="508" rx="7" ry="3" fill="none" stroke={GOLD} strokeWidth="2.2" />
      <ellipse cx="136" cy="508" rx="7" ry="3" fill="none" stroke="#d6d8d6" strokeWidth="2.2" />
      <circle cx="290" cy="512" r="4" fill="#f1ece0" strokeWidth="0.8" />
      <circle cx="302" cy="512" r="4" fill="#f1ece0" strokeWidth="0.8" />
      {/* Verre : arêtes de laiton et reflets */}
      <rect x="76" y="236" width="248" height="288" fill="#cfe4de" opacity="0.1" stroke="#a8915a" strokeWidth="4" />
      <path d="M92 250 L120 250 L92 300 Z M290 360 L312 330 L312 380 L290 410 Z" fill="#ffffff" opacity="0.25" stroke="none" />
      {/* Chapiteau lumineux */}
      <rect x="64" y="204" width="272" height="32" fill={TEAK_D} strokeWidth="2.5" />
      <rect x="100" y="232" width="200" height="5" fill="#fff2c8" stroke="none" />
    </g>
  )
}

/**
 * Coffret laqué pour les colliers, posé sur le comptoir : laque noire au décor de vagues
 * dorées, intérieur de velours rouge, collier de perles qui déborde. Au bord du couvercle et sur
 * la façade, les deux pièces du fermoir aimanté (petit disque sombre de l'aimant).
 */
export function Coffret() {
  const pearls = Array.from({ length: 17 }, (_, i) => i / 16)
  return (
    <g>
      <ellipse cx="680" cy="686" rx="74" ry="5" fill="#1c1916" opacity="0.25" stroke="none" />
      {/* Couvercle ouvert, basculé en arrière : on en voit la doublure */}
      <path d="M622 624 L738 624 L726 588 L634 588 Z" fill="#2a1714" strokeWidth="2" />
      <path d="M630 620 L730 620 L721 594 L639 594 Z" fill="#8e2a22" strokeWidth="1.2" />
      <rect x="674" y="619" width="12" height="7" fill={GOLD} strokeWidth="1" />
      {/* Caisse laquée */}
      <path d="M616 632 L744 632 L736 622 L624 622 Z" fill="#7a2420" strokeWidth="1.6" />
      <rect x="616" y="632" width="128" height="52" fill="#2a1714" strokeWidth="2" />
      <path d="M624 666 q12 -9 24 0 t24 0 t24 0 t24 0 t24 0" fill="none" stroke={GOLD} strokeWidth="1.6" />
      <path d="M624 674 q12 -9 24 0 t24 0 t24 0 t24 0 t24 0" fill="none" stroke={GOLD} strokeWidth="1" strokeOpacity="0.6" />
      {/* Fermoir aimanté */}
      <rect x="671" y="632" width="18" height="11" fill={GOLD} strokeWidth="1.2" />
      <circle cx="680" cy="637.5" r="3.2" fill="#4a4a4e" strokeWidth="0.8" />
      {/* Collier de perles qui déborde de l'écrin */}
      {pearls.map((t) => {
        const x = 640 + t * 60
        const y = 628 + Math.sin(t * Math.PI) * 40
        return <circle key={t} cx={x} cy={y} r="3.4" fill="#f1ece0" strokeWidth="0.9" />
      })}
    </g>
  )
}

/**
 * La montre du client sur le tapis de service : boîtier d'acier à cadran transparent, où l'on
 * voit le diapason (deux branches), ses deux bobines de cuivre et le circuit, comme sur les
 * montres à diapason du début des années 1960. Générique : aucune inscription. À côté, la pile
 * bouton neuve et un ouvre-boîte.
 */
export function AccutronMat() {
  const cx = 850
  const cy = 626
  return (
    <g>
      <path d="M788 686 L912 686 L904 662 L796 662 Z" fill="#3f6e5e" strokeWidth="2" />
      <path d="M796 666 L904 666" stroke="#5d8a78" strokeWidth="1.2" />
      <ellipse cx={cx} cy="668" rx="28" ry="10" fill="#5a4a3a" strokeWidth="1.6" />
      {/* Bracelet d'acier à maillons */}
      <rect x="836" y="582" width="28" height="18" fill="#a9adad" strokeWidth="1.4" />
      <rect x="836" y="652" width="28" height="18" fill="#a9adad" strokeWidth="1.4" />
      {[588, 594, 658, 664].map((v) => (
        <line key={v} x1="836" y1={v} x2="864" y2={v} strokeWidth="0.8" strokeOpacity="0.6" />
      ))}
      {/* Boîtier et lunette */}
      <circle cx={cx} cy={cy} r="32" fill="#c4c7c6" strokeWidth="2" />
      <circle cx={cx} cy={cy} r="28" fill="#e1e3e1" strokeWidth="1" />
      {/* Cadran transparent : le mécanisme apparaît */}
      <circle cx={cx} cy={cy} r="25" fill="#2f3b38" strokeWidth="1.2" />
      <rect x="834" y="634" width="14" height="9" fill="#4f7a52" strokeWidth="0.8" />
      <circle cx="862" cy="640" r="4" fill={GOLD} strokeWidth="0.8" />
      <path d="M842 610 L842 634 Q850 646 858 634 L858 610" fill="none" stroke="#d9d4c2" strokeWidth="3.2" />
      <path d="M850 643 V650" stroke="#d9d4c2" strokeWidth="3" />
      <rect x="831" y="604" width="8" height="13" rx="2" fill="#b8733a" strokeWidth="0.8" />
      <rect x="861" y="604" width="8" height="13" rx="2" fill="#b8733a" strokeWidth="0.8" />
      {Array.from({ length: 12 }, (_, i) => i * 30).map((a) => (
        <line key={a} x1={cx} y1={cy - 24} x2={cx} y2={cy - 21} stroke="#f2eee2" strokeWidth="1.6" transform={`rotate(${a} ${cx} ${cy})`} />
      ))}
      <line x1={cx} y1={cy} x2={cx} y2={cy - 18} stroke="#f2eee2" strokeWidth="2" transform={`rotate(140 ${cx} ${cy})`} />
      <line x1={cx} y1={cy} x2={cx} y2={cy - 13} stroke="#f2eee2" strokeWidth="2.6" transform={`rotate(-70 ${cx} ${cy})`} />
      <circle cx={cx} cy={cy} r="2" fill="#f2eee2" strokeWidth="0.6" />
      <path d="M828 606 L842 600" stroke="#ffffff" strokeWidth="2" strokeOpacity="0.35" />
      {/* Pile bouton neuve et ouvre-boîte */}
      <ellipse cx="808" cy="676" rx="9" ry="3.6" fill="#c4c7c6" strokeWidth="1.2" />
      <path d="M882 680 L908 672" stroke="#7d8287" strokeWidth="3" />
      <path d="M882 680 L890 677" stroke="#3a2a1e" strokeWidth="4" />
    </g>
  )
}

/**
 * Le registre des démonstrations de Shōta, ouvert sur le comptoir, un crayon en travers, et
 * juste derrière à droite le tourne-disque : socle de teck, plateau qui tourne (33 tours par
 * minute, environ 1,8 s par tour), bras de lecture posé.
 */
export function RegistreEtPlatine() {
  return (
    <g>
      {/* Tourne-disque, derrière le registre */}
      <path d="M1046 632 L1150 632 L1142 616 L1054 616 Z" fill={TEAK_L} strokeWidth="1.6" />
      <rect x="1046" y="632" width="104" height="20" fill={TEAK} strokeWidth="1.8" />
      <circle cx="1060" cy="642" r="3.5" fill="#d9d4c2" strokeWidth="0.8" />
      <ellipse cx="1092" cy="625" rx="40" ry="9" fill="#2a2a2a" strokeWidth="1.4" />
      <g transform="translate(1092 624) scale(1 0.22)">
        <g className="scene-turntable">
          <circle r="38" fill="#1b1a1a" stroke="none" />
          <circle r="31" fill="none" stroke="#3a3838" strokeWidth="2" />
          <circle r="24" fill="none" stroke="#3a3838" strokeWidth="2" />
          <circle r="12" fill={ORANGE} stroke="none" />
          <rect x="4" y="-3" width="7" height="6" fill={IVORY} stroke="none" />
          <path d="M-30 -14 A33 33 0 0 1 -6 -32" fill="none" stroke="#7a7878" strokeWidth="3" />
        </g>
      </g>
      <circle cx="1138" cy="620" r="4" fill="#a9adad" strokeWidth="1" />
      <path d="M1138 620 L1116 626 L1108 624" fill="none" stroke="#c4c7c6" strokeWidth="2.2" />
      {/* Registre ouvert : couverture sarcelle, pages lignées, heures notées au crayon */}
      <path d="M963 690 L1107 690 L1095 644 L1036 641 L975 645 Z" fill={TEAL} strokeWidth="1.8" />
      <path d="M967 686 L1034 686 L1036 640 L978 642 Z" fill="#f2ecd9" strokeWidth="1.4" />
      <path d="M1034 686 L1104 686 L1092 642 L1036 640 Z" fill="#f2ecd9" strokeWidth="1.4" />
      {[650, 658, 666, 674, 682].map((v) => (
        <path key={v} d={`M${976 - (v - 650) * 0.25} ${v} L1032 ${v} M1038 ${v} L${1094 + (v - 650) * 0.25} ${v}`} stroke="#8fa8b0" strokeWidth="0.8" />
      ))}
      <g fill="#3a3a44" stroke="none" fontFamily="'IBM Plex Mono', 'Courier New', monospace" fontSize="6.5">
        <text x="979" y="656">10:00</text>
        <text x="978" y="664">14:00</text>
        <text x="977" y="672">17:00</text>
      </g>
      <path d="M1000 654 q6 -3 12 0 t12 0 M1000 662 q6 -3 12 0 t12 0 M1000 670 q6 -3 12 0 t10 0 M1042 654 q8 -3 16 0 t14 0 M1042 662 q8 -3 16 0" fill="none" stroke="#3a3a44" strokeWidth="0.9" />
      <path d="M1050 682 L1094 666" stroke={OCHRE} strokeWidth="3.4" />
      <path d="M1094 666 L1100 664" stroke="#3a3a44" strokeWidth="2" />
    </g>
  )
}

/**
 * Le télégramme de la rédaction, épinglé au mur : formulaire de télégramme international à
 * bandes de texte collées, en capitales sans accents comme le voulait le télégraphe.
 */
export function Telegramme() {
  return (
    <g transform="rotate(-3 1040 270)">
      <rect x="976" y="198" width="132" height="152" fill="#1c1916" opacity="0.18" stroke="none" />
      <rect x="972" y="194" width="132" height="152" fill="#ece6d0" strokeWidth="1.8" />
      <rect x="980" y="202" width="116" height="34" fill="none" stroke="#a8322a" strokeWidth="1.2" />
      <text x="1038" y="220" textAnchor="middle" fontSize="14" fill="#a8322a" stroke="none" fontFamily="'Hiragino Mincho ProN', 'Yu Mincho', 'MS Mincho', serif">
        国際電報
      </text>
      <text x="1038" y="232" textAnchor="middle" fontSize="8" letterSpacing="2" fill="#a8322a" stroke="none" fontFamily="'IBM Plex Mono', 'Courier New', monospace">
        TELEGRAM
      </text>
      <path d="M980 246 H1096 M980 256 H1096" stroke="#a8322a" strokeWidth="0.7" strokeOpacity="0.6" />
      {[
        [268, 'CURIOSITE DE'],
        [284, 'LABORATOIRE OU'],
        [300, 'REVOLUTION ? REPONSE'],
        [316, 'AVANT FOIRE DE BALE'],
        [332, 'LE REDACTEUR'],
      ].map(([y, t]) => (
        <g key={y}>
          <rect x="982" y={Number(y) - 9} width="112" height="12" fill="#f8f4e6" strokeWidth="0.6" strokeOpacity="0.5" />
          <text x="986" y={Number(y)} fontSize="7.6" fill="#2b2824" stroke="none" fontFamily="'IBM Plex Mono', 'Courier New', monospace">
            {t}
          </text>
        </g>
      ))}
      <circle cx="1038" cy="198" r="5" fill="#a8322a" strokeWidth="1.2" />
    </g>
  )
}

/**
 * Pendule murale électrique de la boutique (cadran épuré, index bâtons) : un peu plus de six
 * heures du soir. La trotteuse avance par sauts d'une seconde.
 */
export function HorlogeMurale({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={TEAK_D} strokeWidth="2.4" />
      <circle cx={cx} cy={cy} r={r - 8} fill={IVORY} strokeWidth="1.4" />
      {Array.from({ length: 12 }, (_, i) => i * 30).map((a) => (
        <line key={a} x1={cx} y1={cy - r + 13} x2={cx} y2={cy - r + (a % 90 === 0 ? 26 : 21)} strokeWidth={a % 90 === 0 ? 4 : 2.4} transform={`rotate(${a} ${cx} ${cy})`} />
      ))}
      <line x1={cx} y1={cy + 6} x2={cx} y2={cy - r * 0.48} strokeWidth="5" transform={`rotate(186 ${cx} ${cy})`} />
      <line x1={cx} y1={cy + 8} x2={cx} y2={cy - r * 0.72} strokeWidth="3.4" transform={`rotate(72 ${cx} ${cy})`} />
      <g className="scene-seconds" style={{ transformOrigin: `${cx}px ${cy}px` }}>
        <line x1={cx} y1={cy + 12} x2={cx} y2={cy - r + 12} stroke={ORANGE} strokeWidth="1.6" />
      </g>
      <circle cx={cx} cy={cy} r="3.5" fill={ORANGE} strokeWidth="1" />
    </g>
  )
}

/** Pochettes de disques exposées au mur, à motifs graphiques sans titre. */
export function MurDisques() {
  const sleeves: readonly (readonly [number, number, number])[] = [
    [1384, 128, 0],
    [1452, 128, 1],
    [1520, 128, 2],
    [1384, 228, 3],
    [1452, 228, 4],
    [1520, 228, 5],
  ]
  return (
    <g>
      <text x="1484" y="108" textAnchor="middle" fontSize="17" fill={TEAL} stroke="none" letterSpacing="3" fontFamily="'Hiragino Kaku Gothic ProN', 'Yu Gothic', 'Meiryo', sans-serif" fontWeight="700">
        レコード
      </text>
      {sleeves.map(([x, y, k]) => (
        <g key={k}>
          <rect x={x} y={y} width="58" height="58" fill={[TEAL, OCHRE, ORANGE, '#d9cdb0', '#3d4a5a', '#8a9a6a'][k]} strokeWidth="1.6" />
          {k === 0 && <circle cx={x + 29} cy={y + 29} r="16" fill={OCHRE} stroke="none" />}
          {k === 1 && <path d={`M${x} ${y + 40} L${x + 58} ${y + 18} L${x + 58} ${y + 30} L${x} ${y + 52} Z`} fill={ORANGE} stroke="none" />}
          {k === 2 && <rect x={x + 10} y={y + 10} width="38" height="38" fill="none" stroke={IVORY} strokeWidth="4" />}
          {k === 3 && <path d={`M${x + 8} ${y + 44} Q${x + 29} ${y + 4} ${x + 50} ${y + 44}`} fill="none" stroke={TEAL} strokeWidth="6" />}
          {k === 4 && [14, 24, 34, 44].map((d) => <line key={d} x1={x + 6} y1={y + d} x2={x + 52} y2={y + d} stroke={OCHRE} strokeWidth="3" />)}
          {k === 5 && <circle cx={x + 22} cy={y + 34} r="12" fill={IVORY} stroke="none" />}
        </g>
      ))}
      <rect x="1376" y="186" width="208" height="8" fill={TEAK_L} strokeWidth="1.6" />
      <rect x="1376" y="286" width="208" height="8" fill={TEAK_L} strokeWidth="1.6" />
    </g>
  )
}

/**
 * La grande enceinte de teck, haute comme un enfant, sur pieds fuselés : toile tissée claire,
 * derrière laquelle on devine le grand haut-parleur (et donc son aimant) et le tweeter.
 */
export function Enceinte() {
  return (
    <g>
      <defs>
        <pattern id="qz-bo-weave" width="5" height="5" patternUnits="userSpaceOnUse">
          <path d="M0 2.5 H5 M2.5 0 V5" stroke="#7a6a48" strokeWidth="0.7" opacity="0.35" />
        </pattern>
      </defs>
      <ellipse cx="1471" cy="816" rx="92" ry="9" fill="#1c1916" opacity="0.25" stroke="none" />
      <path d="M1410 790 L1418 816 L1426 816 L1428 790 Z M1514 790 L1516 816 L1524 816 L1532 790 Z" fill={TEAK_D} strokeWidth="2" />
      <path d="M1396 318 L1546 318 L1538 304 L1404 304 Z" fill={TEAK_L} strokeWidth="2" />
      <rect x="1396" y="318" width="150" height="474" fill={TEAK} strokeWidth="2.6" />
      <rect x="1412" y="334" width="118" height="420" fill="#bba67a" strokeWidth="1.8" />
      <rect x="1412" y="334" width="118" height="420" fill="url(#qz-bo-weave)" stroke="none" />
      <circle cx="1471" cy="392" r="16" fill="none" strokeWidth="2" strokeOpacity="0.2" />
      <circle cx="1471" cy="520" r="48" fill="none" strokeWidth="2.4" strokeOpacity="0.2" />
      <circle cx="1471" cy="520" r="20" fill="#7a6a48" opacity="0.15" strokeWidth="2" strokeOpacity="0.2" />
      <rect x="1424" y="640" width="94" height="22" rx="10" fill="none" strokeWidth="2" strokeOpacity="0.16" />
      <rect x="1459" y="770" width="24" height="7" fill={GOLD} strokeWidth="1" />
      <path d="M1530 334 V754 L1546 770 V318 Z" fill={TEAK_D} opacity="0.4" stroke="none" />
    </g>
  )
}
