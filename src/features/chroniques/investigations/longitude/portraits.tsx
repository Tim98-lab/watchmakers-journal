import type { ReactNode } from 'react'
import type { Mood } from '../../engine/types'
import { Brows, Eyes, Mouth } from '../../scenes/Face'

const OUT = '#3b2414'

/** Buste de dialogue (viewBox 200 × 240), sans cadre : il se pose au-dessus de la bande de texte. */
function Bust({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 200 240" role="img" aria-label={label} className="bust" stroke={OUT} strokeLinejoin="round" strokeLinecap="round">
      {children}
    </svg>
  )
}

/** Margaret Penrose (personnage inventé) : élancée, bonnet de mousseline, sourcil sceptique. */
export function PenrosePortrait({ mood = 'neutre' }: { mood?: Mood }) {
  return (
    <Bust label={`Margaret Penrose (${mood})`}>
      <path d="M28 240 C34 196 62 178 100 176 C138 178 166 196 172 240 Z" fill="#56634c" strokeWidth="3" />
      <path d="M58 186 L142 186 L100 238 Z" fill="#fbf6ea" strokeWidth="2.5" />
      <path d="M88 140 h24 v44 h-24 Z" fill="#efcaa6" strokeWidth="3" />
      <ellipse cx="100" cy="104" rx="46" ry="58" fill="#f2cfab" strokeWidth="3.5" />
      <ellipse cx="74" cy="126" rx="12" ry="8" fill="#e08a6a" opacity="0.35" stroke="none" />
      <ellipse cx="126" cy="126" rx="12" ry="8" fill="#e08a6a" opacity="0.35" stroke="none" />
      <path d="M58 92 Q62 62 84 56 M142 92 Q138 62 116 56" fill="none" stroke="#5a3a22" strokeWidth="9" />
      <path d="M50 98 Q26 34 66 14 Q100 -4 134 14 Q174 34 150 98 Q138 66 100 62 Q62 66 50 98 Z" fill="#fbf7ee" strokeWidth="3.5" />
      <path d="M50 98 q-10 -12 0 -22 q-10 -12 4 -22 M150 98 q10 -12 0 -22 q10 -12 -4 -22" fill="none" strokeWidth="2.5" />
      <path d="M58 64 Q100 36 142 64" fill="none" stroke="#8a3b3a" strokeWidth="6" />
      <g color="#f2cfab">
        <Eyes left={80} right={120} y={110} size={8} mood={mood} lidded />
      </g>
      <Brows left={80} right={120} y={92} width={24} thickness={4} color="#5a3a22" mood={mood} arched />
      <path d="M100 112 L114 136 L100 139" fill="none" strokeWidth="3" />
      <Mouth x={100} y={152} width={22} mood={mood} />
    </Bust>
  )
}

/**
 * John Harrison (historique) : interprétation caricaturale, d'après la mode de 1770 et le portrait
 * de Thomas King (domaine public), sans le copier. Vieillard sec, perruque blanche, habit brun.
 */
