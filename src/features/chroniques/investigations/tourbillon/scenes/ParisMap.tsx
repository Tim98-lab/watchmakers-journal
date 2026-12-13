import { PaperGrain } from '../../../scenes/EngravingDefs'
import { INK } from '../../../scenes/ink'

/** Lit de la Seine, d'est (à droite) en ouest (à gauche) : rive droite puis rive gauche. */
const SEINE =
  'M1000 540 C930 500 860 440 770 418 C690 398 610 392 540 390 C470 388 420 378 360 380 C280 384 220 410 160 450 C100 490 50 520 0 534 ' +
  'L0 610 C60 590 120 556 190 510 C250 474 300 458 360 458 C420 458 470 476 520 512 C580 536 660 540 760 530 C840 524 910 560 1000 620 Z'

/** Île de la Cité : la pointe ouest au Pont-Neuf, le quai de l'Horloge sur la rive nord. */
const CITE = 'M498 458 C514 440 538 432 566 430 C610 426 660 426 704 430 C736 434 752 450 746 468 C738 490 704 500 652 502 C600 504 552 496 524 484 C508 476 498 468 498 458 Z'

const SAINT_LOUIS = 'M770 452 C800 440 850 442 880 456 C890 470 870 484 838 486 C806 488 776 478 770 452 Z'

const label = { fill: INK, stroke: 'none', fontFamily: "'Cormorant Garamond', serif" } as const

/**
 * Plan de Paris à la manière des plans de la fin du XVIIIe siècle (viewBox 1000 × 700) : lavis
 * sépia et bleu, Seine, île de la Cité, Louvre, Tuileries, Palais-Royal, quartier de la rue du
 * Mail. Tracé simplifié dessiné pour l'application : les positions relatives des lieux sont
 * respectées, pas les distances exactes. Les épingles posées par le moteur (adventure.ts,
 * `locations[].map`) tombent : rue du Mail au nord-est du Palais-Royal, Palais-Royal au nord du
 * Louvre, atelier Breguet sur la rive nord de l'île de la Cité (quai de l'Horloge). Le bureau des
 * brevets et le cabinet Berthoud ne sont pas nommés sur le plan : leur adresse n'est pas établie.
 */
