import type { JournalSection } from '../types/content'

/** Rubriques du Journal (CLAUDE.md §5.6). Données conservées uniquement sur l'appareil. */
export const JOURNAL_SECTIONS: readonly JournalSection[] = [
  { id: 'interventions', title: 'Interventions', description: 'Historique des révisions réalisées dans l’Atelier.', phase: 6 },
  { id: 'mouvements', title: 'Mouvements étudiés', description: 'Calibres ouverts et composants explorés.', phase: 6 },
  { id: 'operations', title: 'Opérations réalisées', description: 'Démontages, nettoyages, lubrifications, réglages.', phase: 6 },
  { id: 'pannes', title: 'Pannes rencontrées', description: 'Diagnostics posés et leurs causes.', phase: 6 },
  { id: 'notes', title: 'Notes personnelles', description: 'Vos observations, rattachées ou non à un calibre.', phase: 6 },
  { id: 'favoris', title: 'Favoris', description: 'Leçons, montres, documents et composants marqués.', phase: 6 },
  { id: 'progression', title: 'Progression', description: 'Avancement dans les parcours et les enquêtes.', phase: 6 },
  { id: 'succes', title: 'Succès et récompenses', description: 'Étapes franchies dans l’apprentissage.', phase: 6 },
]