export function HarrisonPortrait({ mood = 'neutre' }: { mood?: Mood }) {
  return (
    <Bust label={`John Harrison (${mood})`}>
      <path d="M18 240 C24 194 58 174 100 172 C142 174 176 194 182 240 Z" fill="#6e4a2c" strokeWidth="3" />
      <path d="M70 176 L100 236 L130 176" fill="none" stroke="#4e3220" strokeWidth="3" />
      {[118, 132, 146].map((y) => (
        <circle key={y} cx="118" cy={y + 50} r="4" fill="#c9a45c" strokeWidth="1.5" />
      ))}
      <path d="M76 168 Q100 186 124 168 L118 204 Q100 214 82 204 Z" fill="#f6f1e4" strokeWidth="2.5" />
      <path d="M88 138 h24 v34 h-24 Z" fill="#e2b994" strokeWidth="3" />
      {/* Perruque : rouleaux sur les oreilles, catogan */}
      <path d="M44 96 Q40 40 100 30 Q160 40 156 96 Q150 130 158 150 L136 150 L134 100 L66 100 L64 150 L42 150 Q50 130 44 96 Z" fill="#ece8e0" strokeWidth="3" />
      <ellipse cx="100" cy="104" rx="40" ry="54" fill="#e9c3a0" strokeWidth="3.5" />
      <path d="M70 130 Q74 150 88 156 M130 130 Q126 150 112 156" fill="none" strokeWidth="2" strokeOpacity="0.6" />
      <path d="M72 84 Q80 78 88 82 M112 82 Q120 78 128 84" fill="none" strokeWidth="1.6" strokeOpacity="0.5" />
      <ellipse cx="74" cy="124" rx="10" ry="7" fill="#d07a5e" opacity="0.3" stroke="none" />
      <ellipse cx="126" cy="124" rx="10" ry="7" fill="#d07a5e" opacity="0.3" stroke="none" />
      {[112, 132].map((y) => (
        <g key={y}>
          <ellipse cx="50" cy={y} rx="13" ry="10" fill="#ece8e0" strokeWidth="2.5" />
          <ellipse cx="150" cy={y} rx="13" ry="10" fill="#ece8e0" strokeWidth="2.5" />
        </g>
      ))}
      <path d="M60 50 Q100 34 140 50" fill="none" strokeWidth="1.5" strokeOpacity="0.4" />
      <g color="#e9c3a0">
        <Eyes left={82} right={118} y={104} size={7} mood={mood} lidded />
      </g>
      <Brows left={82} right={118} y={90} width={24} thickness={6} color="#d8d2c6" mood={mood} />
      <path d="M100 104 Q96 124 92 132 Q100 138 108 132" fill="#e2b18e" strokeWidth="3" />
      <Mouth x={100} y={146} width={22} mood={mood} lip="#8a4a3a" />
    </Bust>
  )
}

/** William Harrison (historique) : interprétation ; homme mûr, perruque poudrée, habit bleu-gris. */
export function WilliamPortrait({ mood = 'neutre' }: { mood?: Mood }) {
  return (
    <Bust label={`William Harrison (${mood})`}>
      <path d="M16 240 C22 192 58 172 100 170 C142 172 178 192 184 240 Z" fill="#4a5a6e" strokeWidth="3" />
      <path d="M72 174 L100 230 L128 174 Z" fill="#d9c08a" strokeWidth="2.5" />
      <path d="M80 166 Q100 184 120 166 L114 196 Q100 204 86 196 Z" fill="#fbf7ee" strokeWidth="2.5" />
      <path d="M88 136 h24 v36 h-24 Z" fill="#efc8a2" strokeWidth="3" />
      <path d="M46 92 Q44 36 100 28 Q156 36 154 92 L148 96 Q140 58 100 54 Q60 58 52 96 Z" fill="#d6d2ca" strokeWidth="3" />
      <ellipse cx="100" cy="102" rx="45" ry="52" fill="#f0c9a3" strokeWidth="3.5" />
      <ellipse cx="72" cy="122" rx="12" ry="8" fill="#e08a6a" opacity="0.35" stroke="none" />
      <ellipse cx="128" cy="122" rx="12" ry="8" fill="#e08a6a" opacity="0.35" stroke="none" />
      <path d="M48 74 Q52 50 76 44 M152 74 Q148 50 124 44" fill="none" stroke="#c4beb2" strokeWidth="8" />
      {[102, 122].map((y) => (
        <g key={y}>
          <ellipse cx="50" cy={y} rx="12" ry="9" fill="#d6d2ca" strokeWidth="2.5" />
          <ellipse cx="150" cy={y} rx="12" ry="9" fill="#d6d2ca" strokeWidth="2.5" />
        </g>
      ))}
      <g color="#f0c9a3">
        <Eyes left={82} right={118} y={100} size={8} mood={mood} />
      </g>
      <Brows left={82} right={118} y={84} width={24} thickness={5} color="#8a7258" mood={mood} />
      <path d="M100 102 L110 126 L98 128" fill="none" strokeWidth="3" />
      <Mouth x={100} y={142} width={24} mood={mood} />
    </Bust>
  )
}

