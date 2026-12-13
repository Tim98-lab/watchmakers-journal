/**
 * Objets examinables et foule de la gare d'Amiens pour GareScene (repère 1600 × 1000). Chaque
 * objet est dessiné à l'intérieur de sa zone tactile (adventure.ts). Les dégradés `tr-ga-*`
 * sont définis par GareScene. Reconstitution : la gare est réelle, l'intérieur dessiné ici ne
 * reproduit pas un état documenté ; l'avis d'heure d'été reprend la date officielle (14 juin
 * 1916, 23 h), les horaires du tableau sont illisibles à dessein.
 */

const OUT = '#33302c'
const SKIN = '#d8bea2'
const KHAKI = '#857c58'
const HORIZON = '#7f8e9c'

/** Point du flanc du wagon le plus proche : `x` le long du train, `v` de 0 (toit) à 1 (châssis). */
const VP = { x: 1000, y: 580 }
function side(x: number, v: number): string {
  const t = (x - VP.x) / 590
  const top = VP.y - 380 * t
  const bottom = VP.y + 180 * t
  return `${x} ${top + v * (bottom - top)}`
}

interface SoldierProps {
  x: number
  /** Ligne des pieds. */
  y: number
  /** Échelle : 1 pour une silhouette d'environ 150 unités. */
  s: number
  kind: 'tommy' | 'poilu' | 'civil'
  pack?: boolean
}

/**
 * Silhouette schématique de la foule, de face : soldat britannique en kaki (casque plat),
 * soldat français en bleu horizon (casque à cimier, capote longue), ou civile en noir.
 */
export function Soldier({ x, y, s, kind, pack }: SoldierProps) {
  const coat = kind === 'tommy' ? KHAKI : kind === 'poilu' ? HORIZON : '#2e2c2e'
  const dark = kind === 'tommy' ? '#6c6545' : kind === 'poilu' ? '#66727e' : '#1e1c1e'
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeWidth={1.6 / s}>
      <ellipse cx="0" cy="0" rx="28" ry="5" fill="#1e1b18" opacity="0.25" stroke="none" />
      {kind === 'civil' ? (
        <path d="M-22 -4 L-14 -96 L14 -96 L22 -4 Z" fill={coat} />
      ) : (
        <g>
          <path d="M-14 -4 L-12 -44 L-2 -44 L-3 -4 Z M3 -4 L2 -44 L12 -44 L14 -4 Z" fill={dark} />
          <path d="M-16 -4 h13 v4 h-15 Z M3 -4 h13 l2 4 h-15 Z" fill="#3a2c22" />
        </g>
      )}
      {pack && <rect x="-22" y="-104" width="44" height="40" rx="5" fill={dark} />}
      <path
        d={kind === 'poilu' ? 'M-18 -100 Q0 -106 18 -100 L22 -36 L-22 -36 Z' : kind === 'civil' ? 'M-16 -100 Q0 -106 16 -100 L18 -60 L-18 -60 Z' : 'M-17 -100 Q0 -106 17 -100 L19 -52 L-19 -52 Z'}
        fill={coat}
      />
      {kind === 'tommy' && <path d="M-17 -98 L14 -56" stroke="#5c3a20" strokeWidth={3 / s} />}
      <path d="M-17 -98 Q-24 -74 -20 -54 M17 -98 Q24 -74 20 -54" fill="none" stroke={dark} strokeWidth={6 / s} />
      <rect x="-4" y="-112" width="8" height="10" fill={SKIN} stroke="none" />
      <circle cx="0" cy="-120" r="10" fill={SKIN} />
      {kind === 'tommy' && <path d="M-20 -124 Q0 -144 20 -124 Q0 -120 -20 -124 Z" fill="#6c6545" />}
      {kind === 'poilu' && (
        <g fill="#6f7d8a">
          <path d="M-13 -122 Q0 -140 13 -122 Z" />
          <path d="M-16 -122 Q0 -118 16 -122 L14 -118 Q0 -114 -14 -118 Z" />
          <path d="M0 -136 v-6" stroke="#6f7d8a" strokeWidth={3 / s} />
        </g>
      )}
      {kind === 'civil' && <path d="M-14 -124 Q0 -138 14 -124 Q18 -122 14 -120 L-14 -120 Q-18 -122 -14 -124 Z" fill="#3e3a3c" />}
    </g>
  )
}

