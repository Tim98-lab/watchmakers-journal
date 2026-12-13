import { PaperGrain } from '../../../scenes/EngravingDefs'
import { SOMME_OUT } from './CantonnementDetails'
import { FieldTelephone, MessageBook, StaffMap, StormLantern, SyncForm } from './CommandementDetails'
import { DaviesFigure } from './TrancheesFigures2'

const OUT = SOMME_OUT

/** Poteaux d'étaiement de l'abri : x. */
const POSTS = [216, 600, 1140, 1496] as const

/** Marches de l'escalier d'entrée : y du nez de marche, largeur. */
const STEPS: readonly (readonly [number, number])[] = [
  [770, 150],
  [700, 136],
  [630, 122],
  [560, 108],
  [490, 94],
  [420, 80],
]

/**
 * Poste de commandement du bataillon, dans un abri près d'Albert, fin juin 1916
 * (viewBox 1600 × 1000). Abri creusé et étayé de madriers, parois de planches et de sacs à
 * terre, plafond de rondins ; la seule lumière vient de la lampe tempête et du jour pâle de
 * l'escalier d'entrée, à gauche. Carte au mur, table à tréteaux avec le téléphone de campagne,
 * le cahier des messages et la fiche vierge. Reconstitution ; les zones tactiles de
 * adventure.ts reprennent ces coordonnées.
 */
