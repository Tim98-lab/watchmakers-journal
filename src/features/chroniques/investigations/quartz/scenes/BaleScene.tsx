import { PaperGrain } from '../../../scenes/EngravingDefs'
import { HalftonePattern, HalftoneVeil } from './AssemblageDetails'
import { QZ } from './QuartzStyle2'
import { BetaStand, CounterWithCertificate, MechanicalVitrine, NeuchatelReport, Visitor } from './BaleDetails'
import { JaquetFigure } from './QuartzFigures2'

/** Stands lointains de la halle : x, largeur, hauteur, couleur de la paroi, couleur de l'affiche. */
const FAR_STANDS: readonly (readonly [number, number, number, string, string])[] = [
  [0, 120, 170, '#e8e5dc', QZ.teal],
  [250, 150, 150, QZ.ochreLight, '#262624'],
  [760, 130, 190, '#e8e5dc', QZ.orange],
  [890, 120, 150, '#8fb3ac', '#f4f2ea'],
]

/** Suspensions en globe : x, longueur du câble. */
const GLOBES: readonly (readonly [number, number])[] = [
  [330, 60],
  [860, 40],
  [1000, 70],
  [1260, 50],
]

/**
 * Foire suisse de l'horlogerie à Bâle, avril 1970 (viewBox 1600 × 1000). Halle d'exposition
 * moderniste : charpente tridimensionnelle, suspensions en globe, sol clair. À gauche, le
 * compte rendu de Neuchâtel sur un pilier ; au centre, le stand blanc du Beta 21 au graphisme
 * suisse ; à droite, le stand de teck des chronomètres mécaniques, le comptoir de Jaquet et
 * sa vitrine. Reconstitution ; les zones tactiles de adventure.ts reprennent ces coordonnées.
 */
