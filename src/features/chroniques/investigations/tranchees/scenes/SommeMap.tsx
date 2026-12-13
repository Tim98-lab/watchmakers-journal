import { PaperGrain } from '../../../scenes/EngravingDefs'

/** Encre de la carte : gris-brun de crayon. */
const INK = '#2e2a24'
const WATER = '#8fa1a8'
const FRONT = '#8a3a2e'

/** La Somme, d'ouest (à gauche, vers Abbeville) en est : Amiens, Corbie, Bray. */
const SOMME = 'M0 290 C70 304 150 330 220 340 C300 350 390 384 480 412 C560 434 620 446 690 446 C760 446 830 432 900 440 C950 446 980 442 1000 438'

/** L'Ancre, de Corbie à Albert, puis vers le nord à travers le front. */
const ANCRE = 'M480 412 C520 380 580 352 640 322 C690 300 716 290 742 280 C756 240 770 200 784 160 C800 110 830 50 862 0'

/** Voie ferrée Amiens – Corbie – Albert (vallées de la Somme puis de l'Ancre), coupée au front. */
const RAIL = 'M262 382 C330 396 410 414 490 430 C560 414 620 384 672 360 C712 340 740 324 764 306 C790 266 808 226 822 186 C834 150 844 110 852 76'

/** Route d'Amiens à Albert, droite comme une voie romaine. */
const ROAD = { x1: 276, y1: 364, x2: 744, y2: 288 }

/** Ligne de front de fin juin 1916, très simplifiée : un trait, sans détail tactique. */
const FRONT_LINE = 'M856 0 C860 80 868 170 868 240 C868 290 878 318 900 330 C930 346 946 380 950 440 C954 520 958 620 962 700'

const label = { fill: INK, stroke: 'none', fontFamily: "'Cormorant Garamond', Georgia, serif" } as const

/** Bois, en pointillé : centre, rayons. */
const WOODS: readonly (readonly [number, number, number, number])[] = [
  [380, 250, 46, 24],
  [580, 520, 54, 26],
  [640, 220, 34, 20],
  [300, 560, 40, 22],
  [820, 380, 30, 18],
]

/**
 * Croquis d'état-major des vallées de la Somme et de l'Ancre (viewBox 1000 × 700) : papier de
 * formulaire, crayon gris, eau au lavis. Amiens à gauche, Albert à droite, la route et la voie
 * ferrée qui les relient, les peupliers des routes, et la ligne de front de juin 1916 en simple
 * tireté. Tracé dessiné pour l'application, sans échelle : l'ordre des lieux est respecté
 * (Amiens, Corbie au confluent de l'Ancre, Albert, puis le front), pas les distances. Les
 * épingles posées par le moteur (adventure.ts, `locations[].map`) tombent : l'atelier et la gare
 * dans Amiens (la gare au sud-est du centre), le poste de secours et le cantonnement en arrière
 * d'Albert, le poste de commandement entre Albert et le front.
 */
