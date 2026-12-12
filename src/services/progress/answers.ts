import { useSyncExternalStore } from 'react'

/**
 * Réponses données aux questions de l'Académie et des Chroniques.
 *
 * Clés :
 * - `lecon:<parcours>/<leçon>:<question>` (exercices de fin de leçon) ;
 * - `eval:<parcours>:<niveau>:<question>` (évaluation progressive) ;
 * - `enquete:<enquête>:<étape>` (question d'une étape d'enquête).
 *
 * Le magasin est en mémoire ; `setPersistence` lui branche un support durable.
 */
export type Answers = Readonly<Record<string, number>>

export interface AnswersPersistence {
  load: () => Promise<Record<string, number>>
  put: (key: string, choice: number) => Promise<void>
  remove: (keys: readonly string[]) => Promise<void>
}

let answers: Answers = {}
const listeners = new Set<() => void>()
let persistence: AnswersPersistence | null = null

function emit() {
  for (const l of listeners) l()
}

function commit(next: Answers) {
  answers = next
  emit()
}

export function subscribeAnswers(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function getAnswers(): Answers {
  return answers
}

export function recordAnswer(key: string, choice: number): void {
  if (answers[key] !== undefined) return
  commit({ ...answers, [key]: choice })
  persistence?.put(key, choice).catch(() => undefined)
}

/** Efface les réponses dont la clé commence par `prefix` (recommencer un niveau, une enquête). */
export function clearAnswers(prefix: string): void {
  const removed = Object.keys(answers).filter((k) => k.startsWith(prefix))
  commit(Object.fromEntries(Object.entries(answers).filter(([k]) => !k.startsWith(prefix))))
  persistence?.remove(removed).catch(() => undefined)
}

/**
 * Branche un support durable : les réponses enregistrées sont chargées puis fusionnées
 * avec celles déjà données pendant la session.
 */
export async function setPersistence(p: AnswersPersistence | null): Promise<void> {
  persistence = p
  if (!p) return
  const stored = await p.load()
  // Réponses données avant la fin du chargement : enregistrées à leur tour.
  const pending = Object.entries(answers).filter(([k]) => stored[k] === undefined)
  answers = { ...stored, ...answers }
  emit()
  await Promise.all(pending.map(([k, v]) => p.put(k, v)))
}

/** Remplace toutes les réponses (restauration d'une sauvegarde déjà écrite dans la base). */
export function replaceAnswers(next: Record<string, number>): void {
  commit({ ...next })
}

export function useAnswers(): Answers {
  return useSyncExternalStore(subscribeAnswers, getAnswers, getAnswers)
}

export const lessonKey = (parcoursId: string, lessonId: string, questionId: string) => `lecon:${parcoursId}/${lessonId}:${questionId}`
export const evaluationPrefix = (parcoursId: string, level: number) => `eval:${parcoursId}:${level}:`
export const evaluationKey = (parcoursId: string, level: number, questionId: string) =>
  `${evaluationPrefix(parcoursId, level)}${questionId}`
export const investigationPrefix = (investigationId: string) => `enquete:${investigationId}:`
export const investigationKey = (investigationId: string, stepId: string) => `${investigationPrefix(investigationId)}${stepId}`
