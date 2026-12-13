import { PaperGrain } from '../../../scenes/EngravingDefs'
import { BaptisteFigure, LemaireFigure, Regulateur } from './LemaireDetails'

/** Trait des contours : brun ardoisé, jamais noir. */
const OUT = '#3b3442'

/** Poussières dans la lumière de la fenêtre : position, rayon. */
const DUST: readonly (readonly [number, number, number])[] = [
  [240, 620, 2],
  [330, 700, 1.6],
  [420, 760, 1.8],
  [520, 680, 1.5],
  [600, 820, 2],
  [700, 900, 1.6],
]

/** Casiers du secrétaire : x, y, largeur, hauteur, présence d'une lettre. */
const PIGEONHOLES: readonly (readonly [number, number, number, number, boolean])[] = [
  [538, 360, 64, 62, true],
  [608, 360, 64, 62, false],
  [678, 360, 64, 62, true],
  [538, 430, 98, 66, true],
  [644, 430, 98, 66, true],
]

/**
 * Cabinet de Théodore Lemaire, au premier étage d'une maison de la rue du Mail, fin juin 1801
 * (décor original, viewBox 1600 × 1000). Paris du Consulat : lavis gris-bleu et ivoire, boiseries
 * à pilastres, mobilier Directoire en acajou clair et bronze doré, lumière froide du matin.
 * Fiction : la rue est réelle, la maison, le cabinet et ses occupants sont inventés.
 * Les zones tactiles de adventure.ts reprennent les coordonnées des objets dessinés ici.
 */
