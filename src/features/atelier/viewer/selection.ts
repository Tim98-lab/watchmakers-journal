import type { MovementDefinition } from '../../../simulation/types'

/** Pièce et pièces de son sous-ensemble, pour l'éclairage de la sélection. */
export function highlightSet(movement: MovementDefinition, selected: string | null): Set<string> {
  if (!selected) return new Set()
  return new Set([selected, ...movement.components.filter((c) => c.partOf === selected).map((c) => c.id)])
}
