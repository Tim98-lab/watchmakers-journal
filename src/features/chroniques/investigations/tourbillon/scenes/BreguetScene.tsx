import { PaperGrain } from '../../../scenes/EngravingDefs'
import { BreguetBackBench, BreguetRegulator, BreguetWall, CageDrawing, PARIS_OUT } from './BreguetDetails'
import { AntoineFigure, BreguetFigure } from './TourbillonFigures'

const OUT = PARIS_OUT

/** Maisons de la rive droite, au-delà du grand bras : x, largeur, hauteur, teinte. */
const HOUSES: readonly (readonly [number, number, number, string])[] = [
  [80, 30, 52, '#d9d6cc'],
  [110, 26, 60, '#cfd2cf'],
  [136, 34, 48, '#e0dccf'],
  [170, 28, 58, '#d4d4cc'],
  [198, 32, 50, '#dcd8ce'],
  [230, 30, 56, '#cfd2cf'],
]

/** Reflets du fleuve : y, x de départ, longueur. */
const RIPPLES: readonly (readonly [number, number, number])[] = [
  [352, 100, 24],
  [364, 190, 30],
  [380, 130, 34],
  [398, 210, 28],
  [416, 92, 40],
  [436, 160, 44],
  [458, 100, 36],
  [480, 200, 50],
  [500, 120, 56],
  [520, 90, 44],
]

/**
 * Atelier d'Abraham-Louis Breguet, quai de l'Horloge, au nord de l'île de la Cité, fin juin 1801
 * (viewBox 1600 × 1000). Paris du Consulat : lavis gris-bleu et ivoire, rehauts dorés, lumière
 * égale du nord tombant des fenêtres sur le grand bras de la Seine. Au mur, le dessin du
 * régulateur à tourbillon ; sur l'établi, le balancier d'étude lesté de cire, une montre de
 * souscription et le registre. Le lieu est historique ; l'intérieur est une reconstitution
 * (aucun numéro de rue). Les zones tactiles de adventure.ts reprennent ces coordonnées.
 */
