import type { ReactNode } from 'react'
import type { Mood } from '../../engine/types'
import { Bust } from '../../scenes/Bust'
import { Brows, Eyes, Mouth } from '../../scenes/Face'

/**
 * Portraits de dialogue de l'enquête « Le mystère de la montre arrêtée » (époque contemporaine).
 * Même famille que les bustes des autres enquêtes (viewBox 200 × 240, trait brun, lavis à plat),
 * mais palette froide d'aujourd'hui : gris clair, blanc, vert d'atelier, acier, bleu marine.
 * Hélène et Julien, qui viennent de l'extérieur, gardent un peu de couleur chaude (trench mastic,
 * pull brique) ; Odile, dans son atelier, est toute en blouse claire et gris acier.
 * Tous les personnages sont inventés.
 * Chaque portrait préfixe ses identifiants de dégradés (« por-xxx- ») pour ne pas entrer en
 * collision avec les autres SVG de la page.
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

/** Joues, symétriques ; teinte douce. */
function Cheeks({ x, y, rx, ry, opacity = 0.26, color = '#cc7a5e' }: { x: number; y: number; rx: number; ry: number; opacity?: number; color?: string }) {
  return (
    <Pair>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={color} opacity={opacity} stroke="none" />
    </Pair>
  )
}

/** Arête du nez, commune aux trois visages. */
function Nose({ y }: { y: number }) {
  return <path d={`M100 ${y} L105 ${y + 19} L97 ${y + 21}`} fill="none" strokeWidth="2.8" />
}

/**
 * Hélène Marchal (personnage inventé) : la cinquantaine, fille de Robert Marchal ; cheveux
 * châtains coupés court, pratiques, quelques fils gris ; col relevé d'un trench mastic sur un
 * pull marine, petites boucles d'oreilles dorées. Directe, méfiante : au repos, sourcils droits
 * et un peu bas.
 */
export function HelenePortrait({ mood = 'neutre' }: { mood?: Mood }) {
  return (
    <Bust label={`Hélène Marchal (${mood})`}>
      <Wash p="por-hel-" coat={['#cdbb95', '#8c7856']} skin={['#f4dac4', '#d8b092']} />
      {/* Trench ouvert */}
      <path d="M14 240 C20 194 58 174 100 172 C142 174 180 194 186 240 Z" fill="url(#por-hel-coat)" strokeWidth="3" />
      <Pair>
        <path d="M40 206 L36 240 M150 200 L154 240" fill="none" strokeWidth="1.3" strokeOpacity="0.25" />
        <circle cx="62" cy="222" r="3.2" fill="#5a4a36" strokeWidth="1.3" />
      </Pair>
      <path d="M89 138 h22 v40 h-22 Z" fill="#e6c2a4" strokeWidth="3" />
      {/* Pull marine à col rond, côtes de l'encolure */}
      <path d="M72 176 Q100 168 128 176 L118 240 L82 240 Z" fill="#2c3850" strokeWidth="2.5" />
      <path d="M86 168 Q100 180 114 168 L116 176 Q100 190 84 176 Z" fill="#344262" strokeWidth="2.2" />
      <path d="M90 176 L90 182 M95 178 L95 185 M100 179 L100 186 M105 178 L105 185 M110 176 L110 182" fill="none" strokeWidth="1" strokeOpacity="0.4" />
      {/* Revers du trench et col relevé contre le cou */}
      <Pair>
        <path d="M64 176 L74 172 L86 206 L96 240 L78 240 L70 206 Z" fill="#bca882" strokeWidth="2.5" />
        <path d="M66 178 L70 152 L86 160 L84 176 Z" fill="#d6c6a2" strokeWidth="2.5" />
      </Pair>
      {/* Masse des cheveux courts, derrière la tête */}
      <path d="M58 128 Q46 56 100 48 Q154 56 142 128 Q134 132 128 124 L72 124 Q66 132 58 128 Z" fill="#6a4630" strokeWidth="3" />
      <Pair>
        <ellipse cx="63" cy="110" rx="7" ry="10.5" fill="#e2bc9e" strokeWidth="2.5" />
        <circle cx="63" cy="120.5" r="2.6" fill="#d0ac5a" strokeWidth="1.2" />
      </Pair>
      <ellipse cx="100" cy="108" rx="36" ry="47" fill="url(#por-hel-skin)" strokeWidth="3.5" />
      <Cheeks x={80} y={126} rx={9} ry={5.5} opacity={0.24} />
      {/* Plis discrets de la cinquantaine */}
      <path d="M82 130 Q80 140 86 145 M118 130 Q120 140 114 145" fill="none" strokeWidth="1.4" strokeOpacity="0.32" />
      {/* Coupe courte et volumineuse : mèche balayée sur le front, pointes sur le haut des oreilles */}
      <path d="M60 108 Q52 50 100 46 Q148 50 140 108 Q138 90 132 82 Q122 90 110 84 Q100 96 82 96 Q72 96 66 100 Q62 104 60 108 Z" fill="#6a4630" strokeWidth="3" />
      <Pair>
        <path d="M60 92 Q56 104 60 116 Q64 110 66 104 Q66 98 64 92 Z" fill="#6a4630" strokeWidth="2.2" />
      </Pair>
      <path d="M72 62 Q92 52 114 56 M80 76 Q98 64 124 68 M110 56 Q128 62 136 80" fill="none" stroke="#aca29a" strokeWidth="1.6" />
      <path d="M68 92 Q84 82 98 80 M116 62 Q124 72 128 84" fill="none" stroke="#4a3020" strokeWidth="1.4" />
      <g color="#ecceb4">
        <Eyes left={85} right={115} y={106} size={6.5} mood={mood} />
      </g>
      {/* Cils discrets au coin externe de l'œil */}
      <Pair>
        <path d="M78.5 103 L74.5 100.5 M79.5 101 L76.5 97.5" fill="none" strokeWidth="1.6" />
      </Pair>
      <Brows left={85} right={115} y={93} width={18} thickness={3.6} color="#4a3020" mood={mood} />
      <Nose y={104} />
      <Mouth x={100} y={140} width={15} mood={mood} lip="#b04a52" />
    </Bust>
  )
}

