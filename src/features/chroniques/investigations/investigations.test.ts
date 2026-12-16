import { describe, expect, it } from 'vitest'
import { referenceAnswer } from '../engine/check'
import { unlockedLocations } from '../engine/conditions'
import { describeStep, type GuideStep, nextStep } from '../engine/guide'
import { applyAction, createState, reconcileState } from '../engine/reducer'
import { summarize } from '../engine/score'
import type { Adventure, AdventureAction, AdventureState, PuzzleAnswer } from '../engine/types'
import { validateAdventure } from '../engine/validate'
import { hasAdventure, loadAdventure } from '.'
import { bundle as longitude } from './longitude'
import { SCENE_HEIGHT, SCENE_WIDTH, type AdventureBundle } from './types'

/** Taille minimale d'une zone tactile, en unités du décor : 44 px pour un décor affiché à environ 0,45. */
const MIN_ZONE = 100

function checkBundle(b: AdventureBundle) {
  const adv = b.adventure
  expect(validateAdventure(adv)).toEqual([])
  for (const l of adv.locations) expect(b.scenes[l.id], `décor ${l.id}`).toBeDefined()
  for (const c of adv.characters) expect(b.portraits[c.id], `portrait ${c.id}`).toBeDefined()
  for (const c of adv.characters) expect(b.voices?.[c.id], `voix ${c.id}`).toBeDefined()
  const zones = [...adv.hotspots.map((h) => ({ id: h.id, shape: h.shape })), ...adv.characters.map((c) => ({ id: c.id, shape: c.figure ?? [] }))]
  for (const z of zones) {
    const xs = z.shape.map((p) => p[0])
    const ys = z.shape.map((p) => p[1])
    expect(Math.min(...xs), z.id).toBeGreaterThanOrEqual(0)
    expect(Math.max(...xs), z.id).toBeLessThanOrEqual(SCENE_WIDTH)
    expect(Math.min(...ys), z.id).toBeGreaterThanOrEqual(0)
    expect(Math.max(...ys), z.id).toBeLessThanOrEqual(SCENE_HEIGHT)
    expect(Math.max(...xs) - Math.min(...xs), `largeur ${z.id}`).toBeGreaterThanOrEqual(MIN_ZONE)
    expect(Math.max(...ys) - Math.min(...ys), `hauteur ${z.id}`).toBeGreaterThanOrEqual(MIN_ZONE)
  }
  // Toute affirmation sourcée renvoie à une source existante.
  for (const c of adv.clues) for (const i of c.src ?? []) expect(adv.sources[i], `source ${i} de ${c.id}`).toBeDefined()
  // Chaque énigme a une explication et trois aides distinctes.
  for (const p of adv.puzzles) {
    expect(p.explanation.length, p.id).toBeGreaterThan(0)
    expect(new Set(p.hints).size, p.id).toBe(3)
    // Chaque mauvais choix dit pourquoi ; aucun piège de calcul n'est en fait une bonne réponse.
    if (p.spec.kind === 'choice') {
      const { choices, answer, remarks } = p.spec
      choices.forEach((_, i) => i === answer || expect(remarks?.[i], `${p.id}, choix ${i}`).toBeTruthy())
    }
    if (p.spec.kind === 'numeric') for (const t of p.spec.traps ?? []) expect(Math.abs(t.value - p.spec.answer), p.id).toBeGreaterThan(p.spec.tolerance)
  }
}

/** Réponse d'un joueur : pour une preuve, un indice du carnet par question. */
function solve(adv: Adventure, s: AdventureState, id: string): PuzzleAnswer {
  const spec = adv.puzzles.find((p) => p.id === id)!.spec
  if (spec.kind !== 'evidence') return referenceAnswer(spec)
  const clues: string[] = []
  for (const group of spec.requiredTags) {
    const c = adv.clues.find((x) => s.clues.includes(x.id) && !clues.includes(x.id) && x.tags.some((t) => group.includes(t)))
    if (c) clues.push(c.id)
  }
  return { kind: 'evidence', recommendation: spec.reference.recommendation, clues }
}

