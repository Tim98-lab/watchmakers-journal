import type { DevelopmentPhase } from '../types/module'

/**
 * Phase de développement en cours (cf. CLAUDE.md §11).
 * Sert à afficher honnêtement ce qui est disponible et ce qui ne l'est pas encore.
 */
export const CURRENT_PHASE: DevelopmentPhase = 2

export function isDelivered(phase: DevelopmentPhase): boolean {
  return phase <= CURRENT_PHASE
}
