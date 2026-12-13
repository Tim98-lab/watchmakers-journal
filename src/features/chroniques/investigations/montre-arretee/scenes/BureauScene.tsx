import { JulienFigure } from './ArreteeFigures'
import { Bibliotheque, CarnetPere, Chiffonnier, INK, LampeBureau, Photos, TicketVerdier } from './BureauDetails'

const WOOD = '#7e5234'
const WOOD_DARK = '#5a3822'
const WOOD_LIGHT = '#a06e46'

/** Partie haute du secrétaire : casiers à courrier, deux petites portes, corniche. */
function SecretaireHaut() {
  const cells = [
    [612, 360],
    [700, 360],
    [788, 360],
    [612, 456],
    [700, 456],
    [788, 456],
  ] as const
  return (
    <g>
      <rect x="586" y="326" width="372" height="18" fill={WOOD_DARK} strokeWidth="2" />
      <rect x="594" y="342" width="356" height="226" fill={WOOD} strokeWidth="2.4" />
      {cells.map(([x, y], i) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="80" height="88" fill="#3e2a1c" strokeWidth="1.6" />
          {/* Courrier, enveloppes, un petit étui */}
          {i % 3 !== 2 && <rect x={x + 8 + (i % 2) * 10} y={y + 30} width="52" height="58" fill={i === 1 ? '#e8dcbc' : '#f0e8d0'} strokeWidth="1.2" />}
          {i % 3 === 0 && <rect x={x + 14} y={y + 42} width="50" height="46" fill="#dcc89c" strokeWidth="1.2" />}
          {i === 2 && <rect x={x + 18} y={y + 58} width="44" height="30" rx="4" fill="#6a2e26" strokeWidth="1.4" />}
          {i === 5 && <path d={`M${x + 10} ${y + 88} L${x + 22} ${y + 40} L${x + 30} ${y + 40} L${x + 20} ${y + 88} Z`} fill="#3a4a52" strokeWidth="1.2" />}
        </g>
      ))}
      <rect x="878" y="360" width="64" height="184" fill={WOOD_LIGHT} strokeWidth="1.8" />
      <rect x="886" y="368" width="48" height="168" fill="none" stroke={WOOD_DARK} strokeWidth="1.2" />
      <circle cx="888" cy="452" r="3.4" fill="#b49a5c" strokeWidth="1" />
    </g>
  )
}

/** Fenêtre sur le jardin, rideaux de lin, lumière de fin de matinée. */
function FenetreJardin() {
  return (
    <g>
      <rect x="1372" y="170" width="206" height="440" fill="#f2ead6" strokeWidth="2.4" />
      <rect x="1388" y="186" width="174" height="408" fill="#c8dce0" strokeWidth="1.6" />
      {/* Jardin : ciel, haie, pelouse, arbre, clôture */}
      <rect x="1388" y="420" width="174" height="174" fill="#8aa46a" stroke="none" />
      <path d="M1388 420 Q1420 396 1460 410 Q1500 392 1562 412 L1562 430 L1388 430 Z" fill="#5e7a4a" stroke="none" />
      <rect x="1496" y="300" width="12" height="130" fill="#6a5440" stroke="none" />
      <circle cx="1500" cy="290" r="48" fill="#6e8a52" stroke="none" />
      <circle cx="1528" cy="320" r="30" fill="#7a9658" stroke="none" />
      {Array.from({ length: 9 }, (_, i) => 1392 + i * 20).map((x) => (
        <rect key={x} x={x} y="452" width="8" height="40" fill="#e6e2d6" stroke="#8a8a80" strokeWidth="0.8" />
      ))}
      <path d="M1388 466 h174 M1388 484 h174" stroke="#8a8a80" strokeWidth="1.4" />
      {[540, 560, 580].map((y, i) => (
        <circle key={y} cx={1420 + i * 46} cy={y} r="5" fill={i === 1 ? '#d8b04a' : '#c86a5a'} stroke="none" />
      ))}
      {/* Croisillons */}
      <path d="M1475 186 v408 M1388 390 h174" stroke="#f2ead6" strokeWidth="8" />
      <path d="M1475 186 v408 M1388 390 h174" strokeWidth="1" strokeOpacity="0.4" />
      {/* Rebord */}
      <rect x="1360" y="606" width="230" height="14" fill="#efe4c8" strokeWidth="2" />
      {/* Rideaux */}
      <path d="M1352 150 L1398 150 Q1390 380 1404 620 L1350 620 Z" fill="#d8b888" strokeWidth="2" />
      <path d="M1600 150 L1552 150 Q1560 380 1548 620 L1600 620 Z" fill="#d8b888" strokeWidth="2" />
      <path d="M1366 170 Q1362 400 1372 610 M1384 170 Q1380 400 1390 610 M1572 170 Q1576 400 1566 610" fill="none" strokeWidth="1" strokeOpacity="0.3" />
      <rect x="1340" y="142" width="260" height="10" rx="5" fill="#8a6a3a" strokeWidth="1.6" />
    </g>
  )
}

