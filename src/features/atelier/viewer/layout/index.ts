import type { MovementLayout } from './types'
import { ETA_2824_LAYOUT } from './eta2824'
import { UNITAS_6497_LAYOUT } from './unitas6497'
import { VALJOUX_7750_LAYOUT } from './valjoux7750'

const LAYOUTS: Record<string, MovementLayout> = {
  'unitas-6497': UNITAS_6497_LAYOUT,
  'eta-2824-2': ETA_2824_LAYOUT,
  'valjoux-7750': VALJOUX_7750_LAYOUT,
}

/** Implantation 3D d'un mouvement, si elle existe. */
export function getMovementLayout(movementId: string): MovementLayout | undefined {
  return LAYOUTS[movementId]
}
