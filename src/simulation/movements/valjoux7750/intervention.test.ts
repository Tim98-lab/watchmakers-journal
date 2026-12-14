import { describe, expect, it } from 'vitest'
import { observeChronograph } from '../../engine/chronograph'
import { applyAction, checkAction, createIntervention } from '../../engine/intervention'
import { CHRONO_DEPTH_EXCESS_LOSS, CHRONO_RUNNING_LOSS } from '../../engine/model'
import { workshopScore } from '../../engine/progress'
import { buildReport } from '../../engine/report'
import { measure } from '../../engine/timing'
import type { InterventionAction, InterventionState, Scenario } from '../../engine/types'
import { VALJOUX_7750 as M } from './index'
import { VALJOUX_7750_RULES as R, VALJOUX_7750_SCENARIOS } from './intervention'

const scenario = (id: string): Scenario => VALJOUX_7750_SCENARIOS.find((s) => s.id === id)!
const NO_WASH = R.noWash.map((r) => r.id)
const ORDER = M.referenceAssemblyOrder

const act = (state: InterventionState, action: InterventionAction) => applyAction(M, R, state, action)

function run(state: InterventionState, actions: InterventionAction[]): InterventionState {
  for (const a of actions) {
    const r = act(state, a)
    if (r.refused) throw new Error(`Action refusée ${JSON.stringify(a)} : ${r.entries[0]?.text}`)
    state = r.state
  }
  return state
}

const start = (id: string) => createIntervention(M, scenario(id), R)

/** Révision complète, selon la méthode juste : on remplace ce qui ne se lave pas. */
function service(id: string, options: { replace?: string[]; wash?: string[] } = {}) {
  let s = start(id)
  if (s.wound) s = run(s, [{ type: 'desarmer' }])
  s = run(s, [...ORDER].reverse().map((c) => ({ type: 'deposer', componentId: c }) as const))
  s = run(
    s,
    ORDER.map((c) => {
      const replace = options.replace?.includes(c) || (NO_WASH.includes(c) && !options.wash?.includes(c))
      return { type: replace ? 'remplacer' : 'nettoyer', componentId: c } as const
    }),
  )
  s = run(s, ORDER.map((c) => ({ type: 'poser', componentId: c }) as const))
  const oil: InterventionAction[] = []
  for (const c of M.components) c.lubrication.forEach((p, i) => oil.push({ type: 'lubrifier', componentId: c.id, point: i, lubricant: p.lubricant }))
  return run(s, [...oil, { type: 'remonter' }])
}

const flat = (s: InterventionState, id = 'revision') => measure(M, R, scenario(id), s, { position: 'CH' })

describe('Valjoux 7750 : scénarios', () => {
  it('ne citent que des composants et des défauts de la nomenclature', () => {
    for (const sc of VALJOUX_7750_SCENARIOS) {
      for (const d of sc.defects) {
        const c = M.components.find((x) => x.id === d.componentId)
        expect(c, `${sc.id} : ${d.componentId}`).toBeDefined()
        expect(c!.defects.map((x) => x.id)).toContain(d.defectId)
      }
    }
  })

  it('partent tous chronographe à zéro, avec un état de chronographe', () => {
    for (const sc of VALJOUX_7750_SCENARIOS) expect(createIntervention(M, sc, R).chrono?.mode).toBe('zero')
  })
})

describe('Valjoux 7750 : révision complète', () => {
  const s = service('revision')

  it('rend un mouvement en marche, sans erreur', () => {
    expect(flat(s).running).toBe(true)
    expect(s.errors).toEqual([])
  })

  it('fait baisser l’amplitude quand le chronographe tourne', () => {
    const before = flat(s).amplitude
    const running = run(s, [{ type: 'poussoir', button: 'A' }])
    expect(flat(running).amplitude).toBe(before - CHRONO_RUNNING_LOSS)
    expect(observeChronograph(R, running, true)?.notes.map((n) => n.level)).toEqual(['ok'])
  })

  it('enchaîne départ, arrêt, nouveau départ, arrêt et remise à zéro', () => {
    const A = { type: 'poussoir', button: 'A' } as const
    const B = { type: 'poussoir', button: 'B' } as const
    let c = run(s, [A])
    expect(checkAction(M, R, c, B)).toMatch(/arrêtez-le d’abord/)
    c = run(c, [A, A, A, B])
    expect(c.chrono?.mode).toBe('zero')
    expect(checkAction(M, R, c, B)).toMatch(/déjà à zéro/)
  })

  it('note la révision sans pénalité', () => {
    const report = buildReport(M, R, scenario('revision'), s)
    expect(report.errors).toEqual([])
    expect(workshopScore(M, s, report).lines.find((l) => l.label.startsWith('Soin'))?.points).toBe(10)
  })
})

describe('Valjoux 7750 : cliquet d’arrêt sur le pont de chronographe', () => {
  it('libère le rochet si l’on dépose le pont ressort armé', () => {
    let s = start('revision')
    const before = ORDER.slice(ORDER.indexOf('pont-chronographe') + 1).reverse()
    s = run(s, before.map((c) => ({ type: 'deposer', componentId: c }) as const))
    expect(s.wound).toBe(true)
    const r = act(s, { type: 'deposer', componentId: 'vis-pont-chronographe' })
    const r2 = act(r.state, { type: 'deposer', componentId: 'pont-chronographe' })
    expect(r2.state.errors.map((e) => e.code)).toContain('depose-sous-tension')
    expect(r2.state.parts['ressort-cliquet']!.defects.map((d) => d.id)).toContain('ressort-perdu')
    expect(r2.state.wound).toBe(false)
  })

  it('permet de désarmer tant que le pont est en place', () => {
    expect(checkAction(M, R, start('revision'), { type: 'desarmer' })).toBeNull()
  })
})

