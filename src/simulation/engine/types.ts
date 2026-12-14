/**
 * Types du moteur d'intervention (CLAUDE.md §5.1, §7) : démontage, nettoyage, inspection,
 * lubrification, remontage, réglage et chronocomparateur.
 *
 * Le moteur est indépendant de l'affichage : il ne connaît ni React ni Three.js.
 * Ce n'est pas une simulation physique complète : c'est un modèle à règles, fondé sur
 * les contraintes documentées du calibre et sur des principes horlogers, avec des
 * grandeurs pédagogiques explicitement signalées (voir `model.ts`).
 */

import type { Basis, DefectOrigin, LubricantId } from '../types'

/* ---------- Règles propres à un calibre ---------- */

/** Pièces jouant un rôle particulier dans les règles d'intervention d'un calibre. */
export interface InterventionRules {
  /** Cliquet : sa dépose sous tension libère brutalement le ressort. */
  click: string
  clickSpring: string
  ratchet: string
  /** Ancre : sa dépose sous tension laisse le rouage s'emballer. */
  pallet: string
  escapeWheel: string
  /** Pont de rouage : sa dépose sous tension met les pivots en charge. */
  trainBridge: string
  trainBridgeVictim: string
  /** Barillet complet (organe moteur : ses défauts bloquent le remontage). */
  barrel: { id: string }
  /**
   * Pièces que la source interdit de laver (6497 : barillet ; 2824-2 : roues d'inversion).
   * Elles se remontent telles quelles ou se remplacent par une fourniture prélubrifiée.
   */
  noWash: readonly NoWashRule[]
  /**
   * Pièces dont la dépose, ressort armé, libère le cliquet (le cliquet lui-même, et son
   * ressort quand il se pose après lui). Par défaut : le cliquet seul.
   */
  clickHolders?: readonly string[]
  stem: string
  /** Pièces nécessaires pour remonter le ressort par la tige. */
  windingChain: readonly string[]
  /** Pièces nécessaires pour que le mouvement batte. */
  runningChain: readonly string[]
  /** Vis qui maintiennent un pont : pont non vissé = mouvement qui ne fonctionne pas. */
  bridgeScrews: Readonly<Record<string, string>>
  /** Organe réglant et pièces de réglage. */
  balance: string
  balanceBridge: string
  /** Vis à pas à gauche. */
  leftHandScrews: readonly string[]
  /** Données documentées du balancier, pour le chronocomparateur. */
  timing: {
    /** Période d'oscillation (s) : 2 alternances par période. */
    periodS: number
    /** Angle de levée (°). */
    liftAngleDeg: number
    basis: Basis
  }
  /** Remontage automatique, s'il existe : pièces nécessaires pour armer par la masse. */
  automatic?: { weight: string; chain: readonly string[] }
  /** Tolérances de marche publiées par le fabricant, par exécution (si une source les donne). */
  tolerances?: { basis: Basis; conditions: string; grades: readonly ToleranceGrade[] }
  /** Chronographe, s'il existe : commande par poussoirs et réglages par excentriques. */
  chronograph?: ChronographRules
}

/**
 * Chronographe à pignon oscillant (Valjoux 7750). Les réglages et leurs tolérances viennent
 * de la source ; leurs effets chiffrés sont pédagogiques (voir `model.ts`).
 */
export interface ChronographRules {
  /** Pièces nécessaires pour que le chronographe fonctionne. */
  chain: readonly string[]
  /**
   * Pénétration du pignon oscillant dans la roue de chronographe, en sixièmes de hauteur de
   * dent (h), réglée par un excentrique. Tolérance documentée : de `min` à `max`.
   */
  depth: { eccentric: string; min: number; max: number; basis: Basis }
  /** Sautoir du compteur de minutes : centré entre deux dents, chronographe à zéro. */
  jumper: { eccentric: string; basis: Basis }
}

/** Position de la commande du chronographe. */
export type ChronoMode = 'zero' | 'marche' | 'arret'

export interface ChronoState {
  mode: ChronoMode
  /** Pénétration du pignon oscillant (sixièmes de h). */
  depth: number
  /** Décalage du sautoir du compteur de minutes (crans d'excentrique ; 0 = centré). */
  jumper: number
  /** Le chronographe a été essayé au moins une fois. */
  tested: boolean
}

/**
 * Une exécution (qualité) du calibre et ses tolérances publiées. Un champ absent signifie
 * que la source ne donne pas de valeur chiffrée : rien n'est inventé.
 */
export interface ToleranceGrade {
  id: string
  label: string
  /** Marche moyenne : valeur visée ± écart admis (s/j). */
  meanRate?: { target: number; spread: number }
  /** Écart maximal entre positions (s/j). */
  maxPositionSpread?: number
  /** Isochronisme cadran en haut, de 0 à 24 h (± s/j). */
  isochronism?: number
  /** Repère maximal, cadran en haut à 0 h (ms). */
  maxBeatErrorMs: number
  /** Amplitude maximale, cadran en haut à 0 h (°). */
  maxAmplitude: number
  /** Amplitude minimale, 6 h en haut après 24 h (°). */
  minAmplitude24h: number
  /** Positions réglées. */
  positions: string
  /** Critères renvoyés à un autre référentiel (ex. COSC), sans valeur dans la source. */
  note?: string
}

