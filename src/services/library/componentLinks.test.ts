import { describe, expect, it } from 'vitest'
import { countByCalibre, isLinked, linkKey, normalizeLinks, parseLink } from './componentLinks'

describe('Liens document ↔ composant', () => {
  it('distingue les pièces de même identifiant dans des calibres différents', () => {
    const keys = [linkKey('eta-2824-2', 'barillet')]
    expect(isLinked(keys, 'eta-2824-2', 'barillet')).toBe(true)
    expect(isLinked(keys, 'unitas-6497', 'barillet')).toBe(false)
    expect(isLinked(keys, 'valjoux-7750', 'barillet')).toBe(false)
  })

  it('lit les liens enregistrés sans calibre comme des pièces du 6497', () => {
    expect(parseLink('ancre')).toEqual({ calibreId: 'unitas-6497', componentId: 'ancre' })
    expect(isLinked(['ancre'], 'unitas-6497', 'ancre')).toBe(true)
    expect(isLinked(['ancre'], 'eta-2824-2', 'ancre')).toBe(false)
  })

  it('réécrit les anciens liens au format complet, sans doublon', () => {
    expect(normalizeLinks(['ancre', 'unitas-6497/ancre', 'eta-2824-2/rotor'])).toEqual(['unitas-6497/ancre', 'eta-2824-2/rotor'])
  })

  it('compte les composants liés par calibre', () => {
    expect(countByCalibre(['ancre', 'unitas-6497/barillet', 'valjoux-7750/came'])).toEqual([
      { calibreId: 'unitas-6497', count: 2 },
      { calibreId: 'valjoux-7750', count: 1 },
    ])
  })
})
