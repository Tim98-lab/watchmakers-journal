import type { ReactNode } from 'react'
import type { Mood } from '../../engine/types'
import { Bust } from '../../scenes/Bust'
import { Brows, Eyes, Mouth } from '../../scenes/Face'

/**
 * Portraits de dialogue de l'enquête « La révolution du quartz » (Ginza et Suwa, décembre 1969 ;
 * Bâle et Bienne, avril 1970). Même famille que les bustes de 1761, 1801 et 1916 (viewBox
 * 200 × 240, trait brun, lavis à plat), mais palette d'imprimé de la fin des années 1960 :
 * ocre, bleu canard, orange brûlé, gris béton, teck, blanc cassé.
 * Tous les personnages sont inventés. Les personnages japonais sont dessinés avec les mêmes
 * yeux et le même visage que les autres : seuls la coiffure, la forme du visage et la tenue
 * les distinguent, sans aucun trait caricatural.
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
function Cheeks({ x, y, rx, ry, opacity = 0.28, color = '#cc7a5e' }: { x: number; y: number; rx: number; ry: number; opacity?: number; color?: string }) {
  return (
    <Pair>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={color} opacity={opacity} stroke="none" />
    </Pair>
  )
}

/**
 * Lunettes à verres rectangulaires arrondis, centrées sur les yeux (`left`, `right`, `y`).
 * `w`, `h` : demi-largeur et demi-hauteur d'un verre ; `frame` et `weight` : couleur et épaisseur
 * de la monture (fine pour l'ingénieur, lourde pour le rédacteur) ; `ear` : abscisse des oreilles.
 */
function Glasses({ left, right, y, w, h, frame, weight, ear }: { left: number; right: number; y: number; w: number; h: number; frame: string; weight: number; ear: number }) {
  return (
    <g fill="none" stroke={frame} strokeWidth={weight}>
      {[left, right].map((x) => (
        <rect key={x} x={x - w} y={y - h} width={w * 2} height={h * 2} rx={h * 0.45} fill="#d8e6e4" fillOpacity="0.16" />
      ))}
      <path d={`M${left + w} ${y - h * 0.3} Q100 ${y - h * 0.75} ${right - w} ${y - h * 0.3}`} />
      <path d={`M${left - w} ${y - h * 0.5} L${ear} ${y - h * 0.2} M${right + w} ${y - h * 0.5} L${200 - ear} ${y - h * 0.2}`} strokeWidth={weight * 0.7} />
      {/* Reflet discret sur les verres */}
      {[left, right].map((x) => (
        <path key={`r${x}`} d={`M${x - w * 0.55} ${y + h * 0.5} L${x - w * 0.1} ${y - h * 0.55}`} stroke="#ffffff" strokeWidth="1.6" strokeOpacity="0.55" />
      ))}
    </g>
  )
}

/** Loupe d'horloger (cône noir, verre bleuté) vue de face, centre du verre en (`x`, `y`). */
function Loupe({ x, y, angle = 0 }: { x: number; y: number; angle?: number }) {
  return (
    <g transform={`rotate(${angle} ${x} ${y})`}>
      <path d={`M${x - 8} ${y - 14} L${x + 8} ${y - 14} L${x + 10} ${y} L${x - 10} ${y} Z`} fill="#26262a" strokeWidth="2" />
      <ellipse cx={x} cy={y} rx="10" ry="3.6" fill="#a4b8c0" strokeWidth="1.6" />
    </g>
  )
}

/**
 * Chemise blanche et cravate, visibles dans l'encolure en V d'une veste, d'une blouse ou d'un
 * gilet (les pointes du col se dessinent après le cou). `top` : hauteur du col ; `tie` : couleur ;
 * `broad` : cravate un peu plus large (mode des années 1960 finissantes).
 */
