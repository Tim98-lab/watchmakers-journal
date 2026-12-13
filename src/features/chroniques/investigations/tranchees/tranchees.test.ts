import { describe, expect, it } from 'vitest'
import { applyAction, createState } from '../../engine/reducer'
import { summarize } from '../../engine/score'
import type { AdventureAction, AdventureState } from '../../engine/types'
import { validateAdventure } from '../../engine/validate'
import { TRANCHEES_ADVENTURE as adv } from './adventure'

describe('Le temps des tranchées', () => {
  it('données valides : références, solutions, aucune impasse', () => {
    expect(validateAdventure(adv)).toEqual([])
    for (const c of adv.clues) for (const i of c.src ?? []) expect(adv.sources[i], `source ${i} de ${c.id}`).toBeDefined()
    for (const p of adv.puzzles) expect(new Set(p.hints).size, p.id).toBe(3)
  })

  it('les données construites concordent entre elles', () => {
    // Rapport de l'observateur : A à 8 h 58 (2 min d'avance), B à 9 h 01 (1 min de retard).
    const avanceA = (20 - 15) * 24 // montre de Hale, réglée le 15, +24 s/j
    const retardB = (20 - 17) * 20 // montre du capitaine de B, réglée le 17, −20 s/j
    expect(avanceA).toBe(120)
    expect(retardB).toBe(60)
    expect(avanceA + retardB).toBe(180)
    // Cahier de l'infirmière : 17 et 19 juin à 9 h.
    expect((17 - 15) * 24).toBe(48)
    expect((19 - 15) * 24).toBe(96)
    // Carnet de Pike : 18 et 19 juin à 9 h.
    expect([(18 - 17) * 20, (19 - 17) * 20]).toEqual([20, 40])
  })

  it('se joue de bout en bout comme le ferait un joueur', () => {
    let s: AdventureState = createState(adv, 0)
    const play = (a: AdventureAction) => {
      const r = applyAction(adv, s, a, 1)
      expect(r.refused, JSON.stringify(a)).toBeUndefined()
      s = r.state
      return r
    }

    // Chapitre 1 : l'atelier Dufresne.
    play({ type: 'talk', character: 'hale', topic: 'repetition' })
    play({ type: 'talk', character: 'hale', topic: 'montre' })
    play({ type: 'examine', hotspot: 'montre-hale' })
    expect(play({ type: 'attempt', puzzle: 'grille', answer: { kind: 'choice', index: 0 } }).events).toContainEqual({ kind: 'wrong', id: 'grille' })
    play({ type: 'attempt', puzzle: 'grille', answer: { kind: 'choice', index: 1 } })
    play({ type: 'talk', character: 'germaine', topic: 'atelier' })
    play({ type: 'talk', character: 'germaine', topic: 'heure' })
    const ch2 = play({ type: 'attempt', puzzle: 'poignet', answer: { kind: 'selection', ids: ['grille', 'anses', 'radium'] } })
    expect(ch2.events).toContainEqual({ kind: 'chapter', id: 'gare' })
    expect(ch2.events).toContainEqual({ kind: 'location', id: 'gare' })

    // Chapitre 2 : la gare, et la fausse piste de l'heure d'été.
    play({ type: 'travel', location: 'gare' })
    play({ type: 'talk', character: 'roussel', topic: 'heure' })
    play({ type: 'talk', character: 'roussel', topic: 'soldats' })
    play({ type: 'examine', hotspot: 'affiche' })
    const ch3 = play({ type: 'attempt', puzzle: 'heure-ete', answer: { kind: 'choice', index: 1 } })
    expect(ch3.events).toContainEqual({ kind: 'hypothesis', id: 'ete', status: 'resolue' })
    expect(ch3.events).toContainEqual({ kind: 'location', id: 'cantonnement' })
    expect(ch3.events).toContainEqual({ kind: 'location', id: 'poste-secours' })

    // Chapitre 3 : poste de secours d'abord, puis le cantonnement (ordre libre).
    play({ type: 'travel', location: 'poste-secours' })
    play({ type: 'talk', character: 'laing', topic: 'montre' })
    play({ type: 'talk', character: 'laing', topic: 'hale' })
    play({ type: 'examine', hotspot: 'cahier-laing' })
    play({ type: 'attempt', puzzle: 'marche-hale', answer: { kind: 'numeric', value: 24 } })
    play({ type: 'travel', location: 'cantonnement' })
    play({ type: 'talk', character: 'pike', topic: 'montre' })
    play({ type: 'talk', character: 'pike', topic: 'b-company' })
    play({ type: 'examine', hotspot: 'carnet-pike' })
    play({ type: 'examine', hotspot: 'rapport-observateur' })
    play({ type: 'attempt', puzzle: 'observateur', answer: { kind: 'choice', index: 0 } })
    // Le poste de commandement n'ouvre qu'après l'aveu de Pike.
    expect(s.visited).not.toContain('commandement')
    const ch4 = play({ type: 'present', character: 'pike', clue: 'visite-pike' })
    expect(ch4.events).toContainEqual({ kind: 'clue', id: 'ref-b' })
    expect(ch4.events).toContainEqual({ kind: 'location', id: 'commandement' })

    // Chapitre 4 : l'heure de la brigade.
    play({ type: 'travel', location: 'commandement' })
    play({ type: 'talk', character: 'davies', topic: 'brigade' })
    play({ type: 'attempt', puzzle: 'references', answer: { kind: 'selection', ids: ['pike', 'davies'] } })
    play({ type: 'attempt', puzzle: 'trois-minutes', answer: { kind: 'numeric', value: 180 } })
    play({ type: 'talk', character: 'davies', topic: 'procedure' })
    play({ type: 'examine', hotspot: 'fiche-synchro' })
    const ch5 = play({
      type: 'attempt',
      puzzle: 'heure-h',
      answer: { kind: 'ordering', order: ['telephone', 'reference', 'reunir', 'signal', 'renouveler'] },
    })
    expect(ch5.events).toContainEqual({ kind: 'chapter', id: 'rapport' })

    // Chapitre 5 : le rapport, à l'atelier.
    play({ type: 'travel', location: 'atelier' })
    play({ type: 'talk', character: 'hale', topic: 'rapport' })
    // Sans indice sur la procédure, la conclusion est refusée.
    const weak = play({ type: 'attempt', puzzle: 'rapport', answer: { kind: 'evidence', recommendation: 'deux-causes', clues: ['ref-a', 'ref-b', 'marche-hale'] } })
    expect(weak.events).toContainEqual({ kind: 'wrong', id: 'rapport' })
    const end = play({ type: 'attempt', puzzle: 'rapport', answer: { kind: 'evidence', recommendation: 'deux-causes', clues: ['ref-b', 'marche-b', 'une-reference'] } })
    expect(end.events).toContainEqual({ kind: 'finished', outcome: 'juste' })
    expect(summarize(adv, s)).toMatchObject({ solved: 9, finished: true })
  })
})