/** Avis officiel de l'heure d'été et feuille militaire en anglais (zone 260–460 × 260–520). */
export function Affiche() {
  return (
    <g stroke={OUT}>
      <rect x="270" y="268" width="180" height="166" fill="#e8e2cf" strokeWidth="2" />
      <rect x="278" y="276" width="164" height="150" fill="none" strokeWidth="1" strokeOpacity="0.5" />
      <g fill="#2e2a26" stroke="none" textAnchor="middle" fontFamily="'Cormorant Garamond', Georgia, serif" fontWeight="700">
        <text x="360" y="294" fontSize="10" letterSpacing="1.5">RÉPUBLIQUE FRANÇAISE</text>
        <text x="360" y="334" fontSize="38" letterSpacing="5">AVIS</text>
        <text x="360" y="356" fontSize="15" letterSpacing="1.5">HEURE D’ÉTÉ</text>
      </g>
      {[372, 382, 392, 402, 412].map((y, i) => (
        <line key={y} x1="292" y1={y} x2={i === 4 ? 380 : 428} y2={y} strokeWidth="2" strokeOpacity="0.35" />
      ))}
      {/* Feuille militaire britannique, collée en dessous */}
      <rect x="296" y="442" width="128" height="72" fill="#ddd6bf" strokeWidth="1.8" transform="rotate(1.5 360 478)" />
      <g transform="rotate(1.5 360 478)">
        <text x="360" y="460" fontSize="11" textAnchor="middle" fill="#2e2a26" stroke="none" fontFamily="'Cormorant Garamond', Georgia, serif" fontWeight="700" letterSpacing="1">
          SUMMER TIME
        </text>
        {[472, 481, 490, 499].map((y) => (
          <line key={y} x1="308" y1={y} x2="412" y2={y} strokeWidth="1.6" strokeOpacity="0.35" />
        ))}
      </g>
      {/* Colle et coins décollés */}
      <path d="M450 268 l-14 0 l14 14 Z" fill="#cfc7b0" strokeWidth="1.2" />
    </g>
  )
}

/** Grande horloge du hall, cadran blanc, suspendue à la poutre (zone 700–1000 × 90–330). */
export function HorlogeGare() {
  const cx = 850
  const cy = 216
  return (
    <g stroke={OUT}>
      <path d="M836 84 L836 112 M864 84 L864 112" stroke="#3e4144" strokeWidth="6" />
      <rect x="822" y="108" width="56" height="16" rx="3" fill="#4a4d50" strokeWidth="2" />
      <circle cx={cx} cy={cy} r="104" fill="#45484b" strokeWidth="2.5" />
      <circle cx={cx} cy={cy} r="94" fill="url(#tr-ga-dial)" strokeWidth="2" />
      {Array.from({ length: 60 }, (_, i) => i * 6).map((a) => (
        <line key={a} x1={cx} y1={cy - 88} x2={cx} y2={cy - (a % 30 === 0 ? 72 : 82)} transform={`rotate(${a} ${cx} ${cy})`} strokeWidth={a % 30 === 0 ? 5 : 1.4} />
      ))}
      {[12, 3, 6, 9].map((h) => {
        const a = (h * Math.PI) / 6
        return (
          <text key={h} x={cx + Math.sin(a) * 56} y={cy - Math.cos(a) * 56 + 8} fontSize="22" textAnchor="middle" fill="#2a2826" stroke="none" fontFamily="Georgia, serif" fontWeight="700">
            {h}
          </text>
        )
      })}
      {/* 9 h 47 */}
      <path d={`M${cx} ${cy} L${cx} ${cy - 50}`} transform={`rotate(293.5 ${cx} ${cy})`} stroke="#22201e" strokeWidth="7" />
      <path d={`M${cx} ${cy} L${cx} ${cy - 76}`} transform={`rotate(282 ${cx} ${cy})`} stroke="#22201e" strokeWidth="4.5" />
      <g className="scene-seconds" style={{ transformOrigin: `${cx}px ${cy}px` }}>
        <path d={`M${cx} ${cy + 16} L${cx} ${cy - 82}`} stroke="#7a3a30" strokeWidth="1.8" />
      </g>
      <circle cx={cx} cy={cy} r="5" fill="#22201e" stroke="none" />
      <path d={`M${cx - 70} ${cy - 50} Q${cx - 40} ${cy - 84} ${cx} ${cy - 88}`} fill="none" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="4" />
    </g>
  )
}