export function ParisMap() {
  return (
    <svg viewBox="0 0 1000 700" className="map__svg" aria-hidden="true">
      <rect width="1000" height="700" fill="#ece2c8" />
      <g stroke={INK} opacity="0.15">
        {Array.from({ length: 9 }, (_, i) => (i + 1) * 100).map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="700" strokeWidth="1" />
        ))}
        {Array.from({ length: 6 }, (_, i) => (i + 1) * 100).map((y) => (
          <line key={y} x1="0" y1={y} x2="1000" y2={y} strokeWidth="1" />
        ))}
      </g>

      {/* Ville bâtie, en tailles, rive droite et rive gauche */}
      <path d="M160 300 C220 170 380 90 560 92 C720 96 840 200 900 380 C910 430 880 460 820 440 C740 410 640 380 540 380 C440 378 340 372 240 400 C180 420 140 380 160 300 Z" fill="#d9c9a4" opacity="0.55" />
      <path d="M160 300 C220 170 380 90 560 92 C720 96 840 200 900 380 C910 430 880 460 820 440 C740 410 640 380 540 380 C440 378 340 372 240 400 C180 420 140 380 160 300 Z" fill="url(#eng-cross)" opacity="0.3" />
      <path d="M200 520 C280 476 400 470 520 520 C620 548 760 540 860 580 C880 640 760 670 600 660 C440 650 300 640 220 600 C190 580 180 540 200 520 Z" fill="#d9c9a4" opacity="0.55" />
      <path d="M200 520 C280 476 400 470 520 520 C620 548 760 540 860 580 C880 640 760 670 600 660 C440 650 300 640 220 600 C190 580 180 540 200 520 Z" fill="url(#eng-hatch)" opacity="0.28" />

      {/* Grands boulevards, sur l'ancienne enceinte */}
      <path d="M170 300 C230 170 380 96 560 96 C720 98 840 204 896 380" fill="none" stroke="#8a9a70" strokeWidth="9" opacity="0.5" />
      <path d="M170 300 C230 170 380 96 560 96 C720 98 840 204 896 380" fill="none" stroke={INK} strokeWidth="1" strokeDasharray="2 5" opacity="0.6" />

      {/* Jardin des Tuileries, en parterres */}
      <g stroke={INK} strokeWidth="1" opacity="0.75">
        <rect x="200" y="330" width="130" height="44" fill="#b8c49c" />
        {[226, 252, 278, 304].map((x) => (
          <line key={x} x1={x} y1="330" x2={x} y2="374" />
        ))}
        <line x1="200" y1="352" x2="330" y2="352" />
      </g>
      {/* Palais des Tuileries, Grande Galerie au bord de l'eau, Cour carrée du Louvre */}
      <g fill="url(#eng-hatch-dense)" stroke={INK} strokeWidth="1.4" opacity="0.85">
        <rect x="322" y="316" width="12" height="62" />
        <rect x="334" y="364" width="110" height="12" />
        <path d="M444 318 L496 318 L496 376 L444 376 Z M456 330 L456 364 L484 364 L484 330 Z" fillRule="evenodd" />
      </g>
      {/* Le Palais-Royal : le palais et son jardin entouré de galeries */}
      <g stroke={INK} strokeWidth="1.4">
        <rect x="384" y="262" width="52" height="16" fill="url(#eng-hatch-dense)" />
        <rect x="388" y="200" width="44" height="62" fill="#b8c49c" />
        <rect x="388" y="200" width="44" height="62" fill="none" strokeWidth="4" opacity="0.5" />
        {[210, 222, 234, 246].map((y) => (
          <line key={y} x1="396" y1={y} x2="424" y2={y} strokeWidth="0.8" strokeDasharray="2 2" />
        ))}
      </g>
      {/* Place des Victoires, près de la rue du Mail */}
      <circle cx="486" cy="188" r="10" fill="none" stroke={INK} strokeWidth="1.4" />

      {/* Rues principales */}
      <g fill="none" stroke={INK} strokeWidth="1.3" opacity="0.6">
        <path d="M150 316 C260 300 360 290 460 290 C540 290 620 300 720 320" />
        <path d="M486 188 L560 120" />
        <path d="M486 188 L470 300" />
        <path d="M440 278 C470 240 500 200 520 154 C560 150 600 148 640 150" />
        <path d="M600 150 L620 390" />
        <path d="M700 120 C700 200 690 300 680 400" />
        <path d="M520 512 C520 560 520 610 530 660" />
        <path d="M300 470 C320 540 340 600 360 660" />
      </g>
      <path d="M500 168 C520 156 560 150 600 150" fill="none" stroke={INK} strokeWidth="2.4" />

      {/* La Seine, ses îles et ses ponts */}
      <path d={SEINE} fill="#a8bcc8" stroke={INK} strokeWidth="2" />
      <path d={SEINE} fill="url(#eng-hlines)" opacity="0.35" stroke="none" />
      <path d={CITE} fill="#e2d4b2" stroke={INK} strokeWidth="2" />
      <path d={CITE} fill="url(#eng-cross)" opacity="0.35" stroke="none" />
      <path d={SAINT_LOUIS} fill="#e2d4b2" stroke={INK} strokeWidth="2" />
      <path d={SAINT_LOUIS} fill="url(#eng-cross)" opacity="0.35" stroke="none" />
      {/* Quai de l'Horloge, rive nord de la Cité */}
      <path d="M512 446 C530 436 550 432 566 430 C600 427 630 427 650 428" fill="none" stroke="#b08a3e" strokeWidth="3" />
      <g stroke={INK} strokeWidth="5" opacity="0.85">
        <line x1="494" y1="392" x2="504" y2="508" />
        <line x1="386" y1="380" x2="388" y2="462" />
        <line x1="672" y1="396" x2="672" y2="428" />
        <line x1="620" y1="500" x2="620" y2="538" />
        <line x1="742" y1="414" x2="748" y2="440" />
      </g>

      {/* Toponymes */}
      <g {...label}>
        <text x="500" y="60" textAnchor="middle" fontSize="26" fontWeight="600" letterSpacing="4">PARIS · AN IX</text>
        <text x="500" y="80" textAnchor="middle" fontSize="13" fontStyle="italic">Plan d’interprétation, dessiné pour l’enquête</text>
        <text x="380" y="236" fontSize="16" fontStyle="italic" textAnchor="end">Palais-Royal</text>
        <text x="548" y="182" fontSize="16" fontStyle="italic">rue du Mail</text>
        <text x="470" y="310" fontSize="15" fontStyle="italic" textAnchor="middle">Louvre</text>
        <text x="262" y="324" fontSize="14" fontStyle="italic" textAnchor="middle">Tuileries</text>
        <text x="640" y="474" fontSize="15" fontStyle="italic" textAnchor="middle">Île de la Cité</text>
        <text x="546" y="418" fontSize="12" fontStyle="italic" transform="rotate(-3 546 418)">quai de l’Horloge</text>
        <text x="828" y="472" fontSize="11" fontStyle="italic" textAnchor="middle">Île Saint-Louis</text>
        <text x="452" y="534" fontSize="12" fontStyle="italic">Pont-Neuf</text>
        <text x="120" y="500" fontSize="18" fontStyle="italic" transform="rotate(-26 120 500)">la Seine</text>
        <text x="610" y="610" fontSize="17" fontStyle="italic">Rive gauche</text>      </g>

      {/* Rose des vents */}
      <g transform="translate(910 110)" stroke={INK} fill="none" strokeWidth="1.4">
        <circle r="34" />
        <path d="M0 -46 L8 0 L0 46 L-8 0 Z" fill="#5a7a96" />
        <path d="M-46 0 L0 -8 L46 0 L0 8 Z" />
        <text y="-52" textAnchor="middle" fontSize="16" {...label}>N</text>
      </g>
      {/* Cartouche et échelle indicative */}
      <g stroke={INK} fill="none" strokeWidth="1.4">
        <rect x="40" y="620" width="230" height="56" fill="#e6dcc0" />
        <rect x="46" y="626" width="218" height="44" />
      </g>
      <g {...label}>
        <text x="155" y="648" textAnchor="middle" fontSize="14" fontStyle="italic">Messidor an IX · juin 1801</text>
        <text x="155" y="664" textAnchor="middle" fontSize="11">positions relatives, sans échelle</text>
      </g>
      <PaperGrain width={1000} height={700} />
    </svg>
  )
}
