/**
 * Moteur d'intervention : applique les opérations de l'utilisateur à l'état du mouvement.
 *
 * Principes :
 *  - l'ordre de démontage et de remontage découle des dépendances physiques (`requires`) ;
 *  - les erreurs de manipulation ont des conséquences : dommages immédiats (pièce abîmée)
 *    ou effets différés (lubrification, propreté) visibles au chronocomparateur et au bilan ;
 *  - quatre origines de problème restent distinctes : panne préexistante, usure (défauts du
 *    scénario), dommage causé pendant l'intervention, erreur de l'utilisateur.
 *
 * Fonctions pures : l'état n'est jamais modifié en place.
 */

import { blockersForRemoval, getComponent, missingForInstall } from '../mechanics/dependencies'
import type { Basis, MovementComponent, MovementDefinition } from '../types'
import { checkChronoAction, depthLabel, initialChrono } from './chronograph'
import { DEFECT_EFFECTS } from './model'
import type {
  ActionResult,
  InterventionAction,
  InterventionRules,
  InterventionState,
  LogEntry,
  PartState,
  Scenario,
  UserError,
} from './types'

const PRINCIPE: Basis = { kind: 'principe' }

/* ---------- Création ---------- */

/** Mouvement tel qu'il arrive à l'établi : complet, encrassé, huiles anciennes. */
export function createIntervention(movement: MovementDefinition, scenario: Scenario, rules?: InterventionRules): InterventionState {
  const parts: Record<string, PartState> = {}
  for (const c of movement.components) {
    parts[c.id] = {
      mounted: true,
      clean: false,
      washed: false,
      replaced: false,
      defects: [],
      lubrication: c.lubrication.map(() => 'ancienne'),
      contaminated: false,
    }
  }
  for (const d of scenario.defects) {
    const part = parts[d.componentId]
    if (!part) throw new Error(`Scénario ${scenario.id} : composant inconnu ${d.componentId}`)
    part.defects.push({ id: d.defectId, origin: d.origin, discovered: false })
  }
  return {
    movementId: movement.id,
    scenarioId: scenario.id,
    step: 0,
    parts,
    wound: scenario.woundOnArrival,
    regulatorSteps: 0,
    beatSteps: 0,
    ...(rules?.chronograph ? { chrono: initialChrono(rules, scenario) } : {}),
    errors: [],
    damages: [],
    log: [],
  }
}

/* ---------- Requêtes ---------- */

export function mountedSet(state: InterventionState): Set<string> {
  return new Set(Object.entries(state.parts).filter(([, p]) => p.mounted).map(([id]) => id))
}

/** La pièce et ses pièces constitutives (sous-ensemble). */
export function withSubparts(movement: MovementDefinition, id: string): string[] {
  return [id, ...movement.components.filter((c) => c.partOf === id).map((c) => c.id)]
}

function nameOf(movement: MovementDefinition, id: string): string {
  return getComponent(movement, id)?.name ?? id
}

function names(movement: MovementDefinition, ids: readonly string[]): string {
  return ids.map((id) => nameOf(movement, id).toLowerCase()).join(', ')
}

function requireTopLevel(movement: MovementDefinition, id: string): MovementComponent | string {
  const c = getComponent(movement, id)
  if (!c) return `Composant inconnu : ${id}.`
  if (c.partOf) return `${c.name} fait partie de : ${nameOf(movement, c.partOf).toLowerCase()}. Manipulez le sous-ensemble.`
  return c
}

/**
 * Raison pour laquelle une action est impossible, ou `null` si elle est réalisable.
 * Sert aussi à l'interface pour désactiver les boutons avec une explication.
 */