function ShirtAndTie({ top, tie, broad = false }: { top: number; tie: string; broad?: boolean }) {
  const b = broad ? 5 : 3
  return (
    <>
      <path d={`M78 ${top + 4} L100 240 L122 ${top + 4} Z`} fill="#eeebe2" strokeWidth="2.5" />
      <path d={`M96 ${top + 8} h8 l-1 9 h-6 Z`} fill={tie} strokeWidth="2" />
      <path d={`M${100 - b} ${top + 17} h${b * 2} l${b * 0.6} 40 L100 ${top + 64} L${100 - b * 1.6} ${top + 57} Z`} fill={tie} strokeWidth="2" />
    </>
  )
}

/**
 * Fumiko Arai (personnage inventé) : horlogère-bijoutière de Ginza, la cinquantaine ; cheveux
 * noirs striés de gris, relevés en chignon net ; robe sombre, gilet de laine teck, rang de
 * petites perles et loupe au bout d'un cordon. Au repos, paupières mi-closes et sourcil levé :
 * exigeante et fière.
 */
export function FumikoPortrait({ mood = 'neutre' }: { mood?: Mood }) {
  const pearls = Array.from({ length: 9 }, (_, i) => {
    const t = i / 8
    return { x: 86 + 28 * t, y: 174 + 10 * Math.sin(Math.PI * t) }
  })
  return (
    <Bust label={`Fumiko Arai (${mood})`}>
      <Wash p="por-fum-" coat={['#9a6038', '#5a341e']} skin={['#f2d8be', '#d6ae8c']} />
      {/* Gilet de laine ouvert sur la robe sombre */}
      <path d="M18 240 C24 196 58 176 100 174 C142 176 176 196 182 240 Z" fill="url(#por-fum-coat)" strokeWidth="3" />
      <path d="M78 176 Q100 186 122 176 L112 240 L88 240 Z" fill="#2c3034" strokeWidth="2.5" />
      <Pair>
        <path d="M78 177 L88 240" fill="none" stroke="#7a4a2c" strokeWidth="5" />
        <path d="M44 214 L44 240 M58 206 L60 240" fill="none" strokeWidth="1.3" strokeOpacity="0.3" />
      </Pair>
      {[204, 224].map((y) => (
        <circle key={y} cx={78 + (y - 177) * 0.16 - 4} cy={y} r="3" fill="#d8c8a0" strokeWidth="1.3" />
      ))}
      {/* Cou, encolure ronde et rang de perles */}
      <path d="M89 138 h22 v40 h-22 Z" fill="#e6c4a4" strokeWidth="3" />
      {pearls.map((q) => (
        <circle key={q.x} cx={q.x} cy={q.y} r="2.3" fill="#f4efe2" strokeWidth="1" />
      ))}
      {/* Loupe au bout d'un cordon noir */}
      <path d="M90 178 Q80 196 76 212" fill="none" stroke="#1e1a1c" strokeWidth="1.8" />
      <Loupe x={76} y={226} angle={-8} />
      {/* Chignon et masse des cheveux, derrière la tête */}
      <circle cx="100" cy="44" r="16" fill="#1e1c1e" strokeWidth="3" />
      <path d="M90 40 Q100 34 110 40 M92 50 Q100 46 108 50" fill="none" stroke="#8e8c88" strokeWidth="1.4" />
      <path d="M58 108 Q50 52 100 46 Q150 52 142 108 Z" fill="#1e1c1e" strokeWidth="3" />
      <Pair>
        <ellipse cx="63" cy="108" rx="7" ry="10.5" fill="#e2bc9c" strokeWidth="2.5" />
        <circle cx="63" cy="120" r="2.6" fill="#f4efe2" strokeWidth="1" />
      </Pair>
      <ellipse cx="100" cy="106" rx="37" ry="48" fill="url(#por-fum-skin)" strokeWidth="3.5" />
      <Cheeks x={79} y={124} rx={9} ry={5.5} opacity={0.22} />
      <path d="M81 128 Q79 138 85 143 M119 128 Q121 138 115 143" fill="none" strokeWidth="1.4" strokeOpacity="0.35" />
      {/* Cheveux tirés en arrière sans raie, avec un peu de volume sur le front */}
      <path d="M60 104 Q54 50 100 48 Q146 50 140 104 Q138 80 126 70 Q100 62 74 70 Q62 80 60 104 Z" fill="#1e1c1e" strokeWidth="3" />
      <path d="M78 64 Q86 56 98 53 M122 64 Q114 56 102 53" fill="none" stroke="#6e6c68" strokeWidth="1.4" />
      <Pair>
        <path d="M62 100 Q62 88 68 78" fill="none" stroke="#a6a49e" strokeWidth="2.5" />
      </Pair>
      <g color="#ecd0b4">
        <Eyes left={85} right={115} y={104} size={6.5} mood={mood} lidded={mood === 'neutre'} />
      </g>
      <Brows left={85} right={115} y={90} width={18} thickness={3.5} color="#26221f" mood={mood} arched={mood === 'neutre'} />
      <path d="M100 102 L105 122 L97 124" fill="none" strokeWidth="2.8" />
      <Mouth x={100} y={138} width={15} mood={mood} lip="#9a4a44" />
    </Bust>
  )
}

