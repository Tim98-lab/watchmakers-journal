import { describe, expect, it } from 'vitest'
import { applyAction, createState } from '../../engine/reducer'
import { summarize } from '../../engine/score'
import type { AdventureAction, AdventureState } from '../../engine/types'
import { validateAdventure } from '../../engine/validate'
import { MONTRE_ARRETEE_ADVENTURE as adv } from './adventure'

describe('Le mystère de la montre arrêtée', () => {
  it('données valides : références, solutions, aucune impasse', () => {
    expect(validateAdventure(adv)).toEqual([])
    for (const c of adv.clues) for (const i of c.src ?? []) expect(adv.sources[i], `source ${i} de ${c.id}`).toBeDefined()
    for (const p of adv.puzzles) expect(new Set(p.hints).size, p.id).toBe(3)
  })

  it('les chiffres concordent', () => {
    const marches = [4, 6, -2, 1, 0, 3]
    expect(marches.reduce((a, b) => a + b, 0) / marches.length).toBe(2)
    expect(Math.max(...marches) - Math.min(...marches)).toBe(8)
    // Ressort conservé en 2006, porté chaque matin jusqu'en 2019 : treize ans.
    expect(2019 - 2006).toBe(13)
    expect(2019 - 1999).toBe(20)
  })

  it('se joue de bout en bout comme le ferait un joueur', () => {
    let s: AdventureState = createState(adv, 0)
    const play = (a: AdventureAction) => {
      const r = applyAction(adv, s, a, 1)
      expect(r.refused, JSON.stringify(a)).toBeUndefined()
      s = r.state
      return r
    }

    // Chapitre 1 : le comptoir.
    play({ type: 'talk', character: 'helene', topic: 'montre' })
    play({ type: 'examine', hotspot: 'montre' })
    play({ type: 'attempt', puzzle: 'couronne', answer: { kind: 'choice', index: 1 } })
    play({ type: 'examine', hotspot: 'cle-fond' })
    expect(play({ type: 'attempt', puzzle: 'rochet', answer: { kind: 'choice', index: 3 } }).events).toContainEqual({ kind: 'wrong', id: 'rochet' })
    const ch2 = play({ type: 'attempt', puzzle: 'rochet', answer: { kind: 'choice', index: 2 } })
    expect(ch2.events).toContainEqual({ kind: 'location', id: 'bureau' })

    // Chapitre 2 : le bureau du père.
    play({ type: 'travel', location: 'bureau' })
    play({ type: 'talk', character: 'julien', topic: 'jour' })
    // Sans le manuel ni le carnet, Julien n'est pas encore confronté.
    expect(applyAction(adv, s, { type: 'talk', character: 'julien', topic: 'coupable' }, 1).refused).toBeDefined()
    play({ type: 'examine', hotspot: 'livre' })
    play({ type: 'examine', hotspot: 'carnet' })
    play({ type: 'examine', hotspot: 'ticket' })
    play({ type: 'talk', character: 'julien', topic: 'coupable' })
    const ch3 = play({ type: 'attempt', puzzle: 'julien', answer: { kind: 'choice', index: 2 } })
    expect(ch3.events).toContainEqual({ kind: 'location', id: 'etabli' })
    expect(ch3.events).toContainEqual({ kind: 'hypothesis', id: 'julien', status: 'resolue' })

    // Chapitre 3 : l'établi.
    play({ type: 'travel', location: 'etabli' })
    play({ type: 'talk', character: 'odile', topic: 'methode' })
    play({ type: 'attempt', puzzle: 'desarmer', answer: { kind: 'choice', index: 0 } })
    const ch4 = play({ type: 'attempt', puzzle: 'pas-gauche', answer: { kind: 'choice', index: 1 } })
    expect(ch4.events).toContainEqual({ kind: 'location', id: 'reserve' })
    expect(ch4.events).toContainEqual({ kind: 'location', id: 'expertise' })

    // Chapitre 4 : l'expertise d'abord, puis la réserve (ordre libre).
    play({ type: 'travel', location: 'expertise' })
    play({ type: 'examine', hotspot: 'binoculaire' })
    play({ type: 'examine', hotspot: 'plateau' })
    play({ type: 'attempt', puzzle: 'ticket', answer: { kind: 'choice', index: 0 } })
    play({ type: 'travel', location: 'reserve' })
    const ch5 = play({ type: 'attempt', puzzle: 'bonne-piece', answer: { kind: 'choice', index: 1 } })
    expect(ch5.events).toContainEqual({ kind: 'location', id: 'labo' })

    // Chapitre 5 : la mesure.
    play({ type: 'travel', location: 'labo' })
    play({ type: 'attempt', puzzle: 'six-positions', answer: { kind: 'choice', index: 1 } })

    // Chapitre 6 : le bilan.
    play({ type: 'travel', location: 'comptoir' })
    play({ type: 'talk', character: 'helene', topic: 'bilan' })
    // Sans preuve du contrôle final, le bilan est refusé.
    const weak = play({ type: 'attempt', puzzle: 'bilan', answer: { kind: 'evidence', recommendation: 'juste', clues: ['usage-normal', 'barillet-origine', 'aucune-substitution'] } })
    expect(weak.events).toContainEqual({ kind: 'wrong', id: 'bilan' })
    const end = play({ type: 'attempt', puzzle: 'bilan', answer: { kind: 'evidence', recommendation: 'juste', clues: ['cassure-oeil', 'barillet-origine', 'six-positions'] } })
    expect(end.events).toContainEqual({ kind: 'finished', outcome: 'juste' })
    expect(summarize(adv, s)).toMatchObject({ solved: 9, finished: true })
  })
})