export function BaleScene() {
  return (
    <g stroke={QZ.line} strokeLinejoin="round" strokeLinecap="round" strokeWidth="2">
      <defs>
        <HalftonePattern id="qz-ba-dots" />
      </defs>

      {/* Mur du fond de la halle : béton clair, bandeau vitré haut */}
      <rect width="1600" height="640" fill="#bdbab0" stroke="none" />
      <rect y="130" width="1600" height="70" fill="#dfe3e0" stroke="none" />
      {Array.from({ length: 21 }, (_, i) => i * 80).map((x) => (
        <path key={x} d={`M${x} 130 V200`} strokeWidth="3" stroke="#6f7573" />
      ))}
      <path d="M0 200 H1600" strokeWidth="2" />
      {Array.from({ length: 20 }, (_, i) => 40 + i * 80).map((x) => (
        <path key={x} d={`M${x} 210 V640`} strokeWidth="1" strokeOpacity="0.2" />
      ))}

      {/* Charpente tridimensionnelle du plafond */}
      <rect width="1600" height="130" fill="#5b605e" stroke="none" />
      <g stroke="#8f9594" strokeWidth="2">
        {Array.from({ length: 21 }, (_, i) => i * 80).map((x) => (
          <path key={x} d={`M${x} 20 L${x + 40} 110 L${x + 80} 20`} fill="none" />
        ))}
        <path d="M0 20 H1600 M0 110 H1600" />
      </g>
      <path d="M0 130 H1600" strokeWidth="3" />

      {/* Stands lointains : parois colorées et petites affiches */}
      {FAR_STANDS.map(([x, w, h, wall, poster]) => (
        <g key={x}>
          <rect x={x} y={640 - h - 40} width={w} height={h} fill={wall} strokeWidth="1.6" />
          <rect x={x} y={640 - h - 52} width={w} height="12" fill="#262624" strokeWidth="1.2" />
          <rect x={x + 16} y={640 - h - 24} width={w * 0.34} height={w * 0.44} fill={poster} strokeWidth="1.2" />
          <circle cx={x + 16 + w * 0.17} cy={640 - h - 24 + w * 0.22} r={w * 0.11} fill="none" stroke={wall} strokeWidth="2.4" />
          <path d={`M${x + w * 0.56} ${640 - h - 20} h${w * 0.3} M${x + w * 0.56} ${640 - h - 10} h${w * 0.22}`} strokeWidth="2.4" strokeOpacity="0.5" />
          <rect x={x + 10} y={600} width={w - 20} height="40" fill="#e8e5dc" strokeWidth="1.4" />
        </g>
      ))}

      {/* Sol de la halle : grandes dalles claires */}
      <rect y="640" width="1600" height="360" fill="#9b978c" stroke="none" />
      <path d="M0 640 H1600" strokeWidth="2.4" />
      {Array.from({ length: 17 }, (_, i) => i * 100).map((x) => (
        <path key={x} d={`M${x} 640 L${800 + (x - 800) * 2.6} 1000`} strokeWidth="1" strokeOpacity="0.25" />
      ))}
      {[668, 712, 780, 880].map((y) => (
        <path key={y} d={`M0 ${y} H1600`} strokeWidth="1" strokeOpacity="0.25" />
      ))}

      {/* Visiteurs au loin, dans l'allée */}
      <Visitor x={292} y={628} s={0.2} kind="suit" hair="#6a6a64" />
      <Visitor x={800} y={610} s={0.24} kind="mini" hair="#c9973f" />
      <Visitor x={848} y={604} s={0.23} kind="turtleneck" />
      <Visitor x={944} y={606} s={0.24} kind="suit" />
      <Visitor x={980} y={612} s={0.25} kind="coat" hair="#3a2a22" />

      {/* Pilier de béton et compte rendu de Neuchâtel */}
      <g>
        <rect x="132" y="130" width="100" height="530" fill="#d2cfc6" strokeWidth="2" />
        <rect x="206" y="130" width="26" height="530" fill="url(#qz-ba-dots)" opacity="0.3" stroke="none" />
        <path d="M132 660 h100" strokeWidth="2" />
      </g>
      <NeuchatelReport />

      {/* Visiteurs devant le pilier, plus proches */}
      <Visitor x={336} y={700} s={0.36} kind="suit" hair="#4a3424" />
      <Visitor x={372} y={694} s={0.33} kind="coat" hair="#8a5a2a" />

      <BetaStand />

      {/* Stand des chronomètres mécaniques : paroi de teck, enseigne en lettres à empattements */}
      <g>
        <rect x="1010" y="236" width="590" height="414" fill={QZ.teak} strokeWidth="2.2" />
        {Array.from({ length: 14 }, (_, i) => 1050 + i * 42).map((x) => (
          <path key={x} d={`M${x} 236 V650`} stroke={QZ.teakDark} strokeWidth="1.6" strokeOpacity="0.6" />
        ))}
        <rect x="1010" y="236" width="590" height="20" fill={QZ.teakDark} strokeWidth="2" />
        <text x="1036" y="306" fontFamily="Georgia, 'Times New Roman', serif" fontSize="25" letterSpacing="3" fill={QZ.brass} stroke="none" textLength="236" lengthAdjust="spacingAndGlyphs">
          CHRONOMÈTRES
        </text>
        <path d="M1036 320 H1272" stroke={QZ.brass} strokeWidth="2" />
        <path d="M1010 650 H1600 V664 H1010 Z" fill={QZ.teakDark} strokeWidth="2" />
      </g>

      <CounterWithCertificate />
      <MechanicalVitrine />

      {/* Suspensions en globe, devant les stands */}
      {GLOBES.map(([x, l]) => (
        <g key={x}>
          <path d={`M${x} 130 v${l}`} strokeWidth="1.4" />
          <circle cx={x} cy={130 + l + 18} r="18" fill="#f6f4ec" strokeWidth="2" />
          <path d={`M${x - 8} ${130 + l + 10} q4 -4 10 -4`} fill="none" stroke="#ffffff" strokeWidth="2.4" />
        </g>
      ))}

      <JaquetFigure x={1130} y={900} />

      <HalftoneVeil id="qz-ba-dots" />
      <PaperGrain width={1600} height={1000} />
    </g>
  )
}
