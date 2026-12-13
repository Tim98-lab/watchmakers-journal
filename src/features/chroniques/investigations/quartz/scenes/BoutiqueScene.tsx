import { AccutronMat, Coffret, Devanture, Enceinte, HorlogeMurale, MurDisques, OCHRE, ORANGE, OUT, RegistreEtPlatine, TEAK, TEAK_D, TEAK_L, TEAL, Telegramme, VitrineAstron } from './BoutiqueDetails'
import { FumikoFigure, ShotaFigure } from './QuartzFigures'

/** Éclats du terrazzo : x, y, rayon, teinte (pseudo-aléatoire, mais figé). */
const FLECKS: readonly (readonly [number, number, number, number])[] = Array.from({ length: 220 }, (_, i) => {
  const a = (i * 7919) % 1601
  const b = (i * 104729) % 397
  return [a, 606 + b, 1.5 + ((i * 31) % 4) * 0.7, i % 3] as const
})
const FLECK_COLORS = ['#8e8676', '#e2dac6', '#7a6050']

/**
 * Boutique d'horlogerie-bijouterie Arai, dans une rue de Ginza, le soir du 25 décembre 1969
 * (décor original, viewBox 1600 × 1000). Illustration imprimée de la fin des années 1960 :
 * aplats ocre, sarcelle, orange brûlé et teck, trame de points légère. Au fond, la devanture
 * vitrée sur la rue et ses néons ; à gauche la vitrine de l'Astron ; au centre le comptoir
 * (coffret, montre du client, registre et tourne-disque) ; à droite la pendule, les disques
 * et la grande enceinte. Fiction : la boutique, ses propriétaires et l'exemplaire exposé.
 * Les zones tactiles de adventure.ts reprennent les coordonnées des objets dessinés ici.
 */
export function BoutiqueScene() {
  return (
    <g stroke={OUT} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <pattern id="qz-bo-dots" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(25)">
          <circle cx="3.5" cy="3.5" r="1.25" fill="#2b2420" stroke="none" />
        </pattern>
        <linearGradient id="qz-bo-floorshade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b2420" stopOpacity="0.18" />
          <stop offset="0.4" stopColor="#2b2420" stopOpacity="0" />
          <stop offset="1" stopColor="#2b2420" stopOpacity="0.3" />
        </linearGradient>
      </defs>

      {/* Plafond et corniche de teck */}
      <rect width="1600" height="72" fill="#bfb294" stroke="none" />
      <rect y="66" width="1600" height="10" fill={TEAK_D} strokeWidth="2" />
      {/* Mur du fond, chaud, et soubassement de teck */}
      <rect y="76" width="1600" height="526" fill="#d8cbaa" stroke="none" />
      <rect y="76" width="1600" height="526" fill="url(#qz-bo-dots)" opacity="0.08" stroke="none" />
      <rect y="520" width="1600" height="82" fill={TEAK} strokeWidth="2" />
      {Array.from({ length: 40 }, (_, i) => i * 40 + 20).map((x) => (
        <line key={x} x1={x} y1="524" x2={x} y2="598" stroke={TEAK_D} strokeWidth="1.4" />
      ))}

      <Devanture />

      {/* Pendule, télégramme, disques au mur */}
      <HorlogeMurale cx={1256} cy={212} r={54} />
      <Telegramme />
      <MurDisques />

      {/* Sol de terrazzo, joints de laiton */}
      <rect y="600" width="1600" height="400" fill="#b2aa97" stroke="none" />
      {FLECKS.map(([x, y, r, k]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={FLECK_COLORS[k]} stroke="none" opacity="0.8" />
      ))}
      <line x1="0" y1="602" x2="1600" y2="602" strokeWidth="2.4" />
      {[650, 730, 850].map((y) => (
        <line key={y} x1="0" y1={y} x2="1600" y2={y} stroke="#a8915a" strokeWidth="2" opacity="0.7" />
      ))}
      {Array.from({ length: 11 }, (_, i) => i * 200 - 200).map((x) => (
        <line key={x} x1={800 + (x - 800) * 0.35} y1="602" x2={x} y2="1000" stroke="#a8915a" strokeWidth="2" opacity="0.7" />
      ))}
      <rect y="600" width="1600" height="400" fill="url(#qz-bo-floorshade)" stroke="none" />

      {/* Suspensions coniques en tôle émaillée */}
      {[250, 700, 1150].map((x) => (
        <g key={x}>
          <line x1={x} y1="76" x2={x} y2="100" strokeWidth="2" />
          <path d={`M${x - 34} 136 L${x - 12} 100 L${x + 12} 100 L${x + 34} 136 Z`} fill={ORANGE} strokeWidth="2" />
          <ellipse cx={x} cy="136" rx="34" ry="6" fill="#fff2c8" strokeWidth="1.6" />
        </g>
      ))}

      <VitrineAstron />

      <Enceinte />

      {/* Comptoir de teck à lattes, panneau sarcelle */}
      <ellipse cx="864" cy="904" rx="300" ry="10" fill="#1c1916" opacity="0.22" stroke="none" />
      <rect x="576" y="700" width="576" height="186" fill={TEAK} strokeWidth="2.6" />
      {Array.from({ length: 31 }, (_, i) => 594 + i * 18).map((x) => (
        <line key={x} x1={x} y1="708" x2={x} y2="880" stroke={TEAK_D} strokeWidth="1.4" />
      ))}
      <rect x="756" y="730" width="216" height="126" fill={TEAL} strokeWidth="2" />
      <circle cx="864" cy="793" r="34" fill="none" stroke={OCHRE} strokeWidth="3" />
      <circle cx="864" cy="793" r="20" fill={OCHRE} opacity="0.5" stroke="none" />
      <rect x="576" y="700" width="576" height="186" fill="url(#qz-bo-dots)" opacity="0.12" stroke="none" />
      <rect x="586" y="886" width="556" height="14" fill="#3a2416" strokeWidth="1.6" />
      <path d="M570 690 L1158 690 L1146 670 L582 670 Z" fill={TEAK_L} strokeWidth="2" />
      <rect x="566" y="688" width="596" height="14" fill="#8a5530" strokeWidth="2" />

      <Coffret />
      <AccutronMat />
      <RegistreEtPlatine />

      <FumikoFigure x={470} y={900} />
      <ShotaFigure x={1250} y={900} />

      {/* Trame de points de l'impression, sur l'ensemble */}
      <rect width="1600" height="1000" fill="url(#qz-bo-dots)" opacity="0.06" stroke="none" pointerEvents="none" />
    </g>
  )
}
