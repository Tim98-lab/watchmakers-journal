import type { ReactNode } from 'react'
import type { Mood } from '../../engine/types'
import { Bust } from '../../scenes/Bust'
import { Brows, Eyes, Mouth } from '../../scenes/Face'

/**
 * Portraits de dialogue de l'enquête « Le temps des tranchées » (Amiens et la Somme, juin 1916).
 * Même famille que les bustes de 1761 et de 1801 (viewBox 200 × 240, trait brun), mais palette de
 * croquis d'artiste de guerre : kaki, sépia, gris, bleu marine éteint, carnations peu saturées.
 * Tous les personnages sont inventés ; les tenues suivent l'usage de 1916 sans reproduire
 * d'insigne régimentaire réel. Chaque portrait préfixe ses identifiants de dégradés (« por-xxx- »)
 * pour ne pas entrer en collision avec les autres SVG de la page.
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
 * Dégradés de lavis propres à un portrait : `${p}coat` (vêtement, clair en haut à gauche, sombre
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

/** Joues, symétriques ; teinte éteinte, accordée à la palette de 1916. */
function Cheeks({ x, y, rx, ry, opacity = 0.3, color = '#c27a62' }: { x: number; y: number; rx: number; ry: number; opacity?: number; color?: string }) {
  return (
    <Pair>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={color} opacity={opacity} stroke="none" />
    </Pair>
  )
}

/**
 * Casquette britannique à visière (modèle de service, vue de face) : calotte large, bandeau,
 * visière de cuir et insigne générique (simple ovale, aucun insigne de régiment réel).
 * `y` : haut du bandeau ; `w` : demi-largeur du bandeau.
 */
function ServiceCap({ y, w, crown, band, badge }: { y: number; w: number; crown: string; band: string; badge: string }) {
  const l = 100 - w
  const r = 100 + w
  return (
    <g>
      <path d={`M${l - 12} ${y + 2} Q${l - 10} ${y - 28} 100 ${y - 34} Q${r + 10} ${y - 28} ${r + 12} ${y + 2} Q100 ${y + 10} ${l - 12} ${y + 2} Z`} fill={crown} strokeWidth="3" />
      <path d={`M${l + 10} ${y - 18} Q100 ${y - 26} ${r - 10} ${y - 18}`} fill="none" strokeWidth="1.4" strokeOpacity="0.4" />
      <path d={`M${l} ${y + 2} L${r} ${y + 2} L${r} ${y + 16} Q100 ${y + 22} ${l} ${y + 16} Z`} fill={band} strokeWidth="2.5" />
      <path d={`M${l - 2} ${y + 14} Q100 ${y + 24} ${r + 2} ${y + 14} Q${r - 4} ${y + 27} 100 ${y + 31} Q${l + 4} ${y + 27} ${l - 2} ${y + 14} Z`} fill="#3a281a" strokeWidth="2.5" />
      <path d={`M${l + 8} ${y + 22} Q100 ${y + 30} ${r - 8} ${y + 22}`} fill="none" stroke="#7a5a3e" strokeWidth="1.5" />
      <ellipse cx="100" cy={y + 1} rx="6" ry="8" fill={badge} strokeWidth="1.8" />
      <ellipse cx="100" cy={y + 1} rx="2.8" ry="4" fill="none" strokeWidth="1.2" strokeOpacity="0.6" />
    </g>
  )
}

/**
 * Vareuse kaki de troupe (modèle de service) : col fermé, boutons de laiton, poches de poitrine
 * à rabat. `body` : contour des épaules, propre à la carrure du personnage.
 */
function OtherRanksTunic({ p, body, dark }: { p: string; body: string; dark: string }) {
  return (
    <>
      <path d={body} fill={`url(#${p}coat)`} strokeWidth="3" />
      <path d="M100 186 L100 240" fill="none" strokeWidth="2" strokeOpacity="0.6" />
      {[200, 220].map((y) => (
        <circle key={y} cx="100" cy={y} r="3.4" fill="#b09a5c" strokeWidth="1.4" />
      ))}
      <Pair>
        <path d="M54 204 L82 206 L82 218 Q68 224 54 216 Z" fill={dark} strokeWidth="2.2" />
        <circle cx="68" cy="216" r="2.8" fill="#b09a5c" strokeWidth="1.2" />
        <path d="M58 220 L58 240 M80 222 L80 240" fill="none" strokeWidth="1.6" strokeOpacity="0.45" />
      </Pair>
    </>
  )
}

