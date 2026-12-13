import { gearPath, MA_LINE } from './geometry6497'
import { ArmoireHuiles, Binoculaire, DossierMontre, PlateauPieces } from './ExpertiseDetails'

/** Lames du store vénitien : ordonnées. */
const SLATS = Array.from({ length: 17 }, (_, i) => 176 + i * 20)

/**
 * La salle d'expertise de l'atelier Fabre, aujourd'hui (décor original, viewBox 1600 × 1000).
 * Pièce calme, plus feutrée que l'atelier : mur gris bleuté, fenêtre à store vénitien, grande
 * table d'examen, planche technique encadrée, armoire des huiles. Même facture de dessin
 * d'atelier (trait net, aplats froids). Fiction : la salle est inventée. Les zones tactiles de
 * adventure.ts reprennent les coordonnées des objets dessinés ici.
 */
export function ExpertiseScene() {
  return (
    <g stroke={MA_LINE} strokeLinejoin="round" strokeLinecap="round" strokeWidth="2">
      <defs>
        <linearGradient id="ma-ex-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dfe6ea" />
          <stop offset="1" stopColor="#c9d3d9" />
        </linearGradient>
        <linearGradient id="ma-ex-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8e9aa2" />
          <stop offset="1" stopColor="#74808a" />
        </linearGradient>
        <linearGradient id="ma-ex-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef6fa" />
          <stop offset="1" stopColor="#d4e3ea" />
        </linearGradient>
        <linearGradient id="ma-ex-beam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f6fbff" stopOpacity="0.4" />
          <stop offset="1" stopColor="#f6fbff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="ma-ex-vignette" cx="0.5" cy="0.5" r="0.8">
          <stop offset="0.55" stopColor="#1c2328" stopOpacity="0" />
          <stop offset="1" stopColor="#1c2328" stopOpacity="0.36" />
        </radialGradient>
      </defs>

      {/* Mur et plinthe */}
      <rect width="1600" height="750" fill="url(#ma-ex-wall)" stroke="none" />
      <rect width="1600" height="30" fill="#eef2f4" strokeWidth="1.6" />
      <rect y="728" width="1600" height="18" fill="#b7c2c9" strokeWidth="1.6" />

      {/* Sol gris bleuté */}
      <rect y="746" width="1600" height="254" fill="url(#ma-ex-floor)" stroke="none" />
      {Array.from({ length: 13 }, (_, i) => i * 160 - 160).map((x) => (
        <line key={x} x1={x} y1="746" x2={800 + (x - 800) * 1.5} y2="1000" strokeWidth="1" strokeOpacity="0.15" />
      ))}

      {/* Fenêtre à store vénitien à demi baissé */}
      <g>
        <rect x="56" y="140" width="290" height="400" fill="#e9eef0" strokeWidth="2.6" />
        <rect x="70" y="154" width="262" height="372" fill="url(#ma-ex-sky)" strokeWidth="1.6" />
        {/* Toits de la ville, au loin */}
        <path d="M70 470 L110 440 L150 470 L150 430 L200 430 L200 460 L240 420 L280 460 L332 446 L332 526 L70 526 Z" fill="#b7c4cc" stroke="none" />
        {SLATS.slice(0, 12).map((y) => (
          <path key={y} d={`M70 ${y} h262 v9 h-262 Z`} fill="#f4f6f7" strokeWidth="1.1" />
        ))}
        <path d="M120 154 V430 M282 154 V430" strokeWidth="1" strokeOpacity="0.5" />
        <rect x="64" y="418" width="274" height="10" rx="2" fill="#dfe4e7" strokeWidth="1.4" />
        <rect x="46" y="534" width="310" height="14" rx="2" fill="#eef1f3" strokeWidth="2" />
        <path d="M346 430 L346 540 L600 728 L600 560 Z" fill="url(#ma-ex-beam)" stroke="none" pointerEvents="none" />
      </g>

      {/* Planche technique encadrée : élévation d'un rouage (dessin au trait, sans texte) */}
      <g>
        <rect x="690" y="150" width="380" height="270" fill="#3c4248" strokeWidth="2.2" />
        <rect x="704" y="164" width="352" height="242" fill="#f8f9f7" strokeWidth="1.2" />
        <g fill="none" stroke="#4a7fb0" strokeWidth="1.3">
          <path d={gearPath(800, 290, 70, 60, 0.06)} />
          <circle cx="800" cy="290" r="10" />
          <path d={gearPath(895, 250, 34, 30, 0.1)} />
          <circle cx="895" cy="250" r="6" />
          <path d={gearPath(970, 300, 28, 24, 0.12)} />
          <circle cx="970" cy="300" r="5" />
          <path d="M800 290 L895 250 L970 300" strokeDasharray="6 4" strokeOpacity="0.6" />
          <path d="M724 380 H1036 M724 186 V380" strokeOpacity="0.5" />
        </g>
        <rect x="960" y="370" width="84" height="26" fill="none" stroke="#4a7fb0" strokeWidth="1" />
        <path d="M966 380 h50 M966 388 h36" stroke="#4a7fb0" strokeWidth="1.2" strokeOpacity="0.7" />
      </g>

      {/* Grande table d'examen : plateau clair, sous-main gris, piètement acier */}
      <g>
        <path d="M370 570 L1130 570 L1130 700 L370 700 Z" fill="#f2f3f1" strokeWidth="2.4" />
        <path d="M580 582 L1110 582 L1114 694 L576 694 Z" fill="#7f8b93" strokeWidth="1.6" />
        <rect x="364" y="698" width="772" height="18" rx="4" fill="#dfe2e3" strokeWidth="2.4" />
        <path d="M396 716 L396 900 M1104 716 L1104 900" stroke="#8a949b" strokeWidth="12" />
        <path d="M396 716 L396 900 M1104 716 L1104 900" strokeWidth="1.2" strokeOpacity="0.4" />
        <rect x="396" y="842" width="708" height="10" fill="#a8b0b6" strokeWidth="1.4" />
        {/* Tapis de gants et doigtiers, brucelles posées */}
        <path d="M1030 640 L1090 620" stroke="#c3cacf" strokeWidth="3" />
        <path d="M1040 660 L1094 646" stroke="#c3cacf" strokeWidth="3" />
      </g>

      <DossierMontre />
      <Binoculaire />
      <PlateauPieces />

      {/* Chaise de laboratoire */}
      <g>
        <path d="M1170 590 L1250 590 L1246 680 L1174 680 Z" fill="#3c4248" strokeWidth="2" />
        <path d="M1160 690 L1260 690 L1256 716 L1164 716 Z" fill="#4a525a" strokeWidth="2" />
        <rect x="1204" y="716" width="12" height="110" fill="#9aa4ab" strokeWidth="1.6" />
        <path d="M1210 826 L1150 880 M1210 826 L1270 880 M1210 826 L1210 892" stroke="#6c767d" strokeWidth="7" />
        {[1150, 1270, 1210].map((x, i) => (
          <circle key={x} cx={x} cy={i === 2 ? 896 : 884} r="7" fill="#3c4248" strokeWidth="1.4" />
        ))}
      </g>

      <ArmoireHuiles />

      <rect width="1600" height="1000" fill="url(#ma-ex-vignette)" stroke="none" pointerEvents="none" />
    </g>
  )
}
