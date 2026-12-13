import { HorlogeMurale } from './BoutiqueDetails'
import { BaieInstruments, Calendrier, FenetreSuwa, OCHRE, ORANGE, OUT, Oscilloscope, Poele, ResonateurLoupe, SchemaDiviseur, STEEL, STEEL_D, TEAL } from './LaboDetails'
import { TanabeFigure } from './QuartzFigures'

/** Classeurs sur l'étagère : x, largeur, hauteur, teinte. */
const BINDERS: readonly (readonly [number, number, number, string])[] = [
  [612, 22, 70, OCHRE],
  [636, 22, 70, OCHRE],
  [660, 18, 64, TEAL],
  [680, 26, 70, '#d9d4c2'],
  [708, 22, 66, ORANGE],
  [732, 18, 70, TEAL],
  [752, 24, 62, '#8a9a6a'],
]

/**
 * Laboratoire d'électronique horlogère à Suwa (préfecture de Nagano), fin décembre 1969 (décor
 * original, viewBox 1600 × 1000). Même facture d'illustration imprimée que la boutique, mais
 * froide et claire : murs vert pâle, acier gris, tubes fluorescents, lumière de neige. Établi
 * d'instruments (oscilloscope, loupe sur pied), baie de mesure, schéma du diviseur au mur,
 * fenêtre sur le lac gelé et les montagnes. Reconstitution : le laboratoire et l'ingénieur
 * Tanabe sont inventés ; l'Astron a bien été mise au point à Suwa (Suwa Seikosha).
 * Les zones tactiles de adventure.ts reprennent les coordonnées des objets dessinés ici.
 */
