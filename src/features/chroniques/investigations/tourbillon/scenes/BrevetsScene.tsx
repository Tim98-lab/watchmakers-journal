import { PaperGrain } from '../../../scenes/EngravingDefs'
import { CageDrawing, PARIS_OUT } from './BreguetDetails'
import { CommisFigure } from './TourbillonFigures'

const OUT = PARIS_OUT

/** Les douze mois de l'an républicain, en deux colonnes (automne-hiver, printemps-été). */
const MONTHS = ['Vendémiaire', 'Brumaire', 'Frimaire', 'Nivôse', 'Pluviôse', 'Ventôse', 'Germinal', 'Floréal', 'Prairial', 'Messidor', 'Thermidor', 'Fructidor'] as const

/** Teintes des saisons sur le tableau : automne, hiver, printemps, été. */
const SEASONS = ['#c89a5a', '#8fa6c4', '#8fb08a', '#e0c070'] as const

/** Teintes des cartons verts. */
const GREENS = ['#4f7353', '#5d8060', '#46684a', '#56785a'] as const

/** Registres de l'armoire : largeur, hauteur, teinte. */
const SPINES: readonly (readonly [number, number, string])[] = [
  [22, 96, '#5e4a3a'],
  [26, 102, '#3f4d5e'],
  [20, 90, '#6a5a44'],
  [28, 100, '#4a3e34'],
  [22, 94, '#3f4d5e'],
  [24, 98, '#5e4a3a'],
]

/**
 * Bureau où l'on consulte les dossiers de brevets d'invention, Paris, début juillet 1801
 * (viewBox 1600 × 1000). Reconstitution : l'emplacement d'un tel bureau en 1801 n'est pas
 * établi, la fenêtre ne montre donc que le ciel et des toits anonymes. Plus froid et plus
 * austère que l'atelier : cartons verts, registres, poêle de fonte, tableau des mois de
 * l'an IX. Sur la table, le recueil des lois et le dossier Breguet ouvert, d'où dépasse le
 * dessin aquarellé. Les zones tactiles de adventure.ts reprennent ces coordonnées.
 */