/**
 * Germaine Dufresne (personnage inventé) : horlogère d'une quarantaine d'années, cheveux bruns
 * relevés en chignon, robe sombre à col montant, bretelles du tablier de travail, loupe au bout
 * d'un cordon ; regard ferme et méthodique.
 */
export function GermainePortrait({ mood = 'neutre' }: { mood?: Mood }) {
  return (
    <Bust label={`Germaine Dufresne (${mood})`}>
      <Wash p="por-ger-" coat={['#4a4a54', '#22222a']} skin={['#f0d8c0', '#d6b294']} />
      <path d="M16 240 C22 194 58 174 100 172 C142 174 178 194 184 240 Z" fill="url(#por-ger-coat)" strokeWidth="3" />
      <path d="M100 184 L100 240" fill="none" stroke="#18181e" strokeWidth="2" />
      {/* Bavette et bretelles du tablier de toile */}
      <path d="M70 204 L130 204 L136 240 L64 240 Z" fill="#c4bca8" strokeWidth="2.5" />
      <path d="M78 214 L122 214" fill="none" strokeWidth="1.4" strokeOpacity="0.4" />
      <Pair>
        <path d="M82 176 Q76 192 74 206" fill="none" stroke="#3b2414" strokeWidth="9" />
        <path d="M82 176 Q76 192 74 206" fill="none" stroke="#b4ac96" strokeWidth="6" />
      </Pair>
      {/* Cou et col montant de la robe */}
      <path d="M88 138 h24 v36 h-24 Z" fill="#e4c2a4" strokeWidth="3" />
      <path d="M82 152 Q100 160 118 152 L120 178 Q100 186 80 178 Z" fill="#2e2e38" strokeWidth="2.5" />
      <path d="M84 156 Q100 163 116 156" fill="none" stroke="#e8e2d2" strokeWidth="1.6" />
      <circle cx="100" cy="176" r="3.6" fill="#9a8a62" strokeWidth="1.4" />
      {/* Loupe d'horloger au bout d'un cordon noir */}
      <path d="M112 180 Q130 196 122 218" fill="none" stroke="#1e1a1c" strokeWidth="1.8" />
      <rect x="112" y="214" width="18" height="14" rx="5" fill="#34302e" strokeWidth="2" transform="rotate(12 121 221)" />
      <ellipse cx="121" cy="222" rx="5" ry="4" fill="#a4b2bc" strokeWidth="1.2" />
      {/* Chignon et masse des cheveux, derrière la tête */}
      <circle cx="100" cy="42" r="17" fill="#3a2c24" strokeWidth="3" />
      <path d="M88 36 Q100 30 112 38 M90 46 Q100 42 110 48" fill="none" strokeWidth="1.4" strokeOpacity="0.5" />
      <path d="M58 106 Q50 52 100 46 Q150 52 142 106 Z" fill="#3a2c24" strokeWidth="3" />
      <Pair>
        <ellipse cx="61" cy="108" rx="7.5" ry="11" fill="#e2bc9c" strokeWidth="2.5" />
      </Pair>
      <ellipse cx="100" cy="104" rx="40" ry="50" fill="url(#por-ger-skin)" strokeWidth="3.5" />
      <Cheeks x={77} y={124} rx={10} ry={6} opacity={0.25} />
      <path d="M80 128 Q78 138 84 144 M120 128 Q122 138 116 144" fill="none" strokeWidth="1.5" strokeOpacity="0.35" />
      {/* Cheveux séparés par une raie, tirés en bandeaux vers le chignon */}
      <path d="M60 104 Q56 58 100 54 Q144 58 140 104 Q136 80 120 70 Q108 64 100 66 Q92 64 80 70 Q64 80 60 104 Z" fill="#3a2c24" strokeWidth="3" />
      <path d="M100 56 L100 66 M70 76 Q82 64 96 60 M130 76 Q118 64 104 60" fill="none" stroke="#6a5444" strokeWidth="1.5" />
      <g color="#ecd0b4">
        <Eyes left={84} right={116} y={102} size={7} mood={mood} />
      </g>
      <Brows left={84} right={116} y={86} width={20} thickness={4.5} color="#3a2c24" mood={mood} />
      <path d="M100 100 L107 124 L97 126" fill="none" strokeWidth="3" />
      <Mouth x={100} y={140} width={18} mood={mood} lip="#8a4a40" />
    </Bust>
  )
}

