import { describe, expect, it } from 'vitest'
import { applyAction, createState } from '../../engine/reducer'
import { summarize } from '../../engine/score'
import type { AdventureAction, AdventureState } from '../../engine/types'
import { validateAdventure } from '../../engine/validate'
import { TOURBILLON_ADVENTURE as adv } from './adventure'

describe('L’invention du tourbillon', () => {
  it('données valides : références, solutions, aucune impasse', () => {
    expect(validateAdventure(adv)).toEqual([])
    for (const c of adv.clues) for (const i of c.src ?? []) expect(adv.sources[i], `source ${i} de ${c.id}`).toBeDefined()
    for (const p of adv.puzzles) expect(new Set(p.hints).size, p.id).toBe(3)
  })

  it('se joue de bout en bout comme le ferait un joueur', () => {
    let s: AdventureState = createState(adv, 0)
    const play = (a: AdventureAction) => {
      const r = applyAction(adv, s, a, 1)
      expect(r.refused, JSON.stringify(a)).toBeUndefined()
      s = r.state
      return r
    }

    // Chapitre 1 : le carnet, Baptiste.
    play({ type: 'talk', character: 'lemaire', topic: 'montre' })
    play({ type: 'examine', hotspot: 'carnet-marche' })
    expect(play({ type: 'attempt', puzzle: 'jour-nuit', answer: { kind: 'numeric', value: 10 } }).events).toContainEqual({ kind: 'wrong', id: 'jour-nuit' })
    play({ type: 'attempt', puzzle: 'jour-nuit', answer: { kind: 'numeric', value: 20 } })
    play({ type: 'talk', character: 'baptiste', topic: 'remontage' })
    const ch2 = play({ type: 'attempt', puzzle: 'dimanche', answer: { kind: 'selection', ids: ['dimanche', 'porte'] } })
    expect(ch2.events).toContainEqual({ kind: 'chapter', id: 'palais-royal' })
    expect(ch2.events).toContainEqual({ kind: 'location', id: 'palais-royal' })

    // Chapitre 2 : Siffert ne cède qu'une fois le principe compris.
    play({ type: 'travel', location: 'palais-royal' })
    play({ type: 'talk', character: 'siffert', topic: 'reglage' })
    play({ type: 'talk', character: 'siffert', topic: 'tourbillon' })
    play({ type: 'examine', hotspot: 'carte-reglage' })
    expect(play({ type: 'present', character: 'siffert', clue: 'carte-reglage' }).events).not.toContainEqual({ kind: 'clue', id: 'reglee-a-plat' })
    play({ type: 'examine', hotspot: 'etabli-siffert' })
    play({ type: 'attempt', puzzle: 'plat', answer: { kind: 'choice', index: 1 } })
    const ch3 = play({ type: 'present', character: 'siffert', clue: 'carte-reglage' })
    expect(ch3.events).toContainEqual({ kind: 'clue', id: 'reglee-a-plat' })
    expect(ch3.events).toContainEqual({ kind: 'location', id: 'breguet' })
    expect(ch3.events).toContainEqual({ kind: 'hypothesis', id: 'qui', status: 'resolue' })

    // Chapitre 3 : l'atelier Breguet.
    play({ type: 'travel', location: 'breguet' })
    play({ type: 'talk', character: 'breguet', topic: 'brevet' })
    play({ type: 'talk', character: 'breguet', topic: 'prix' })
    play({ type: 'talk', character: 'antoine', topic: 'balourd' })
    play({ type: 'attempt', puzzle: 'cage', answer: { kind: 'numeric', value: 0 } })
    play({ type: 'talk', character: 'antoine', topic: 'remede' })
    play({ type: 'talk', character: 'antoine', topic: 'cage' })
    const ch4 = play({ type: 'attempt', puzzle: 'six-minutes', answer: { kind: 'choice', index: 1 } })
    expect(ch4.events).toContainEqual({ kind: 'chapter', id: 'deux-avis' })

    // Chapitre 4 : Berthoud d'abord, puis les brevets (ordre libre).
    play({ type: 'travel', location: 'berthoud' })
    play({ type: 'talk', character: 'berthoud', topic: 'marine' })
    play({ type: 'attempt', puzzle: 'suspension', answer: { kind: 'choice', index: 2 } })
    play({ type: 'travel', location: 'brevets' })
    play({ type: 'talk', character: 'commis', topic: 'dossier' })
    play({ type: 'examine', hotspot: 'dossier-brevet' })
    const ch5 = play({ type: 'attempt', puzzle: 'messidor', answer: { kind: 'numeric', value: 182 } })
    expect(ch5.events).toContainEqual({ kind: 'chapter', id: 'coupable' })

    // Chapitre 5 : retour chez Lemaire.
    play({ type: 'travel', location: 'lemaire' })
    play({ type: 'talk', character: 'lemaire', topic: 'retour' })
    play({ type: 'attempt', puzzle: 'limites', answer: { kind: 'selection', ids: ['plat-debout', 'temperature', 'remontage'] } })
    play({ type: 'talk', character: 'lemaire', topic: 'rapport' })
    // Sans preuve d'innocence, la conclusion est refusée.
    const weak = play({ type: 'attempt', puzzle: 'coupable', answer: { kind: 'evidence', recommendation: 'personne', clues: ['balourd-debout', 'plat-sans-effet', 'equilibrer'] } })
    expect(weak.events).toContainEqual({ kind: 'wrong', id: 'coupable' })
    const end = play({ type: 'attempt', puzzle: 'coupable', answer: { kind: 'evidence', recommendation: 'personne', clues: ['baptiste-innocent', 'reglee-a-plat', 'equilibrer'] } })
    expect(end.events).toContainEqual({ kind: 'finished', outcome: 'juste' })
    expect(summarize(adv, s)).toMatchObject({ solved: 9, finished: true })
  })
})
