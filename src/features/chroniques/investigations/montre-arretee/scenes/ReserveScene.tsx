import { MA_LINE } from './geometry6497'
import { BonSortie, DrawerCabinet, Epave, TiroirsFournitures, TroisRemplacants } from './ReserveDetails'

/**
 * La réserve de pièces de l'atelier Fabre, aujourd'hui (décor original, viewBox 1600 × 1000).
 * Même facture de dessin d'atelier que l'établi : trait anthracite net, aplats froids, lumière
 * LED. Murs couverts de meubles à petits tiroirs étiquetés, comptoir de préparation au centre,
 * bon de sortie accroché au mur. Fiction : la réserve est inventée. Les zones tactiles de
 * adventure.ts reprennent les coordonnées des objets dessinés ici.
 */
export function ReserveScene() {
  return (
    <g stroke={MA_LINE} strokeLinejoin="round" strokeLinecap="round" strokeWidth="2">
      <defs>
        <linearGradient id="ma-re-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e4e8ea" />
          <stop offset="1" stopColor="#cfd5d9" />
        </linearGradient>
        <linearGradient id="ma-re-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#aab2b8" />
          <stop offset="1" stopColor="#8f989f" />
        </linearGradient>
        <linearGradient id="ma-re-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2fbff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#f2fbff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="ma-re-vignette" cx="0.5" cy="0.5" r="0.8">
          <stop offset="0.55" stopColor="#1c2328" stopOpacity="0" />
          <stop offset="1" stopColor="#1c2328" stopOpacity="0.38" />
        </radialGradient>
      </defs>

      {/* Mur, plafond bas, réglettes LED */}
      <rect width="1600" height="750" fill="url(#ma-re-wall)" stroke="none" />
      <rect width="1600" height="40" fill="#eef0f1" strokeWidth="1.6" />
      {[420, 1180].map((x) => (
        <g key={x}>
          <rect x={x - 160} y="40" width="320" height="12" rx="3" fill="#ffffff" strokeWidth="1.4" />
          <path d={`M${x - 150} 52 L${x + 150} 52 L${x + 280} 700 L${x - 280} 700 Z`} fill="url(#ma-re-beam)" stroke="none" pointerEvents="none" />
        </g>
      ))}

      {/* Sol */}
      <rect y="746" width="1600" height="254" fill="url(#ma-re-floor)" stroke="none" />
      {Array.from({ length: 13 }, (_, i) => i * 160 - 160).map((x) => (
        <line key={x} x1={x} y1="746" x2={800 + (x - 800) * 1.5} y2="1000" strokeWidth="1" strokeOpacity="0.2" />
      ))}
      <rect y="740" width="1600" height="10" fill="#7f8991" strokeWidth="1.6" />

      {/* Meubles à tiroirs du mur du fond */}
      <DrawerCabinet x={380} y={130} w={270} h={420} cols={5} rows={12} />
      <DrawerCabinet x={660} y={130} w={270} h={420} cols={5} rows={12} />
      {/* Étagère de boîtes de rangement au-dessus du bon de sortie */}
      <rect x="944" y="120" width="210" height="10" fill="#8f9aa2" strokeWidth="1.8" />
      {[952, 1004, 1056, 1106].map((x, i) => (
        <g key={x}>
          <rect x={x} y={78 + (i % 2) * 6} width="44" height={42 - (i % 2) * 6} rx="2" fill={['#d5dade', '#c45a4a', '#d5dade', '#4a7fb0'][i]} strokeWidth="1.6" />
          <rect x={x + 10} y={92} width="24" height="8" rx="1" fill="#fbfbf9" strokeWidth="0.8" />
        </g>
      ))}
      <BonSortie />
      <DrawerCabinet x={1170} y={130} w={200} h={420} cols={3} rows={12} />
      <DrawerCabinet x={1380} y={130} w={200} h={420} cols={3} rows={12} />

      {/* Grand meuble de droite descendant jusqu'au sol : tiroirs plats à plans */}
      <rect x="1170" y="560" width="410" height="186" fill="#8f9aa2" strokeWidth="2.2" />
      {[572, 616, 660, 704].map((y) => (
        <g key={y}>
          <rect x="1180" y={y} width="390" height="36" rx="2" fill="#cfd5d9" strokeWidth="1.4" />
          <rect x="1350" y={y + 14} width="50" height="8" rx="3" fill="#5b6670" strokeWidth="1" />
          <rect x="1200" y={y + 10} width="60" height="14" rx="1" fill="#fbfbf9" strokeWidth="0.8" />
        </g>
      ))}

      {/* Escabeau replié contre le meuble */}
      <g>
        <path d="M1440 900 L1480 600 M1520 900 L1490 600" stroke="#9aa4ab" strokeWidth="8" />
        {[680, 760, 840].map((y) => (
          <path key={y} d={`M${1450 + (900 - y) * 0.11} ${y} H${1510 - (900 - y) * 0.08}`} stroke="#6c767d" strokeWidth="6" />
        ))}
      </g>

      <TiroirsFournitures />
      <rect x="80" y="690" width="244" height="56" fill="#7c8790" strokeWidth="2" />

      {/* Comptoir de préparation : plateau blanc, caisson à portes */}
      <g>
        <path d="M370 572 L1150 572 L1150 700 L370 700 Z" fill="#f2f3f1" strokeWidth="2.4" />
        <path d="M376 580 L590 580 L596 694 L372 694 Z" fill="#e3e7ea" strokeWidth="1.2" />
        <rect x="364" y="698" width="792" height="20" rx="4" fill="#dfe2e3" strokeWidth="2.4" />
        <rect x="380" y="718" width="760" height="160" fill="#d1d6d9" strokeWidth="2.2" />
        {[380, 570, 760, 950].map((x) => (
          <g key={x}>
            <rect x={x + 8} y="726" width="174" height="144" rx="2" fill="#dde1e3" strokeWidth="1.6" />
            <rect x={x + 160} y="780" width="8" height="40" rx="3" fill="#8a949b" strokeWidth="1.2" />
          </g>
        ))}
        {/* Petit matériel : boîtes à fournitures, étiqueteuse, loupe à main */}
        <rect x="396" y="600" width="70" height="44" rx="4" fill="#e9ecee" strokeWidth="1.8" />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={402 + i * 21} y="606" width="17" height="32" rx="2" fill="#d5dade" strokeWidth="1" />
        ))}
        <rect x="486" y="618" width="80" height="44" rx="8" fill="#3c4248" strokeWidth="1.8" />
        <rect x="496" y="626" width="40" height="14" rx="2" fill="#a8c8a0" strokeWidth="1" />
        <rect x="526" y="660" width="26" height="12" fill="#fbfbf9" strokeWidth="1" />
        <circle cx="1040" cy="640" r="18" fill="#d6e7ee" fillOpacity="0.7" strokeWidth="3" />
        <path d="M1053 653 L1090 680" stroke="#3c4248" strokeWidth="7" />
      </g>

      <TroisRemplacants />
      <Epave />

      <rect width="1600" height="1000" fill="url(#ma-re-vignette)" stroke="none" pointerEvents="none" />
    </g>
  )
}
