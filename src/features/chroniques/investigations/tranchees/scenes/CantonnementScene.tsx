import { PaperGrain } from '../../../scenes/EngravingDefs'
import { AlbertBasilica, AmmoCrate, CampTents, FieldTable, Poplar, PracticeTrenches, SOMME_OUT, TelegraphPole } from './CantonnementDetails'
import { PikeFigure } from './TrancheesFigures2'

const OUT = SOMME_OUT

/** Peupliers de la route d'Albert : x, pied, hauteur. */
const POPLARS: readonly (readonly [number, number, number])[] = [
  [580, 492, 150],
  [640, 490, 170],
  [706, 488, 160],
  [770, 486, 176],
  [842, 484, 150],
  [1010, 480, 140],
  [1076, 478, 150],
  [1140, 477, 128],
  [1204, 476, 136],
  [1262, 475, 112],
]

/** Poteaux télégraphiques le long de la route : x, pied, hauteur. */
const POLES: readonly (readonly [number, number, number])[] = [
  [620, 560, 120],
  [860, 514, 92],
  [1110, 492, 70],
  [1330, 480, 54],
]

/** Petites tentes lointaines du reste du camp : x, pied, hauteur. */
const FAR_TENTS: readonly (readonly [number, number, number])[] = [
  [930, 512, 40],
  [968, 510, 34],
  [1110, 520, 44],
  [1156, 516, 36],
  [1290, 512, 30],
]

/** Touffes d'herbe du premier plan : x, y. */
const TUFTS: readonly (readonly [number, number])[] = [
  [40, 860],
  [210, 940],
  [560, 880],
  [640, 960],
  [1120, 930],
  [1400, 870],
  [1520, 950],
  [1460, 760],
  [600, 740],
]

/**
 * Cantonnement de l'arrière près d'Albert (Somme), 23 juin 1916 (viewBox 1600 × 1000).
 * Croquis d'artiste de guerre : ciel couvert gris-bleu, lavis sépia et kaki, craie blanche des
 * déblais. À gauche, les tentes coniques et les tranchées d'exercice ; au fond, la route
 * bordée de peupliers et le clocher d'Albert à la Vierge penchée ; au premier plan, la table
 * de campagne du rapport et la caisse où Pike a posé son carnet. Reconstitution ; les zones
 * tactiles de adventure.ts reprennent ces coordonnées.
 */
