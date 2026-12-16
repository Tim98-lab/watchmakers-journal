/**
 * Moteur d'enquête des Chroniques : définitions déclaratives et état de partie.
 *
 * Une enquête est une donnée pure (lieux, objets, personnages, indices, énigmes),
 * sans code de rendu. Le moteur (reducer.ts) applique les actions du joueur ;
 * l'affichage ne fait que lire l'état et envoyer des actions.
 *
 * Propriété essentielle : l'état ne fait que croître (indices obtenus, lieux visités,
 * énigmes résolues) et les conditions n'ont pas de négation. Tout ce qui a été
 * débloqué le reste ; une partie ne peut donc jamais entrer dans une impasse
 * si la vérification statique (validate.ts) réussit depuis l'état initial.
 */
import type { Block } from '../../../types/editorial'
import type { InvestigationDocument, MuseumSource } from '../../../types/content'

/** Ce que l'interface affiche pour distinguer les faits de la fiction (CLAUDE.md §5.3). */
export type Nature = 'historique' | 'reconstitution' | 'fiction'

/**
 * Condition de déblocage. Les clés `talked` et `presented` s'écrivent
 * `personnage:sujet` et `personnage:indice`.
 */
export type Condition =
  | { clue: string }
  | { puzzle: string }
  | { visited: string }
  | { examined: string }
  | { talked: string }
  | { presented: string }
  | { flag: string }
  | { all: readonly Condition[] }
  | { any: readonly Condition[] }

/** Conséquence d'une interaction. Les déblocages se déduisent des conditions. */
export type Effect = { giveClue: string } | { setFlag: string }

/** Point d'un décor, en coordonnées du `viewBox` de la scène. */
export type Point = readonly [number, number]

export interface Chapter {
  id: string
  title: string
  /** Le chapitre courant est le dernier dont la condition est remplie. */
  startsWhen?: Condition
}

export interface Location {
  id: string
  name: string
  /** Cartouche affiché à l'arrivée, par exemple « Greenwich, juin 1772 ». */
  caption: string
  nature: Nature
  /** Description courte : ce que le joueur découvre en arrivant. */
  description: string
  /** Position sur la carte, en pourcentage de sa largeur et de sa hauteur. */
  map: { x: number; y: number }
  /** Absente pour le lieu de départ. */
  unlockedBy?: Condition
  /** Texte de transition affiché pendant le trajet. */
  journey?: string
}

export interface Hotspot {
  id: string
  location: string
  label: string
  nature: Nature
  /** Zone tactile dans le décor. */
  shape: readonly Point[]
  requires?: Condition
  examine: readonly Block[]
  effects?: readonly Effect[]
  /** Document du dossier ouvert depuis cet objet. */
  document?: string
  /** Énigme proposée depuis cet objet. */
  puzzle?: string
}

/** Expression du portrait pendant une réplique. */
export type Mood = 'neutre' | 'sourire' | 'surpris' | 'contrarie' | 'pensif'

export interface Line {
  /** Identifiant d'un personnage, ou `vous` pour l'enquêteur, `recit` pour la narration. */
  speaker: string
  text: string
  mood?: Mood
}

export interface Topic {
  id: string
  label: string
  requires?: Condition
  lines: readonly Line[]
  effects?: readonly Effect[]
  puzzle?: string
}

/** Réaction d'un personnage à un indice présenté. */
export interface Reaction {
  clue: string
  /** Sans cette condition, le personnage ne fait pas encore le rapprochement (réponse neutre). */
  requires?: Condition
  lines: readonly Line[]
  effects?: readonly Effect[]
}

export interface Character {
  id: string
  name: string
  dates?: string
  role: string
  nature: 'historique' | 'fiction'
  /** Trait de caractère, pour le carnet. */
  personality: string
  location: string
  present?: Condition
  /** Silhouette dans le décor : zone tactile pour engager la conversation. */
  figure?: readonly Point[]
  topics: readonly Topic[]
  reactions?: readonly Reaction[]
  /** Réponse à un indice sans réaction prévue. */
  noReaction: readonly Line[]
}

export interface Clue {
  id: string
  title: string
  text: string
  nature: Nature
  /** Catégories utilisées par les énigmes de preuve (fiabilité, coût…). */
  tags: readonly string[]
  /** Indices des sources de l'enquête qui établissent ce fait. */
  src?: readonly number[]
}

export interface Hypothesis {
  id: string
  question: string
  openedBy?: Condition
  resolvedBy: Condition
  /** Réponse affichée dans le carnet une fois l'hypothèse résolue. */
  answer: string
}

/* ---------- Énigmes ---------- */

export interface Option {
  id: string
  label: string
}

