import { openDB, type DBSchema, type IDBPDatabase, type IDBPTransaction, type StoreNames } from 'idb'
import type { AdventureRecord, AssemblyRecord, DocumentFileRecord, DocumentRecord, FavoriteRecord, InterventionRecord, MarkRecord, NoteRecord, StudyRecord } from './records'

/**
 * Base IndexedDB locale de l'application (aucun serveur).
 *
 * Évolution du schéma : chaque version ajoute UNE migration à la fin de MIGRATIONS.
 * Ne jamais modifier une migration déjà publiée : les appareils des utilisateurs
 * l'ont déjà exécutée. La version de la base est la longueur du tableau.
 */
export const DB_NAME = 'watchmakers-journal'

export interface SettingRecord {
  key: string
  value: unknown
  updatedAt: number
}

export interface WatchmakerDB extends DBSchema {
  /** Préférences et métadonnées de l'application (clé → valeur). */
  settings: {
    key: string
    value: SettingRecord
  }
  /** Réponses de l'Académie et des Chroniques (clé de question → choix). */
  answers: {
    key: string
    value: { key: string; choice: number }
  }
  interventions: {
    key: string
    value: InterventionRecord
    indexes: { updatedAt: number }
  }
  notes: {
    key: string
    value: NoteRecord
    indexes: { updatedAt: number }
  }
  favorites: {
    key: string
    value: FavoriteRecord
  }
  documents: {
    key: string
    value: DocumentRecord
  }
  documentFiles: {
    key: string
    value: DocumentFileRecord
  }
  marks: {
    key: string
    value: MarkRecord
    indexes: { documentId: string }
  }
  study: {
    key: string
    value: StudyRecord
  }
  /** Parties des enquêtes des Chroniques (une par enquête). */
  adventures: {
    key: string
    value: AdventureRecord
  }
  /** Jeu de montage (un enregistrement par calibre). */
  assemblies: {
    key: string
    value: AssemblyRecord
  }
}

type UpgradeTx = IDBPTransaction<WatchmakerDB, StoreNames<WatchmakerDB>[], 'versionchange'>
type Migration = (db: IDBPDatabase<WatchmakerDB>, tx: UpgradeTx) => void

const MIGRATIONS: readonly Migration[] = [
  // v1 — magasin des préférences
  (db) => {
    db.createObjectStore('settings', { keyPath: 'key' })
  },
  // v2 — phase 6 : progression, interventions, notes, favoris, bibliothèque, calibres étudiés
  (db) => {
    db.createObjectStore('answers', { keyPath: 'key' })
    db.createObjectStore('interventions', { keyPath: 'id' }).createIndex('updatedAt', 'updatedAt')
    db.createObjectStore('notes', { keyPath: 'id' }).createIndex('updatedAt', 'updatedAt')
    db.createObjectStore('favorites', { keyPath: 'key' })
    db.createObjectStore('documents', { keyPath: 'id' })
    db.createObjectStore('documentFiles', { keyPath: 'id' })
    db.createObjectStore('marks', { keyPath: 'id' }).createIndex('documentId', 'documentId')
    db.createObjectStore('study', { keyPath: 'calibreId' })
  },
  // v3 — Chroniques au format aventure : état de partie de chaque enquête
  (db) => {
    db.createObjectStore('adventures', { keyPath: 'adventureId' })
  },
  // v4 — Atelier : jeu de montage des calibres
  (db) => {
    db.createObjectStore('assemblies', { keyPath: 'calibreId' })
  },
]

export const DB_VERSION = MIGRATIONS.length

let dbPromise: Promise<IDBPDatabase<WatchmakerDB>> | null = null

/** Ouvre (une seule fois) la base et applique les migrations manquantes. */
export function getDb(): Promise<IDBPDatabase<WatchmakerDB>> {
  if (typeof indexedDB === 'undefined') {
    return Promise.reject(new StorageUnavailableError())
  }
  dbPromise ??= openDB<WatchmakerDB>(DB_NAME, DB_VERSION, {
    upgrade(db, oldVersion, _newVersion, tx) {
      for (let v = oldVersion; v < MIGRATIONS.length; v++) {
        MIGRATIONS[v]?.(db, tx)
      }
    },
    blocking() {
      // Une version plus récente de l'application (autre onglet) attend : on libère la base.
      dbPromise?.then((db) => db.close()).catch(() => undefined)
      dbPromise = null
    },
  }).catch((err: unknown) => {
    dbPromise = null
    throw err
  })
  return dbPromise
}

export async function getSetting<T>(key: string): Promise<T | undefined> {
  const db = await getDb()
  const record = await db.get('settings', key)
  return record?.value as T | undefined
}

export async function setSetting(key: string, value: unknown): Promise<void> {
  const db = await getDb()
  await db.put('settings', { key, value, updatedAt: Date.now() })
}

/** Réservé aux tests : ferme la connexion courante. */
export async function closeDbForTests(): Promise<void> {
  if (dbPromise) {
    const db = await dbPromise
    db.close()
    dbPromise = null
  }
}

export class StorageUnavailableError extends Error {
  constructor() {
    super("IndexedDB n'est pas disponible dans ce navigateur (navigation privée ?).")
    this.name = 'StorageUnavailableError'
  }
}