/** Fauteuil club de cuir, sous la fenêtre. */
function Fauteuil() {
  return (
    <g>
      <path d="M1400 660 Q1490 636 1580 660 L1590 760 L1394 760 Z" fill="#6a3a26" strokeWidth="2.4" />
      <path d="M1394 750 L1600 750 L1600 860 L1394 860 Z" fill="#5a3020" strokeWidth="2.4" />
      <path d="M1406 742 Q1490 726 1590 742 L1590 770 L1406 770 Z" fill="#7a4630" strokeWidth="2" />
      <path d="M1376 700 Q1376 680 1400 680 Q1424 680 1424 700 L1424 860 L1376 860 Z" fill="#6a3a26" strokeWidth="2.4" />
      <path d="M1420 680 Q1440 694 1480 690 M1500 690 Q1540 694 1570 680" fill="none" strokeWidth="1" strokeOpacity="0.35" />
      <path d="M1400 860 v18 M1580 860 v18" strokeWidth="6" stroke={WOOD_DARK} />
    </g>
  )
}

/** Baromètre anéroïde au mur, cadran de laiton. */
function Barometre() {
  return (
    <g>
      <rect x="1196" y="196" width="84" height="150" rx="40" fill={WOOD} strokeWidth="2.2" />
      <circle cx="1238" cy="248" r="32" fill="#b49a5c" strokeWidth="1.8" />
      <circle cx="1238" cy="248" r="26" fill="#f0e6cc" strokeWidth="1.2" />
      {Array.from({ length: 9 }, (_, i) => (-120 + i * 30) * (Math.PI / 180)).map((a) => (
        <line key={a} x1={1238 + Math.sin(a) * 22} y1={248 - Math.cos(a) * 22} x2={1238 + Math.sin(a) * 18} y2={248 - Math.cos(a) * 18} strokeWidth="1.2" />
      ))}
      <path d="M1238 248 L1250 236" stroke="#2a2420" strokeWidth="1.8" />
      <circle cx="1238" cy="314" r="14" fill="#f0e6cc" strokeWidth="1.4" />
      <path d="M1238 304 v18" stroke="#8a2e26" strokeWidth="2" />
    </g>
  )
}

/**
 * Bureau de Robert Marchal, dans sa maison (décor inventé, viewBox 1600 × 1000). Seule pièce
 * chaude de l'enquête : papier peint crème à rayures, lambris de chêne, parquet et tapis ; la
 * bibliothèque à gauche, le chiffonnier et sa lampe, le secrétaire de noyer avec son sous-main
 * de cuir où attendent le carnet et le ticket ; au mur, les photographies et un baromètre ; à
 * droite, Julien Marchal devant le mur, la fenêtre sur le jardin et le fauteuil du père.
 * Les zones tactiles de adventure.ts reprennent les coordonnées des objets dessinés ici.
 */
