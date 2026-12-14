import { WASHED_BARREL_LOSS } from '../../engine/model'
import type { InterventionRules, Scenario } from '../../engine/types'

const ct = (detail: string) => ({ kind: 'source', sourceId: 'ct-7750-17', detail }) as const

/**
 * Règles d'intervention du Valjoux 7750.
 * Chaînes de remontage, de marche et du chronographe : déduites de la nomenclature et de
 * l'ordre ETA. Pièces à ne pas laver : pictogrammes des schémas de la CT 7750 de 2022
 * (p. 8, 14 et 18). Réglages du chronographe : CT, p. 24-25.
 */
export const VALJOUX_7750_RULES: InterventionRules = {
  click: 'cliquet-arret',
  clickSpring: 'ressort-cliquet',
  // Le cliquet d'arrêt est monté sur le pont de chronographe et tenu par son ressort :
  // déposer l'un ou l'autre ressort armé libère le rochet.
  clickHolders: ['pont-chronographe', 'ressort-cliquet'],
  ratchet: 'rochet',
  pallet: 'ancre',
  escapeWheel: 'roue-echappement',
  trainBridge: 'pont-barillet',
  trainBridgeVictim: 'roue-moyenne',
  barrel: { id: 'barillet' },
  noWash: [
    {
      id: 'barillet',
      basis: ct('schéma p. 8 : « Ne pas laver » ; nettoyage p. 23'),
      error: 'barillet-lave',
      text: 'Barillet lavé : la CT prescrit de ne pas le laver et de le remplacer si besoin par une fourniture d’origine prélubrifiée.',
      amplitudeLoss: WASHED_BARREL_LOSS,
      amplitudeLabel: 'Barillet lavé : ressort privé de sa lubrification',
    },
    {
      id: 'roue-inversion',
      basis: ct('schéma p. 14 : « Ne pas laver »'),
      error: 'lavage-proscrit',
      text: 'Roue d’inversion lavée : la CT prescrit de ne pas la laver et de la remplacer si besoin par une fourniture d’origine prélubrifiée.',
      preventsAutoWinding: 'La masse tourne, mais le remontage accroche : la roue d’inversion lavée a perdu la lubrification de ses cliquets internes.',
    },
    {
      id: 'chaussee-entraineuse',
      basis: ct('schéma p. 18 : « Ne pas laver » ; nettoyage p. 23'),
      error: 'lavage-proscrit',
      text: 'Chaussée entraîneuse lavée : la CT prescrit de ne pas la laver ; si un nettoyage est indispensable, sa friction doit être regraissée (Molykote DX).',
    },
  ],
  stem: 'tige-remontoir',
  windingChain: [
    'tige-remontoir',
    'pignon-remontoir',
    'pignon-coulant',
    'tirette',
    'bascule',
    'ressort-bascule',
    'sautoir-tirette',
    'barillet',
    'pont-barillet',
    'roue-couronne',
    'noyau-couronne',
    'vis-noyau-couronne',
    'rochet',
    'vis-rochet',
    'pont-chronographe',
    'ressort-cliquet',
  ],
  runningChain: [
    'platine',
    'barillet',
    'roue-grande-moyenne',
    'roue-moyenne',
    'roue-seconde',
    'roue-echappement',
    'pont-barillet',
    'ancre',
    'pont-ancre',
    'amortisseur-dessous',
    'balancier',
    'pont-balancier',
  ],
  bridgeScrews: {
    'pont-barillet': 'vis-pont-barillet',
    'pont-ancre': 'vis-pont-ancre',
    'pont-balancier': 'vis-pont-balancier',
  },
  balance: 'balancier',
  balanceBridge: 'pont-balancier',
  leftHandScrews: [],
  // 28 800 A/h = 4 Hz : période de 0,25 s ; angle de levée de 49°.
  timing: { periodS: 0.25, liftAngleDeg: 49, basis: ct('28’800 A/h ; angle de levée 49°') },
  automatic: {
    weight: 'masse-oscillante',
    chain: [
      'masse-oscillante',
      'vis-masse',
      'pont-automatique',
      'vis-pont-automatique',
      'roue-inversion',
      'roue-reduction',
      'roue-entraineuse-rochet',
      'rochet',
      'vis-rochet',
      'pont-chronographe',
      'ressort-cliquet',
      'pont-barillet',
      'barillet',
    ],
  },
  chronograph: {
    chain: [
      'roue-entraineuse-compteur',
      'sautoir-came',
      'came',
      'vis-came',
      'detente',
      'ressort-friction',
      'bloqueur',
      'vis-bloqueur',
      'pont-chronographe',
      'vis-pont-chronographe',
      'ressort-commande',
      'commande',
      'vis-commande',
      'roue-chronographe',
      'roue-compteuse-minutes',
      'pignon-oscillant',
      'embrayage',
      'marteau',
      'pont-automatique',
      'vis-pont-automatique',
      'ressort-marteau',
      'sautoir-compteur-minutes',
      'vis-sautoir-compteur',
      'ressort-embrayage',
    ],
    depth: {
      eccentric: 'excentrique-embrayage',
      min: 4,
      max: 6,
      basis: ct('p. 25 : pénétration de 2/3 h à 3/3 h, réglée par l’excentrique pos. 34-1'),
    },
    jumper: { eccentric: 'excentrique-sautoir', basis: ct('p. 24 : sautoir centré entre 2 dents, excentrique pos. 18-1') },
  },
}