export function BrevetsScene() {
  const flags = Array.from({ length: 17 }, (_, i) => i * 100)
  return (
    <g stroke={OUT} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="brv-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d8dcd4" />
          <stop offset="1" stopColor="#b2bab4" />
        </linearGradient>
        <linearGradient id="brv-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bdb9ae" />
          <stop offset="1" stopColor="#85827a" />
        </linearGradient>
        <linearGradient id="brv-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef2f2" />
          <stop offset="1" stopColor="#cfd8dc" />
        </linearGradient>
        <linearGradient id="brv-oak" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a08664" />
          <stop offset="1" stopColor="#6e5a42" />
        </linearGradient>
        <linearGradient id="brv-baize" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4e6a52" />
          <stop offset="1" stopColor="#3a5240" />
        </linearGradient>
        <linearGradient id="brv-iron" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3a3e46" />
          <stop offset="0.5" stopColor="#6a707a" />
          <stop offset="1" stopColor="#363a42" />
        </linearGradient>
        <linearGradient id="brv-brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#efd896" />
          <stop offset="1" stopColor="#a47b35" />
        </linearGradient>
        <radialGradient id="brv-vignette" cx="0.5" cy="0.5" r="0.76">
          <stop offset="0.5" stopColor="#161c24" stopOpacity="0" />
          <stop offset="1" stopColor="#161c24" stopOpacity="0.58" />
        </radialGradient>
        <filter id="brv-blur" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>

      {/* Mur gris-vert, plinthe, dallage de pierre */}
      <rect width="1600" height="700" fill="url(#brv-wall)" stroke="none" />
      <rect width="1600" height="40" fill="#e2e4dc" strokeWidth="2" />
      <rect y="40" width="1600" height="10" fill="#c8ccc4" strokeWidth="1.6" />
      <rect y="50" width="1600" height="3" fill="url(#brv-brass)" stroke="none" />
      {[200, 470].map((y) => (
        <path key={y} d={`M420 ${y} q40 -5 80 2 M940 ${y + 40} q50 5 90 -3`} fill="none" strokeWidth="1.2" strokeOpacity="0.18" />
      ))}
      <rect y="700" width="1600" height="300" fill="url(#brv-floor)" stroke="none" />
      {flags.map((x) => (
        <line key={x} x1={x} y1="700" x2={800 + (x - 800) * 1.45} y2="1000" strokeWidth="1.6" strokeOpacity="0.35" />
      ))}
      {[742, 800, 872, 960].map((y) => (
        <line key={y} x1="0" y1={y} x2="1600" y2={y} strokeWidth="1.4" strokeOpacity="0.3" />
      ))}
      <rect y="688" width="1600" height="14" fill="#9aa098" strokeWidth="2" />

      {/* Fenêtre haute : ciel et toits anonymes, volets intérieurs */}
      <g>
        <rect x="574" y="96" width="252" height="380" fill="#e2e4dc" strokeWidth="2.5" />
        <rect x="590" y="112" width="220" height="348" fill="url(#brv-sky)" strokeWidth="2" />
        <path d="M610 170 q24 -12 48 0 q18 -8 36 4 q-8 10 -36 6 q-24 4 -48 -10 Z" fill="#ffffff" opacity="0.7" stroke="none" />
        <path d="M590 400 L640 372 L700 372 L720 390 L770 360 L810 384 L810 460 L590 460 Z" fill="#9aa2a6" strokeWidth="1.6" />
        {[628, 744].map((x) => (
          <rect key={x} x={x} y="346" width="10" height="28" fill="#a89888" strokeWidth="1.4" />
        ))}
        <line x1="700" y1="112" x2="700" y2="460" stroke="#e2e4dc" strokeWidth="8" />
        {[200, 290, 380].map((y) => (
          <line key={y} x1="590" y1={y} x2="810" y2={y} stroke="#e2e4dc" strokeWidth="5" />
        ))}
        <rect x="548" y="112" width="40" height="348" fill="#c8ccc4" strokeWidth="2" />
        <rect x="812" y="112" width="40" height="348" fill="#c8ccc4" strokeWidth="2" />
        {[130, 300].map((y) => (
          <g key={y}>
            <rect x="554" y={y} width="28" height="140" fill="none" strokeWidth="1.4" strokeOpacity="0.6" />
            <rect x="818" y={y} width="28" height="140" fill="none" strokeWidth="1.4" strokeOpacity="0.6" />
          </g>
        ))}
        <rect x="566" y="470" width="268" height="16" rx="2" fill="#d2d6ce" strokeWidth="2" />
      </g>

      {/* Casier à dossiers roulés, horloge de bureau */}
      <g>
        <rect x="352" y="250" width="180" height="250" rx="2" fill="url(#brv-oak)" strokeWidth="2.5" />
        {[0, 1, 2, 3].flatMap((r) =>
          [0, 1, 2].map((c) => (
            <g key={`${r}-${c}`}>
              <rect x={362 + c * 56} y={260 + r * 58} width="48" height="50" fill="#4a3c2e" strokeWidth="1.5" />
              {(r + c) % 3 !== 2 && (
                <g>
                  <path d={`M${368 + c * 56} ${300 + r * 58} h36 v8 h-36 Z`} fill="#efe8d4" strokeWidth="1.2" />
                  <path d={`M${370 + c * 56} ${290 + r * 58} h30 v10 h-30 Z`} fill="#e4dcc4" strokeWidth="1.2" />
                  <line x1={386 + c * 56} y1={290 + r * 58} x2={386 + c * 56} y2={308 + r * 58} stroke="#a0402e" strokeWidth="1.6" />
                </g>
              )}
            </g>
          )),
        )}
        <circle cx="442" cy="176" r="46" fill="url(#brv-oak)" strokeWidth="2.5" />
        <circle cx="442" cy="176" r="36" fill="#f6f2e6" strokeWidth="1.8" />
        {Array.from({ length: 12 }, (_, i) => i * 30).map((a) => (
          <line key={a} x1="442" y1="144" x2="442" y2="150" transform={`rotate(${a} 442 176)`} strokeWidth="1.8" />
        ))}
        <path d="M442 176 L442 152 M442 176 L458 182" strokeWidth="2.4" />
        <circle cx="442" cy="176" r="2.6" fill={OUT} />
      </g>

      {/* Rayonnages des cartons verts */}
      <g>
        <ellipse cx="190" cy="804" rx="150" ry="12" fill="#161c24" opacity="0.3" stroke="none" filter="url(#brv-blur)" />
        <rect x="64" y="140" width="252" height="660" rx="2" fill="url(#brv-oak)" strokeWidth="2.5" />
        <rect x="76" y="152" width="228" height="636" fill="#4a3c2e" strokeWidth="2" />
        {[0, 1, 2, 3, 4, 5].map((r) => {
          const y = 152 + r * 106
          return (
            <g key={r}>
              {[0, 1, 2, 3].map((c) => {
                const x = 82 + c * 55
                const fill = GREENS[(r + c) % GREENS.length]
                return (
                  <g key={c}>
                    <rect x={x} y={y + 12} width="50" height="88" rx="2" fill={fill} strokeWidth="1.8" />
                    <rect x={x + 9} y={y + 26} width="32" height="20" fill="#efe9d6" strokeWidth="1" />
                    <path d={`M${x + 13} ${y + 33} h22 M${x + 13} ${y + 39} h16`} strokeWidth="1" strokeOpacity="0.6" />
                    <circle cx={x + 25} cy={y + 80} r="4" fill="none" strokeWidth="1.4" />
                  </g>
                )
              })}
              <rect x="70" y={y + 100} width="240" height="8" fill="#8a7458" strokeWidth="1.6" />
            </g>
          )
        })}
        {/* Le carton de la lettre B, à demi tiré */}
        <rect x="134" y="460" width="54" height="90" rx="2" fill="#5d8060" strokeWidth="2" transform="translate(-4 -4)" />
        <rect x="141" y="472" width="32" height="20" fill="#f6f2e2" strokeWidth="1" />
        <text x="157" y="488" fontSize="16" textAnchor="middle" fill={OUT} stroke="none" fontFamily="'Cormorant Garamond', serif" fontWeight="600">
          B
        </text>
      </g>

      {/* Patère : redingote et chapeau du commis */}
      <g>
        <rect x="880" y="420" width="110" height="10" rx="3" fill="#8a7458" strokeWidth="1.8" />
        <circle cx="900" cy="436" r="4.5" fill="url(#brv-brass)" strokeWidth="1.2" />
        <circle cx="966" cy="436" r="4.5" fill="url(#brv-brass)" strokeWidth="1.2" />
        <path d="M900 440 Q876 456 880 520 L884 600 L926 600 L922 516 Q920 456 900 440 Z" fill="#5e636c" strokeWidth="2.2" />
        <path d="M900 446 L904 596" strokeWidth="1.2" strokeOpacity="0.5" />
        <path d="M940 452 Q966 430 992 452 Q980 444 966 446 Q952 444 940 452 Z" fill="#2e3038" strokeWidth="2" />
        <path d="M936 456 Q966 436 996 456 L990 464 Q966 448 942 464 Z" fill="#3a3c44" strokeWidth="2" />
        <circle cx="966" cy="448" r="4" fill="#b03a2e" strokeWidth="1" />
      </g>

      {/* Registres sur des tablettes, au-dessus de la table */}
      <g>
        {[220, 340].map((y, i) => (
          <g key={y}>
            <rect x="870" y={y} width="170" height="10" rx="2" fill="#8a7458" strokeWidth="1.8" />
            {SPINES.map(([w, h, fill], j) => {
              const x = 878 + SPINES.slice(0, j).reduce((s, [ww]) => s + ww + 2, 0)
              return (
                <g key={j}>
                  <rect x={x} y={y - h + i * 8} width={w} height={h - i * 8} rx="2" fill={fill} strokeWidth="1.5" />
                  <rect x={x + 4} y={y - h + 16 + i * 8} width={w - 8} height="12" fill="#e8e0c8" strokeWidth="0.8" />
                </g>
              )
            })}
          </g>
        ))}
      </g>

      {/* Tableau des mois de l'an IX */}
      <g>
        <rect x="1066" y="176" width="188" height="238" fill="url(#brv-oak)" strokeWidth="2.5" />
        <rect x="1076" y="186" width="168" height="218" fill="#f4efdf" strokeWidth="1.5" />
        <text x="1160" y="210" fontSize="15" textAnchor="middle" fill={OUT} stroke="none" fontFamily="'Cormorant Garamond', serif" fontWeight="700" letterSpacing="1">
          AN IX
        </text>
        <path d="M1090 218 H1230" strokeWidth="1.2" />
        <line x1="1160" y1="224" x2="1160" y2="396" strokeWidth="0.8" strokeOpacity="0.5" />
        {MONTHS.map((m, i) => {
          const col = i < 6 ? 0 : 1
          const row = i % 6
          const x = 1084 + col * 80
          const y = 244 + row * 28
          return (
            <g key={m}>
              <rect x={x} y={y - 10} width="5" height="12" fill={SEASONS[Math.floor(i / 3)]} stroke="none" />
              <text x={x + 9} y={y} fontSize="11.5" fill={OUT} stroke="none" fontFamily="'Cormorant Garamond', serif" fontStyle="italic" fontWeight={m === 'Messidor' || m === 'Nivôse' ? 700 : 500}>
                {m}
              </text>
            </g>
          )
        })}
        <circle cx="1072" cy="182" r="3.5" fill="url(#brv-brass)" strokeWidth="1" />
        <circle cx="1248" cy="182" r="3.5" fill="url(#brv-brass)" strokeWidth="1" />
      </g>

      {/* Poêle de fonte et son tuyau */}
      <g>
        <ellipse cx="1330" cy="900" rx="70" ry="10" fill="#161c24" opacity="0.35" stroke="none" filter="url(#brv-blur)" />
        <rect x="1318" y="50" width="22" height="560" fill="url(#brv-iron)" strokeWidth="2" />
        <rect x="1314" y="300" width="30" height="10" fill="#4a4e56" strokeWidth="1.6" />
        <path d="M1290 610 h80 l8 40 v200 l-8 30 h-80 l-8 -30 v-200 Z" fill="url(#brv-iron)" strokeWidth="2.5" />
        <rect x="1306" y="700" width="48" height="40" rx="4" fill="#2a2d34" strokeWidth="2" />
        <circle cx="1330" cy="720" r="4" fill="url(#brv-brass)" strokeWidth="1" />
        <path d="M1282 660 h96 M1282 800 h96" strokeWidth="2" />
        <path d="M1290 880 l-6 20 M1370 880 l6 20" strokeWidth="5" />
      </g>

      {/* Armoire aux registres */}
      <g>
        <ellipse cx="1500" cy="902" rx="100" ry="11" fill="#161c24" opacity="0.35" stroke="none" filter="url(#brv-blur)" />
        <path d="M1400 130 h196 v24 h-196 Z" fill="#8a7458" strokeWidth="2.2" />
        <rect x="1408" y="154" width="180" height="742" fill="url(#brv-oak)" strokeWidth="2.5" />
        {[0, 1, 2, 3].map((r) => (
          <g key={r}>
            <rect x="1420" y={170 + r * 120} width="156" height="104" fill="#4a3c2e" strokeWidth="1.8" />
            {SPINES.map(([w, h, fill], j) => {
              const x = 1424 + SPINES.slice(0, j).reduce((s, [ww]) => s + ww + 1, 0)
              return <rect key={j} x={x} y={274 + r * 120 - h + (j % 2) * 4} width={w} height={h - (j % 2) * 4} rx="2" fill={fill} strokeWidth="1.4" />
            })}
          </g>
        ))}
        <rect x="1420" y="660" width="156" height="226" fill="#7a6448" strokeWidth="2" />
        <rect x="1432" y="672" width="64" height="202" fill="none" strokeWidth="1.5" strokeOpacity="0.6" />
        <rect x="1500" y="672" width="64" height="202" fill="none" strokeWidth="1.5" strokeOpacity="0.6" />
        <circle cx="1498" cy="770" r="4" fill="url(#brv-brass)" strokeWidth="1" />
      </g>

      {/* Chaise du commis, derrière la table */}
      <g>
        <path d="M610 552 L612 650 M690 552 L688 650" stroke="#6e5a42" strokeWidth="7" />
        <path d="M606 552 Q650 540 694 552 L694 566 Q650 556 606 566 Z" fill="#8a7458" strokeWidth="2" />
        {[630, 650, 670].map((x) => (
          <line key={x} x1={x} y1="566" x2={x} y2="640" stroke="#6e5a42" strokeWidth="4" />
        ))}
      </g>

      {/* La table de consultation, tapis vert */}
      <g>
        <ellipse cx="665" cy="902" rx="340" ry="16" fill="#161c24" opacity="0.38" stroke="none" filter="url(#brv-blur)" />
        <path d="M356 724 L362 896 M976 724 L970 896" stroke="#5e4a36" strokeWidth="14" />
        <path d="M350 650 L982 650 L988 668 L344 668 Z" fill="url(#brv-baize)" strokeWidth="2.4" />
        <rect x="346" y="668" width="640" height="56" fill="url(#brv-oak)" strokeWidth="2.4" />
        {[360, 676].map((x) => (
          <g key={x}>
            <rect x={x} y="676" width="296" height="40" rx="2" fill="none" strokeWidth="1.6" strokeOpacity="0.6" />
            <circle cx={x + 148} cy="696" r="4" fill="url(#brv-brass)" strokeWidth="1" />
          </g>
        ))}
        <path d="M352 868 H980" stroke="#5e4a36" strokeWidth="7" />
      </g>

      {/* Recueil des lois : un fort volume ouvert sur un autre */}
      <g>
        <path d="M368 660 L552 660 L548 644 L372 644 Z" fill="#5e4a3a" strokeWidth="2" />
        <path d="M376 644 L548 644 L546 636 L378 636 Z" fill="#efe8d4" strokeWidth="1.2" />
        <path d="M384 636 L460 640 L456 590 L392 580 Z" fill="#f6f1e2" strokeWidth="2" />
        <path d="M460 640 L538 634 L530 580 L464 590 Z" fill="#f6f1e2" strokeWidth="2" />
        <path d="M460 640 L462 590" strokeWidth="1.4" />
        {[596, 604, 612, 620, 628].map((y) => (
          <g key={y} strokeOpacity="0.45" strokeWidth="1">
            <line x1="398" y1={y - 6} x2="424" y2={y - 4} />
            <line x1="428" y1={y - 4} x2="452" y2={y - 2} />
            <line x1="470" y1={y - 2} x2="496" y2={y - 4} />
            <line x1="500" y1={y - 4} x2="526" y2={y - 6} />
          </g>
        ))}
        <path d="M498 588 L502 652 L506 646 L510 654 L508 588" fill="#a0402e" strokeWidth="1" />
        <path d="M400 586 q10 -4 18 0" fill="none" strokeWidth="1.8" />
      </g>

      {/* Encrier, plumes, poudrier et cachet */}
      <g>
        <rect x="586" y="630" width="96" height="20" rx="3" fill="#7a6448" strokeWidth="1.8" />
        <rect x="598" y="612" width="22" height="20" rx="3" fill="#2a2d34" strokeWidth="1.6" />
        <rect x="646" y="610" width="22" height="22" rx="4" fill="url(#brv-brass)" strokeWidth="1.6" />
        <path d="M652 610 h10 M652 616 h10" strokeWidth="1" strokeOpacity="0.6" />
        <path d="M608 614 Q618 584 632 560 Q626 590 612 616 Z" fill="#f4efe2" strokeWidth="1.2" />
        <path d="M614 614 Q600 588 590 566 Q604 586 618 614 Z" fill="#e6e2d6" strokeWidth="1.2" />
      </g>

      {/* Le dossier Breguet : chemise ouverte, pièces, dessin aquarellé */}
      <g>
        {/* Ruban de la liasse et étiquette */}
        <path d="M934 640 q-8 12 -24 16 M934 640 q4 12 -2 22" fill="none" stroke="#a0402e" strokeWidth="2" />
        <rect x="726" y="580" width="78" height="22" fill="#f4efdf" strokeWidth="1.4" />
        <text x="765" y="596" fontSize="13" textAnchor="middle" fill={OUT} stroke="none" fontFamily="'Cormorant Garamond', serif" fontStyle="italic" fontWeight="700">
          Breguet
        </text>
        <path d="M706 658 L818 662 L812 604 L716 596 Z" fill="#b7c2c4" strokeWidth="2" />
        <path d="M818 662 L934 656 L926 594 L822 604 Z" fill="#b7c2c4" strokeWidth="2" />
        <path d="M818 662 L822 604" strokeWidth="1.4" />
        {/* Pièces de la demande, sur la page de gauche */}
        <path d="M722 650 L810 654 L806 610 L730 604 Z" fill="#f6f1e2" strokeWidth="1.6" />
        <path d="M728 646 L804 650 L800 616 L734 610 Z" fill="#efe8d4" strokeWidth="1.2" transform="rotate(-4 766 630)" />
        {[620, 628, 636].map((y) => (
          <line key={y} x1="740" y1={y} x2="796" y2={y + 2} strokeWidth="1" strokeOpacity="0.5" />
        ))}
        {/* Cachet de cire rompu */}
        <circle cx="790" cy="642" r="6" fill="#a0402e" strokeWidth="1.2" />
        <path d="M786 638 l8 8" stroke="#f0b8a0" strokeWidth="1" />
        {/* Le dessin aquarellé, qui dépasse de la page de droite */}
        <g transform="rotate(-8 880 616)">
          <rect x="836" y="574" width="90" height="70" fill="#f6f1e2" strokeWidth="1.6" />
          <CageDrawing cx={876} cy={612} scale={0.36} />
        </g>
        <path d="M828 650 L920 646 L916 626 L830 630 Z" fill="#f6f1e2" strokeWidth="1.4" />
        <path d="M838 640 h60" strokeWidth="1" strokeOpacity="0.5" />

      </g>

      <CommisFigure x={1090} y={900} />

      <rect width="1600" height="1000" fill="url(#brv-vignette)" stroke="none" pointerEvents="none" />
      <PaperGrain width={1600} height={1000} />
    </g>
  )
}