/**
 * Shōta Arai (personnage inventé) : neveu de Fumiko, dix-neuf ans ; cheveux noirs mi-longs à
 * frange, col roulé orange brûlé, casque de chaîne haute-fidélité autour du cou (il fait écouter
 * les disques aux clients). Enthousiaste et un peu distrait.
 */
export function ShotaPortrait({ mood = 'neutre' }: { mood?: Mood }) {
  return (
    <Bust label={`Shōta Arai (${mood})`}>
      <Wash p="por-sho-" coat={['#cf6c34', '#8a3c1c']} skin={['#f2d8bc', '#d8b08e']} />
      <path d="M26 240 C32 198 62 180 100 178 C138 180 168 198 174 240 Z" fill="url(#por-sho-coat)" strokeWidth="3" />
      <Pair>
        <path d="M64 202 L60 240 M78 196 L76 240 M92 194 L92 240" fill="none" strokeWidth="1.3" strokeOpacity="0.22" />
      </Pair>
      {/* Arceau du casque, passé derrière la nuque */}
      <path d="M62 186 Q64 160 100 156 Q136 160 138 186" fill="none" stroke="#3b2414" strokeWidth="7" />
      <path d="M62 186 Q64 160 100 156 Q136 160 138 186" fill="none" stroke="#8c9094" strokeWidth="4" />
      <path d="M90 140 h20 v20 h-20 Z" fill="#e4c2a2" strokeWidth="3" />
      {/* Col roulé côtelé */}
      <path d="M79 152 Q100 160 121 152 L124 184 Q100 194 76 184 Z" fill="#b85a2a" strokeWidth="2.5" />
      <path d="M79 162 Q100 170 121 162 M78 173 Q100 181 122 173" fill="none" strokeWidth="1.4" strokeOpacity="0.4" />
      {/* Écouteurs posés sur les clavicules, cordon spiralé */}
      <Pair>
        <ellipse cx="62" cy="194" rx="11" ry="13" fill="#2c2c30" strokeWidth="2.5" />
        <ellipse cx="62" cy="194" rx="6" ry="7.5" fill="#5a5c60" strokeWidth="1.4" />
      </Pair>
      <path d="M140 205 q4 4 0 8 q-4 4 0 8 q4 4 0 8 q-4 4 0 8" fill="none" stroke="#2c2c30" strokeWidth="2" />
      {/* Cheveux mi-longs qui couvrent les oreilles */}
      <path d="M56 134 Q46 54 100 48 Q154 54 144 134 Q140 138 132 134 L132 110 L68 110 L68 134 Q60 138 56 134 Z" fill="#1c1a1c" strokeWidth="3" />
      <ellipse cx="100" cy="108" rx="36" ry="47" fill="url(#por-sho-skin)" strokeWidth="3.5" />
      <Cheeks x={80} y={128} rx={8} ry={5} opacity={0.26} />
      <Pair>
        <path d="M64 92 Q60 116 66 134 L72 132 Q68 112 72 96 Z" fill="#1c1a1c" strokeWidth="2" />
      </Pair>
      {/* Frange irrégulière jusqu'aux sourcils */}
      <path d="M62 104 Q56 54 100 52 Q144 54 138 104 Q134 88 126 90 Q120 82 112 90 Q104 80 96 90 Q88 82 80 90 Q72 86 68 96 Q64 98 62 104 Z" fill="#1c1a1c" strokeWidth="3" />
      <path d="M80 60 Q78 74 82 88 M96 58 Q94 74 96 88 M112 58 Q114 72 112 88 M126 64 Q130 76 126 88" fill="none" stroke="#4e4a4c" strokeWidth="1.5" />
      <g color="#eed2b6">
        <Eyes left={85} right={115} y={110} size={7.5} mood={mood} />
      </g>
      <Brows left={85} right={115} y={97} width={17} thickness={3.5} color="#1c1a1c" mood={mood} />
      <path d="M100 108 L105 128 L97 130" fill="none" strokeWidth="2.8" />
      <Mouth x={100} y={144} width={16} mood={mood} lip="#a05244" />
    </Bust>
  )
}