const toAction = (adv: Adventure, s: AdventureState, step: GuideStep): AdventureAction => {
  switch (step.kind) {
    case 'puzzle':
      return { type: 'attempt', puzzle: step.puzzle, answer: solve(adv, s, step.puzzle) }
    case 'talk':
      return { type: 'talk', character: step.character, topic: step.topic }
    case 'present':
      return { type: 'present', character: step.character, clue: step.clue }
    case 'examine':
      return { type: 'examine', hotspot: step.hotspot }
    case 'travel':
      return { type: 'travel', location: step.location }
  }
}

/** Suit le seul guide jusqu'à la fin, avec des détours tirés d'une graine. */
function follow(adv: Adventure, seed: number): AdventureState {
  let s = createState(adv, 0)
  let r = seed
  for (let i = 0; i < 400; i++) {
    r = (r * 16807) % 2147483647
    const places = unlockedLocations(adv, s)
    if (seed && r % 4 === 0) s = applyAction(adv, s, { type: 'travel', location: places[r % places.length]!.id }, 1).state
    const step = nextStep(adv, s)
    if (!step) return s
    expect(describeStep(adv, step)).not.toMatch(/undefined/)
    const done = applyAction(adv, s, toAction(adv, s, step), 1)
    expect(done.refused, JSON.stringify(step)).toBeUndefined()
    expect(done.events, JSON.stringify(step)).not.toContainEqual(expect.objectContaining({ kind: 'wrong' }))
    s = done.state
  }
  return s
}

