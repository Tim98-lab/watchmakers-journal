import { describe, expect, it } from 'vitest'
import { checkAnswer } from './check'
import { currentChapter, discoveredPuzzles, evaluate, unlockedLocations } from './conditions'
import { describeStep, nextStep } from './guide'
import { applyAction, createState } from './reducer'
import { MERIT_FLOOR, puzzleMerit, summarize } from './score'
import type { Adventure, AdventureAction, AdventureState, PuzzleAnswer, PuzzleSpec } from './types'
import { validateAdventure } from './validate'

const SQUARE = [[0, 0], [10, 0], [10, 10]] as const

/** Mini-enquête de test : deux lieux, un personnage, trois énigmes dont une preuve finale. */
const MINI: Adventure = {
  id: 'mini',
  title: 'Enquête d’essai',
  start: 'quai',
  intro: [],
  chapters: [
    { id: 'c1', title: 'Le quai' },
    { id: 'c2', title: 'L’atelier', startsWhen: { visited: 'atelier' } },
  ],
  locations: [
    { id: 'quai', name: 'Quai', caption: 'Quai', nature: 'fiction', description: '', map: { x: 10, y: 10 } },
    { id: 'atelier', name: 'Atelier', caption: 'Atelier', nature: 'fiction', description: '', map: { x: 50, y: 50 }, unlockedBy: { puzzle: 'calcul' } },
  ],
  hotspots: [
    { id: 'journal', location: 'quai', label: 'Journal de bord', nature: 'fiction', shape: SQUARE, examine: [], effects: [{ giveClue: 'heure' }] },
    { id: 'etabli', location: 'atelier', label: 'Établi', nature: 'fiction', shape: SQUARE, examine: [], requires: { talked: 'horloger:marche' }, effects: [{ giveClue: 'cout' }] },
  ],
  characters: [
    {
      id: 'horloger',
      name: 'Horloger',
      role: '',
      nature: 'fiction',
      personality: '',
      location: 'atelier',
      topics: [
        { id: 'marche', label: 'La marche', lines: [{ speaker: 'horloger', text: 'Elle gagne 3 s par jour.' }], effects: [{ giveClue: 'regularite' }] },
        { id: 'secret', label: 'Le secret', requires: { presented: 'horloger:heure' }, lines: [{ speaker: 'horloger', text: '…' }] },
      ],
      reactions: [{ clue: 'heure', lines: [{ speaker: 'horloger', text: 'Midi à bord ?' }], effects: [{ setFlag: 'confronte' }] }],
      noReaction: [{ speaker: 'horloger', text: 'Je ne vois pas.' }],
    },
  ],
  clues: [
    { id: 'heure', title: 'Heure', text: '', nature: 'fiction', tags: ['calcul'] },
    { id: 'regularite', title: 'Régularité', text: '', nature: 'fiction', tags: ['fiabilite'] },
    { id: 'cout', title: 'Coût', text: '', nature: 'fiction', tags: ['cout'] },
  ],
  hypotheses: [{ id: 'h1', question: 'Pourquoi ?', resolvedBy: { puzzle: 'calcul' }, answer: '' }],
  puzzles: [
    {
      id: 'calcul',
      number: 1,
      title: 'Midi à bord',
      difficulty: 1,
      category: 'calcul',
      nature: 'fiction',
      location: 'quai',
      requires: { clue: 'heure' },
      context: '',
      statement: [],
      spec: { kind: 'numeric', answer: 39, tolerance: 0.5, unit: '°' },
      explanation: [],
      hints: ['a', 'b', 'c'],
    },
    {
      id: 'ordre',
      number: 2,
      title: 'Ordre',
      difficulty: 2,
      category: 'mécanique',
      nature: 'fiction',
      location: 'atelier',
      context: '',
      statement: [],
      spec: { kind: 'ordering', items: [{ id: 'b', label: 'B' }, { id: 'a', label: 'A' }], answer: ['a', 'b'] },
      explanation: [],
      hints: ['a', 'b', 'c'],
      optional: true,
    },
    {
      id: 'rapport',
      number: 3,
      title: 'Rapport',
      difficulty: 3,
      category: 'preuve',
      nature: 'fiction',
      location: 'atelier',
      requires: { flag: 'confronte' },
      context: '',
      statement: [],
      spec: {
        kind: 'evidence',
        count: 2,
        questions: ['Est-elle fiable ?', 'Que coûte-t-elle ?'],
        requiredTags: [['fiabilite'], ['cout']],
        recommendations: [
          { id: 'montre', label: 'La montre seule', outcome: 'partielle', explanation: '' },
          { id: 'mixte', label: 'Montre contrôlée', outcome: 'juste', explanation: '' },
        ],
        reference: { recommendation: 'mixte', clues: ['regularite', 'cout'] },
      },
      explanation: [],
      hints: ['a', 'b', 'c'],
    },
  ],
  documents: [],
  finale: 'rapport',
  epilogues: [],
  history: [],
  sources: [],
}

