/**
 * Modèle de données des mouvements horlogers (CLAUDE.md §5.1 et §6).
 *
 * Ce module est indépendant de l'affichage (ni React, ni Three.js) : il décrit les
 * composants, leurs relations et leurs contraintes. Chaque information porte sa base
 * documentaire (`basis`) pour distinguer ce qui vient d'une source technique de ce qui
 * relève d'un principe horloger général ou d'une déduction.
 */

/** Base documentaire d'une information. */
export type Basis =
  /** Source technique identifiée (voir `sources` du mouvement). */
  | { kind: 'source'; sourceId: string; detail?: string }
  /** Principe horloger général (fonctionnement standard d'un organe). */
  | { kind: 'principe' }
  /** Déduction à partir de la nomenclature ou des schémas : à confirmer. */
  | { kind: 'deduction'; note: string }

export interface SourceRef {
  id: string
  title: string
  /** Forme courte pour les étiquettes de provenance (ex. « CT 6497-1 »). */
  shortTitle: string
  publisher: string
  date?: string
  url?: string
  /** Ce que la source permet d'établir, et ses limites d'usage. */
  usage: string
}

export type ComponentCategory =
  | 'bati'
  | 'moteur'
  | 'rouage'
  | 'echappement'
  | 'reglant'
  | 'remontage'
  | 'mise-a-l-heure'
  | 'minuterie'
  | 'chronographe'
  | 'visserie'

/** Lubrifiants tels que désignés par la communication technique ETA. */
export type LubricantId = 'huile-fine' | 'huile-epaisse' | 'graisse' | 'huile-levees'

export interface Lubricant {
  id: LubricantId
  label: string
  /** Produits cités par la source, dans l'ordre de la source. */
  products: readonly string[]
}

export interface LubricationPoint {
  location: string
  lubricant: LubricantId
  /** Quantité particulière indiquée par la source (ex. « très faible quantité »). */
  quantity?: string
  basis: Basis
}

export type LinkKind = 'engrene' | 'entraine' | 'retient' | 'commande' | 'pivote-dans'

export interface MechanicalLink {
  kind: LinkKind
  target: string
  note?: string
  basis: Basis
}

/** Origine d'un défaut (CLAUDE.md §5.1). */
export type DefectOrigin = 'usure' | 'panne-prealable' | 'dommage-intervention'

export interface PotentialDefect {
  id: string
  label: string
  /** Conséquence observable sur le fonctionnement. */
  effect: string
  origins: readonly DefectOrigin[]
}

export interface ScrewSpec {
  /** Couple minimum pour dévisser (ML), en N·cm. */
  minLooseningTorqueNcm: number
  leftHandThread?: boolean
  basis: Basis
}

export interface MovementComponent {
  /** Identifiant unique et stable. */
  id: string
  /** Numéro de fourniture ETA (« No » de la liste des fournitures). */
  ref: string
  name: string
  category: ComponentCategory
  quantity: number
  function: string
  description: string
  /**
   * Pièces qui doivent déjà être en place dans le mouvement pour monter celle-ci.
   * Inversement, une pièce ne peut être déposée tant qu'une pièce montée en dépend.
   */
  requires: readonly string[]
  /**
   * Sous-ensemble auquel la pièce appartient (pièce préassemblée hors du mouvement,
   * ex. raquette sur le pont de balancier). Elle suit son parent au montage et au démontage.
   */
  partOf?: string
  links: readonly MechanicalLink[]
  disassembly: readonly string[]
  assembly: readonly string[]
  lubrication: readonly LubricationPoint[]
  defects: readonly PotentialDefect[]
  screw?: ScrewSpec
  basis: Basis
}

/** Caractéristique technique chiffrée ou qualitative, toujours sourcée. */
export interface MovementSpec {
  label: string
  value: string
  basis: Basis
}

export interface MovementDefinition {
  id: string
  name: string
  /** Variante précise documentée (ex. ETA 6497-1). */
  variant: string
  specs: readonly MovementSpec[]
  components: readonly MovementComponent[]
  /** Ordre d'assemblage de référence (identifiants de composants principaux). */
  referenceAssemblyOrder: readonly string[]
  /** D'où vient cet ordre, et comment il a été ajusté. */
  assemblyNote: string
  /** Provenance des désignations de lubrifiants. */
  lubricantNote: string
  sources: readonly SourceRef[]
  lubricants: readonly Lubricant[]
}

/**
 * État de fonctionnement d'un composant pendant une intervention (CLAUDE.md §5.1).
 * Utilisé par le moteur de simulation (phase 4).
 */
export type ComponentCondition =
  | 'bon'
  | 'use'
  | 'defaut-prealable'
  | 'endommage-intervention'