/** Nevil Maskelyne (historique) : interprétation ; ecclésiastique, rabat blanc, habit noir, visage long. */
export function MaskelynePortrait({ mood = 'neutre' }: { mood?: Mood }) {
  return (
    <Bust label={`Nevil Maskelyne (${mood})`}>
      <path d="M20 240 C26 194 60 174 100 172 C140 174 174 194 180 240 Z" fill="#2b2a2e" strokeWidth="3" />
      <path d="M90 176 h9 v38 h-9 Z M101 176 h9 v38 h-9 Z" fill="#fbf9f2" strokeWidth="2" />
      <path d="M90 140 h20 v36 h-20 Z" fill="#ecc8a6" strokeWidth="3" />
      <path d="M50 90 Q48 30 100 24 Q152 30 150 90 Q146 120 152 146 L132 146 L130 96 L70 96 L68 146 L48 146 Q54 120 50 90 Z" fill="#c9c7c2" strokeWidth="3" />
      <ellipse cx="100" cy="100" rx="38" ry="58" fill="#efcdae" strokeWidth="3.5" />
      <ellipse cx="76" cy="122" rx="9" ry="7" fill="#e08a6a" opacity="0.3" stroke="none" />
      <ellipse cx="124" cy="122" rx="9" ry="7" fill="#e08a6a" opacity="0.3" stroke="none" />
      {[104, 124].map((y) => (
        <g key={y}>
          <ellipse cx="54" cy={y} rx="12" ry="9" fill="#c9c7c2" strokeWidth="2.5" />
          <ellipse cx="146" cy={y} rx="12" ry="9" fill="#c9c7c2" strokeWidth="2.5" />
        </g>
      ))}
      <g color="#efcdae">
        <Eyes left={84} right={116} y={98} size={7} mood={mood} />
      </g>
      <Brows left={84} right={116} y={84} width={20} thickness={4} color="#6a5a4a" mood={mood} arched />
      <path d="M100 96 L106 130 L96 132" fill="none" strokeWidth="3" />
      <Mouth x={100} y={146} width={16} mood={mood} lip="#8a4a3a" />
    </Bust>
  )
}

/**
 * Larcum Kendall (historique) : interprétation, aucun portrait de lui n'étant utilisé ;
 * artisan d'une cinquantaine d'années, petite perruque grise, chemise aux manches retroussées,
 * tablier de cuir et loupe d'horloger relevée sur le front.
 */
export function KendallPortrait({ mood = 'neutre' }: { mood?: Mood }) {
  return (
    <Bust label={`Larcum Kendall (${mood})`}>
      <path d="M22 240 C28 196 60 176 100 174 C140 176 172 196 178 240 Z" fill="#efe6d2" strokeWidth="3" />
      <path d="M56 186 L144 186 L150 240 L50 240 Z" fill="#8a5e3a" strokeWidth="3" />
      <path d="M64 186 L56 160 M136 186 L144 160" stroke="#6a4428" strokeWidth="5" fill="none" />
      <path d="M80 170 Q100 184 120 170 L116 190 Q100 198 84 190 Z" fill="#f6f1e4" strokeWidth="2.5" />
      <path d="M88 138 h24 v36 h-24 Z" fill="#e6bb96" strokeWidth="3" />
      <path d="M48 94 Q46 40 100 32 Q154 40 152 94 L146 100 Q140 62 100 58 Q60 62 54 100 Z" fill="#b9b4aa" strokeWidth="3" />
      <ellipse cx="100" cy="104" rx="43" ry="54" fill="#ebc29c" strokeWidth="3.5" />
      <ellipse cx="74" cy="126" rx="11" ry="7" fill="#d9785a" opacity="0.35" stroke="none" />
      <ellipse cx="126" cy="126" rx="11" ry="7" fill="#d9785a" opacity="0.35" stroke="none" />
      {[106, 126].map((y) => (
        <g key={y}>
          <ellipse cx="54" cy={y} rx="11" ry="9" fill="#b9b4aa" strokeWidth="2.5" />
          <ellipse cx="146" cy={y} rx="11" ry="9" fill="#b9b4aa" strokeWidth="2.5" />
        </g>
      ))}
      {/* Loupe d'horloger relevée sur le front */}
      <path d="M78 62 Q100 54 122 62" fill="none" stroke="#3a2a1e" strokeWidth="3" />
      <rect x="108" y="50" width="22" height="18" rx="6" fill="#2a2420" strokeWidth="2.5" />
      <ellipse cx="119" cy="59" rx="6" ry="5" fill="#9fb4c8" strokeWidth="1.5" />
      <g color="#ebc29c">
        <Eyes left={82} right={118} y={102} size={7} mood={mood} lidded />
      </g>
      <Brows left={82} right={118} y={88} width={22} thickness={5} color="#7a6a58" mood={mood} />
      <path d="M100 100 Q97 120 94 128 Q100 133 107 128" fill="#e0b08a" strokeWidth="3" />
      <Mouth x={100} y={144} width={20} mood={mood} lip="#8a4a3a" />
    </Bust>
  )
}

