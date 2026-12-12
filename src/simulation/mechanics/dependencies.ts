import type { MovementComponent, MovementDefinition } from '../types'

/**
 * Règles de montage et de démontage fondées sur les dépendances physiques (`requires`).
 *
 * Une pièce peut être montée si toutes ses dépendances sont en place.
 * Une pièce peut être déposée si aucune pièce montée n'en dépend.
 * Les sous-ensembles (`partOf`) suivent leur parent : ils ne sont pas manipulés seuls ici.
 *
 * Aucune physique n'est simulée : il s'agit uniquement de l'ordre logique des opérations.
 */

export type InstalledSet = ReadonlySet<string>

/** Composants manipulables individuellement dans le mouvement (hors pièces de sous-ensembles). */
export function topLevelComponents(movement: MovementDefinition): MovementComponent[] {
  return movement.components.filter((c) => !c.partOf)
}

export function getComponent(movement: MovementDefinition, id: string): MovementComponent | undefined {
  return movement.components.find((c) => c.id === id)
}

/** Dépendances manquantes pour monter `id`. Vide si le montage est possible. */
export function missingForInstall(movement: MovementDefinition, installed: InstalledSet, id: string): string[] {
  const c = getComponent(movement, id)
  if (!c) throw new Error(`Composant inconnu : ${id}`)
  return c.requires.filter((r) => !installed.has(r))
}

/** Pièces montées qui empêchent de déposer `id`. Vide si la dépose est possible. */
export function blockersForRemoval(movement: MovementDefinition, installed: InstalledSet, id: string): string[] {
  return topLevelComponents(movement)
    .filter((c) => installed.has(c.id) && c.requires.includes(id))
    .map((c) => c.id)
}

export function canInstall(movement: MovementDefinition, installed: InstalledSet, id: string): boolean {
  return !installed.has(id) && missingForInstall(movement, installed, id).length === 0
}

export function canRemove(movement: MovementDefinition, installed: InstalledSet, id: string): boolean {
  return installed.has(id) && blockersForRemoval(movement, installed, id).length === 0
}

export interface SequenceError {
  index: number
  id: string
  reason: string
}

/**
 * Vérifie qu'une séquence d'assemblage complète est réalisable pièce après pièce.
 * Renvoie la liste des erreurs (vide si la séquence est valide).
 */
export function validateAssemblySequence(movement: MovementDefinition, sequence: readonly string[]): SequenceError[] {
  const errors: SequenceError[] = []
  const installed = new Set<string>()
  sequence.forEach((id, index) => {
    if (!getComponent(movement, id)) {
      errors.push({ index, id, reason: 'composant inconnu' })
      return
    }
    if (installed.has(id)) {
      errors.push({ index, id, reason: 'déjà monté' })
      return
    }
    const missing = missingForInstall(movement, installed, id)
    if (missing.length > 0) errors.push({ index, id, reason: `manque : ${missing.join(', ')}` })
    installed.add(id)
  })
  return errors
}

/**
 * Ordre de démontage déduit : l'inverse d'une séquence d'assemblage valide.
 * (Toute séquence inverse d'un assemblage valide respecte les règles de dépose.)
 */
export function disassemblyOrder(assemblySequence: readonly string[]): string[] {
  return [...assemblySequence].reverse()
}

/** Vérifie qu'une séquence de démontage est réalisable à partir d'un mouvement complet. */
export function validateDisassemblySequence(movement: MovementDefinition, sequence: readonly string[]): SequenceError[] {
  const errors: SequenceError[] = []
  const installed = new Set(topLevelComponents(movement).map((c) => c.id))
  sequence.forEach((id, index) => {
    if (!installed.has(id)) {
      errors.push({ index, id, reason: 'non monté' })
      return
    }
    const blockers = blockersForRemoval(movement, installed, id)
    if (blockers.length > 0) errors.push({ index, id, reason: `bloqué par : ${blockers.join(', ')}` })
    installed.delete(id)
  })
  return errors
}
