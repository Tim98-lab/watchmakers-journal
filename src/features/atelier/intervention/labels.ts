import type { LogKind, PointState, UserError } from '../../../simulation/engine/types'
import type { DefectOrigin, MovementDefinition } from '../../../simulation/types'

export const ORIGIN_LABEL: Record<DefectOrigin, string> = {
  'panne-prealable': 'Panne préexistante',
  usure: 'Usure',
  'dommage-intervention': 'Dommage pendant l’intervention',
}

export const LOG_KIND_LABEL: Record<LogKind, string> = {
  operation: 'Opération',
  erreur: 'Erreur',
  dommage: 'Dommage',
  constat: 'Constat',
  refus: 'Impossible',
}

export const ERROR_LABEL: Record<UserError['code'], string> = {
  'depose-sous-tension': 'Dépose ressort armé',
  'sens-de-devissage': 'Sens de dévissage',
  'piece-sale-remontee': 'Pièce remontée sale',
  'huile-sur-piece-sale': 'Huile sur pièce sale',
  'mauvais-lubrifiant': 'Lubrifiant inadapté',
  'barillet-lave': 'Barillet lavé',
  'lavage-proscrit': 'Pièce lavée malgré la prescription',
  'reglage-chronographe': 'Chronographe déréglé',
}

export function pointStateLabel(movement: MovementDefinition, state: PointState): string {
  if (state === 'ancienne') return 'Ancienne huile'
  if (state === 'sec') return 'Sec'
  return movement.lubricants.find((l) => l.id === state)?.label ?? state
}

/** Écart signé, en s/j : « +12 s/j », « −4 s/j ». */
export function formatRate(rate: number): string {
  const sign = rate > 0 ? '+' : rate < 0 ? '−' : '±'
  return `${sign}${Math.abs(rate)} s/j`
}