/** Tableau de marche des trains militaires, sur sa colonne (zone 1060–1240 × 260–520). */
export function Horaire() {
  const rows = [348, 366, 384, 402, 420, 438, 456, 474, 492]
  return (
    <g stroke={OUT}>
      <rect x="1070" y="268" width="160" height="246" fill="#4a3a2c" strokeWidth="2.5" />
      <rect x="1080" y="278" width="140" height="226" fill="#e4ddc8" strokeWidth="1.6" />
      <g fill="#2e2a26" stroke="none" textAnchor="middle" fontFamily="'Cormorant Garamond', Georgia, serif" fontWeight="700">
        <text x="1150" y="296" fontSize="11">TRAINS MILITAIRES</text>
        <text x="1150" y="312" fontSize="9" letterSpacing="0.5">AMIENS — ALBERT</text>
      </g>
      <line x1="1084" y1="320" x2="1216" y2="320" strokeWidth="1.6" />
      <line x1="1084" y1="338" x2="1216" y2="338" strokeWidth="1" />
      <g fill="#2e2a26" stroke="none" fontFamily="'IBM Plex Mono', 'Courier New', monospace" fontSize="8">
        <text x="1088" y="332">N°</text>
        <text x="1118" y="332">DÉP.</text>
        <text x="1160" y="332">DESTINATION</text>
      </g>
      <path d="M1112 322 V500 M1152 322 V500" strokeWidth="1" />
      {rows.map((y, i) => (
        <g key={y}>
          <line x1="1084" y1={y + 4} x2="1216" y2={y + 4} strokeWidth="0.6" strokeOpacity="0.4" />
          <line x1="1088" y1={y} x2="1106" y2={y} strokeWidth="2" strokeOpacity="0.55" />
          <line x1="1118" y1={y} x2="1144" y2={y} strokeWidth="2" strokeOpacity="0.55" />
          <line x1="1158" y1={y} x2={i % 3 === 1 ? 1196 : 1210} y2={y} strokeWidth="2" strokeOpacity="0.55" />
        </g>
      ))}
      <path d="M1084 420 h132" stroke="#7a3a30" strokeWidth="1.4" strokeOpacity="0.7" />
      <circle cx="1088" cy="284" r="2.5" fill="#6e6a62" strokeWidth="0.8" />
      <circle cx="1212" cy="284" r="2.5" fill="#6e6a62" strokeWidth="0.8" />
    </g>
  )
}

/**
 * Train de troupes (zone 1300–1560 × 200–800) : wagons couverts vus en fuite le long du quai,
 * marqués au pochoir « HOMMES 40 CHEVAUX 8 » et à la craie, porte coulissante ouverte où des
 * soldats attendent, assis sur le plancher.
 */
