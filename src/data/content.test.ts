import { describe, expect, it } from 'vitest'
import { LIBRARY_DOCUMENTS } from './bibliotheque'
import { INVESTIGATIONS } from './chroniques'
import { JOURNAL_SECTIONS } from './journal'
import { MUSEUM_CATEGORIES } from './musee'
import { PARCOURS } from './parcours'

const ID_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/

/** Vérifie qu'une liste a des identifiants uniques, utilisables dans une URL. */
function expectValidIds(items: readonly { id: string }[]) {
  const ids = items.map((i) => i.id)
  expect(new Set(ids).size).toBe(ids.length)
  ids.forEach((id) => expect(id).toMatch(ID_PATTERN))
}

describe('contenus de référence (CLAUDE.md §5)', () => {
  it('Académie : six parcours, chacun avec des notions', () => {
    expect(PARCOURS).toHaveLength(6)
    expectValidIds(PARCOURS)
    PARCOURS.forEach((p) => expect(p.topics.length).toBeGreaterThan(0))
  })

  it('Chroniques : cinq enquêtes numérotées, la nature toujours indiquée', () => {
    expect(INVESTIGATIONS).toHaveLength(5)
    expectValidIds(INVESTIGATIONS)
    expect(INVESTIGATIONS.map((i) => i.number)).toEqual([1, 2, 3, 4, 5])
    // Seule l'enquête contemporaine est une fiction.
    expect(INVESTIGATIONS.filter((i) => i.nature === 'fiction').map((i) => i.id)).toEqual(['montre-arretee'])
  })

  it('Musée : les huit catégories du cahier des charges', () => {
    expect(MUSEUM_CATEGORIES).toHaveLength(8)
    expectValidIds(MUSEUM_CATEGORIES)
  })

  it('Bibliothèque : aucun fichier intégré sans droits vérifiés', () => {
    expectValidIds(LIBRARY_DOCUMENTS)
    LIBRARY_DOCUMENTS.forEach((d) => {
      if (d.rights !== 'verifie') expect(d.file).toBeNull()
    })
  })

  it('Journal : rubriques uniques', () => {
    expectValidIds(JOURNAL_SECTIONS)
  })
})
