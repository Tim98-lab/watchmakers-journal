import { PaperGrain } from '../../../scenes/EngravingDefs'
import { SOMME_OUT } from './CantonnementDetails'
import { DressingCrates, PostClock, RedCross, WardTents } from './PosteSecoursDetails'
import { LaingFigure } from './TrancheesFigures2'

const OUT = SOMME_OUT

/** Pierres blanchies à la chaux qui bordent l'allée : x, y. */
const STONES: readonly (readonly [number, number])[] = [
  [430, 760],
  [470, 790],
  [510, 822],
  [550, 856],
  [590, 892],
  [630, 930],
  [670, 968],
  [1240, 760],
  [1222, 800],
  [1204, 842],
  [1186, 886],
  [1168, 930],
  [1150, 976],
]

/**
 * Poste de secours de l'arrière, près d'Albert, 23 juin 1916 (viewBox 1600 × 1000).
 * Ciel couvert, toiles blanchies, kaki et gris : tout est propre, prêt, et vide. À gauche,
 * la tente-salle aux lits faits ; au centre, sous un auvent de toile, la petite table du
 * cahier de visites et la pendule du poste accrochée au mât ; à droite, les caisses de
 * pansements ouvertes. Reconstitution ; les zones tactiles de adventure.ts reprennent ces
 * coordonnées.
 */