/**
 * Edward Hale (personnage inventé) : sous-lieutenant britannique de vingt ans, mince et nerveux,
 * rasé de près ; vareuse d'officier kaki à revers ouverts sur chemise et cravate, baudrier
 * « Sam Browne » sur l'épaule droite, casquette à visière à insigne générique.
 */
export function HalePortrait({ mood = 'neutre' }: { mood?: Mood }) {
  return (
    <Bust label={`Edward Hale (${mood})`}>
      <Wash p="por-hal-" coat={['#9a9268', '#5a5436']} skin={['#f2dcc6', '#dcb89c']} />
      <path d="M24 240 C30 198 62 180 100 178 C138 180 170 198 176 240 Z" fill="url(#por-hal-coat)" strokeWidth="3" />
      {/* Chemise et cravate kaki */}
      <path d="M80 182 L100 234 L120 182 Z" fill="#b8b08c" strokeWidth="2.5" />
      <path d="M94 184 L106 184 L104 194 L96 194 Z" fill="#7a7250" strokeWidth="2" />
      <path d="M96 194 L104 194 L107 224 L100 232 L93 224 Z" fill="#847c58" strokeWidth="2" />
      <Pair>
        <path d="M66 180 L82 182 L100 234 L74 206 Z" fill="#7a7450" strokeWidth="2.5" />
        <path d="M44 212 L70 214 L70 224 Q57 229 44 222 Z" fill="#7a7450" strokeWidth="2.2" />
      </Pair>
      {/* Baudrier : la bretelle passe sur l'épaule droite et descend vers la hanche gauche */}
      <path d="M56 190 L70 182 L156 240 L136 240 Z" fill="#6a4428" strokeWidth="2.5" />
      <path d="M64 188 L146 240" fill="none" stroke="#8a6040" strokeWidth="1.4" />
      <path d="M90 140 h20 v40 h-20 Z" fill="#e6c6aa" strokeWidth="3" />
      <path d="M86 178 Q100 186 114 178" fill="none" stroke="#b8b08c" strokeWidth="4" />
      {/* Cheveux châtains, visibles sous la casquette */}
      <Pair>
        <path d="M64 86 Q60 102 64 118 L70 116 Q68 100 72 88 Z" fill="#7a5a3c" strokeWidth="2" />
        <ellipse cx="64" cy="118" rx="7.5" ry="11" fill="#e6c6aa" strokeWidth="2.5" />
      </Pair>
      <ellipse cx="100" cy="114" rx="36" ry="46" fill="url(#por-hal-skin)" strokeWidth="3.5" />
      <Cheeks x={80} y={134} rx={8} ry={5} opacity={0.3} />
      <ServiceCap y={64} w={40} crown="#948c62" band="#746c48" badge="#8c7a4c" />
      <g color="#eed4bc">
        <Eyes left={85} right={115} y={118} size={7.5} mood={mood} />
      </g>
      {/* Au repos, sourcils inquiets : le jeune officier redoute ce qu'il va apprendre */}
      <Brows left={85} right={115} y={104} width={18} thickness={3.5} color="#6a4c32" mood={mood === 'neutre' ? 'pensif' : mood} />
      <path d="M100 116 L106 136 L98 138" fill="none" strokeWidth="3" />
      <Mouth x={100} y={150} width={16} mood={mood} lip="#8a4a40" />
    </Bust>
  )
}

/**
 * M. Roussel (personnage inventé) : chef de gare d'une cinquantaine d'années, grosse moustache
 * grisonnante, tunique bleu nuit à col droit et boutons dorés, képi à galons dorés.
 */
