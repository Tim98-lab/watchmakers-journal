import { MA_LINE } from './geometry6497'
import { BalancierEcran, Chronocomparateur, ReleveImprime, SupportMicro } from './LaboDetails'

/**
 * Le laboratoire de mesure de l'atelier Fabre, aujourd'hui (décor original, viewBox
 * 1600 × 1000). Pièce la plus « instrumentale » : panneaux muraux blancs, paillasse à tapis
 * gris antistatique, rayonnage d'appareils, écran de la caméra de contrôle. Même facture de
 * dessin d'atelier (trait net, aplats froids, LED). Fiction : le laboratoire est inventé. Les
 * zones tactiles de adventure.ts reprennent les coordonnées des objets dessinés ici.
 */
export function LaboScene() {
  return (
    <g stroke={MA_LINE} strokeLinejoin="round" strokeLinecap="round" strokeWidth="2">
      <defs>
        <linearGradient id="ma-la-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef1f2" />
          <stop offset="1" stopColor="#d9dfe2" />
        </linearGradient>
        <linearGradient id="ma-la-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9ea8ae" />
          <stop offset="1" stopColor="#838e95" />
        </linearGradient>
        <radialGradient id="ma-la-vignette" cx="0.5" cy="0.5" r="0.8">
          <stop offset="0.55" stopColor="#1c2328" stopOpacity="0" />
          <stop offset="1" stopColor="#1c2328" stopOpacity="0.34" />
        </radialGradient>
      </defs>

      {/* Mur à panneaux blancs, plafond à dalles LED */}
      <rect width="1600" height="750" fill="url(#ma-la-wall)" stroke="none" />
      {[200, 600, 1000, 1400].map((x) => (
        <line key={x} x1={x} y1="40" x2={x} y2="740" strokeWidth="1" strokeOpacity="0.18" />
      ))}
      <rect width="1600" height="40" fill="#f4f6f7" strokeWidth="1.6" />
      {[200, 600, 1000, 1400].map((x) => (
        <rect key={x} x={x - 70} y="8" width="140" height="24" rx="2" fill="#ffffff" strokeWidth="1.2" />
      ))}

      {/* Sol */}
      <rect y="746" width="1600" height="254" fill="url(#ma-la-floor)" stroke="none" />
      {Array.from({ length: 13 }, (_, i) => i * 160 - 160).map((x) => (
        <line key={x} x1={x} y1="746" x2={800 + (x - 800) * 1.5} y2="1000" strokeWidth="1" strokeOpacity="0.18" />
      ))}
      <rect y="740" width="1600" height="10" fill="#8b959c" strokeWidth="1.6" />

      {/* Rayonnage d'appareils, à gauche : boîtiers anonymes, voyants */}
      <g>
        <path d="M70 160 L70 740 M280 160 L280 740" stroke="#8a949b" strokeWidth="8" />
        {[300, 460, 620].map((y) => (
          <rect key={y} x="62" y={y} width="226" height="10" fill="#c3cacf" strokeWidth="1.8" />
        ))}
        {/* Démagnétiseur, contrôleur d'étanchéité, boîtes */}
        <rect x="86" y="240" width="80" height="60" rx="4" fill="#4a7fb0" strokeWidth="1.8" />
        <rect x="98" y="252" width="56" height="10" rx="2" fill="#d6e7ee" strokeWidth="1" />
        <circle cx="126" cy="282" r="6" fill="#fbfbf9" strokeWidth="1.2" />
        <rect x="180" y="226" width="90" height="74" rx="4" fill="#e9ecee" strokeWidth="1.8" />
        <circle cx="225" cy="258" r="20" fill="#d6e7ee" strokeWidth="1.6" />
        <path d="M225 258 l10 -8" strokeWidth="1.6" />
        <circle cx="258" cy="290" r="3" fill="#5ec27a" strokeWidth="1" />
        {[86, 136, 186].map((x, i) => (
          <rect key={x} x={x} y={410 - i * 6} width="44" height={50 + i * 6} rx="3" fill={['#d5dade', '#c3cacf', '#e9ecee'][i]} strokeWidth="1.6" />
        ))}
        <rect x="236" y="420" width="38" height="40" rx="3" fill="#3c4248" strokeWidth="1.6" />
        <rect x="86" y="560" width="184" height="60" rx="4" fill="#e9ecee" strokeWidth="1.8" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={98 + i * 42} y="574" width="34" height="34" rx="3" fill="#d5dade" strokeWidth="1.2" />
        ))}
      </g>

      <ReleveImprime />

      {/* Imprimante thermique sous le relevé */}
      <g>
        <rect x="380" y="590" width="120" height="54" rx="6" fill="#e9ecee" strokeWidth="2" />
        <path d="M398 590 L482 590 L478 578 L402 578 Z" fill="#fbfbf8" strokeWidth="1.4" />
        <rect x="396" y="604" width="88" height="6" rx="2" fill="#3c4248" strokeWidth="1" />
        <circle cx="476" cy="630" r="3" fill="#5ec27a" strokeWidth="1" />
      </g>

      {/* Paillasse : plateau blanc, tapis gris antistatique, caissons */}
      <g>
        <path d="M360 572 L1180 572 L1180 700 L360 700 Z" fill="#f2f3f1" strokeWidth="2.4" />
        <path d="M530 584 L1164 584 L1168 694 L526 694 Z" fill="#6f7f8a" strokeWidth="1.6" />
        <rect x="354" y="698" width="832" height="20" rx="4" fill="#dfe2e3" strokeWidth="2.4" />
        <rect x="370" y="718" width="200" height="168" fill="#d1d6d9" strokeWidth="2.2" />
        {[728, 780, 832].map((y) => (
          <g key={y}>
            <rect x="380" y={y} width="180" height="44" rx="2" fill="#dde1e3" strokeWidth="1.6" />
            <rect x="446" y={y + 18} width="48" height="8" rx="3" fill="#8a949b" strokeWidth="1.2" />
          </g>
        ))}
        <path d="M1160 718 L1160 890" stroke="#8a949b" strokeWidth="12" />
        <rect x="570" y="842" width="590" height="10" fill="#a8b0b6" strokeWidth="1.4" />
        {/* Petites boîtes et brucelles sur le tapis */}
        <rect x="1000" y="610" width="70" height="40" rx="4" fill="#e9ecee" strokeWidth="1.6" />
        <rect x="1008" y="618" width="54" height="24" rx="2" fill="#d6e7ee" fillOpacity="0.7" strokeWidth="1" />
        <path d="M1090 660 L1150 640" stroke="#c3cacf" strokeWidth="3" />
      </g>

      <Chronocomparateur />
      <SupportMicro />

      {/* Petite table de la caméra de contrôle */}
      <g>
        <rect x="1226" y="696" width="288" height="16" rx="3" fill="#dfe2e3" strokeWidth="2.2" />
        <path d="M1246 712 L1246 896 M1494 712 L1494 896" stroke="#8a949b" strokeWidth="10" />
        <rect x="1246" y="830" width="248" height="10" fill="#a8b0b6" strokeWidth="1.4" />
      </g>
      <BalancierEcran />

      {/* Horloge de référence à affichage numérique */}
      <g>
        <rect x="700" y="170" width="200" height="70" rx="6" fill="#2b3238" strokeWidth="2.2" />
        <rect x="712" y="182" width="176" height="46" rx="3" fill="#16222a" strokeWidth="1" />
        <text x="800" y="218" textAnchor="middle" fontFamily="'Courier New', monospace" fontSize="34" fontWeight="bold" fill="#e8743a" fillOpacity="0.9" stroke="none" letterSpacing="2">
          10:42
        </text>
      </g>

      <rect width="1600" height="1000" fill="url(#ma-la-vignette)" stroke="none" pointerEvents="none" />
    </g>
  )
}