export function CommandementScene() {
  const planks = Array.from({ length: 16 }, (_, i) => 140 + i * 40)
  return (
    <g stroke={OUT} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="tr-pc-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a5044" />
          <stop offset="1" stopColor="#4a4238" />
        </linearGradient>
        <linearGradient id="tr-pc-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5e5240" />
          <stop offset="1" stopColor="#3a3228" />
        </linearGradient>
        <linearGradient id="tr-pc-timber" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5e4a34" />
          <stop offset="0.5" stopColor="#7e6446" />
          <stop offset="1" stopColor="#56432e" />
        </linearGradient>
        <linearGradient id="tr-pc-wood" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8e7048" />
          <stop offset="1" stopColor="#5e4630" />
        </linearGradient>
        <linearGradient id="tr-pc-wood-light" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a88a60" />
          <stop offset="1" stopColor="#7a6040" />
        </linearGradient>
        <linearGradient id="tr-pc-day" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c6cac6" />
          <stop offset="1" stopColor="#6e6c62" />
        </linearGradient>
        <radialGradient id="tr-pc-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#f6d68e" stopOpacity="0.55" />
          <stop offset="0.45" stopColor="#e8b868" stopOpacity="0.2" />
          <stop offset="1" stopColor="#e8b868" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="tr-pc-dark" cx="0.62" cy="0.42" r="0.85">
          <stop offset="0.35" stopColor="#14110e" stopOpacity="0" />
          <stop offset="1" stopColor="#14110e" stopOpacity="0.72" />
        </radialGradient>
      </defs>

      {/* Paroi du fond : planches horizontales */}
      <rect width="1600" height="800" fill="url(#tr-pc-wall)" stroke="none" />
      {planks.map((y) => (
        <path key={y} d={`M0 ${y} H1600`} strokeWidth="1.4" strokeOpacity="0.5" />
      ))}
      {Array.from({ length: 40 }, (_, i) => i).map((i) => {
        const y = 140 + (i % 16) * 40
        const x = 60 + ((i * 397) % 1500)
        return <path key={i} d={`M${x} ${y} v40`} strokeWidth="1" strokeOpacity="0.4" />
      })}
      {/* Sacs à terre au bas de la paroi */}
      {Array.from({ length: 34 }, (_, i) => i).map((i) => {
        const row = i < 18 ? 0 : 1
        const x = 220 + (row ? 22 : 0) + (i - row * 18) * 76
        const y = row ? 714 : 752
        return <rect key={i} x={x} y={y} width="72" height="40" rx="14" fill={row ? '#7a6c54' : '#6e624c'} strokeWidth="1.6" />
      })}

      {/* Entrée : l'escalier qui remonte vers le jour pâle */}
      <g>
        <path d="M30 800 L30 130 L200 130 L200 800 Z" fill="#2a241e" strokeWidth="2" />
        <path d="M44 130 L186 130 L186 320 L44 320 Z" fill="url(#tr-pc-day)" stroke="none" />
        {STEPS.map(([y, w], i) => (
          <g key={y}>
            <path d={`M${40 + i * 4} ${y} h${w} v${-14} h${-w} Z`} fill={i > 3 ? '#8a8476' : '#5e5446'} strokeWidth="1.6" />
            <path d={`M${40 + i * 4} ${y - 14} h${w} l-6 -56 h${-w + 12} Z`} fill={i > 3 ? '#6e685c' : '#3e362c'} strokeWidth="1.2" strokeOpacity="0.6" />
          </g>
        ))}
        {/* Couverture anti-gaz roulée au-dessus de l'entrée */}
        <rect x="26" y="118" width="182" height="26" rx="12" fill="#5e5a48" strokeWidth="2" />
        <path d="M60 144 v12 M170 144 v12" stroke="#8a7a5a" strokeWidth="2" />
      </g>

      {/* Plafond de rondins et poutre maîtresse */}
      <rect width="1600" height="104" fill="#3a3128" stroke="none" />
      {Array.from({ length: 20 }, (_, i) => i * 84).map((x) => (
        <ellipse key={x} cx={x + 40} cy="60" rx="40" ry="34" fill="#4e4132" strokeWidth="1.6" />
      ))}
      <rect y="96" width="1600" height="34" fill="url(#tr-pc-timber)" strokeWidth="2.4" />
      <path d="M0 108 H1600" strokeWidth="1" strokeOpacity="0.4" />

      {/* Poteaux d'étaiement et jambes de force */}
      {POSTS.map((x) => (
        <g key={x}>
          <rect x={x - 17} y="128" width="34" height="680" fill="url(#tr-pc-timber)" strokeWidth="2.4" />
          <path d={`M${x - 17} 150 L${x - 60} 130 M${x + 17} 150 L${x + 60} 130`} stroke="#5e4a34" strokeWidth="10" />
          <path d={`M${x - 8} 200 v40 M${x + 6} 420 v60`} strokeWidth="1" strokeOpacity="0.4" />
        </g>
      ))}

      <StaffMap />

      {/* Casque d'acier pendu à un clou, et musette */}
      <g>
        <path d="M1140 360 v8" strokeWidth="3" />
        <path d="M1104 404 Q1108 366 1140 364 Q1172 366 1176 404 Z" fill="#5e6450" strokeWidth="2" />
        <path d="M1094 404 Q1140 414 1186 404 Q1140 398 1094 404 Z" fill="#4e5442" strokeWidth="1.8" />
        <path d="M1150 404 q4 30 -10 40" fill="none" stroke="#6a4a30" strokeWidth="2" />
        <path d="M1144 440 L1180 452 L1176 520 L1132 512 Z" fill="#7a7254" strokeWidth="1.8" />
        <path d="M1140 452 L1178 462" strokeWidth="1.2" strokeOpacity="0.6" />
      </g>

      {/* Étagère : boîtes, bougies, bobine de fil */}
      <g>
        <rect x="660" y="300" width="300" height="12" fill="#7a6040" strokeWidth="1.8" />
        <path d="M680 312 l14 24 M940 312 l-14 24" stroke="#5e4a34" strokeWidth="6" />
        <rect x="680" y="262" width="60" height="38" fill="#8a7a5a" strokeWidth="1.6" />
        <rect x="748" y="270" width="44" height="30" fill="#6e6a5c" strokeWidth="1.6" />
        <circle cx="828" cy="282" r="18" fill="#5e4a34" strokeWidth="1.6" />
        <circle cx="828" cy="282" r="7" fill="#3a3128" strokeWidth="1.2" />
        <path d="M870 300 v-30 M884 300 v-26 M898 300 v-28" stroke="#e6dcc4" strokeWidth="6" />
      </g>

      {/* Couchette de rondins et de grillage, au fond à droite */}
      <g>
        <rect x="1520" y="420" width="80" height="22" fill="#6a5438" strokeWidth="2" />
        <path d="M1520 442 v300" stroke="#5e4a34" strokeWidth="8" />
        <path d="M1520 412 Q1560 400 1600 412 V420 H1520 Z" fill="#5a5444" strokeWidth="1.6" />
      </g>

      {/* Sol de caillebotis */}
      <rect y="792" width="1600" height="208" fill="url(#tr-pc-floor)" stroke="none" />
      {Array.from({ length: 22 }, (_, i) => i * 80 - 40).map((x) => (
        <path key={x} d={`M${x} 792 L${800 + (x - 800) * 1.5} 1000`} strokeWidth="1.4" strokeOpacity="0.45" />
      ))}
      {[820, 856, 900, 952].map((y) => (
        <path key={y} d={`M0 ${y} H1600`} strokeWidth="1.2" strokeOpacity="0.35" />
      ))}
      <path d="M0 792 H1600" strokeWidth="2" />

      {/* Table à tréteaux */}
      <g>
        <ellipse cx="840" cy="800" rx="330" ry="14" fill="#14110e" opacity="0.35" stroke="none" />
        <path d="M570 690 L556 800 M600 690 L614 800 M1080 690 L1066 800 M1110 690 L1124 800" stroke="#5e4a34" strokeWidth="9" />
        <path d="M562 750 H608 M1072 750 H1118" stroke="#5e4a34" strokeWidth="6" />
        <path d="M546 664 L1136 664 L1144 682 L538 682 Z" fill="#8a6f4a" strokeWidth="2.2" />
        <path d="M538 682 H1144 V694 H538 Z" fill="#5e4630" strokeWidth="2" />
        <path d="M700 666 L696 680 M880 666 V680 M1040 666 L1044 680" strokeWidth="1" strokeOpacity="0.4" />
      </g>

      <FieldTelephone />
      <MessageBook />
      <SyncForm />

      {/* Quart émaillé au bout de la table */}
      <g>
        <path d="M1104 640 h22 l-2 26 h-18 Z" fill="#c8ccc8" strokeWidth="1.6" />
        <path d="M1126 646 q10 2 0 14" fill="none" strokeWidth="1.6" />
        <path d="M1104 640 h22" stroke="#3e5a78" strokeWidth="2" />
      </g>

      {/* Caisse servant de siège */}
      <path d="M760 720 h120 v80 h-120 Z" fill="url(#tr-pc-wood)" strokeWidth="2" />
      <path d="M760 760 h120" strokeWidth="1" strokeOpacity="0.5" />

      <DaviesFigure x={1250} y={900} />

      {/* Obscurité de l'abri, puis halo de la lampe */}
      <rect width="1600" height="1000" fill="url(#tr-pc-dark)" stroke="none" pointerEvents="none" />
      <circle className="scene-glow" cx="1370" cy="250" r="520" fill="url(#tr-pc-glow)" stroke="none" pointerEvents="none" />

      <StormLantern cx={1370} />

      <PaperGrain width={1600} height={1000} />
    </g>
  )
}
