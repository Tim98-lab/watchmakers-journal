import { describe, expect, it } from 'vitest'
import { applyAction, createState } from '../../engine/reducer'
import { summarize } from '../../engine/score'
import type { AdventureAction, AdventureState } from '../../engine/types'
import { validateAdventure } from '../../engine/validate'
import { QUARTZ_ADVENTURE as adv } from './adventure'

describe('La révolution du quartz', () => {
  it('données valides : références, solutions, aucune impasse', () => {
    expect(validateAdventure(adv)).toEqual([])
    for (const c of adv.clues) for (const i of c.src ?? []) expect(adv.sources[i], `source ${i} de ${c.id}`).toBeDefined()
    for (const p of adv.puzzles) expect(new Set(p.hints).size, p.id).toBe(3)
  })

  it('les chiffres concordent', () => {
    expect(360 / 2.5).toBe(144)
    expect(2 ** 13).toBe(8192)
    expect(Math.round((5 / 30) * 100) / 100).toBe(0.17)
    expect(6 / (5 / 30)).toBeCloseTo(36)
    // Registre : seules les démonstrations « contre la vitrine » comptent.
    expect(20 + 27).toBe(47)
  })

  it('se joue de bout en bout comme le ferait un joueur', () => {
    let s: AdventureState = createState(adv, 0)
    const play = (a: AdventureAction) => {
      const r = applyAction(adv, s, a, 1)
      expect(r.refused, JSON.stringify(a)).toBeUndefined()
      s = r.state
      return r
    }

    // Chapitre 1 : Ginza.
    play({ type: 'talk', character: 'fumiko', topic: 'astron' })
    play({ type: 'talk', character: 'fumiko', topic: 'accutron' })
    play({ type: 'examine', hotspot: 'telegramme' })
    play({ type: 'examine', hotspot: 'accutron' })
    expect(play({ type: 'attempt', puzzle: 'accutron', answer: { kind: 'numeric', value: 360 } }).events).toContainEqual({ kind: 'wrong', id: 'accutron' })
    play({ type: 'attempt', puzzle: 'accutron', answer: { kind: 'numeric', value: 144 } })
    play({ type: 'examine', hotspot: 'enceinte' })
    const ch2 = play({ type: 'attempt', puzzle: 'aimants', answer: { kind: 'selection', ids: ['coffret', 'enceinte'] } })
    expect(ch2.events).toContainEqual({ kind: 'location', id: 'labo' })
    expect(ch2.events).toContainEqual({ kind: 'location', id: 'assemblage' })
    // Le registre n'est pas encore visible.
    expect(applyAction(adv, s, { type: 'examine', hotspot: 'registre-disques' }, 1).refused).toBeDefined()

    // Chapitre 2 : l'atelier d'abord, puis le laboratoire (ordre libre).
    play({ type: 'travel', location: 'assemblage' })
    play({ type: 'talk', character: 'mori', topic: 'moteur' })
    play({ type: 'talk', character: 'mori', topic: 'precautions' })
    play({
      type: 'attempt',
      puzzle: 'chaine',
      answer: { kind: 'ordering', order: ['pile', 'quartz', 'diviseur', 'moteur', 'rouage', 'aiguilles'] },
    })
    play({ type: 'travel', location: 'labo' })
    play({ type: 'talk', character: 'tanabe', topic: 'cristal' })
    play({ type: 'talk', character: 'tanabe', topic: 'compter' })
    play({ type: 'attempt', puzzle: 'compteur', answer: { kind: 'numeric', value: 13 } })
    play({ type: 'talk', character: 'tanabe', topic: 'precision' })
    const ch3 = play({ type: 'attempt', puzzle: 'cinq-secondes', answer: { kind: 'numeric', value: 0.17 } })
    expect(ch3.events).toContainEqual({ kind: 'chapter', id: 'vitrine' })

    // Chapitre 3 : Shōta, le registre.
    play({ type: 'travel', location: 'boutique' })
    play({ type: 'talk', character: 'shota', topic: 'disques' })
    expect(play({ type: 'present', character: 'shota', clue: 'moteur-aimant' }).events).toContainEqual({ kind: 'clue', id: 'enceinte-vitrine' })
    play({ type: 'examine', hotspot: 'registre-disques' })
    expect(play({ type: 'attempt', puzzle: 'quarante-sept', answer: { kind: 'choice', index: 1 } }).events).toContainEqual({ kind: 'wrong', id: 'quarante-sept' })
    const ch4 = play({ type: 'attempt', puzzle: 'quarante-sept', answer: { kind: 'choice', index: 2 } })
    expect(ch4.events).toContainEqual({ kind: 'location', id: 'bale' })
    expect(ch4.events).toContainEqual({ kind: 'hypothesis', id: 'retard', status: 'resolue' })

    // Chapitre 4 : Bâle.
    play({ type: 'travel', location: 'bale' })
    play({ type: 'talk', character: 'jaquet', topic: 'neuchatel' })
    play({ type: 'examine', hotspot: 'stand-beta' })
    play({ type: 'attempt', puzzle: 'bale', answer: { kind: 'selection', ids: ['neuchatel', 'avant', 'frequence'] } })
    play({ type: 'talk', character: 'jaquet', topic: 'chronometre' })
    const ch5 = play({ type: 'attempt', puzzle: 'trente-six', answer: { kind: 'numeric', value: 36 } })
    expect(ch5.events).toContainEqual({ kind: 'location', id: 'redaction' })

    // Chapitre 5 : l'article.
    play({ type: 'travel', location: 'redaction' })
    play({ type: 'talk', character: 'redacteur', topic: 'article' })
    // Sans indice sur l'industrie, la conclusion est refusée.
    const weak = play({ type: 'attempt', puzzle: 'article', answer: { kind: 'evidence', recommendation: 'revolution', clues: ['piezo', 'precision-017', 'cause-aimant'] } })
    expect(weak.events).toContainEqual({ kind: 'wrong', id: 'article' })
    const end = play({ type: 'attempt', puzzle: 'article', answer: { kind: 'evidence', recommendation: 'revolution', clues: ['division-13', 'precision-017', 'beta21'] } })
    expect(end.events).toContainEqual({ kind: 'finished', outcome: 'juste' })
    expect(summarize(adv, s)).toMatchObject({ solved: 9, finished: true })
  })
})