export interface NoWashRule {
  id: string
  basis: Basis
  /** Code d'erreur au bilan. */
  error: 'barillet-lave' | 'lavage-proscrit'
  /** Explication de l'erreur. */
  text: string
  /** Perte d'amplitude si la pièce lavée est remontée (°). Pédagogique. */
  amplitudeLoss?: number
  amplitudeLabel?: string
  /** La pièce lavée empêche le remontage automatique (message du constat). Pédagogique. */
  preventsAutoWinding?: string
}

/* ---------- Scénarios ---------- */

export interface ScenarioDefect {
  componentId: string
  defectId: string
  origin: Extract<DefectOrigin, 'usure' | 'panne-prealable'>
}

/** Cas d'atelier pédagogique. Toujours fictif : à présenter comme tel. */
export interface Scenario {
  id: string
  title: string
  /** Ce que rapporte le client : symptôme de départ. */
  complaint: string
  summary: string
  /** Ressort armé à la réception. */
  woundOnArrival: boolean
  /** Écart de marche initial (s/j), dû au réglage d'origine. Valeur pédagogique. */
  initialRate: number
  /** Repère initial (ms). Valeur pédagogique. */
  initialBeatError: number
  defects: readonly ScenarioDefect[]
  /** Réglages du chronographe à l'arrivée (par défaut : dans la tolérance). Pédagogique. */
  chrono?: { depth?: number; jumper?: number }
}

/* ---------- État d'une intervention ---------- */

/** État de lubrification d'un point : ancienne huile, sec, ou lubrifiant appliqué. */
export type PointState = 'ancienne' | 'sec' | LubricantId

export interface ActiveDefect {
  id: string
  origin: DefectOrigin
  /** Constaté par l'utilisateur (inspection ou symptôme). */
  discovered: boolean
}

export interface PartState {
  mounted: boolean
  clean: boolean
  /** Lavé alors que la source le proscrit (barillet). */
  washed: boolean
  /** Pièce neuve posée en remplacement. */
  replaced: boolean
  defects: ActiveDefect[]
  /** Par index du point dans `component.lubrication`. */
  lubrication: PointState[]
  /** Huile posée sur une pièce encore sale. */
  contaminated: boolean
}

export type LogKind =
  /** Opération réalisée. */
  | 'operation'
  /** Erreur de manipulation de l'utilisateur. */
  | 'erreur'
  /** Dommage causé pendant l'intervention. */
  | 'dommage'
  /** Constat (défaut découvert, symptôme). */
  | 'constat'
  /** Action refusée : contrainte mécanique. */
  | 'refus'

export interface LogEntry {
  step: number
  kind: LogKind
  text: string
  componentId?: string
}

/** Erreur de l'utilisateur, conservée pour le bilan (certaines ne se voient pas tout de suite). */
export interface UserError {
  step: number
  code:
    | 'depose-sous-tension'
    | 'sens-de-devissage'
    | 'piece-sale-remontee'
    | 'huile-sur-piece-sale'
    | 'mauvais-lubrifiant'
    | 'barillet-lave'
    | 'lavage-proscrit'
    | 'reglage-chronographe'
  componentId: string
  text: string
  /** Signalée immédiatement (événement visible) ou seulement au bilan. */
  visible: boolean
  basis: Basis
}

export interface InterventionState {
  movementId: string
  scenarioId: string
  step: number
  parts: Record<string, PartState>
  /** Ressort-moteur armé. */
  wound: boolean
  /** Crans de raquette depuis la position d'origine (+ = avance). */
  regulatorSteps: number
  /** Crans de correction du porte-piton depuis l'origine. */
  beatSteps: number
  /** Chronographe (calibres qui en ont un). */
  chrono?: ChronoState
  errors: UserError[]
  /** Dommages causés pendant l'intervention (historique, même s'ils ont été réparés). */
  damages: { step: number; componentId: string; defectId: string }[]
  log: LogEntry[]
}

/* ---------- Actions ---------- */

export type UnscrewDirection = 'anti-horaire' | 'horaire'

export type InterventionAction =
  | { type: 'deposer'; componentId: string; direction?: UnscrewDirection }
  | { type: 'poser'; componentId: string }
  | { type: 'nettoyer'; componentId: string }
  | { type: 'inspecter'; componentId: string }
  | { type: 'remplacer'; componentId: string }
  | { type: 'demagnetiser'; componentId: string }
  | { type: 'lubrifier'; componentId: string; point: number; lubricant: LubricantId }
  | { type: 'desarmer' }
  | { type: 'remonter' }
  /** Faire tourner la masse oscillante à la main : contrôle du remontage automatique. */
  | { type: 'masse' }
  | { type: 'raquette'; delta: 1 | -1 }
  | { type: 'porte-piton'; delta: 1 | -1 }
  /** Poussoir A (départ, arrêt) ou B (remise à zéro). */
  | { type: 'poussoir'; button: 'A' | 'B' }
  /** Excentrique de réglage du chronographe, tourné d'un cran. */
  | { type: 'excentrique'; componentId: string; delta: 1 | -1 }

/** Réponse du moteur : nouvel état et entrées de journal produites par l'action. */
export interface ActionResult {
  state: InterventionState
  entries: LogEntry[]
  /** L'action a été refusée (contrainte) : l'état n'a pas changé, hors journal. */
  refused: boolean
}
