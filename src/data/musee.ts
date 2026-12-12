import type { MuseumCategory } from '../types/content'

/** Objectif de la collection (CLAUDE.md §5.4). */
export const MUSEUM_TARGET_COUNT = 30

/** Catégories de la collection (CLAUDE.md §5.4). */
export const MUSEUM_CATEGORIES: readonly MuseumCategory[] = [
  { id: 'poche', title: 'Montres de poche', description: 'Des premières montres portatives aux chronomètres de poche.' },
  { id: 'premiers-bracelets', title: 'Premières montres-bracelets', description: 'Le passage de la poche au poignet.' },
  { id: 'militaires', title: 'Montres militaires', description: 'Instruments conçus pour les armées et l’aviation.' },
  { id: 'plongee', title: 'Montres de plongée', description: 'Étanchéité, lisibilité et lunette tournante.' },
  { id: 'spatiales', title: 'Montres spatiales', description: 'Les montres qualifiées pour les missions spatiales.' },
  { id: 'chronographes', title: 'Chronographes', description: 'La mesure des temps courts.' },
  { id: 'electroniques', title: 'Montres électroniques', description: 'Diapason, quartz et premières montres numériques.' },
  { id: 'grandes-complications', title: 'Grandes complications', description: 'Les sommets de la complexité mécanique.' },
]

/** Informations de chaque fiche, lorsqu'elles sont disponibles (CLAUDE.md §5.4). */
export const MUSEUM_RECORD_FIELDS = [
  'Manufacture, modèle et référence',
  'Date de commercialisation',
  'Calibre, type de mouvement, fréquence et réserve de marche',
  'Innovations et contexte historique',
  'Anecdotes',
  'Sources documentaires',
  'Photographies utilisables légalement',
] as const
