import { PaperGrain } from '../../../scenes/EngravingDefs'
import { Affiche, HorlogeGare, Horaire, Soldier, TrainTroupes } from './GareDetails'
import { RousselFigure } from './TrancheesFigures'

/** Trait des contours : gris de suie, jamais noir. */
const OUT = '#33302c'

/** Foule du fond : x, ligne des pieds, échelle, type, paquetage. */
const CROWD: readonly (readonly [number, number, number, 'tommy' | 'poilu' | 'civil', boolean])[] = [
  [70, 700, 0.95, 'civil', false],
  [118, 704, 1, 'poilu', true],
  [176, 700, 0.95, 'tommy', true],
  [560, 676, 0.8, 'tommy', true],
  [598, 680, 0.82, 'tommy', false],
  [652, 672, 0.78, 'poilu', true],
  [700, 676, 0.8, 'tommy', true],
  [1010, 672, 0.78, 'poilu', false],
  [1050, 676, 0.8, 'poilu', true],
]

/** Volutes de vapeur au-dessus du train : centre, rayons. */
const STEAM: readonly (readonly [number, number, number, number])[] = [
  [1420, 170, 60, 30],
  [1500, 140, 70, 34],
  [1340, 214, 44, 22],
  [1560, 196, 50, 26],
]

/**
 * Hall de la gare d'Amiens sous sa verrière, 22 juin 1916 (décor original, viewBox 1600 × 1000).
 * Croquis lavé de gris : ciel couvert à travers le vitrage, fer peint, pierre, suie. Au fond,
 * des soldats britanniques en kaki et français en bleu horizon ; à droite, un train de troupes
 * fait de wagons de marchandises. Reconstitution : le lieu est réel, l'intérieur et le chef de
 * gare M. Roussel sont inventés. Lampes électriques sobres, sans anachronisme.
 * Les zones tactiles de adventure.ts reprennent les coordonnées des objets dessinés ici.
 */
