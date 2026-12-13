import type { InterventionRules, Scenario } from '../../engine/types'

/**
 * Règles d'intervention de l'ETA 2824-2.
 * Chaînes de remontage et de marche : déduites de la nomenclature et de l'ordre ETA.
 * Interdiction de laver les roues d'inversion : CT 2824-2 (p. 17). Effet d'un lavage sur
 * le remontage automatique : conséquence pédagogique (lubrification interne perdue).
 */
export const ETA_2824_RULES: InterventionRules = {
  click: 'cliquet',
  clickSpring: 'ressort-cliquet',
  // Le ressort de cliquet se pose après le cliquet (CT, p. 12-13) : le déposer, ressort
  // armé, libère aussi le cliquet.
  clickHolders: ['cliquet', 'ressort-cliquet'],
  ratchet: 'rochet',
  pallet: 'ancre',
  escapeWheel: 'roue-echappement',
  trainBridge: 'pont-rouage',
  trainBridgeVictim: 'roue-moyenne',
  barrel: { id: 'barillet' },
  noWash: (['roue-inversion', 'roue-inversion-auxiliaire'] as const).map((id) => ({
    id,
    basis: { kind: 'source', sourceId: 'ct-2824-25', detail: 'p. 17 : roues d’inversion, « Ne pas laver »' },
    error: 'lavage-proscrit',
    text: 'Roue d’inversion lavée : la CT prescrit de ne pas la laver et de la remplacer par une fourniture d’origine prélubrifiée si elle est très sale ou rouillée.',
    preventsAutoWinding:
      'La masse tourne, mais le remontage accroche : une roue d’inversion lavée a perdu la lubrification de ses cliquets internes.',
  })),
  stem: 'tige-remontoir',
  windingChain: [
    'tige-remontoir',
    'pignon-remontoir',
    'pignon-coulant',
    'tirette',
    'bascule',
    'sautoir-tirette',
    'barillet',
    'pont-barillet',
    'roue-couronne',
    'vis-roue-couronne',
    'rochet',
    'vis-rochet',
    'cliquet',
    'ressort-cliquet',
  ],
  runningChain: [
    'platine',
    'barillet',
    'roue-intermediaire',
    'roue-moyenne',
    'roue-seconde',
    'roue-echappement',
    'pont-barillet',
    'pont-rouage',
    'ancre',
    'pont-ancre',
    'amortisseur-dessous',
    'balancier',
    'pont-balancier',
  ],
  bridgeScrews: {
    'pont-barillet': 'vis-pont-barillet',
    'pont-rouage': 'vis-pont-rouage',
    'pont-ancre': 'vis-pont-ancre',
    'pont-balancier': 'vis-pont-balancier',
  },
  balance: 'balancier',
  balanceBridge: 'pont-balancier',
  leftHandScrews: ['vis-roue-couronne'],
  // 28 800 A/h = 4 Hz : période de 0,25 s ; angle de levée de 50°.
  timing: { periodS: 0.25, liftAngleDeg: 50, basis: { kind: 'source', sourceId: 'ct-2824-25', detail: '28’800 A/h ; angle de levée 50°' } },
  // Information habillage ETA 2824-2 (FDE 478720 14, 2016), § 8 et 8.1, p. 3-4 et renvois 1) à 3).
  tolerances: {
    basis: { kind: 'source', sourceId: 'ih-2824', detail: '§ 8 et 8.1, p. 3-4 : « données indicatives »' },
    conditions:
      'Mesures à armage haut (« 0 h »), 1 à 3 heures après le remontage complet, calendrier hors prise. Limites indicatives : 95 % des pièces d’un lot doivent s’y tenir.',
    grades: [
      { id: 'standard', label: 'Standard', positions: 'CH, 6H', meanRate: { target: 12, spread: 12 }, maxPositionSpread: 30, isochronism: 20, maxBeatErrorMs: 0.8, maxAmplitude: 315, minAmplitude24h: 200 },
      { id: 'elabore', label: 'Élaboré', positions: 'CH, 6H, 9H', meanRate: { target: 7, spread: 7 }, maxPositionSpread: 20, isochronism: 15, maxBeatErrorMs: 0.8, maxAmplitude: 315, minAmplitude24h: 200 },
      { id: 'top', label: 'Top', positions: 'CH, FH, 6H, 9H, 3H', meanRate: { target: 4, spread: 4 }, maxPositionSpread: 15, isochronism: 10, maxBeatErrorMs: 0.6, maxAmplitude: 315, minAmplitude24h: 200 },
      {
        id: 'chronometre',
        label: 'Chronomètre',
        positions: 'CH, FH, 6H, 9H, 3H',
        maxBeatErrorMs: 0.6,
        maxAmplitude: 315,
        minAmplitude24h: 200,
        note: 'Critères COSC : la source ne les chiffre pas',
      },
    ],
  },
  automatic: {
    weight: 'masse-oscillante',
    // De la masse au ressort : dispositif automatique, rochet, cliquet et barillet.
    chain: [
      'masse-oscillante',
      'vis-masse',
      'bati-automatique',
      'vis-bati-automatique',
      'roue-inversion',
      'roue-inversion-auxiliaire',
      'roue-reduction',
      'roue-entraineuse-rochet',
      'pont-inferieur-automatique',
      'vis-pont-inferieur-automatique',
      'rochet',
      'vis-rochet',
      'cliquet',
      'ressort-cliquet',
      'pont-barillet',
      'barillet',
    ],
  },
}

