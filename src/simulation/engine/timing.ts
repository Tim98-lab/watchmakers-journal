/**
 * Chronocomparateur virtuel (CLAUDE.md §7).
 *
 * Calcule marche, amplitude et repère à partir de l'état de l'intervention, selon le
 * modèle pédagogique de `model.ts`. Ces valeurs illustrent des tendances cohérentes ;
 * ce ne sont pas des mesures physiques.
 *
 * L'amplitude affichée suit le principe réel des appareils de mesure : ils ne voient pas
 * le balancier, ils mesurent la durée du bruit de levée et en déduisent l'amplitude à
 * partir de l'angle de levée saisi. Pour un balancier en mouvement harmonique d'amplitude
 * A et de période T, la levée (angle λ centré sur le point mort) dure
 *     t = (T / π) · arcsin(λ / 2A).
 * Un angle de levée mal saisi fausse donc l'amplitude affichée, pas l'amplitude réelle.
 */

import { getComponent } from '../mechanics/dependencies'
import { chronoLosses } from './chronograph'
import type { MovementDefinition } from '../types'
import {
  BEAT_STEP_MS,
  DEFECT_EFFECTS,
  DIRT_SENSITIVE,
  DIRTY_PART_LOSS,
  LUBRICATION_FAULT,
  LUBRICATION_WEIGHT,
  REFERENCE_AMPLITUDE,
  REGULATOR_STEP_RATE,
  STOP_AMPLITUDE,
  VERTICAL_AMPLITUDE_LOSS,
} from './model'
import type { InterventionRules, InterventionState, Scenario } from './types'

/** Positions de contrôle usuelles. */
export type Position = 'CH' | 'CB' | 'PH' | 'PB' | 'PG' | 'PD'

export const POSITION_LABEL: Record<Position, string> = {
  CH: 'Cadran en haut',
  CB: 'Cadran en bas',
  PH: 'Couronne en haut',
  PB: 'Couronne en bas',
  PG: 'Couronne à gauche',
  PD: 'Couronne à droite',
}

export const isVertical = (p: Position) => p !== 'CH' && p !== 'CB'

export interface AmplitudeContribution {
  label: string
  loss: number
}

export interface TimingResult {
  running: boolean
  stopReasons: string[]
  /** Amplitude réelle du modèle (°). */
  amplitude: number
  /** Amplitude affichée par l'appareil avec l'angle de levée saisi (°). */
  displayedAmplitude: number
  /** Durée du bruit de levée (ms), d'où l'appareil déduit l'amplitude. */
  liftDurationMs: number
  /** Marche (s/j, + = avance). */
  rate: number
  /** Repère (ms). */
  beatError: number
  /** Irrégularité de la marche (s/j) : trace dispersée. */
  scatter: number
  /** Ce qui retire de l'amplitude, du plus au moins pénalisant. */
  contributions: AmplitudeContribution[]
}

export interface MeasureOptions {
  position: Position
  /** Angle de levée saisi sur l'appareil (°). Par défaut : valeur documentée. */
  liftAngle?: number
  /** Indice de mesure, pour une dispersion reproductible d'une mesure à l'autre. */
  sample?: number
}

/** Durée de levée (ms) pour une amplitude donnée, selon l'angle de levée réel. */
export function liftDurationMs(amplitude: number, lift: number, period: number): number {
  const ratio = Math.min(1, lift / (2 * amplitude))
  return ((period / Math.PI) * Math.asin(ratio)) * 1000
}

/** Amplitude déduite d'une durée de levée et d'un angle de levée saisi (calcul de l'appareil). */
export function amplitudeFromLift(durationMs: number, liftSetting: number, period: number): number {
  return liftSetting / (2 * Math.sin((Math.PI * (durationMs / 1000)) / period))
}

/** Bruit déterministe dans [-1, 1]. */
function noise(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453
  return (x - Math.floor(x)) * 2 - 1
}

