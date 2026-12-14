/**
 * Bilan d'intervention : distingue les quatre origines de problème (CLAUDE.md §5.1) et
 * révèle les erreurs qui n'étaient pas signalées sur le moment.
 */

import { getComponent } from '../mechanics/dependencies'
import type { DefectOrigin, MovementDefinition } from '../types'
import { NOMINAL_CHRONO, depthInTolerance } from './chronograph'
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

  const chrono = chronoAdjustments(movement, rules, scenario, state)
  const initial = [...scenario.defects.map((d) => finding(d.componentId, d.defectId, d.origin)), ...chrono.initial]
  const caused = state.damages.map((d) => finding(d.componentId, d.defectId, 'dommage-intervention'))
  const missingParts = movement.components
    .filter((c) => !c.partOf && !state.parts[c.id]?.mounted)
    .map((c) => c.name)

  return {
    initial,
    caused,
    errors: [...state.errors, ...chrono.errors],
    missingParts,
    flat: measure(movement, rules, scenario, state, { position: 'CH' }),
    vertical: measure(movement, rules, scenario, state, { position: 'PB' }),
  }
}

/**
 * Réglages du chronographe au bilan. Un réglage hors tolérance à l'arrivée est un défaut
 * d'origine (réglage antérieur), corrigé s'il est revenu dans la tolérance ; un réglage
 * sorti de la tolérance pendant l'intervention est une erreur de l'utilisateur.
 */
function chronoAdjustments(movement: MovementDefinition, rules: InterventionRules, scenario: Scenario, state: InterventionState) {
  const cfg = rules.chronograph
  const s = state.chrono
  const initial: ReportFinding[] = []
  const errors: UserError[] = []
  if (!cfg || !s) return { initial, errors }
  const name = (id: string) => getComponent(movement, id)?.name ?? id
  const items = [
    {
      eccentric: cfg.depth.eccentric,
      basis: cfg.depth.basis,
      label: 'Pénétration du pignon oscillant hors tolérance',
      effect: 'Trotteuse du chronographe qui saute (trop peu) ou amplitude qui chute chronographe en marche (trop)',
      ok: (v: number) => depthInTolerance(cfg, v),
      start: scenario.chrono?.depth ?? NOMINAL_CHRONO.depth,
      now: s.depth,
    },
    {
      eccentric: cfg.jumper.eccentric,
      basis: cfg.jumper.basis,
      label: 'Sautoir du compteur de minutes décentré',
      effect: 'Aiguille du compteur hors de ses traits, sauts incertains',
      ok: (v: number) => v === 0,
      start: scenario.chrono?.jumper ?? NOMINAL_CHRONO.jumper,
      now: s.jumper,
    },
  ]
  for (const it of items) {
    if (!it.ok(it.start)) {
      initial.push({
        componentId: it.eccentric,
        componentName: name(it.eccentric),
        defectLabel: it.label,
        effect: it.effect,
        origin: 'panne-prealable',
        discovered: s.tested,
        resolved: it.ok(it.now),
      })
    } else if (!it.ok(it.now)) {
      errors.push({
        step: state.step,
        code: 'reglage-chronographe',
        componentId: it.eccentric,
        text: `${name(it.eccentric)} : réglage sorti de la tolérance pendant l’intervention (${it.label.toLowerCase()}).`,
        visible: false,
        basis: it.basis,
      })
    }
  }
  return { initial, errors }
}