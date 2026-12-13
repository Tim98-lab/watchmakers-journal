import type { ReactNode } from 'react'
import type { Mood } from '../../engine/types'
import { Bust } from '../../scenes/Bust'
import { Brows, Eyes, Mouth } from '../../scenes/Face'

/**
 * Portraits de dialogue de l'enquête « L'invention du tourbillon » (Paris, juin 1801).
 * Même famille que les bustes londoniens (viewBox 200 × 240, trait brun), mais palette du
 * Consulat : gris-bleu, ivoire, touches d'or. Chaque portrait préfixe ses identifiants de
 * dégradés (« por-xxx- ») pour ne pas entrer en collision avec les autres SVG de la page.
 */

/** Dessine une forme puis son symétrique par rapport à l'axe vertical du buste (x = 100). */
function Pair({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <g transform="matrix(-1 0 0 1 200 0)">{children}</g>
    </>
  )
}

/**
 * Dégradés de lavis propres à un portrait : `${p}coat` (habit, clair en haut à gauche, sombre
 * en bas à droite) et `${p}skin` (carnation, plus claire au centre du visage).
 */
function Wash({ p, coat, skin }: { p: string; coat: [string, string]; skin: [string, string] }) {
  return (
    <defs>
      <linearGradient id={`${p}coat`} x1="0.2" y1="0" x2="0.8" y2="1">
        <stop offset="0" stopColor={coat[0]} />
        <stop offset="1" stopColor={coat[1]} />
      </linearGradient>
      <radialGradient id={`${p}skin`} cx="0.45" cy="0.4" r="0.65">
        <stop offset="0" stopColor={skin[0]} />
        <stop offset="1" stopColor={skin[1]} />
      </radialGradient>
    </defs>
  )
}

/** Joues colorées, symétriques. */
function Cheeks({ x, y, rx, ry, opacity = 0.35 }: { x: number; y: number; rx: number; ry: number; opacity?: number }) {
  return (
    <Pair>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#d9785a" opacity={opacity} stroke="none" />
    </Pair>
  )
}

/**
 * Théodore Lemaire (personnage inventé) : négociant d'une cinquantaine d'années, rond et
 * rubicond, crâne dégarni, favoris gris, besicles rondes, cravate très haute, frac vert bouteille,
 * gilet chamois et chaîne de montre en or.
 */
