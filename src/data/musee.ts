import type { MuseumCategory, MuseumCategoryId, MuseumDateKind, MuseumRecord } from '../types/content'
import { COLLECTION } from './musee/collection'

/** Objectif de la collection (CLAUDE.md §5.4). */
export const MUSEUM_TARGET_COUNT = 30

/** Catégories de la collection (CLAUDE.md §5.4). */
export const MUSEUM_CATEGORIES: readonly MuseumCategory[] = [
  { id: 'poche', title: 'Montres de poche', description: 'Des premières montres portatives aux chronomètres de poche.' },
  { id: 'premiers-bracelets', title: 'Premières montres-bracelets', description: 'Le passage de la poche au poignet.' },
  { id: 'militaires', title: 'Montres militaires', description: 'Instruments conçus pour les armées et l’aviation.' },
  { id: 'plongee', title: 'Montres de plongée', description: 'Étanchéité, lisibilité et lunette tournante.' },
  { id: 'spatiales', title: 'Montres spatiales', description: 'Les montres qui ont accompagné les missions spatiales.' },
  { id: 'chronographes', title: 'Chronographes', description: 'La mesure des temps courts.' },
  { id: 'electroniques', title: 'Montres électroniques', description: 'Pile, diapason, quartz et affichage numérique.' },
  { id: 'grandes-complications', title: 'Grandes complications', description: 'Les sommets de la complexité mécanique.' },
]

/** Intitulé de la date principale d'une fiche, selon ce qu'elle désigne. */
export const DATE_KIND_LABEL: Record<MuseumDateKind, string> = {
  commercialisation: 'Commercialisation',
  achèvement: 'Achèvement',
  commande: 'Commande',
  présentation: 'Présentation',
  brevet: 'Brevet',
  mission: 'Mission',
}

export { COLLECTION }

export function getMuseumCategory(id: string): MuseumCategory | undefined {
  return MUSEUM_CATEGORIES.find((c) => c.id === id)
}

export function getMuseumRecord(id: string): MuseumRecord | undefined {
  return COLLECTION.find((r) => r.id === id)
}

export function recordsInCategory(id: MuseumCategoryId): readonly MuseumRecord[] {
  return COLLECTION.filter((r) => r.category === id)
}