/**
 * Hiroshi Tanabe (personnage inventé) : ingénieur électronicien du laboratoire de Suwa, la
 * quarantaine ; cheveux courts à raie, lunettes à monture noire, blouse blanche sur chemise et
 * cravate étroite, stylos dans la poche. Patient, fatigué : paupières lourdes et cernes.
 */
export function TanabePortrait({ mood = 'neutre' }: { mood?: Mood }) {
  return (
    <Bust label={`Hiroshi Tanabe (${mood})`}>
      <Wash p="por-tan-" coat={['#f4f1e8', '#b8b3a6']} skin={['#eed2b2', '#d0a684']} />
      <path d="M16 240 C22 194 58 174 100 172 C142 174 178 194 184 240 Z" fill="url(#por-tan-coat)" strokeWidth="3" />
      <ShirtAndTie top={174} tie="#2c4a4c" />
      {/* Revers de la blouse */}
      <Pair>
        <path d="M64 176 L80 178 L100 240 L76 214 L70 196 Z" fill="#e6e2d6" strokeWidth="2.5" />
      </Pair>
      {/* Poche de poitrine et stylos */}
      <rect x="134" y="198" width="4" height="16" fill="#2c4a4c" strokeWidth="1.4" />
      <rect x="141" y="200" width="4" height="14" fill="#c0582a" strokeWidth="1.4" />
      <path d="M126 208 L156 208 L154 232 L128 232 Z" fill="#ebe7dc" strokeWidth="2" />
      <path d="M88 140 h24 v36 h-24 Z" fill="#e2bc98" strokeWidth="3" />
      <ShirtCollarOver />
      <Pair>
        <ellipse cx="63" cy="110" rx="7.5" ry="11" fill="#e0b894" strokeWidth="2.5" />
      </Pair>
      {/* Visage un peu carré */}
      <path d="M62 104 Q62 60 100 58 Q138 60 138 104 Q138 140 124 150 Q100 162 76 150 Q62 140 62 104 Z" fill="url(#por-tan-skin)" strokeWidth="3.5" />
      <Cheeks x={80} y={130} rx={8} ry={5} opacity={0.18} />
      {/* Cheveux noirs courts, raie à gauche, tempes grisonnantes */}
      <path d="M63 100 Q58 54 100 52 Q142 54 137 100 Q134 80 128 74 Q108 68 84 72 Q70 78 63 100 Z" fill="#1e1c1e" strokeWidth="3" />
      <path d="M82 54 Q78 62 78 72 M86 60 Q108 54 130 66" fill="none" stroke="#4e4c4e" strokeWidth="1.5" />
      <Pair>
        <path d="M64 92 L66 82" fill="none" stroke="#9c9a96" strokeWidth="2.5" />
      </Pair>
      <g color="#e8c8a8">
        <Eyes left={85} right={115} y={106} size={6.5} mood={mood} lidded={mood === 'neutre' || mood === 'pensif'} />
      </g>
      {/* Cernes */}
      <Pair>
        <path d="M78 115 Q85 119 92 115" fill="none" strokeWidth="1.3" strokeOpacity="0.4" />
      </Pair>
      <Glasses left={85} right={115} y={106} w={13} h={9.5} frame="#161414" weight={3.2} ear={64} />
      <Brows left={85} right={115} y={90} width={18} thickness={4} color="#1e1c1e" mood={mood} />
      <path d="M100 108 L105 127 L97 129" fill="none" strokeWidth="2.8" />
      <Mouth x={100} y={141} width={16} mood={mood} lip="#8e4a3e" />
    </Bust>
  )
}

