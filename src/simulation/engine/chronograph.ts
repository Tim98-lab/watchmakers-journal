/**
 * Chronographe à pignon oscillant (Valjoux 7750) : poussoirs, réglages par excentriques et
 * conséquences observables.
 *
 * Ce qui vient de la source (CT 7750 de 2022, p. 24-25) : la pénétration du pignon oscillant
 * se règle par l'excentrique du pont de chronographe, entre 2/3 et 3/3 de la hauteur de dent,
 * contrôlée sur un tour complet ; le sautoir du compteur de minutes se centre entre deux dents
 * par l'excentrique du pont de barillet, chronographe en position de remise à zéro.
 *
 * Ce qui est pédagogique : les symptômes décrits suivent les principes horlogers, les pertes
 * d'amplitude sont des ordres de grandeur (voir `model.ts`). Le modèle ne simule pas la
 * cinématique de la came.
 */

import { getComponent } from '../mechanics/dependencies'
import type { MovementDefinition } from '../types'
import { CHRONO_DEPTH_EXCESS_LOSS, CHRONO_LUBRICATION_WEIGHT, CHRONO_RUNNING_LOSS, ECCENTRIC_RANGE, LUBRICATION_FAULT } from './model'
import type { ChronoState, ChronographRules, InterventionRules, InterventionState, Scenario } from './types'

/** Réglage d'origine, dans la tolérance : 5/6 de hauteur de dent, sautoir centré. */
export const NOMINAL_CHRONO = { depth: 5, jumper: 0 } as const

export function initialChrono(rules: InterventionRules, scenario: Scenario): ChronoState | undefined {
  if (!rules.chronograph) return undefined
  return {
    mode: 'zero',
    depth: scenario.chrono?.depth ?? NOMINAL_CHRONO.depth,
    jumper: scenario.chrono?.jumper ?? NOMINAL_CHRONO.jumper,
    tested: false,
  }
}

/** Pièces du chronographe absentes du mouvement. */
export function missingChronoParts(rules: ChronographRules, state: InterventionState): string[] {
  return rules.chain.filter((id) => !state.parts[id]?.mounted)
}

const hasDefect = (state: InterventionState, componentId: string, defectId: string) =>
  state.parts[componentId]?.mounted === true && state.parts[componentId]!.defects.some((d) => d.id === defectId)

/** Lecture à la loupe de la pénétration, en fraction de hauteur de dent. */
export function depthLabel(depth: number): string {
  const LABELS: Record<number, string> = { 2: '1/3 h', 3: '1/2 h', 4: '2/3 h', 5: '5/6 h', 6: '3/3 h' }
  if (depth <= 1) return 'moins de 1/3 h'
  if (depth >= 7) return 'au-delà de la hauteur de dent'
  return LABELS[depth]!
}

export const depthInTolerance = (rules: ChronographRules, depth: number) => depth >= rules.depth.min && depth <= rules.depth.max

/** Raison pour laquelle un geste sur le chronographe est impossible, ou `null`. */
export function checkChronoAction(
  movement: MovementDefinition,
  rules: InterventionRules,
  state: InterventionState,
  action: { type: 'poussoir'; button: 'A' | 'B' } | { type: 'excentrique'; componentId: string; delta: 1 | -1 },
): string | null {
  const chrono = rules.chronograph
  if (!chrono || !state.chrono) return 'Ce calibre n’a pas de chronographe.'
  if (action.type === 'poussoir') {
    const missing = missingChronoParts(chrono, state)
    if (missing.length > 0) {
      const names = missing.map((id) => getComponent(movement, id)?.name.toLowerCase() ?? id).join(', ')
      return `Chronographe incomplet : manque ${names}.`
    }
    if (action.button === 'B') {
      if (state.chrono.mode === 'marche') return 'Remise à zéro impossible chronographe en marche : arrêtez-le d’abord (poussoir A).'
      if (state.chrono.mode === 'zero') return 'Le chronographe est déjà à zéro.'
    }
    return null
  }
  const c = getComponent(movement, action.componentId)
  if (!c) return `Composant inconnu : ${action.componentId}.`
  const parent = c.partOf ?? c.id
  if (!state.parts[parent]?.mounted) return `${c.name} : le pont qui le porte doit être en place.`
  if (action.componentId === chrono.jumper.eccentric) {
    if (state.chrono.mode !== 'zero') return 'Le sautoir du compteur se règle en position de remise à zéro (CT 7750, p. 24).'
    const next = state.chrono.jumper + action.delta
    if (next < ECCENTRIC_RANGE.jumper.min || next > ECCENTRIC_RANGE.jumper.max) return 'Excentrique en butée.'
    return null
  }
  if (action.componentId === chrono.depth.eccentric) {
    const next = state.chrono.depth + action.delta
    if (next < ECCENTRIC_RANGE.depth.min || next > ECCENTRIC_RANGE.depth.max) return 'Excentrique en butée.'
    return null
  }
  return `${c.name} n’est pas un excentrique de réglage.`
}

