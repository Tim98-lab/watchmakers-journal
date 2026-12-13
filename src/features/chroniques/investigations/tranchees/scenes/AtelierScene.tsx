import { PaperGrain } from '../../../scenes/EngravingDefs'
import { Etabli, Lettre, MontreHale, Publicite, Vitrine } from './AtelierDetails'
import { GermaineFigure, HaleFigure } from './TrancheesFigures'

/** Trait des contours : brun-gris de crayon, jamais noir. */
const OUT = '#3a332b'

/** Maisons de brique de la rue, vues par la fenêtre : x, largeur, hauteur du faîte. */
const HOUSES: readonly (readonly [number, number, number])[] = [
  [650, 120, 250],
  [770, 96, 290],
  [866, 110, 236],
  [976, 100, 270],
]

/**
 * Atelier Dufresne, petit atelier d'horlogerie d'Amiens, juin 1916 (décor original, viewBox
 * 1600 × 1000). Facture de croquis d'artiste de guerre : lavis sépia et gris, papier peint
 * passé, bois sombre, lumière grise d'un ciel couvert. Par la fenêtre, une rue de brique où
 * passent des soldats. Fiction : l'atelier, Germaine Dufresne et Edward Hale sont inventés.
 * Les zones tactiles de adventure.ts reprennent les coordonnées des objets dessinés ici.
 */
