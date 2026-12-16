import type { Clue, Outcome, PuzzleAnswer, PuzzleSpec } from './types'

export interface CheckResult {
  correct: boolean
  /** Conclusion retenue, pour une énigme de preuve. */
  outcome?: Outcome
  /** Ce qui ne va pas dans une réponse fausse, sans donner la solution. */
  feedback?: string
}

type Evidence = Extract<PuzzleSpec, { kind: 'evidence' }>

const plural = (n: number, one: string, many: string) => `${n} ${n > 1 ? many : one}`

/** Indices qui peuvent répondre à l'une des questions d'une énigme de preuve. */
export function relevantClues(spec: Evidence, clues: readonly Clue[]): Clue[] {
  const tags = new Set(spec.requiredTags.flat())
  return clues.filter((c) => c.tags.some((t) => tags.has(t)))
}

/** Rangs des questions qu'aucun des indices donnés n'établit. */
export function openQuestions(spec: Evidence, chosen: readonly Clue[]): number[] {
  const tags = new Set(chosen.flatMap((c) => c.tags))
  return spec.requiredTags.flatMap((group, i) => (group.some((t) => tags.has(t)) ? [] : [i]))
}

/**
 * Vérifie une réponse. Fonction pure : la solution de chaque énigme
 * est contrôlée par la validation de l'enquête et par les tests.
 *
 * `clues` : tous les indices de l'enquête ; `owned` : ceux que le joueur possède
 * (une preuve doit provenir du carnet).
 */
export function checkAnswer(spec: PuzzleSpec, answer: PuzzleAnswer, clues: readonly Clue[], owned: readonly string[]): CheckResult {
  switch (spec.kind) {
    case 'choice': {
      if (answer.kind !== 'choice') return { correct: false }
      return answer.index === spec.answer ? { correct: true } : { correct: false, feedback: spec.remarks?.[answer.index] }
    }
    case 'numeric': {
      if (answer.kind !== 'numeric' || !Number.isFinite(answer.value)) return { correct: false }
      const { value } = answer
      if (Math.abs(value - spec.answer) <= spec.tolerance) return { correct: true }
      const trap = spec.traps?.find((t) => Math.abs(value - t.value) < 0.01)
      return { correct: false, feedback: trap?.text ?? (value > spec.answer ? 'Votre résultat est trop grand.' : 'Votre résultat est trop petit.') }
    }
    case 'ordering': {
      if (answer.kind !== 'ordering' || answer.order.length !== spec.answer.length) return { correct: false }
      const placed = spec.answer.findIndex((id, i) => id !== answer.order[i])
      if (placed === -1) return { correct: true }
      if (placed === 0) return { correct: false, feedback: 'La première étape n’est pas la bonne.' }
      return { correct: false, feedback: placed === 1 ? 'La première étape est juste ; la suivante ne l’est pas.' : `Les ${placed} premières étapes sont justes ; la suivante ne l’est pas.` }
    }
    case 'selection': {
      if (answer.kind !== 'selection') return { correct: false }
      const ids = new Set(answer.ids)
      const good = spec.answer.filter((id) => ids.has(id)).length
      if (answer.ids.length !== spec.answer.length || ids.size !== answer.ids.length) return { correct: false, feedback: `Il faut exactement ${spec.answer.length} réponses.` }
      if (good === spec.answer.length) return { correct: true }
      return { correct: false, feedback: good ? `${plural(good, 'de vos choix est juste', 'de vos choix sont justes')}, sur ${spec.answer.length}.` : 'Aucun de ces choix n’est juste.' }
    }
    case 'evidence': {
      if (answer.kind !== 'evidence') return { correct: false }
      const rec = spec.recommendations.find((r) => r.id === answer.recommendation)
      if (!rec) return { correct: false }
      if (answer.clues.length !== spec.count || new Set(answer.clues).size !== spec.count) {
        return { correct: false, feedback: `Choisissez exactement ${spec.count} indices.` }
      }
      if (!answer.clues.every((c) => owned.includes(c))) return { correct: false }
      const missing = openQuestions(spec, clues.filter((c) => answer.clues.includes(c.id)))
      if (missing.length) {
        return { correct: false, feedback: `Aucun de ces indices ne répond à : ${missing.map((i) => `« ${spec.questions[i]} »`).join(' ni à ')}.` }
      }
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