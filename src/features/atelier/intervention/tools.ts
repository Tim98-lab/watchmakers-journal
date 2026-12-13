/**
 * Outils de l'établi : traduction d'un geste (un outil + une pièce touchée) en opération
 * du moteur. Ce module ne contient aucune règle mécanique : il choisit l'opération que
 * l'outil réalise ; c'est le moteur (`checkAction`, `applyAction`) qui l'accepte ou la
 * refuse, et qui en tire les conséquences.
 */

import { checkAction, withSubparts } from '../../../simulation/engine/intervention'
import type { InterventionAction, InterventionRules, InterventionState } from '../../../simulation/engine/types'
import { getComponent, topLevelComponents } from '../../../simulation/mechanics/dependencies'
import type { LubricantId, MovementDefinition } from '../../../simulation/types'

export type ToolId = 'main' | 'cle' | 'tournevis' | 'brucelles' | 'loupe' | 'lavage' | 'huilier' | 'demagnetiseur' | 'fourniture'

export interface ToolDef {
  id: ToolId
  name: string
  /** Ce que fait l'outil, en une phrase (affichée quand il est en main). */
  usage: string
}

export const TOOLS: readonly ToolDef[] = [
  { id: 'main', name: 'Main', usage: 'Touchez une pièce pour lire sa fiche. Prenez un outil pour intervenir.' },
  { id: 'cle', name: 'Remontoir', usage: 'Armez ou désarmez le ressort-moteur, par la tige et le cliquet ; sur un calibre automatique, tournez aussi la masse pour contrôler son remontage.' },
  { id: 'tournevis', name: 'Tournevis', usage: 'Touchez une vis en surbrillance pour la dévisser, ou une vis du plateau pour la revisser.' },
  { id: 'brucelles', name: 'Brucelles', usage: 'Touchez une pièce en surbrillance pour la déposer, ou une pièce du plateau pour la poser.' },
  { id: 'lavage', name: 'Lavage', usage: 'Chargez le panier avec les pièces du plateau, puis lancez le cycle.' },
  { id: 'huilier', name: 'Huilier', usage: 'Choisissez un pot, puis touchez une pièce en place pour huiler ses points.' },
  { id: 'loupe', name: 'Loupe', usage: 'Touchez une pièce du plateau pour l’examiner. L’usure fine se juge sur pièce propre.' },
  { id: 'demagnetiseur', name: 'Démagnétiseur', usage: 'Touchez une pièce du plateau pour la démagnétiser.' },
  { id: 'fourniture', name: 'Fournitures', usage: 'Touchez une pièce du plateau pour la remplacer par une pièce neuve.' },
]

export function toolDef(id: ToolId): ToolDef {
  return TOOLS.find((t) => t.id === id)!
}

/** Point de lubrification proposé au choix. */
export interface LubPoint {
  componentId: string
  index: number
  name: string
  location: string
}

/** Résultat d'un geste. */
export type Gesture =
  | { kind: 'action'; action: InterventionAction }
  /** Le tournevis demande le sens de rotation : c'est à l'horloger de le connaître. */
  | { kind: 'direction'; componentId: string }
  | { kind: 'points'; componentId: string; points: LubPoint[] }
  | { kind: 'panier'; componentId: string }
  | { kind: 'confirmer'; componentId: string }
  | { kind: 'fiche'; componentId: string }
  /** Mauvais outil pour cette pièce : conseil, sans opération ni pénalité. */
  | { kind: 'conseil'; text: string }

/** Pièce manipulable (le sous-ensemble entier quand on touche une de ses pièces). */
export function rootOf(movement: MovementDefinition, id: string): string {
  return getComponent(movement, id)?.partOf ?? id
}

export function lubPoints(movement: MovementDefinition, id: string): LubPoint[] {
  return withSubparts(movement, id).flatMap((pid) => {
    const c = getComponent(movement, pid)!
    return c.lubrication.map((p, index) => ({ componentId: pid, index, name: c.name, location: p.location }))
  })
}