export function TrainTroupes() {
  const planks = [1330, 1360, 1390, 1500, 1530, 1560]
  return (
    <g stroke={OUT}>
      <defs>
        <clipPath id="tr-ga-door">
          <path d={`M${side(1406, 0.1)} L${side(1488, 0.1)} L${side(1488, 0.96)} L${side(1406, 0.96)} Z`} />
        </clipPath>
      </defs>
      {/* Wagon suivant, plus loin, presque caché par la colonne */}
      <path d={`M${side(1180, 0)} L${side(1298, 0)} L${side(1298, 1)} L${side(1180, 1)} Z`} fill="#6a5644" strokeWidth="2" />
      <path d={`M${side(1180, 0)} L${side(1298, 0)} L${side(1298, -0.05)} L${side(1180, -0.06)} Z`} fill="#55504a" strokeWidth="1.6" />
      {[1210, 1240, 1270].map((x) => (
        <path key={x} d={`M${side(x, 0)} L${side(x, 1)}`} strokeWidth="1" strokeOpacity="0.5" />
      ))}
      {/* Attelage */}
      <path d={`M${side(1298, 0.85)} L${side(1312, 0.85)}`} stroke="#2a2826" strokeWidth="4" />
      {/* Flanc du wagon proche */}
      <path d={`M${side(1310, 0)} L${side(1600, 0)} L${side(1600, 1)} L${side(1310, 1)} Z`} fill="url(#tr-ga-wagon)" strokeWidth="2.5" />
      <path d={`M${side(1310, 0)} L${side(1600, 0)} L${side(1600, -0.06)} L${side(1310, -0.07)} Z`} fill="#55504a" strokeWidth="2" />
      {planks.map((x) => (
        <path key={x} d={`M${side(x, 0)} L${side(x, 1)}`} strokeWidth="1.2" strokeOpacity="0.45" />
      ))}
      {/* Ferrures en croix */}
      <path d={`M${side(1318, 0.05)} L${side(1398, 0.95)} M${side(1398, 0.05)} L${side(1318, 0.95)}`} stroke="#3a322a" strokeWidth="3" strokeOpacity="0.7" />
      <path d={`M${side(1500, 0.05)} L${side(1590, 0.95)} M${side(1590, 0.05)} L${side(1500, 0.95)}`} stroke="#3a322a" strokeWidth="3.5" strokeOpacity="0.7" />
      {/* Porte ouverte : soldats assis dans l'ombre du wagon */}
      <path d={`M${side(1406, 0.1)} L${side(1488, 0.1)} L${side(1488, 0.96)} L${side(1406, 0.96)} Z`} fill="#2a2420" strokeWidth="2" />
      <g clipPath="url(#tr-ga-door)">
        <Soldier x={1470} y={596} s={0.62} kind="tommy" pack />
        <Soldier x={1426} y={588} s={0.55} kind="tommy" />
      </g>
      {/* Deux hommes assis au bord, jambes pendantes */}
      {(
        [
          [1424, 688, 0.78],
          [1462, 700, 0.86],
        ] as const
      ).map(([x, y, s]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`} strokeWidth={1.8 / s}>
          <path d="M-14 0 L-12 38 L-2 38 L-2 0 Z M2 0 L2 38 L12 38 L14 0 Z" fill="#6c6545" />
          <path d="M-14 38 h14 v6 h-16 Z M2 38 h14 l2 6 h-16 Z" fill="#3a2c22" />
          <path d="M-18 4 L-16 -58 Q0 -64 16 -58 L18 4 Z" fill={KHAKI} />
          <path d="M-16 -56 L14 -6" stroke="#5c3a20" strokeWidth={3 / s} />
          <circle cx="0" cy="-74" r="11" fill={SKIN} />
          <path d="M-21 -78 Q0 -98 21 -78 Q0 -74 -21 -78 Z" fill="#6c6545" />
          <path d="M-16 -40 Q-6 -20 8 -22" fill="none" stroke="#6c6545" strokeWidth={6 / s} />
        </g>
      ))}
      {/* Vantail coulissé sur le flanc */}
      <path d={`M${side(1330, 0.08)} L${side(1404, 0.08)} L${side(1404, 0.97)} L${side(1330, 0.97)} Z`} fill="#6e5a46" strokeWidth="2" />
      <path d={`M${side(1330, 0.06)} L${side(1500, 0.06)}`} stroke="#2a2826" strokeWidth="3" />
      {/* Pochoir et craie */}
      <g transform="translate(1510 330) skewY(-24)" fill="#e6e2d6" stroke="none" fontFamily="'IBM Plex Mono', 'Courier New', monospace" fontWeight="700">
        <text x="0" y="0" fontSize="15">HOMMES 40</text>
        <text x="0" y="20" fontSize="15">CHEVAUX 8</text>
      </g>
      <g fill="none" stroke="#ecebe4" strokeOpacity="0.85" strokeWidth="2.4">
        <path d="M1514 420 l0 -26 l-6 6 M1524 392 q10 -6 12 4 q0 8 -12 18 l14 -2" />
        <path d="M1344 470 l40 -14 m-10 -4 l10 4 l-6 8" />
        <path d="M1520 474 l0 -18 M1528 470 l0 -18 M1536 466 l0 -18 M1544 462 l0 -18 M1516 470 l34 -14" />
      </g>
      {/* Châssis et roues */}
      <path d={`M${side(1310, 1)} L${side(1600, 1)} L${side(1600, 1.1)} L${side(1310, 1.07)} Z`} fill="#2e2c2a" strokeWidth="2" />
      {(
        [
          [1362, 712, 14, 26],
          [1542, 776, 22, 38],
        ] as const
      ).map(([x, y, rx, ry]) => (
        <g key={x}>
          <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#3a3836" strokeWidth="2.2" />
          <ellipse cx={x} cy={y} rx={rx * 0.4} ry={ry * 0.4} fill="#55524e" strokeWidth="1.4" />
        </g>
      ))}
    </g>
  )
}