export function PosteSecoursScene() {
  return (
    <g stroke={OUT} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="tr-ps-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a7afb2" />
          <stop offset="1" stopColor="#d4d3c9" />
        </linearGradient>
        <linearGradient id="tr-ps-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a39c86" />
          <stop offset="1" stopColor="#77705f" />
        </linearGradient>
        <linearGradient id="tr-ps-fly" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9d3c1" />
          <stop offset="1" stopColor="#bdb6a2" />
        </linearGradient>
        <linearGradient id="tr-ps-wood" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9a7a52" />
          <stop offset="1" stopColor="#6e5436" />
        </linearGradient>
        <linearGradient id="tr-ps-wood-light" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b89c72" />
          <stop offset="1" stopColor="#8e744e" />
        </linearGradient>
        <linearGradient id="tr-ps-brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d8c482" />
          <stop offset="1" stopColor="#8e7438" />
        </linearGradient>
        <radialGradient id="tr-ps-vignette" cx="0.5" cy="0.5" r="0.78">
          <stop offset="0.55" stopColor="#2a2824" stopOpacity="0" />
          <stop offset="1" stopColor="#2a2824" stopOpacity="0.48" />
        </radialGradient>
        <filter id="tr-ps-blur" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      {/* Ciel couvert, nuages lents */}
      <rect width="1600" height="560" fill="url(#tr-ps-sky)" stroke="none" />
      <g className="scene-drift" fill="#e4e2da" stroke="none" opacity="0.7" filter="url(#tr-ps-blur)">
        <ellipse cx="200" cy="70" rx="240" ry="30" />
        <ellipse cx="820" cy="50" rx="260" ry="26" />
        <ellipse cx="1380" cy="90" rx="240" ry="32" />
        <ellipse cx="1100" cy="200" rx="200" ry="20" />
      </g>

      {/* Lointains : haie, tentes du camp */}
      <path d="M0 500 Q300 480 640 494 Q1000 474 1600 490 V560 H0 Z" fill="#9fa192" strokeWidth="1.2" strokeOpacity="0.5" />
      {[540, 610, 1290, 1560].map((x, i) => (
        <g key={x} strokeWidth="1.3">
          <path d={`M${x - 26} 500 Q${x - 12} 470 ${x} 444 Q${x + 12} 470 ${x + 26} 500 Z`} fill={i % 2 ? '#c4bea9' : '#cdc7b3'} />
        </g>
      ))}
      {/* Mât et pavillon de la croix rouge, au repos par temps calme */}
      <g>
        <path d="M460 560 V120" stroke="#6a5438" strokeWidth="4" />
        <circle cx="460" cy="116" r="4" fill="#8a7a5a" strokeWidth="1.2" />
        <path d="M462 128 Q500 124 534 132 Q530 170 536 206 Q500 200 462 204 Z" fill="#f2f0e8" strokeWidth="1.8" />
        <path d="M492 146 h12 v14 h14 v12 h-14 v14 h-12 v-14 h-14 v-12 h14 Z" fill="#a8382c" strokeWidth="1" />
      </g>

      {/* Sol de terre battue et d'herbe rase */}
      <path d="M0 548 Q400 532 800 544 Q1200 530 1600 544 V1000 H0 Z" fill="url(#tr-ps-ground)" stroke="none" />
      {/* Allée de gravier bordée de pierres chaulées */}
      <path d="M440 750 Q560 860 690 1000 H1140 Q1180 860 1250 750 Q850 728 440 750 Z" fill="#b7b09c" strokeWidth="1.2" strokeOpacity="0.4" />
      {STONES.map(([x, y]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="12" ry="6" fill="#ecebe4" strokeWidth="1.3" />
      ))}

      <WardTents />

      {/* Auvent de toile tendu sur deux mâts */}
      <g>
        <path d="M540 120 L1250 106 L1284 246 L506 262 Z" fill="url(#tr-ps-fly)" strokeWidth="2.4" />
        <path d="M506 262 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0 q14 12 28 0" fill="#c9c2ad" strokeWidth="1.4" />
        {[680, 860, 1040].map((x) => (
          <path key={x} d={`M${x} 116 L${x - 6} 258`} strokeWidth="0.9" strokeOpacity="0.35" />
        ))}
        {/* Haubans */}
        <path d="M506 262 L470 600 M1284 246 L1330 470" strokeWidth="1.2" strokeOpacity="0.7" />
        {/* Ombre légère de l'auvent sur le sol */}
        <ellipse cx="900" cy="756" rx="420" ry="26" fill="#3a362f" opacity="0.12" stroke="none" />
        {/* Mâts */}
        <path d="M790 112 V770" stroke="#6a5438" strokeWidth="7" />
        <path d="M1244 108 V760" stroke="#6a5438" strokeWidth="7" />
      </g>

      <PostClock cx={790} cy={238} />

      {/* Lavabo de campagne : cuvette émaillée, broc, serviette pliée */}
      <g>
        <path d="M900 690 L912 760 M960 690 L948 760 M904 726 h52" stroke="#6a5438" strokeWidth="4" />
        <path d="M892 680 h76 l-8 14 h-60 Z" fill="#e8ebea" strokeWidth="1.8" />
        <path d="M892 680 h76" stroke="#3e5a78" strokeWidth="2" />
        <path d="M950 650 h14 l4 28 h-22 Z" fill="#e8ebea" strokeWidth="1.6" />
        <path d="M964 656 q10 4 2 16" fill="none" strokeWidth="1.6" />
        <rect x="900" y="694" width="20" height="30" fill={'#f2f0e8'} strokeWidth="1.2" />
        <path d="M900 700 h20" stroke="#a8382c" strokeWidth="1.4" />
      </g>

      {/* Petite table et tabouret : le cahier de visites ouvert, le crayon, l'encrier */}
      <g>
        <ellipse cx="660" cy="700" rx="104" ry="8" fill="#2a2620" opacity="0.25" stroke="none" />
        <path d="M584 646 L578 700 M736 646 L742 700 M594 646 L600 690 M726 646 L720 690" stroke="#6a5438" strokeWidth="5" />
        <path d="M576 622 L744 622 L754 642 L566 642 Z" fill="#a88c62" strokeWidth="2.2" />
        <path d="M566 642 H754 V650 H566 Z" fill="#7c6444" strokeWidth="2" />
        {/* Cahier d'écolier ouvert, couverture bleu-gris */}
        <path d="M600 630 L660 634 L720 630 L726 610 L660 614 L594 610 Z" fill="#5a6a7a" strokeWidth="1.8" />
        <path d="M604 626 L660 630 L656 600 L610 596 Z" fill="#f2ecda" strokeWidth="1.6" />
        <path d="M660 630 L716 626 L710 596 L664 600 Z" fill="#f2ecda" strokeWidth="1.6" />
        {[604, 610, 616, 622].map((v, i) => (
          <g key={v} strokeWidth="0.9" strokeOpacity="0.55">
            <path d={`M${613 - i} ${v - 6 + i * 0.4} L${652} ${v - 3 + i * 0.4}`} />
            <path d={`M${668} ${v - 3 + i * 0.4} L${706 + i} ${v - 6 + i * 0.4}`} />
          </g>
        ))}
        <path d="M624 598 L622 626" stroke="#a8382c" strokeWidth="1" strokeOpacity="0.7" />
        <path d="M672 602 q6 -3 12 0 M690 612 q6 -3 12 0" fill="none" stroke="#2e3448" strokeWidth="1.2" />
        <path d="M728 628 L750 608" stroke="#b8923e" strokeWidth="3" />
        <path d="M750 608 L754 604" strokeWidth="1.6" />
        <rect x="574" y="604" width="16" height="16" rx="2" fill="#3a3a3e" strokeWidth="1.4" />
      </g>

      <DressingCrates />

      {/* Seau d'eau propre, marqué de la croix, au pied du mât */}
      <g>
        <path d="M1180 710 L1214 710 L1208 752 L1186 752 Z" fill="#8d918e" strokeWidth="1.8" />
        <ellipse cx="1197" cy="710" rx="17" ry="4" fill="#c3c8c6" strokeWidth="1.4" />
        <RedCross cx={1197} cy={732} s={14} />
      </g>

      <LaingFigure x={1090} y={900} />

      <rect width="1600" height="1000" fill="url(#tr-ps-vignette)" stroke="none" pointerEvents="none" />
      <PaperGrain width={1600} height={1000} />
    </g>
  )
}