/** Pointes de col de chemise par-dessus le cou (complément de `ShirtAndTie`). */
function ShirtCollarOver() {
  return (
    <Pair>
      <path d="M100 186 L86 172 L80 186 Z" fill="#f6f3ea" strokeWidth="2" />
    </Pair>
  )
}

/**
 * Keiko Mori (personnage inventé) : monteuse de l'atelier d'assemblage de Suwa, la trentaine ;
 * cheveux sous un bonnet de travail en toile, blouse claire, brucelles dans la poche, loupe
 * relevée sur le front. Directe : sourcils droits et marqués.
 */
export function MoriPortrait({ mood = 'neutre' }: { mood?: Mood }) {
  return (
    <Bust label={`Keiko Mori (${mood})`}>
      <Wash p="por-mor-" coat={['#c4d6d2', '#7e9894']} skin={['#f0d2b4', '#d2a884']} />
      <path d="M22 240 C28 196 60 178 100 176 C140 178 172 196 178 240 Z" fill="url(#por-mor-coat)" strokeWidth="3" />
      <path d="M100 190 L100 240" fill="none" strokeWidth="1.8" strokeOpacity="0.5" />
      {[206, 226].map((y) => (
        <circle key={y} cx="100" cy={y} r="2.6" fill="#f4f1ea" strokeWidth="1.2" />
      ))}
      {/* Poche et brucelles */}
      <path d="M62 200 L66 224 M68 200 L66 224" fill="none" stroke="#7c8084" strokeWidth="2" />
      <path d="M52 210 L78 210 L77 236 L53 236 Z" fill="#a6bcb8" strokeWidth="2" />
      <path d="M90 140 h20 v40 h-20 Z" fill="#e4c0a0" strokeWidth="3" />
      {/* Col plat de la blouse */}
      <Pair>
        <path d="M100 188 Q88 176 77 180 Q78 196 98 196 Z" fill="#dce8e4" strokeWidth="2.2" />
      </Pair>
      <Pair>
        <path d="M64 96 Q60 108 64 122 L70 120 Q66 108 70 98 Z" fill="#2a2220" strokeWidth="2" />
        <ellipse cx="62" cy="112" rx="7.5" ry="11" fill="#e0ba98" strokeWidth="2.5" />
      </Pair>
      <ellipse cx="100" cy="108" rx="39" ry="47" fill="url(#por-mor-skin)" strokeWidth="3.5" />
      <Cheeks x={79} y={127} rx={10} ry={6} opacity={0.28} />
      {/* Bonnet de toile blanc cassé à bandeau bleu canard */}
      <path d="M58 100 Q50 44 100 40 Q150 44 142 100 Q140 86 132 80 Q100 70 68 80 Q60 86 58 100 Z" fill="#eeeae0" strokeWidth="3" />
      <path d="M72 50 Q86 60 84 74 M128 50 Q114 60 116 74 M100 42 L100 70" fill="none" strokeWidth="1.3" strokeOpacity="0.3" />
      <path d="M59 98 Q60 78 100 74 Q140 78 141 98 Q136 86 100 82 Q64 86 59 98 Z" fill="#3e7e7a" strokeWidth="2.5" />
      {/* Loupe relevée sur le front, tenue par un fil d'acier */}
      <path d="M58 82 Q100 60 142 82" fill="none" stroke="#6a6e72" strokeWidth="2" />
      <Loupe x={122} y={78} angle={-14} />
      <g color="#ebcaa8">
        <Eyes left={85} right={115} y={108} size={7} mood={mood} />
      </g>
      <Brows left={85} right={115} y={94} width={19} thickness={4.5} color="#2a2220" mood={mood} />
      <path d="M100 106 L105 126 L97 128" fill="none" strokeWidth="2.8" />
      <Mouth x={100} y={141} width={17} mood={mood} lip="#9a4c42" />
    </Bust>
  )
}

