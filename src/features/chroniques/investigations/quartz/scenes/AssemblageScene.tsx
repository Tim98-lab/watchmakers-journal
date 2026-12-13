import { PaperGrain } from '../../../scenes/EngravingDefs'
import { AssemblyStations, HalftonePattern, HalftoneVeil, MovementTray, NonMagneticTweezers, SteppingMotorDome } from './AssemblageDetails'
import { QZ } from './QuartzStyle2'
import { MoriFigure } from './QuartzFigures2'

/** Piliers de béton entre les baies vitrées : x du bord gauche. */
const PILLARS = [360, 740, 1120, 1500] as const

/** Tubes fluorescents du plafond : x du centre, largeur. */
const TUBES: readonly (readonly [number, number])[] = [
  [220, 200],
  [620, 220],
  [1000, 220],
  [1400, 200],
]

/**
 * Atelier d'assemblage de Suwa, fin décembre 1969 (viewBox 1600 × 1000). Grande salle claire
 * d'usine : baies vitrées sur le lac et les montagnes enneigées, soubassement vert d'eau,
 * tubes fluorescents, casiers à pièces. À gauche, la rangée de postes de montage ; au premier
 * plan, l'établi de Keiko Mori avec ses brucelles, le plateau de mouvements et le moteur pas à
 * pas sous globe. Reconstitution ; les zones tactiles de adventure.ts reprennent ces
 * coordonnées.
 */