export function RousselPortrait({ mood = 'neutre' }: { mood?: Mood }) {
  return (
    <Bust label={`M. Roussel (${mood})`}>
      <Wash p="por-rou-" coat={['#3a4254', '#191d28']} skin={['#f0d4ba', '#d8ac8c']} />
      <path d="M12 240 C18 192 56 172 100 170 C144 172 182 192 188 240 Z" fill="url(#por-rou-coat)" strokeWidth="3" />
      <path d="M100 186 L100 240" fill="none" stroke="#10131a" strokeWidth="2" />
      {[198, 216, 234].map((y) => (
        <circle key={y} cx="100" cy={y} r="3.8" fill="#c0a258" strokeWidth="1.4" />
      ))}
      <Pair>
        <path d="M50 206 L78 208 L78 218 Q64 223 50 216 Z" fill="#262c3a" strokeWidth="2.2" />
        <circle cx="64" cy="215" r="2.6" fill="#c0a258" strokeWidth="1.2" />
      </Pair>
      <path d="M88 146 h24 v30 h-24 Z" fill="#e2bc9c" strokeWidth="3" />
      {/* Col droit liseré d'or */}
      <path d="M76 168 Q100 178 124 168 L126 188 Q100 196 74 188 Z" fill="#2a3040" strokeWidth="2.5" />
      <path d="M78 184 Q100 191 122 184" fill="none" stroke="#b89a52" strokeWidth="1.6" />
      <Pair>
        <path d="M62 92 Q56 110 62 126 L68 124 Q64 108 70 94 Z" fill="#a8a29a" strokeWidth="2" />
        <ellipse cx="60" cy="116" rx="8" ry="12" fill="#e2b898" strokeWidth="2.5" />
      </Pair>
      <ellipse cx="100" cy="112" rx="42" ry="50" fill="url(#por-rou-skin)" strokeWidth="3.5" />
      <Cheeks x={76} y={132} rx={11} ry={7} opacity={0.35} />
      <path d="M78 116 Q84 120 90 116 M110 116 Q116 120 122 116" fill="none" strokeWidth="1.3" strokeOpacity="0.4" />
      {/* Képi : turban sombre, deux galons dorés, visière vernie */}
      <path d="M64 86 L68 34 Q100 26 132 34 L136 86 Z" fill="#262c3c" strokeWidth="3" />
      <path d="M68 34 Q100 42 132 34" fill="none" strokeWidth="2" />
      <path d="M66 70 Q100 76 134 70 M66 62 Q100 68 134 62" fill="none" stroke="#b89a52" strokeWidth="2.4" />
      <path d="M64 84 Q100 92 136 84" fill="none" stroke="#b89a52" strokeWidth="1.6" />
      <path d="M60 84 Q100 98 140 84 Q138 94 100 100 Q62 94 60 84 Z" fill="#16161a" strokeWidth="2.5" />
      <path d="M74 90 Q100 98 126 90" fill="none" stroke="#5a5a64" strokeWidth="1.4" />
      <g color="#ecceb2">
        <Eyes left={83} right={117} y={116} size={6.5} mood={mood} lidded={mood === 'neutre'} />
      </g>
      <Brows left={83} right={117} y={104} width={20} thickness={4.5} color="#8a847a" mood={mood} />
      <path d="M100 112 Q97 128 92 133 Q100 139 108 133" fill="#dcb090" strokeWidth="3" />
      {/* Bouche puis moustache tombante qui la recouvre en partie */}
      <Mouth x={100} y={152} width={18} mood={mood} lip="#7a4038" />
      <path d="M100 138 Q86 132 76 140 Q70 148 64 152 Q80 152 90 146 Q96 144 100 143 Q104 144 110 146 Q120 152 136 152 Q130 148 124 140 Q114 132 100 138 Z" fill="#8a8278" strokeWidth="2.2" />
      <path d="M84 140 Q80 144 76 148 M94 139 Q90 143 86 147 M106 139 Q110 143 114 147 M116 140 Q120 144 124 148" fill="none" strokeWidth="1.2" strokeOpacity="0.5" />
    </Bust>
  )
}

/**
 * Albert Pike (personnage inventé) : sergent-major de compagnie d'une cinquantaine d'années,
 * corpulent et rubicond, moustache grise hérissée ; vareuse de troupe et casquette à visière.
 */
