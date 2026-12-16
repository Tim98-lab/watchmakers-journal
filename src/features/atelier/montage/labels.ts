import type { AssemblyLevel } from '../../../simulation/assembly/engine'
import type { MovementDefinition } from '../../../simulation/types'
import type { View } from '../viewer/controls'
import type { MovementLayout } from '../viewer/layout/types'
import { highlightSet } from '../viewer/selection'

export const LEVEL_LABEL: Record<AssemblyLevel, string> = { apprenti: 'Apprenti', compagnon: 'Compagnon' }

export const LEVEL_HELP: Record<AssemblyLevel, string> = {
  apprenti: 'Un emplacement s’éclaire dans le mouvement. À vous de trouver sa pièce, parmi trois.',
  compagnon: 'Toutes les pièces de l’étape sont mélangées. À vous de trouver un ordre qui tienne.',
}

/** Côté où se pose la pièce : celui que la scène 3D doit présenter. */
export function sideOf(movement: MovementDefinition, layout: MovementLayout, id: string): View {
  const group = highlightSet(movement, id)
  const layer = layout.parts.find((p) => group.has(p.id) && p.layer !== 0)?.layer ?? 1
  return layer < 0 ? 'cadran' : 'ponts'
}

/** Pièces à afficher : chacune avec celles de son sous-ensemble. */
export function withGroups(movement: MovementDefinition, ids: readonly string[]): Set<string> {
  return new Set(ids.flatMap((id) => [...highlightSet(movement, id)]))
}