export function LemaireScene() {
  const planks = Array.from({ length: 19 }, (_, i) => i * 90 - 10)
  const pilasters = [478, 768, 1162, 1372]
  return (
    <g stroke={OUT} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="lem-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e2e8e8" />
          <stop offset="1" stopColor="#b7c4cb" />
        </linearGradient>
        <linearGradient id="lem-dado" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a9b8c1" />
          <stop offset="1" stopColor="#8a9ba6" />
        </linearGradient>
        <linearGradient id="lem-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9b48f" />
          <stop offset="1" stopColor="#8a7457" />
        </linearGradient>
        <linearGradient id="lem-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2f6f8" />
          <stop offset="1" stopColor="#c9d8e2" />
        </linearGradient>
        <linearGradient id="lem-acajou" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9a5634" />
          <stop offset="0.5" stopColor="#c27e50" />
          <stop offset="1" stopColor="#8e4c2c" />
        </linearGradient>
        <linearGradient id="lem-gilt" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f8e7aa" />
          <stop offset="1" stopColor="#b08a3e" />
        </linearGradient>
        <linearGradient id="lem-marble" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#c9ccca" />
          <stop offset="0.5" stopColor="#eef0ec" />
          <stop offset="1" stopColor="#bfc3c1" />
        </linearGradient>
        <linearGradient id="lem-silk" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7e94a8" />
          <stop offset="0.5" stopColor="#b3c4d2" />
          <stop offset="1" stopColor="#7e94a8" />
        </linearGradient>
        <linearGradient id="lem-green" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#24463a" />
          <stop offset="0.55" stopColor="#3f6e57" />
          <stop offset="1" stopColor="#24463a" />
        </linearGradient>
        <linearGradient id="lem-buff" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#c9a46a" />
          <stop offset="0.55" stopColor="#e8cf98" />
          <stop offset="1" stopColor="#c09a60" />
        </linearGradient>
        <linearGradient id="lem-livery" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#64778e" />
          <stop offset="0.55" stopColor="#93a6ba" />
          <stop offset="1" stopColor="#64778e" />
        </linearGradient>
        <linearGradient id="lem-beam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.4" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <pattern id="lem-pique" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="7" height="7" fill="#f6f2e6" />
          <path d="M0 0H7M0 0V7" stroke="#cfc6b0" strokeWidth="1" />
        </pattern>
        <pattern id="lem-stripe" width="200" height="10" patternUnits="userSpaceOnUse">
          <rect width="200" height="10" fill="#f6f2ea" />
          <rect width="200" height="5" fill="#b8352e" />
        </pattern>
        <radialGradient id="lem-vignette" cx="0.5" cy="0.5" r="0.78">
          <stop offset="0.55" stopColor="#1a2230" stopOpacity="0" />
          <stop offset="1" stopColor="#1a2230" stopOpacity="0.5" />
        </radialGradient>
        <radialGradient id="lem-cheek" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#e0604a" stopOpacity="0.6" />
          <stop offset="1" stopColor="#e0604a" stopOpacity="0" />
        </radialGradient>
        <filter id="lem-blur" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <clipPath id="lem-glass">
          <rect x="70" y="116" width="220" height="432" />
        </clipPath>
        <clipPath id="lem-trunk">
          <rect x="1436" y="440" width="88" height="352" rx="6" />
        </clipPath>
      </defs>

      {/* Mur gris-bleu, corniche à frise, pilastres cannelés */}
      <rect width="1600" height="640" fill="url(#lem-wall)" stroke="none" />
      <rect width="1600" height="46" fill="#eef0ea" strokeWidth="2.5" />
      <rect y="46" width="1600" height="26" fill="#dfe4e2" strokeWidth="2" />
      {Array.from({ length: 40 }, (_, i) => i * 40 + 20).map((x) => (
        <g key={x} strokeWidth="1.4">
          <ellipse cx={x} cy="59" rx="10" ry="7" fill="#eef0ea" />
          <line x1={x + 20} y1="52" x2={x + 20} y2="66" />
        </g>
      ))}
      <rect y="72" width="1600" height="6" fill="url(#lem-gilt)" strokeWidth="1.5" />
      {(
        [
          [330, 456],
          [800, 1150],
          [1196, 1360],
        ] as const
      ).map(([a, b]) => (
        <g key={a} fill="none" strokeWidth="2" strokeOpacity="0.5">
          <rect x={a} y="100" width={b - a} height="496" rx="4" />
          <rect x={a + 10} y="110" width={b - a - 20} height="476" rx="10" strokeOpacity="0.3" />
        </g>
      ))}
      {pilasters.map((x) => (
        <g key={x}>
          <rect x={x} y="96" width="24" height="520" fill="#e8ecea" strokeWidth="2" />
          <rect x={x - 5} y="84" width="34" height="14" fill="#eef0ea" strokeWidth="2" />
          <path d={`M${x - 3} 92 q6 -10 12 0 M${x + 15} 92 q6 -10 12 0`} fill="none" strokeWidth="1.5" />
          {[6, 12, 18].map((d) => (
            <line key={d} x1={x + d} y1="110" x2={x + d} y2="600" strokeWidth="1.2" strokeOpacity="0.45" />
          ))}
        </g>
      ))}

      {/* Lambris bas et plinthe */}
      <rect y="618" width="1600" height="100" fill="url(#lem-dado)" stroke="none" />
      <rect y="610" width="1600" height="12" fill="#dfe4e2" strokeWidth="2" />
      {Array.from({ length: 10 }, (_, i) => i * 160 + 14).map((x) => (
        <rect key={x} x={x} y="636" width="132" height="64" rx="3" fill="none" strokeWidth="1.8" strokeOpacity="0.55" />
      ))}

      {/* Parquet de chêne clair et tapis */}
      <rect y="720" width="1600" height="280" fill="url(#lem-floor)" stroke="none" />
      {planks.map((x) => (
        <line key={x} x1={x} y1="720" x2={800 + (x - 800) * 1.4} y2="1000" strokeWidth="1.6" strokeOpacity="0.35" />
      ))}
      {[770, 830, 900, 980].map((y) => (
        <line key={y} x1="0" y1={y} x2="1600" y2={y} strokeWidth="1" strokeOpacity="0.2" />
      ))}
      <rect y="712" width="1600" height="12" fill="#8a9ba6" strokeWidth="2" />
      <path d="M250 790 L1370 790 L1500 992 L110 992 Z" fill="#8296aa" strokeWidth="2.5" />
      <path d="M282 804 L1340 804 L1454 978 L158 978 Z" fill="#9fb0c0" stroke="#e6dcc0" strokeWidth="5" />
      <ellipse cx="806" cy="890" rx="240" ry="56" fill="none" stroke="#e6dcc0" strokeWidth="4" />
      <ellipse cx="806" cy="890" rx="120" ry="28" fill="#c9a96a" fillOpacity="0.5" strokeWidth="1.5" />

      {/* Croisée sur la rue du Mail : façades de pierre, ardoises, balcon de fer */}
      <g>
        <rect x="46" y="96" width="268" height="476" fill="#eef0ea" strokeWidth="2.5" />
        <g clipPath="url(#lem-glass)">
          <rect x="70" y="116" width="220" height="432" fill="url(#lem-sky)" stroke="none" />
          <path d="M70 200 L110 150 L250 150 L290 196 L290 548 L70 548 Z" fill="#e6ddc8" stroke="#8a8070" strokeWidth="2" />
          <path d="M70 200 L110 150 L250 150 L290 196 Z" fill="#7d8a98" stroke="#4e5866" strokeWidth="2" />
          {[130, 200].map((x) => (
            <path key={x} d={`M${x} 196 v-26 q14 -14 28 0 v26 Z`} fill="#cfc6b0" stroke="#4e5866" strokeWidth="1.5" />
          ))}
          {[96, 166, 236].flatMap((x) =>
            [230, 330].map((y) => (
              <g key={`${x}-${y}`} stroke="#6a6252" strokeWidth="1.5">
                <rect x={x} y={y} width="34" height="62" fill="#5e6a76" />
                <rect x={x - 10} y={y} width="10" height="62" fill="#8fa093" />
                <rect x={x + 34} y={y} width="10" height="62" fill="#8fa093" />
                <line x1={x} y1={y + 54} x2={x + 34} y2={y + 54} />
              </g>
            )),
          )}
          <rect x="70" y="420" width="220" height="10" fill="#d6ccb4" stroke="#8a8070" strokeWidth="1.5" />
          <path d="M96 548 v-80 q22 -22 44 0 v80 Z M206 548 v-80 q22 -22 44 0 v80 Z" fill="#4e4a48" stroke="#3a3436" strokeWidth="1.5" />
          {/* Passants pressés, montre en main */}
          <g stroke="#3a3436" strokeWidth="1.2">
            <path d="M160 548 l4 -30 h10 l4 30 Z" fill="#3e4c5e" />
            <circle cx="169" cy="512" r="5" fill="#e6c4a2" />
            <path d="M161 508 h16 l-3 -7 h-10 Z" fill="#2e2a30" />
            <path d="M186 548 l3 -26 h9 l3 26 Z" fill="#6a4a3a" />
            <circle cx="193" cy="516" r="4.5" fill="#e6c4a2" />
          </g>
        </g>
        {/* Balconnet de fer forgé */}
        <g stroke="#3e4654" fill="none" strokeWidth="2.5">
          <line x1="70" y1="478" x2="290" y2="478" />
          <line x1="70" y1="546" x2="290" y2="546" />
          {Array.from({ length: 12 }, (_, i) => 78 + i * 19).map((x) => (
            <line key={x} x1={x} y1="478" x2={x} y2="546" strokeWidth="1.8" />
          ))}
          <ellipse cx="180" cy="512" rx="26" ry="20" />
        </g>
        {/* Châssis à grands carreaux */}
        <g stroke={OUT} strokeWidth="2">
          <rect x="176" y="116" width="8" height="432" fill="#f2f1ea" />
          {[224, 332, 440].map((y) => (
            <rect key={y} x="70" y={y - 3} width="220" height="6" fill="#f2f1ea" />
          ))}
          <rect x="70" y="116" width="220" height="432" fill="none" strokeWidth="3" />
        </g>
        <path d="M86 130 L120 130 L88 210 Z M196 130 L226 130 L198 200 Z" fill="#ffffff" opacity="0.35" stroke="none" />
        <rect x="40" y="552" width="280" height="16" rx="2" fill="#eef0ea" strokeWidth="2.5" />
        {/* Rideaux de soie bleue et lambrequin à franges d'or */}
        <path d="M30 104 Q52 112 74 104 L80 300 Q62 430 84 574 L36 574 Q46 400 30 104 Z" fill="url(#lem-silk)" strokeWidth="2.5" />
        <path d="M286 104 Q308 112 330 104 L326 574 L278 574 Q298 430 280 300 Z" fill="url(#lem-silk)" strokeWidth="2.5" />
        <path d="M50 300 Q60 290 78 300 M282 300 Q296 290 312 300" fill="none" stroke="#c9a13e" strokeWidth="5" />
        <path d="M24 86 L336 86 L336 128 Q300 150 258 128 Q222 150 180 128 Q138 150 102 128 Q64 150 24 128 Z" fill="#8ea3b6" strokeWidth="2.5" />
        <path d="M24 128 Q64 150 102 128 Q138 150 180 128 Q222 150 258 128 Q300 150 336 128" fill="none" stroke="#c9a13e" strokeWidth="4" strokeDasharray="3 4" />
      </g>

      {/* Lumière froide de la fenêtre */}
      <path d="M70 116 L290 116 L980 1000 L260 1000 Z" fill="url(#lem-beam)" stroke="none" pointerEvents="none" />
      <g className="scene-dust" fill="#ffffff" stroke="none" pointerEvents="none">
        {DUST.map(([x, y, r], i) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} style={{ animationDelay: `${(i * 1.7) % 9}s` }} />
        ))}
      </g>

      {/* Almanach de l'an IX, pendu à un clou */}
      <g>
        <circle cx="390" cy="186" r="3.5" fill="url(#lem-gilt)" strokeWidth="1.2" />
        <path d="M390 188 L338 204 M390 188 L442 204" fill="none" stroke="#3e5a8a" strokeWidth="2" />
        <rect x="332" y="202" width="116" height="122" fill="#f6f1e2" strokeWidth="2" />
        <rect x="340" y="208" width="100" height="22" fill="none" strokeWidth="1.2" />
        <text x="390" y="224" fontSize="13" textAnchor="middle" fill={OUT} stroke="none" fontFamily="'Cormorant Garamond', serif" fontWeight="700" letterSpacing="1.5">
          AN IX
        </text>
        {Array.from({ length: 12 }, (_, i) => i).map((i) => {
          const x = 340 + (i % 3) * 34
          const y = 236 + Math.floor(i / 3) * 21
          return (
            <g key={i}>
              <rect x={x} y={y} width="30" height="18" fill="none" strokeWidth="1" strokeOpacity="0.7" />
              <line x1={x + 4} y1={y + 6} x2={x + 26} y2={y + 6} strokeWidth="1.2" strokeOpacity="0.6" />
              <path d={`M${x + 4} ${y + 12} h22`} strokeWidth="0.8" strokeOpacity="0.35" strokeDasharray="2 2" />
            </g>
          )
        })}
        {/* Messidor, dixième mois, coché d'une encre rageuse */}
        <path d="M340 299 l32 18 M372 299 l-32 18" stroke="#a8322a" strokeWidth="2.2" />
        <path d="M336 322 Q390 330 446 320" fill="none" strokeWidth="1.2" strokeOpacity="0.4" />
      </g>

      {/* Gravure encadrée : un port marchand */}
      <g>
        <rect x="846" y="146" width="262" height="196" fill="url(#lem-gilt)" strokeWidth="2.5" />
        <rect x="860" y="160" width="234" height="168" fill="#e9e6da" strokeWidth="1.8" />
        <path d="M860 280 Q930 270 1000 278 Q1050 284 1094 276 L1094 328 L860 328 Z" fill="url(#eng-hlines)" opacity="0.6" stroke="none" />
        <path d="M860 262 L900 262 L904 236 L930 236 L934 262 L968 262" fill="none" strokeWidth="1.5" />
        {[1000, 1052].map((x) => (
          <g key={x} strokeWidth="1.4">
            <path d={`M${x - 26} 280 Q${x} 292 ${x + 26} 280 Z`} fill="#8a8478" />
            <line x1={x} y1="280" x2={x} y2="190" />
            <path d={`M${x} 196 L${x + 20} 236 L${x} 236 Z M${x} 240 L${x - 18} 272 L${x} 272 Z`} fill="#f4f1e6" />
          </g>
        ))}
        <path d="M870 200 q20 -8 40 0 q20 -6 34 2" fill="none" strokeWidth="1" strokeOpacity="0.5" />
      </g>

      {/* Miroir ovale à nœud de ruban */}
      <g>
        <ellipse cx="1268" cy="290" rx="66" ry="96" fill="url(#lem-gilt)" strokeWidth="2.5" />
        <ellipse cx="1268" cy="290" rx="54" ry="84" fill="#c6d4dc" strokeWidth="1.8" />
        <path d="M1236 230 L1262 214 L1240 330 L1226 320 Z" fill="#ffffff" opacity="0.4" stroke="none" />
        <path d="M1268 192 q-30 -24 -24 -2 q12 6 24 2 q30 -24 24 -2 q-12 6 -24 2 Z" fill="url(#lem-gilt)" strokeWidth="1.8" />
        <path d="M1262 196 l-12 26 M1274 196 l12 26" fill="none" stroke="#b08a3e" strokeWidth="3" />
      </g>

      {/* Deux silhouettes découpées, à la mode du jour */}
      {[1232, 1306].map((x, i) => (
        <g key={x}>
          <ellipse cx={x} cy="470" rx="24" ry="30" fill="url(#lem-gilt)" strokeWidth="2" />
          <ellipse cx={x} cy="470" rx="18" ry="24" fill="#f4f1e6" strokeWidth="1.2" />
          <path
            d={i ? `M${x + 8} 490 q-2 -10 4 -14 q-4 -6 -2 -12 q-2 -10 -10 -12 q-10 0 -12 12 q-2 10 4 16 l-2 10 Z` : `M${x - 8} 490 q2 -10 -4 -14 q4 -6 2 -12 q2 -10 10 -12 q10 0 12 12 q2 10 -4 16 l2 10 Z`}
            fill="#3a3640"
            stroke="none"
          />
        </g>
      ))}

      {/* Bras de lumière en bronze doré, bougies éteintes au matin */}
      <g>
        <path d="M640 150 v40 M640 186 q-40 0 -44 -26 M640 186 q40 0 44 -26" fill="none" stroke="#b08a3e" strokeWidth="4" />
        <rect x="632" y="138" width="16" height="14" rx="3" fill="url(#lem-gilt)" strokeWidth="1.5" />
        {[596, 684].map((x) => (
          <g key={x}>
            <path d={`M${x - 10} 162 h20 l-4 -8 h-12 Z`} fill="url(#lem-gilt)" strokeWidth="1.4" />
            <rect x={x - 4} y="122" width="8" height="32" fill="#f8f4e8" strokeWidth="1.4" />
          </g>
        ))}
        <path d="M640 190 l-6 16 h12 Z" fill="url(#lem-gilt)" strokeWidth="1.2" />
      </g>

      {/* Secrétaire à abattant, acajou clair et bronzes dorés */}
      <g>
        <ellipse cx="640" cy="900" rx="150" ry="12" fill="#1a2230" opacity="0.35" stroke="none" filter="url(#lem-blur)" />
        {/* Sur le marbre : vase de bronze et registres */}
        <path d="M570 296 h28 l-4 -10 q14 -16 6 -32 h-28 q-8 16 6 32 Z" fill="url(#lem-gilt)" strokeWidth="1.8" />
        <path d="M576 254 q8 -8 16 0" fill="none" strokeWidth="1.5" />
        {(
          [
            [684, 70, '#6a3a2a'],
            [692, 58, '#3e5a6e'],
            [688, 64, '#7a6a3a'],
          ] as const
        ).map(([x, w, c], i) => (
          <g key={c}>
            <rect x={x} y={278 - 18 * i} width={w} height="18" rx="2" fill={c} strokeWidth="1.8" />
            <line x1={x + 6} y1={287 - 18 * i} x2={x + w - 6} y2={287 - 18 * i} stroke="#e2c27a" strokeWidth="1.2" />
          </g>
        ))}
        <rect x="506" y="296" width="268" height="14" rx="2" fill="url(#lem-marble)" strokeWidth="2.2" />
        <rect x="516" y="310" width="248" height="562" fill="url(#lem-acajou)" strokeWidth="2.5" />
        <rect x="524" y="314" width="232" height="28" fill="none" strokeWidth="1.5" />
        {[560, 640, 720].map((x) => (
          <circle key={x} cx={x} cy="328" r="6" fill="url(#lem-gilt)" strokeWidth="1.2" />
        ))}
        {/* Intérieur : casiers, lettres, petits tiroirs */}
        <rect x="530" y="352" width="220" height="244" fill="#6a3a24" strokeWidth="2" />
        {PIGEONHOLES.map(([x, y, w, h, letter]) => (
          <g key={`${x}-${y}`}>
            <rect x={x} y={y} width={w} height={h} fill="#7e4a2e" strokeWidth="1.5" />
            {letter && <path d={`M${x + 8} ${y + h} L${x + 12} ${y + 18} L${x + w - 10} ${y + 14} L${x + w - 8} ${y + h} Z`} fill="#f4efe0" strokeWidth="1.2" />}
            {letter && <path d={`M${x + 16} ${y + 26} L${x + w - 16} ${y + 24}`} stroke="#a8322a" strokeWidth="1.5" />}
          </g>
        ))}
        {[538, 612, 686].map((x) => (
          <g key={x}>
            <rect x={x} y="504" width="64" height="36" fill="#9a5a36" strokeWidth="1.5" />
            <circle cx={x + 32} cy="522" r="3.5" fill="url(#lem-gilt)" strokeWidth="1" />
          </g>
        ))}
        {/* Abattant ouvert, garni de maroquin vert */}
        <path d="M524 596 L756 596 L776 624 L504 624 Z" fill="#5e7c5e" strokeWidth="2.2" />
        <path d="M532 600 L748 600 L764 620 L516 620 Z" fill="none" stroke="#c9a13e" strokeWidth="1.2" />
        <rect x="504" y="624" width="272" height="12" fill="url(#lem-acajou)" strokeWidth="2" />
        {/* Le carnet de marche, ouvert contre les casiers */}
        <g>
          <path d="M582 610 L700 606 L694 548 L588 552 Z" fill="#8a2a26" strokeWidth="2" />
          <path d="M590 606 L640 608 L642 556 L594 552 Z" fill="#f8f3e4" strokeWidth="1.8" />
          <path d="M640 608 L692 604 L688 550 L642 556 Z" fill="#f4eedc" strokeWidth="1.8" />
          {[566, 576, 586, 596].map((y) => (
            <g key={y} strokeWidth="1.1" strokeOpacity="0.6">
              <line x1="598" y1={y} x2="634" y2={y + 1} />
              <line x1="648" y1={y + 1} x2="684" y2={y - 1} />
            </g>
          ))}
          <line x1="620" y1="558" x2="620" y2="604" stroke="#a8322a" strokeWidth="0.9" />
          <line x1="668" y1="556" x2="668" y2="604" stroke="#a8322a" strokeWidth="0.9" />
          <path d="M641 556 L646 616 L650 608" fill="none" stroke="#3e5a8a" strokeWidth="2.2" />
        </g>
        {/* Encrier et plume */}
        <path d="M708 608 h22 l-2 -16 h-18 Z" fill="#3e4654" strokeWidth="1.8" />
        <path d="M722 594 Q732 560 744 534 Q740 566 726 596 Z" fill="#f6f2e6" strokeWidth="1.2" />
        {/* Le tiroir, tiré : feutre vert et empreinte ronde de la montre */}
        <rect x="536" y="646" width="208" height="38" fill="#3e2418" strokeWidth="2" />
        <path d="M548 654 L732 654 L742 682 L538 682 Z" fill="#4e7a52" strokeWidth="2" />
        <ellipse cx="640" cy="668" rx="24" ry="7" fill="#3e6442" strokeWidth="1.4" />
        <ellipse cx="640" cy="667" rx="18" ry="4.5" fill="none" stroke="#6e9a6e" strokeWidth="1.2" />
        <path d="M538 682 L742 682 L742 740 L538 740 Z" fill="url(#lem-acajou)" strokeWidth="2.2" />
        <rect x="548" y="690" width="184" height="42" fill="none" stroke="#c9a13e" strokeWidth="1.5" />
        {[588, 692].map((x) => (
          <g key={x}>
            <circle cx={x} cy="704" r="5" fill="url(#lem-gilt)" strokeWidth="1.2" />
            <path d={`M${x - 9} 708 a9 9 0 0 0 18 0`} fill="none" stroke="#b08a3e" strokeWidth="2.5" />
          </g>
        ))}
        <path d="M640 702 m-6 0 a6 8 0 1 1 12 0 l-2 12 h-8 Z" fill="url(#lem-gilt)" strokeWidth="1.2" />
        {/* Corps bas : vantaux à losanges de bronze */}
        {[528, 644].map((x) => (
          <g key={x}>
            <rect x={x} y="756" width="108" height="108" fill="none" strokeWidth="1.8" />
            <path d={`M${x + 54} 772 L${x + 92} 810 L${x + 54} 848 L${x + 16} 810 Z`} fill="none" stroke="#c9a13e" strokeWidth="2" />
          </g>
        ))}
        <path d="M520 872 h28 l-6 28 h-16 Z M732 872 h28 l-6 28 h-16 Z" fill="#8e4c2c" strokeWidth="2" />
      </g>

      {/* Chaise Directoire, gilet de piqué jeté sur le dossier */}
      <g>
        <ellipse cx="866" cy="898" rx="96" ry="10" fill="#1a2230" opacity="0.35" stroke="none" filter="url(#lem-blur)" />
        <path d="M806 690 Q796 790 790 872 M926 690 Q936 790 942 872" fill="none" stroke="#9a5634" strokeWidth="10" />
        <path d="M784 690 L788 890 M948 690 L944 890" fill="none" stroke="#a8643c" strokeWidth="12" />
        <path d="M800 662 L808 474 M930 662 L922 474" fill="none" stroke="#a8643c" strokeWidth="11" />
        <path d="M796 476 Q866 456 936 476 L932 500 Q866 484 800 500 Z" fill="url(#lem-acajou)" strokeWidth="2.2" />
        <path d="M794 652 L938 652 L956 690 L776 690 Z" fill="#8ea3b6" strokeWidth="2.2" />
        {[810, 840, 870, 900, 930].map((x) => (
          <line key={x} x1={x} y1="654" x2={x + (x - 866) * 0.3} y2="688" stroke="#c9d6e0" strokeWidth="3" />
        ))}
        <rect x="774" y="690" width="184" height="16" fill="url(#lem-acajou)" strokeWidth="2" />
        <path d="M820 500 L912 500 L906 652 L826 652 Z" fill="none" stroke="#a8643c" strokeWidth="5" />
        <g>
          {/* Dos du gilet, en toile, visible dans l'échancrure */}
          <path d="M812 494 L920 494 L916 640 L816 640 Z" fill="#e2d8bc" strokeWidth="2" />
          {/* Devants de piqué, encolure en V, pointes basses */}
          <path d="M804 490 L850 490 L866 590 L866 704 L860 714 L834 692 L808 706 L800 640 Z" fill="url(#lem-pique)" strokeWidth="2.5" />
          <path d="M882 490 L928 490 L932 640 L924 706 L898 692 L872 714 L866 704 L866 590 Z" fill="url(#lem-pique)" strokeWidth="2.5" />
          <path d="M850 490 L866 590 L858 520 Z M882 490 L866 590 L874 520 Z" fill="#ece4d0" strokeWidth="1.8" />
          {[604, 626, 648, 670, 692].map((y) => (
            <circle key={y} cx="872" cy={y} r="3" fill="url(#lem-gilt)" strokeWidth="1" />
          ))}
          {/* Le gousset, étroit, sur le devant droit */}
          <path d="M886 646 L922 642 L923 652 L887 656 Z" fill="#e8e0ca" strokeWidth="1.8" />
          <path d="M890 654 Q904 664 920 650" fill="none" strokeWidth="1.2" strokeOpacity="0.6" />
          <path d="M812 648 L846 652" strokeWidth="1.6" />
          {/* Pli sur la traverse du dossier */}
          <path d="M800 478 Q866 462 932 478 L928 496 Q866 486 804 496 Z" fill="#efe8d4" strokeWidth="2" />
        </g>
      </g>

      {/* Guéridon à plateau de marbre ; la montre couchée, cadran en haut */}
      <g>
        <ellipse cx="1255" cy="900" rx="80" ry="10" fill="#1a2230" opacity="0.35" stroke="none" filter="url(#lem-blur)" />
        <path d="M1255 820 Q1222 850 1198 896 M1255 820 Q1288 850 1312 896 M1255 820 L1255 900" fill="none" stroke="#9a5634" strokeWidth="9" />
        <path d="M1240 816 h30 l-6 -10 h-18 Z" fill="url(#lem-gilt)" strokeWidth="1.5" />
        <rect x="1247" y="660" width="16" height="148" fill="url(#lem-acajou)" strokeWidth="2" />
        <ellipse cx="1255" cy="664" rx="70" ry="12" fill="url(#lem-acajou)" strokeWidth="2" />
        <path d="M1185 650 L1185 664 A70 12 0 0 0 1325 664 L1325 650" fill="url(#lem-gilt)" strokeWidth="2" />
        <ellipse cx="1255" cy="650" rx="70" ry="15" fill="url(#lem-marble)" strokeWidth="2.2" />
        <g>
          <path d="M1222 638 L1214 634" fill="none" stroke="#b08a3e" strokeWidth="3" />
          <circle cx="1210" cy="634" r="5" fill="none" stroke="#b08a3e" strokeWidth="2.5" />
          <ellipse cx="1250" cy="642" rx="30" ry="11" fill="#b08a3e" strokeWidth="2" />
          <ellipse cx="1250" cy="638" rx="30" ry="11" fill="url(#lem-gilt)" strokeWidth="2" />
          <ellipse cx="1250" cy="638" rx="23" ry="8" fill="#fbf8ee" strokeWidth="1.5" />
          <path d="M1250 638 l-2 -6 M1250 638 l12 2" strokeWidth="1.5" />
          <path d="M1280 640 Q1306 646 1318 656 Q1326 668 1322 680" fill="none" stroke="#c9a13e" strokeWidth="2" strokeDasharray="3 2" />
          <path d="M1318 680 l-3 10 h8 Z" fill="url(#lem-gilt)" strokeWidth="1" />
          <circle cx="1236" cy="634" r="2.5" fill="#ffffff" stroke="none" className="scene-star" />
        </g>
        {/* Tabatière */}
        <rect x="1288" y="640" width="22" height="9" rx="3" fill="#6a7a8a" strokeWidth="1.5" />
      </g>

      <Regulateur />

      <BaptisteFigure />
      <LemaireFigure />

      <rect width="1600" height="1000" fill="url(#lem-vignette)" stroke="none" pointerEvents="none" />
      <PaperGrain width={1600} height={1000} />
    </g>
  )
}