/**
 * Pierre-Alain Jaquet (personnage inventé) : régleur de chronomètres d'une manufacture suisse,
 * la cinquantaine ; cheveux gris dégarnis, front ridé, costume gris béton, cravate bleu canard,
 * demi-lunes de lecture. Courtois, inquiet : au repos, sourcils soucieux.
 */
export function JaquetPortrait({ mood = 'neutre' }: { mood?: Mood }) {
  return (
    <Bust label={`Pierre-Alain Jaquet (${mood})`}>
      <Wash p="por-jaq-" coat={['#9a9e9e', '#555a5a']} skin={['#f2d4bc', '#d4a88c']} />
      <path d="M14 240 C20 192 56 172 100 170 C144 172 180 192 186 240 Z" fill="url(#por-jaq-coat)" strokeWidth="3" />
      <ShirtAndTie top={172} tie="#2e5a5a" />
      <Pair>
        <path d="M62 174 L80 176 L100 240 L74 208 L68 192 Z" fill="#7c8080" strokeWidth="2.5" />
      </Pair>
      <path d="M88 140 h24 v36 h-24 Z" fill="#e2b898" strokeWidth="3" />
      <ShirtCollarOver />
      <Pair>
        <ellipse cx="61" cy="112" rx="8" ry="12" fill="#e0b494" strokeWidth="2.5" />
      </Pair>
      <ellipse cx="100" cy="110" rx="40" ry="49" fill="url(#por-jaq-skin)" strokeWidth="3.5" />
      <Cheeks x={78} y={130} rx={10} ry={6} opacity={0.26} />
      {/* Couronne de cheveux gris sur les côtés, quelques mèches sur le crâne */}
      <Pair>
        <path d="M61 122 Q56 98 64 82 Q70 74 78 72 Q72 86 70 100 Q68 112 68 122 Z" fill="#a8a8a4" strokeWidth="2.2" />
      </Pair>
      <path d="M84 66 Q100 60 116 66 M88 72 Q100 67 112 72" fill="none" stroke="#a8a8a4" strokeWidth="2" />
      <path d="M82 80 Q100 76 118 80 M86 86 Q100 83 114 86" fill="none" strokeWidth="1.3" strokeOpacity="0.35" />
      <path d="M80 132 Q78 144 86 150 M120 132 Q122 144 114 150" fill="none" strokeWidth="1.4" strokeOpacity="0.38" />
      <g color="#ecccb0">
        <Eyes left={84} right={116} y={106} size={6.5} mood={mood} />
      </g>
      {/* Demi-lunes de lecture : le régleur regarde par-dessus */}
      <g fill="#d8e6e4" fillOpacity="0.16" stroke="#8a7650" strokeWidth="2">
        {[84, 116].map((x) => (
          <path key={x} d={`M${x - 12} 112 L${x + 12} 112 Q${x + 12} 124 ${x} 124 Q${x - 12} 124 ${x - 12} 112 Z`} />
        ))}
        <path d="M96 113 Q100 109 104 113 M72 113 L62 109 M128 113 L138 109" fill="none" />
      </g>
      <Brows left={84} right={116} y={92} width={19} thickness={4} color="#8c8a86" mood={mood === 'neutre' ? 'pensif' : mood} />
      <path d="M100 106 L106 129 L97 131" fill="none" strokeWidth="2.8" />
      <Mouth x={100} y={146} width={17} mood={mood} lip="#8a4a40" />
    </Bust>
  )
}