export function LemairePortrait({ mood = 'neutre' }: { mood?: Mood }) {
  return (
    <Bust label={`Théodore Lemaire (${mood})`}>
      <Wash p="por-lem-" coat={['#4a6c58', '#22382c']} skin={['#f8d6b8', '#e9a88a']} />
      <path d="M6 240 C10 190 52 166 100 164 C148 166 190 190 194 240 Z" fill="url(#por-lem-coat)" strokeWidth="3" />
      <path d="M64 176 L100 240 L136 176 Z" fill="#dcc28a" strokeWidth="2.5" />
      {[196, 214, 232].map((y) => (
        <circle key={y} cx="100" cy={y} r="2.6" fill="#c9a24a" strokeWidth="1.2" />
      ))}
      <path d="M78 212 Q92 226 100 220 Q110 228 122 210" fill="none" stroke="#c9a24a" strokeWidth="2.4" strokeDasharray="3 1.6" />
      <circle cx="123" cy="208" r="3.5" fill="#e0bd62" strokeWidth="1.2" />
      <Pair>
        <path d="M58 170 L76 176 L94 226 L70 196 Z" fill="#2e4a3a" strokeWidth="2.5" />
      </Pair>
      <Pair>
        <ellipse cx="50" cy="108" rx="8" ry="12" fill="#eaa98a" strokeWidth="2.5" />
      </Pair>
      <ellipse cx="100" cy="102" rx="50" ry="54" fill="url(#por-lem-skin)" strokeWidth="3.5" />
      <ellipse cx="88" cy="62" rx="14" ry="6" fill="#ffffff" opacity="0.45" stroke="none" transform="rotate(-18 88 62)" />
      <path d="M80 70 Q100 64 120 70 M84 78 Q100 73 116 78" fill="none" strokeWidth="1.5" strokeOpacity="0.4" />
      <Cheeks x={70} y={124} rx={15} ry={10} opacity={0.5} />
      {/* Cheveux gris sur les tempes et favoris épais */}
      <Pair>
        <path d="M54 118 Q40 100 46 84 Q52 70 66 72 Q58 82 60 96 Q58 104 62 112 Q58 126 62 142 Q50 138 54 118 Z" fill="#cfcac0" strokeWidth="2.5" />
        <path d="M58 84 Q54 74 62 70 M52 96 Q48 88 52 80" fill="none" strokeWidth="1.5" strokeOpacity="0.6" />
      </Pair>
      <g color="#f3c8a8">
        <Eyes left={80} right={120} y={100} size={7} mood={mood} />
      </g>
      {/* Besicles rondes */}
      <g fill="#dfe8ee" fillOpacity="0.2" stroke="#a8843e" strokeWidth="2.5">
        <circle cx="80" cy="100" r="12" />
        <circle cx="120" cy="100" r="12" />
      </g>
      <path d="M92 99 Q100 94 108 99 M68 98 L52 94 M132 98 L148 94" fill="none" stroke="#a8843e" strokeWidth="2.2" />
      <Brows left={80} right={120} y={82} width={22} thickness={5} color="#a49e94" mood={mood} />
      <circle cx="100" cy="120" r="9.5" fill="#e8937a" strokeWidth="3" />
      <circle cx="97" cy="117" r="2.8" fill="#ffffff" opacity="0.6" stroke="none" />
      <Mouth x={100} y={138} width={22} mood={mood} lip="#8a3a30" />
      {/* Cravate très haute qui engloutit le menton */}
      <path d="M56 140 Q100 170 144 140 L142 184 Q100 198 58 184 Z" fill="#fbf8f0" strokeWidth="3" />
      <path d="M66 156 Q100 176 134 156 M64 170 Q100 188 136 170" fill="none" strokeWidth="1.5" strokeOpacity="0.45" />
      <path d="M90 180 L100 172 L110 180 L100 190 Z" fill="#f1ece0" strokeWidth="2" />
    </Bust>
  )
}

