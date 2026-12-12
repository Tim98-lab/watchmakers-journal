import type { Adventure, AdventureState, Character, Condition, Hotspot, Hypothesis, Location, Puzzle, Topic } from './types'

/** Une énigme compte comme résolue dès qu'elle est réussie ou que sa solution a été consultée. */
export function puzzleDone(state: AdventureState, id: string): boolean {
  const r = state.puzzles[id]
  return !!r && (r.solved || r.revealed)
}

export function evaluate(cond: Condition | undefined, state: AdventureState): boolean {
  if (!cond) return true
  if ('all' in cond) return cond.all.every((c) => evaluate(c, state))
  if ('any' in cond) return cond.any.some((c) => evaluate(c, state))
  if ('clue' in cond) return state.clues.includes(cond.clue)
  if ('puzzle' in cond) return puzzleDone(state, cond.puzzle)
  if ('visited' in cond) return state.visited.includes(cond.visited)
  if ('examined' in cond) return state.examined.includes(cond.examined)
  if ('talked' in cond) return state.talked.includes(cond.talked)
  if ('presented' in cond) return state.presented.includes(cond.presented)
  return state.flags.includes(cond.flag)
}

/* ---------- Sélecteurs : tout ce qui est débloqué se déduit de l'état ---------- */

export function locationUnlocked(adv: Adventure, loc: Location, state: AdventureState): boolean {
  return loc.id === adv.start || evaluate(loc.unlockedBy, state)
}

export function unlockedLocations(adv: Adventure, state: AdventureState): Location[] {
  return adv.locations.filter((l) => locationUnlocked(adv, l, state))
}

export function hotspotsAt(adv: Adventure, state: AdventureState, location = state.location): Hotspot[] {
  return adv.hotspots.filter((h) => h.location === location && evaluate(h.requires, state))
}

export function charactersAt(adv: Adventure, state: AdventureState, location = state.location): Character[] {
  return adv.characters.filter((c) => c.location === location && evaluate(c.present, state))
}

export function topicsOf(character: Character, state: AdventureState): Topic[] {
  return character.topics.filter((t) => evaluate(t.requires, state))
}

/** Énigmes découvertes : leur lieu a été visité et leur condition est remplie. */
export function discoveredPuzzles(adv: Adventure, state: AdventureState): Puzzle[] {
  return adv.puzzles.filter((p) => state.visited.includes(p.location) && evaluate(p.requires, state))
}

export function openHypotheses(adv: Adventure, state: AdventureState): Hypothesis[] {
  return adv.hypotheses.filter((h) => evaluate(h.openedBy, state))
}

export function currentChapter(adv: Adventure, state: AdventureState) {
  let current = adv.chapters[0]
  for (const c of adv.chapters) if (evaluate(c.startsWhen, state)) current = c
  return current
}