export function PikePortrait({ mood = 'neutre' }: { mood?: Mood }) {
  return (
    <Bust label={`Albert Pike (${mood})`}>
      <Wash p="por-pik-" coat={['#8c7e58', '#544a30']} skin={['#eec6aa', '#c98c70']} />
      <OtherRanksTunic p="por-pik-" dark="#6e6242" body="M4 240 C8 190 50 168 100 166 C150 168 192 190 196 240 Z" />
      <path d="M84 146 h32 v28 h-32 Z" fill="#d49a7c" strokeWidth="3" />
      {/* Col fermé de la vareuse */}
      <path d="M72 166 Q100 178 128 166 L132 186 Q100 196 68 186 Z" fill="#7a6e4a" strokeWidth="2.5" />
      <path d="M100 176 L100 194" fill="none" strokeWidth="1.6" strokeOpacity="0.6" />
      <Pair>
        <path d="M56 94 Q50 110 56 128 L62 126 Q58 110 64 96 Z" fill="#b4b0a8" strokeWidth="2" />
        <ellipse cx="54" cy="118" rx="9" ry="13" fill="#d8967a" strokeWidth="2.5" />
      </Pair>
      {/* Visage large aux bajoues lourdes */}
      <path d="M54 110 Q54 64 100 62 Q146 64 146 110 Q150 148 128 162 Q100 174 72 162 Q50 148 54 110 Z" fill="url(#por-pik-skin)" strokeWidth="3.5" />
      <Cheeks x={72} y={134} rx={15} ry={10} opacity={0.45} color="#c46a52" />
      <Pair>
        <path d="M64 136 Q66 152 80 160" fill="none" strokeWidth="2" strokeOpacity="0.45" />
        <path d="M70 128 Q72 122 78 122" fill="none" strokeWidth="1.3" strokeOpacity="0.35" />
      </Pair>
      <ServiceCap y={62} w={48} crown="#8a7c54" band="#6a5e3e" badge="#b09a5c" />
      <g color="#e8b69a">
        <Eyes left={82} right={118} y={118} size={6.5} mood={mood} lidded />
      </g>
      <Brows left={82} right={118} y={104} width={22} thickness={6} color="#9c968c" mood={mood} />
      {/* Nez fort et coloré */}
      <path d="M96 114 Q94 126 90 130 Q84 138 92 142 Q100 146 108 142 Q116 138 110 130 Q106 126 104 114" fill="#d4866a" strokeWidth="3" />
      <circle cx="96" cy="132" r="2.6" fill="#ffffff" opacity="0.45" stroke="none" />
      <Mouth x={100} y={156} width={20} mood={mood} lip="#7a3a30" />
      {/* Moustache grise hérissée */}
      <path d="M100 142 Q84 136 70 142 Q60 148 58 154 Q70 156 82 152 Q92 149 100 148 Q108 149 118 152 Q130 156 142 154 Q140 148 130 142 Q116 136 100 142 Z" fill="#b8b4ac" strokeWidth="2.2" />
      <path d="M66 148 L60 156 M74 146 L68 156 M82 145 L78 154 M92 144 L90 151 M108 144 L110 151 M118 145 L122 154 M126 146 L132 156 M134 148 L140 156" fill="none" strokeWidth="1.3" strokeOpacity="0.6" />
    </Bust>
  )
}

/**
 * Margaret Laing (personnage inventée) : infirmière d'une trentaine d'années, calme ; robe grise,
 * col blanc, voile blanc, bavette de tablier blanche marquée d'une petite croix rouge.
 */
export function LaingPortrait({ mood = 'neutre' }: { mood?: Mood }) {
  return (
    <Bust label={`Margaret Laing (${mood})`}>
      <Wash p="por-lai-" coat={['#8e9096', '#5a5c62']} skin={['#f2dcc8', '#dab89c']} />
      {/* Voile blanc tombant sur les épaules, derrière la tête */}
      <path d="M54 96 Q50 44 100 38 Q150 44 146 96 L164 186 Q100 176 36 186 Z" fill="#ece8de" strokeWidth="3" />
      <path d="M58 120 L50 178 M142 120 L150 178" fill="none" strokeWidth="1.5" strokeOpacity="0.35" />
      <path d="M20 240 C26 196 60 178 100 176 C140 178 174 196 180 240 Z" fill="url(#por-lai-coat)" strokeWidth="3" />
      {/* Bavette blanche à petite croix rouge, et ses bretelles */}
      <Pair>
        <path d="M84 180 L76 204" fill="none" stroke="#3b2414" strokeWidth="9" />
        <path d="M84 180 L76 204" fill="none" stroke="#f4f1ea" strokeWidth="6" />
      </Pair>
      <path d="M72 200 L128 200 L132 240 L68 240 Z" fill="#f4f1ea" strokeWidth="2.5" />
      <path d="M97 210 h6 v6 h6 v6 h-6 v6 h-6 v-6 h-6 v-6 h6 Z" fill="#a8463c" strokeWidth="1.2" />
      <path d="M90 142 h20 v38 h-20 Z" fill="#e8c8ac" strokeWidth="3" />
      {/* Col blanc rabattu */}
      <Pair>
        <path d="M100 176 Q86 170 76 178 Q78 194 98 190 Z" fill="#f8f5ee" strokeWidth="2.2" />
      </Pair>
      <Pair>
        <ellipse cx="63" cy="110" rx="7" ry="10" fill="#e6c4a6" strokeWidth="2.5" />
      </Pair>
      <ellipse cx="100" cy="108" rx="38" ry="48" fill="url(#por-lai-skin)" strokeWidth="3.5" />
      <Cheeks x={79} y={126} rx={9} ry={6} opacity={0.25} />
      {/* Cheveux châtains en bandeaux sous le voile */}
      <path d="M62 102 Q60 70 100 66 Q140 70 138 102 Q130 84 112 78 Q100 82 88 78 Q70 84 62 102 Z" fill="#6a4c36" strokeWidth="2.5" />
      {/* Bandeau du voile sur le front */}
      <path d="M58 86 Q60 58 100 52 Q140 58 142 86 Q132 72 100 68 Q68 72 58 86 Z" fill="#f6f3ec" strokeWidth="3" />
      <path d="M66 74 Q100 60 134 74" fill="none" strokeWidth="1.3" strokeOpacity="0.35" />
      <g color="#eed0b6">
        <Eyes left={85} right={115} y={106} size={6.5} mood={mood} lidded={mood === 'neutre'} />
      </g>
      <Brows left={85} right={115} y={92} width={18} thickness={3.5} color="#5a4030" mood={mood} />
      <path d="M100 106 L105 126 L97 128" fill="none" strokeWidth="2.8" />
      <Mouth x={100} y={140} width={16} mood={mood} lip="#9a5048" />
    </Bust>
  )
}