/**
 * Cas d'atelier. FICTION PÉDAGOGIQUE : clients, symptômes et défauts sont inventés pour
 * l'exercice ; les défauts eux-mêmes sont ceux de la nomenclature.
 */
export const ETA_2824_SCENARIOS: readonly Scenario[] = [
  {
    id: 'revision',
    title: 'Révision complète',
    complaint: 'La montre fonctionne, mais elle n’a pas été révisée depuis de nombreuses années.',
    summary:
      'Huiles anciennes, pièces encrassées, réglage d’origine dérivé. Attention au dispositif automatique : toutes ses pièces ne se lavent pas.',
    woundOnArrival: true,
    initialRate: 24,
    initialBeatError: 1.2,
    defects: [],
  },
  {
    id: 'nuit',
    title: 'Arrêts pendant la nuit',
    complaint:
      'Portée tous les jours, la montre est arrêtée chaque matin. Remontée à la couronne, elle repart et tient près de deux jours.',
    summary:
      'Le ressort et le rouage vont bien : c’est le remontage automatique qui ne fait plus son travail. À localiser, puis à corriger selon la prescription de la source.',
    woundOnArrival: false,
    initialRate: 6,
    initialBeatError: 0.7,
    defects: [{ componentId: 'roue-inversion', defectId: 'inverseur-grippe', origin: 'usure' }],
  },
  {
    id: 'masse',
    title: 'Masse qui frotte',
    complaint: 'On entend la masse frotter dans la boîte, et la montre se décharge alors qu’elle est portée.',
    summary: 'Une pièce du remontage automatique est usée. Elle ne se juge que sur pièce propre.',
    woundOnArrival: true,
    initialRate: -8,
    initialBeatError: 0.9,
    defects: [{ componentId: 'masse-oscillante', defectId: 'roulement-use', origin: 'usure' }],
  },
  {
    id: 'avance',
    title: 'Forte avance',
    complaint: 'Depuis quelques jours, la montre avance de plusieurs minutes par jour.',
    summary: 'L’amplitude est correcte mais la marche est très rapide et instable. L’origine est sur l’organe réglant.',
    woundOnArrival: true,
    initialRate: 4,
    initialBeatError: 0.6,
    defects: [{ componentId: 'balancier', defectId: 'spiral-magnetise', origin: 'panne-prealable' }],
  },
]