export function CantonnementScene() {
  return (
    <g stroke={OUT} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="tr-ca-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a9b1b4" />
          <stop offset="0.6" stopColor="#c8cac4" />
          <stop offset="1" stopColor="#d8d6cb" />
        </linearGradient>
        <linearGradient id="tr-ca-field" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a6a690" />
          <stop offset="1" stopColor="#8f8c74" />
        </linearGradient>
        <linearGradient id="tr-ca-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a49a82" />
          <stop offset="1" stopColor="#71695a" />
        </linearGradient>
        <linearGradient id="tr-ca-gilt" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e0c87e" />
          <stop offset="1" stopColor="#9c7c38" />
        </linearGradient>
        <linearGradient id="tr-ca-puddle" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c3c8c6" />
          <stop offset="1" stopColor="#8f9796" />
        </linearGradient>
        <radialGradient id="tr-ca-vignette" cx="0.5" cy="0.5" r="0.78">
          <stop offset="0.55" stopColor="#2a2824" stopOpacity="0" />
          <stop offset="1" stopColor="#2a2824" stopOpacity="0.5" />
        </radialGradient>
        <filter id="tr-ca-blur" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      {/* Ciel couvert */}
      <rect width="1600" height="520" fill="url(#tr-ca-sky)" stroke="none" />
      <g className="scene-drift" fill="#e6e4dc" stroke="none" opacity="0.75" filter="url(#tr-ca-blur)">
        <ellipse cx="260" cy="90" rx="230" ry="34" />
        <ellipse cx="760" cy="60" rx="280" ry="30" />
        <ellipse cx="1240" cy="110" rx="260" ry="36" />
        <ellipse cx="540" cy="190" rx="200" ry="24" />
        <ellipse cx="1060" cy="230" rx="220" ry="22" />
      </g>
      <g fill="#9aa1a3" stroke="none" opacity="0.45" filter="url(#tr-ca-blur)">
        <ellipse cx="420" cy="130" rx="260" ry="22" />
        <ellipse cx="1000" cy="150" rx="300" ry="24" />
        <ellipse cx="1500" cy="300" rx="180" ry="18" />
      </g>

      {/* Collines lointaines de la vallée de l'Ancre */}
      <path d="M0 470 Q200 440 420 456 Q640 436 860 452 Q1080 432 1300 450 Q1460 440 1600 452 V520 H0 Z" fill="#b2b3a5" strokeWidth="1.2" strokeOpacity="0.5" />
      <AlbertBasilica />

      {/* Champs et route bordée de peupliers */}
      <path d="M0 482 Q400 470 800 478 Q1200 466 1600 474 V640 H0 Z" fill="url(#tr-ca-field)" stroke="none" />
      <path d="M540 640 Q760 540 1000 500 Q1180 480 1340 478 L1356 482 Q1180 490 1040 512 Q820 556 640 640 Z" fill="#b9b19c" strokeWidth="1.2" strokeOpacity="0.6" />
      <path d="M600 640 Q800 548 1010 506 M610 640 Q820 552 1020 508" fill="none" strokeWidth="1" strokeOpacity="0.35" />
      {FAR_TENTS.map(([x, b, h]) => (
        <g key={x} strokeWidth="1.2">
          <path d={`M${x - h * 0.42} ${b} Q${x - h * 0.2} ${b - h * 0.6} ${x} ${b - h} Q${x + h * 0.2} ${b - h * 0.6} ${x + h * 0.42} ${b} Z`} fill="#cdc7b4" />
          <path d={`M${x} ${b - h} Q${x + h * 0.2} ${b - h * 0.6} ${x + h * 0.42} ${b} L${x + h * 0.1} ${b} Z`} fill="#b0a994" stroke="none" />
        </g>
      ))}
      {POPLARS.map(([x, b, h]) => (
        <Poplar key={x} x={x} base={b} h={h} />
      ))}
      {POLES.map(([x, b, h]) => (
        <TelegraphPole key={x} x={x} base={b} h={h} />
      ))}
      <path d="M548 444 Q740 438 852 426 Q990 418 1102 424 Q1220 422 1322 428" fill="none" strokeWidth="0.8" strokeOpacity="0.6" />
      <path d="M548 452 Q740 448 852 434 Q990 428 1102 432 Q1220 430 1322 434" fill="none" strokeWidth="0.8" strokeOpacity="0.6" />

      <CampTents />

      {/* Terrain piétiné du cantonnement */}
      <path d="M0 560 Q300 540 640 560 Q1000 530 1600 552 V1000 H0 Z" fill="url(#tr-ca-ground)" stroke="none" />
      <path d="M0 560 Q300 540 640 560 Q1000 530 1600 552" fill="none" strokeWidth="1.4" strokeOpacity="0.4" />
      {/* Ornières et traces de roues */}
      <path d="M560 1000 Q700 800 900 720 Q1100 640 1600 610 M640 1000 Q780 810 960 732 Q1160 656 1600 630" fill="none" strokeWidth="1.6" strokeOpacity="0.35" />
      <ellipse cx="420" cy="900" rx="140" ry="24" fill="url(#tr-ca-puddle)" strokeWidth="1.4" />
      <path d="M330 896 h60 M420 908 h80" stroke="#e6e8e4" strokeWidth="2" strokeOpacity="0.6" />

      <PracticeTrenches />

      {/* Caillebotis posé sur la boue, du bas de l'image vers la caisse */}
      <g>
        {Array.from({ length: 6 }, (_, i) => i).map((i) => {
          // Le long d'une ligne fuyante de (1330, 1004) à (1240, 806), largeur décroissante.
          const at = (t: number) => [1330 - 90 * t, 1004 - 198 * t, 110 - 46 * t] as const
          const [x0, y0, w0] = at(i / 6)
          const [x1, y1, w1] = at((i + 0.86) / 6)
          const slat = (s: number) => {
            const [x, y, w] = at((i + 0.86 * s) / 6)
            return `M${x - w / 2} ${y} H${x + w / 2}`
          }
          return (
            <g key={i}>
              <path d={`M${x0 - w0 / 2} ${y0} L${x0 + w0 / 2} ${y0} L${x1 + w1 / 2} ${y1} L${x1 - w1 / 2} ${y1} Z`} fill="#8d7856" strokeWidth="1.6" />
              {[0.25, 0.5, 0.75].map((s) => (
                <path key={s} d={slat(s)} strokeWidth="1" strokeOpacity="0.6" />
              ))}
            </g>
          )
        })}
      </g>

      <FieldTable />
      <AmmoCrate />

      {/* Seau et tabouret de toile près de la table */}
      <g>
        <path d="M620 700 L656 700 L650 742 L626 742 Z" fill="#8d918e" strokeWidth="1.8" />
        <path d="M620 700 Q638 680 656 700" fill="none" strokeWidth="1.4" />
        <ellipse cx="638" cy="700" rx="18" ry="4" fill="#6c706e" strokeWidth="1.4" />
      </g>

      {TUFTS.map(([x, y]) => (
        <path key={`${x}-${y}`} d={`M${x} ${y} l-6 -14 M${x + 4} ${y} l0 -18 M${x + 8} ${y} l6 -12`} fill="none" stroke="#5e6250" strokeWidth="1.6" />
      ))}

      <PikeFigure x={990} y={900} />

      <rect width="1600" height="1000" fill="url(#tr-ca-vignette)" stroke="none" pointerEvents="none" />
      <PaperGrain width={1600} height={1000} />
    </g>
  )
}
