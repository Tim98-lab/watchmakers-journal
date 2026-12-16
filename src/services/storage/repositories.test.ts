import 'fake-indexeddb/auto'
import { afterEach, describe, expect, it } from 'vitest'
import { getIntervention as getScenarios, getMovement } from '../../simulation/movements'
import { applyAction, createIntervention } from '../../simulation/engine/intervention'
import { buildReport } from '../../simulation/engine/report'
import { ACHIEVEMENTS, type JournalSnapshot } from '../journal/achievements'
import { exportBackup, importBackup, parseBackup } from '../journal/backup'
import { countOperations } from '../journal/operations'
import { summarizeReport } from '../journal/summary'
import { searchPageText } from '../pdf/search'
import { LONGITUDE_ADVENTURE } from '../../features/chroniques/investigations/longitude/adventure'
import { createState } from '../../features/chroniques/engine/reducer'
import { DB_NAME, DB_VERSION, closeDbForTests, getDb } from './db'
import {
  addDocument,
  deleteAnswers,
  deleteDocument,
  getAdventure,
  getAssembly,
  getDocumentFile,
  isFavorite,
  listDocuments,
  listInterventions,
  listMarks,
  listStudy,
  loadAnswers,
  putAnswer,
  recordStudy,
  saveAdventure,
  saveAssembly,
  saveIntervention,
  saveMark,
  saveNote,
  subscribeData,
  toggleFavorite,
} from './repositories'
import type { DocumentRecord } from './records'

afterEach(async () => {
  await closeDbForTests()
  await new Promise<void>((resolve, reject) => {
    const req = indexedDB.deleteDatabase(DB_NAME)
    req.onsuccess = () => resolve()
    req.onerror = () => reject(req.error)
  })
})

const movement = getMovement('unitas-6497')!
const { rules, scenarios } = getScenarios('unitas-6497')!
const scenario = scenarios[0]!

const docMeta = (id: string): DocumentRecord => ({
  id,
  title: 'Traité',
  author: 'Saunier',
  year: 1887,
  kind: 'traité',
  catalogId: 'saunier-1887',
  fileName: 'saunier.pdf',
  size: 4,
  components: ['ancre'],
  addedAt: 1,
  lastPage: 1,
})

describe('migrations v1 → v4', () => {
  it('ajoute les magasins de la phase 6 sans perdre les préférences', async () => {
    // Base créée en v1 par une version précédente de l'application.
    await new Promise<void>((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1)
      req.onupgradeneeded = () => req.result.createObjectStore('settings', { keyPath: 'key' })
      req.onsuccess = () => {
        const tx = req.result.transaction('settings', 'readwrite')
        tx.objectStore('settings').put({ key: 'introVue', value: true, updatedAt: 0 })
        tx.oncomplete = () => {
          req.result.close()
          resolve()
        }
      }
      req.onerror = () => reject(req.error)
    })
    const db = await getDb()
    expect(db.version).toBe(DB_VERSION)
    for (const store of ['answers', 'interventions', 'notes', 'favorites', 'documents', 'documentFiles', 'marks', 'study', 'adventures', 'assemblies']) {
      expect([...db.objectStoreNames]).toContain(store)
    }
    expect((await db.get('settings', 'introVue'))?.value).toBe(true)
  })
})