/** Baptiste (personnage inventé) : valet d'une vingtaine d'années, maigre et inquiet, livrée gris-bleu à boutons de laiton, gilet rayé rouge et blanc. */
export function BaptistePortrait({ mood = 'neutre' }: { mood?: Mood }) {
  return (
    <Bust label={`Baptiste (${mood})`}>
      <Wash p="por-bap-" coat={['#8a9bae', '#55657a']} skin={['#f6dcc0', '#e5b896']} />
      <defs>
        <pattern id="por-bap-stripe" width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" fill="#f6f1e4" stroke="none" />
          <rect width="4" height="8" fill="#b4413a" stroke="none" />
        </pattern>
      </defs>
      <path d="M26 240 C32 196 62 178 100 176 C138 178 168 196 174 240 Z" fill="url(#por-bap-coat)" strokeWidth="3" />
      <path d="M76 180 L100 240 L124 180 Z" fill="url(#por-bap-stripe)" strokeWidth="2.5" />
      <Pair>
        <path d="M66 178 L80 182 L98 238 L72 204 Z" fill="#6a7a8e" strokeWidth="2.5" />
        {[196, 214].map((y) => (
          <circle key={y} cx={72 + (y - 196) * 0.3} cy={y + 8} r="3.6" fill="#d4ad5a" strokeWidth="1.5" />
        ))}
      </Pair>
      <path d="M88 140 h24 v38 h-24 Z" fill="#ecc7a4" strokeWidth="3" />
      <path d="M84 170 Q100 182 116 170 L112 188 Q100 194 88 188 Z" fill="#f6f1e4" strokeWidth="2.5" />
      <Pair>
        <ellipse cx="62" cy="108" rx="9" ry="13" fill="#eec2a0" strokeWidth="2.5" />
        <path d="M60 102 Q56 108 60 114" fill="none" strokeWidth="1.5" strokeOpacity="0.6" />
      </Pair>
      <ellipse cx="100" cy="104" rx="38" ry="50" fill="url(#por-bap-skin)" strokeWidth="3.5" />
      <Cheeks x={78} y={124} rx={9} ry={6} opacity={0.3} />
      {/* Cheveux bruns coupés court */}
      <path d="M60 98 Q54 48 100 44 Q146 48 140 98 Q138 76 126 66 Q112 76 100 66 Q88 78 74 66 Q62 76 60 98 Z" fill="#6a4a30" strokeWidth="3" />
      <path d="M82 54 Q90 50 96 58 M106 52 Q116 50 122 58" fill="none" strokeWidth="1.5" strokeOpacity="0.5" />
      <g color="#f0cfae">
        <Eyes left={84} right={116} y={102} size={7.5} mood={mood} />
      </g>
      <Brows left={84} right={116} y={86} width={20} thickness={4} color="#5a3a22" mood={mood === 'neutre' ? 'pensif' : mood} />
      <path d="M100 104 L107 124 L98 126" fill="none" strokeWidth="3" />
      <Mouth x={100} y={140} width={18} mood={mood} />
      {/* Goutte de sueur : le valet se sait soupçonné */}
      {mood !== 'sourire' && <path d="M140 66 Q134 76 136 80 Q140 84 144 80 Q146 76 140 66 Z" fill="#d6e6ee" strokeWidth="1.8" />}
    </Bust>
  )
}

/** Jacob Siffert (personnage inventé) : horloger d'une quarantaine d'années, beau parleur, cheveux noirs bouclés « à la Titus », habit moutarde, cravate lâche, loupe pendue à un cordon. */
export function SiffertPortrait({ mood = 'neutre' }: { mood?: Mood }) {
  return (
    <Bust label={`Jacob Siffert (${mood})`}>
      <Wash p="por-sif-" coat={['#d4a842', '#94701e']} skin={['#f4d4b2', '#e2b08c']} />
      <path d="M14 240 C20 192 56 172 100 170 C144 172 180 192 186 240 Z" fill="url(#por-sif-coat)" strokeWidth="3" />
      <path d="M70 176 L100 240 L130 176 Z" fill="#ece4cc" strokeWidth="2.5" />
      <Pair>
        <path d="M60 172 L78 176 L98 236 L68 202 Z" fill="#a8822a" strokeWidth="2.5" />
      </Pair>
      <path d="M88 138 h24 v34 h-24 Z" fill="#e8bf98" strokeWidth="3" />
      {/* Cravate lâche et bouffante */}
      <path d="M68 164 Q100 150 132 164 Q144 182 120 190 Q132 206 114 216 L100 196 L86 216 Q68 206 80 190 Q56 182 68 164 Z" fill="#fbf6ea" strokeWidth="2.5" />
      <path d="M80 172 Q90 184 100 180 Q110 184 120 172 M92 198 L100 188 L108 198" fill="none" strokeWidth="1.5" strokeOpacity="0.5" />
      {/* Loupe d'horloger au bout d'un cordon noir */}
      <path d="M78 176 Q70 204 86 222" fill="none" stroke="#2a2226" strokeWidth="1.8" />
      <rect x="80" y="218" width="18" height="14" rx="5" fill="#3a3034" strokeWidth="2" transform="rotate(-14 89 225)" />
      <ellipse cx="90" cy="224" rx="5" ry="4" fill="#a8bccd" strokeWidth="1.2" />
      <Pair>
        <ellipse cx="58" cy="106" rx="8" ry="12" fill="#e6b994" strokeWidth="2.5" />
      </Pair>
      <path d="M56 100 Q50 46 100 40 Q150 46 144 100 Q140 80 130 72 Q100 62 70 72 Q60 80 56 100 Z" fill="#2c2428" strokeWidth="3" />
      <ellipse cx="100" cy="102" rx="42" ry="52" fill="url(#por-sif-skin)" strokeWidth="3.5" />
      <Cheeks x={76} y={124} rx={11} ry={7} />
      {/* Boucles courtes « à la Titus » et favoris */}
      <g fill="#2c2428" strokeWidth="2.2">
        {[[62, 80, 10], [68, 62, 10], [84, 50, 11], [102, 46, 11], [120, 50, 11], [134, 62, 10], [140, 80, 10], [78, 68, 8], [94, 64, 8], [110, 64, 8], [124, 70, 8]].map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
        ))}
      </g>
      <Pair>
        <path d="M58 92 L58 122 Q62 126 66 120 L64 92 Z" fill="#2c2428" strokeWidth="2" />
      </Pair>
      <g color="#efc9a5">
        <Eyes left={82} right={118} y={100} size={7} mood={mood} lidded />
      </g>
      <Brows left={82} right={118} y={84} width={22} thickness={4} color="#2c2428" mood={mood} arched />
      {/* Nez pointu */}
      <path d="M100 98 L116 128 L98 130" fill="#e6b994" strokeWidth="3" />
      <Mouth x={100} y={144} width={26} mood={mood} />
    </Bust>
  )
}

