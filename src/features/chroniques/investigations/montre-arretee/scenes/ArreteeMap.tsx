/** Encre du plan : graphite froid. */
const INK = '#3a3f44'
const STREET = '#fbfbf9'
const BUILDING = '#d5d9d8'
const GARDEN = '#c6d4b6'
const WATER = '#a9c2cc'
const MONO = "'IBM Plex Mono', ui-monospace, Menlo, monospace"
const SERIF = "'Cormorant Garamond', Georgia, serif"

const mono = { fill: INK, stroke: 'none', fontFamily: MONO } as const

/** Îlots bâtis du voisinage : x, y, largeur, hauteur. */
const BLOCKS: readonly (readonly [number, number, number, number])[] = [
  [0, 186, 76, 110],
  [0, 304, 76, 120],
  [0, 432, 76, 118],
  [330, 610, 140, 90],
  [478, 610, 160, 90],
  [700, 610, 130, 90],
  [838, 610, 162, 90],
  [700, 458, 96, 92],
  [804, 458, 90, 92],
  [902, 458, 98, 92],
  [896, 186, 104, 108],
  [896, 302, 104, 112],
  [0, 40, 120, 104],
  [700, 186, 14, 228],
]

/**
 * Pièces de l'atelier Fabre, en plan : x, y, largeur, hauteur, nom. Les centres tombent sur les
 * épingles du moteur (adventure.ts, `locations[].map`, en % de 1000 × 700) : comptoir (18, 64),
 * établi (18, 38), réserve (36, 64), expertise (36, 38), laboratoire (54, 51).
 */
const ROOMS: readonly (readonly [number, number, number, number, string])[] = [
  [90, 184, 180, 176, 'ÉTABLI'],
  [90, 360, 180, 180, 'COMPTOIR'],
  [270, 184, 180, 176, 'EXPERTISE'],
  [270, 360, 180, 180, 'RÉSERVE'],
  [450, 184, 180, 356, 'LABORATOIRE'],
]

/** Ouvertures de portes : x, y du gond, rayon, angle de départ et sens (arc de battement). */
const DOORS: readonly (readonly [number, number, number, number, number])[] = [
  // Comptoir → établi, comptoir → réserve, réserve → expertise, expertise → établi, labo
  [200, 360, 30, 180, -1],
  [270, 470, 30, 90, 1],
  [400, 360, 30, 180, -1],
  [270, 230, 30, 90, 1],
  [450, 420, 30, 90, 1],
  [450, 260, 30, 90, 1],
]

/** Itinéraire à pied de l'atelier à la maison Marchal. */
const WALK = 'M150 540 L150 590 L670 590 L670 435 L800 435 L800 384'

/**
 * Plan du quartier, aujourd'hui (viewBox 1000 × 700) : plan de ville contemporain au trait net,
 * îlots gris, rues blanches, jardins verts, la rivière en haut à droite. À gauche, l'atelier Fabre
 * en coupe horizontale, ses cinq pièces meublées (vitrine et comptoir, établi, réserve à tiroirs,
 * salle d'expertise, laboratoire) ; à quelques rues sur la droite, la maison Marchal et son jardin,
 * seule note chaude du plan. L'itinéraire à pied relie les deux. Ville, rues et lieux inventés :
 * le plan n'est à aucune échelle.
 */
