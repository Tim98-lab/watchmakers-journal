import { PaperGrain } from '../../../scenes/EngravingDefs'
import { ArcadeView, SiffertFigure, Vitrine } from './PalaisRoyalDetails'

/** Trait des contours : brun ardoisé, jamais noir. */
const OUT = '#3b3442'

/** Montres couchées sur leurs coussinets : abscisse, couleur du velours, or (vrai) ou argent. */
const BENCH_WATCHES: readonly (readonly [number, string, boolean])[] = [
  [584, '#7a2a3a', true],
  [632, '#34527a', false],
  [680, '#7a2a3a', true],
  [728, '#34527a', true],
  [776, '#7a2a3a', false],
  [824, '#34527a', true],
]

/** Rangées du dallage : ordonnées à l'écran. */
const TILE_ROWS = [720, 756, 800, 856, 924, 1000]

/** Abscisse à l'écran d'une ligne de dallage partant de `x` au fond, à l'ordonnée `y`. */
const tileX = (x: number, y: number) => 800 + (x - 800) * (1 + (0.6 * (y - 720)) / 280)

/**
 * Boutique de l'horloger Jacob Siffert, sous les arcades du Palais-Royal, fin juin 1801 (décor
 * original, viewBox 1600 × 1000). Boutique étroite et encombrée : vitrine de montres, établi où
 * les montres se règlent couchées, pendule de bronze doré, casier de fournitures ; par la porte
 * vitrée, la galerie et ses promeneurs. Lumière du jour froide venue des arcades.
 * Reconstitution : les galeries marchandes sont historiques ; la boutique et Siffert sont inventés.
 * Les zones tactiles de adventure.ts reprennent les coordonnées des objets dessinés ici.
 */
