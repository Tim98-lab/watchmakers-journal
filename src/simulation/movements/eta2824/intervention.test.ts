import { describe, expect, it } from 'vitest'
import { applyAction, checkAction, createIntervention } from '../../engine/intervention'
import { REFERENCE_AMPLITUDE } from '../../engine/model'
import { buildReport } from '../../engine/report'
import { amplitudeFromLift, liftDurationMs, measure } from '../../engine/timing'
import type { InterventionAction, InterventionState, Scenario } from '../../engine/types'
import { ETA_2824 as M } from './index'
import { ETA_2824_RULES as R, ETA_2824_SCENARIOS } from './intervention'

const scenario = (id: string): Scenario => ETA_2824_SCENARIOS.find((s) => s.id === id)!
const NO_WASH = R.noWash.map((r) => r.id)
const ORDER = M.referenceAssemblyOrder

function act(state: InterventionState, action: InterventionAction) {
  return applyAction(M, R, state, action)
}

function run(state: InterventionState, actions: InterventionAction[]): InterventionState {
  for (const a of actions) {
    const r = act(state, a)
    if (r.refused) throw new Error(`Action refusée ${JSON.stringify(a)} : ${r.entries[0]?.text}`)
    state = r.state
  }
  return state
}

const unscrew = (id: string): InterventionAction => ({
  type: 'deposer',
  componentId: id,
  direction: R.leftHandScrews.includes(id) ? 'horaire' : 'anti-horaire',
})

/** Méthode juste : on remplace ce qui ne se lave pas, on nettoie le reste. */
function cleanAll(state: InterventionState, options: { replace?: string[]; wash?: string[]; skip?: string[] } = {}) {
  const actions: InterventionAction[] = []
  for (const id of ORDER) {
    if (options.skip?.includes(id)) continue
    const replace = options.replace?.includes(id) || (NO_WASH.includes(id) && !options.wash?.includes(id))
    actions.push({ type: replace ? 'remplacer' : 'nettoyer', componentId: id })
  }
  return run(state, actions)
}

function lubricateAll(state: InterventionState) {
  const actions: InterventionAction[] = []
  for (const c of M.components) c.lubrication.forEach((p, i) => actions.push({ type: 'lubrifier', componentId: c.id, point: i, lubricant: p.lubricant }))
  return run(state, actions)
}

function service(id: string, options: { replace?: string[]; wash?: string[]; skip?: string[] } = {}) {
  let s = createIntervention(M, scenario(id))
  if (s.wound) s = run(s, [{ type: 'desarmer' }])
  s = run(s, [...ORDER].reverse().map(unscrew))
  s = cleanAll(s, options)
  s = run(s, ORDER.map((c) => ({ type: 'poser', componentId: c }) as const))
  return lubricateAll(s)
}

describe('ETA 2824-2 : scénarios', () => {
  it('ne citent que des composants et des défauts de la nomenclature', () => {
    for (const sc of ETA_2824_SCENARIOS) {
      for (const d of sc.defects) {
        const c = M.components.find((x) => x.id === d.componentId)
        expect(c, `${sc.id} : ${d.componentId}`).toBeDefined()
        expect(c!.defects.map((x) => x.id), `${sc.id} : ${d.defectId}`).toContain(d.defectId)
      }
    }
  })

  it('désignent des pièces existantes dans toutes les règles', () => {
    const ids = new Set(M.components.map((c) => c.id))
    const all = [
      R.click, R.clickSpring, R.ratchet, R.pallet, R.escapeWheel, R.trainBridge, R.trainBridgeVictim, R.barrel.id, R.stem,
      R.balance, R.balanceBridge, ...R.windingChain, ...R.runningChain, ...NO_WASH, ...R.leftHandScrews,
      ...Object.keys(R.bridgeScrews), ...Object.values(R.bridgeScrews), ...(R.automatic?.chain ?? []),
    ]
    for (const id of all) expect(ids, id).toContain(id)
  })
})

describe('ETA 2824-2 : révision complète', () => {
  it('rend un mouvement sain, armé par la tige comme par la masse', () => {
    const s = service('revision')
    expect(s.errors).toEqual([])
    const byStem = run(s, [{ type: 'remonter' }])
    const r = measure(M, R, scenario('revision'), byStem, { position: 'CH' })
    expect(r.running).toBe(true)
    expect(r.amplitude).toBe(REFERENCE_AMPLITUDE)
    expect(r.displayedAmplitude).toBe(REFERENCE_AMPLITUDE)
    const byWeight = run(s, [{ type: 'masse' }])
    expect(byWeight.wound).toBe(true)
  })

  it('bat à 4 Hz : la durée de levée se calcule sur une période de 0,25 s et un angle de 50°', () => {
    expect(R.timing).toMatchObject({ periodS: 0.25, liftAngleDeg: 50 })
    const t = liftDurationMs(280, 50, 0.25)
    expect(amplitudeFromLift(t, 50, 0.25)).toBeCloseTo(280, 6)
    // Même amplitude, fréquence plus élevée : levée plus brève qu'à 18 000 A/h.
    expect(t).toBeLessThan(liftDurationMs(280, 50, 0.4))
  })

  it('accepte de remonter telles quelles les roues d’inversion, non lavées', () => {
    const s = service('revision', { skip: NO_WASH })
    expect(s.errors.map((e) => e.code)).not.toContain('piece-sale-remontee')
  })
})