/**
 * Owen Davies (personnage inventé) : caporal transmetteur de vingt-cinq ans, maigre, cheveux
 * bruns soigneusement peignés avec une raie, vareuse de troupe, crayon glissé derrière l'oreille.
 */
export function DaviesPortrait({ mood = 'neutre' }: { mood?: Mood }) {
  return (
    <Bust label={`Owen Davies (${mood})`}>
      <Wash p="por-dav-" coat={['#8a7e58', '#564c32']} skin={['#f0dac4', '#d6b498']} />
      <OtherRanksTunic p="por-dav-" dark="#6c6244" body="M26 240 C32 196 62 178 100 176 C138 178 168 196 174 240 Z" />
      <path d="M90 140 h20 v40 h-20 Z" fill="#e2c2a6" strokeWidth="3" />
      <path d="M78 174 Q100 184 122 174 L124 190 Q100 198 76 190 Z" fill="#776c48" strokeWidth="2.5" />
      <path d="M100 182 L100 196" fill="none" strokeWidth="1.6" strokeOpacity="0.6" />
      {/* Crayon glissé derrière l'oreille gauche */}
      <g transform="rotate(-28 140 106)">
        <rect x="124" y="102.5" width="40" height="7" fill="#b89a58" strokeWidth="1.8" />
        <path d="M164 102.5 L172 106 L164 109.5 Z" fill="#e0c8a4" strokeWidth="1.5" />
        <path d="M170 105.1 L172 106 L170 106.9 Z" fill="#3b2414" stroke="none" />
      </g>
      <Pair>
        <ellipse cx="63" cy="110" rx="7.5" ry="11" fill="#e2c0a2" strokeWidth="2.5" />
      </Pair>
      <ellipse cx="100" cy="108" rx="37" ry="48" fill="url(#por-dav-skin)" strokeWidth="3.5" />
      <Cheeks x={80} y={128} rx={8} ry={5} opacity={0.22} />
      <path d="M76 124 Q78 136 82 140 M124 124 Q122 136 118 140" fill="none" strokeWidth="1.4" strokeOpacity="0.35" />
      {/* Cheveux courts, raie à gauche, peignés à plat */}
      <path d="M63 104 Q58 56 100 52 Q142 56 137 104 Q134 84 126 76 Q104 70 84 74 Q70 80 63 104 Z" fill="#2e2622" strokeWidth="3" />
      <path d="M64 92 Q68 60 84 56 Q118 50 136 70 Q138 80 137 90 Q124 70 96 72 Q76 74 64 92 Z" fill="#2e2622" strokeWidth="2.5" />
      <path d="M84 56 Q80 64 78 72 M92 60 Q112 56 130 68 M96 66 Q114 62 132 76" fill="none" stroke="#5a4c44" strokeWidth="1.5" />
      <g color="#ecd0b6">
        <Eyes left={85} right={115} y={106} size={7} mood={mood} />
      </g>
      <Brows left={85} right={115} y={91} width={18} thickness={3.5} color="#2e2622" mood={mood} />
      <path d="M100 104 L106 126 L97 128" fill="none" strokeWidth="2.8" />
      <Mouth x={100} y={141} width={16} mood={mood} lip="#8a4a40" />
    </Bust>
  )
}
