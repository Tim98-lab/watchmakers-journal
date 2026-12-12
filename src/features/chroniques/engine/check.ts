import type { Clue, Outcome, PuzzleAnswer, PuzzleSpec } from './types'

export interface CheckResult {
  correct: boolean
  /** Conclusion retenue, pour une énigme de preuve. */
  outcome?: Outcome
  /** Précision donnée au joueur lorsque la réponse est incomplète. */
  feedback?: string
}

const sameSet = (a: readonly string[], b: readonly string[]) =>
  a.length === b.length && new Set(a).size === a.length && a.every((x) => b.includes(x))

/**
 * Vérifie une réponse. Fonction pure : la solution de chaque énigme
 * est contrôlée par la validation de l'enquête et par les tests.
 *
 * `clues` : indices que le joueur possède (une preuve doit provenir du carnet).
 */
export function checkAnswer(spec: PuzzleSpec, answer: PuzzleAnswer, clues: readonly Clue[], owned: readonly string[]): CheckResult {
  if (spec.kind !== answer.kind) return { correct: false }
  switch (spec.kind) {
    case 'choice':
      return { correct: answer.kind === 'choice' && answer.index === spec.answer }
    case 'numeric':
      return { correct: answer.kind === 'numeric' && Number.isFinite(answer.value) && Math.abs(answer.value - spec.answer) <= spec.tolerance }
    case 'ordering':
      return {
        correct: answer.kind === 'ordering' && answer.order.length === spec.answer.length && answer.order.every((id, i) => id === spec.answer[i]),
      }
    case 'selection':
      return { correct: answer.kind === 'selection' && sameSet(answer.ids, spec.answer) }
    case 'evidence': {
      if (answer.kind !== 'evidence') return { correct: false }
      const rec = spec.recommendations.find((r) => r.id === answer.recommendation)
      if (!rec) return { correct: false }
      if (answer.clues.length !== spec.count || new Set(answer.clues).size !== spec.count) {
        return { correct: false, feedback: `Choisissez exactement ${spec.count} indices.` }
      }
      if (!answer.clues.every((c) => owned.includes(c))) return { correct: false }
      const tags = new Set(answer.clues.flatMap((id) => clues.find((c) => c.id === id)?.tags ?? []))
      const covered = spec.requiredTags.every((group) => group.some((t) => tags.has(t)))
      if (!covered) return { correct: false, feedback: 'Ces indices ne suffisent pas à étayer la recommandation.' }
      // Une conclusion étayée est acceptée quelle qu'elle soit : elle termine l'enquête,
      // et le score comme l'épilogue dépendent de sa justesse (score.ts).
      return { correct: true, outcome: rec.outcome }
    }
  }
}

/** Réponse de référence, pour la validation et l'affichage de la solution. */
export function referenceAnswer(spec: PuzzleSpec): PuzzleAnswer {
  switch (spec.kind) {
    case 'choice':
      return { kind: 'choice', index: spec.answer }
    case 'numeric':
      return { kind: 'numeric', value: spec.answer }
    case 'ordering':
      return { kind: 'ordering', order: spec.answer }
    case 'selection':
      return { kind: 'selection', ids: spec.answer }
    case 'evidence':
      return { kind: 'evidence', recommendation: spec.reference.recommendation, clues: spec.reference.clues }
  }
}