export function checkAction(
  movement: MovementDefinition,
  rules: InterventionRules,
  state: InterventionState,
  action: InterventionAction,
): string | null {
  const mounted = mountedSet(state)

  switch (action.type) {
    case 'desarmer':
      if (!state.wound) return 'Le ressort-moteur est déjà désarmé.'
      if (!mounted.has(rules.stem) || !mounted.has(rules.click))
        return 'Il faut la tige et le cliquet en place pour retenir la couronne et désarmer progressivement.'
      return null

    case 'remonter': {
      if (state.wound) return 'Le ressort-moteur est déjà armé.'
      const missing = rules.windingChain.filter((id) => !mounted.has(id))
      if (missing.length > 0) return `Remontage impossible : manque ${names(movement, missing)}.`
      return null
    }

    case 'masse': {
      if (!rules.automatic) return 'Ce calibre n’a pas de remontage automatique.'
      if (!mounted.has(rules.automatic.weight)) return 'La masse oscillante n’est pas en place.'
      if (state.wound) return 'Le ressort-moteur est déjà armé.'
      const missing = rules.automatic.chain.filter((id) => !mounted.has(id))
      if (missing.length > 0) return `Remontage automatique impossible : manque ${names(movement, missing)}.`
      return null
    }

    case 'poussoir':
    case 'excentrique':
      return checkChronoAction(movement, rules, state, action)

    case 'raquette':
    case 'porte-piton':
      if (!mounted.has(rules.balance) || !mounted.has(rules.balanceBridge))
        return 'Le réglage se fait sur le balancier monté, sous son pont.'
      return null
  }

  // Lubrification : aussi sur les pièces d'un sous-ensemble monté (ex. amortisseur du pont de balancier).
  if (action.type === 'lubrifier') {
    const lc = getComponent(movement, action.componentId)
    if (!lc) return `Composant inconnu : ${action.componentId}.`
    if (!state.parts[lc.id]!.mounted) return 'La lubrification se fait pièce en place.'
    if (!lc.lubrication[action.point]) return 'Point de lubrification inconnu.'
    return null
  }

  const c = requireTopLevel(movement, action.componentId)
  if (typeof c === 'string') return c
  const part = state.parts[c.id]!

  switch (action.type) {
    case 'deposer': {
      if (!part.mounted) return `${c.name} n’est pas en place.`
      const blockers = blockersForRemoval(movement, mounted, c.id)
      if (blockers.length > 0) return `Déposer d’abord : ${names(movement, blockers)}.`
      return null
    }
    case 'poser': {
      if (part.mounted) return `${c.name} est déjà en place.`
      const missing = missingForInstall(movement, mounted, c.id)
      if (missing.length > 0) return `Poser d’abord : ${names(movement, missing)}.`
      return null
    }
    case 'nettoyer':
    case 'inspecter':
    case 'remplacer':
    case 'demagnetiser':
      if (part.mounted) return `Déposez d’abord : ${c.name.toLowerCase()}.`
      return null
  }
  return null
}

/* ---------- Application ---------- */

class Draft {
  readonly state: InterventionState
  readonly entries: LogEntry[] = []

  readonly movement: MovementDefinition

  constructor(movement: MovementDefinition, previous: InterventionState) {
    this.movement = movement
    this.state = structuredClone(previous)
    this.state.step += 1
  }

  log(kind: LogEntry['kind'], text: string, componentId?: string) {
    const entry: LogEntry = { step: this.state.step, kind, text, componentId }
    this.entries.push(entry)
    this.state.log.push(entry)
  }

  error(code: UserError['code'], componentId: string, text: string, visible: boolean, basis: Basis = PRINCIPE) {
    this.state.errors.push({ step: this.state.step, code, componentId, text, visible, basis })
    if (visible) this.log('erreur', text, componentId)
  }

  /** Dommage causé pendant l'intervention (sans doublon d'un défaut déjà présent). */
  damage(componentId: string, defectId: string, text: string) {
    const part = this.state.parts[componentId]!
    if (!part.defects.some((d) => d.id === defectId)) {
      part.defects.push({ id: defectId, origin: 'dommage-intervention', discovered: true })
      this.state.damages.push({ step: this.state.step, componentId, defectId })
    }
    this.log('dommage', text, componentId)
  }

  each(id: string, fn: (p: PartState) => void) {
    for (const pid of withSubparts(this.movement, id)) fn(this.state.parts[pid]!)
  }
}