describe('ETA 2824-2 : roues d’inversion', () => {
  it('lavées : erreur révélée au bilan, la masse n’arme plus, la tige si', () => {
    const s = service('revision', { wash: NO_WASH })
    const errors = s.errors.filter((e) => e.code === 'lavage-proscrit')
    expect(errors).toHaveLength(2)
    expect(errors.every((e) => !e.visible)).toBe(true)
    expect(errors[0]?.basis).toMatchObject({ kind: 'source', sourceId: 'ct-2824-25' })
    const r = act(s, { type: 'masse' })
    expect(r.state.wound).toBe(false)
    expect(r.entries[0]?.kind).toBe('constat')
    expect(run(s, [{ type: 'remonter' }]).wound).toBe(true)
  })

  it('panne « arrêts la nuit » : la masse n’arme pas, l’inspection trouve la roue grippée, le remplacement corrige', () => {
    const s0 = createIntervention(M, scenario('nuit'))
    const r = act(s0, { type: 'masse' })
    expect(r.state.wound).toBe(false)
    expect(r.entries[0]?.text).toMatch(/inversion/)
    expect(run(s0, [{ type: 'remonter' }]).wound).toBe(true)

    // Pièce qu'on ne lave pas : son usure se juge à son fonctionnement, même encrassée.
    let s = run(s0, [...ORDER].reverse().map(unscrew))
    s = run(s, [{ type: 'inspecter', componentId: 'roue-inversion' }])
    expect(s.parts['roue-inversion']!.defects[0]?.discovered).toBe(true)

    const fixed = run(service('nuit'), [{ type: 'masse' }])
    expect(fixed.wound).toBe(true)
    const report = buildReport(M, R, scenario('nuit'), fixed)
    expect(report.initial).toEqual([expect.objectContaining({ origin: 'usure', resolved: true })])
  })

  it('refuse de tourner la masse si le dispositif automatique est incomplet', () => {
    let s = createIntervention(M, scenario('nuit'))
    s = run(s, ['vis-masse', 'masse-oscillante'].map(unscrew))
    expect(checkAction(M, R, s, { type: 'masse' })).toMatch(/masse oscillante/)
  })
})

describe('ETA 2824-2 : masse qui frotte', () => {
  it('usure du roulement : invisible sur pièce sale, visible sur pièce propre ; une masse neuve corrige', () => {
    let s = createIntervention(M, scenario('masse'))
    s = run(s, [{ type: 'desarmer' }, unscrew('vis-masse'), unscrew('masse-oscillante')])
    s = run(s, [{ type: 'inspecter', componentId: 'masse-oscillante' }])
    expect(s.parts['masse-oscillante']!.defects[0]?.discovered).toBe(false)
    s = run(s, [{ type: 'nettoyer', componentId: 'masse-oscillante' }, { type: 'inspecter', componentId: 'masse-oscillante' }])
    expect(s.parts['masse-oscillante']!.defects[0]?.discovered).toBe(true)

    expect(run(service('masse'), [{ type: 'masse' }]).wound).toBe(false)
    expect(run(service('masse', { replace: ['masse-oscillante'] }), [{ type: 'masse' }]).wound).toBe(true)
  })
})

describe('ETA 2824-2 : dépose sous tension', () => {
  it('ressort de cliquet déposé ressort armé : désarmement brutal, ressort abîmé', () => {
    let s = createIntervention(M, scenario('revision'))
    // Dispositif automatique, roue de couronne et rochet en place : on va droit au ressort de cliquet.
    for (const id of ['vis-masse', 'masse-oscillante', 'vis-bati-automatique', 'vis-pont-inferieur-automatique', 'pont-inferieur-automatique', 'roue-entraineuse-rochet', 'roue-inversion-auxiliaire', 'roue-inversion', 'roue-reduction', 'bati-automatique']) {
      s = run(s, [unscrew(id)])
    }
    expect(s.wound).toBe(true)
    const r = act(s, unscrew('ressort-cliquet'))
    expect(r.state.wound).toBe(false)
    expect(r.state.errors.map((e) => e.code)).toContain('depose-sous-tension')
    expect(r.state.parts['ressort-cliquet']!.defects.map((d) => d.id)).toContain('ressort-perdu')
  })
})