export function AssemblageScene() {
  return (
    <g stroke={QZ.line} strokeLinejoin="round" strokeLinecap="round" strokeWidth="2">
      <defs>
        <HalftonePattern id="qz-as-dots" />
        <HalftonePattern id="qz-as-dots-fine" step={5} r={1} />
      </defs>

      {/* Mur du fond : partie haute crème, soubassement vert d'eau */}
      <rect width="1600" height="440" fill="#e4dfcf" stroke="none" />
      <rect y="300" width="1600" height="140" fill="#a7bdb1" stroke="none" />
      <path d="M0 300 H1600" strokeWidth="2" />
      <path d="M0 306 H1600" stroke="#7f978a" strokeWidth="3" />

      {/* Baie vitrée : ciel d'hiver, montagnes enneigées de Nagano, lac Suwa */}
      <g>
        <rect x="0" y="92" width="1600" height="196" fill="#dfe5e2" stroke="none" />
        <path
          d="M0 230 L90 170 L160 200 L260 132 L360 196 L470 150 L560 186 L680 120 L800 190 L900 156 L1010 200 L1120 140 L1240 182 L1340 128 L1460 190 L1600 150 V288 H0 Z"
          fill="#9aa9ac"
          strokeWidth="1.6"
        />
        <path
          d="M224 156 L260 132 L298 154 L280 150 L262 160 L244 152 Z M642 142 L680 120 L716 140 L698 138 L682 148 L664 140 Z M1092 158 L1120 140 L1150 158 L1132 154 L1118 162 L1104 154 Z M1306 148 L1340 128 L1378 150 L1358 146 L1342 156 L1324 148 Z"
          fill="#f6f6f0"
          strokeWidth="1.2"
        />
        <path d="M0 246 Q200 230 400 244 Q640 230 860 246 Q1100 232 1320 246 Q1480 238 1600 244 V288 H0 Z" fill="#7d8f8c" stroke="none" />
        <rect x="0" y="258" width="1600" height="30" fill="#b3c4c3" stroke="none" />
        <path d="M0 258 H1600" strokeWidth="1.2" strokeOpacity="0.6" />
        <path d="M80 272 h90 M420 268 h140 M900 274 h120 M1260 268 h90" stroke="#e8eeee" strokeWidth="2" />
        {/* Châssis métalliques des baies */}
        <path d="M0 92 H1600 M0 288 H1600" stroke={QZ.tealDark} strokeWidth="8" />
        {Array.from({ length: 14 }, (_, i) => 60 + i * 120).map((x) => (
          <path key={x} d={`M${x} 92 V288`} stroke={QZ.teal} strokeWidth="5" />
        ))}
        <path d="M0 176 H1600" stroke={QZ.teal} strokeWidth="4" />
        <path d="M0 92 H1600 M0 288 H1600 M0 176 H1600" strokeWidth="1" strokeOpacity="0.5" />
      </g>

      {/* Piliers de béton */}
      {PILLARS.map((x) => (
        <g key={x}>
          <rect x={x} y="60" width="44" height="380" fill={QZ.concreteLight} strokeWidth="2" />
          <rect x={x + 30} y="60" width="14" height="380" fill="url(#qz-as-dots)" opacity="0.35" stroke="none" />
          <path d={`M${x} 300 h44`} strokeWidth="1.4" />
        </g>
      ))}

      {/* Horloge d'atelier sur un pilier */}
      <g>
        <circle cx="1142" cy="210" r="34" fill="#f4f1e6" strokeWidth="3" />
        <circle cx="1142" cy="210" r="28" fill="none" strokeWidth="1" strokeOpacity="0.5" />
        {Array.from({ length: 12 }, (_, i) => i * 30).map((a) => (
          <line key={a} x1="1142" y1="184" x2="1142" y2="190" transform={`rotate(${a} 1142 210)`} strokeWidth="2" />
        ))}
        <path d="M1142 210 L1158 204 M1142 210 L1136 186" strokeWidth="3" />
        <path d="M1142 210 L1142 230" stroke={QZ.orange} strokeWidth="1.4" />
      </g>

      {/* Plafond et tubes fluorescents */}
      <rect width="1600" height="62" fill="#c9c6bb" stroke="none" />
      <path d="M0 62 H1600" strokeWidth="2" />
      {TUBES.map(([cx, w]) => (
        <g key={cx}>
          <path d={`M${cx - w / 2 + 20} 0 v26 M${cx + w / 2 - 20} 0 v26`} strokeWidth="1.4" />
          <rect x={cx - w / 2} y="26" width={w} height="14" rx="3" fill="#8f9594" strokeWidth="1.8" />
          <rect x={cx - w / 2 + 6} y="40" width={w - 12} height="7" rx="3" fill="#fbfbf2" strokeWidth="1.4" />
        </g>
      ))}

      {/* Casiers à pièces le long du mur */}
      <g>
        {[420, 560, 820, 960].map((x) => (
          <g key={x}>
            <rect x={x} y="334" width="130" height="106" fill="#7d9289" strokeWidth="2" />
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2].map((c) => (
                <g key={`${r}-${c}`}>
                  <rect x={x + 6 + c * 41} y={338 + r * 25} width="37" height="21" fill="#90a59c" strokeWidth="1.2" />
                  <path d={`M${x + 18 + c * 41} ${350 + r * 25} h13`} stroke="#e4dfcf" strokeWidth="3" />
                </g>
              )),
            )}
          </g>
        ))}
        {/* Fiches de contrôle punaisées au-dessus des casiers */}
        <rect x="604" y="314" width="30" height="16" fill={QZ.paper} strokeWidth="1.2" />
        <rect x="874" y="312" width="26" height="18" fill="#f2e4b8" strokeWidth="1.2" />
      </g>

      {/* Sol de linoléum : dallage en perspective */}
      <rect y="440" width="1600" height="560" fill="#8c9b93" stroke="none" />
      <path d="M0 440 H1600" strokeWidth="2.4" />
      {Array.from({ length: 17 }, (_, i) => i * 100).map((x) => (
        <path key={x} d={`M${x} 440 L${800 + (x - 800) * 3.95} 1000`} strokeWidth="1" strokeOpacity="0.3" />
      ))}
      {[462, 492, 532, 588, 664, 770, 920].map((y) => (
        <path key={y} d={`M0 ${y} H1600`} strokeWidth="1" strokeOpacity="0.3" />
      ))}

      <AssemblyStations />

      {/* Chariot à plateaux, au fond */}
      <g>
        <path d="M1000 470 v80 M1090 470 v80" stroke="#6f7573" strokeWidth="5" />
        {[470, 498, 526].map((y) => (
          <rect key={y} x="992" y={y} width="106" height="8" fill={QZ.teal} strokeWidth="1.6" />
        ))}
        <circle cx="1002" cy="556" r="6" fill="#3a3c3e" />
        <circle cx="1088" cy="556" r="6" fill="#3a3c3e" />
      </g>

      {/* Établi de la monteuse, au premier plan */}
      <g>
        <ellipse cx="740" cy="900" rx="400" ry="20" fill="#1e2020" opacity="0.22" stroke="none" />
        {/* Pieds tubulaires, caisson à tiroirs */}
        <path d="M372 724 V900 M1100 724 V900 M372 860 H700" stroke="#6f7573" strokeWidth="10" />
        <path d="M372 724 V900 M1100 724 V900" strokeWidth="1.4" />
        <rect x="930" y="724" width="160" height="170" fill="#7d9289" strokeWidth="2.2" />
        {[760, 816, 862].map((y) => (
          <g key={y}>
            <path d={`M930 ${y - 4} H1090`} strokeWidth="1.6" />
            <path d={`M990 ${y + 14} h40`} stroke="#d6d9d6" strokeWidth="4" />
          </g>
        ))}
        {/* Plateau stratifié et chant de teck */}
        <path d="M374 610 L1096 610 L1120 700 L350 700 Z" fill="#c3cfc5" strokeWidth="2.4" />
        <path d="M374 610 L1096 610 L1100 626 L370 626 Z" fill="url(#qz-as-dots-fine)" opacity="0.25" stroke="none" />
        <path d="M350 700 H1120 V724 H350 Z" fill={QZ.teak} strokeWidth="2.4" />
        <path d="M350 708 H1120" stroke="#b88a5a" strokeWidth="1.6" />
        {/* Réglette de bord : gaine du fil de la lampe */}
        <path d="M790 612 Q800 590 820 600" fill="none" stroke="#3a3c3e" strokeWidth="2" />
      </g>

      {/* Tabouret à assise orange */}
      <g>
        <path d="M612 800 L596 900 M668 800 L684 900 M604 852 H676" stroke="#8f9594" strokeWidth="6" />
        <ellipse cx="640" cy="796" rx="54" ry="13" fill={QZ.orange} strokeWidth="2.2" />
        <path d="M592 792 Q640 782 688 792" fill="none" stroke="#e08a52" strokeWidth="3" />
      </g>

      <NonMagneticTweezers />
      <MovementTray />
      <SteppingMotorDome />

      {/* Lampe articulée de l'établi : socle entre plateau et moteur, réflecteur sur le plateau */}
      <g>
        <path d="M640 520 L702 548 L752 684 L568 684 Z" fill="#fff6d0" opacity="0.2" stroke="none" />
        <ellipse cx="782" cy="616" rx="18" ry="5" fill={QZ.ochre} strokeWidth="1.8" />
        <path d="M782 614 L800 486 L690 504" fill="none" stroke={QZ.ochre} strokeWidth="7" />
        <path d="M782 614 L800 486 L690 504" fill="none" strokeWidth="1.2" />
        <circle cx="800" cy="486" r="6" fill="#8a6a2a" strokeWidth="1.6" />
        <path d="M676 488 L716 512 L702 548 L640 520 Z" fill={QZ.ochre} strokeWidth="2.2" />
        <path d="M640 520 L702 548" stroke="#fbf4d8" strokeWidth="6" />
        <path d="M690 500 L704 494" stroke="#fbf4d8" strokeWidth="2" strokeOpacity="0.6" />
      </g>

      {/* Fiche de montage et crayon, au bout de l'établi */}
      <g>
        <path d="M968 640 L1040 636 L1050 676 L974 682 Z" fill={QZ.paper} strokeWidth="1.6" />
        {[650, 659, 668].map((y) => (
          <path key={y} d={`M${980 + (y - 650) * 0.1} ${y} L${1036} ${y - 3}`} strokeWidth="1" strokeOpacity="0.5" />
        ))}
        <path d="M1000 690 L1056 668" stroke={QZ.ochre} strokeWidth="4" />
      </g>

      <MoriFigure x={1250} y={900} />

      <HalftoneVeil id="qz-as-dots" />
      <PaperGrain width={1600} height={1000} />
    </g>
  )
}