export function BureauScene() {
  const stripes = Array.from({ length: 40 }, (_, i) => i * 40)
  return (
    <g stroke={INK} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="ma-bu-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d8c49a" />
          <stop offset="1" stopColor="#e6d6b0" />
        </linearGradient>
        <linearGradient id="ma-bu-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7a4e30" />
          <stop offset="1" stopColor="#5e3a22" />
        </linearGradient>
        <linearGradient id="ma-bu-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe8a8" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffe8a8" stopOpacity="0.08" />
        </linearGradient>
        <radialGradient id="ma-bu-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffe6a0" stopOpacity="0.45" />
          <stop offset="1" stopColor="#ffe6a0" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ma-bu-vignette" cx="0.5" cy="0.5" r="0.8">
          <stop offset="0.55" stopColor="#2a1a10" stopOpacity="0" />
          <stop offset="1" stopColor="#2a1a10" stopOpacity="0.4" />
        </radialGradient>
      </defs>

      {/* Papier peint crème à rayures, corniche */}
      <rect width="1600" height="1000" fill="url(#ma-bu-wall)" stroke="none" />
      {stripes.map((x) => (
        <rect key={x} x={x} y="40" width="14" height="560" fill="#cdb88c" opacity="0.35" stroke="none" />
      ))}
      <rect width="1600" height="40" fill="#efe4c8" strokeWidth="0" />
      <rect y="34" width="1600" height="10" fill="#d8c8a0" strokeWidth="1.6" />
      {/* Lambris de chêne et cimaise */}
      <rect y="600" width="1600" height="262" fill="#a87c52" strokeWidth="0" />
      <rect y="596" width="1600" height="10" fill={WOOD_LIGHT} strokeWidth="1.8" />
      {Array.from({ length: 9 }, (_, i) => 20 + i * 180).map((x) => (
        <rect key={x} x={x} y="630" width="150" height="200" fill="none" stroke="#7a5234" strokeWidth="1.6" />
      ))}
      {/* Parquet à l'anglaise et plinthe */}
      <path d="M0 860 L1600 860 L1600 1000 L0 1000 Z" fill="url(#ma-bu-floor)" stroke="none" />
      <rect y="850" width="1600" height="14" fill={WOOD_DARK} strokeWidth="1.8" />
      {[890, 926, 966].map((y) => (
        <line key={y} x1="0" y1={y} x2="1600" y2={y} stroke="#4a2c18" strokeWidth="1.2" strokeOpacity="0.5" />
      ))}
      {Array.from({ length: 22 }, (_, i) => i * 80).map((x, i) => (
        <line key={x} x1={x + (i % 2) * 40} y1={i % 3 === 0 ? 864 : i % 3 === 1 ? 890 : 926} x2={x + (i % 2) * 40} y2={i % 3 === 0 ? 890 : i % 3 === 1 ? 926 : 966} stroke="#4a2c18" strokeWidth="1.2" strokeOpacity="0.5" />
      ))}
      {/* Tapis aux tons brique */}
      <path d="M420 880 L1400 880 L1480 1000 L340 1000 Z" fill="#8a3e2e" strokeWidth="2" />
      <path d="M440 890 L1384 890 L1452 990 L368 990 Z" fill="none" stroke="#d8b070" strokeWidth="2" />
      <path d="M470 904 L1360 904 L1416 976 L410 976 Z" fill="none" stroke="#5e2a20" strokeWidth="1.4" />

      {/* Halo chaud de la lampe sur le mur */}
      <ellipse cx="660" cy="520" rx="380" ry="260" fill="url(#ma-bu-glow)" stroke="none" />

      <Bibliotheque />
      <Photos />
      <Barometre />
      <FenetreJardin />
      <Fauteuil />
      <SecretaireHaut />

      {/* Plan de travail du secrétaire : sous-main de cuir, chant, tiroirs, pieds */}
      <g>
        <path d="M580 566 L958 566 L974 700 L566 700 Z" fill={WOOD_LIGHT} strokeWidth="2.4" />
        <path d="M600 578 L940 578 L952 690 L588 690 Z" fill="#6e2e26" strokeWidth="1.6" />
        <path d="M606 584 L934 584 L945 684 L595 684 Z" fill="none" stroke="#c9a85a" strokeWidth="1" />
        <rect x="562" y="700" width="416" height="18" fill={WOOD_DARK} strokeWidth="2" />
        <rect x="570" y="718" width="400" height="66" fill={WOOD} strokeWidth="2" />
        <line x1="770" y1="718" x2="770" y2="784" strokeWidth="1.6" />
        {[670, 870].map((x) => (
          <rect key={x} x={x - 15} y="746" width="30" height="9" rx="3" fill="#b49a5c" strokeWidth="1.2" />
        ))}
        <path d="M580 784 L590 878 L604 878 L600 784 Z M960 784 L950 878 L936 878 L940 784 Z" fill={WOOD_DARK} strokeWidth="2" />
      </g>
      <Chiffonnier />
      <CarnetPere />
      <TicketVerdier />
      <LampeBureau />

      <JulienFigure x={1250} y={900} />

      <rect width="1600" height="1000" fill="url(#ma-bu-vignette)" stroke="none" pointerEvents="none" />
    </g>
  )
}
