import type { Adventure, AdventureState, PuzzleRecord } from './types'

export const PUZZLE_MERIT = 100
export const WRONG_COST = 5
/** Coût cumulé selon le nombre d'aides consultées (0 à 3) : la première est gratuite. */
export const HINT_COST = [0, 0, 10, 30] as const
/** Mérite minimal d'une énigme menée à terme, même solution consultée. */
export const MERIT_FLOOR = 20
/** Plafond d'une conclusion partielle ou erronée. */
export const OUTCOME_CAP = { juste: PUZZLE_MERIT, partielle: 50, erronee: MERIT_FLOOR } as const

/** Mérite obtenu pour une énigme : 0 tant qu'elle n'est pas résolue. */
export function puzzleMerit(r: PuzzleRecord | undefined): number {
  if (!r || !(r.solved || r.revealed)) return 0
  if (r.revealed) return MERIT_FLOOR
  const raw = PUZZLE_MERIT - WRONG_COST * r.wrong - HINT_COST[r.hints]
  const cap = OUTCOME_CAP[r.outcome ?? 'juste']
  return Math.max(MERIT_FLOOR, Math.min(cap, raw))
}

export interface AdventureSummary {
  merit: number
  maxMerit: number
  solved: number
  /** Énigmes exigées pour conclure, plus les facultatives résolues. */
  required: number
  optional: number
  hints: number
  wrong: number
  examined: number
  hotspots: number
  visited: number
  locations: number
  clues: number
  totalClues: number
  finished: boolean
}

/** Bilan de l'enquête affiché dans le carnet et le Journal. */
export function summarize(adv: Adventure, state: AdventureState): AdventureSummary {
  const records = adv.puzzles.map((p) => state.puzzles[p.id])
  const done = (r: PuzzleRecord | undefined) => !!r && (r.solved || r.revealed)
  return {
    merit: records.reduce((sum, r) => sum + puzzleMerit(r), 0),
    maxMerit: adv.puzzles.length * PUZZLE_MERIT,
    solved: records.filter(done).length,
    required: adv.puzzles.filter((p) => !p.optional).length,
    optional: adv.puzzles.filter((p) => p.optional).length,
    hints: records.reduce((n, r) => n + (r?.hints ?? 0), 0),
    wrong: records.reduce((n, r) => n + (r?.wrong ?? 0), 0),
    examined: state.examined.length,
    hotspots: adv.hotspots.length,
    visited: state.visited.length,
    locations: adv.locations.length,
    clues: state.clues.length,
    totalClues: adv.clues.length,
    finished: state.finishedAt !== undefined,
  }
}
