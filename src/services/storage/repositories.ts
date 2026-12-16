import { getDb } from './db'
import type {
  AdventureRecord,
  AssemblyRecord,
  DocumentRecord,
  FavoriteRecord,
  InterventionRecord,
  MarkRecord,
  NoteRecord,
  StudyRecord,
} from './records'

/**
 * Accès aux données locales du Journal et de la Bibliothèque.
 * Chaque écriture prévient les écrans abonnés (`subscribeData`), qui se relisent.
 */

export type DataTopic = 'answers' | 'interventions' | 'notes' | 'favorites' | 'documents' | 'marks' | 'study' | 'adventures' | 'assemblies'

const listeners = new Set<(topic: DataTopic) => void>()

export function subscribeData(listener: (topic: DataTopic) => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function changed(topic: DataTopic) {
  for (const l of listeners) l(topic)
}

/** Prévient les écrans après une écriture faite hors de ce module (restauration d'une sauvegarde). */
export function notifyDataChanged(topics: readonly DataTopic[]): void {
  topics.forEach(changed)
}

/** Identifiant aléatoire (crypto.randomUUID n'existe qu'en contexte sécurisé). */
export function newId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID()
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}

/* ---------- Réponses (progression) ---------- */

export async function loadAnswers(): Promise<Record<string, number>> {
  const db = await getDb()
  const all = await db.getAll('answers')
  return Object.fromEntries(all.map((a) => [a.key, a.choice]))
}

export async function putAnswer(key: string, choice: number): Promise<void> {
  const db = await getDb()
  await db.put('answers', { key, choice })
  changed('answers')
}

export async function deleteAnswers(keys: readonly string[]): Promise<void> {
  if (keys.length === 0) return
  const db = await getDb()
  const tx = db.transaction('answers', 'readwrite')
  await Promise.all([...keys.map((k) => tx.store.delete(k)), tx.done])
  changed('answers')
}

/* ---------- Interventions ---------- */

export async function listInterventions(): Promise<InterventionRecord[]> {
  const db = await getDb()
  return (await db.getAllFromIndex('interventions', 'updatedAt')).reverse()
}

export async function getIntervention(id: string): Promise<InterventionRecord | undefined> {
  const db = await getDb()
  return db.get('interventions', id)
}

export async function saveIntervention(record: InterventionRecord): Promise<void> {
  const db = await getDb()
  await db.put('interventions', record)
  changed('interventions')
}

export async function deleteIntervention(id: string): Promise<void> {
  const db = await getDb()
  await db.delete('interventions', id)
  changed('interventions')
}

/* ---------- Notes ---------- */

export async function listNotes(): Promise<NoteRecord[]> {
  const db = await getDb()
  return (await db.getAllFromIndex('notes', 'updatedAt')).reverse()
}

export async function saveNote(note: NoteRecord): Promise<void> {
  const db = await getDb()
  await db.put('notes', note)
  changed('notes')
}

export async function deleteNote(id: string): Promise<void> {
  const db = await getDb()
  await db.delete('notes', id)
  changed('notes')
}

/* ---------- Favoris ---------- */

export async function listFavorites(): Promise<FavoriteRecord[]> {
  const db = await getDb()
  return (await db.getAll('favorites')).sort((a, b) => b.addedAt - a.addedAt)
}

export async function isFavorite(key: string): Promise<boolean> {
  const db = await getDb()
  return (await db.getKey('favorites', key)) !== undefined
}

/** Ajoute le favori s'il est absent, le retire sinon. Renvoie le nouvel état. */
export async function toggleFavorite(fav: Omit<FavoriteRecord, 'addedAt'>): Promise<boolean> {
  const db = await getDb()
  const existing = await db.get('favorites', fav.key)
  if (existing) await db.delete('favorites', fav.key)
  else await db.put('favorites', { ...fav, addedAt: Date.now() })
  changed('favorites')
  return !existing
}

/* ---------- Documents ---------- */

export async function listDocuments(): Promise<DocumentRecord[]> {
  const db = await getDb()
  return (await db.getAll('documents')).sort((a, b) => a.title.localeCompare(b.title, 'fr'))
}

