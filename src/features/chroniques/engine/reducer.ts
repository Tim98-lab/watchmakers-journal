import { checkAnswer } from './check'
import {
  charactersAt,
  currentChapter,
  discoveredPuzzles,
  evaluate,
  hotspotsAt,
  openHypotheses,
  puzzleDone,
  topicsOf,
  unlockedLocations,
} from './conditions'
import {
  STATE_SCHEMA,
  type ActionResult,
  type Adventure,
  type AdventureAction,
  type AdventureEvent,
  type AdventureState,
  type Effect,
  type Line,
  type PuzzleRecord,
} from './types'

export function createState(adv: Adventure, now: number): AdventureState {
  return {
    schema: STATE_SCHEMA,
    adventureId: adv.id,
    location: adv.start,
    visited: [adv.start],
    examined: [],
    talked: [],
    presented: [],
    clues: [],
    flags: [],
    puzzles: {},
    startedAt: now,
    updatedAt: now,
  }
}

/**
 * Remet une partie sauvegardée en accord avec la version actuelle de l'enquête, qui peut
 * s'être enrichie depuis : un lieu disparu ramène au départ, et une partie marquée terminée
 * dont l'énigme finale a changé redevient en cours (les acquis sont conservés).
 */
export function reconcileState(adv: Adventure, state: AdventureState): AdventureState {
  let s = state
  if (!adv.locations.some((l) => l.id === s.location)) s = { ...s, location: adv.start }
  if (s.finishedAt !== undefined && !puzzleDone(s, adv.finale)) {
    const { finishedAt, ...rest } = s
    void finishedAt
    s = rest
  }
  return s
}

const add = (list: readonly string[], id: string) => (list.includes(id) ? list : [...list, id])

function applyEffects(state: AdventureState, effects: readonly Effect[] | undefined): AdventureState {
  let s = state
  for (const e of effects ?? []) {
    if ('giveClue' in e) s = { ...s, clues: add(s.clues, e.giveClue) }
    else s = { ...s, flags: add(s.flags, e.setFlag) }
  }
  return s
}

const record = (state: AdventureState, id: string): PuzzleRecord =>
  state.puzzles[id] ?? { solved: false, wrong: 0, hints: 0, revealed: false }

/** Différences visibles entre deux états : ce que l'interface annonce au joueur. */
function diff(adv: Adventure, before: AdventureState, after: AdventureState): AdventureEvent[] {
  const events: AdventureEvent[] = []
  for (const id of after.clues) if (!before.clues.includes(id)) events.push({ kind: 'clue', id })
  const ids = (xs: { id: string }[]) => new Set(xs.map((x) => x.id))
  const locBefore = ids(unlockedLocations(adv, before))
  for (const l of unlockedLocations(adv, after)) if (!locBefore.has(l.id)) events.push({ kind: 'location', id: l.id })
  const puzBefore = ids(discoveredPuzzles(adv, before))
  for (const p of discoveredPuzzles(adv, after)) if (!puzBefore.has(p.id)) events.push({ kind: 'puzzle', id: p.id })
  const hypBefore = ids(openHypotheses(adv, before))
  for (const h of openHypotheses(adv, after)) {
    if (!hypBefore.has(h.id)) events.push({ kind: 'hypothesis', id: h.id, status: 'ouverte' })
    if (!evaluate(h.resolvedBy, before) && evaluate(h.resolvedBy, after)) events.push({ kind: 'hypothesis', id: h.id, status: 'resolue' })
  }
  const chapter = currentChapter(adv, after)
  if (chapter && chapter.id !== currentChapter(adv, before)?.id) events.push({ kind: 'chapter', id: chapter.id })
  return events
}

const refuse = (state: AdventureState, reason: string): ActionResult => ({ state, events: [], refused: reason })

/**
 * Applique une action du joueur. Fonction pure : renvoie le nouvel état, les
 * événements à annoncer et, le cas échéant, les répliques à afficher.
 * Une action impossible (lieu fermé, personnage absent…) est refusée sans effet.
 */