export function AtelierScene() {
  const boards = Array.from({ length: 18 }, (_, i) => i * 100 - 50)
  return (
    <g stroke={OUT} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="tr-at-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b9ae95" />
          <stop offset="1" stopColor="#cfc5ad" />
        </linearGradient>
        <linearGradient id="tr-at-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7c6d58" />
          <stop offset="1" stopColor="#4e4437" />
        </linearGradient>
        <linearGradient id="tr-at-wood" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4e3828" />
          <stop offset="0.5" stopColor="#6e5038" />
          <stop offset="1" stopColor="#4a3424" />
        </linearGradient>
        <linearGradient id="tr-at-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c4c7c3" />
          <stop offset="1" stopColor="#a9afae" />
        </linearGradient>
        <linearGradient id="tr-at-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e6d29a" />
          <stop offset="1" stopColor="#9c7c3e" />
        </linearGradient>
        <linearGradient id="tr-at-silver" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#eceeea" />
          <stop offset="1" stopColor="#9a9e9c" />
        </linearGradient>
        <linearGradient id="tr-at-leather" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7a5232" />
          <stop offset="1" stopColor="#553620" />
        </linearGradient>
        <linearGradient id="tr-at-velvet" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a4038" />
          <stop offset="1" stopColor="#2e2824" />
        </linearGradient>
        <linearGradient id="tr-at-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4f2ea" stopOpacity="0.14" />
          <stop offset="1" stopColor="#f4f2ea" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="tr-at-vignette" cx="0.5" cy="0.5" r="0.78">
          <stop offset="0.5" stopColor="#1e1a14" stopOpacity="0" />
          <stop offset="1" stopColor="#1e1a14" stopOpacity="0.55" />
        </radialGradient>
        <clipPath id="tr-at-window">
          <rect x="660" y="128" width="400" height="412" />
        </clipPath>
        <clipPath id="tr-at-trunk">
          <rect x="1426" y="300" width="48" height="150" />
        </clipPath>
      </defs>

      {/* Mur au papier peint passé, corniche */}
      <rect width="1600" height="620" fill="url(#tr-at-wall)" stroke="none" />
      <g stroke="#8f8470" strokeOpacity="0.3">
        {Array.from({ length: 27 }, (_, i) => i * 60 + 10).map((x) => (
          <g key={x}>
            <line x1={x} y1="44" x2={x} y2="606" strokeWidth="1.5" />
            <line x1={x + 20} y1="44" x2={x + 20} y2="606" strokeWidth="0.8" strokeOpacity="0.2" />
          </g>
        ))}
      </g>
      <rect width="1600" height="34" fill="#8f8470" strokeWidth="2" />
      <rect y="34" width="1600" height="10" fill="#a69b84" strokeWidth="1.6" />
      {/* Taches d'humidité, lavis */}
      <path d="M320 44 Q360 120 330 200 Q300 140 280 60 Z M1300 44 Q1340 100 1320 160 Q1290 110 1280 60 Z" fill="#7a6e5a" opacity="0.12" stroke="none" />

      {/* Lambris sombre et plinthe */}
      <rect y="610" width="1600" height="112" fill="#5e4a38" stroke="none" />
      <rect y="604" width="1600" height="10" fill="#6e5844" strokeWidth="2" />
      {Array.from({ length: 10 }, (_, i) => i * 160 + 14).map((x) => (
        <rect key={x} x={x} y="626" width="132" height="80" rx="2" fill="none" strokeWidth="1.6" strokeOpacity="0.5" />
      ))}

      {/* Plancher usé */}
      <rect y="720" width="1600" height="280" fill="url(#tr-at-floor)" stroke="none" />
      {boards.map((x) => (
        <line key={x} x1={x} y1="720" x2={800 + (x - 800) * 1.35} y2="1000" strokeWidth="1.5" strokeOpacity="0.35" />
      ))}
      {[780, 860, 950].map((y) => (
        <line key={y} x1="0" y1={y} x2="1600" y2={y} strokeWidth="1" strokeOpacity="0.15" />
      ))}
      <rect y="714" width="1600" height="10" fill="#3e3226" strokeWidth="2" />

      {/* Fenêtre sur la rue : ciel couvert, maisons de brique, soldats qui passent */}
      <g>
        <rect x="640" y="108" width="440" height="456" fill="#5e4a38" strokeWidth="2.5" />
        <g clipPath="url(#tr-at-window)">
          <rect x="660" y="128" width="400" height="412" fill="url(#tr-at-sky)" stroke="none" />
          <path d="M680 220 q30 -14 60 -4 q30 -12 64 2 M900 180 q40 -16 80 -2 q24 -8 50 2" fill="none" stroke="#e6e8e4" strokeWidth="6" strokeOpacity="0.5" />
          {/* La cathédrale, au loin, dans la brume */}
          <g fill="#9ca3a6" stroke="#8a9194" strokeWidth="1.2">
            <path d="M700 300 L700 236 L716 236 L716 300 Z M740 300 L740 236 L756 236 L756 300 Z" />
            <path d="M716 300 L716 252 L740 252 L740 300 Z" />
            <path d="M780 300 L780 250 L820 238 L860 250 L860 300 Z" />
            <path d="M816 238 L820 170 L824 238 Z" />
          </g>
          {/* Façades de brique et ardoises */}
          {HOUSES.map(([x, w, top]) => (
            <g key={x} strokeWidth="1.6">
              <path d={`M${x} ${top + 30} L${x + w / 2} ${top} L${x + w} ${top + 30} Z`} fill="#6a6e72" />
              <rect x={x} y={top + 30} width={w} height={520 - top} fill="#8c7462" />
              {[0, 1].map((r) =>
                [0.22, 0.62].map((f) => <rect key={`${r}-${f}`} x={x + w * f} y={top + 52 + r * 74} width={w * 0.18} height="46" fill="#4a4a4c" strokeWidth="1.2" />),
              )}
              <path d={`M${x} ${top + 30} h${w}`} stroke="#cfc6b4" strokeWidth="2" />
            </g>
          ))}
          <rect x="660" y="470" width="400" height="70" fill="#8e8a80" strokeWidth="1.5" />
          <path d="M660 486 h400" strokeWidth="1.2" strokeOpacity="0.5" />
          {/* Passants : deux soldats britanniques, une femme en noir */}
          <g strokeWidth="1.2">
            {[760, 790].map((x) => (
              <g key={x}>
                <path d={`M${x - 8} 520 l2 -24 h12 l2 24 Z`} fill="#7d7552" />
                <path d={`M${x - 9} 498 h18 l-2 -22 h-14 Z`} fill="#857c58" />
                <rect x={x - 12} y="478" width="6" height="16" fill="#6c6545" />
                <circle cx={x} cy="470" r="6" fill="#d8bfa4" />
                <path d={`M${x - 10} 467 q10 -10 20 0 Z`} fill="#6c6545" />
              </g>
            ))}
            <path d="M944 524 l6 -38 h12 l6 38 Z" fill="#2e2a2c" />
            <circle cx="956" cy="480" r="6" fill="#d8bfa4" />
            <path d="M946 476 q10 -14 20 0 Z" fill="#2e2a2c" />
          </g>
          {/* Enseigne peinte sur la vitre, vue à l'envers depuis l'intérieur */}
          <text x="-860" y="166" transform="scale(-1 1)" textAnchor="middle" fontSize="22" fill="#b49a5c" fillOpacity="0.75" stroke="none" fontFamily="'Cormorant Garamond', Georgia, serif" fontWeight="700" letterSpacing="3">
            HORLOGERIE · DUFRESNE
          </text>
        </g>
        {/* Châssis à petits bois */}
        <g fill="#5e4a38" strokeWidth="2">
          <rect x="856" y="128" width="8" height="412" />
          {[232, 336, 440].map((y) => (
            <rect key={y} x="660" y={y - 3} width="400" height="6" />
          ))}
          <rect x="758" y="128" width="5" height="412" />
          <rect x="958" y="128" width="5" height="412" />
        </g>
        <rect x="660" y="128" width="400" height="412" fill="none" strokeWidth="3" />
        <rect x="630" y="556" width="460" height="14" rx="2" fill="#6e5844" strokeWidth="2.2" />
      </g>
      <path d="M660 540 L1060 540 L1240 1000 L520 1000 Z" fill="url(#tr-at-beam)" stroke="none" pointerEvents="none" />

      {/* Étagère de réveils et de pendulettes, derrière la patronne */}
      <g>
        <rect x="1090" y="292" width="220" height="10" fill="url(#tr-at-wood)" strokeWidth="2" />
        <path d="M1104 302 l10 22 M1296 302 l-10 22" stroke="#4e3828" strokeWidth="5" />
        {[1124, 1200, 1270].map((x, i) => (
          <g key={x}>
            <rect x={x - 22} y={248 - i * 6} width="44" height={44 + i * 6} rx={i === 1 ? 4 : 20} fill={i === 1 ? 'url(#tr-at-wood)' : '#8e9290'} strokeWidth="1.8" />
            <circle cx={x} cy={268 - i * 2} r="14" fill="#efe9d8" strokeWidth="1.4" />
            <path d={`M${x} ${268 - i * 2} v-9 M${x} ${268 - i * 2} l${5 + i} 3`} strokeWidth="1.3" />
            {i !== 1 && <circle cx={x} cy={240} r="5" fill="#8e9290" strokeWidth="1.2" />}
          </g>
        ))}
      </g>

      {/* Calendrier à effeuiller : 21 juin 1916 */}
      <g>
        <circle cx="1340" cy="252" r="3" fill="#6e6a62" strokeWidth="1" />
        <rect x="1314" y="258" width="54" height="70" fill="#ebe5d4" strokeWidth="1.8" />
        <rect x="1314" y="258" width="54" height="16" fill="#7a3a30" strokeWidth="1.6" />
        <g fill="#2e2a26" stroke="none" textAnchor="middle" fontFamily="'Cormorant Garamond', Georgia, serif" fontWeight="700">
          <text x="1341" y="270" fontSize="10" fill="#efe9d8" letterSpacing="1">JUIN</text>
          <text x="1341" y="306" fontSize="30">21</text>
          <text x="1341" y="322" fontSize="10" letterSpacing="1">1916</text>
        </g>
      </g>

      {/* Régulateur mural « de Vienne » : il bat la seconde */}
      <g>
        <path d="M1406 146 L1450 120 L1494 146 Z" fill="url(#tr-at-wood)" strokeWidth="2.2" />
        <rect x="1408" y="146" width="84" height="324" fill="url(#tr-at-wood)" strokeWidth="2.5" />
        <circle cx="1450" cy="200" r="34" fill="#c2a86a" strokeWidth="2" />
        <circle cx="1450" cy="200" r="28" fill="#efe9d8" strokeWidth="1.6" />
        {Array.from({ length: 12 }, (_, i) => i * 30).map((a) => (
          <line key={a} x1="1450" y1="175" x2="1450" y2="180" transform={`rotate(${a} 1450 200)`} strokeWidth="1.6" />
        ))}
        <path d="M1450 200 L1450 180 M1450 200 L1464 206" strokeWidth="2.2" />
        <rect x="1426" y="300" width="48" height="150" fill="#2e241c" strokeWidth="2" />
        <g clipPath="url(#tr-at-trunk)">
          <g className="scene-pendulum" style={{ transformOrigin: '1450px 240px' }}>
            <line x1="1450" y1="240" x2="1450" y2="410" stroke="#a89a6a" strokeWidth="3" />
            <circle cx="1450" cy="418" r="16" fill="url(#tr-at-gold)" strokeWidth="1.8" />
          </g>
        </g>
        <rect x="1426" y="300" width="48" height="150" fill="#ffffff" fillOpacity="0.06" strokeWidth="2" />
        <path d="M1402 470 L1498 470 L1490 490 L1410 490 Z" fill="url(#tr-at-wood)" strokeWidth="2.2" />
      </g>

      <Publicite />
      <Vitrine />
      <Etabli />
      <MontreHale />
      <Lettre />

      {/* Tabouret de l'établi */}
      <g>
        <ellipse cx="640" cy="760" rx="40" ry="10" fill="#5e4532" strokeWidth="2" />
        <path d="M612 764 L600 900 M668 764 L680 900 M640 770 L640 900" stroke="#4e3828" strokeWidth="7" />
      </g>

      <HaleFigure x={420} y={900} />
      <GermaineFigure x={1210} y={900} />

      <rect width="1600" height="1000" fill="url(#tr-at-vignette)" stroke="none" pointerEvents="none" />
      <PaperGrain width={1600} height={1000} />
    </g>
  )
}