export function SommeMap() {
  const poplars = Array.from({ length: 13 }, (_, i) => 0.12 + i * 0.065)
  return (
    <svg viewBox="0 0 1000 700" className="map__svg" aria-hidden="true">
      <rect width="1000" height="700" fill="#e4dcc6" />
      {/* Carroyage */}
      <g stroke="#6a7a86" opacity="0.18">
        {Array.from({ length: 9 }, (_, i) => (i + 1) * 100).map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="700" strokeWidth="1" />
        ))}
        {Array.from({ length: 6 }, (_, i) => (i + 1) * 100).map((y) => (
          <line key={y} x1="0" y1={y} x2="1000" y2={y} strokeWidth="1" />
        ))}
      </g>

      {/* Versants des vallées, en hachures légères */}
      <g fill="none" stroke="#8a7458" strokeWidth="1" opacity="0.35">
        <path d="M0 250 C120 270 260 300 400 350 C520 390 640 410 780 404 C860 400 940 400 1000 398" />
        <path d="M0 340 C140 380 300 420 460 460 C580 490 700 494 820 480 C900 470 960 476 1000 478" />
        <path d="M520 380 C580 340 640 300 700 268 C740 240 760 200 780 150" />
        <path d="M560 420 C620 400 690 360 760 320 C790 280 810 230 830 180" />
      </g>

      {/* Bois */}
      {WOODS.map(([cx, cy, rx, ry]) => (
        <g key={cx}>
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#b8bca4" opacity="0.5" />
          {Array.from({ length: 9 }, (_, i) => i).map((i) => (
            <circle key={i} cx={cx + Math.cos(i * 2.4) * rx * 0.6} cy={cy + Math.sin(i * 2.4) * ry * 0.6} r="2.6" fill="none" stroke={INK} strokeWidth="0.9" opacity="0.5" />
          ))}
        </g>
      ))}

      {/* Amiens : la ville et sa cathédrale */}
      <ellipse cx="226" cy="404" rx="78" ry="62" fill="#cbbf9f" opacity="0.7" />
      <ellipse cx="226" cy="404" rx="78" ry="62" fill="none" stroke={INK} strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
      <g stroke={INK} strokeWidth="1" opacity="0.5">
        {[372, 392, 412, 432].map((y) => (
          <line key={y} x1="166" y1={y} x2="290" y2={y + 6} />
        ))}
        {[190, 220, 250].map((x) => (
          <line key={x} x1={x} y1="352" x2={x + 8} y2="458" />
        ))}
      </g>
      <path d="M214 362 h10 M219 356 v16" stroke={INK} strokeWidth="2" />
      {/* Corbie, Bray, Albert */}
      <circle cx="484" cy="404" r="12" fill="#cbbf9f" stroke={INK} strokeWidth="1" />
      <circle cx="694" cy="458" r="10" fill="#cbbf9f" stroke={INK} strokeWidth="1" />
      <circle cx="752" cy="292" r="22" fill="#cbbf9f" stroke={INK} strokeWidth="1.2" />
      <path d="M752 272 v-14 M746 262 h12" stroke={INK} strokeWidth="1.8" />

      {/* Rivières */}
      <path d={SOMME} fill="none" stroke={WATER} strokeWidth="9" />
      <path d={SOMME} fill="none" stroke={INK} strokeWidth="1" opacity="0.6" />
      <path d={ANCRE} fill="none" stroke={WATER} strokeWidth="5" />
      <path d={ANCRE} fill="none" stroke={INK} strokeWidth="0.8" opacity="0.6" />

      {/* Route et peupliers */}
      <line {...ROAD} stroke={INK} strokeWidth="5" />
      <line {...ROAD} stroke="#e4dcc6" strokeWidth="2.4" />
      {poplars.map((f) => {
        const x = ROAD.x1 + (ROAD.x2 - ROAD.x1) * f
        const y = ROAD.y1 + (ROAD.y2 - ROAD.y1) * f
        return (
          <g key={f} fill="#7d8a70" stroke={INK} strokeWidth="0.8">
            <ellipse cx={x} cy={y - 14} rx="3.5" ry="9" />
            <ellipse cx={x + 4} cy={y + 2} rx="3.5" ry="9" />
          </g>
        )
      })}

      {/* Voie ferrée */}
      <path d={RAIL} fill="none" stroke={INK} strokeWidth="3" />
      <path d={RAIL} fill="none" stroke="#e4dcc6" strokeWidth="1.4" strokeDasharray="8 8" />

      {/* Front de juin 1916 */}
      <path d={FRONT_LINE} fill="none" stroke={FRONT} strokeWidth="3.5" strokeDasharray="14 8" />

      {/* Toponymes */}
      <g {...label}>
        <text x="500" y="46" textAnchor="middle" fontSize="24" fontWeight="600" letterSpacing="3">VALLÉES DE LA SOMME ET DE L’ANCRE</text>
        <text x="500" y="68" textAnchor="middle" fontSize="13" fontStyle="italic">Croquis d’interprétation, dessiné pour l’enquête</text>
        <text x="226" y="496" textAnchor="middle" fontSize="22" fontWeight="700" letterSpacing="3">AMIENS</text>
        <text x="780" y="322" fontSize="18" fontWeight="700" letterSpacing="1.5">ALBERT</text>
        <text x="476" y="446" textAnchor="middle" fontSize="13" fontStyle="italic">Corbie</text>
        <text x="694" y="486" textAnchor="middle" fontSize="13" fontStyle="italic">Bray-sur-Somme</text>
        <text x="90" y="296" fontSize="16" fontStyle="italic" transform="rotate(10 90 296)">la Somme</text>
        <text x="560" y="452" fontSize="15" fontStyle="italic" transform="rotate(8 560 452)">la Somme</text>
        <text x="540" y="350" fontSize="14" fontStyle="italic" transform="rotate(-26 540 350)">l’Ancre</text>
        <text x="420" y="314" fontSize="12" fontStyle="italic" transform="rotate(-9 420 314)">route d’Albert</text>
        <text x="900" y="250" fontSize="12" fontStyle="italic" fill={FRONT} transform="rotate(86 900 250)">front, juin 1916</text>
      </g>

      {/* Rose des vents */}
      <g transform="translate(930 120)" stroke={INK} fill="none" strokeWidth="1.2">
        <circle r="28" />
        <path d="M0 -38 L7 0 L0 38 L-7 0 Z" fill="#8a96a0" />
        <path d="M-38 0 L0 -7 L38 0 L0 7 Z" />
        <text y="-44" textAnchor="middle" fontSize="14" {...label}>
          N
        </text>
      </g>

      {/* Légende */}
      <g stroke={INK} fill="none" strokeWidth="1.2">
        <rect x="690" y="592" width="220" height="86" fill="#e8e1cc" />
        <line x1="704" y1="614" x2="752" y2="614" strokeWidth="5" />
        <line x1="704" y1="614" x2="752" y2="614" stroke="#e8e1cc" strokeWidth="2.4" />
        <line x1="704" y1="640" x2="752" y2="640" strokeWidth="3" />
        <line x1="704" y1="640" x2="752" y2="640" stroke="#e8e1cc" strokeWidth="1.4" strokeDasharray="8 8" />
        <line x1="704" y1="664" x2="752" y2="664" stroke={FRONT} strokeWidth="3.5" strokeDasharray="14 8" />
      </g>
      <g {...label} fontSize="13">
        <text x="764" y="618">route</text>
        <text x="764" y="644">voie ferrée</text>
        <text x="764" y="668">front (fin juin 1916)</text>
      </g>

      {/* Cartouche */}
      <g stroke={INK} fill="none" strokeWidth="1.4">
        <rect x="40" y="612" width="240" height="64" fill="#e8e1cc" />
        <rect x="46" y="618" width="228" height="52" />
      </g>
      <g {...label}>
        <text x="160" y="642" textAnchor="middle" fontSize="17" fontStyle="italic">Somme · juin 1916</text>
        <text x="160" y="660" textAnchor="middle" fontSize="11">positions relatives, sans échelle</text>
      </g>
      <PaperGrain width={1000} height={700} />
    </svg>
  )
}
