import { EVALUATION_PASS_RATIO } from '../../data/parcours'
import type { Investigation, Lesson, Parcours } from '../../types/content'
import { evaluationKey, investigationKey, lessonKey, type Answers } from './answers'

/** Une leçon est faite quand toutes ses questions d'exercice ont reçu une réponse. */
export function lessonDone(parcours: Parcours, lesson: Lesson, answers: Answers): boolean {
  return lesson.exercise.every((q) => answers[lessonKey(parcours.id, lesson.id, q.id)] !== undefined)
}

export interface LevelResult {
  answered: number
  correct: number
  total: number
  /** Toutes les questions ont une réponse. */
  complete: boolean
  passed: boolean
}

export function levelResult(parcours: Parcours, level: number, answers: Answers): LevelResult {
  const lvl = parcours.evaluation.find((l) => l.level === level)
  const questions = lvl?.questions ?? []
  let answered = 0
  let correct = 0
  for (const q of questions) {
    const a = answers[evaluationKey(parcours.id, level, q.id)]
    if (a !== undefined) {
      answered++
      if (a === q.answer) correct++
    }
  }
  const total = questions.length
  const complete = total > 0 && answered === total
  return { answered, correct, total, complete, passed: complete && correct / total >= EVALUATION_PASS_RATIO - 1e-9 }
}

/** Le niveau 1 est toujours ouvert ; chaque niveau réussi ouvre le suivant. */
export function levelUnlocked(parcours: Parcours, level: number, answers: Answers): boolean {
  return level <= 1 || levelResult(parcours, level - 1, answers).passed
}

export interface ParcoursProgress {
  lessonsDone: number
  lessonsTotal: number
  levelsPassed: number
  levelsTotal: number
}

export function parcoursProgress(parcours: Parcours, answers: Answers): ParcoursProgress {
  return {
    lessonsDone: parcours.lessons.filter((l) => lessonDone(parcours, l, answers)).length,
    lessonsTotal: parcours.lessons.length,
    levelsPassed: parcours.evaluation.filter((l) => levelResult(parcours, l.level, answers).passed).length,
    levelsTotal: parcours.evaluation.length,
  }
}

/**
 * Nombre d'étapes ouvertes d'une enquête : une étape avec question bloque les suivantes
 * tant qu'elle n'a pas reçu de réponse. Égal au nombre d'étapes quand tout est ouvert.
 */
export function openSteps(investigation: Investigation, answers: Answers): number {
  let open = 0
  for (const step of investigation.steps) {
    open++
    if (step.question && answers[investigationKey(investigation.id, step.id)] === undefined) break
  }
  return open
}

export function investigationDone(investigation: Investigation, answers: Answers): boolean {
  const last = investigation.steps[investigation.steps.length - 1]
  return (
    openSteps(investigation, answers) === investigation.steps.length &&
    (!last?.question || answers[investigationKey(investigation.id, last.id)] !== undefined)
  )
}