/** Stephen Demainbray (historique) : interprétation ; savant de cour âgé, perruque à rouleaux, habit vert sombre. */
export function DemainbrayPortrait({ mood = 'neutre' }: { mood?: Mood }) {
  return (
    <Bust label={`Stephen Demainbray (${mood})`}>
      <path d="M18 240 C24 194 58 174 100 172 C142 174 176 194 182 240 Z" fill="#3f5240" strokeWidth="3" />
      <path d="M70 176 L100 232 L130 176" fill="none" stroke="#2c3a2c" strokeWidth="3" />
      {[176, 194, 212].map((y) => (
        <circle key={y} cx="116" cy={y + 4} r="4" fill="#c9a45c" strokeWidth="1.5" />
      ))}
      <path d="M76 168 Q100 188 124 168 L120 210 Q100 222 80 210 Z" fill="#fbf7ee" strokeWidth="2.5" />
      <path d="M86 178 Q100 196 114 178 M84 194 Q100 210 116 194" fill="none" strokeWidth="1.5" strokeOpacity="0.5" />
      <path d="M88 138 h24 v34 h-24 Z" fill="#ecc6a2" strokeWidth="3" />
      <path d="M42 96 Q38 36 100 26 Q162 36 158 96 Q152 132 160 152 L138 152 L136 100 L64 100 L62 152 L40 152 Q48 132 42 96 Z" fill="#f1eee6" strokeWidth="3" />
      <ellipse cx="100" cy="106" rx="41" ry="54" fill="#efc8a4" strokeWidth="3.5" />
      <path d="M72 132 Q76 150 90 156 M128 132 Q124 150 110 156" fill="none" strokeWidth="2" strokeOpacity="0.55" />
      <ellipse cx="74" cy="126" rx="11" ry="8" fill="#d9785a" opacity="0.4" stroke="none" />
      <ellipse cx="126" cy="126" rx="11" ry="8" fill="#d9785a" opacity="0.4" stroke="none" />
      {[104, 124, 144].map((y) => (
        <g key={y}>
          <ellipse cx="48" cy={y} rx="13" ry="9" fill="#f1eee6" strokeWidth="2.5" />
          <ellipse cx="152" cy={y} rx="13" ry="9" fill="#f1eee6" strokeWidth="2.5" />
        </g>
      ))}
      <g color="#efc8a4">
        <Eyes left={83} right={117} y={104} size={7} mood={mood} lidded />
      </g>
      <Brows left={83} right={117} y={90} width={22} thickness={5} color="#cfc8ba" mood={mood} arched />
      <path d="M100 102 Q95 124 92 132 Q100 138 108 132" fill="#e4b490" strokeWidth="3" />
      <Mouth x={100} y={148} width={20} mood={mood} lip="#8a4a3a" />
    </Bust>
  )
}