describe('données du Journal', () => {
  it('réponses : écriture, relecture, effacement', async () => {
    await putAnswer('a', 1)
    await putAnswer('b', 2)
    await deleteAnswers(['a'])
    expect(await loadAnswers()).toEqual({ b: 2 })
  })

  it('interventions : l’état sauvegardé se reprend et le résumé reflète le bilan', async () => {
    let state = createIntervention(movement, scenario)
    state = applyAction(movement, rules, state, { type: 'desarmer' }).state
    const summary = summarizeReport(buildReport(movement, rules, scenario, state))
    await saveIntervention({
      id: 'i1',
      calibreId: movement.id,
      scenarioId: scenario.id,
      scenarioTitle: scenario.title,
      startedAt: 1,
      updatedAt: 2,
      finishedAt: 2,
      state,
      summary,
    })
    const [saved] = await listInterventions()
    expect(saved?.state).toEqual(state)
    expect(saved?.summary?.findings.length).toBe(scenario.defects.length)
    expect(countOperations(saved!.state).operations).toBeGreaterThan(0)
  })

  it('favoris : bascule et notification des écrans', async () => {
    const topics: string[] = []
    const unsub = subscribeData((t) => topics.push(t))
    expect(await toggleFavorite({ key: 'musee:harrison-h4', kind: 'musee', label: 'H4', path: '/musee/harrison-h4' })).toBe(true)
    expect(await isFavorite('musee:harrison-h4')).toBe(true)
    expect(await toggleFavorite({ key: 'musee:harrison-h4', kind: 'musee', label: 'H4', path: '/musee/harrison-h4' })).toBe(false)
    unsub()
    expect(topics).toEqual(['favorites', 'favorites'])
  })

  it('documents : le fichier est rangé à part et tout est supprimé ensemble', async () => {
    const data = new TextEncoder().encode('%PDF').buffer
    await addDocument(docMeta('d1'), data)
    await saveMark({ id: 'm1', documentId: 'd1', page: 3, kind: 'signet', text: '', createdAt: 1 })
    await toggleFavorite({ key: 'document:d1', kind: 'document', label: 'Traité', path: '/bibliotheque/lire/d1' })
    expect((await listDocuments()).map((d) => d.id)).toEqual(['d1'])
    expect(new Uint8Array((await getDocumentFile('d1'))!)).toEqual(new Uint8Array(data))
    await deleteDocument('d1')
    expect(await listDocuments()).toEqual([])
    expect(await getDocumentFile('d1')).toBeUndefined()
    expect(await listMarks('d1')).toEqual([])
    expect(await isFavorite('document:d1')).toBe(false)
  })

  it('calibres étudiés : composants consultés sans doublon', async () => {
    await recordStudy('unitas-6497')
    await recordStudy('unitas-6497', 'ancre')
    await recordStudy('unitas-6497', 'ancre')
    const [s] = await listStudy()
    expect(s?.components).toEqual(['ancre'])
  })

  it('sauvegarde : export puis restauration dans une base vide', async () => {
    await putAnswer('lecon:x/y:q', 0)
    await saveNote({ id: 'n1', title: 'Note', body: 'texte', createdAt: 1, updatedAt: 1 })
    await saveAdventure({ ...createState(LONGITUDE_ADVENTURE, 1), clues: ['journal-midi'] })
    await saveAssembly({ calibreId: 'unitas-6497', updatedAt: 1, results: { rouage: { apprenti: 2 } }, completed: false, run: null })
    const backup = parseBackup(JSON.stringify(await exportBackup()))
    await closeDbForTests()
    await new Promise<void>((resolve) => {
      const req = indexedDB.deleteDatabase(DB_NAME)
      req.onsuccess = () => resolve()
    })
    await importBackup(backup)
    expect(await loadAnswers()).toEqual({ 'lecon:x/y:q': 0 })
    const db = await getDb()
    expect((await db.get('notes', 'n1'))?.body).toBe('texte')
    expect((await getAdventure(LONGITUDE_ADVENTURE.id))?.clues).toEqual(['journal-midi'])
    expect((await getAssembly('unitas-6497'))?.results).toEqual({ rouage: { apprenti: 2 } })
  })

  it('sauvegarde : un fichier v1, sans parties des Chroniques, reste accepté', () => {
    const v1 = { format: 'watchmakers-journal-backup', version: 1, exportedAt: '', answers: [], interventions: [], notes: [], favorites: [], study: [] }
    expect(parseBackup(JSON.stringify(v1))).toMatchObject({ adventures: [], assemblies: [] })
  })

  it('sauvegarde : un fichier étranger est refusé', () => {
    expect(() => parseBackup('{"format":"autre"}')).toThrow()
    expect(() => parseBackup('pas du json')).toThrow()
    expect(() => parseBackup('{"format":"watchmakers-journal-backup","version":1,"answers":[{"key":1}]}')).toThrow()
  })
})

describe('recherche dans les PDF', () => {
  it('ignore accents et majuscules, compte les occurrences', () => {
    const hit = searchPageText(4, 'De l’Échappement à ancre. Les échappements libres…', 'echappement')
    expect(hit?.page).toBe(4)
    expect(hit?.count).toBe(2)
    expect(hit?.snippet).toContain('Échappement')
    expect(searchPageText(1, 'balancier', 'spiral')).toBeNull()
    expect(searchPageText(1, 'balancier', 'b')).toBeNull()
  })
})

describe('succès', () => {
  const empty: JournalSnapshot = { answers: {}, interventions: [], notes: [], favorites: [], documents: [], study: [], adventures: [], assemblies: [] }

  it('aucun succès sans données', () => {
    expect(ACHIEVEMENTS.filter((a) => a.test(empty))).toEqual([])
  })

  it('identifiants uniques', () => {
    const ids = ACHIEVEMENTS.map((a) => a.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('une aventure terminée sans aide conclut l’enquête', () => {
    const base = { schema: 1, location: 'wapping', visited: [], examined: [], talked: [], presented: [], clues: [], flags: [], startedAt: 0, updatedAt: 0 } as const
    const won: JournalSnapshot['adventures'][number] = { ...base, adventureId: 'longitude', finishedAt: 5, puzzles: { p: { solved: true, wrong: 1, hints: 0, revealed: false } } }
    const helped: typeof won = { ...won, puzzles: { p: { solved: true, wrong: 0, hints: 2, revealed: false } } }
    const ids = (adventures: JournalSnapshot['adventures']) => ACHIEVEMENTS.filter((a) => a.test({ ...empty, adventures })).map((a) => a.id)
    expect(ids([won])).toEqual(['premiere-enquete', 'aventure-sans-aide'])
    expect(ids([helped])).toEqual(['premiere-enquete'])
    expect(ids([{ ...won, finishedAt: undefined }])).toEqual([])
  })

  it('le montage des trois calibres se calcule à partir des étapes réussies', () => {
    const done = (calibreId: string, completed = true) => ({ calibreId, completed, updatedAt: 0, results: {}, run: null })
    const ids = (assemblies: JournalSnapshot['assemblies']) => ACHIEVEMENTS.filter((a) => a.test({ ...empty, assemblies })).map((a) => a.id)
    expect(ids([done('unitas-6497', false)])).toEqual([])
    expect(ids([done('unitas-6497')])).toEqual(['premier-montage'])
    expect(ids([done('unitas-6497'), done('eta-2824-2'), done('valjoux-7750')])).toEqual(['premier-montage', 'trois-calibres'])
  })

  it('un document importé débloque « Bibliophile »', () => {
    const s = { ...empty, documents: [docMeta('d')] }
    expect(ACHIEVEMENTS.filter((a) => a.test(s)).map((a) => a.id)).toEqual(['bibliotheque'])
  })
})
