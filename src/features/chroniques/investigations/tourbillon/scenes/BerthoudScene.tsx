import { Hourglass, PaperGrain } from '../../../scenes/EngravingDefs'
import { AstronomicalRegulator, AtlanticChart, Globe, MarineClock } from './BerthoudDetails'
import { PARIS_OUT } from './BreguetDetails'
import { BerthoudFigure } from './TourbillonFigures'

const OUT = PARIS_OUT

/** Teintes des reliures : veau brun, maroquin rouge, vélin. */
const BINDINGS = ['#6a4028', '#7a2e24', '#5a3a26', '#8a5a34', '#4a3022', '#d8cdb0'] as const

/** Largeurs des volumes d'un rayon (motif répété, décalé d'un rayon à l'autre). */
const WIDTHS = [18, 24, 16, 28, 20, 22, 14, 26, 20, 18, 24] as const

/**
 * Cabinet de travail de Ferdinand Berthoud, horloger mécanicien de la Marine, début juillet 1801
 * (viewBox 1600 × 1000). Reconstitution : sa résidence de 1801 n'est pas établie, la fenêtre ne
 * montre donc que le ciel entre des rideaux. Bleu plus sombre que l'atelier Breguet : boiseries,
 * traités reliés, carte de l'Atlantique, horloge marine en suspension à la Cardan, globe, octant,
 * baromètre et pendule astronomique. Les zones tactiles de adventure.ts reprennent ces coordonnées.
 */