export function applyAction(
  movement: MovementDefinition,
  rules: InterventionRules,
  state: InterventionState,
  action: InterventionAction,
): ActionResult {
  const reason = checkAction(movement, rules, state, action)
  if (reason) {
    const entry: LogEntry = {
      step: state.step,
      kind: 'refus',
      text: reason,
      componentId: 'componentId' in action ? action.componentId : undefined,
    }
    return { state: { ...state, log: [...state.log, entry] }, entries: [entry], refused: true }
  }

  const d = new Draft(movement, state)
  const s = d.state

  switch (action.type) {
    case 'desarmer':
      s.wound = false
      d.log('operation', 'Ressort-moteur désarmé progressivement, cliquet retenu.')
      break

    case 'remonter': {
      const blocking = windingBlock(movement, rules, s)
      if (blocking) {
        blocking.defect.discovered = true
        d.log('constat', blocking.message, blocking.componentId)
      } else {
        s.wound = true
        d.log('operation', 'Ressort-moteur armé par la tige.')
      }
      break
    }

    case 'masse': {
      const blocking = autoWindingBlock(movement, rules, s)
      if (blocking) {
        if (blocking.defect) blocking.defect.discovered = true
        d.log('constat', blocking.message, blocking.componentId)
      } else {
        s.wound = true
        d.log('operation', 'Masse tournée à la main : le dispositif automatique arme le ressort-moteur.', rules.automatic?.weight)
      }
      break
    }

    case 'raquette':
      s.regulatorSteps += action.delta
      d.log('operation', `Raquette déplacée d’un cran vers ${action.delta > 0 ? 'l’avance' : 'le retard'}.`)
      break

    case 'porte-piton':
      s.beatSteps += action.delta
      d.log('operation', `Porte-piton tourné d’un cran (${action.delta > 0 ? '+' : '−'}).`)
      break

    case 'poussoir':
      pushButton(d, action.button)
      break

    case 'excentrique':
      turnEccentric(d, rules, action.componentId, action.delta)
      break

    case 'deposer':
      remove(d, rules, action.componentId, action.direction ?? 'anti-horaire')
      break

    case 'poser':
      install(d, rules, action.componentId)
      break

    case 'nettoyer':
      clean(d, rules, action.componentId)
      break

    case 'inspecter':
      inspect(d, rules, action.componentId)
      break

    case 'remplacer':
      d.each(action.componentId, (p) => {
        p.defects = []
        p.clean = true
        p.washed = false
        p.contaminated = false
        p.replaced = true
        p.lubrication = p.lubrication.map(() => 'sec')
      })
      d.log('operation', `${nameOf(movement, action.componentId)} remplacé par une fourniture neuve.`, action.componentId)
      break

    case 'demagnetiser': {
      let found = false
      d.each(action.componentId, (p) => {
        const before = p.defects.length
        p.defects = p.defects.filter((x) => x.id !== 'spiral-magnetise')
        found ||= p.defects.length < before
      })
      d.log(
        'operation',
        `${nameOf(movement, action.componentId)} démagnétisé${found ? ' : les spires se séparent à nouveau.' : '.'}`,
        action.componentId,
      )
      break
    }

    case 'lubrifier': {
      const c = getComponent(movement, action.componentId)!
      const point = c.lubrication[action.point]!
      const part = s.parts[c.id]!
      part.lubrication[action.point] = action.lubricant
      const label = movement.lubricants.find((l) => l.id === action.lubricant)?.label ?? action.lubricant
      d.log('operation', `${c.name} — ${point.location} : ${label.toLowerCase()}.`, c.id)
      if (!part.clean) {
        part.contaminated = true
        d.error('huile-sur-piece-sale', c.id, `Lubrifiant posé sur ${c.name.toLowerCase()} non nettoyé : il se mêle à l’ancienne huile.`, true)
      }
      if (action.lubricant !== point.lubricant) {
        const expected = movement.lubricants.find((l) => l.id === point.lubricant)?.label ?? point.lubricant
        // Pas de signal immédiat : l'effet se lit au chronocomparateur, la cause au bilan.
        d.error(
          'mauvais-lubrifiant',
          c.id,
          `${c.name} — ${point.location} : ${label.toLowerCase()} au lieu de ${expected.toLowerCase()}.`,
          false,
          point.basis,
        )
      }
      break
    }
  }

  return { state: s, entries: d.entries, refused: false }
}