export function measure(
  movement: MovementDefinition,
  rules: InterventionRules,
  scenario: Scenario,
  state: InterventionState,
  options: MeasureOptions,
): TimingResult {
  const { periodS, liftAngleDeg } = rules.timing
  const { position, liftAngle = liftAngleDeg, sample = 0 } = options
  const noWash = new Set(rules.noWash.map((r) => r.id))
  const parts = state.parts
  const mounted = (id: string) => parts[id]?.mounted ?? false
  const stopReasons: string[] = []
  const contributions: AmplitudeContribution[] = []

  /* --- Conditions de fonctionnement --- */
  const missing = rules.runningChain.filter((id) => !mounted(id))
  if (missing.length > 0) {
    stopReasons.push(
      `Mouvement incomplet : ${missing.map((id) => getComponent(movement, id)?.name.toLowerCase() ?? id).join(', ')}.`,
    )
  }
  for (const [bridge, screw] of Object.entries(rules.bridgeScrews)) {
    if (mounted(bridge) && !mounted(screw)) {
      stopReasons.push(`${getComponent(movement, bridge)?.name ?? bridge} non vissé : les mobiles ne sont pas tenus.`)
    }
  }
  if (!state.wound) stopReasons.push('Ressort-moteur désarmé : il faut remonter la montre.')

  /* --- Effets des défauts des pièces montées --- */
  let defectLoss = 0
  let verticalDefectLoss = 0
  let rate = scenarioRate(scenario, state)
  let scatter = 0
  let beatError = Math.abs(scenario.initialBeatError + state.beatSteps * BEAT_STEP_MS)

  for (const c of movement.components) {
    const part = parts[c.id]!
    if (!part.mounted) continue
    for (const defect of part.defects) {
      const effect = DEFECT_EFFECTS[defect.id]
      if (!effect) continue
      const label = c.defects.find((x) => x.id === defect.id)?.label ?? defect.id
      if (effect.stops) stopReasons.push(effect.stops)
      if (effect.amplitudeLoss) {
        defectLoss += effect.amplitudeLoss
        contributions.push({ label: `${c.name} : ${label.toLowerCase()}`, loss: effect.amplitudeLoss })
      }
      if (effect.verticalLoss && isVertical(position)) verticalDefectLoss += effect.verticalLoss
      rate += effect.rate ?? 0
      scatter += effect.rateScatter ?? 0
      beatError += effect.beatError ?? 0
    }
  }

  /* --- Lubrification et propreté --- */
  let lubricationLoss = 0
  let dirtLoss = 0
  // Tous les composants, sous-ensembles compris (ex. amortisseur sur le pont de balancier).
  for (const c of movement.components) {
    const part = parts[c.id]!
    if (!part.mounted) continue
    const weight = LUBRICATION_WEIGHT[c.category]
    c.lubrication.forEach((point, i) => {
      const st = part.lubrication[i]!
      let factor = 0
      if (st === 'sec') factor = LUBRICATION_FAULT.sec
      else if (st === 'ancienne') factor = LUBRICATION_FAULT.ancienne
      else if (part.contaminated) factor = LUBRICATION_FAULT.contamine
      else if (st !== point.lubricant) factor = LUBRICATION_FAULT.mauvais
      lubricationLoss += weight * factor
    })
    if (!c.partOf && !part.clean && !noWash.has(c.id) && DIRT_SENSITIVE.has(c.category)) dirtLoss += DIRTY_PART_LOSS
  }
  if (lubricationLoss > 0) contributions.push({ label: 'Lubrification (points secs, anciens ou inadaptés)', loss: lubricationLoss })
  if (dirtLoss > 0) contributions.push({ label: 'Pièces encrassées', loss: dirtLoss })

  // Pièce lavée malgré la prescription (6497 : barillet privé de la lubrification de son ressort).
  let washedLoss = 0
  for (const rule of rules.noWash) {
    if (!rule.amplitudeLoss || !parts[rule.id]?.mounted || !parts[rule.id]?.washed) continue
    washedLoss += rule.amplitudeLoss
    contributions.push({ label: rule.amplitudeLabel ?? rule.text, loss: rule.amplitudeLoss })
  }

  // Chronographe en marche : charge supplémentaire sur le rouage (7750).
  const chrono = chronoLosses(movement, rules, state)
  const chronoLoss = chrono.reduce((sum, x) => sum + x.loss, 0)
  contributions.push(...chrono)

  const positionLoss = isVertical(position) ? VERTICAL_AMPLITUDE_LOSS + verticalDefectLoss : 0
  if (positionLoss > 0) contributions.push({ label: 'Position verticale', loss: positionLoss })

  const amplitude = Math.max(
    0,
    REFERENCE_AMPLITUDE - defectLoss - lubricationLoss - dirtLoss - washedLoss - chronoLoss - positionLoss,
  )
  if (stopReasons.length === 0 && amplitude <= STOP_AMPLITUDE) {
    stopReasons.push('Amplitude insuffisante : l’échappement ne s’entretient plus.')
  }

  const running = stopReasons.length === 0
  const lift = running ? liftDurationMs(amplitude, liftAngleDeg, periodS) : 0
  rate += scatter * noise(sample + 1)

  return {
    running,
    stopReasons,
    amplitude: running ? Math.round(amplitude) : 0,
    displayedAmplitude: running ? Math.round(amplitudeFromLift(lift, liftAngle, periodS)) : 0,
    liftDurationMs: lift,
    rate: running ? Math.round(rate) : 0,
    beatError: running ? Math.round(beatError * 10) / 10 : 0,
    scatter,
    contributions: contributions.sort((a, b) => b.loss - a.loss),
  }
}

/** Marche hors défauts : réglage d'origine et crans de raquette. */
function scenarioRate(scenario: Scenario, state: InterventionState): number {
  return scenario.initialRate + state.regulatorSteps * REGULATOR_STEP_RATE
}
