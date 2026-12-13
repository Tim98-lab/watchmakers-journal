import type { AdventureBundle } from './types'

/**
 * Enquêtes disponibles au format aventure, chargées à la demande
 * (chaque enquête, avec ses décors, forme un fichier séparé).
 */
const LOADERS: Readonly<Record<string, () => Promise<AdventureBundle>>> = {
  longitude: () => import('./longitude').then((m) => m.bundle),
  tourbillon: () => import('./tourbillon').then((m) => m.bundle),
  tranchees: () => import('./tranchees').then((m) => m.bundle),
  quartz: () => import('./quartz').then((m) => m.bundle),
  'montre-arretee': () => import('./montre-arretee').then((m) => m.bundle),
}

export function hasAdventure(id: string): boolean {
  return id in LOADERS
}

export function loadAdventure(id: string): Promise<AdventureBundle> | null {
  return LOADERS[id]?.() ?? null
}