/* ---------- Opérations détaillées ---------- */

function remove(d: Draft, rules: InterventionRules, id: string, direction: 'anti-horaire' | 'horaire') {
  const { movement, state: s } = d
  const c = getComponent(movement, id)!

  // Vis : sens de dévissage.
  if (c.screw) {
    const leftHand = rules.leftHandScrews.includes(id)
    const loosening = leftHand ? 'horaire' : 'anti-horaire'
    if (direction !== loosening) {
      if (leftHand) {
        d.error('sens-de-devissage', id, `${c.name} : vis à pas à gauche forcée dans le mauvais sens.`, true, c.basis)
        d.damage(id, 'filetage-force', `${c.name} : filetage forcé.`)
      } else {
        d.error('sens-de-devissage', id, `${c.name} : la vis se serre au lieu de se desserrer.`, true)
      }
      return
    }
  }

  // Dépose sous tension : le ressort-moteur se libère de façon incontrôlée.
  if (s.wound) {
    if ((rules.clickHolders ?? [rules.click]).includes(id)) {
      d.error(
        'depose-sous-tension',
        id,
        id === rules.click
          ? 'Cliquet déposé ressort armé : le rochet repart violemment.'
          : `${c.name} déposé ressort armé : le cliquet n’est plus tenu, le rochet repart violemment.`,
        true,
      )
      d.damage(rules.clickSpring, 'ressort-perdu', 'Le ressort de cliquet est déformé par le désarmement brutal.')
      s.wound = false
    } else if (id === rules.pallet) {
      d.error('depose-sous-tension', id, 'Ancre déposée ressort armé : le rouage s’emballe.', true)
      d.damage(rules.escapeWheel, 'dent-abimee', 'La roue d’échappement, emballée, a une dent abîmée.')
      s.wound = false
    } else if (id === rules.trainBridge) {
      d.error('depose-sous-tension', id, 'Pont de rouage déposé ressort armé : les mobiles sont libérés sous charge.', true)
      d.damage(rules.trainBridgeVictim, 'pivot-tordu', `${nameOf(movement, rules.trainBridgeVictim)} : pivot tordu.`)
      s.wound = false
    }
  }

  d.each(id, (p) => (p.mounted = false))
  d.log('operation', `${c.name} déposé.`, id)
}

function install(d: Draft, rules: InterventionRules, id: string) {
  const { movement, state: s } = d
  const c = getComponent(movement, id)!
  const part = s.parts[id]!
  if (!part.clean && !rules.noWash.some((r) => r.id === id)) {
    d.error('piece-sale-remontee', id, `${c.name} remonté sans nettoyage.`, true)
  }
  const known = withSubparts(movement, id).flatMap((pid) => s.parts[pid]!.defects.filter((x) => x.discovered))
  d.each(id, (p) => (p.mounted = true))
  d.log('operation', `${c.name} posé.`, id)
  if (known.length > 0) d.log('constat', `${c.name} posé avec un défaut connu, non corrigé.`, id)
}

function clean(d: Draft, rules: InterventionRules, id: string) {
  const { movement } = d
  const c = getComponent(movement, id)!
  d.each(id, (p) => {
    p.clean = true
    p.contaminated = false
    p.lubrication = p.lubrication.map(() => 'sec')
  })
  const rule = rules.noWash.find((r) => r.id === id)
  if (rule) {
    d.each(id, (p) => (p.washed = true))
    // Pas de signal immédiat : l'erreur apparaît au bilan (et ses effets à l'usage).
    d.error(rule.error, id, rule.text, false, rule.basis)
  }
  d.log('operation', `${c.name} nettoyé.`, id)
}