export function PalaisRoyalScene() {
  const cols = Array.from({ length: 21 }, (_, i) => i * 80)
  return (
    <g stroke={OUT} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="pal-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dfe5e3" />
          <stop offset="1" stopColor="#b6c2c4" />
        </linearGradient>
        <linearGradient id="pal-acajou" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#94522f" />
          <stop offset="0.5" stopColor="#bc7a4c" />
          <stop offset="1" stopColor="#8a4a2a" />
        </linearGradient>
        <linearGradient id="pal-bench" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d8bc8a" />
          <stop offset="1" stopColor="#a8875a" />
        </linearGradient>
        <linearGradient id="pal-gilt" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f8e7aa" />
          <stop offset="1" stopColor="#b08a3e" />
        </linearGradient>
        <linearGradient id="pal-silver" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2f4f4" />
          <stop offset="1" stopColor="#8a959c" />
        </linearGradient>
        <linearGradient id="pal-velvet" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a2430" />
          <stop offset="1" stopColor="#8a3442" />
        </linearGradient>
        <linearGradient id="pal-mustard" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#b08a28" />
          <stop offset="0.55" stopColor="#dcb442" />
          <stop offset="1" stopColor="#a88226" />
        </linearGradient>
        <linearGradient id="pal-stone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ece6d6" />
          <stop offset="1" stopColor="#d2cab4" />
        </linearGradient>
        <linearGradient id="pal-garden" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef4f6" />
          <stop offset="1" stopColor="#cfdccc" />
        </linearGradient>
        <linearGradient id="pal-beam" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.38" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="pal-vignette" cx="0.5" cy="0.5" r="0.78">
          <stop offset="0.55" stopColor="#1a2230" stopOpacity="0" />
          <stop offset="1" stopColor="#1a2230" stopOpacity="0.5" />
        </radialGradient>
        <radialGradient id="pal-cheek" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#e0604a" stopOpacity="0.5" />
          <stop offset="1" stopColor="#e0604a" stopOpacity="0" />
        </radialGradient>
        <filter id="pal-blur" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <clipPath id="pal-door">
          <rect x="1272" y="152" width="276" height="606" />
        </clipPath>
      </defs>

      {/* Murs gris perle, corniche, pilastres */}
      <rect width="1600" height="720" fill="url(#pal-wall)" stroke="none" />
      <rect width="1600" height="40" fill="#e8ece8" strokeWidth="2.5" />
      {Array.from({ length: 54 }, (_, i) => i * 30 + 6).map((x) => (
        <rect key={x} x={x} y="40" width="16" height="14" fill="#dfe4e2" strokeWidth="1.2" />
      ))}
      <rect y="54" width="1600" height="6" fill="url(#pal-gilt)" strokeWidth="1.5" />
      {[456, 1226].map((x) => (
        <g key={x}>
          <rect x={x} y="72" width="22" height="560" fill="#e6eae8" strokeWidth="2" />
          <rect x={x - 4} y="64" width="30" height="12" fill="#eef0ec" strokeWidth="1.8" />
          {[6, 11, 16].map((d) => (
            <line key={d} x1={x + d} y1="86" x2={x + d} y2="620" strokeWidth="1" strokeOpacity="0.4" />
          ))}
        </g>
      ))}
      <rect y="630" width="1600" height="88" fill="#a6b4ba" stroke="none" />
      <rect y="622" width="1600" height="10" fill="#e0e4e2" strokeWidth="2" />

      {/* Dallage de pierre en damier */}
      <rect y="718" width="1600" height="282" fill="#e2e0d6" stroke="none" />
      {TILE_ROWS.slice(0, -1).flatMap((y, r) => {
        const y2 = TILE_ROWS[r + 1] ?? 1000
        return cols.slice(0, -1).map((x, c) =>
          (r + c) % 2 ? null : (
            <path
              key={`${x}-${y}`}
              d={`M${tileX(x, y)} ${y} L${tileX(x + 80, y)} ${y} L${tileX(x + 80, y2)} ${y2} L${tileX(x, y2)} ${y2} Z`}
              fill="#b8c3c7"
              stroke="none"
            />
          ),
        )
      })}
      {cols.map((x) => (
        <line key={x} x1={x} y1="718" x2={tileX(x, 1000)} y2="1000" strokeWidth="1.2" strokeOpacity="0.35" />
      ))}
      {TILE_ROWS.map((y) => (
        <line key={y} x1="0" y1={y} x2="1600" y2={y} strokeWidth="1.2" strokeOpacity="0.35" />
      ))}
      <rect y="712" width="1600" height="10" fill="#8a9a9e" strokeWidth="2" />

      {/* Lumière froide venue des arcades */}
      <path d="M1272 160 L1272 758 L760 1000 L1240 1000 Z" fill="url(#pal-beam)" stroke="none" pointerEvents="none" />

      {/* Casier de fournitures à petits tiroirs */}
      <g>
        <rect x="660" y="112" width="350" height="246" fill="url(#pal-acajou)" strokeWidth="2.5" />
        <rect x="652" y="104" width="366" height="12" fill="#7e4228" strokeWidth="2" />
        {Array.from({ length: 5 }, (_, r) => r).flatMap((r) =>
          Array.from({ length: 8 }, (_, c) => c).map((c) => (
            <g key={`${r}-${c}`}>
              <rect x={670 + c * 42} y={124 + r * 46} width="38" height="40" rx="2" fill="#b0704a" strokeWidth="1.5" />
              <rect x={679 + c * 42} y={130 + r * 46} width="20" height="8" fill="#f4efe0" strokeWidth="0.8" />
              <circle cx={689 + c * 42} cy={152 + r * 46} r="3" fill="url(#pal-gilt)" strokeWidth="0.8" />
            </g>
          )),
        )}
        <path d="M712 274 l8 18" stroke="#3b3442" strokeWidth="2" />
      </g>

      {/* Râtelier d'outils au-dessus de l'établi */}
      <g>
        <rect x="560" y="420" width="330" height="18" rx="3" fill="#7e4228" strokeWidth="2.2" />
        {[586, 620, 654, 688, 722, 756, 790, 824, 858].map((x, i) => (
          <g key={x}>
            <circle cx={x} cy="429" r="3" fill="url(#pal-gilt)" strokeWidth="1" />
            {i % 3 === 0 && <path d={`M${x - 6} 500 L${x} 436 L${x + 6} 500`} fill="none" stroke="#8a959c" strokeWidth="2.5" />}
            {i % 3 === 1 && <path d={`M${x} 436 v20 M${x - 4} 456 h8 l-2 50 h-4 Z`} fill="#c99a5a" strokeWidth="1.5" />}
            {i % 3 === 2 && <path d={`M${x} 436 L${x - 3} 516 L${x + 3} 516 Z`} fill="#8a959c" strokeWidth="1.4" />}
          </g>
        ))}
      </g>

      {/* Cartel de bronze doré, au-dessus de l'horloger */}
      <g>
        <path d="M1130 108 q-26 -18 -18 4 q8 6 18 0 q26 -18 18 4 q-8 6 -18 0 Z" fill="url(#pal-gilt)" strokeWidth="1.6" />
        <path d="M1086 150 Q1130 104 1174 150 L1180 256 Q1158 300 1130 320 Q1102 300 1080 256 Z" fill="url(#pal-gilt)" strokeWidth="2.2" />
        <circle cx="1130" cy="196" r="36" fill="#fbf8ee" strokeWidth="1.8" />
        {Array.from({ length: 12 }, (_, i) => i * 30).map((a) => (
          <line key={a} x1="1130" y1="164" x2="1130" y2="171" transform={`rotate(${a} 1130 196)`} strokeWidth="1.6" />
        ))}
        <path d="M1130 196 L1130 172 M1130 196 L1146 204" strokeWidth="2.2" />
        <path d="M1100 262 Q1130 280 1160 262" fill="none" strokeWidth="1.5" />
      </g>

      {/* Baromètre à cadran, acajou et filets dorés */}
      <g>
        <path d="M490 392 q18 -26 36 0 L526 556 q-18 26 -36 0 Z" fill="url(#pal-acajou)" strokeWidth="2.2" />
        <circle cx="508" cy="508" r="26" fill="url(#pal-gilt)" strokeWidth="1.8" />
        <circle cx="508" cy="508" r="21" fill="#fbf8ee" strokeWidth="1.2" />
        {Array.from({ length: 9 }, (_, i) => i * 30 - 120).map((a) => (
          <line key={a} x1="508" y1="490" x2="508" y2="494" transform={`rotate(${a} 508 508)`} strokeWidth="1.2" />
        ))}
        <path d="M508 508 L520 494" strokeWidth="1.8" />
        <rect x="503" y="410" width="10" height="56" rx="5" fill="#f4f1e6" strokeWidth="1.4" />
        <line x1="508" y1="440" x2="508" y2="462" stroke="#a8322a" strokeWidth="3" />
      </g>

      {/* Lampe à huile pendue au plafond, éteinte en plein jour */}
      <g>
        <line x1="790" y1="60" x2="790" y2="72" strokeWidth="2" />
        <path d="M770 72 h40 l-6 16 h-28 Z" fill="url(#pal-gilt)" strokeWidth="1.8" />
        <rect x="784" y="88" width="12" height="10" fill="#4a5450" strokeWidth="1.2" />
      </g>

      <Vitrine />

      {/* Pendule de cheminée en bronze doré, sur sa console */}
      <g>
        <path d="M462 326 L648 326 L640 344 L470 344 Z" fill="url(#pal-acajou)" strokeWidth="2.2" />
        <path d="M500 344 Q520 380 540 344 M570 344 Q590 380 610 344" fill="none" stroke="#7e4228" strokeWidth="6" />
        <rect x="484" y="304" width="142" height="22" rx="2" fill="url(#pal-gilt)" strokeWidth="2" />
        {[494, 606].map((x) => (
          <g key={x}>
            <rect x={x} y="198" width="10" height="106" fill="url(#pal-gilt)" strokeWidth="1.6" />
            <rect x={x - 3} y="296" width="16" height="8" fill="url(#pal-gilt)" strokeWidth="1.2" />
          </g>
        ))}
        <rect x="510" y="198" width="90" height="106" rx="4" fill="url(#pal-gilt)" strokeWidth="2" />
        <rect x="490" y="186" width="130" height="14" rx="2" fill="url(#pal-gilt)" strokeWidth="1.8" />
        <path d="M540 186 q-4 -14 6 -20 q-6 -10 9 -14 q15 4 9 14 q10 6 6 20 Z" fill="url(#pal-gilt)" strokeWidth="1.6" />
        <circle cx="555" cy="240" r="34" fill="#fbf8ee" strokeWidth="2" />
        <circle cx="555" cy="240" r="28" fill="none" strokeWidth="0.8" strokeOpacity="0.5" />
        {Array.from({ length: 12 }, (_, i) => i * 30).map((a) => (
          <line key={a} x1="555" y1="210" x2="555" y2="216" transform={`rotate(${a} 555 240)`} strokeWidth="1.6" />
        ))}
        <path d="M555 240 L555 214 M555 240 L572 230" strokeWidth="2.2" />
        <circle cx="555" cy="240" r="2.5" fill={OUT} />
        <path d="M520 290 Q555 276 590 290" fill="none" stroke="#b08a3e" strokeWidth="2" />
        <circle cx="555" cy="292" r="4" fill="#fbf8ee" strokeWidth="1" />
      </g>

      {/* Établi de l'horloger : peau tendue dessous, tiroirs, montres couchées sur leurs coussinets */}
      <g>
        <ellipse cx="780" cy="900" rx="260" ry="14" fill="#1a2230" opacity="0.35" stroke="none" filter="url(#pal-blur)" />
        <path d="M548 690 h22 l-4 202 h-16 Z M992 690 h22 l-4 202 h-16 Z" fill="#8a6a44" strokeWidth="2.2" />
        <line x1="566" y1="850" x2="996" y2="850" stroke="#8a6a44" strokeWidth="10" />
        <path d="M572 690 Q780 790 992 690" fill="#d8c8a6" fillOpacity="0.9" strokeWidth="2" />
        <rect x="536" y="610" width="488" height="80" fill="url(#pal-bench)" strokeWidth="2.5" />
        {[548, 632, 716, 800].map((x) => (
          <g key={x}>
            <rect x={x} y="620" width="76" height="28" rx="2" fill="none" strokeWidth="1.6" />
            <circle cx={x + 38} cy="634" r="3.5" fill="url(#pal-gilt)" strokeWidth="1" />
            <rect x={x} y="654" width="76" height="28" rx="2" fill="none" strokeWidth="1.6" />
            <circle cx={x + 38} cy="668" r="3.5" fill="url(#pal-gilt)" strokeWidth="1" />
          </g>
        ))}
        <path d="M548 588 L1012 588 L1026 612 L534 612 Z" fill="#e2c898" strokeWidth="2.5" />
        {BENCH_WATCHES.map(([x, velvet, gold]) => (
          <g key={x}>
            <ellipse cx={x} cy="596" rx="22" ry="8" fill={velvet} strokeWidth="1.8" />
            <ellipse cx={x} cy="591" rx="15" ry="5.5" fill={gold ? '#b08a3e' : '#8a959c'} strokeWidth="1.5" />
            <ellipse cx={x} cy="589" rx="15" ry="5.5" fill={gold ? 'url(#pal-gilt)' : 'url(#pal-silver)'} strokeWidth="1.5" />
            <ellipse cx={x} cy="589" rx="10.5" ry="3.6" fill="#fbf8ee" strokeWidth="1" />
            <path d={`M${x} 589 l-2 -2.5 M${x} 589 l5 1`} strokeWidth="1" />
            <circle cx={x - 18} cy="588" r="3" fill="none" stroke={gold ? '#b08a3e' : '#8a959c'} strokeWidth="1.6" />
          </g>
        ))}
        {/* Brucelles, tournevis, loupe posée */}
        <path d="M852 602 L896 594 M852 602 L896 598" stroke="#8a959c" strokeWidth="2" />
        <path d="M866 590 l30 -4" stroke="#c99a5a" strokeWidth="3" />
        <circle cx="960" cy="596" r="10" fill="#2e2a32" strokeWidth="1.5" />
        <ellipse cx="960" cy="592" rx="9" ry="3" fill="#cfe4ee" strokeWidth="1" />
        <circle cx="704" cy="588" r="2" fill="#ffffff" stroke="none" className="scene-star" />
        {/* Carte de réglage, épinglée au bandeau de l'établi */}
        <g transform="rotate(-3 948 636)">
          <rect x="904" y="598" width="90" height="68" fill="#f6f1e2" strokeWidth="1.8" />
          <line x1="912" y1="610" x2="986" y2="610" strokeWidth="2" />
          <line x1="912" y1="618" x2="966" y2="618" strokeWidth="1" strokeOpacity="0.6" />
          <line x1="936" y1="624" x2="936" y2="660" strokeWidth="0.8" strokeOpacity="0.5" />
          {[630, 638, 646, 654].map((y) => (
            <line key={y} x1="942" y1={y} x2="964" y2={y} strokeWidth="1.2" strokeOpacity="0.7" />
          ))}
          <ellipse cx="920" cy="644" rx="7" ry="3" fill="none" stroke="#a8322a" strokeWidth="1.4" />
          <circle cx="909" cy="603" r="3" fill="url(#pal-gilt)" strokeWidth="1" />
          <circle cx="989" cy="603" r="3" fill="url(#pal-gilt)" strokeWidth="1" />
        </g>
      </g>

      {/* Tabouret de l'horloger */}
      <g>
        <ellipse cx="730" cy="896" rx="60" ry="8" fill="#1a2230" opacity="0.3" stroke="none" filter="url(#pal-blur)" />
        <path d="M700 770 L688 892 M760 770 L772 892 M730 774 L730 896" fill="none" stroke="#8a6a44" strokeWidth="8" />
        <ellipse cx="730" cy="766" rx="48" ry="12" fill="#3e5a6e" strokeWidth="2.2" />
      </g>

      {/* Caisse d'emballage et écrins entre la vitrine et l'établi */}
      <g>
        <rect x="456" y="812" width="74" height="80" fill="#c8a878" strokeWidth="2" />
        <path d="M456 836 h74 M456 864 h74" strokeWidth="1.4" strokeOpacity="0.6" />
        <path d="M462 812 q10 -14 20 -2 q10 -12 18 0 q12 -10 22 2" fill="#e8d6a0" strokeWidth="1.4" />
        <rect x="470" y="790" width="34" height="18" rx="3" fill="#2f4a6a" strokeWidth="1.5" />
      </g>

      <ArcadeView />
      <SiffertFigure />

      <rect width="1600" height="1000" fill="url(#pal-vignette)" stroke="none" pointerEvents="none" />
      <PaperGrain width={1600} height={1000} />
    </g>
  )
}