/** Ce que fait l'outil `tool` sur la pièce touchée `touched`. */
export function gesture(
  movement: MovementDefinition,
  state: InterventionState,
  tool: ToolId,
  touched: string,
  pot: LubricantId | null,
): Gesture {
  const id = rootOf(movement, touched)
  const c = getComponent(movement, id)
  if (!c) return { kind: 'conseil', text: 'Pièce inconnue.' }
  const mounted = state.parts[id]!.mounted
  const name = c.name.toLowerCase()

  switch (tool) {
    case 'main':
      return { kind: 'fiche', componentId: touched }
    case 'cle':
      return { kind: 'conseil', text: 'Le remontoir agit sur le ressort-moteur : utilisez ses commandes ci-dessous.' }
    case 'tournevis':
      if (!c.screw) return { kind: 'conseil', text: `Pas de vis à cet endroit (${name}) : prenez les brucelles.` }
      return mounted ? { kind: 'direction', componentId: id } : { kind: 'action', action: { type: 'poser', componentId: id } }
    case 'brucelles':
      if (c.screw) return { kind: 'conseil', text: `${c.name} : une vis se manœuvre au tournevis.` }
      return { kind: 'action', action: { type: mounted ? 'deposer' : 'poser', componentId: id } }
    case 'loupe':
      return { kind: 'action', action: { type: 'inspecter', componentId: id } }
    case 'demagnetiseur':
      return { kind: 'action', action: { type: 'demagnetiser', componentId: id } }
    case 'lavage':
      if (mounted) return { kind: 'conseil', text: `Déposez d’abord ${name} : on ne lave que des pièces démontées.` }
      return { kind: 'panier', componentId: id }
    case 'fourniture':
      if (mounted) return { kind: 'conseil', text: `Déposez d’abord ${name} pour la remplacer.` }
      return { kind: 'confirmer', componentId: id }
    case 'huilier': {
      const points = lubPoints(movement, id)
      if (points.length === 0) return { kind: 'conseil', text: `${c.name} : aucun point de lubrification.` }
      if (!mounted) return { kind: 'conseil', text: 'La lubrification se fait pièce en place : posez-la d’abord.' }
      if (!pot) return { kind: 'conseil', text: 'Choisissez d’abord un pot d’huile.' }
      if (points.length === 1) {
        const p = points[0]!
        return { kind: 'action', action: { type: 'lubrifier', componentId: p.componentId, point: p.index, lubricant: pot } }
      }
      return { kind: 'points', componentId: id, points }
    }
  }
}

/**
 * Pièces en place sur lesquelles l'outil peut agir maintenant : elles s'éclairent sur la
 * scène. Le tournevis et les brucelles montrent ce qui se dépose ; l'huilier, les pièces
 * qui portent des points de lubrification.
 */
export function reachable(movement: MovementDefinition, rules: InterventionRules, state: InterventionState, tool: ToolId): Set<string> {
  const out = new Set<string>()
  for (const c of topLevelComponents(movement)) {
    if (!state.parts[c.id]!.mounted) continue
    let ok = false
    if (tool === 'tournevis') ok = !!c.screw && checkAction(movement, rules, state, { type: 'deposer', componentId: c.id }) === null
    else if (tool === 'brucelles') ok = !c.screw && checkAction(movement, rules, state, { type: 'deposer', componentId: c.id }) === null
    else if (tool === 'huilier') ok = lubPoints(movement, c.id).length > 0
    if (ok) for (const id of withSubparts(movement, c.id)) out.add(id)
  }
  return out
}

/** La pièce du plateau répond-elle à l'outil (éclairage de la vignette) ? */
export function trayReady(movement: MovementDefinition, rules: InterventionRules, state: InterventionState, tool: ToolId, id: string): boolean {
  const c = getComponent(movement, id)!
  const p = state.parts[id]!
  switch (tool) {
    case 'tournevis':
      return !!c.screw && checkAction(movement, rules, state, { type: 'poser', componentId: id }) === null
    case 'brucelles':
      return !c.screw && checkAction(movement, rules, state, { type: 'poser', componentId: id }) === null
    case 'lavage':
      return !p.clean
    case 'loupe':
    case 'demagnetiseur':
    case 'fourniture':
      return true
    default:
      return false
  }
}