/** William Wales (historique) : interprétation ; homme de trente-huit ans, cheveux naturels noués, habit de voyage brun. */
export function WalesPortrait({ mood = 'neutre' }: { mood?: Mood }) {
  return (
    <Bust label={`William Wales (${mood})`}>
      <path d="M16 240 C22 192 58 172 100 170 C142 172 178 192 184 240 Z" fill="#5a4636" strokeWidth="3" />
      <path d="M68 174 L100 226 L132 174" fill="#8a7a5a" strokeWidth="2.5" />
      <path d="M82 168 Q100 182 118 168 L114 192 Q100 200 86 192 Z" fill="#f4efe2" strokeWidth="2.5" />
      <path d="M88 136 h24 v36 h-24 Z" fill="#e8bf98" strokeWidth="3" />
      {/* Cheveux naturels, noués en arrière */}
      <path d="M50 100 Q42 40 100 32 Q158 40 150 100 L144 104 Q144 70 120 60 Q100 74 70 64 Q56 76 56 104 Z" fill="#5a3e28" strokeWidth="3" />
      <ellipse cx="100" cy="104" rx="44" ry="52" fill="#edc39c" strokeWidth="3.5" />
      <path d="M56 80 Q60 58 84 52 Q100 62 116 52 Q140 58 144 80 Q130 66 116 64 Q100 74 84 64 Q70 66 56 80 Z" fill="#5a3e28" strokeWidth="2.5" />
      <ellipse cx="72" cy="124" rx="12" ry="8" fill="#d9785a" opacity="0.45" stroke="none" />
      <ellipse cx="128" cy="124" rx="12" ry="8" fill="#d9785a" opacity="0.45" stroke="none" />
      <ellipse cx="56" cy="108" rx="7" ry="11" fill="#e8bf98" strokeWidth="2.5" />
      <ellipse cx="144" cy="108" rx="7" ry="11" fill="#e8bf98" strokeWidth="2.5" />
      <g color="#edc39c">
        <Eyes left={82} right={118} y={102} size={8} mood={mood} />
      </g>
      <Brows left={82} right={118} y={86} width={24} thickness={6} color="#4a3220" mood={mood} />
      <path d="M100 102 L111 126 L98 129" fill="none" strokeWidth="3" />
      <Mouth x={100} y={144} width={24} mood={mood} />
    </Bust>
  )
}

/** Samuel Rook (personnage inventé) : trapu, barbe broussailleuse, bonnet de laine. */
export function RookPortrait({ mood = 'neutre' }: { mood?: Mood }) {
  return (
    <Bust label={`Samuel Rook (${mood})`}>
      <path d="M10 240 C14 192 52 170 100 168 C148 170 186 192 190 240 Z" fill="#40506a" strokeWidth="3" />
      <circle cx="132" cy="214" r="6" fill="#d8b46a" strokeWidth="2" />
      <path d="M64 168 Q100 196 136 168 L128 204 L100 190 L72 204 Z" fill="#a8412a" strokeWidth="3" />
      <ellipse cx="38" cy="116" rx="12" ry="18" fill="#e3b48a" strokeWidth="3" />
      <ellipse cx="162" cy="116" rx="12" ry="18" fill="#e3b48a" strokeWidth="3" />
      <ellipse cx="100" cy="110" rx="62" ry="68" fill="#e8bc92" strokeWidth="3.5" />
      <ellipse cx="62" cy="128" rx="16" ry="11" fill="#d9785a" opacity="0.4" stroke="none" />
      <ellipse cx="138" cy="128" rx="16" ry="11" fill="#d9785a" opacity="0.4" stroke="none" />
      <path d="M40 118 Q38 176 72 196 Q86 210 100 202 Q114 210 128 196 Q162 176 160 118 Q148 150 130 148 Q100 160 70 148 Q52 150 40 118 Z" fill="#8a7258" strokeWidth="3" />
      <g color="#e8bc92">
        <Eyes left={76} right={124} y={98} size={9} mood={mood} />
      </g>
      <Brows left={76} right={124} y={80} width={30} thickness={8} color="#6e5a46" mood={mood} />
      <circle cx="100" cy="124" r="17" fill="#df9a74" strokeWidth="3" />
      <circle cx="94" cy="118" r="5" fill="#ffffff" opacity="0.65" stroke="none" />
      <Mouth x={100} y={160} width={28} mood={mood} lip="#5a4634" />
      <path d="M70 148 Q84 136 100 144 Q116 136 130 148 Q116 156 100 152 Q84 156 70 148 Z" fill="#6e5a46" strokeWidth="2.5" />
      <path d="M36 92 Q32 24 100 14 Q168 24 164 92 Q134 74 100 76 Q66 74 36 92 Z" fill="#9a3e28" strokeWidth="3.5" />
      <path d="M32 92 Q100 64 168 92 L164 74 Q100 48 36 74 Z" fill="#7e3020" strokeWidth="3" />
      {[60, 80, 100, 120, 140].map((x) => (
        <line key={x} x1={x} y1={26 + Math.abs(x - 100) / 3} x2={x - 2} y2={66} stroke="#6e2618" strokeWidth="2" />
      ))}
    </Bust>
  )
}