export async function getDocument(id: string): Promise<DocumentRecord | undefined> {
  const db = await getDb()
  return db.get('documents', id)
}

export async function getDocumentFile(id: string): Promise<ArrayBuffer | undefined> {
  const db = await getDb()
  return (await db.get('documentFiles', id))?.data
}

export async function addDocument(meta: DocumentRecord, data: ArrayBuffer): Promise<void> {
  const db = await getDb()
  const tx = db.transaction(['documents', 'documentFiles'], 'readwrite')
  await Promise.all([tx.objectStore('documents').put(meta), tx.objectStore('documentFiles').put({ id: meta.id, data }), tx.done])
  changed('documents')
}

export async function updateDocument(meta: DocumentRecord): Promise<void> {
  const db = await getDb()
  await db.put('documents', meta)
  changed('documents')
}

/** Supprime le document, son fichier, ses signets et annotations, et son favori. */
export async function deleteDocument(id: string): Promise<void> {
  const db = await getDb()
  const tx = db.transaction(['documents', 'documentFiles', 'marks', 'favorites'], 'readwrite')
  const marks = await tx.objectStore('marks').index('documentId').getAllKeys(id)
  await Promise.all([
    tx.objectStore('documents').delete(id),
    tx.objectStore('documentFiles').delete(id),
    ...marks.map((k) => tx.objectStore('marks').delete(k)),
    tx.objectStore('favorites').delete(`document:${id}`),
    tx.done,
  ])
  changed('documents')
  changed('marks')
  changed('favorites')
}

/* ---------- Signets et annotations ---------- */

export async function listMarks(documentId: string): Promise<MarkRecord[]> {
  const db = await getDb()
  return (await db.getAllFromIndex('marks', 'documentId', documentId)).sort((a, b) => a.page - b.page || a.createdAt - b.createdAt)
}

export async function saveMark(mark: MarkRecord): Promise<void> {
  const db = await getDb()
  await db.put('marks', mark)
  changed('marks')
}

export async function deleteMark(id: string): Promise<void> {
  const db = await getDb()
  await db.delete('marks', id)
  changed('marks')
}

/* ---------- Calibres étudiés ---------- */

export async function listStudy(): Promise<StudyRecord[]> {
  const db = await getDb()
  return db.getAll('study')
}

/** Note l'ouverture d'un calibre, et le cas échéant de la fiche d'un composant. */
export async function recordStudy(calibreId: string, componentId?: string): Promise<void> {
  const db = await getDb()
  const tx = db.transaction('study', 'readwrite')
  const now = Date.now()
  const current = (await tx.store.get(calibreId)) ?? { calibreId, firstOpenedAt: now, lastOpenedAt: now, components: [] }
  const components = componentId && !current.components.includes(componentId) ? [...current.components, componentId] : current.components
  await tx.store.put({ ...current, lastOpenedAt: now, components })
  await tx.done
  changed('study')
}

/* ---------- Jeu de montage ---------- */

export async function listAssemblies(): Promise<AssemblyRecord[]> {
  const db = await getDb()
  return db.getAll('assemblies')
}

export async function getAssembly(calibreId: string): Promise<AssemblyRecord | undefined> {
  const db = await getDb()
  return db.get('assemblies', calibreId)
}

export async function saveAssembly(record: AssemblyRecord): Promise<void> {
  const db = await getDb()
  await db.put('assemblies', record)
  changed('assemblies')
}

/* ---------- Parties des Chroniques ---------- */

export async function listAdventures(): Promise<AdventureRecord[]> {
  const db = await getDb()
  return db.getAll('adventures')
}

export async function getAdventure(adventureId: string): Promise<AdventureRecord | undefined> {
  const db = await getDb()
  return db.get('adventures', adventureId)
}

export async function saveAdventure(record: AdventureRecord): Promise<void> {
  const db = await getDb()
  await db.put('adventures', record)
  changed('adventures')
}

export async function deleteAdventure(adventureId: string): Promise<void> {
  const db = await getDb()
  await db.delete('adventures', adventureId)
  changed('adventures')
}