export function GareScene() {
  const ribs = Array.from({ length: 17 }, (_, i) => i * 100)
  return (
    <g stroke={OUT} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="tr-ga-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9ccc8" />
          <stop offset="1" stopColor="#aeb3b2" />
        </linearGradient>
        <linearGradient id="tr-ga-stone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a39b8a" />
          <stop offset="1" stopColor="#8c8474" />
        </linearGradient>
        <linearGradient id="tr-ga-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8e877a" />
          <stop offset="1" stopColor="#67615a" />
        </linearGradient>
        <linearGradient id="tr-ga-wagon" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5e4a3a" />
          <stop offset="1" stopColor="#7a634c" />
        </linearGradient>
        <radialGradient id="tr-ga-dial" cx="0.45" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#f8f6ee" />
          <stop offset="1" stopColor="#dedad0" />
        </radialGradient>
        <radialGradient id="tr-ga-vignette" cx="0.5" cy="0.5" r="0.78">
          <stop offset="0.5" stopColor="#1a1a1a" stopOpacity="0" />
          <stop offset="1" stopColor="#1a1a1a" stopOpacity="0.5" />
        </radialGradient>
        <clipPath id="tr-ga-arch">
          <path d="M520 640 L520 420 A330 330 0 0 1 1180 420 L1180 640 Z" />
        </clipPath>
      </defs>

      {/* Verrière : vitrage gris et nervures de fer */}
      <rect width="1600" height="160" fill="url(#tr-ga-sky)" stroke="none" />
      {ribs.map((x) => (
        <line key={x} x1={x} y1="0" x2={800 + (x - 800) * 0.8} y2="150" stroke="#4a4d50" strokeWidth="4" />
      ))}
      {[40, 90, 130].map((y) => (
        <line key={y} x1="0" y1={y} x2="1600" y2={y} stroke="#4a4d50" strokeWidth="2" strokeOpacity="0.7" />
      ))}

      {/* Mur de fond en pierre noircie */}
      <rect y="140" width="1600" height="510" fill="url(#tr-ga-stone)" stroke="none" />
      {[230, 320, 410, 500, 590].map((y) => (
        <line key={y} x1="0" y1={y} x2="1600" y2={y} strokeWidth="1" strokeOpacity="0.2" />
      ))}

      {/* Grand pignon vitré du hall, ouvert sur les voies */}
      <g>
        <path d="M500 640 L500 420 A350 350 0 0 1 1200 420 L1200 640 Z" fill="#7e776a" strokeWidth="2.5" />
        <g clipPath="url(#tr-ga-arch)">
          <rect x="520" y="80" width="660" height="560" fill="url(#tr-ga-sky)" stroke="none" />
          {Array.from({ length: 15 }, (_, i) => 520 + i * 47).map((x) => (
            <line key={x} x1={x} y1="80" x2={x} y2="470" stroke="#5a5d60" strokeWidth="1.6" />
          ))}
          {[160, 220, 280, 340, 400, 460].map((y) => (
            <line key={y} x1="520" y1={y} x2="1180" y2={y} stroke="#5a5d60" strokeWidth="1.4" />
          ))}
          <rect x="520" y="470" width="660" height="14" fill="#4a4d50" strokeWidth="1.6" />
          {/* Au-delà : quais, voies, un signal, la fumée d'une locomotive */}
          <rect x="520" y="484" width="660" height="156" fill="#a7aba8" stroke="none" />
          <path d="M520 560 L1180 548 L1180 640 L520 640 Z" fill="#8e8c84" stroke="none" />
          <path d="M600 640 L800 560 M700 640 L840 560 M960 640 L880 556 M1060 640 L910 556" strokeWidth="1.6" strokeOpacity="0.6" />
          <path d="M590 556 L590 494 M582 494 h16 v8 h-16 Z" strokeWidth="2" fill="#5a5d60" />
          <path d="M980 548 h120 v-34 h-120 Z" fill="#6a6660" strokeWidth="1.6" />
          <path d="M1000 514 v-16 h14 v16" fill="#5a5856" strokeWidth="1.4" />
          <g className="scene-steam" fill="#e8e8e4" stroke="none" opacity="0.7">
            <ellipse cx="1010" cy="486" rx="30" ry="14" />
            <ellipse cx="1040" cy="466" rx="36" ry="16" style={{ animationDelay: '-3s' }} />
          </g>
        </g>
        <path d="M520 420 A330 330 0 0 1 1180 420" fill="none" strokeWidth="3" />
      </g>

      {/* Poutre de fer de la verrière */}
      <rect y="140" width="1600" height="26" fill="#4a4d50" strokeWidth="2" />
      {Array.from({ length: 40 }, (_, i) => i * 40).map((x) => (
        <path key={x} d={`M${x} 144 L${x + 20} 162 L${x + 40} 144`} fill="none" stroke="#6a6e70" strokeWidth="2" />
      ))}

      {/* Lampes électriques à abat-jour émaillé */}
      {[620, 1280].map((x) => (
        <g key={x}>
          <line x1={x} y1="166" x2={x} y2="270" stroke="#3a3c3e" strokeWidth="2.5" />
          <path d={`M${x - 30} 290 Q${x} 262 ${x + 30} 290 Z`} fill="#5a5e5c" strokeWidth="2" />
          <ellipse cx={x} cy="292" rx="10" ry="5" fill="#f2ecd2" strokeWidth="1.2" />
        </g>
      ))}

      {/* Colonnes de fonte */}
      {[480, 1220].map((x) => (
        <g key={x}>
          <rect x={x} y="166" width="26" height="604" fill="#55585a" strokeWidth="2.2" />
          <rect x={x - 6} y="166" width="38" height="16" fill="#4a4d50" strokeWidth="2" />
          <rect x={x - 8} y="748" width="42" height="24" fill="#4a4d50" strokeWidth="2" />
          <line x1={x + 8} y1="184" x2={x + 8} y2="744" stroke="#7a7e80" strokeWidth="2" />
        </g>
      ))}

      {/* Sol du hall : dalles de pierre en fuite */}
      <path d="M0 640 L1600 640 L1600 1000 L0 1000 Z" fill="url(#tr-ga-floor)" stroke="none" />
      <line x1="0" y1="640" x2="1600" y2="640" strokeWidth="2" />
      {Array.from({ length: 16 }, (_, i) => i * 120 - 300).map((x) => (
        <line key={x} x1={1000 + (x - 1000) * 0.12} y1="640" x2={x} y2="1000" strokeWidth="1.2" strokeOpacity="0.3" />
      ))}
      {[680, 740, 820, 920].map((y) => (
        <line key={y} x1="0" y1={y} x2="1600" y2={y} strokeWidth="1" strokeOpacity="0.2" />
      ))}

      {/* Voie et ballast le long du quai, à droite */}
      <path d="M1000 582 L1600 832 L1600 900 L1000 590 Z" fill="#4a4642" stroke="none" />
      <path d="M1000 584 L1600 836" stroke="#8a8a86" strokeWidth="3" />
      <path d="M1000 590 L1600 900 L1600 916 L1000 594 Z" fill="#b2aa98" strokeWidth="2" />

      {/* Guichets */}
      <g>
        <rect x="30" y="380" width="220" height="270" fill="#5e4a38" strokeWidth="2.5" />
        <rect x="20" y="350" width="240" height="36" fill="#4e3c2e" strokeWidth="2.2" />
        <text x="140" y="376" fontSize="20" textAnchor="middle" fill="#e2d8bc" stroke="none" fontFamily="'Cormorant Garamond', Georgia, serif" fontWeight="700" letterSpacing="4">
          GUICHETS
        </text>
        {[60, 160].map((x) => (
          <g key={x}>
            <path d={`M${x} 500 L${x} 440 Q${x + 30} 410 ${x + 60} 440 L${x + 60} 500 Z`} fill="#c2c6c2" strokeWidth="2" />
            <line x1={x + 30} y1="420" x2={x + 30} y2="500" strokeWidth="1.4" />
            <rect x={x - 6} y="500" width="72" height="10" fill="#6e5844" strokeWidth="1.6" />
          </g>
        ))}
        <rect x="40" y="520" width="200" height="120" fill="none" strokeWidth="1.6" strokeOpacity="0.5" />
      </g>

      <Affiche />

      {/* Foule du fond : kaki et bleu horizon */}
      {CROWD.map(([x, y, s, kind, pack]) => (
        <Soldier key={x} x={x} y={y} s={s} kind={kind} pack={pack} />
      ))}
      <g className="scene-stroll">
        <Soldier x={300} y={690} s={0.9} kind="tommy" pack />
      </g>
      <g className="scene-stroll scene-stroll--rev">
        <Soldier x={1120} y={676} s={0.8} kind="poilu" pack />
      </g>

      <TrainTroupes />
      <g className="scene-steam" fill="#e4e4e0" stroke="none" opacity="0.6" pointerEvents="none">
        {STEAM.map(([cx, cy, rx, ry], i) => (
          <ellipse key={cx} cx={cx} cy={cy} rx={rx} ry={ry} style={{ animationDelay: `${-i * 2.5}s` }} />
        ))}
      </g>

      <Horaire />
      <HorlogeGare />

      <RousselFigure x={850} y={900} />

      <rect width="1600" height="1000" fill="url(#tr-ga-vignette)" stroke="none" pointerEvents="none" />
      <PaperGrain width={1600} height={1000} />
    </g>
  )
}
