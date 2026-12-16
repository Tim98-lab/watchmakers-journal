import { describe, expect, it } from 'vitest'
import type { CalibreId } from '../types/calibre'
import { CALIBRES, getCalibre, getCalibreStatus, VALIDATED_CALIBRES } from './calibres'

describe('catalogue des calibres', () => {
  it('suit l’ordre imposé : Unitas 6497, ETA 2824-2, Valjoux 7750', () => {
    expect(CALIBRES.map((c) => c.id)).toEqual(['unitas-6497', 'eta-2824-2', 'valjoux-7750'])
  })

  it('forme une chaîne : chaque calibre dépend du précédent', () => {
    CALIBRES.forEach((c, i) => {
      expect(c.prerequisite).toBe(i === 0 ? null : CALIBRES[i - 1]?.id)
    })
  })

  it('getCalibre renvoie undefined pour un identifiant inconnu', () => {
    expect(getCalibre('omega-321')).toBeUndefined()
  })
})

describe('getCalibreStatus', () => {
  const must = (id: CalibreId) => {
    const c = getCalibre(id)
    if (!c) throw new Error(`Calibre absent du catalogue : ${id}`)
    return c
  }
  const unitas = must('unitas-6497')
  const eta = must('eta-2824-2')
  const valjoux = must('valjoux-7750')
  const none = new Set<CalibreId>()

  it('n’ouvre qu’un seul calibre à la fois', () => {
    expect(getCalibreStatus(unitas, none)).not.toBe('verrouille')
    expect(getCalibreStatus(eta, none)).toBe('verrouille')
    expect(getCalibreStatus(valjoux, none)).toBe('verrouille')
  })

  it('déverrouille le calibre suivant une fois le précédent validé', () => {
    const validated = new Set<CalibreId>(['unitas-6497'])
    expect(getCalibreStatus(eta, validated)).not.toBe('verrouille')
    expect(getCalibreStatus(valjoux, validated)).toBe('verrouille')
  })

  it('les trois calibres sont ouverts ; le 7750 attend encore sa validation', () => {
    for (const c of CALIBRES) expect(getCalibreStatus(c), c.id).toBe('disponible')
    expect([...VALIDATED_CALIBRES]).toEqual(['unitas-6497', 'eta-2824-2'])
  })
})
