import { WASHED_BARREL_LOSS } from '../../engine/model'
import type { InterventionRules, Scenario } from '../../engine/types'

/**
 * Règles d'intervention du Unitas 6497.
 * Pièces des chaînes de remontage et de marche : déduites de la nomenclature et des
 * relations mécaniques ; règles de dépose sous tension : principe horloger (désarmer le
 * ressort-moteur avant le démontage), rappelé par les fiches de démontage.
 */
export const UNITAS_6497_RULES: InterventionRules = {
  click: 'cliquet',
  clickSpring: 'ressort-cliquet',
  ratchet: 'rochet',
  pallet: 'ancre',
  escapeWheel: 'roue-echappement',
  trainBridge: 'pont-rouage',
  trainBridgeVictim: 'roue-moyenne',
  barrel: { id: 'barillet' },
  noWash: [
    {
      id: 'barillet',
      basis: {
        kind: 'source',
        sourceId: 'ct-6497-2',
        detail: 'barillet : ne pas laver ; remplacer par une fourniture prélubrifiée s’il est très sale',
      },
      error: 'barillet-lave',
      text: 'Barillet lavé : la source prescrit de ne pas le laver et de le remplacer par une fourniture prélubrifiée s’il est très sale.',
      amplitudeLoss: WASHED_BARREL_LOSS,
      amplitudeLabel: 'Barillet lavé : ressort privé de sa lubrification',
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
    'barillet',
    'pont-barillet',
    'bague-roue-couronne',
    'roue-couronne',
    'vis-roue-couronne',
    'rochet',
    'vis-rochet',
    'ressort-cliquet',
    'cliquet',
    'vis-cliquet',
  ],
  runningChain: [
    'platine',
    'barillet',
    'roue-centre',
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
  // 18 000 A/h : 2,5 périodes par seconde, soit 0,4 s ; angle de levée de 44°.
  timing: { periodS: 0.4, liftAngleDeg: 44, basis: { kind: 'source', sourceId: 'ct-6497-1', detail: '18’000 A/h ; angle de levée 44°' } },
}

/**
 * Cas d'atelier. FICTION PÉDAGOGIQUE : clients, symptômes et défauts sont inventés pour
 * l'exercice ; les défauts eux-mêmes sont ceux de la nomenclature.
 */
export const UNITAS_6497_SCENARIOS: readonly Scenario[] = [
  {
    id: 'revision',
    title: 'Révision complète',
    complaint: 'La montre fonctionne encore, mais elle n’a pas été révisée depuis de nombreuses années.',
    summary:
      'Huiles anciennes, pièces encrassées, réglage d’origine dérivé. Aucune pièce défectueuse : tout se joue sur la méthode.',
    woundOnArrival: true,
    initialRate: 38,
    initialBeatError: 1.8,
    defects: [],
  },
  {
    id: 'arretee',
    title: 'Montre arrêtée',
    complaint: 'La montre s’est arrêtée et la couronne tourne sans résistance.',
    summary: 'Une panne préexistante empêche tout fonctionnement. À localiser, puis à corriger selon la prescription de la source.',
    woundOnArrival: false,
    initialRate: -12,
    initialBeatError: 0.9,
    defects: [{ componentId: 'barillet', defectId: 'ressort-casse', origin: 'panne-prealable' }],
  },
  {
    id: 'amplitude',
    title: 'Réserve de marche écourtée',
    complaint: 'La montre s’arrête bien avant la fin de sa réserve de marche habituelle.',
    summary: 'Deux pièces usées réduisent l’amplitude. Une se voit à l’inspection, l’autre seulement au chronocomparateur.',
    woundOnArrival: true,
    initialRate: 8,
    initialBeatError: 1.2,
    defects: [
      { componentId: 'roue-moyenne', defectId: 'pivot-use', origin: 'usure' },
      { componentId: 'barillet', defectId: 'ressort-fatigue', origin: 'usure' },
    ],
  },
  {
    id: 'avance',
    title: 'Forte avance',
    complaint: 'Depuis quelques jours, la montre avance de plusieurs minutes par jour.',
    summary: 'L’amplitude est correcte mais la marche est très rapide et instable. L’origine est sur l’organe réglant.',
    woundOnArrival: true,
    initialRate: 5,
    initialBeatError: 0.6,
    defects: [{ componentId: 'balancier', defectId: 'spiral-magnetise', origin: 'panne-prealable' }],
  },
]
