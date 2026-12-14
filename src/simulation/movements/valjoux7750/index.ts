import type { MovementDefinition } from '../../types'
import { COMPONENTS } from './components'
import { LUBRICANTS, SOURCES, SPECS } from './sources'

/**
 * Ordre d'assemblage de référence : les huit étapes de la CT 7750 de 2022 (p. 6-20), dans
 * l'ordre des positions. ETA engage la tige et ses pignons avant de présenter la platine ;
 * ici la platine vient en premier, ce qui ne change rien aux dépendances.
 */
const REFERENCE_ASSEMBLY_ORDER = [
  // 1. Mise à l'heure (côté cadran)
  'platine',
  'pignon-remontoir',
  'pignon-coulant',
  'tige-remontoir',
  'ressort-bascule',
  'vis-ressort-bascule',
  'amortisseur-dessous',
  'tirette',
  'bascule',
  'bascule-renvoi',
  'renvoi',
  'renvoi-intermediaire',
  'sautoir-tirette',
  'vis-sautoir-tirette',
  // 2. Mouvement de base A : barillet et rouage
  'barillet',
  'roue-echappement',
  'roue-seconde',
  'levier-stop',
  'roue-moyenne',
  'roue-grande-moyenne',
  'pont-barillet',
  'vis-pont-barillet',
  // 3. Mouvement de base B : remontage, échappement, balancier
  'roue-entraineuse-compteur',
  'ressort-cliquet',
  'roue-couronne',
  'noyau-couronne',
  'vis-noyau-couronne',
  'rochet',
  'vis-rochet',
  'ancre',
  'pont-ancre',
  'vis-pont-ancre',
  'balancier',
  'pont-balancier',
  'vis-pont-balancier',
  // 4. Chronographe A
  'sautoir-came',
  'came',
  'vis-came',
  'detente',
  'roue-entraineuse-rochet',
  'ressort-friction',
  'bloqueur',
  'vis-bloqueur',
  'pont-chronographe',
  'vis-pont-chronographe',
  'ressort-commande',
  'commande',
  'vis-commande',
  // 5. Chronographe B et dispositif automatique
  'roue-chronographe',
  'roue-compteuse-minutes',
  'pignon-oscillant',
  'embrayage',
  'roue-reduction',
  'marteau',
  'roue-inversion',
  'pont-automatique',
  'vis-pont-automatique',
  'ressort-marteau',
  'sautoir-compteur-minutes',
  'vis-sautoir-compteur',
  'ressort-embrayage',
  // 6. Masse oscillante
  'masse-oscillante',
  'vis-masse',
  // 7. Calendrier A : minuterie et compteur d'heures (côté cadran)
  'chaussee-entraineuse',
  'chaussee-libre',
  'roue-minuterie',
  'roue-intermediaire-quantieme',
  'roue-heures',
  'roue-entraineuse-quantieme-jour',
  'roue-entraineuse-indicateur',
  'roue-compteuse-heures',
  'commande-heures',
  'marteau-heures',
  'bloqueur-heures',
  'ressort-marteau-heures',
  'planche-calendrier',
  'vis-planche-calendrier',
  // 8. Calendrier B : quantième et jour
  'indicateur-quantieme',
  'sautoir-quantieme',
  'sautoir-jours',
  'ressort-sautoirs',
  'plaque-sautoir-quantieme',
  'vis-plaque-sautoir-quantieme',
  'correcteur-double',
  'plaque-indicateur',
  'vis-plaque-indicateur',
  'indicateur-jour',
  'entretoise-indicateur',
] as const

export const VALJOUX_7750: MovementDefinition = {
  id: 'valjoux-7750',
  name: 'Valjoux 7750',
  variant: 'Valjoux 7750 (28 800 A/h, jour et quantième)',
  specs: SPECS,
  components: COMPONENTS,
  referenceAssemblyOrder: REFERENCE_ASSEMBLY_ORDER,
  assemblyNote:
    'Les huit étapes de la CT 7750 de 2022 : mise à l’heure, mouvement de base (deux étapes), chronographe (deux étapes, la seconde avec le dispositif automatique), masse oscillante, puis calendrier (deux étapes, compteur d’heures compris).',
  lubricantNote:
    'Désignations des légendes de la CT 7750 de 2022. Les points sont lus sur les schémas d’assemblage. Les pièces marquées du pictogramme d’épilame sont épilamées après lavage (Moebius Fixodrop) ; le barillet, la roue d’inversion et la chaussée entraîneuse ne se lavent pas.',
  sources: SOURCES,
  lubricants: LUBRICANTS,
}
