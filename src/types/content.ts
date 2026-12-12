import type { DevelopmentPhase } from './module'

/* ---------- Académie ---------- */

export interface Parcours {
  id: string
  numeral: string
  title: string
  summary: string
  /** Notions abordées (périmètre du parcours, pas encore les leçons). */
  topics: readonly string[]
}

/* ---------- Chroniques ---------- */

/** Nature d'une enquête : les faits documentés sont toujours distingués de la fiction. */
export type InvestigationNature = 'historique' | 'fiction'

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
}

/* ---------- Musée ---------- */

export interface MuseumCategory {
  id: string
  title: string
  description: string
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
