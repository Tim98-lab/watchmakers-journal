import { describe, expect, it } from 'vitest'
import { MODULES, getModule } from './modules'

describe('MODULES', () => {
  it('contient exactement les six modules du cahier des charges', () => {
    expect(MODULES.map((m) => m.id)).toEqual([
      'atelier',
      'academie',
      'chroniques',
      'musee',
      'bibliotheque',
      'journal',
    ])
  })

  it('a des chemins uniques et sans barre oblique', () => {
    const paths = MODULES.map((m) => m.path)
    expect(new Set(paths).size).toBe(paths.length)
    paths.forEach((p) => expect(p).toMatch(/^[a-z]+$/))
  })

  it("ne livre jamais les fonctionnalités avant l'interface", () => {
    MODULES.forEach((m) => expect(m.featuresPhase).toBeGreaterThanOrEqual(m.interfacePhase))
  })

  it('getModule retrouve un module par identifiant', () => {
    expect(getModule('musee').title).toBe('Musée')
  })
})
