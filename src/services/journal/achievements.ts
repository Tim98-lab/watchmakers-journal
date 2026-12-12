import { INVESTIGATIONS } from '../../data/chroniques'
import { PARCOURS } from '../../data/parcours'
import type { Answers } from '../progress/answers'
import { investigationDone, lessonDone, levelResult } from '../progress/derive'
import type { DocumentRecord, FavoriteRecord, InterventionRecord, NoteRecord, StudyRecord } from '../storage/records'

/** Tout ce que le Journal sait de l'utilisateur, lu dans la base locale. */
export interface JournalSnapshot {
  answers: Answers
  interventions: readonly InterventionRecord[]
  notes: readonly NoteRecord[]
  favorites: readonly FavoriteRecord[]
  documents: readonly DocumentRecord[]
  study: readonly StudyRecord[]
}

export interface Achievement {
  id: string
  title: string
  description: string
  test: (s: JournalSnapshot) => boolean
}

/** Tolérance de marche moyenne d'un chronomètre-bracelet selon ISO 3159 : −4 à +6 s/j. */
const ISO_3159 = { min: -4, max: 6 }

const finished = (s: JournalSnapshot) => s.interventions.filter((i) => i.finishedAt !== null && i.summary)

/** Une intervention close est « propre » : défauts d'origine traités, aucun dommage ni erreur, rien d'oublié. */
export function isCleanIntervention(i: InterventionRecord): boolean {
  const sum = i.summary
  return (
    !!sum &&
    sum.findings.every((f) => f.resolved) &&
    sum.caused.length === 0 &&
    sum.errors.length === 0 &&
    sum.missingParts.length === 0 &&
    sum.rate !== null
  )
}

/**
 * Succès : chacun se calcule à partir des données réelles du Journal,
 * jamais d'un compteur séparé qui pourrait diverger.
 */
export const ACHIEVEMENTS: readonly Achievement[] = [
  {
    id: 'premiere-lecon',
    title: 'Premier établi',
    description: 'Terminer les exercices d’une leçon.',
    test: (s) => PARCOURS.some((p) => p.lessons.some((l) => lessonDone(p, l, s.answers))),
  },
  {
    id: 'parcours-lu',
    title: 'Parcours complet',
    description: 'Terminer toutes les leçons d’un parcours.',
    test: (s) => PARCOURS.some((p) => p.lessons.every((l) => lessonDone(p, l, s.answers))),
  },
  {
    id: 'niveau-3',
    title: 'Maîtrise',
    description: 'Réussir le niveau III de l’évaluation d’un parcours.',
    test: (s) => PARCOURS.some((p) => levelResult(p, 3, s.answers).passed),
  },
  {
    id: 'academie',
    title: 'Diplôme de l’Académie',
    description: 'Réussir le niveau III des six parcours.',
    test: (s) => PARCOURS.every((p) => levelResult(p, 3, s.answers).passed),
  },
  {
    id: 'premiere-enquete',
    title: 'Enquêteur',
    description: 'Mener une enquête des Chroniques jusqu’à sa conclusion.',
    test: (s) => INVESTIGATIONS.some((i) => investigationDone(i, s.answers)),
  },
  {
    id: 'chroniques',
    title: 'Chroniqueur',
    description: 'Conclure les cinq enquêtes.',
    test: (s) => INVESTIGATIONS.every((i) => investigationDone(i, s.answers)),
  },
  {
    id: 'premiere-revision',
    title: 'Première révision',
    description: 'Établir le bilan d’une intervention dans l’Atelier.',
    test: (s) => finished(s).length > 0,
  },
  {
    id: 'sans-faute',
    title: 'Travail propre',
    description: 'Clore une intervention sans erreur ni dommage, défauts d’origine traités et montre en marche.',
    test: (s) => finished(s).some(isCleanIntervention),
  },
  {
    id: 'chronometrie',
    title: 'Dans les tolérances',
    description: `Clore une intervention avec une marche simulée à plat entre ${ISO_3159.min} et +${ISO_3159.max} s/j (tolérance moyenne ISO 3159).`,
    test: (s) => finished(s).some((i) => i.summary!.rate !== null && i.summary!.rate >= ISO_3159.min && i.summary!.rate <= ISO_3159.max),
  },
  {
    id: 'nomenclature',
    title: 'Œil d’horloger',
    description: 'Ouvrir la fiche de vingt composants d’un calibre.',
    test: (s) => s.study.some((st) => st.components.length >= 20),
  },
  {
    id: 'bibliotheque',
    title: 'Bibliophile',
    description: 'Importer un document dans la Bibliothèque.',
    test: (s) => s.documents.length > 0,
  },
  {
    id: 'carnet',
    title: 'Carnet d’atelier',
    description: 'Écrire cinq notes personnelles.',
    test: (s) => s.notes.length >= 5,
  },
  {
    id: 'collection',
    title: 'Vitrine personnelle',
    description: 'Mettre dix contenus en favoris.',
    test: (s) => s.favorites.length >= 10,
  },
]