export type PuzzleSpec =
  | {
      kind: 'choice'
      choices: readonly string[]
      answer: number
      /** Ce qui cloche dans un mauvais choix (clé : son rang), affiché après l'erreur. */
      remarks?: Readonly<Record<number, string>>
    }
  | {
      kind: 'numeric'
      answer: number
      tolerance: number
      unit?: string
      /** Erreurs de calcul courantes, et l'étape oubliée qu'elles révèlent. */
      traps?: readonly { value: number; text: string }[]
    }
  | { kind: 'ordering'; items: readonly Option[]; answer: readonly string[] }
  | { kind: 'selection'; options: readonly Option[]; answer: readonly string[] }
  | {
      kind: 'evidence'
      recommendations: readonly (Option & { outcome: Outcome; explanation: string })[]
      /** Questions auxquelles la conclusion doit répondre, une par groupe d'étiquettes. */
      questions: readonly string[]
      /** Étiquettes que les indices choisis doivent couvrir. */
      requiredTags: readonly (readonly string[])[]
      count: number
      /** Solution de référence, vérifiée par la validation. */
      reference: { recommendation: string; clues: readonly string[] }
    }

export type Outcome = 'juste' | 'partielle' | 'erronee'

export type PuzzleAnswer =
  | { kind: 'choice'; index: number }
  | { kind: 'numeric'; value: number }
  | { kind: 'ordering'; order: readonly string[] }
  | { kind: 'selection'; ids: readonly string[] }
  | { kind: 'evidence'; recommendation: string; clues: readonly string[] }

export interface Puzzle {
  id: string
  number: number
  title: string
  difficulty: 1 | 2 | 3
  /** Type d'énigme, pour l'affichage (logique, calcul, observation…). */
  category: string
  nature: Nature
  location: string
  /** L'énigme est découverte quand ce lieu est visité et la condition remplie. */
  requires?: Condition
  /** Contexte narratif. */
  context: string
  statement: readonly Block[]
  spec: PuzzleSpec
  explanation: readonly Block[]
  hints: readonly [string, string, string]
  /** Indices du carnet utiles ici, proposés à la relecture sans quitter l'énigme. */
  refs?: readonly string[]
  /** Effets appliqués à la résolution (ou à la consultation de la solution). */
  effects?: readonly Effect[]
  /** Énigme facultative : n'est pas exigée pour terminer. */
  optional?: boolean
}

export interface Epilogue {
  outcome: Outcome
  title: string
  blocks: readonly Block[]
}

export interface Adventure {
  id: string
  title: string
  start: string
  intro: readonly Block[]
  chapters: readonly Chapter[]
  locations: readonly Location[]
  hotspots: readonly Hotspot[]
  characters: readonly Character[]
  clues: readonly Clue[]
  hypotheses: readonly Hypothesis[]
  puzzles: readonly Puzzle[]
  documents: readonly InvestigationDocument[]
  /** Énigme finale : sa résolution termine l'enquête. */
  finale: string
  epilogues: readonly Epilogue[]
  /** Suite historique, affichée quelle que soit la conclusion. */
  history: readonly Block[]
  sources: readonly MuseumSource[]
}

/* ---------- État ---------- */

export interface PuzzleRecord {
  solved: boolean
  /** Erreurs avant la résolution. */
  wrong: number
  hints: 0 | 1 | 2 | 3
  /** Solution consultée après les trois aides. */
  revealed: boolean
  outcome?: Outcome
}

export const STATE_SCHEMA = 1

export interface AdventureState {
  schema: typeof STATE_SCHEMA
  adventureId: string
  location: string
  visited: readonly string[]
  examined: readonly string[]
  talked: readonly string[]
  presented: readonly string[]
  clues: readonly string[]
  flags: readonly string[]
  puzzles: Readonly<Record<string, PuzzleRecord>>
  startedAt: number
  updatedAt: number
  finishedAt?: number
}

export type AdventureAction =
  | { type: 'travel'; location: string }
  | { type: 'examine'; hotspot: string }
  | { type: 'talk'; character: string; topic: string }
  | { type: 'present'; character: string; clue: string }
  | { type: 'attempt'; puzzle: string; answer: PuzzleAnswer }
  | { type: 'hint'; puzzle: string }
  | { type: 'reveal'; puzzle: string }

export type AdventureEvent =
  | { kind: 'clue'; id: string }
  | { kind: 'location'; id: string }
  | { kind: 'puzzle'; id: string }
  | { kind: 'hypothesis'; id: string; status: 'ouverte' | 'resolue' }
  | { kind: 'chapter'; id: string }
  | { kind: 'solved'; id: string }
  | { kind: 'wrong'; id: string }
  | { kind: 'finished'; outcome: Outcome }

export interface ActionResult {
  state: AdventureState
  events: readonly AdventureEvent[]
  /** Motif du refus ; l'état est alors inchangé. */
  refused?: string
  /** Répliques à afficher (dialogue, réaction à un indice). */
  lines?: readonly Line[]
  /** Précision donnée après une réponse incomplète. */
  feedback?: string
}