/**
 * Julien Marchal (personnage inventé) : frère d'Hélène, la quarantaine passée ; cheveux bruns en
 * bataille, barbe de deux jours, pull de laine brique sur un tee-shirt gris. Gêné et sincère :
 * cernes marqués, il ne dort plus depuis qu'il a remonté la montre.
 */
export function JulienPortrait({ mood = 'neutre' }: { mood?: Mood }) {
  return (
    <Bust label={`Julien Marchal (${mood})`}>
      <Wash p="por-jul-" coat={['#a85a46', '#64302a']} skin={['#f2d6bc', '#d4aa8a']} />
      <path d="M12 240 C18 192 56 174 100 172 C144 174 182 192 188 240 Z" fill="url(#por-jul-coat)" strokeWidth="3" />
      {/* Côtes du tricot */}
      <Pair>
        <path d="M34 214 L32 240 M48 200 L46 240 M62 194 L61 240 M76 192 L76 240" fill="none" strokeWidth="1.3" strokeOpacity="0.22" />
      </Pair>
      <path d="M88 140 h24 v38 h-24 Z" fill="#e2bc9c" strokeWidth="3" />
      {/* Tee-shirt gris, puis encolure côtelée du pull */}
      <path d="M84 170 Q100 182 116 170 L118 178 Q100 190 82 178 Z" fill="#9aa2a6" strokeWidth="2" />
      <path d="M74 174 Q100 192 126 174 L132 182 Q100 204 68 182 Z" fill="#8e4636" strokeWidth="2.5" />
      <path d="M80 182 L78 188 M90 187 L89 194 M100 189 L100 196 M110 187 L111 194 M120 182 L122 188" fill="none" strokeWidth="1.1" strokeOpacity="0.4" />
      {/* Masse des cheveux derrière la tête */}
      <path d="M60 116 Q50 52 100 46 Q150 52 140 116 Z" fill="#3e2c22" strokeWidth="3" />
      <Pair>
        <ellipse cx="62" cy="112" rx="7.5" ry="11" fill="#e0b896" strokeWidth="2.5" />
      </Pair>
      {/* Visage plus large, mâchoire marquée */}
      <path d="M62 104 Q62 60 100 58 Q138 60 138 104 Q139 140 124 152 Q100 164 76 152 Q61 140 62 104 Z" fill="url(#por-jul-skin)" strokeWidth="3.5" />
      {/* Barbe de deux jours : voile gris-brun et quelques points */}
      <path d="M66 124 Q68 144 78 152 Q100 164 122 152 Q132 144 134 124 Q128 140 116 140 Q100 132 84 140 Q72 140 66 124 Z" fill="#5a463a" opacity="0.2" stroke="none" />
      <g fill="#4a3a30" opacity="0.45" stroke="none">
        {[[74, 140], [80, 146], [88, 150], [96, 154], [104, 154], [112, 150], [120, 146], [126, 140], [92, 145], [108, 145], [100, 150], [84, 141], [116, 141]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="0.9" />
        ))}
      </g>
      <Cheeks x={79} y={126} rx={8} ry={5} opacity={0.2} />
      {/* Cheveux en bataille : mèches qui partent dans tous les sens */}
      <path d="M62 104 Q52 62 66 56 L64 48 L78 50 L84 40 L96 46 L108 38 L114 48 L128 44 L128 54 L140 56 Q146 76 138 104 Q136 88 130 82 L132 74 L122 78 L120 70 L110 78 L104 68 L96 78 L86 70 L84 80 L74 76 L74 86 Q66 92 62 104 Z" fill="#3e2c22" strokeWidth="3" />
      <path d="M78 60 Q88 56 96 60 M106 58 Q118 58 126 66" fill="none" stroke="#6e5646" strokeWidth="1.4" />
      <g color="#eacaac">
        <Eyes left={85} right={115} y={108} size={6.8} mood={mood} />
      </g>
      {/* Cernes */}
      <Pair>
        <path d="M78 117 Q85 121 92 117" fill="none" strokeWidth="1.3" strokeOpacity="0.4" />
      </Pair>
      <Brows left={85} right={115} y={95} width={18} thickness={4.4} color="#3e2c22" mood={mood} />
      <Nose y={106} />
      <Mouth x={100} y={141} width={16} mood={mood} lip="#9a4e44" />
    </Bust>
  )
}

