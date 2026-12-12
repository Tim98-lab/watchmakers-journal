import type { DevelopmentPhase } from './module'

export type CalibreId = 'unitas-6497' | 'eta-2824-2' | 'valjoux-7750'

export type WindingType = 'manuel' | 'automatique'

/**
 * Fiche de catalogue d'un calibre.
 * Volontairement limitée aux informations qualitatives du cahier des charges :
 * les caractéristiques chiffrées seront ajoutées, sourcées, lors du développement du calibre.
 */
export interface Calibre {
  id: CalibreId
  name: string
  /** Fabricant, tel qu'il est usuellement désigné. */
  maker: string
  winding: WindingType
  /** Intérêt pédagogique du calibre dans la progression. */
  focus: string
  /** Calibre devant être validé avant d'ouvrir celui-ci (un seul calibre à la fois). */
  prerequisite: CalibreId | null
  /** Phase où la modélisation du calibre est prévue. */
  modelingPhase: DevelopmentPhase
}

/**
 * Disponibilité d'un calibre dans l'Atelier :
 *  - disponible     : modélisé et utilisable ;
 *  - en-preparation : prochain calibre à développer ;
 *  - verrouille     : attend la validation du calibre précédent.
 */
export type CalibreStatus = 'disponible' | 'en-preparation' | 'verrouille'

/** Étape de travail sur un calibre (cf. CLAUDE.md §5.1 et §6). */
export interface WorkshopStep {
  id: string
  title: string
  description: string
  phase: DevelopmentPhase
}