export interface ChronoNote {
  /** `ok` : fonctionnement correct ; `defaut` : symptôme à expliquer. */
  level: 'ok' | 'defaut'
  text: string
}

export interface ChronoObservation {
  mode: ChronoState['mode']
  complete: boolean
  /** Lecture à la loupe de la pénétration (si le pont de chronographe est en place). */
  depth: string | null
  depthOk: boolean
  /** Sautoir du compteur : centré ou décalé (lisible chronographe à zéro). */
  jumperOk: boolean
  notes: ChronoNote[]
}

/**
 * Ce que l'horloger voit en manœuvrant le chronographe. `running` : le mouvement bat
 * (sinon rien ne tourne, quel que soit l'état de la commande).
 */
export function observeChronograph(rules: InterventionRules, state: InterventionState, running: boolean): ChronoObservation | null {
  const chrono = rules.chronograph
  const s = state.chrono
  if (!chrono || !s) return null
  const complete = missingChronoParts(chrono, state).length === 0
  const depthOk = depthInTolerance(chrono, s.depth)
  const jumperOk = s.jumper === 0
  const notes: ChronoNote[] = []
  const add = (level: ChronoNote['level'], text: string) => notes.push({ level, text })

  if (!complete) {
    add('defaut', 'Chronographe incomplet : les poussoirs n’agissent sur rien.')
  } else if (s.mode === 'marche') {
    if (!running) add('defaut', 'Trotteuse immobile : le mouvement ne bat pas.')
    else {
      if (s.depth < chrono.depth.min)
        add('defaut', 'La trotteuse hésite et saute par instants : le pignon oscillant pénètre trop peu dans la roue de chronographe.')
      else if (s.depth > chrono.depth.max)
        add('defaut', 'La trotteuse avance, mais l’amplitude chute : le pignon oscillant pénètre trop, les dentures talonnent.')
      if (hasDefect(state, 'pignon-oscillant', 'pignon-oscillant-use')) add('defaut', 'La trotteuse patine par moments : denture du pignon oscillant à examiner.')
      if (hasDefect(state, 'ressort-friction', 'friction-chrono-faible')) add('defaut', 'La trotteuse tremble : la roue de chronographe n’est plus freinée.')
      if (notes.length === 0) add('ok', 'Départ franc, trotteuse régulière.')
    }
    if (!jumperOk && running) add('defaut', jumperText(s.jumper))
  } else {
    if (!jumperOk) add('defaut', jumperText(s.jumper))
    if (s.mode === 'zero' && hasDefect(state, 'marteau', 'marteau-deregle')) add('defaut', 'À la remise à zéro, une aiguille s’arrête à côté du zéro : marteau à examiner.')
    if (notes.length === 0) add('ok', s.mode === 'zero' ? 'Aiguilles du chronographe à zéro, compteur en face de son trait.' : 'Chronographe arrêté : aiguilles immobiles.')
  }

  return {
    mode: s.mode,
    complete,
    // L'excentrique suit son pont : la pénétration ne se lit que pont de chronographe en place.
    depth: state.parts[chrono.depth.eccentric]?.mounted ? depthLabel(s.depth) : null,
    depthOk,
    jumperOk,
    notes,
  }
}

function jumperText(offset: number): string {
  return Math.abs(offset) === 1
    ? 'L’aiguille du compteur de minutes ne s’arrête pas en face de ses traits : sautoir décentré.'
    : 'Le compteur de minutes saute mal : il reste entre deux traits ou avance de deux minutes.'
}

/**
 * Pertes d'amplitude dues au chronographe en marche (pédagogique) : charge du rouage,
 * pénétration excessive, lubrification du mécanisme.
 */
export function chronoLosses(movement: MovementDefinition, rules: InterventionRules, state: InterventionState): { label: string; loss: number }[] {
  const chrono = rules.chronograph
  const s = state.chrono
  if (!chrono || !s || s.mode !== 'marche' || missingChronoParts(chrono, state).length > 0) return []
  const out = [{ label: 'Chronographe en marche', loss: CHRONO_RUNNING_LOSS }]
  if (s.depth > chrono.depth.max) {
    out.push({ label: 'Pignon oscillant trop pénétrant', loss: (s.depth - chrono.depth.max) * CHRONO_DEPTH_EXCESS_LOSS })
  }
  let lubrication = 0
  for (const c of movement.components) {
    if (c.category !== 'chronographe') continue
    const part = state.parts[c.id]
    if (!part?.mounted) continue
    c.lubrication.forEach((point, i) => {
      const st = part.lubrication[i]
      let factor = 0
      if (st === 'sec') factor = LUBRICATION_FAULT.sec
      else if (st === 'ancienne') factor = LUBRICATION_FAULT.ancienne
      else if (part.contaminated) factor = LUBRICATION_FAULT.contamine
      else if (st !== point.lubricant) factor = LUBRICATION_FAULT.mauvais
      lubrication += CHRONO_LUBRICATION_WEIGHT * factor
    })
  }
  if (lubrication > 0) out.push({ label: 'Lubrification du chronographe', loss: Math.round(lubrication * 10) / 10 })
  return out
}