/**
 * Abraham-Louis Breguet (historique, 54 ans en 1801) : interprétation caricaturale d'après le
 * portrait conservé (domaine public) : front haut et dégarni, cheveux gris bouclés sur les tempes,
 * long nez, paupières un peu lourdes, regard calme ; habit brun sombre à haut col, cravate blanche.
 */
export function BreguetPortrait({ mood = 'neutre' }: { mood?: Mood }) {
  return (
    <Bust label={`Abraham-Louis Breguet (${mood})`}>
      <Wash p="por-bre-" coat={['#5e3e2e', '#2c1c14']} skin={['#f8dcbc', '#e8b892']} />
      <path d="M14 240 C20 192 56 172 100 170 C144 172 180 192 186 240 Z" fill="url(#por-bre-coat)" strokeWidth="3" />
      <path d="M74 180 L100 240 L126 180 Z" fill="#3a4a62" strokeWidth="2.5" />
      {/* Col haut rabattu de l'habit */}
      <Pair>
        <path d="M58 148 Q52 170 62 196 L86 180 L80 150 Z" fill="#4a3022" strokeWidth="2.5" />
      </Pair>
      <path d="M86 136 h28 v36 h-28 Z" fill="#ecc6a2" strokeWidth="3" />
      {/* Cheveux gris tirés en arrière : la couronne reste nue */}
      <path d="M60 132 Q44 90 60 62 Q68 52 80 50 L120 50 Q132 52 140 62 Q156 90 140 132 Z" fill="#c8c4bc" strokeWidth="3" />
      <Pair>
        <ellipse cx="62" cy="108" rx="7" ry="11" fill="#eab894" strokeWidth="2.5" />
      </Pair>
      <ellipse cx="100" cy="100" rx="40" ry="58" fill="url(#por-bre-skin)" strokeWidth="3.5" />
      <ellipse cx="92" cy="58" rx="12" ry="6" fill="#ffffff" opacity="0.4" stroke="none" transform="rotate(-12 92 58)" />
      <path d="M84 70 Q100 66 116 70" fill="none" strokeWidth="1.4" strokeOpacity="0.35" />
      <path d="M74 132 Q78 148 90 154 M126 132 Q122 148 110 154" fill="none" strokeWidth="1.8" strokeOpacity="0.45" />
      <Cheeks x={76} y={124} rx={10} ry={7} opacity={0.3} />
      <Pair>
        <path d="M70 68 Q58 62 54 74 Q44 80 50 92 Q40 102 50 110 Q44 122 56 126 Q58 136 68 132 Q62 120 66 108 Q62 96 68 86 Q64 76 70 68 Z" fill="#d6d2ca" strokeWidth="2.2" />
        <path d="M56 80 Q60 84 58 90 M52 100 Q57 103 56 108 M56 118 Q60 120 60 125" fill="none" strokeWidth="1.4" strokeOpacity="0.55" />
      </Pair>
      <g color="#f2cba8">
        <Eyes left={84} right={116} y={98} size={6.5} mood={mood} lidded />
      </g>
      <path d="M78 106 Q84 109 90 106 M110 106 Q116 109 122 106" fill="none" strokeWidth="1.3" strokeOpacity="0.4" />
      <Brows left={84} right={116} y={85} width={20} thickness={3.5} color="#8a7a68" mood={mood} />
      {/* Long nez */}
      <path d="M100 96 Q99 122 93 131 Q100 137 108 131" fill="#e8b892" strokeWidth="3" />
      <Mouth x={100} y={146} width={18} mood={mood} lip="#8a4a3a" />
      {/* Haute cravate blanche */}
      <path d="M76 154 Q100 172 124 154 L126 182 Q112 188 104 186 L100 198 L96 186 Q88 188 74 182 Z" fill="#fbf8f0" strokeWidth="2.5" />
      <path d="M82 166 Q100 178 118 166" fill="none" strokeWidth="1.4" strokeOpacity="0.45" />
    </Bust>
  )
}

