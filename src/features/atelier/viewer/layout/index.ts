import type { MovementLayout } from './types'
import { UNITAS_6497_LAYOUT } from './unitas6497'

const LAYOUTS: Record<string, MovementLayout> = {
  'unitas-6497': UNITAS_6497_LAYOUT,
}

/** Implantation 3D d'un mouvement, si elle existe. */
export function getMovementLayout(movementId: string): MovementLayout | undefined {
  return LAYOUTS[movementId]
}
