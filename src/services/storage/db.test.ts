import 'fake-indexeddb/auto'
import { afterEach, describe, expect, it } from 'vitest'
import { DB_NAME, DB_VERSION, closeDbForTests, getDb, getSetting, setSetting } from './db'

afterEach(async () => {
  await closeDbForTests()
  await new Promise<void>((resolve, reject) => {
    const req = indexedDB.deleteDatabase(DB_NAME)
    req.onsuccess = () => resolve()
    req.onerror = () => reject(req.error)
  })
})

describe('base IndexedDB', () => {
  it('crée la base à la dernière version avec ses magasins', async () => {
    const db = await getDb()
    expect(db.version).toBe(DB_VERSION)
    expect([...db.objectStoreNames]).toContain('settings')
  })

  it('enregistre puis relit une préférence', async () => {
    await setSetting('introVue', true)
    expect(await getSetting<boolean>('introVue')).toBe(true)
    expect(await getSetting('inexistante')).toBeUndefined()
  })

  it('conserve les données après réouverture', async () => {
    await setSetting('calibre', 'Unitas 6497')
    await closeDbForTests()
    expect(await getSetting<string>('calibre')).toBe('Unitas 6497')
  })
})