describe('enquêtes au format aventure', () => {
  it('registre : chargement à la demande', async () => {
    expect(hasAdventure('longitude')).toBe(true)
    expect(hasAdventure('inconnue')).toBe(false)
    expect((await loadAdventure('longitude'))?.adventure.id).toBe('longitude')
  })

  it('la longitude est valide : références, solutions, zones tactiles, aucune impasse', () => {
    checkBundle(longitude)
  })

  it('le tourbillon est valide : références, solutions, zones tactiles, aucune impasse', async () => {
    expect(hasAdventure('tourbillon')).toBe(true)
    checkBundle((await import('./tourbillon')).bundle)
  })

  it('les tranchées sont valides : références, solutions, zones tactiles, aucune impasse', async () => {
    expect(hasAdventure('tranchees')).toBe(true)
    checkBundle((await import('./tranchees')).bundle)
  })

  it('le quartz est valide : références, solutions, zones tactiles, aucune impasse', async () => {
    expect(hasAdventure('quartz')).toBe(true)
    checkBundle((await import('./quartz')).bundle)
  })

  it('la montre arrêtée est valide : références, solutions, zones tactiles, aucune impasse', async () => {
    expect(hasAdventure('montre-arretee')).toBe(true)
    checkBundle((await import('./montre-arretee')).bundle)
  })

  it('la longitude se joue de bout en bout comme le ferait un joueur', () => {
    const adv = longitude.adventure
    let s: AdventureState = createState(adv, 0)
    const play = (a: AdventureAction) => {
      const r = applyAction(adv, s, a, 1)
      expect(r.refused, JSON.stringify(a)).toBeUndefined()
      s = r.state
      return r
    }
    play({ type: 'talk', character: 'penrose', topic: 'constance' })
    play({ type: 'examine', hotspot: 'journal-bord' })
    // Mauvaise réponse, puis la bonne (2 h 36 → 39° ouest).
    expect(play({ type: 'attempt', puzzle: 'midi-a-bord', answer: { kind: 'numeric', value: 36 } }).events).toContainEqual({ kind: 'wrong', id: 'midi-a-bord' })
    play({ type: 'attempt', puzzle: 'midi-a-bord', answer: { kind: 'numeric', value: 39 } })
    play({ type: 'talk', character: 'rook', topic: 'montre' })
    // Rook ne fait le rapprochement que si l'on connaît l'atterrissage précoce.
    const confront = play({ type: 'present', character: 'rook', clue: 'longitude-montre' })
    expect(confront.events).toContainEqual({ kind: 'hypothesis', id: 'constance', status: 'resolue' })
    play({ type: 'talk', character: 'rook', topic: 'estime' })
    play({ type: 'attempt', puzzle: 'estime', answer: { kind: 'selection', ids: ['loch', 'ampoulette', 'compas'] } })
    // Mrs Penrose ouvre le chapitre 2 : Red Lion Square et Greenwich.
    const ch2 = play({ type: 'talk', character: 'penrose', topic: 'remedes' })
    expect(ch2.events).toContainEqual({ kind: 'chapter', id: 'deux-methodes' })
    expect(ch2.events).toContainEqual({ kind: 'location', id: 'red-lion' })
    expect(ch2.events).toContainEqual({ kind: 'location', id: 'greenwich' })

    play({ type: 'travel', location: 'red-lion' })
    play({ type: 'talk', character: 'harrison', topic: 'regulateur' })
    play({ type: 'attempt', puzzle: 'grille', answer: { kind: 'choice', index: 1 } })
    play({ type: 'talk', character: 'william', topic: 'marche' })
    play({ type: 'attempt', puzzle: 'reste', answer: { kind: 'numeric', value: 9 } })
    play({ type: 'talk', character: 'william', topic: 'voyages' })

    play({ type: 'travel', location: 'greenwich' })
    play({ type: 'talk', character: 'maskelyne', topic: 'lunaires' })
    play({ type: 'attempt', puzzle: 'lune', answer: { kind: 'numeric', value: 27 } })
    play({ type: 'talk', character: 'maskelyne', topic: 'epreuve' })
    // Maskelyne conteste la référence de la Jamaïque quand on lui présente le chiffre.
    expect(play({ type: 'present', character: 'maskelyne', clue: 'jamaique' }).events).toContainEqual({ kind: 'clue', id: 'jamaique-incertaine' })

    // Harrison réplique à l'épreuve de Greenwich : la dernière pièce de la confrontation.
    play({ type: 'travel', location: 'red-lion' })
    expect(play({ type: 'present', character: 'harrison', clue: 'epreuve-greenwich' }).events).toContainEqual({ kind: 'puzzle', id: 'registre' })

    play({ type: 'travel', location: 'greenwich' })
    const ch2end = play({ type: 'attempt', puzzle: 'registre', answer: { kind: 'choice', index: 2 } })
    expect(ch2end.events).toContainEqual({ kind: 'hypothesis', id: 'fiable', status: 'resolue' })
    expect(ch2end.events).not.toContainEqual(expect.objectContaining({ kind: 'finished' }))

    // Chapitre 3 : Maskelyne envoie chez Kendall.
    const ch3 = play({ type: 'talk', character: 'maskelyne', topic: 'copie' })
    expect(ch3.events).toContainEqual({ kind: 'chapter', id: 'la-copie' })
    expect(ch3.events).toContainEqual({ kind: 'location', id: 'kendall' })
    play({ type: 'travel', location: 'kendall' })
    play({ type: 'talk', character: 'kendall', topic: 'copie' })
    play({ type: 'talk', character: 'kendall', topic: 'mecanisme' })
    // Un ordre erroné (remontoir avant le rouage), puis le bon.
    const wrongOrder = ['ressort', 'fusee', 'remontoir', 'rouage', 'echappement']
    expect(play({ type: 'attempt', puzzle: 'chemin-force', answer: { kind: 'ordering', order: wrongOrder } }).events).toContainEqual({ kind: 'wrong', id: 'chemin-force' })
    play({ type: 'hint', puzzle: 'chemin-force' })
    play({
      type: 'attempt',
      puzzle: 'chemin-force',
      answer: { kind: 'ordering', order: ['ressort', 'fusee', 'rouage', 'remontoir', 'echappement'] },
    })
    play({ type: 'talk', character: 'kendall', topic: 'k2' })
    expect(play({ type: 'attempt', puzzle: 'flotte', answer: { kind: 'choice', index: 1 } }).events).toContainEqual({ kind: 'hypothesis', id: 'copies', status: 'resolue' })

    // Chapitre 4 : William ouvre l'observatoire du roi.
    play({ type: 'travel', location: 'red-lion' })
    const ch4 = play({ type: 'talk', character: 'william', topic: 'invitation' })
    expect(ch4.events).toContainEqual({ kind: 'chapter', id: 'epreuve-du-roi' })
    expect(ch4.events).toContainEqual({ kind: 'location', id: 'kew' })
    play({ type: 'travel', location: 'kew' })
    play({ type: 'talk', character: 'demainbray', topic: 'epreuve' })
    const ch5 = play({ type: 'attempt', puzzle: 'kew', answer: { kind: 'choice', index: 2 } })
    expect(ch5.events).toContainEqual({ kind: 'chapter', id: 'depart-k1' })
    expect(ch5.events).toContainEqual({ kind: 'location', id: 'plymouth' })

    // Chapitre 5 : Plymouth, Wales et la Lune.
    play({ type: 'travel', location: 'plymouth' })
    play({ type: 'talk', character: 'wales', topic: 'montres' })
    play({ type: 'talk', character: 'wales', topic: 'drake' })
    play({ type: 'talk', character: 'wales', topic: 'lune' })
    const ch6 = play({ type: 'attempt', puzzle: 'lune-montre', answer: { kind: 'choice', index: 2 } })
    expect(ch6.events).toContainEqual({ kind: 'chapter', id: 'rapport' })

    // Chapitre 6 : le rapport. Des indices qui ne couvrent pas le coût sont refusés.
    play({ type: 'travel', location: 'wapping' })
    play({ type: 'talk', character: 'penrose', topic: 'rapport' })
    const weak = play({ type: 'attempt', puzzle: 'rapport', answer: { kind: 'evidence', recommendation: 'les-deux', clues: ['controle-lunaires', 'lune-demi-degre', 'regularite'] } })
    expect(weak.events).toContainEqual({ kind: 'wrong', id: 'rapport' })
    const end = play({ type: 'attempt', puzzle: 'rapport', answer: { kind: 'evidence', recommendation: 'les-deux', clues: ['marche-plymouth', 'reproductible', 'lune-demi-degre'] } })
    expect(end.events).toContainEqual({ kind: 'finished', outcome: 'juste' })
    expect(end.events).toContainEqual({ kind: 'hypothesis', id: 'recommandation', status: 'resolue' })
    // 11 énigmes, trois erreurs (−5 chacune) ; la première aide est gratuite.
    expect(summarize(adv, s)).toMatchObject({ merit: 1085, solved: 11, finished: true })
  })

  it.each(['longitude', 'tourbillon', 'tranchees', 'quartz', 'montre-arretee'])('%s : le guide suffit à terminer l’enquête, même après des détours', async (id) => {
    const adv = (await loadAdventure(id))!.adventure
    for (let seed = 0; seed <= 25; seed++) {
      const s = follow(adv, seed)
      expect(s.finishedAt, `${id}, graine ${seed}`).toBeDefined()
      expect(summarize(adv, s)).toMatchObject({ finished: true, merit: adv.puzzles.length * 100 })
    }
  })

  it('une partie terminée avec une version antérieure redevient en cours', () => {
    const adv = longitude.adventure
    const old: AdventureState = { ...createState(adv, 0), location: 'lieu-disparu', finishedAt: 5 }
    const s = reconcileState(adv, old)
    expect(s.finishedAt).toBeUndefined()
    expect(s.location).toBe(adv.start)
  })
})
