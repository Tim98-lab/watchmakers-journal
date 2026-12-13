import type { SfxId } from '../../../services/audio'
import type { InterventionAction, LogEntry } from '../../../simulation/engine/types'
import { getComponent } from '../../../simulation/mechanics/dependencies'
import type { MovementDefinition } from '../../../simulation/types'

/**
 * Bruitage d'un geste à l'établi, d'après ce que le moteur en a fait : un dommage ou une
 * erreur l'emportent sur l'opération réussie ; un refus reste discret.
 */
export function benchSound(movement: MovementDefinition, actions: readonly InterventionAction[], entries: readonly LogEntry[]): SfxId | null {
  const kinds = new Set(entries.map((e) => e.kind))
  if (kinds.has('dommage')) return 'damage'
  if (kinds.has('erreur')) return 'error'
  if (!kinds.has('operation')) return kinds.size ? 'wrong' : null
  const a = actions[0]
  if (!a) return null
  const isScrew = 'componentId' in a && !!getComponent(movement, a.componentId)?.screw
  switch (a.type) {
    case 'deposer':
      return isScrew ? 'screw' : 'remove'
    case 'poser':
      return isScrew ? 'screw' : 'place'
    case 'remplacer':
      return 'place'
    case 'nettoyer':
      return 'wash'
    case 'lubrifier':
      return 'oil'
    case 'remonter':
    case 'masse':
      return 'wind'
    case 'desarmer':
      return 'release'
    case 'inspecter':
      return 'inspect'
    default:
      return 'tap'
  }
}