/**
 * Le rédacteur en chef (personnage inventé) : directeur d'une revue horlogère de Bienne, la
 * soixantaine ; cheveux blancs coiffés en arrière, lourdes lunettes d'écaille, gilet de laine
 * ocre sur chemise et cravate orange brûlé. Pressé, conservateur : paupières mi-closes au repos.
 */
export function RedacteurPortrait({ mood = 'neutre' }: { mood?: Mood }) {
  return (
    <Bust label={`Le rédacteur en chef (${mood})`}>
      <Wash p="por-red-" coat={['#cc9e42', '#8a6224']} skin={['#f2d2b8', '#d0a084']} />
      <path d="M8 240 C12 190 52 168 100 166 C148 168 188 190 192 240 Z" fill="url(#por-red-coat)" strokeWidth="3" />
      <ShirtAndTie top={168} tie="#b8542a" broad />
      {/* Bords côtelés du gilet, ouvert en V */}
      <Pair>
        <path d="M76 174 L100 240" fill="none" stroke="#3b2414" strokeWidth="9" />
        <path d="M76 174 L100 240" fill="none" stroke="#a87c2c" strokeWidth="6" />
        <path d="M40 200 L36 240 M56 190 L54 240" fill="none" strokeWidth="1.3" strokeOpacity="0.25" />
      </Pair>
      <circle cx="91" cy="216" r="2.8" fill="#6a4a1c" strokeWidth="1.2" />
      <circle cx="96" cy="230" r="2.8" fill="#6a4a1c" strokeWidth="1.2" />
      <path d="M86 146 h28 v28 h-28 Z" fill="#e0b294" strokeWidth="3" />
      <Pair>
        <path d="M100 180 L84 166 L78 180 Z" fill="#f6f3ea" strokeWidth="2" />
      </Pair>
      <Pair>
        <ellipse cx="56" cy="114" rx="9" ry="13" fill="#deae90" strokeWidth="2.5" />
      </Pair>
      {/* Visage lourd, bajoues */}
      <path d="M56 110 Q56 62 100 60 Q144 62 144 110 Q146 146 126 158 Q100 170 74 158 Q54 146 56 110 Z" fill="url(#por-red-skin)" strokeWidth="3.5" />
      <Cheeks x={76} y={134} rx={12} ry={7} opacity={0.32} />
      <Pair>
        <path d="M68 136 Q70 152 82 158" fill="none" strokeWidth="1.8" strokeOpacity="0.4" />
      </Pair>
      <path d="M84 78 Q100 74 116 78" fill="none" strokeWidth="1.3" strokeOpacity="0.35" />
      {/* Cheveux blancs : côtés gonflés, dessus peigné en arrière */}
      <Pair>
        <path d="M58 122 Q46 92 60 70 Q70 62 78 64 Q66 78 66 100 Q64 110 64 122 Z" fill="#eeece6" strokeWidth="2.5" />
      </Pair>
      <path d="M70 70 Q80 54 100 54 Q120 54 130 70 Q116 62 100 62 Q84 62 70 70 Z" fill="#eeece6" strokeWidth="2.5" />
      <path d="M84 60 Q100 56 116 60" fill="none" strokeWidth="1.1" strokeOpacity="0.3" />
      <g color="#eac6a8">
        <Eyes left={84} right={116} y={110} size={6.5} mood={mood} lidded={mood === 'neutre'} />
      </g>
      <Glasses left={84} right={116} y={110} w={14} h={11} frame="#4a2a18" weight={5} ear={58} />
      <Brows left={84} right={116} y={92} width={20} thickness={6} color="#bdb8ae" mood={mood} />
      <path d="M100 112 Q97 128 92 133 Q100 139 108 133" fill="#d8a888" strokeWidth="3" />
      <Mouth x={100} y={150} width={18} mood={mood} lip="#844238" />
    </Bust>
  )
}
