import { OdileFigure } from './ArreteeFigures2'
import { MA_LINE } from './geometry6497'
import { LoupeRoueCouronne, MouvementSupport, NoteTravail, PorteTournevis, PosteAtelier } from './EtabliDetails'

/** Outils accrochés au panneau perforé : x, y du crochet, type. */
const TOOLS: readonly (readonly [number, number, 'brucelles' | 'pince' | 'chasse' | 'souffle' | 'huileur'])[] = [
  [650, 270, 'brucelles'],
  [678, 270, 'brucelles'],
  [706, 270, 'brucelles'],
  [748, 270, 'pince'],
  [800, 270, 'souffle'],
  [860, 270, 'chasse'],
  [900, 270, 'chasse'],
  [948, 270, 'huileur'],
  [976, 270, 'huileur'],
  [1028, 270, 'pince'],
]

/**
 * L'établi de l'atelier Fabre, aujourd'hui (décor original, viewBox 1600 × 1000). Facture de
 * dessin d'atelier contemporain : trait anthracite net, aplats froids (gris clair, blanc
 * d'établi, tapis vert, acier), lumière LED. Établi haut à tapis vert, panneau d'outils,
 * rampe LED ; à droite, une machine de nettoyage sur sa desserte. Fiction : l'atelier et
 * Odile Fabre sont inventés. Les zones tactiles de adventure.ts reprennent ces coordonnées.
 */
