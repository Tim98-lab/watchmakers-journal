import type { JournalSnapshot } from '../../services/journal/achievements'
import { listAdventures, listDocuments, listFavorites, listInterventions, listNotes, listStudy } from '../../services/storage/repositories'
import type { DataTopic } from '../../services/storage/repositories'

/** Lecture groupée de tout le Journal. */
export async function loadSnapshot(): Promise<Omit<JournalSnapshot, 'answers'>> {
  const [interventions, notes, favorites, documents, study, adventures] = await Promise.all([
    listInterventions(),
    listNotes(),
    listFavorites(),
    listDocuments(),
    listStudy(),
    listAdventures(),
  ])
  return { interventions, notes, favorites, documents, study, adventures }
}

export const SNAPSHOT_TOPICS: readonly DataTopic[] = ['interventions', 'notes', 'favorites', 'documents', 'study', 'adventures']

export const formatDate = (t: number) =>
  new Date(t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