/**
 * Cas d'atelier. FICTION PÉDAGOGIQUE : clients, symptômes et défauts sont inventés pour
 * l'exercice ; les défauts et les réglages sont ceux de la nomenclature et de la CT.
 */
export const VALJOUX_7750_SCENARIOS: readonly Scenario[] = [
  {
    id: 'revision',
    title: 'Révision complète',
    complaint: 'Le chronographe fonctionne, mais la montre n’a pas été révisée depuis de nombreuses années.',
    summary:
      'Huiles anciennes, pièces encrassées, réglage d’origine dérivé. Trois pièces ne se lavent pas, et le cliquet d’arrêt n’est pas là où on l’attend.',
    woundOnArrival: true,
    initialRate: 18,
    initialBeatError: 1,
    defects: [],
  },
  {
    id: 'trotteuse',
    title: 'Trotteuse qui saute',
    complaint: 'Au départ du chronographe, la grande aiguille hésite, puis saute par moments. L’heure, elle, reste juste.',
    summary: 'Le mouvement de base va bien. Le défaut est dans la transmission vers la roue de chronographe : à localiser, puis à régler selon la source.',
    woundOnArrival: true,
    initialRate: 5,
    initialBeatError: 0.6,
    defects: [],
    chrono: { depth: 3 },
  },
  {
    id: 'compteur',
    title: 'Compteur de minutes imprécis',
    complaint: 'L’aiguille du compteur de minutes ne tombe jamais sur ses traits ; parfois, elle avance de deux minutes d’un coup.',
    summary: 'Un réglage du chronographe a été perdu. La source précise dans quelle position du chronographe il se contrôle.',
    woundOnArrival: true,
    initialRate: -4,
    initialBeatError: 0.5,
    defects: [],
    chrono: { jumper: 2 },
  },
  {
    id: 'amplitude',
    title: 'Amplitude qui s’effondre',
    complaint: 'Après une réparation faite ailleurs, un horloger a mesuré la montre : l’amplitude chute fortement dès que le chronographe tourne.',
    summary: 'Comparez la mesure chronographe arrêté et chronographe en marche. La cause n’est ni le ressort ni l’échappement.',
    woundOnArrival: true,
    initialRate: 8,
    initialBeatError: 0.8,
    defects: [],
    chrono: { depth: 8 },
  },
  {
    id: 'tremble',
    title: 'Trotteuse qui tremble',
    complaint: 'Chronographe en marche, la grande aiguille des secondes tremble au lieu d’avancer régulièrement.',
    summary: 'Une pièce du chronographe a perdu son effet. Elle ne se juge que sur pièce propre.',
    woundOnArrival: true,
    initialRate: -6,
    initialBeatError: 0.7,
    defects: [{ componentId: 'ressort-friction', defectId: 'friction-chrono-faible', origin: 'usure' }],
  },
]
