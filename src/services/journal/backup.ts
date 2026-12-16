import { getDb } from '../storage/db'
import type { AdventureRecord, AssemblyRecord, FavoriteRecord, InterventionRecord, NoteRecord, StudyRecord } from '../storage/records'

/**
 * Sauvegarde du Journal dans un fichier JSON, pour changer d'appareil ou se prémunir
 * d'un effacement des données du navigateur. Les PDF importés n'y figurent pas
 * (trop lourds) : il faut les réimporter.
 */
export const BACKUP_FORMAT = 'watchmakers-journal-backup'
/** v2 : parties des Chroniques ; v3 : jeu de montage. Les fichiers plus anciens restent acceptés. */
export const BACKUP_VERSION = 3

export interface Backup {
  format: typeof BACKUP_FORMAT
  version: number
  exportedAt: string
  answers: { key: string; choice: number }[]
  interventions: InterventionRecord[]
  notes: NoteRecord[]
  favorites: FavoriteRecord[]
  study: StudyRecord[]
  adventures: AdventureRecord[]
  assemblies: AssemblyRecord[]
}

export async function exportBackup(): Promise<Backup> {
  const db = await getDb()
  const [answers, interventions, notes, favorites, study, adventures, assemblies] = await Promise.all([
    db.getAll('answers'),
    db.getAll('interventions'),
    db.getAll('notes'),
    db.getAll('favorites'),
    db.getAll('study'),
    db.getAll('adventures'),
    db.getAll('assemblies'),
  ])
  return { format: BACKUP_FORMAT, version: BACKUP_VERSION, exportedAt: new Date().toISOString(), answers, interventions, notes, favorites, study, adventures, assemblies }
}

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null
const arrayOf = (v: unknown, key: string) => Array.isArray(v) && v.every((x) => isObj(x) && typeof x[key] === 'string')

/** Contrôle la forme d'un fichier de sauvegarde avant toute écriture. */
export function parseBackup(text: string): Backup {
  let data: unknown
  try {
    data = JSON.parse(text)
  } catch {
    throw new Error('Fichier illisible : ce n’est pas une sauvegarde du Journal.')
  }
  if (!isObj(data) || data.format !== BACKUP_FORMAT) throw new Error('Ce fichier n’est pas une sauvegarde du Journal.')
  if (typeof data.version !== 'number' || data.version > BACKUP_VERSION) {
    throw new Error('Sauvegarde produite par une version plus récente de l’application.')
  }
  const ok =
    arrayOf(data.answers, 'key') &&
    (data.answers as Record<string, unknown>[]).every((a) => typeof a.choice === 'number') &&
    arrayOf(data.interventions, 'id') &&
    arrayOf(data.notes, 'id') &&
    arrayOf(data.favorites, 'key') &&
    arrayOf(data.study, 'calibreId') &&
    (data.adventures === undefined || arrayOf(data.adventures, 'adventureId')) &&
    (data.assemblies === undefined || arrayOf(data.assemblies, 'calibreId'))
  if (!ok) throw new Error('Sauvegarde incomplète ou endommagée.')
  return {
    ...(data as unknown as Backup),
    adventures: (data.adventures as AdventureRecord[] | undefined) ?? [],
    assemblies: (data.assemblies as AssemblyRecord[] | undefined) ?? [],
  }
}

/** Fusionne la sauvegarde dans la base : les éléments de même identifiant sont remplacés. */
export async function importBackup(backup: Backup): Promise<void> {
  const db = await getDb()
  const tx = db.transaction(['answers', 'interventions', 'notes', 'favorites', 'study', 'adventures', 'assemblies'], 'readwrite')
  await Promise.all([
    ...backup.answers.map((a) => tx.objectStore('answers').put({ key: a.key, choice: a.choice })),
    ...backup.interventions.map((i) => tx.objectStore('interventions').put(i)),
    ...backup.notes.map((n) => tx.objectStore('notes').put(n)),
    ...backup.favorites.map((f) => tx.objectStore('favorites').put(f)),
    ...backup.study.map((s) => tx.objectStore('study').put(s)),
    ...backup.adventures.map((a) => tx.objectStore('adventures').put(a)),
    ...backup.assemblies.map((a) => tx.objectStore('assemblies').put(a)),
    tx.done,
  ])
}