export function applyAction(adv: Adventure, state: AdventureState, action: AdventureAction, now: number): ActionResult {
  let next: AdventureState
  let lines: readonly Line[] | undefined
  let feedback: string | undefined
  const extra: AdventureEvent[] = []

  switch (action.type) {
    case 'travel': {
      if (action.location === state.location) return refuse(state, 'Vous y êtes déjà.')
      if (!unlockedLocations(adv, state).some((l) => l.id === action.location)) return refuse(state, 'Ce lieu n’est pas encore accessible.')
      next = { ...state, location: action.location, visited: add(state.visited, action.location) }
      break
    }
    case 'examine': {
      const h = hotspotsAt(adv, state).find((x) => x.id === action.hotspot)
      if (!h) return refuse(state, 'Cet objet n’est pas ici.')
      next = applyEffects({ ...state, examined: add(state.examined, h.id) }, h.effects)
      break
    }
    case 'talk': {
      const c = charactersAt(adv, state).find((x) => x.id === action.character)
      if (!c) return refuse(state, 'Ce personnage n’est pas ici.')
      const t = topicsOf(c, state).find((x) => x.id === action.topic)
      if (!t) return refuse(state, 'Ce sujet n’est pas disponible.')
      next = applyEffects({ ...state, talked: add(state.talked, `${c.id}:${t.id}`) }, t.effects)
      lines = t.lines
      break
    }
    case 'present': {
      const c = charactersAt(adv, state).find((x) => x.id === action.character)
      if (!c) return refuse(state, 'Ce personnage n’est pas ici.')
      if (!state.clues.includes(action.clue)) return refuse(state, 'Vous ne possédez pas cet indice.')
      const r = c.reactions?.find((x) => x.clue === action.clue && evaluate(x.requires, state))
      // Une présentation sans effet n'est pas mémorisée : on pourra la refaire plus tard.
      next = r ? applyEffects({ ...state, presented: add(state.presented, `${c.id}:${action.clue}`) }, r.effects) : state
      lines = r ? r.lines : c.noReaction
      break
    }
    case 'hint':
    case 'reveal':
    case 'attempt': {
      const p = discoveredPuzzles(adv, state).find((x) => x.id === action.puzzle)
      if (!p) return refuse(state, 'Cette énigme n’a pas encore été découverte.')
      const r = record(state, p.id)
      if (puzzleDone(state, p.id)) return refuse(state, 'Cette énigme est déjà résolue.')
      if (action.type === 'hint') {
        if (r.hints >= 3) return refuse(state, 'Toutes les aides ont été consultées.')
        next = { ...state, puzzles: { ...state.puzzles, [p.id]: { ...r, hints: (r.hints + 1) as PuzzleRecord['hints'] } } }
        break
      }
      if (action.type === 'reveal') {
        if (r.hints < 3) return refuse(state, 'La solution s’ouvre après les trois aides.')
        const outcome = p.spec.kind === 'evidence' ? 'juste' : undefined
        next = applyEffects({ ...state, puzzles: { ...state.puzzles, [p.id]: { ...r, revealed: true, outcome } } }, p.effects)
        break
      }
      const res = checkAnswer(p.spec, action.answer, adv.clues, state.clues)
      if (!res.correct) {
        feedback = res.feedback
        next = { ...state, puzzles: { ...state.puzzles, [p.id]: { ...r, wrong: r.wrong + 1 } } }
        extra.push({ kind: 'wrong', id: p.id })
        break
      }
      next = applyEffects({ ...state, puzzles: { ...state.puzzles, [p.id]: { ...r, solved: true, outcome: res.outcome } } }, p.effects)
      extra.push({ kind: 'solved', id: p.id })
      break
    }
  }

  next = { ...next, updatedAt: now }
  const events = [...extra, ...diff(adv, state, next)]
  if (state.finishedAt === undefined && puzzleDone(next, adv.finale)) {
    next = { ...next, finishedAt: now }
    events.push({ kind: 'finished', outcome: next.puzzles[adv.finale]?.outcome ?? 'juste' })
  }
  return { state: next, events, lines, feedback }
}
