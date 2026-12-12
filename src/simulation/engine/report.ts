/**
 * Bilan d'intervention : distingue les quatre origines de problème (CLAUDE.md §5.1) et
 * révèle les erreurs qui n'étaient pas signalées sur le moment.
 */

import { getComponent } from '../mechanics/dependencies'
import type { DefectOrigin, MovementDefinition } from '../types'
import { measure, type TimingResult } from './timing'
import type { InterventionRules, InterventionState, Scenario, UserError } from './types'

export interface ReportFinding {
  componentId: string
  componentName: string
  defectLabel: string
  effect: string
  origin: DefectOrigin
  /** Le défaut a été constaté pendant l'intervention. */
  discovered: boolean
  /** Le défaut a disparu (pièce remplacée ou corrigée). */
  resolved: boolean
}

export interface InterventionReport {
  /** Défauts présents à l'arrivée : pannes préexistantes et usure. */
  initial: ReportFinding[]
  /** Dommages causés pendant l'intervention. */
  caused: ReportFinding[]
  /** Erreurs de manipulation (y compris celles qui n'ont pas été signalées). */
  errors: UserError[]
  /** Pièces non remontées. */
  missingParts: string[]
  flat: TimingResult
  vertical: TimingResult
}

export function buildReport(
  movement: MovementDefinition,
  rules: InterventionRules,
  scenario: Scenario,
  state: InterventionState,
): InterventionReport {
  const finding = (componentId: string, defectId: string, origin: DefectOrigin): ReportFinding => {
    const c = getComponent(movement, componentId)
    const def = c?.defects.find((x) => x.id === defectId)
    const current = state.parts[componentId]?.defects.find((x) => x.id === defectId)
    return {
      componentId,
      componentName: c?.name ?? componentId,
      defectLabel: def?.label ?? defectId,
      effect: def?.effect ?? '',
      origin,
      discovered: current?.discovered ?? true,
      resolved: !current,
    }
  }

  const initial = scenario.defects.map((d) => finding(d.componentId, d.defectId, d.origin))
  const caused = state.damages.map((d) => finding(d.componentId, d.defectId, 'dommage-intervention'))
  const missingParts = movement.components
    .filter((c) => !c.partOf && !state.parts[c.id]?.mounted)
    .map((c) => c.name)

  return {
    initial,
    caused,
    errors: state.errors,
    missingParts,
    flat: measure(movement, rules, scenario, state, { position: 'CH' }),
    vertical: measure(movement, rules, scenario, state, { position: 'PB' }),
  }
}
