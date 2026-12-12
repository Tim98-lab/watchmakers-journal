import type { InterventionState } from '../../simulation/engine/types'

export interface OperationCounts {
  /** Opérations acceptées par le moteur (déposes, poses, nettoyages, lubrifications, réglages…). */
  operations: number
  cleaned: number
  lubricated: number
  replaced: number
}

const EMPTY: OperationCounts = { operations: 0, cleaned: 0, lubricated: 0, replaced: 0 }

/** Bilan chiffré des opérations d'une intervention, tiré de son état sauvegardé. */
export function countOperations(state: InterventionState): OperationCounts {
  const parts = Object.values(state.parts)
  return {
    operations: state.log.filter((e) => e.kind === 'operation').length,
    cleaned: parts.filter((p) => p.clean).length,
    lubricated: parts.reduce((n, p) => n + p.lubrication.filter((l) => l !== 'ancienne' && l !== 'sec').length, 0),
    replaced: parts.filter((p) => p.replaced).length,
  }
}

export function sumOperations(states: readonly InterventionState[]): OperationCounts {
  return states.map(countOperations).reduce(
    (a, b) => ({
      operations: a.operations + b.operations,
      cleaned: a.cleaned + b.cleaned,
      lubricated: a.lubricated + b.lubricated,
      replaced: a.replaced + b.replaced,
    }),
    EMPTY,
  )
}