export function BerthoudScene() {
  const boards = Array.from({ length: 21 }, (_, i) => i * 80)
  return (
    <g stroke={OUT} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="ber-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8e9eb0" />
          <stop offset="1" stopColor="#617286" />
        </linearGradient>
        <linearGradient id="ber-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7a6a58" />
          <stop offset="1" stopColor="#3e342c" />
        </linearGradient>
        <linearGradient id="ber-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e8eef2" />
          <stop offset="1" stopColor="#b8c8d4" />
        </linearGradient>
        <linearGradient id="ber-drape" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1c2c4c" />
          <stop offset="0.5" stopColor="#34507e" />
          <stop offset="1" stopColor="#1c2c4c" />
        </linearGradient>
        <linearGradient id="ber-acajou" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a5236" />
          <stop offset="1" stopColor="#52301e" />
        </linearGradient>
        <linearGradient id="ber-brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0d793" />
          <stop offset="1" stopColor="#a47b35" />
        </linearGradient>
        <linearGradient id="ber-gilt" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6e3a0" />
          <stop offset="1" stopColor="#b48a38" />
        </linearGradient>
        <linearGradient id="ber-parchment" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2e8cc" />
          <stop offset="1" stopColor="#d8c8a0" />
        </linearGradient>
        <radialGradient id="ber-globe" cx="0.38" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#f2e8cc" />
          <stop offset="1" stopColor="#b8a478" />
        </radialGradient>
        <radialGradient id="ber-vignette" cx="0.5" cy="0.5" r="0.76">
          <stop offset="0.5" stopColor="#0e1420" stopOpacity="0" />
          <stop offset="1" stopColor="#0e1420" stopOpacity="0.62" />
        </radialGradient>
        <filter id="ber-blur" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>

      {/* Murs bleus à boiseries, corniche dorée, parquet sombre */}
      <rect width="1600" height="700" fill="url(#ber-wall)" stroke="none" />
      <rect width="1600" height="44" fill="#56667a" strokeWidth="2" />
      <rect y="44" width="1600" height="8" fill="url(#ber-gilt)" strokeWidth="1.4" />
      {[340, 1000, 1180].map((x) => (
        <rect key={x} x={x} y="84" width={x === 1180 ? 160 : 150} height="440" fill="none" strokeWidth="1.8" strokeOpacity="0.45" />
      ))}
      <rect y="560" width="1600" height="140" fill="#56667a" stroke="none" />
      <rect y="552" width="1600" height="10" fill="#6e7e92" strokeWidth="2" />
      {Array.from({ length: 8 }, (_, i) => 20 + i * 200).map((x) => (
        <rect key={x} x={x} y="578" width="170" height="104" fill="none" strokeWidth="1.6" strokeOpacity="0.5" />
      ))}
      <rect y="700" width="1600" height="300" fill="url(#ber-floor)" stroke="none" />
      {boards.map((x) => (
        <line key={x} x1={x} y1="700" x2={800 + (x - 800) * 1.4} y2="1000" strokeWidth="1.6" strokeOpacity="0.4" />
      ))}
      <rect y="692" width="1600" height="12" fill="#3e4a5a" strokeWidth="2" />

      {/* Fenêtre entre de lourds rideaux : le ciel seul */}
      <g>
        <rect x="700" y="120" width="240" height="320" fill="url(#ber-sky)" strokeWidth="2.5" />
        <path d="M730 180 q24 -12 48 0 q18 -8 36 4 q-8 10 -36 6 q-24 4 -48 -10 Z" fill="#ffffff" opacity="0.7" stroke="none" />
        <line x1="820" y1="120" x2="820" y2="440" stroke="#d8dee2" strokeWidth="7" />
        {[200, 280, 360].map((y) => (
          <line key={y} x1="700" y1={y} x2="940" y2={y} stroke="#d8dee2" strokeWidth="5" />
        ))}
        <rect x="690" y="440" width="260" height="14" rx="2" fill="#6e7e92" strokeWidth="2" />
        <path d="M676 90 Q700 260 690 470 L730 470 Q742 300 760 100 Z" fill="url(#ber-drape)" strokeWidth="2.2" />
        <path d="M964 90 Q940 260 950 470 L910 470 Q898 300 880 100 Z" fill="url(#ber-drape)" strokeWidth="2.2" />
        <path d="M670 84 h300 v22 q-150 26 -300 0 Z" fill="url(#ber-drape)" strokeWidth="2.2" />
        <path d="M670 106 q150 26 300 0" fill="none" stroke="url(#ber-gilt)" strokeWidth="4" />
        <circle cx="700" cy="330" r="7" fill="url(#ber-gilt)" strokeWidth="1.4" />
        <circle cx="940" cy="330" r="7" fill="url(#ber-gilt)" strokeWidth="1.4" />
      </g>

      <AtlanticChart />

      {/* Octant suspendu au mur */}
      <g>
        <circle cx="1090" cy="166" r="4" fill="url(#ber-brass)" strokeWidth="1.2" />
        <path d="M1090 170 L1046 300 M1090 170 L1134 300" stroke="#3a2a22" strokeWidth="6" />
        <path d="M1046 300 Q1090 316 1134 300" fill="none" stroke="#3a2a22" strokeWidth="8" />
        <path d="M1048 296 Q1090 311 1132 296" fill="none" stroke="#e8e2cc" strokeWidth="3" />
        <path d="M1090 172 L1100 296" stroke="url(#ber-brass)" strokeWidth="3" />
        <rect x="1078" y="200" width="16" height="10" fill="#9ab4c4" strokeWidth="1.2" />
        <path d="M1058 240 h-12 v14 h12" fill="none" strokeWidth="1.6" />
      </g>

      {/* Baromètre à mercure, en caisse d'acajou */}
      <g>
        <rect x="1232" y="150" width="34" height="390" rx="12" fill="url(#ber-acajou)" strokeWidth="2.2" />
        <circle cx="1249" cy="146" r="8" fill="url(#ber-gilt)" strokeWidth="1.4" />
        <rect x="1238" y="176" width="22" height="90" fill="url(#ber-parchment)" strokeWidth="1.2" />
        {[188, 202, 216, 230, 244, 258].map((y) => (
          <line key={y} x1="1240" y1={y} x2="1248" y2={y} strokeWidth="1" />
        ))}
        <line x1="1253" y1="180" x2="1253" y2="520" stroke="#b9c0c8" strokeWidth="3" />
        <line x1="1253" y1="226" x2="1253" y2="520" stroke="#6e7680" strokeWidth="3" />
        <ellipse cx="1249" cy="522" rx="14" ry="10" fill="url(#ber-brass)" strokeWidth="1.6" />
      </g>

      {/* Bibliothèque des traités */}
      <g>
        <ellipse cx="190" cy="902" rx="150" ry="12" fill="#0e1420" opacity="0.4" stroke="none" filter="url(#ber-blur)" />
        <path d="M54 122 h272 v18 h-272 Z" fill="url(#ber-acajou)" strokeWidth="2.4" />
        <path d="M60 140 h260 v6 h-260 Z" fill="url(#ber-gilt)" strokeWidth="1.2" />
        <rect x="64" y="146" width="252" height="750" fill="url(#ber-acajou)" strokeWidth="2.5" />
        <rect x="74" y="156" width="232" height="600" fill="#2a1a12" strokeWidth="2" />
        {[0, 1, 2, 3, 4].map((r) => {
          const base = 270 + r * 120
          let x = 78
          return (
            <g key={r}>
              {WIDTHS.map((_, j) => {
                const k = (j + r * 3) % WIDTHS.length
                const width = WIDTHS[k] ?? 20
                const h = 96 - ((j * 7 + r * 5) % 18)
                const fill = BINDINGS[(j + r) % BINDINGS.length]
                const bx = x
                x += width + 1
                if (bx + width > 302) return null
                return (
                  <g key={j}>
                    <rect x={bx} y={base - h} width={width} height={h} rx="1.5" fill={fill} strokeWidth="1.4" />
                    <path d={`M${bx + 2} ${base - h + 12} h${width - 4} M${bx + 2} ${base - 14} h${width - 4}`} stroke="#d8c07a" strokeWidth="1.4" />
                    {width > 18 && <rect x={bx + 3} y={base - h + 22} width={width - 6} height="12" fill="#7a2e24" stroke="#d8c07a" strokeWidth="0.8" />}
                  </g>
                )
              })}
              <rect x="74" y={base} width="232" height="8" fill="#6a3e26" strokeWidth="1.6" />
            </g>
          )
        })}
        {/* Volume posé à plat, une lunette sur le dessus du meuble */}
        <rect x="230" y="246" width="70" height="16" fill="#7a2e24" strokeWidth="1.4" />
        <path d="M84 108 L230 92 L232 104 L86 120 Z" fill="url(#ber-brass)" strokeWidth="1.8" />
        <path d="M120 104 v18 M200 96 v24" stroke="#3a2a22" strokeWidth="3" />
        <rect x="80" y="770" width="220" height="116" fill="none" strokeWidth="1.6" strokeOpacity="0.6" />
        <line x1="190" y1="770" x2="190" y2="886" strokeWidth="1.6" strokeOpacity="0.6" />
        <circle cx="180" cy="830" r="3.5" fill="url(#ber-gilt)" strokeWidth="1" />
        <circle cx="200" cy="830" r="3.5" fill="url(#ber-gilt)" strokeWidth="1" />
      </g>

      {/* Bureau de travail : mémoire en cours, compas, sablier de bord */}
      <g>
        <ellipse cx="470" cy="902" rx="140" ry="12" fill="#0e1420" opacity="0.4" stroke="none" filter="url(#ber-blur)" />
        <path d="M356 720 L362 896 M584 720 L578 896" stroke="#4a2c1e" strokeWidth="11" />
        <path d="M346 650 L594 650 L600 668 L340 668 Z" fill="#2e4a3e" strokeWidth="2.2" />
        <rect x="342" y="668" width="256" height="52" fill="url(#ber-acajou)" strokeWidth="2.2" />
        <rect x="356" y="676" width="228" height="36" rx="2" fill="none" strokeWidth="1.4" strokeOpacity="0.6" />
        <circle cx="470" cy="694" r="4" fill="url(#ber-gilt)" strokeWidth="1" />
        <path d="M372 656 L470 658 L466 618 L382 612 Z" fill="#f6f1e2" strokeWidth="1.6" />
        {[622, 630, 638, 646].map((y) => (
          <line key={y} x1="388" y1={y} x2="460" y2={y + 2} strokeWidth="1" strokeOpacity="0.5" />
        ))}
        <path d="M476 652 L518 618 M482 654 L520 622" stroke="#b9c0c8" strokeWidth="2.4" />
        <circle cx="518" cy="618" r="4" fill="url(#ber-brass)" strokeWidth="1.2" />
        <rect x="530" y="628" width="18" height="22" rx="3" fill="#22262e" strokeWidth="1.6" />
        <path d="M540 630 Q552 600 566 580 Q560 606 544 632 Z" fill="#f4efe2" strokeWidth="1.2" />
        <Hourglass cx={570} top={606} h={44} w={22} />
      </g>

      <MarineClock />
      <Globe />
      <AstronomicalRegulator />

      <BerthoudFigure x={1090} y={900} />

      <rect width="1600" height="1000" fill="url(#ber-vignette)" stroke="none" pointerEvents="none" />
      <PaperGrain width={1600} height={1000} />
    </g>
  )
}
