/** Identifiants des six modules principaux (cf. Claude.md §5). */
export type ModuleId = 'atelier' | 'academie' | 'chroniques' | 'musee' | 'bibliotheque' | 'journal'

/** Phase de développement (cf. Claude.md §11). */
export type DevelopmentPhase = 1 | 2 | 3 | 4 | 5 | 6 | 7

export interface AppModule {
  id: ModuleId
  /** Segment d'URL (#/atelier…). */
  path: string
  /** Numéro d'ordre en chiffres romains, façon planche de traité. */
  numeral: string
  title: string
  /** Libellé court pour la barre d'onglets. */
  shortTitle: string
  tagline: string
  description: string
  /** Fonctionnalités prévues, telles qu'annoncées dans le cahier des charges. */
  plannedFeatures: readonly string[]
  /** Phase où l'interface (navigation, structure) du module sera livrée. */
  interfacePhase: DevelopmentPhase
  /** Phase où les fonctionnalités principales deviendront opérationnelles. */
  featuresPhase: DevelopmentPhase
}
