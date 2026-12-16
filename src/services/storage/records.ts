import type { AssemblyResults, AssemblyRun } from '../../simulation/assembly/engine'
import type { LibraryDocument } from '../../types/content'
import type { InterventionState } from '../../simulation/engine/types'
import type { AdventureState } from '../../features/chroniques/engine/types'

/** Partie d'une enquête des Chroniques : l'état complet du moteur, clé `adventureId`. */
export type AdventureRecord = AdventureState

/**
 * Enregistrements conservés dans IndexedDB (phase 6). Tout reste sur l'appareil.
 */

/** Intervention de l'Atelier : sauvegarde de la simulation et résumé pour le Journal. */
export interface InterventionRecord {
  id: string
  calibreId: string
  scenarioId: string
  scenarioTitle: string
  startedAt: number
  updatedAt: number
  /** Bilan établi : l'intervention est close. */
  finishedAt: number | null
  state: InterventionState
  /** Résumé figé au bilan (absent tant que l'intervention n'est pas close). */
  summary: InterventionSummary | null
}

export interface InterventionSummary {
  /** Défauts présents à l'arrivée, avec leur sort. */
  findings: { componentName: string; defectLabel: string; origin: string; discovered: boolean; resolved: boolean }[]
  caused: { componentName: string; defectLabel: string; resolved: boolean }[]
  errors: { text: string }[]
  missingParts: string[]
  /** Marche et amplitude simulées à plat (CH), ou null si la montre ne marche pas. */
  rate: number | null
  amplitude: number | null
  /** Note d'atelier sur 100 (barème de jeu). Absente des bilans enregistrés avant son introduction. */
  score?: number
}

/** Note personnelle, éventuellement rattachée à un contenu de l'application. */
export interface NoteRecord {
  id: string
  title: string
  body: string
  /** Adresse dans l'application du contenu concerné, et son intitulé. */
  target?: { path: string; label: string }
  createdAt: number
  updatedAt: number
}

export type FavoriteKind = 'lecon' | 'musee' | 'chronique' | 'document' | 'piece'

export interface FavoriteRecord {
  /** `<kind>:<identifiant>` */
  key: string
  kind: FavoriteKind
  label: string
  path: string
  addedAt: number
}

/**
 * Document PDF importé par l'utilisateur depuis son appareil. Il n'est jamais
 * publié avec l'application : il reste dans la base locale du navigateur.
 */
export interface DocumentRecord {
  id: string
  title: string
  author: string
  year: number | null
  kind: LibraryDocument['kind']
  /** Ouvrage du catalogue dont ce fichier est un exemplaire. */
  catalogId: string | null
  fileName: string
  size: number
  /** Composants du calibre étudié auxquels le document se rapporte. */
  components: string[]
  addedAt: number
  /** Dernière page lue. */
  lastPage: number
}

/** Contenu du fichier, rangé à part pour que les listes ne chargent pas les PDF. */
export interface DocumentFileRecord {
  id: string
  data: ArrayBuffer
}

/** Signet (sans texte) ou annotation (avec texte) sur une page d'un document. */
export interface MarkRecord {
  id: string
  documentId: string
  page: number
  kind: 'signet' | 'annotation'
  text: string
  createdAt: number
}

/** Jeu de montage d'un calibre : étapes réussies, et étape en cours s'il y en a une. */
export interface AssemblyRecord {
  calibreId: string
  updatedAt: number
  results: AssemblyResults
  /** Toutes les étapes du calibre ont été réussies au moins une fois. */
  completed: boolean
  run: AssemblyRun | null
}

/** Calibre étudié : composants dont la fiche a été ouverte. */
export interface StudyRecord {
  calibreId: string
  firstOpenedAt: number
  lastOpenedAt: number
  components: string[]
}