/**
 * Odile Fabre (personnage inventé) : horlogère, patronne de l'atelier, la soixantaine ; cheveux
 * gris en carré court, lunettes à fine monture d'acier retenues par une chaînette, blouse d'atelier
 * gris clair sur un haut bleu marine, loupe d'horloger dans la poche de poitrine. Rigoureuse et
 * bienveillante.
 */
export function OdilePortrait({ mood = 'neutre' }: { mood?: Mood }) {
  return (
    <Bust label={`Odile Fabre (${mood})`}>
      <Wash p="por-odi-" coat={['#f2f4f2', '#a8b2b2']} skin={['#f2d8c2', '#d2ac90']} />
      {/* Blouse d'atelier */}
      <path d="M16 240 C22 194 58 174 100 172 C142 174 178 194 184 240 Z" fill="url(#por-odi-coat)" strokeWidth="3" />
      {/* Haut marine dans l'encolure en V */}
      <path d="M76 176 L100 226 L124 176 Z" fill="#26304a" strokeWidth="2.5" />
      <path d="M88 140 h24 v38 h-24 Z" fill="#e0b898" strokeWidth="3" />
      <path d="M84 174 Q100 184 116 174" fill="none" stroke="#3b4660" strokeWidth="3" />
      {/* Revers de la blouse */}
      <Pair>
        <path d="M64 176 L80 176 L100 228 L100 240 L76 212 L70 194 Z" fill="#e2e6e4" strokeWidth="2.5" />
      </Pair>
      <circle cx="100" cy="234" r="2.6" fill="#f6f7f6" strokeWidth="1.2" />
      {/* Poche de poitrine : loupe, brucelles et tournevis */}
      <rect x="133" y="196" width="3.5" height="18" fill="#7c868c" strokeWidth="1.3" />
      <path d="M140 198 L142 214 M144 198 L142 214" fill="none" stroke="#7c868c" strokeWidth="1.8" />
      <Loupe x={152} y={206} />
      <path d="M126 208 L162 208 L160 234 L128 234 Z" fill="#e8ece9" strokeWidth="2" />
      <path d="M128 213 L160 213" fill="none" strokeWidth="1" strokeOpacity="0.3" />
      {/* Masse du carré gris, derrière la tête, jusqu'à la mâchoire */}
      <path d="M54 142 Q42 56 100 48 Q158 56 146 142 Q138 148 130 140 L70 140 Q62 148 54 142 Z" fill="#a6a9a8" strokeWidth="3" />
      <ellipse cx="100" cy="108" rx="37" ry="47" fill="url(#por-odi-skin)" strokeWidth="3.5" />
      <Cheeks x={80} y={127} rx={9} ry={5.5} opacity={0.24} />
      {/* Rides d'expression : pattes-d'oie, plis nasogéniens, front */}
      <path d="M82 130 Q78 142 85 148 M118 130 Q122 142 115 148" fill="none" strokeWidth="1.5" strokeOpacity="0.4" />
      <path d="M88 82 Q100 79 112 82" fill="none" strokeWidth="1.2" strokeOpacity="0.3" />
      {/* Carré : frange balayée et pans qui couvrent les oreilles */}
      <path d="M60 106 Q54 52 100 50 Q146 52 140 106 Q136 86 126 80 Q110 72 92 78 Q76 82 68 90 Q62 96 60 106 Z" fill="#a6a9a8" strokeWidth="3" />
      <Pair>
        <path d="M62 92 Q56 118 60 142 Q66 144 72 140 Q66 120 70 98 Z" fill="#a6a9a8" strokeWidth="2.5" />
        <path d="M64 108 Q62 124 64 136" fill="none" stroke="#7e8282" strokeWidth="1.3" />
      </Pair>
      <path d="M76 64 Q92 56 110 58 M88 72 Q104 64 124 70" fill="none" stroke="#d6d8d6" strokeWidth="1.6" />
      <path d="M70 84 Q86 74 104 74" fill="none" stroke="#7e8282" strokeWidth="1.3" />
      <g color="#ecceb6">
        <Eyes left={85} right={115} y={108} size={6.3} mood={mood} />
      </g>
      <Pair>
        <path d="M78.5 105 L75 102.5" fill="none" strokeWidth="1.5" />
      </Pair>
      <Glasses y={108} />
      {/* Chaînette des lunettes, qui retombe sur la blouse */}
      <path d="M64 106 Q58 146 76 166 Q90 182 100 184 Q110 182 124 166 Q142 146 136 106" fill="none" stroke="#8e969a" strokeWidth="1.6" strokeDasharray="2.2 1.8" />
      <Brows left={85} right={115} y={92} width={18} thickness={3.4} color="#7e8282" mood={mood} />
      <Nose y={106} />
      <Mouth x={100} y={142} width={15} mood={mood} lip="#9a5048" />
    </Bust>
  )
}