export function BreguetScene() {
  const boards = Array.from({ length: 21 }, (_, i) => i * 80)
  return (
    <g stroke={OUT} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="bre-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e8e9e2" />
          <stop offset="1" stopColor="#c6cdcd" />
        </linearGradient>
        <linearGradient id="bre-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9bfa8" />
          <stop offset="1" stopColor="#8e8676" />
        </linearGradient>
        <linearGradient id="bre-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4f7f6" />
          <stop offset="1" stopColor="#d4dee3" />
        </linearGradient>
        <linearGradient id="bre-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a9bac2" />
          <stop offset="1" stopColor="#6f8794" />
        </linearGradient>
        <linearGradient id="bre-acajou" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b98258" />
          <stop offset="1" stopColor="#7c4c32" />
        </linearGradient>
        <linearGradient id="bre-brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0d793" />
          <stop offset="1" stopColor="#a47b35" />
        </linearGradient>
        <linearGradient id="bre-gilt" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6e3a0" />
          <stop offset="1" stopColor="#b48a38" />
        </linearGradient>
        <linearGradient id="bre-steel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#eef2f4" />
          <stop offset="1" stopColor="#8a96a0" />
        </linearGradient>
        <linearGradient id="bre-silver" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4f6f6" />
          <stop offset="1" stopColor="#a8b0b4" />
        </linearGradient>
        <linearGradient id="bre-light" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f4f8ff" stopOpacity="0.28" />
          <stop offset="1" stopColor="#f4f8ff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="bre-vignette" cx="0.5" cy="0.5" r="0.78">
          <stop offset="0.55" stopColor="#1a2230" stopOpacity="0" />
          <stop offset="1" stopColor="#1a2230" stopOpacity="0.5" />
        </radialGradient>
        <filter id="bre-blur" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <clipPath id="bre-glass">
          <rect x="82" y="132" width="176" height="396" />
        </clipPath>
      </defs>

      {/* Mur clair, lambris d'appui, parquet */}
      <rect width="1600" height="694" fill="url(#bre-wall)" stroke="none" />
      <rect y="560" width="1600" height="134" fill="#d2d8d6" stroke="none" />
      <rect y="556" width="1600" height="8" fill="#e4e4da" strokeWidth="2" />
      {Array.from({ length: 8 }, (_, i) => 20 + i * 200).map((x) => (
        <rect key={x} x={x} y="578" width="170" height="94" fill="none" strokeWidth="1.6" strokeOpacity="0.5" />
      ))}
      <rect y="694" width="1600" height="306" fill="url(#bre-floor)" stroke="none" />
      {boards.map((x) => (
        <line key={x} x1={x} y1="694" x2={800 + (x - 800) * 1.4} y2="1000" strokeWidth="1.6" strokeOpacity="0.35" />
      ))}
      {[760, 840, 930].map((y) => (
        <line key={y} x1="0" y1={y} x2="1600" y2={y} strokeWidth="1" strokeOpacity="0.2" />
      ))}
      <rect y="686" width="1600" height="10" fill="#b8b8ae" strokeWidth="2" />

      <BreguetWall />

      {/* Fenêtre au nord : le grand bras de la Seine et la rive droite */}
      <g>
        <path d="M52 104 h236 v12 h-236 Z" fill="url(#bre-gilt)" strokeWidth="1.8" />
        <rect x="66" y="116" width="208" height="428" fill="#eceae2" strokeWidth="2.5" />
        <g clipPath="url(#bre-glass)">
          <rect x="82" y="132" width="176" height="396" fill="url(#bre-sky)" stroke="none" />
          <path d="M96 180 q24 -14 48 0 q20 -10 40 4 q-8 10 -40 8 q-24 6 -48 -12 Z" fill="#ffffff" opacity="0.8" stroke="none" />
          <path d="M190 226 q20 -10 40 0 q16 -8 30 4 q-6 8 -30 6 q-20 4 -40 -10 Z" fill="#ffffff" opacity="0.7" stroke="none" />
          {HOUSES.map(([x, w, h, fill]) => (
            <g key={x} strokeWidth="1.4">
              <path d={`M${x} 330 V${330 - h + 12} L${x + 4} ${330 - h} H${x + w - 4} L${x + w} ${330 - h + 12} V330 Z`} fill={fill} />
              <rect x={x + w / 2 - 3} y={330 - h - 8} width="6" height="10" fill="#b9a89a" strokeWidth="1" />
              {[0, 1, 2].map((r) => (
                <g key={r}>
                  <rect x={x + 5} y={330 - h + 16 + r * 12} width="5" height="7" fill="#8e9ca6" strokeWidth="0.6" />
                  <rect x={x + w - 10} y={330 - h + 16 + r * 12} width="5" height="7" fill="#8e9ca6" strokeWidth="0.6" />
                </g>
              ))}
            </g>
          ))}
          {/* Quai de la rive droite, puis le grand bras de la Seine */}
          <rect x="82" y="326" width="176" height="12" fill="#bdb6a6" strokeWidth="1.2" />
          <rect x="82" y="338" width="176" height="190" fill="url(#bre-water)" stroke="none" />
          <path d="M210 372 h22 l-3 4 h-16 Z" fill="#6a5040" strokeWidth="1" />
          <path d="M150 470 h50 l-6 8 h-38 Z" fill="#6a5040" strokeWidth="1.4" />
          <path d="M175 470 v-26" strokeWidth="1.6" />
          <g className="scene-shimmer" stroke="#eef4f6" strokeOpacity="0.7" strokeWidth="2">
            {RIPPLES.map(([y, x, l]) => (
              <line key={`${y}-${x}`} x1={x} y1={y} x2={x + l} y2={y} />
            ))}
          </g>
        </g>
        {/* Croisée : deux vantaux, petits bois, espagnolette */}
        {[226, 320, 424].map((y) => (
          <line key={y} x1="82" y1={y} x2="258" y2={y} stroke="#e4e2d8" strokeWidth="6" />
        ))}
        <rect x="164" y="132" width="12" height="396" fill="#e4e2d8" strokeWidth="1.6" />
        <rect x="167" y="132" width="6" height="396" fill="url(#bre-brass)" strokeWidth="1" />
        <rect x="82" y="132" width="176" height="396" fill="none" strokeWidth="2" />
        <rect x="56" y="528" width="228" height="22" rx="2" fill="#e4e2d8" strokeWidth="2.5" />
        {/* Rideaux de mousseline relevés */}
        <path d="M60 120 Q86 300 66 540 L60 540 Z" fill="#f6f4ec" fillOpacity="0.85" strokeWidth="1.6" />
        <path d="M280 120 Q254 300 274 540 L280 540 Z" fill="#f6f4ec" fillOpacity="0.85" strokeWidth="1.6" />
      </g>

      {/* Lumière froide et égale venue du nord */}
      <path d="M82 132 L258 132 L900 900 L120 900 Z" fill="url(#bre-light)" stroke="none" pointerEvents="none" />

      {/* Le dessin aquarellé épinglé au mur */}
      <g>
        <path d="M314 184 L506 178 L510 368 L310 372 Z" fill="#f6f1e2" strokeWidth="2.4" />
        <path d="M322 192 L498 187 L501 360 L319 363 Z" fill="none" strokeWidth="1" strokeOpacity="0.5" />
        <CageDrawing cx={400} cy={286} scale={0.92} />
        {[
          [320, 190],
          [500, 184],
          [503, 362],
          [316, 366],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="url(#bre-brass)" strokeWidth="1.2" />
        ))}
      </g>

      <BreguetBackBench />
      <BreguetRegulator />

      {/* Petite table sous la fenêtre : tour d'horloger, burins */}
      <g>
        <ellipse cx="180" cy="900" rx="130" ry="12" fill="#1a2230" opacity="0.3" stroke="none" filter="url(#bre-blur)" />
        <rect x="70" y="640" width="220" height="14" rx="2" fill="#b98a5e" strokeWidth="2.2" />
        <rect x="78" y="654" width="204" height="50" fill="url(#bre-acajou)" strokeWidth="2.2" />
        <circle cx="180" cy="679" r="4" fill="url(#bre-brass)" strokeWidth="1" />
        <path d="M86 704 L94 894 M274 704 L266 894" stroke="#7c4c32" strokeWidth="9" />
        <path d="M92 860 H268" stroke="#7c4c32" strokeWidth="6" />
        <rect x="100" y="620" width="150" height="20" rx="2" fill="#6e7a84" strokeWidth="2" />
        <rect x="116" y="582" width="20" height="40" rx="3" fill="url(#bre-steel)" strokeWidth="1.8" />
        <rect x="210" y="582" width="20" height="40" rx="3" fill="url(#bre-steel)" strokeWidth="1.8" />
        <line x1="136" y1="596" x2="210" y2="596" stroke="#9aa3a8" strokeWidth="3" />
        <circle cx="172" cy="596" r="8" fill="url(#bre-brass)" strokeWidth="1.4" />
      </g>

      {/* Établi du premier plan, en acajou clair */}
      <g>
        <ellipse cx="895" cy="902" rx="330" ry="16" fill="#1a2230" opacity="0.35" stroke="none" filter="url(#bre-blur)" />
        <path d="M612 724 L618 896 M1172 724 L1166 896" stroke="#6e4028" strokeWidth="16" />
        <path d="M624 864 H1162" stroke="#6e4028" strokeWidth="9" />
        <path d="M604 644 L1186 644 L1192 664 L598 664 Z" fill="#c89a6c" strokeWidth="2.4" />
        <rect x="602" y="664" width="586" height="62" fill="url(#bre-acajou)" strokeWidth="2.4" />
        {[614, 810, 1006].map((x) => (
          <g key={x}>
            <rect x={x} y="672" width="176" height="46" rx="2" fill="none" strokeWidth="1.6" strokeOpacity="0.7" />
            <circle cx={x + 88} cy="695" r="4.5" fill="url(#bre-gilt)" strokeWidth="1" />
          </g>
        ))}
        <path d="M602 726 H1188" stroke="url(#bre-gilt)" strokeWidth="3" />
        {/* Brucelles, tournevis et burette */}
        <path d="M828 652 L846 640 M830 656 L848 644" stroke="#8a96a0" strokeWidth="2" />
        <path d="M612 650 h26" stroke="#7a4a30" strokeWidth="5" />
        <path d="M638 650 h12" stroke="#8a96a0" strokeWidth="2" />
        <path d="M996 654 l4 -14 h6 l4 14 Z" fill="url(#bre-brass)" strokeWidth="1.2" />
      </g>

      {/* Balancier d'étude dans son bâti d'essai, une boulette de cire sur la serge */}
      <g>
        <rect x="652" y="634" width="156" height="14" rx="2" fill="#7c4c32" strokeWidth="2" />
        <rect x="664" y="574" width="12" height="62" fill="url(#bre-brass)" strokeWidth="1.8" />
        <rect x="784" y="574" width="12" height="62" fill="url(#bre-brass)" strokeWidth="1.8" />
        <rect x="660" y="570" width="140" height="10" rx="2" fill="url(#bre-brass)" strokeWidth="1.8" />
        <g className="scene-balance" style={{ transformOrigin: '730px 608px' }}>
          <circle cx="730" cy="608" r="31" fill="none" stroke="#a47b35" strokeWidth="7" />
          <circle cx="730" cy="608" r="31" fill="none" stroke="#f0d793" strokeWidth="2.5" />
          {[90, 210, 330].map((a) => (
            <path key={a} d="M730 608 L761 608" stroke="#a47b35" strokeWidth="3" transform={`rotate(${a} 730 608)`} />
          ))}
          <path d="M751 577 q10 -6 16 2 q2 10 -8 12 q-12 -2 -8 -14 Z" fill="#a8402e" strokeWidth="1.6" />
          <path d="M756 580 q3 -2 5 0" fill="none" stroke="#f0b8a0" strokeWidth="1.2" />
        </g>
        <path d="M730 608 m-3 0 a3 3 0 1 1 6 0 a6 6 0 1 1 -12 0 a9 9 0 1 1 18 0" fill="none" stroke="#2e4a7a" strokeWidth="1.3" />
        <path d="M722 580 L730 600 L738 580" fill="url(#bre-steel)" strokeWidth="1.5" />
        <circle cx="730" cy="608" r="4" fill="url(#bre-steel)" strokeWidth="1.4" />
      </g>

      {/* Montre de souscription, à une seule aiguille, sur son porte-montre */}
      <g>
        <path d="M884 668 L956 668 L948 656 L892 656 Z" fill="#7c4c32" strokeWidth="2" />
        <path d="M904 656 L918 600 L924 600 L936 656" fill="none" stroke="#7c4c32" strokeWidth="4" />
        <circle cx="920" cy="580" r="6" fill="none" stroke="#a8b0b4" strokeWidth="3" />
        <rect x="915" y="584" width="10" height="10" rx="2" fill="url(#bre-silver)" strokeWidth="1.4" />
        <circle cx="920" cy="626" r="34" fill="url(#bre-silver)" strokeWidth="2.4" />
        <circle cx="920" cy="626" r="28" fill="#fbf9f2" strokeWidth="1.4" />
        {Array.from({ length: 60 }, (_, i) => i * 6).map((a) => (
          <line key={a} x1="920" y1="600" x2="920" y2={a % 30 === 0 ? 606 : 602} transform={`rotate(${a} 920 626)`} strokeWidth={a % 30 === 0 ? 1.8 : 0.6} />
        ))}
        <path d="M920 628 L935 610" stroke="#2e4a7a" strokeWidth="2" />
        <circle cx="931" cy="614" r="3" fill="none" stroke="#2e4a7a" strokeWidth="1.4" />
        <circle cx="920" cy="626" r="2.5" fill="#2e4a7a" stroke="none" />
      </g>

      {/* Le registre de l'atelier, ouvert, avec l'encrier et la plume */}
      <g>
        <path d="M1016 654 L1164 654 L1162 646 L1018 646 Z" fill="#5e3a2a" strokeWidth="1.8" />
        <path d="M1020 646 L1090 648 L1086 604 L1028 598 Z" fill="#f4eedc" strokeWidth="2" />
        <path d="M1090 648 L1160 646 L1152 598 L1094 604 Z" fill="#f4eedc" strokeWidth="2" />
        {[612, 621, 630, 639].map((y) => (
          <g key={y} strokeOpacity="0.5" strokeWidth="1">
            <line x1="1032" y1={y - 2} x2="1084" y2={y} />
            <line x1="1098" y1={y} x2="1150" y2={y - 2} />
          </g>
        ))}
        <path d="M1046 602 L1044 646 M1112 604 L1114 646" stroke="#a0402e" strokeWidth="1" strokeOpacity="0.7" />
        <path d="M1036 612 q6 -3 10 0 M1050 621 q8 -3 14 0 M1104 612 q6 -3 10 0 M1118 630 q8 -3 14 0" fill="none" stroke="#2e3448" strokeWidth="1.2" />
        <rect x="1142" y="620" width="20" height="22" rx="3" fill="#d8e4ea" fillOpacity="0.8" strokeWidth="1.6" />
        <rect x="1146" y="614" width="12" height="7" fill="#2e3448" strokeWidth="1.2" />
        <path d="M1152 616 Q1160 594 1168 582 Q1164 602 1156 618 Z" fill="#f4efe2" strokeWidth="1.2" />
      </g>

      <AntoineFigure x={490} y={900} />
      <BreguetFigure x={1290} y={900} />

      <rect width="1600" height="1000" fill="url(#bre-vignette)" stroke="none" pointerEvents="none" />
      <PaperGrain width={1600} height={1000} />
    </g>
  )
}