/** Antoine-Louis Breguet (historique, 25 ans en 1801) : interprétation ; jeune homme vif, boucles brunes « à la Titus », favoris, habit brun, bretelle du tablier d'atelier. */
export function AntoinePortrait({ mood = 'neutre' }: { mood?: Mood }) {
  return (
    <Bust label={`Antoine-Louis Breguet (${mood})`}>
      <Wash p="por-ant-" coat={['#86603e', '#4a301e']} skin={['#f6d8b8', '#e4b28c']} />
      <path d="M16 240 C22 192 58 172 100 170 C142 172 178 192 184 240 Z" fill="url(#por-ant-coat)" strokeWidth="3" />
      <path d="M70 178 L100 240 L130 178 Z" fill="#f2ecdc" strokeWidth="2.5" />
      {/* Bavette et bretelles du tablier de cuir */}
      <path d="M72 210 L128 210 L134 240 L66 240 Z" fill="#9a6a40" strokeWidth="2.5" />
      <Pair>
        <path d="M86 160 Q78 184 76 212" fill="none" stroke="#7a4e2c" strokeWidth="6" />
        <path d="M60 172 L76 176 L84 210 L66 196 Z" fill="#6a462c" strokeWidth="2.5" />
      </Pair>
      <path d="M88 138 h24 v34 h-24 Z" fill="#e8bf98" strokeWidth="3" />
      <path d="M82 166 Q100 180 118 166 L114 184 Q100 190 86 184 Z" fill="#fbf8f0" strokeWidth="2.5" />
      <Pair>
        <ellipse cx="58" cy="106" rx="8" ry="12" fill="#e6b994" strokeWidth="2.5" />
      </Pair>
      <path d="M56 100 Q50 46 100 40 Q150 46 144 100 Q140 80 130 72 Q100 62 70 72 Q60 80 56 100 Z" fill="#4a3426" strokeWidth="3" />
      <ellipse cx="100" cy="104" rx="42" ry="52" fill="url(#por-ant-skin)" strokeWidth="3.5" />
      <Cheeks x={74} y={126} rx={11} ry={7} opacity={0.4} />
      {/* Boucles en désordre et longs favoris */}
      <g fill="#4a3426" strokeWidth="2.2">
        {[[60, 84, 10], [64, 64, 11], [80, 50, 11], [98, 44, 12], [118, 48, 11], [134, 60, 11], [141, 80, 10], [76, 70, 8], [92, 62, 9], [108, 66, 8], [122, 70, 8]].map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
        ))}
      </g>
      <Pair>
        <path d="M57 92 L56 132 Q62 140 68 130 L64 92 Z" fill="#4a3426" strokeWidth="2" />
      </Pair>
      <g color="#efcaa6">
        <Eyes left={82} right={118} y={102} size={8.5} mood={mood} />
      </g>
      <Brows left={82} right={118} y={84} width={24} thickness={5.5} color="#3e2a1e" mood={mood} />
      <path d="M100 102 L110 125 L98 128" fill="none" strokeWidth="3" />
      <Mouth x={100} y={143} width={22} mood={mood} />
    </Bust>
  )
}

