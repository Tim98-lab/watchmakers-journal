import type { Block, Question } from './editorial'
import type { DevelopmentPhase } from './module'

/* ---------- Académie ---------- */

/** Renvoi d'une leçon vers une autre partie de l'application. */
export type LessonLink =
  /** Fiche d'un composant dans la nomenclature d'un calibre. */
  | { kind: 'piece'; calibreId: string; componentId: string; label: string }
  /** Cas d'atelier à traiter sur l'établi. */
  | { kind: 'cas'; calibreId: string; scenarioId: string; label: string }
  | { kind: 'musee'; recordId: string; label: string }
  | { kind: 'chronique'; investigationId: string; label: string }
  | { kind: 'lecon'; parcoursId: string; lessonId: string; label: string }

export interface Lesson {
  id: string
  /** Leçon technique, ou cas pratique (énoncé à résoudre). */
  kind: 'lecon' | 'cas'
  title: string
  summary: string
  blocks: readonly Block[]
  /** Fiche de synthèse : l'essentiel à retenir. */
  keyPoints: readonly string[]
  /** Identifiants du registre des références (data/references.ts). */
  references: readonly string[]
  links?: readonly LessonLink[]
  /** Exercices de fin de leçon. */
  exercise: readonly Question[]
}

/** Niveau de l'évaluation progressive : chaque niveau débloque le suivant. */
export interface EvaluationLevel {
  level: 1 | 2 | 3
  title: string
  questions: readonly Question[]
}

export interface Parcours {
  id: string
  numeral: string
  title: string
  summary: string
  /** Présentation du parcours : ce qu'il suppose et ce qu'il apporte. */
  intro: string
  lessons: readonly Lesson[]
  evaluation: readonly EvaluationLevel[]
}

/* ---------- Chroniques ---------- */

/** Nature d'une enquête : les faits documentés sont toujours distingués de la fiction. */
export type InvestigationNature = 'historique' | 'fiction'

/** Personnage d'une enquête : toujours signalé comme historique ou inventé. */
export interface Character {
  name: string
  dates?: string
  role: string
  nature: InvestigationNature
}

/**
 * Pièce du dossier : document d'archive, photographie récente d'un objet,
 * ou document inventé pour le scénario.
 */
export interface InvestigationDocument {
  id: string
  title: string
  date?: string
  nature: 'archive' | 'photographie' | 'fiction'
  description: string
  image?: MuseumImage
  /** Contenu lisible du document (transcription, relevé, fiche). */
  content?: readonly Block[]
}

/** Étape de l'enquête ; une étape avec question doit être résolue pour ouvrir la suivante. */
export interface InvestigationStep {
  id: string
  title: string
  kind: 'contexte' | 'examen' | 'operation' | 'deduction'
  blocks: readonly Block[]
  /** Documents du dossier à examiner pendant cette étape. */
  documents?: readonly string[]
  question?: Question
  links?: readonly LessonLink[]
}

export interface Investigation {
  id: string
  number: number
  title: string
  subtitle: string
  nature: InvestigationNature
  /** Époque (repère général). */
  period: string
  place: string
  /** Montre ou calibre au cœur de l'enquête. */
  subject: string
  /** Problématique posée au joueur. */
  question: string
  /** Cadre de l'enquête, et ce qui y relève de la fiction. */
  framing: string
  characters: readonly Character[]
  documents: readonly InvestigationDocument[]
  steps: readonly InvestigationStep[]
  conclusion: readonly Block[]
  sources: readonly MuseumSource[]
}

/* ---------- Musée ---------- */

export type MuseumCategoryId =
  | 'poche'
  | 'premiers-bracelets'
  | 'militaires'
  | 'plongee'
  | 'spatiales'
  | 'chronographes'
  | 'electroniques'
  | 'grandes-complications'

export interface MuseumCategory {
  id: MuseumCategoryId
  title: string
  description: string
}

/** Source d'une fiche du musée ; les valeurs y renvoient par leur indice. */
export interface MuseumSource {
  title: string
  publisher: string
  url?: string
  date?: string
}

/** Valeur sourcée : `src` contient les indices des sources de la fiche. */
export interface Sourced {
  value: string
  src: readonly number[]
}

export interface SourcedText {
  text: string
  src: readonly number[]
}

/** Photographie sous licence libre, téléchargée depuis Wikimedia Commons. */
export interface MuseumImage {
  /** Chemin dans public/ (servi à la demande, puis gardé en cache). */
  path: string
  caption: string
  author: string
  license: string
  licenseUrl?: string
  /** Page Commons du fichier (auteur, licence, original). */
  sourcePage: string
}

/** Ce que désigne la date principale d'une fiche. */
export type MuseumDateKind = 'commercialisation' | 'achèvement' | 'commande' | 'présentation' | 'brevet' | 'mission'

/**
 * Fiche du musée (CLAUDE.md §5.4). Un champ absent signifie qu'aucune source
 * consultée ne l'établit : il n'est jamais complété par supposition.
 */
export interface MuseumRecord {
  id: string
  category: MuseumCategoryId
  name: string
  /** Repère chronologique court, pour les listes. */
  year: string
  manufacture: Sourced
  model?: Sourced
  reference?: Sourced
  date: Sourced & { kind: MuseumDateKind }
  calibre?: Sourced
  movementType?: Sourced
  frequency?: Sourced
  powerReserve?: Sourced
  functions?: Sourced
  location?: Sourced
  innovations: readonly SourcedText[]
  context: readonly SourcedText[]
  anecdotes: readonly SourcedText[]
  sources: readonly MuseumSource[]
  image?: MuseumImage
  /** Points discutés : désaccords entre sources, attributions incertaines. */
  notes: readonly string[]
}

/* ---------- Bibliothèque ---------- */

/**
 * Statut des droits d'un document : rien n'est intégré tant que les conditions
 * de réutilisation de la numérisation ne sont pas vérifiées (CLAUDE.md §5.5).
 */
export type RightsStatus = 'a-verifier' | 'verifie'

export interface LibraryDocument {
  id: string
  author: string
  title: string
  year: number
  kind: 'traité' | 'brevet' | 'dessin technique' | 'catalogue' | 'fiche de calibre'
  rights: RightsStatus
  /** Chemin du PDF dans public/documents, absent tant que les droits ne sont pas vérifiés. */
  file: string | null
}

/* ---------- Journal ---------- */

export interface JournalSection {
  id: string
  title: string
  description: string
  phase: DevelopmentPhase
}