describe('Valjoux 7750 : pièces à ne pas laver', () => {
  it('sanctionne au bilan le lavage du barillet, de la roue d’inversion et de la chaussée entraîneuse', () => {
    const s = service('revision', { wash: ['barillet', 'roue-inversion', 'chaussee-entraineuse'] })
    expect(s.errors.map((e) => e.code).sort()).toEqual(['barillet-lave', 'lavage-proscrit', 'lavage-proscrit'])
    expect(checkAction(M, R, s, { type: 'masse' })).toMatch(/déjà armé/)
    const unwound = run(s, [{ type: 'desarmer' }, { type: 'masse' }])
    expect(unwound.wound).toBe(false)
  })
})

describe('Valjoux 7750 : réglages du chronographe', () => {
  it('trotteuse qui saute : pénétration trop faible, corrigée par l’excentrique d’embrayage', () => {
    let s = service('trotteuse')
    s = run(s, [{ type: 'poussoir', button: 'A' }])
    expect(observeChronograph(R, s, true)?.notes[0]?.text).toMatch(/pénètre trop peu/)
    s = run(s, [{ type: 'excentrique', componentId: 'excentrique-embrayage', delta: 1 }])
    expect(s.chrono?.depth).toBe(4)
    expect(observeChronograph(R, s, true)?.notes[0]?.level).toBe('ok')
    const finding = buildReport(M, R, scenario('trotteuse'), s).initial[0]!
    expect(finding).toMatchObject({ componentId: 'excentrique-embrayage', origin: 'panne-prealable', discovered: true, resolved: true })
  })

  it('compteur imprécis : le sautoir ne se règle qu’à zéro, puis se centre', () => {
    let s = service('compteur')
    const turn = { type: 'excentrique', componentId: 'excentrique-sautoir', delta: -1 } as const
    s = run(s, [{ type: 'poussoir', button: 'A' }])
    expect(checkAction(M, R, s, turn)).toMatch(/remise à zéro/)
    s = run(s, [{ type: 'poussoir', button: 'A' }, { type: 'poussoir', button: 'B' }])
    expect(observeChronograph(R, s, true)?.notes[0]?.text).toMatch(/saute mal/)
    s = run(s, [turn, turn])
    expect(observeChronograph(R, s, true)?.jumperOk).toBe(true)
    expect(buildReport(M, R, scenario('compteur'), s).initial[0]?.resolved).toBe(true)
  })

  it('amplitude qui s’effondre : pénétration excessive, chiffrée au chronocomparateur', () => {
    let s = service('amplitude')
    const stopped = flat(s, 'amplitude').amplitude
    s = run(s, [{ type: 'poussoir', button: 'A' }])
    expect(flat(s, 'amplitude').amplitude).toBe(stopped - CHRONO_RUNNING_LOSS - 2 * CHRONO_DEPTH_EXCESS_LOSS)
    s = run(s, [-1, -1].map((d) => ({ type: 'excentrique', componentId: 'excentrique-embrayage', delta: d as -1 })))
    expect(flat(s, 'amplitude').amplitude).toBe(stopped - CHRONO_RUNNING_LOSS)
  })

  it('compte comme une erreur un réglage sorti de la tolérance pendant l’intervention', () => {
    const s = run(service('revision'), [{ type: 'excentrique', componentId: 'excentrique-embrayage', delta: -1 }, { type: 'excentrique', componentId: 'excentrique-embrayage', delta: -1 }])
    expect(buildReport(M, R, scenario('revision'), s).errors.map((e) => e.code)).toEqual(['reglage-chronographe'])
  })

  it('refuse les excentriques en butée et sans leur pont', () => {
    let s = service('revision')
    for (let i = 0; i < 4; i++) s = run(s, [{ type: 'excentrique', componentId: 'excentrique-embrayage', delta: 1 }])
    expect(checkAction(M, R, s, { type: 'excentrique', componentId: 'excentrique-embrayage', delta: 1 })).toMatch(/butée/)
    const bare = run(start('revision'), [{ type: 'desarmer' }, ...[...ORDER].reverse().map((c) => ({ type: 'deposer', componentId: c }) as const)])
    expect(checkAction(M, R, bare, { type: 'excentrique', componentId: 'excentrique-embrayage', delta: 1 })).toMatch(/pont/)
  })

  it('trotteuse qui tremble : le ressort-friction usé se voit sur pièce propre et se remplace', () => {
    let s = start('tremble')
    s = run(s, [{ type: 'poussoir', button: 'A' }])
    expect(observeChronograph(R, s, true)?.notes.map((n) => n.text).join(' ')).toMatch(/tremble/)
    const fixed = service('tremble', { replace: ['ressort-friction'] })
    const report = buildReport(M, R, scenario('tremble'), fixed)
    expect(report.initial[0]?.resolved).toBe(true)
  })
})
