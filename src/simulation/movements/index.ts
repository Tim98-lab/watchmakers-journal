import type { CalibreId } from '../../types/calibre'
import type { ComponentCategory, DefectOrigin, LinkKind, MovementDefinition } from '../types'
import type { InterventionRules, Scenario } from '../engine/types'
import { ETA_2824 } from './eta2824'
import { ETA_2824_RULES, ETA_2824_SCENARIOS } from './eta2824/intervention'
import { UNITAS_6497 } from './unitas6497'
import { UNITAS_6497_RULES, UNITAS_6497_SCENARIOS } from './unitas6497/intervention'
import { VALJOUX_7750 } from './valjoux7750'
import { VALJOUX_7750_RULES, VALJOUX_7750_SCENARIOS } from './valjoux7750/intervention'

/** Mouvements documentés, par calibre du catalogue, ouverts un par un (CLAUDE.md §5.1). */
const MOVEMENTS: Partial<Record<CalibreId, MovementDefinition>> = {
  'unitas-6497': UNITAS_6497,
  'eta-2824-2': ETA_2824,
  'valjoux-7750': VALJOUX_7750,
}

export function getMovement(calibreId: string): MovementDefinition | undefined {
  return MOVEMENTS[calibreId as CalibreId]
}

export interface MovementIntervention {
  rules: InterventionRules
  scenarios: readonly Scenario[]
}

const INTERVENTIONS: Partial<Record<CalibreId, MovementIntervention>> = {
  'unitas-6497': { rules: UNITAS_6497_RULES, scenarios: UNITAS_6497_SCENARIOS },
  'eta-2824-2': { rules: ETA_2824_RULES, scenarios: ETA_2824_SCENARIOS },
  'valjoux-7750': { rules: VALJOUX_7750_RULES, scenarios: VALJOUX_7750_SCENARIOS },
}

/** Règles et cas d'atelier d'un calibre, s'il est ouvert à l'intervention. */
export function getIntervention(calibreId: string): MovementIntervention | undefined {
  return INTERVENTIONS[calibreId as CalibreId]
}

export const CATEGORY_LABEL: Record<ComponentCategory, string> = {
  bati: 'Bâti : platine et ponts',
  moteur: 'Organe moteur',
  rouage: 'Rouage de finissage',
  echappement: 'Échappement',
  reglant: 'Organe réglant',
  remontage: 'Remontage',
  'mise-a-l-heure': 'Mise à l’heure',
  minuterie: 'Minuterie',
  chronographe: 'Chronographe',
  visserie: 'Visserie',
}

export const CATEGORY_ORDER: readonly ComponentCategory[] = [
  'bati',
  'moteur',
  'rouage',
  'echappement',
  'reglant',
  'remontage',
  'mise-a-l-heure',
  'minuterie',
  'chronographe',
  'visserie',
]

export const LINK_LABEL: Record<LinkKind, string> = {
  engrene: 'Engrène avec',
  entraine: 'Entraîne',
  retient: 'Retient',
  commande: 'Agit sur',
  'pivote-dans': 'Pivote dans',
}

export const DEFECT_ORIGIN_LABEL: Record<DefectOrigin, string> = {
  usure: 'usure',
  'panne-prealable': 'panne préexistante',
  'dommage-intervention': 'dommage pendant l’intervention',
}
