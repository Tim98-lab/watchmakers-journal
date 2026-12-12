import { openDB, type DBSchema, type IDBPDatabase, type IDBPTransaction, type StoreNames } from 'idb'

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
  // Phases 4 à 6 : sauvegardes de simulation, progression, annotations, journal, favoris.
}

type UpgradeTx = IDBPTransaction<WatchmakerDB, StoreNames<WatchmakerDB>[], 'versionchange'>
type Migration = (db: IDBPDatabase<WatchmakerDB>, tx: UpgradeTx) => void

const MIGRATIONS: readonly Migration[] = [
  // v1 — magasin des préférences
  (db) => {
    db.createObjectStore('settings', { keyPath: 'key' })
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