export function EtabliScene() {
  return (
    <g stroke={MA_LINE} strokeLinejoin="round" strokeLinecap="round" strokeWidth="2">
      <defs>
        <linearGradient id="ma-et-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e9ecee" />
          <stop offset="1" stopColor="#d5dade" />
        </linearGradient>
        <linearGradient id="ma-et-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b3bbc0" />
          <stop offset="1" stopColor="#9aa3a9" />
        </linearGradient>
        <linearGradient id="ma-et-mat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4f8270" />
          <stop offset="1" stopColor="#3f6f5e" />
        </linearGradient>
        <linearGradient id="ma-et-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2fbff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#f2fbff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="ma-et-vignette" cx="0.5" cy="0.5" r="0.8">
          <stop offset="0.6" stopColor="#1c2328" stopOpacity="0" />
          <stop offset="1" stopColor="#1c2328" stopOpacity="0.3" />
        </radialGradient>
      </defs>

      {/* Mur gris clair, plafond et rampe LED */}
      <rect width="1600" height="750" fill="url(#ma-et-wall)" stroke="none" />
      <rect width="1600" height="46" fill="#f3f5f6" strokeWidth="1.6" />
      {[300, 700, 1100, 1500].map((x) => (
        <rect key={x} x={x - 90} y="14" width="180" height="18" rx="3" fill="#ffffff" strokeWidth="1.4" />
      ))}
      {/* Prise et goulotte électrique le long du mur */}
      <rect y="520" width="1600" height="16" fill="#e8ebed" strokeWidth="1.4" />
      {[560, 1150].map((x) => (
        <rect key={x} x={x} y="514" width="30" height="28" rx="3" fill="#f4f5f6" strokeWidth="1.4" />
      ))}

      {/* Sol en dalles de vinyle */}
      <rect y="746" width="1600" height="254" fill="url(#ma-et-floor)" stroke="none" />
      {Array.from({ length: 13 }, (_, i) => i * 160 - 160).map((x) => (
        <line key={x} x1={x} y1="746" x2={800 + (x - 800) * 1.5} y2="1000" strokeWidth="1" strokeOpacity="0.2" />
      ))}
      {[800, 880, 970].map((y) => (
        <line key={y} x1="0" y1={y} x2="1600" y2={y} strokeWidth="1" strokeOpacity="0.15" />
      ))}
      <rect y="740" width="1600" height="10" fill="#8b959c" strokeWidth="1.6" />

      {/* Panneau perforé d'outils, au-dessus de l'établi */}
      <g>
        <rect x="600" y="230" width="480" height="236" rx="4" fill="#cfd5d9" strokeWidth="2" />
        <g fill="#aab3ba" stroke="none">
          {Array.from({ length: 11 }, (_, r) =>
            Array.from({ length: 23 }, (_, c) => <circle key={`${r}-${c}`} cx={614 + c * 20.5} cy={244 + r * 20.8} r="2" />),
          )}
        </g>
        {TOOLS.map(([x, y, kind]) => (
          <g key={x} strokeWidth="1.6">
            <path d={`M${x} ${y - 10} v8`} stroke="#6c767d" strokeWidth="2.4" />
            {kind === 'brucelles' && <path d={`M${x - 4} ${y} L${x - 1} ${y + 110} L${x + 1} ${y + 110} L${x + 4} ${y} Z`} fill="#c3cacf" />}
            {kind === 'pince' && (
              <g>
                <path d={`M${x - 10} ${y} q-2 50 8 64 L${x - 1} ${y + 96} M${x + 10} ${y} q2 50 -8 64 L${x + 1} ${y + 96}`} fill="none" stroke="#c45a4a" strokeWidth="5" />
                <circle cx={x} cy={y + 66} r="3" fill="#c3cacf" />
              </g>
            )}
            {kind === 'souffle' && (
              <g>
                <ellipse cx={x} cy={y + 34} rx="20" ry="28" fill="#3c4248" />
                <path d={`M${x} ${y + 62} L${x} ${y + 110}`} stroke="#3c4248" strokeWidth="5" />
              </g>
            )}
            {kind === 'chasse' && (
              <g>
                <rect x={x - 5} y={y} width="10" height="70" rx="2" fill="#8a6bb0" />
                <path d={`M${x} ${y + 70} v30`} stroke="#9aa4ab" strokeWidth="2.4" />
              </g>
            )}
            {kind === 'huileur' && (
              <g>
                <rect x={x - 4} y={y} width="8" height="64" rx="3" fill={x === 948 ? '#e0a94a' : '#4a7fb0'} />
                <path d={`M${x} ${y + 64} v26`} stroke="#9aa4ab" strokeWidth="1.4" />
              </g>
            )}
          </g>
        ))}
      </g>

      {/* Lampe d'établi LED à bras articulé, au-dessus du mouvement */}
      <g>
        <rect x="1062" y="572" width="44" height="12" rx="3" fill="#8a949b" strokeWidth="1.8" />
        <path d="M1084 572 L1112 420 L880 384" fill="none" stroke="#e9ecee" strokeWidth="9" />
        <path d="M1084 572 L1112 420 L880 384" fill="none" strokeWidth="1.6" strokeOpacity="0.6" />
        <circle cx="1112" cy="420" r="8" fill="#c3cacf" strokeWidth="1.8" />
        <path d="M760 392 L900 376 L904 392 L764 410 Z" fill="#e9ecee" strokeWidth="2" />
        <path d="M770 404 L898 388" stroke="#ffffff" strokeWidth="4" />
        <path d="M766 410 L902 392 L1010 690 L600 690 Z" fill="url(#ma-et-beam)" stroke="none" pointerEvents="none" />
      </g>

      <NoteTravail />

      {/* L'établi haut : plateau blanc, rebord, tapis vert, caisson à tiroirs */}
      <g>
        <path d="M40 560 L1130 560 L1130 702 L40 702 Z" fill="#f2f3f1" strokeWidth="2.4" />
        <path d="M40 560 L1130 560" strokeWidth="2.6" />
        <path d="M370 574 L1110 574 L1116 696 L364 696 Z" fill="url(#ma-et-mat)" strokeWidth="1.8" />
        <path d="M370 574 L1110 574" stroke="#6a9c8a" strokeWidth="1.4" />
        {/* Rebord avant arrondi de l'établi */}
        <rect x="34" y="700" width="1102" height="22" rx="4" fill="#dfe2e3" strokeWidth="2.4" />
        {/* Caisson de tiroirs à gauche, piètement à droite */}
        <rect x="60" y="722" width="300" height="164" fill="#d1d6d9" strokeWidth="2.2" />
        {[722, 776, 830].map((y) => (
          <g key={y}>
            <rect x="72" y={y + 8} width="276" height="44" rx="2" fill="#dde1e3" strokeWidth="1.6" />
            <rect x="186" y={y + 24} width="48" height="8" rx="3" fill="#8a949b" strokeWidth="1.2" />
          </g>
        ))}
        <rect x="1092" y="722" width="30" height="164" fill="#b7bfc5" strokeWidth="2" />
        <rect x="360" y="842" width="732" height="14" fill="#a8b0b6" strokeWidth="1.6" />
        {/* Petit matériel posé : boîtes à pièces, soufflette */}
        <rect x="1000" y="604" width="60" height="38" rx="4" fill="#e9ecee" strokeWidth="1.6" />
        <rect x="1006" y="610" width="22" height="26" rx="2" fill="#d5dade" strokeWidth="1" />
        <rect x="1032" y="610" width="22" height="26" rx="2" fill="#d5dade" strokeWidth="1" />
        <circle cx="1017" cy="626" r="3" fill="#9aa4ab" strokeWidth="0.8" />
        <path d="M560 662 L586 640" stroke="#c3cacf" strokeWidth="3" />
      </g>

      <PosteAtelier />
      <PorteTournevis />
      <MouvementSupport />
      <LoupeRoueCouronne />

      {/* Tabouret haut d'établi, réglable */}
      <g>
        <ellipse cx="720" cy="772" rx="46" ry="12" fill="#3c4248" strokeWidth="2" />
        <rect x="714" y="782" width="12" height="70" fill="#9aa4ab" strokeWidth="1.6" />
        <path d="M720 850 L664 896 M720 850 L776 896 M720 850 L720 902" stroke="#6c767d" strokeWidth="6" />
        <ellipse cx="720" cy="828" rx="30" ry="6" fill="none" stroke="#6c767d" strokeWidth="3" />
      </g>

      {/* Horloge murale à affichage simple, réglée sur le signal horaire */}
      <g>
        <circle cx="1250" cy="200" r="46" fill="#f7f8f8" strokeWidth="2.6" />
        <circle cx="1250" cy="200" r="40" fill="none" strokeWidth="1" strokeOpacity="0.4" />
        {Array.from({ length: 12 }, (_, i) => i * 30).map((a) => (
          <line key={a} x1="1250" y1="164" x2="1250" y2={a % 90 === 0 ? 174 : 170} transform={`rotate(${a} 1250 200)`} strokeWidth={a % 90 === 0 ? 3 : 1.6} />
        ))}
        <path d="M1250 200 L1250 172 M1250 200 L1272 210" strokeWidth="3" />
        <g className="scene-seconds" style={{ transformOrigin: '1250px 200px' }}>
          <path d="M1250 210 L1250 166" stroke="#d9772e" strokeWidth="1.6" />
        </g>
        <circle cx="1250" cy="200" r="3" fill={MA_LINE} stroke="none" />
      </g>

      {/* Machine de nettoyage sur desserte : bocaux, panier, bras */}
      <g>
        <rect x="1390" y="620" width="180" height="16" rx="3" fill="#c3cacf" strokeWidth="2" />
        <path d="M1400 636 L1400 880 M1560 636 L1560 880" stroke="#8a949b" strokeWidth="8" />
        <rect x="1396" y="790" width="168" height="12" fill="#c3cacf" strokeWidth="1.6" />
        {[1400, 1560].map((x) => (
          <circle key={x} cx={x} cy="892" r="9" fill="#3c4248" strokeWidth="1.6" />
        ))}
        <rect x="1398" y="560" width="164" height="60" rx="6" fill="#e9ecee" strokeWidth="2" />
        {[1418, 1458, 1498, 1538].map((x, i) => (
          <g key={x}>
            <path d={`M${x - 15} 520 h30 v40 h-30 Z`} fill="#d6e7ee" fillOpacity="0.8" strokeWidth="1.6" />
            <path d={`M${x - 15} ${536 + i * 2} h30`} stroke="#8fb4c4" strokeWidth="1.2" />
            <rect x={x - 17} y="512" width="34" height="8" rx="2" fill="#9aa4ab" strokeWidth="1.4" />
          </g>
        ))}
        <rect x="1474" y="420" width="12" height="96" fill="#c3cacf" strokeWidth="1.6" />
        <rect x="1438" y="408" width="86" height="20" rx="4" fill="#e9ecee" strokeWidth="1.8" />
        <circle cx="1440" cy="590" r="6" fill="#5ec27a" strokeWidth="1.2" />
        <rect x="1460" y="584" width="70" height="12" rx="2" fill="#1d2830" strokeWidth="1.2" />
      </g>

      <OdileFigure x={1250} y={900} />

      <rect width="1600" height="1000" fill="url(#ma-et-vignette)" stroke="none" pointerEvents="none" />
    </g>
  )
}
