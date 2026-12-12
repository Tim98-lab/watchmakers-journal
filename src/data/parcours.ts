import type { Lesson, Parcours } from '../types/content'
import { ANATOMIE } from './academie/anatomie'
import { COMPLICATIONS } from './academie/complications'
import { EXPERTISE } from './academie/expertise'
import { REGULATION } from './academie/regulation'
import { TECHNOLOGIES } from './academie/technologies'
import { TRANSMISSION } from './academie/transmission'

/** Les six parcours de l'Académie (CLAUDE.md §5.2), dans l'ordre conseillé. */
export const PARCOURS: readonly Parcours[] = [ANATOMIE, TRANSMISSION, REGULATION, COMPLICATIONS, TECHNOLOGIES, EXPERTISE]

/** Seuil de réussite d'un niveau d'évaluation, qui débloque le niveau suivant. */
export const EVALUATION_PASS_RATIO = 2 / 3

export function getParcours(id: string): Parcours | undefined {
  return PARCOURS.find((p) => p.id === id)
}

export function getLesson(parcours: Parcours, lessonId: string): Lesson | undefined {
  return parcours.lessons.find((l) => l.id === lessonId)
}