export function ArreteeMap() {
  return (
    <svg viewBox="0 0 1000 700" className="map__svg" aria-hidden="true">
      <rect width="1000" height="700" fill="#eceeec" />
      {/* Rues */}
      <g fill={STREET} stroke="#b8bebf" strokeWidth="1.4">
        <rect x="-4" y="150" width="1008" height="30" />
        <rect x="-4" y="556" width="1008" height="46" />
        <rect x="648" y="-4" width="44" height="708" />
        <rect x="690" y="420" width="314" height="30" />
      </g>
      {/* La rivière, enjambée par le pont de la rue du Moulin */}
      <path d="M600 0 C630 10 660 14 700 14 C780 22 880 64 1000 92 L1000 0 Z" fill={WATER} stroke="none" />
      <path d="M600 0 C630 10 660 14 700 14 C780 22 880 64 1000 92" fill="none" stroke="#7d9aa6" strokeWidth="1.6" />
      <rect x="642" y="-4" width="56" height="30" fill={STREET} stroke={INK} strokeWidth="1.4" />
      {/* Îlots bâtis */}
      <g fill={BUILDING} stroke="#9aa2a6" strokeWidth="1.2">
        {BLOCKS.map(([x, y, w, h]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} />
        ))}
      </g>
      {/* Place de l'Église : parvis dallé, église en croix latine, tilleuls */}
      <rect x="150" y="20" width="440" height="124" fill="#e4e6e3" stroke="#9aa2a6" strokeWidth="1.2" />
      <path d="M300 60 L470 60 L470 46 L500 46 L500 60 L540 60 L540 104 L500 104 L500 118 L470 118 L470 104 L300 104 Z" fill="#c4c9c9" stroke={INK} strokeWidth="1.6" />
      <path d="M300 82 h240 M485 46 v72" stroke={INK} strokeWidth="0.8" strokeDasharray="3 3" />
      <rect x="276" y="68" width="24" height="28" fill="#b6bcbc" stroke={INK} strokeWidth="1.4" />
      {[180, 214, 248].map((x) => (
        <g key={x}>
          <circle cx={x} cy="44" r="12" fill={GARDEN} stroke="#7d8a70" strokeWidth="1" />
          <circle cx={x} cy="120" r="12" fill={GARDEN} stroke="#7d8a70" strokeWidth="1" />
        </g>
      ))}

      {/* Maison Marchal : jardin arboré derrière, façade sur la rue des Tilleuls */}
      <rect x="722" y="186" width="166" height="228" fill={GARDEN} stroke="#8a9a7a" strokeWidth="1.2" />
      {[[752, 216], [790, 206], [852, 226], [864, 262]].map(([cx, cy]) => (
        <circle key={cx} cx={cx} cy={cy} r="14" fill="#a6bc92" stroke="#6e8060" strokeWidth="1" />
      ))}
      <path d="M800 384 L800 414" stroke="#c2b08a" strokeWidth="6" />
      <rect x="740" y="282" width="120" height="102" fill="#e4d2b0" stroke="#5a4030" strokeWidth="3" />
      <path d="M740 330 h52 v54 M792 330 v-48 M820 330 h40" fill="none" stroke="#5a4030" strokeWidth="1.4" />
      <rect x="786" y="380" width="22" height="6" fill="#fbfbf9" stroke="none" />

      {/* Atelier Fabre, en coupe : sols clairs, murs épais, mobilier au trait fin */}
      <rect x="84" y="178" width="552" height="368" fill="#a4abae" stroke="none" />
      {ROOMS.map(([x, y, w, h]) => (
        <rect key={`${x}-${y}`} x={x + 3} y={y + 3} width={w - 6} height={h - 6} fill="#f6f7f5" stroke="none" />
      ))}
      <rect x="84" y="178" width="552" height="368" fill="none" stroke={INK} strokeWidth="5" />
      {/* Portes intérieures : ouverture et arc de battement */}
      {DOORS.map(([x, y, r, a, s]) => {
        const vertical = a === 90
        return (
          <g key={`${x}-${y}`}>
            <rect x={vertical ? x - 4 : x} y={vertical ? y : y - 4} width={vertical ? 8 : r} height={vertical ? r : 8} fill="#f6f7f5" stroke="none" />
            <path
              d={vertical ? `M${x} ${y} L${x + s * r} ${y} A${r} ${r} 0 0 1 ${x} ${y + r}` : `M${x} ${y} L${x} ${y + s * r} A${r} ${r} 0 0 0 ${x + r} ${y}`}
              fill="none"
              stroke="#8a9296"
              strokeWidth="1"
            />
          </g>
        )
      })}
      {/* Porte d'entrée sur la rue de la Halle, vitrine en façade */}
      <rect x="136" y="540" width="30" height="10" fill="#f6f7f5" stroke="none" />
      <path d="M136 546 L136 518 A28 28 0 0 1 164 546" fill="none" stroke="#8a9296" strokeWidth="1" />
      <path d="M186 543 h70" stroke="#7fa6b4" strokeWidth="4" />
      <g fill="none" stroke="#6e777c" strokeWidth="1.4">
        {/* Comptoir : vitrine au mur, comptoir, bureau latéral */}
        <rect x="96" y="380" width="14" height="80" fill="#dfe8ea" />
        <path d="M150 488 L240 488 L240 410" strokeWidth="6" stroke="#b8bfc2" />
        <rect x="228" y="368" width="34" height="20" />
        {/* Établi : établi en L, tabourets */}
        <path d="M96 196 L262 196 L262 226 L126 226 L126 300 L96 300 Z" fill="#e6eae8" />
        <circle cx="170" cy="244" r="8" />
        <circle cx="146" cy="276" r="8" />
        {/* Expertise : table et binoculaire, armoire des huiles */}
        <rect x="300" y="196" width="120" height="34" fill="#e6eae8" />
        <circle cx="330" cy="213" r="7" />
        <rect x="420" y="300" width="22" height="50" fill="#e6eae8" />
        {/* Réserve : rangées de tiroirs */}
        {[300, 336, 420].map((x) => (
          <rect key={x} x={x} y="388" width="16" height="140" fill="#e6eae8" />
        ))}
        {/* Laboratoire : paillasse, chronocomparateur, étagères */}
        <path d="M600 196 L622 196 L622 528 L600 528 Z" fill="#e6eae8" />
        <rect x="590" y="300" width="22" height="26" fill="#cfd8dc" />
        <rect x="462" y="196" width="100" height="18" fill="#e6eae8" />
        <rect x="462" y="510" width="100" height="18" fill="#e6eae8" />
      </g>
      <g {...mono} fontSize="11" fontWeight="600" letterSpacing="1">
        {ROOMS.map(([x, y, w, , name]) => (
          <text key={name} x={x + w / 2} y={name === 'ÉTABLI' || name === 'EXPERTISE' ? y + 172 - 6 : y + 26} textAnchor="middle">
            {name}
          </text>
        ))}
      </g>

      {/* Itinéraire à pied */}
      <path d={WALK} fill="none" stroke="#4f7b65" strokeWidth="3" strokeDasharray="2 7" />

      {/* Noms de rues et de lieux */}
      <g {...mono} fontSize="12">
        <text x="400" y="576" textAnchor="middle" letterSpacing="2">RUE DE LA HALLE</text>
        <text x="910" y="440" textAnchor="middle" letterSpacing="1.5">rue des Tilleuls</text>
        <text x="300" y="170" textAnchor="middle" letterSpacing="1.5">rue Haute</text>
        <text x="676" y="300" textAnchor="middle" letterSpacing="1.5" transform="rotate(-90 676 300)">rue du Moulin</text>
        <text x="900" y="40" fontStyle="italic" fill="#4e6a76">la rivière</text>
        <text x="370" y="136" textAnchor="middle" fontSize="10.5">place de l’Église</text>
        <text x="800" y="274" textAnchor="middle" fontSize="11" fontWeight="600" letterSpacing="1">MAISON MARCHAL</text>
        <text x="40" y="364" textAnchor="middle" fontSize="12" fontWeight="600" letterSpacing="2" transform="rotate(-90 40 364)">ATELIER FABRE</text>
        <text x="736" y="574" fontSize="10.5" fill="#3f6553">à pied, quelques minutes</text>
      </g>

      {/* Nord */}
      <g transform="translate(950 140)" stroke={INK} fill="none" strokeWidth="1.2">
        <circle r="20" fill="#f6f7f5" />
        <path d="M0 -28 L6 0 L0 28 L-6 0 Z" fill="#8a9296" />
        <text y="-34" textAnchor="middle" fontSize="12" {...mono}>
          N
        </text>
      </g>

      {/* Cartouche */}
      <g stroke={INK} fill="none" strokeWidth="1.4">
        <rect x="20" y="614" width="300" height="70" fill="#f6f7f5" />
        <rect x="26" y="620" width="288" height="58" />
      </g>
      <text x="170" y="644" textAnchor="middle" fontSize="15" textLength="268" lengthAdjust="spacingAndGlyphs" fontStyle="italic" fill={INK} fontFamily={SERIF} fontWeight="600">
        Atelier Fabre et maison Marchal · aujourd’hui
      </text>
      <text x="170" y="666" textAnchor="middle" fontSize="11" {...mono}>
        lieux inventés · plan sans échelle
      </text>
    </svg>
  )
}