/** Le commis des brevets (personnage inventé) : fonctionnaire maigre et jaunâtre, chauve à couronne brune, plume derrière l'oreille, habit gris, cocarde tricolore. */
export function CommisPortrait({ mood = 'neutre' }: { mood?: Mood }) {
  return (
    <Bust label={`Le commis des brevets (${mood})`}>
      <Wash p="por-com-" coat={['#8e9296', '#585c62']} skin={['#efdcae', '#d6bd88']} />
      <path d="M24 240 C30 194 62 176 100 174 C138 176 170 194 176 240 Z" fill="url(#por-com-coat)" strokeWidth="3" />
      <path d="M76 180 L100 240 L124 180 Z" fill="#6c6a64" strokeWidth="2.5" />
      <Pair>
        <path d="M64 176 L80 180 L96 236 L72 204 Z" fill="#74787e" strokeWidth="2.5" />
      </Pair>
      {/* Cocarde tricolore : rouge à l'extérieur, blanc, bleu au centre */}
      <circle cx="126" cy="206" r="9" fill="#b0362e" strokeWidth="1.8" />
      <circle cx="126" cy="206" r="6" fill="#f4f0e6" stroke="none" />
      <circle cx="126" cy="206" r="3" fill="#2f4c8a" stroke="none" />
      <path d="M90 140 h20 v38 h-20 Z" fill="#dcc596" strokeWidth="3" />
      <path d="M84 172 Q100 184 116 172 L112 188 Q100 192 88 188 Z" fill="#f4efe2" strokeWidth="2.5" />
      {/* Couronne de cheveux bruns sur la nuque */}
      <path d="M62 130 Q50 98 58 76 L142 76 Q150 98 138 130 Z" fill="#3e3028" strokeWidth="3" />
      {/* Plume d'oie glissée derrière l'oreille */}
      <path d="M140 118 Q158 72 182 26 Q178 62 150 116 Z" fill="#f1ece0" strokeWidth="2" />
      <path d="M144 118 Q162 74 182 26" fill="none" strokeWidth="1.3" strokeOpacity="0.6" />
      <Pair>
        <ellipse cx="62" cy="106" rx="7" ry="11" fill="#dcc596" strokeWidth="2.5" />
      </Pair>
      <ellipse cx="100" cy="102" rx="38" ry="54" fill="url(#por-com-skin)" strokeWidth="3.5" />
      <ellipse cx="92" cy="60" rx="11" ry="5" fill="#ffffff" opacity="0.4" stroke="none" transform="rotate(-14 92 60)" />
      <path d="M74 122 Q78 136 82 142 M126 122 Q122 136 118 142" fill="none" strokeWidth="1.6" strokeOpacity="0.45" />
      <Pair>
        <path d="M60 80 Q54 100 60 122 L66 118 Q62 100 66 82 Z" fill="#3e3028" strokeWidth="2" />
      </Pair>
      <g color="#e8d3a2">
        <Eyes left={84} right={116} y={100} size={6.5} mood={mood} lidded />
      </g>
      <Brows left={84} right={116} y={86} width={18} thickness={3.5} color="#3e3028" mood={mood} />
      <path d="M100 98 L107 128 L96 130" fill="none" strokeWidth="3" />
      <Mouth x={100} y={144} width={16} mood={mood} lip="#7a4a3a" />
    </Bust>
  )
}

