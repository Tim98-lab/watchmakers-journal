import { describe, expect, it } from 'vitest'
import { UNITAS_6497 as M } from '../movements/unitas6497'
import { UNITAS_6497_RULES as R, UNITAS_6497_SCENARIOS } from '../movements/unitas6497/intervention'
import { applyAction, createIntervention } from './intervention'
import { ISO_3159_RATE, benchProgress, currentStreak, workshopScore } from './progress'
import { buildReport } from './report'
import { measure } from './timing'
import type { InterventionAction, InterventionState, Scenario } from './types'

const SC = UNITAS_6497_SCENARIOS.find((s) => s.id === 'revision') as Scenario
const ORDER = M.referenceAssemblyOrder

function run(state: InterventionState, actions: InterventionAction[]): InterventionState {
  for (const a of actions) {
    const r = applyAction(M, R, state, a)
    if (r.refused) throw new Error(`Action refusée ${JSON.stringify(a)} : ${r.entries[0]?.text}`)
    state = r.state
  }
  return state
}

const flatRate = (s: InterventionState) => {
  const f = measure(M, R, SC, s, { position: 'CH' })
  return f.running ? f.rate : null
}
const progress = (s: InterventionState) => benchProgress(M, SC, s, flatRate(s))
const done = (s: InterventionState) => Object.fromEntries(progress(s).objectives.map((o) => [o.id, o.complete]))

function serviced(): InterventionState {
  let s = createIntervention(M, SC)
  if (s.wound) s = run(s, [{ type: 'desarmer' }])
  s = run(
    s,
    [...ORDER].reverse().map((id) => ({ type: 'deposer', componentId: id, direction: R.leftHandScrews.includes(id) ? 'horaire' : 'anti-horaire' }) as const),
  )
  s = run(
    s,
    ORDER.map((id) => (id === R.barrel.id ? { type: 'remplacer', componentId: id } : { type: 'nettoyer', componentId: id }) as InterventionAction),
  )
  s = run(s, ORDER.map((id) => ({ type: 'poser', componentId: id }) as const))
  const oil: InterventionAction[] = M.components.flatMap((c) =>
    c.lubrication.map((p, i) => ({ type: 'lubrifier', componentId: c.id, point: i, lubricant: p.lubricant }) as const),
  )
  return run(s, [...oil, { type: 'remonter' }])
}

/** Raquette jusqu'à la tolérance ISO 3159. */
function regulated(s: InterventionState): InterventionState {
  for (let i = 0; i < 200; i++) {
    const rate = flatRate(s)
    if (rate === null) throw new Error('arrêtée')
    if (rate >= ISO_3159_RATE.min && rate <= ISO_3159_RATE.max) return s
    s = run(s, [{ type: 'raquette', delta: rate > 0 ? -1 : 1 }])
  }
  throw new Error('réglage impossible')
}

describe('Objectifs de l’établi', () => {
  it('partent de zéro à la réception', () => {
    const s = createIntervention(M, SC)
    const p = progress(s)
    expect(p.objectives.map((o) => o.done)).toEqual([0, 0, 0, 0, 0])
    expect(p.defectsFound).toBe(0)
    expect(p.streak).toBe(0)
  })

  it('suivent une révision complète, jusqu’au réglage', () => {
    const s = serviced()
    expect(done(s)).toMatchObject({ demontage: true, nettoyage: true, lubrification: true, remontage: true })
    const r = regulated(s)
    expect(done(r).reglage).toBe(true)
  })

  it('ne comptent pas un remontage sans révision', () => {
    let s = createIntervention(M, SC)
    if (s.wound) s = run(s, [{ type: 'desarmer' }])
    const last = ORDER[ORDER.length - 1]!
    s = run(s, [{ type: 'deposer', componentId: last, direction: R.leftHandScrews.includes(last) ? 'horaire' : 'anti-horaire' }, { type: 'poser', componentId: last }])
    expect(progress(s).objectives.find((o) => o.id === 'remontage')!.done).toBe(0)
  })
})

describe('Série sans faute', () => {
  it('compte les opérations et repart de zéro après une erreur', () => {
    let s = createIntervention(M, SC)
    if (s.wound) s = run(s, [{ type: 'desarmer' }])
    const before = currentStreak(s)
    s = applyAction(M, R, s, { type: 'deposer', componentId: 'vis-cliquet', direction: 'horaire' }).state
    expect(s.errors.length).toBe(1)
    expect(currentStreak(s)).toBe(0)
    s = run(s, [{ type: 'deposer', componentId: 'vis-cliquet', direction: 'anti-horaire' }])
    expect(currentStreak(s)).toBeGreaterThan(0)
    expect(before).toBeGreaterThanOrEqual(0)
  })
})

describe('Note d’atelier', () => {
  it('donne trois étoiles à une révision juste et réglée', () => {
    const s = regulated(serviced())
    const score = workshopScore(M, s, buildReport(M, R, SC, s))
    expect(score.points).toBe(100)
    expect(score.stars).toBe(3)
  })

  it('retire des points pour une erreur et pour un mauvais lubrifiant', () => {
    let s = regulated(serviced())
    const c = M.components.find((x) => x.lubrication.length > 0)!
    const wrong = M.lubricants.find((l) => l.id !== c.lubrication[0]!.lubricant)!.id
    s = run(s, [{ type: 'lubrifier', componentId: c.id, point: 0, lubricant: wrong }])
    const score = workshopScore(M, s, buildReport(M, R, SC, s))
    expect(score.points).toBeLessThan(100)
    expect(score.lines.find((l) => l.label.startsWith('Lubrifiant'))!.points).toBeLessThan(20)
  })

  it('note sévèrement un mouvement laissé démonté', () => {
    let s = createIntervention(M, SC)
    if (s.wound) s = run(s, [{ type: 'desarmer' }])
    const last = ORDER[ORDER.length - 1]!
    s = run(s, [{ type: 'deposer', componentId: last, direction: R.leftHandScrews.includes(last) ? 'horaire' : 'anti-horaire' }])
    const score = workshopScore(M, s, buildReport(M, R, SC, s))
    expect(score.stars).toBe(0)
  })
})