export function LaboScene() {
  return (
    <g stroke={OUT} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <pattern id="qz-la-dots" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(25)">
          <circle cx="3.5" cy="3.5" r="1.25" fill="#22282a" stroke="none" />
        </pattern>
        <linearGradient id="qz-la-floorshade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#22282a" stopOpacity="0.15" />
          <stop offset="0.4" stopColor="#22282a" stopOpacity="0" />
          <stop offset="1" stopColor="#22282a" stopOpacity="0.28" />
        </linearGradient>
      </defs>

      {/* Plafond et tubes fluorescents */}
      <rect width="1600" height="70" fill="#d4d8d0" stroke="none" />
      <line x1="0" y1="70" x2="1600" y2="70" strokeWidth="2" />
      {[220, 880].map((x) => (
        <g key={x}>
          <rect x={x} y="28" width="420" height="22" fill="#9aa2a2" strokeWidth="1.8" />
          <rect x={x + 10} y="44" width="400" height="9" rx="4" fill="#f8faf4" strokeWidth="1.2" />
        </g>
      ))}
      {/* Murs vert pâle, soubassement plus sombre */}
      <rect y="72" width="1600" height="570" fill="#bcc5b6" stroke="none" />
      <rect y="72" width="1600" height="570" fill="url(#qz-la-dots)" opacity="0.07" stroke="none" />
      <rect y="560" width="1600" height="82" fill="#7f8f86" strokeWidth="1.6" />

      <SchemaDiviseur />
      <HorlogeMurale cx={760} cy={196} r={50} />
      <Calendrier />
      <FenetreSuwa />

      {/* Étagère murale : classeurs et casier à petites pièces */}
      {BINDERS.map(([x, w, h, c]) => (
        <g key={x}>
          <rect x={x} y={420 - h} width={w} height={h} fill={c} strokeWidth="1.6" />
          <rect x={x + 4} y={420 - h + 12} width={w - 8} height="14" fill="#f4f0e2" strokeWidth="0.8" />
          <circle cx={x + w / 2} cy={420 - 14} r="3" fill="none" strokeWidth="1" />
        </g>
      ))}
      <rect x="800" y="350" width="170" height="70" fill={STEEL} strokeWidth="1.6" />
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3, 4].map((c) => (
          <g key={`${r}-${c}`}>
            <rect x={806 + c * 32} y={356 + r * 21} width="28" height="17" fill="#c9cbc0" strokeWidth="1" />
            <rect x={815 + c * 32} y={361 + r * 21} width="10" height="4" fill="#f4f0e2" strokeWidth="0.6" />
          </g>
        )),
      )}
      <rect x="596" y="420" width="394" height="10" fill={STEEL_D} strokeWidth="1.6" />

      {/* Sol de linoléum */}
      <rect y="640" width="1600" height="360" fill="#94927f" stroke="none" />
      <line x1="0" y1="642" x2="1600" y2="642" strokeWidth="2.4" />
      {[690, 760, 860].map((y) => (
        <line key={y} x1="0" y1={y} x2="1600" y2={y} stroke="#6f6e60" strokeWidth="1.6" opacity="0.6" />
      ))}
      {Array.from({ length: 13 }, (_, i) => i * 160 - 160).map((x) => (
        <line key={x} x1={800 + (x - 800) * 0.4} y1="642" x2={x} y2="1000" stroke="#6f6e60" strokeWidth="1.6" opacity="0.6" />
      ))}
      <rect y="640" width="1600" height="360" fill="url(#qz-la-floorshade)" stroke="none" />

      <BaieInstruments />
      <Poele />

      {/* Établi : plateau clair, caissons d'acier à tiroirs */}
      <ellipse cx="840" cy="900" rx="430" ry="10" fill="#1c1916" opacity="0.22" stroke="none" />
      <rect x="440" y="708" width="790" height="180" fill={STEEL} strokeWidth="2.4" />
      {[440, 704, 968].map((x) => (
        <g key={x}>
          {[720, 776, 832].map((y) => (
            <g key={y}>
              <rect x={x + 12} y={y} width="238" height="48" fill="#8b989a" strokeWidth="1.4" />
              <rect x={x + 111} y={y + 20} width="40" height="7" rx="3" fill="#c4c7c6" strokeWidth="1" />
            </g>
          ))}
        </g>
      ))}
      <rect x="440" y="708" width="790" height="180" fill="url(#qz-la-dots)" opacity="0.1" stroke="none" />
      <rect x="448" y="888" width="774" height="12" fill="#3d4446" strokeWidth="1.4" />
      <path d="M432 694 L1238 694 L1226 672 L444 672 Z" fill="#cfd1c4" strokeWidth="2" />
      <rect x="428" y="692" width="814" height="16" fill="#3d4446" strokeWidth="2" />

      {/* Plaque d'essai, fer à souder, bobine de fil, tasse de thé */}
      <ellipse cx="462" cy="676" rx="16" ry="6" fill="#b8733a" strokeWidth="1.4" />
      <rect x="450" y="650" width="24" height="26" fill="#b8733a" strokeWidth="1.4" />
      <ellipse cx="462" cy="650" rx="16" ry="6" fill="#d08a4a" strokeWidth="1.4" />
      <path d="M484 684 L548 684 L544 670 L488 670 Z" fill="#efe8d8" strokeWidth="1.4" />
      {[496, 506, 516, 526, 536].map((x, i) => (
        <rect key={x} x={x} y={672 - (i % 2) * 4} width="6" height={8 + (i % 2) * 4} fill={i % 2 ? '#3a6a9a' : '#c2582b'} strokeWidth="0.8" />
      ))}
      <path d="M496 620 L528 668" stroke="#3d4446" strokeWidth="5" />
      <path d="M492 612 L498 624" stroke="#7d8287" strokeWidth="3" />
      <path d="M520 680 Q532 660 540 668" fill="none" strokeWidth="1.4" />
      <path d="M790 684 L790 664 Q798 660 806 664 L806 684 Z" fill="#c9cbc0" strokeWidth="1.4" />
      <path d="M790 668 h16" stroke={ORANGE} strokeWidth="2" />

      <Oscilloscope />
      <ResonateurLoupe />

      {/* Classeurs posés en bout d'établi, derrière l'ingénieur */}
      <rect x="1150" y="616" width="70" height="20" fill={OCHRE} strokeWidth="1.4" />
      <rect x="1146" y="636" width="78" height="20" fill={TEAL} strokeWidth="1.4" />
      <rect x="1152" y="656" width="70" height="18" fill="#d9d4c2" strokeWidth="1.4" />

      <TanabeFigure x={1090} y={900} />

      {/* Trame de points de l'impression */}
      <rect width="1600" height="1000" fill="url(#qz-la-dots)" opacity="0.06" stroke="none" pointerEvents="none" />
    </g>
  )
}