/** Lunettes ovales à fine monture d'acier, centrées sur les yeux d'Odile (x = 85 et 115). */
function Glasses({ y }: { y: number }) {
  return (
    <g fill="none" stroke="#5e666c" strokeWidth="2.2">
      {[85, 115].map((x) => (
        <ellipse key={x} cx={x} cy={y} rx="12.5" ry="9" fill="#dce6ea" fillOpacity="0.16" />
      ))}
      <path d={`M97 ${y - 2} Q100 ${y - 5} 103 ${y - 2} M72.5 ${y - 2} L64 ${y - 3} M127.5 ${y - 2} L136 ${y - 3}`} />
      {[85, 115].map((x) => (
        <path key={`r${x}`} d={`M${x - 7} ${y + 4} L${x - 2} ${y - 5}`} stroke="#ffffff" strokeWidth="1.6" strokeOpacity="0.55" />
      ))}
    </g>
  )
}

/** Loupe d'horloger (cône noir, verre bleuté) vue de face, centre du verre en (`x`, `y`). */
function Loupe({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 8} ${y - 14} L${x + 8} ${y - 14} L${x + 10} ${y} L${x - 10} ${y} Z`} fill="#26262a" strokeWidth="2" />
      <ellipse cx={x} cy={y} rx="10" ry="3.6" fill="#a4b8c0" strokeWidth="1.6" />
    </g>
  )
}
