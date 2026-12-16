import { INVESTIGATIONS } from '../../data/chroniques'
import { CALIBRES } from '../../data/calibres'
import { PARCOURS } from '../../data/parcours'
import { ISO_3159_RATE, starsFor } from '../../simulation/engine/progress'
import type { Answers } from '../progress/answers'
import { investigationDone, lessonDone, levelResult } from '../progress/derive'
import type { AdventureRecord, AssemblyRecord, DocumentRecord, FavoriteRecord, InterventionRecord, NoteRecord, StudyRecord } from '../storage/records'

/** Tout ce que le Journal sait de l'utilisateur, lu dans la base locale. */
export interface JournalSnapshot {
  answers: Answers
  interventions: readonly InterventionRecord[]
  notes: readonly NoteRecord[]
  favorites: readonly FavoriteRecord[]
  documents: readonly DocumentRecord[]
  study: readonly StudyRecord[]
  /** Parties des aventures des Chroniques. */
  adventures: readonly AdventureRecord[]
  /** Jeu de montage des calibres. */
  assemblies: readonly AssemblyRecord[]
}

/** Une enquête est conclue par sa fiche (questions) ou par son aventure jouée jusqu'au bout. */
export function investigationConcluded(s: JournalSnapshot, investigation: (typeof INVESTIGATIONS)[number]): boolean {
  return investigationDone(investigation, s.answers) || s.adventures.some((a) => a.adventureId === investigation.id && a.finishedAt !== undefined)
}

const finishedAdventures = (s: JournalSnapshot) => s.adventures.filter((a) => a.finishedAt !== undefined)

export interface Achievement {
  id: string
  title: string
  description: string
  test: (s: JournalSnapshot) => boolean
}

const ISO_3159 = ISO_3159_RATE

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
    test: (s) => INVESTIGATIONS.some((i) => investigationConcluded(s, i)),
  },
  {
    id: 'chroniques',
    title: 'Chroniqueur',
    description: 'Conclure les cinq enquêtes.',
    test: (s) => INVESTIGATIONS.every((i) => investigationConcluded(s, i)),
  },
  {
    id: 'aventure-sans-aide',
    title: 'Esprit de déduction',
    description: 'Terminer une aventure des Chroniques sans consulter aucune aide ni révéler aucune solution.',
    test: (s) =>
      finishedAdventures(s).some((a) => Object.values(a.puzzles).every((p) => p.hints === 0 && !p.revealed)),
  },
  {
    id: 'premier-montage',
    title: 'Premier montage',
    description: 'Assembler un calibre entier, pièce par pièce.',
    test: (s) => s.assemblies.some((a) => a.completed),
  },
  {
    id: 'trois-calibres',
    title: 'Monteur accompli',
    description: 'Assembler les trois calibres de l’Atelier.',
    test: (s) => CALIBRES.every((c) => s.assemblies.some((a) => a.calibreId === c.id && a.completed)),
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
    id: 'trois-etoiles',
    title: 'Maître horloger',
    description: 'Obtenir trois étoiles (90 points sur 100) à la note d’atelier d’une intervention.',
    test: (s) => finished(s).some((i) => starsFor(i.summary!.score ?? 0) === 3),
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
