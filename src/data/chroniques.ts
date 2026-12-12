import type { Investigation, InvestigationDocument } from '../types/content'
import { LONGITUDE } from './chroniques/longitude'
import { MONTRE_ARRETEE } from './chroniques/montre-arretee'
import { QUARTZ } from './chroniques/quartz'
import { TOURBILLON } from './chroniques/tourbillon'
import { TRANCHEES } from './chroniques/tranchees'

/**
 * Les cinq premières enquêtes (CLAUDE.md §5.3). Les quatre enquêtes historiques
 * reposent sur des faits vérifiés et sourcés ; la cinquième est une fiction pédagogique
 * fondée sur le calibre documenté de l'Atelier.
 */
export const INVESTIGATIONS: readonly Investigation[] = [LONGITUDE, TOURBILLON, TRANCHEES, QUARTZ, MONTRE_ARRETEE]

export const STEP_KIND_LABEL: Record<Investigation['steps'][number]['kind'], string> = {
  contexte: 'Contexte',
  examen: 'Examen des pièces',
  operation: 'Opération technique',
  deduction: 'Déduction',
}

export const DOCUMENT_NATURE_LABEL: Record<InvestigationDocument['nature'], string> = {
  archive: 'Document d’époque',
  photographie: 'Photographie récente',
  fiction: 'Document fictif',
}

export function getInvestigation(id: string): Investigation | undefined {
  return INVESTIGATIONS.find((i) => i.id === id)
}