/**
 * Ferdinand Berthoud (historique, 74 ans en 1801) : interprétation ; vieillard grave, cheveux
 * poudrés à l'ancienne mode, roulés sur les tempes et noués en queue, bajoues, habit bleu sombre
 * de coupe ancienne, jabot de dentelle.
 */
export function BerthoudPortrait({ mood = 'neutre' }: { mood?: Mood }) {
  return (
    <Bust label={`Ferdinand Berthoud (${mood})`}>
      <Wash p="por-ber-" coat={['#3e5278', '#1e2a44']} skin={['#f6d8bc', '#e2ae8e']} />
      <path d="M16 240 C22 192 58 172 100 170 C142 172 178 192 184 240 Z" fill="url(#por-ber-coat)" strokeWidth="3" />
      <path d="M70 176 L100 236 L130 176" fill="none" stroke="#18223a" strokeWidth="3" />
      {[184, 204, 224].map((y) => (
        <circle key={y} cx="120" cy={y} r="4" fill="#c9a45c" strokeWidth="1.5" />
      ))}
      {/* Ruban de la queue, visible derrière la nuque */}
      <path d="M118 150 L140 160 L132 168 Z M118 150 L136 140 L140 152 Z" fill="#2a2428" strokeWidth="2" />
      {/* Perruque poudrée, vue de face */}
      <path d="M44 98 Q40 38 100 30 Q160 38 156 98 L148 146 L52 146 Z" fill="#ece9e2" strokeWidth="3" />
      <path d="M88 138 h24 v36 h-24 Z" fill="#e6bc98" strokeWidth="3" />
      {/* Jabot de dentelle */}
      <path d="M82 168 Q100 180 118 168 L116 182 Q124 190 114 196 Q122 206 108 212 Q112 222 100 224 Q88 222 92 212 Q78 206 86 196 Q76 190 84 182 Z" fill="#fbf8f0" strokeWidth="2.2" />
      <path d="M92 186 Q100 192 108 186 M90 200 Q100 206 110 200 M94 214 Q100 218 106 214" fill="none" strokeWidth="1.3" strokeOpacity="0.5" />
      {/* Visage aux bajoues lourdes */}
      <path d="M56 100 Q56 52 100 50 Q144 52 144 100 Q148 140 128 156 Q100 170 72 156 Q52 140 56 100 Z" fill="url(#por-ber-skin)" strokeWidth="3.5" />
      <Pair>
        <path d="M66 128 Q68 146 84 154" fill="none" strokeWidth="2" strokeOpacity="0.5" />
        <path d="M78 112 Q84 116 90 112" fill="none" strokeWidth="1.3" strokeOpacity="0.45" />
      </Pair>
      <Cheeks x={74} y={128} rx={11} ry={8} opacity={0.4} />
      <path d="M56 86 Q56 40 100 36 Q144 40 144 86 Q136 64 100 62 Q64 64 56 86 Z" fill="#f1eee8" strokeWidth="3" />
      <path d="M70 52 Q100 42 130 52" fill="none" strokeWidth="1.4" strokeOpacity="0.4" />
      <Pair>
        {[100, 120].map((y) => (
          <ellipse key={y} cx="50" cy={y} rx="12" ry="9" fill="#ece9e2" strokeWidth="2.5" />
        ))}
      </Pair>
      <g color="#f0caa8">
        <Eyes left={82} right={118} y={102} size={7} mood={mood} lidded />
      </g>
      <Brows left={82} right={118} y={88} width={22} thickness={6} color="#cfcac0" mood={mood} />
      <path d="M100 100 Q96 124 92 132 Q100 140 109 132" fill="#e2b090" strokeWidth="3" />
      <Mouth x={100} y={148} width={20} mood={mood} lip="#8a4a3a" />
    </Bust>
  )
}