function run(state: AdventureState, actions: AdventureAction[], adv = MINI): AdventureState {
  for (const a of actions) {
    const r = applyAction(adv, state, a, 1)
    if (r.refused) throw new Error(`${JSON.stringify(a)} refusée : ${r.refused}`)
    state = r.state
  }
  return state
}

describe('moteur d’enquête', () => {
  it('valide la mini-enquête (références, solutions, absence d’impasse)', () => {
    expect(validateAdventure(MINI)).toEqual([])
  })

  it('détecte une impasse et une référence inconnue', () => {
    const locked: Adventure = { ...MINI, locations: MINI.locations.map((l) => (l.id === 'atelier' ? { ...l, unlockedBy: { puzzle: 'ordre' } } : l)) }
    expect(validateAdventure(locked)).toContain('Lieu inaccessible : atelier')
    const broken: Adventure = { ...MINI, locations: MINI.locations.map((l) => (l.id === 'atelier' ? { ...l, unlockedBy: { clue: 'absent' } } : l)) }
    expect(validateAdventure(broken)).toContain('Lieu atelier : indice absent inconnu')
  })

  it('débloque les lieux, énigmes et chapitres par conditions', () => {
    let s = createState(MINI, 0)
    expect(unlockedLocations(MINI, s).map((l) => l.id)).toEqual(['quai'])
    expect(discoveredPuzzles(MINI, s)).toEqual([])
    expect(applyAction(MINI, s, { type: 'travel', location: 'atelier' }, 1).refused).toBeTruthy()

    const r = applyAction(MINI, s, { type: 'examine', hotspot: 'journal' }, 1)
    expect(r.events).toContainEqual({ kind: 'clue', id: 'heure' })
    expect(r.events).toContainEqual({ kind: 'puzzle', id: 'calcul' })
    s = r.state

    const solved = applyAction(MINI, s, { type: 'attempt', puzzle: 'calcul', answer: { kind: 'numeric', value: 39.2 } }, 2)
    expect(solved.events).toContainEqual({ kind: 'location', id: 'atelier' })
    expect(solved.events).toContainEqual({ kind: 'hypothesis', id: 'h1', status: 'resolue' })
    s = run(solved.state, [{ type: 'travel', location: 'atelier' }])
    expect(currentChapter(MINI, s)?.id).toBe('c2')
  })

  it('compte les erreurs et les aides ; la solution n’est consultable qu’après trois aides', () => {
    let s = run(createState(MINI, 0), [{ type: 'examine', hotspot: 'journal' }])
    s = applyAction(MINI, s, { type: 'attempt', puzzle: 'calcul', answer: { kind: 'numeric', value: 50 } }, 1).state
    expect(s.puzzles.calcul).toMatchObject({ wrong: 1, solved: false })
    expect(applyAction(MINI, s, { type: 'reveal', puzzle: 'calcul' }, 1).refused).toBeTruthy()
    s = run(s, [{ type: 'hint', puzzle: 'calcul' }, { type: 'hint', puzzle: 'calcul' }, { type: 'hint', puzzle: 'calcul' }])
    expect(applyAction(MINI, s, { type: 'hint', puzzle: 'calcul' }, 1).refused).toBeTruthy()
    s = run(s, [{ type: 'reveal', puzzle: 'calcul' }])
    expect(puzzleMerit(s.puzzles.calcul)).toBe(MERIT_FLOOR)
    // La progression n'est jamais bloquée : l'atelier s'ouvre.
    expect(unlockedLocations(MINI, s).map((l) => l.id)).toContain('atelier')
  })

  it('calcule le mérite selon erreurs et aides', () => {
    expect(puzzleMerit({ solved: true, wrong: 0, hints: 0, revealed: false })).toBe(100)
    expect(puzzleMerit({ solved: true, wrong: 1, hints: 1, revealed: false })).toBe(95)
    expect(puzzleMerit({ solved: true, wrong: 2, hints: 3, revealed: false })).toBe(60)
    expect(puzzleMerit({ solved: true, wrong: 30, hints: 3, revealed: false })).toBe(MERIT_FLOOR)
    expect(puzzleMerit({ solved: true, wrong: 0, hints: 0, revealed: false, outcome: 'partielle' })).toBe(50)
    expect(puzzleMerit(undefined)).toBe(0)
  })

  it('gère dialogues, présentation d’indices et réactions', () => {
    let s = run(createState(MINI, 0), [
      { type: 'examine', hotspot: 'journal' },
      { type: 'attempt', puzzle: 'calcul', answer: { kind: 'numeric', value: 39 } },
      { type: 'travel', location: 'atelier' },
    ])
    expect(applyAction(MINI, s, { type: 'present', character: 'horloger', clue: 'cout' }, 1).refused).toBeTruthy()
    const talk = applyAction(MINI, s, { type: 'talk', character: 'horloger', topic: 'marche' }, 1)
    expect(talk.lines?.[0]?.text).toBe('Elle gagne 3 s par jour.')
    s = talk.state
    expect(applyAction(MINI, s, { type: 'talk', character: 'horloger', topic: 'secret' }, 1).refused).toBeTruthy()
    const shown = applyAction(MINI, s, { type: 'present', character: 'horloger', clue: 'heure' }, 1)
    expect(shown.lines?.[0]?.text).toBe('Midi à bord ?')
    expect(evaluate({ flag: 'confronte' }, shown.state)).toBe(true)
    expect(shown.events).toContainEqual({ kind: 'puzzle', id: 'rapport' })
    const neutral = applyAction(MINI, shown.state, { type: 'present', character: 'horloger', clue: 'regularite' }, 1)
    expect(neutral.lines?.[0]?.text).toBe('Je ne vois pas.')
  })

  it('vérifie une preuve : nombre d’indices, possession, étiquettes, conclusion', () => {
    const spec = MINI.puzzles[2]!.spec
    const owned = ['heure', 'regularite', 'cout']
    const ev = (recommendation: string, clues: string[]) => checkAnswer(spec, { kind: 'evidence', recommendation, clues }, MINI.clues, owned)
    expect(ev('mixte', ['regularite']).correct).toBe(false)
    expect(ev('mixte', ['heure', 'cout']).correct).toBe(false)
    expect(checkAnswer(spec, { kind: 'evidence', recommendation: 'mixte', clues: ['regularite', 'cout'] }, MINI.clues, ['regularite']).correct).toBe(false)
    expect(ev('mixte', ['regularite', 'cout'])).toEqual({ correct: true, outcome: 'juste' })
    expect(ev('montre', ['cout', 'regularite'])).toEqual({ correct: true, outcome: 'partielle' })
  })

  it('explique ce qui ne va pas dans une réponse fausse, sans donner la solution', () => {
    const say = (spec: PuzzleSpec, answer: PuzzleAnswer) => checkAnswer(spec, answer, MINI.clues, MINI.clues.map((c) => c.id)).feedback
    expect(say({ kind: 'choice', choices: ['a', 'b'], answer: 1, remarks: { 0: 'Relisez.' } }, { kind: 'choice', index: 0 })).toBe('Relisez.')
    const numeric = { kind: 'numeric', answer: 39, tolerance: 0.5, traps: [{ value: 30, text: 'Et les minutes ?' }] } as const
    expect(say(numeric, { kind: 'numeric', value: 30 })).toBe('Et les minutes ?')
    expect(say(numeric, { kind: 'numeric', value: 50 })).toContain('trop grand')
    const ordering = { kind: 'ordering', items: [], answer: ['a', 'b', 'c', 'd'] } as const
    expect(say(ordering, { kind: 'ordering', order: ['a', 'b', 'd', 'c'] })).toContain('Les 2 premières étapes sont justes')
    const selection = { kind: 'selection', options: [], answer: ['a', 'b', 'c'] } as const
    expect(say(selection, { kind: 'selection', ids: ['a', 'b', 'd'] })).toContain('2 de vos choix sont justes')
    expect(say(MINI.puzzles[2]!.spec, { kind: 'evidence', recommendation: 'mixte', clues: ['heure', 'cout'] })).toContain('Est-elle fiable ?')
  })

  it('« Que faire maintenant ? » mène du début à la fin', () => {
    let s = createState(MINI, 0)
    expect(nextStep(MINI, s)).toEqual({ kind: 'examine', hotspot: 'journal' })
    s = run(s, [{ type: 'examine', hotspot: 'journal' }])
    expect(nextStep(MINI, s)).toEqual({ kind: 'puzzle', puzzle: 'calcul' })
    s = run(s, [{ type: 'attempt', puzzle: 'calcul', answer: { kind: 'numeric', value: 39 } }])
    expect(nextStep(MINI, s)).toEqual({ kind: 'travel', location: 'atelier' })
    s = run(s, [
      { type: 'travel', location: 'atelier' },
      { type: 'attempt', puzzle: 'ordre', answer: { kind: 'ordering', order: ['a', 'b'] } },
      { type: 'talk', character: 'horloger', topic: 'marche' },
    ])
    expect(nextStep(MINI, s)).toEqual({ kind: 'present', character: 'horloger', clue: 'heure' })
    expect(describeStep(MINI, nextStep(MINI, s)!)).toBe('Présentez à Horloger l’indice « Heure ».')
  })

  it('termine l’enquête et dresse le bilan', () => {
    const s = run(createState(MINI, 0), [
      { type: 'examine', hotspot: 'journal' },
      { type: 'attempt', puzzle: 'calcul', answer: { kind: 'numeric', value: 39 } },
      { type: 'travel', location: 'atelier' },
      { type: 'talk', character: 'horloger', topic: 'marche' },
      { type: 'examine', hotspot: 'etabli' },
      { type: 'present', character: 'horloger', clue: 'heure' },
    ])
    const end = applyAction(MINI, s, { type: 'attempt', puzzle: 'rapport', answer: { kind: 'evidence', recommendation: 'mixte', clues: ['regularite', 'cout'] } }, 5)
    expect(end.events).toContainEqual({ kind: 'finished', outcome: 'juste' })
    expect(end.state.finishedAt).toBe(5)
    expect(summarize(MINI, end.state)).toMatchObject({ merit: 200, maxMerit: 300, solved: 2, required: 2, optional: 1, finished: true, visited: 2 })
    expect(applyAction(MINI, end.state, { type: 'attempt', puzzle: 'rapport', answer: { kind: 'evidence', recommendation: 'mixte', clues: ['regularite', 'cout'] } }, 6).refused).toBeTruthy()
  })

  it('choisit, ordonne et sélectionne', () => {
    expect(checkAnswer({ kind: 'choice', choices: ['a', 'b'], answer: 1 }, { kind: 'choice', index: 1 }, [], []).correct).toBe(true)
    expect(checkAnswer({ kind: 'ordering', items: [], answer: ['a', 'b'] }, { kind: 'ordering', order: ['b', 'a'] }, [], []).correct).toBe(false)
    const sel = { kind: 'selection', options: [], answer: ['a', 'b'] } as const
    expect(checkAnswer(sel, { kind: 'selection', ids: ['b', 'a'] }, [], []).correct).toBe(true)
    expect(checkAnswer(sel, { kind: 'selection', ids: ['a', 'a'] }, [], []).correct).toBe(false)
    expect(checkAnswer(sel, { kind: 'selection', ids: ['a', 'b', 'c'] }, [], []).correct).toBe(false)
    expect(checkAnswer({ kind: 'numeric', answer: 9, tolerance: 0 }, { kind: 'numeric', value: Number.NaN }, [], []).correct).toBe(false)
  })
})