function inspect(d: Draft, rules: InterventionRules, id: string) {
  const { movement, state: s } = d
  const c = getComponent(movement, id)!
  let found = 0
  let hiddenByDirt = false
  for (const pid of withSubparts(movement, id)) {
    const part = s.parts[pid]!
    const comp = getComponent(movement, pid)!
    for (const defect of part.defects) {
      const def = comp.defects.find((x) => x.id === defect.id)
      if (!def) continue
      // Le ressort-moteur fatigué ne se juge pas à l'œil, barillet fermé.
      if (defect.id === 'ressort-fatigue') continue
      // L'usure fine ne se voit pas sur une pièce encrassée. Une pièce qu'on ne lave pas se juge
      // à son fonctionnement (une roue d'inversion tourne librement dans un sens, pas dans l'autre).
      if (defect.origin === 'usure' && !part.clean && !rules.noWash.some((r) => r.id === id)) {
        hiddenByDirt = true
        continue
      }
      if (!defect.discovered) {
        defect.discovered = true
      }
      found += 1
      d.log('constat', `${comp.name} : ${def.label.toLowerCase()} — ${def.effect.toLowerCase()}.`, pid)
    }
  }
  if (found === 0) d.log('constat', `${c.name} : aucun défaut décelé.`, id)
  if (hiddenByDirt) d.log('constat', `${c.name} encrassé : l’usure éventuelle se juge sur pièce propre.`, id)
}

/** Défaut qui empêche d'armer le ressort ou de le garder armé. */
function windingBlock(movement: MovementDefinition, rules: InterventionRules, s: InterventionState) {
  const ids = [...rules.windingChain, ...withSubparts(movement, rules.barrel.id)]
  for (const id of ids) {
    for (const defect of s.parts[id]?.defects ?? []) {
      const effect = DEFECT_EFFECTS[defect.id]
      if (effect?.preventsWinding) return { componentId: id, defect, message: effect.preventsWinding }
    }
  }
  return null
}

/** Défaut qui empêche la masse d'armer le ressort (remontage automatique). */
function autoWindingBlock(movement: MovementDefinition, rules: InterventionRules, s: InterventionState) {
  if (!rules.automatic) return null
  for (const id of rules.automatic.chain) {
    for (const pid of withSubparts(movement, id)) {
      for (const defect of s.parts[pid]?.defects ?? []) {
        // Défauts du dispositif automatique, et ceux du barillet ou du cliquet qui empêchent tout armage.
        const effect = DEFECT_EFFECTS[defect.id]
        const message = effect?.preventsAutoWinding ?? effect?.preventsWinding
        if (message) return { componentId: pid, defect, message }
      }
    }
  }
  for (const rule of rules.noWash) {
    if (rule.preventsAutoWinding && s.parts[rule.id]?.mounted && s.parts[rule.id]?.washed)
      return { componentId: rule.id, defect: null, message: rule.preventsAutoWinding }
  }
  return null
}

/* ---------- Chronographe ---------- */

function pushButton(d: Draft, button: 'A' | 'B') {
  const chrono = d.state.chrono!
  chrono.tested = true
  if (button === 'B') {
    chrono.mode = 'zero'
    d.log('operation', 'Poussoir B : remise à zéro du chronographe.')
    return
  }
  const before = chrono.mode
  chrono.mode = before === 'marche' ? 'arret' : 'marche'
  d.log(
    'operation',
    before === 'marche' ? 'Poussoir A : arrêt du chronographe.' : before === 'zero' ? 'Poussoir A : départ du chronographe.' : 'Poussoir A : nouveau départ, le temps s’ajoute.',
  )
}

function turnEccentric(d: Draft, rules: InterventionRules, componentId: string, delta: 1 | -1) {
  const chrono = d.state.chrono!
  const cfg = rules.chronograph!
  const name = nameOf(d.movement, componentId)
  if (componentId === cfg.depth.eccentric) {
    chrono.depth += delta
    d.log('operation', `${name} tourné d’un cran : pénétration lue à la loupe, ${depthLabel(chrono.depth)}.`, componentId)
  } else {
    chrono.jumper += delta
    d.log(
      'operation',
      `${name} tourné d’un cran : bec du sautoir ${chrono.jumper === 0 ? 'centré entre deux dents' : 'décentré'}.`,
      componentId,
    )
  }
}