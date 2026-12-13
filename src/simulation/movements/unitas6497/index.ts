import type { MovementDefinition } from '../../types'
import { COMPONENTS } from './components'
import { LUBRICANTS, SOURCES, SPECS } from './sources'

/**
 * Ordre d'assemblage de référence.
 *
 * Reprend les deux listes « par ordre d'assemblage » du CT 6497-1, avec les ajustements
 * suivants, tous issus du CT 6497-2 :
 *  - le mécanisme de mise à l'heure est monté avant le mouvement de base ;
 *  - la tige est posée après ses pignons (le CT 6497-1 la cite avant eux) ;
 *  - la chaussée et la roue des heures sont posées après le rouage.
 * Les pièces préassemblées sur le pont de balancier (porte-piton, raquette, amortisseur
 * dessus) et les pièces internes du barillet et du balancier suivent leur sous-ensemble.
 */
const REFERENCE_ASSEMBLY_ORDER = [
  // Mise à l'heure (côté cadran)
  'platine',
  'pignon-remontoir',
  'pignon-coulant',
  'tige-remontoir',
  'tirette',
  'vis-tirette',
  'bascule',
  'ressort-bascule',
  'renvoi',
  'renvoi-intermediaire',
  'roue-minuterie',
  'sautoir-tirette',
  'vis-sautoir',
  // Mouvement de base (côté ponts)
  'amortisseur-dessous',
  'roue-echappement',
  'roue-seconde',
  'roue-moyenne',
  'roue-centre',
  'pont-rouage',
  'vis-pont-rouage',
  'barillet',
  'pont-barillet',
  'vis-pont-barillet',
  'ancre',
  'pont-ancre',
  'vis-pont-ancre',
  'balancier',
  'pont-balancier',
  'vis-pont-balancier',
  'bague-roue-couronne',
  'roue-couronne',
  'vis-roue-couronne',
  'ressort-cliquet',
  'cliquet',
  'vis-cliquet',
  'rochet',
  'vis-rochet',
  // Minuterie (côté cadran)
  'chaussee',
  'roue-heures',
] as const

export const UNITAS_6497: MovementDefinition = {
  id: 'unitas-6497',
  name: 'Unitas 6497',
  variant: 'ETA 6497-1 (18 000 A/h)',
  specs: SPECS,
  components: COMPONENTS,
  referenceAssemblyOrder: REFERENCE_ASSEMBLY_ORDER,
  assemblyNote:
    'Listes d’assemblage de la CT 6497-1, ajustées d’après la CT 6497-2 : mise à l’heure montée d’abord, tige posée après ses pignons, chaussée et roue des heures en fin de montage.',
  lubricantNote: 'Désignations de la légende de la CT 6497-1.',
  sources: SOURCES,
  lubricants: LUBRICANTS,
}
