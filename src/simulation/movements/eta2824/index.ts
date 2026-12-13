import type { MovementDefinition } from '../../types'
import { COMPONENTS } from './components'
import { LUBRICANTS, SOURCES, SPECS } from './sources'

/**
 * Ordre d'assemblage de référence : les six étapes de la CT 2824-2 de 2022 (p. 8-19),
 * dans l'ordre des positions. Les pièces livrées montées (platine, pont de balancier,
 * masse oscillante, barillet) suivent leur sous-ensemble.
 */
const REFERENCE_ASSEMBLY_ORDER = [
  // 1. Mise à l'heure (côté cadran)
  'platine',
  'amortisseur-dessous',
  'pignon-coulant',
  'pignon-remontoir',
  'tige-remontoir',
  'levier-correcteur',
  'tirette',
  'bascule',
  'sautoir-tirette',
  'vis-sautoir-tirette',
  // 2. Rouage
  'roue-echappement',
  'roue-intermediaire',
  'roue-moyenne',
  'roue-seconde',
  'pont-rouage',
  'vis-pont-rouage',
  // 3. Barillet et remontage
  'barillet',
  'levier-stop',
  'pont-barillet',
  'vis-pont-barillet',
  'cliquet',
  'ressort-cliquet',
  'roue-couronne',
  'vis-roue-couronne',
  'rochet',
  'vis-rochet',
  // 4. Échappement et balancier
  'ancre',
  'pont-ancre',
  'vis-pont-ancre',
  'balancier',
  'pont-balancier',
  'vis-pont-balancier',
  // 5. Mécanisme automatique
  'bati-automatique',
  'roue-entraineuse-rochet',
  'roue-inversion-auxiliaire',
  'roue-inversion',
  'roue-reduction',
  'pont-inferieur-automatique',
  'vis-pont-inferieur-automatique',
  'vis-bati-automatique',
  'masse-oscillante',
  'vis-masse',
  // 6. Minuterie et quantième (côté cadran)
  'renvoi',
  'chaussee',
  'roue-minuterie',
  'correcteur-quantieme',
  'indicateur-quantieme',
  'roue-heures',
  'roue-entraineuse-quantieme',
  'pont-minuterie',
  'vis-pont-minuterie',
  'sautoir-quantieme',
  'plaque-sautoir-quantieme',
  'vis-plaque-sautoir-quantieme',
  'support-cadran',
  'clavette',
] as const

export const ETA_2824: MovementDefinition = {
  id: 'eta-2824-2',
  name: 'ETA 2824-2',
  variant: 'ETA 2824-2 (28 800 A/h)',
  specs: SPECS,
  components: COMPONENTS,
  referenceAssemblyOrder: REFERENCE_ASSEMBLY_ORDER,
  assemblyNote:
    'Les six étapes de la CT 2824-2 de 2022 : mise à l’heure, rouage, barillet et remontage, échappement et balancier, mécanisme automatique, puis minuterie et quantième. Le dispositif automatique, assemblé à part par ETA, est ici monté pièce par pièce.',
  lubricantNote: 'Désignations de la légende de la CT 2824-2 de 2022. Les pièces lavées de la mise à l’heure, le renvoi et le sautoir de quantième sont en outre épilamés (Moebius Fixodrop) ; les roues d’inversion ne se lavent pas.',
  sources: SOURCES,
  lubricants: LUBRICANTS,
}
