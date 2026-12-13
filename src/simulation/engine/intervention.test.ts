import { describe, expect, it } from 'vitest'
import { UNITAS_6497 as M } from '../movements/unitas6497'
import { UNITAS_6497_RULES as R, UNITAS_6497_SCENARIOS } from '../movements/unitas6497/intervention'
import { applyAction, checkAction, createIntervention } from './intervention'
import { REFERENCE_AMPLITUDE, REGULATOR_STEP_RATE, VERTICAL_AMPLITUDE_LOSS } from './model'
import { buildReport } from './report'
import { amplitudeFromLift, liftDurationMs, measure } from './timing'
import type { LubricantId } from '../types'
import type { InterventionAction, InterventionState, Scenario } from './types'

const scenario = (id: string): Scenario => UNITAS_6497_SCENARIOS.find((s) => s.id === id)!

function act(state: InterventionState, action: InterventionAction) {
  return applyAction(M, R, state, action)
}

/** Applique une suite d'actions qui doivent toutes être acceptées. */
function run(state: InterventionState, actions: InterventionAction[]): InterventionState {
  for (const a of actions) {
    const r = act(state, a)
    if (r.refused) throw new Error(`Action refusée ${JSON.stringify(a)} : ${r.entries[0]?.text}`)
    state = r.state
  }
  return state
}

const ORDER = M.referenceAssemblyOrder
const unscrew = (id: string): InterventionAction => ({
  type: 'deposer',
  componentId: id,
  direction: R.leftHandScrews.includes(id) ? 'horaire' : 'anti-horaire',
})

function disassembleAll(state: InterventionState) {
  return run(state, [...ORDER].reverse().map(unscrew))
}

function cleanAll(state: InterventionState, options: { replace?: string[]; skip?: string[] } = {}) {
  const actions: InterventionAction[] = []
  for (const id of ORDER) {
    if (options.skip?.includes(id)) continue
    if (options.replace?.includes(id) || id === R.barrel.id) actions.push({ type: 'remplacer', componentId: id })
    else actions.push({ type: 'nettoyer', componentId: id })
  }
  return run(state, actions)
}

function assembleAll(state: InterventionState) {
  return run(
    state,
    ORDER.map((id) => ({ type: 'poser', componentId: id }) as const),
  )
}

/** Lubrifie chaque point avec le lubrifiant prescrit (ou un autre, pour les tests d'erreur). */
function lubricateAll(state: InterventionState, override?: (componentId: string, point: number) => LubricantId | undefined) {
  const actions: InterventionAction[] = []
  for (const c of M.components) {
    c.lubrication.forEach((p, i) => {
      const lubricant = override?.(c.id, i) ?? p.lubricant
      actions.push({ type: 'lubrifier', componentId: c.id, point: i, lubricant })
    })
  }
  return run(state, actions)
}

function fullService(id: string, options: { replace?: string[] } = {}) {
  let s = createIntervention(M, scenario(id))
  if (s.wound) s = run(s, [{ type: 'desarmer' }])
  s = disassembleAll(s)
  s = cleanAll(s, options)
  s = assembleAll(s)
  s = lubricateAll(s)
  return s
}

describe('Scénarios', () => {
  it('ne citent que des composants et des défauts de la nomenclature', () => {
    for (const sc of UNITAS_6497_SCENARIOS) {
      for (const d of sc.defects) {
        const c = M.components.find((x) => x.id === d.componentId)
        expect(c, `${sc.id} : ${d.componentId}`).toBeDefined()
        expect(c!.defects.map((x) => x.id), `${sc.id} : ${d.defectId}`).toContain(d.defectId)
      }
    }
  })

  it('reflètent la plainte du client à l’arrivée', () => {
    const state = (id: string) => createIntervention(M, scenario(id))
    const flat = (id: string) => measure(M, R, scenario(id), state(id), { position: 'CH' })
    expect(flat('revision').running).toBe(true)
    expect(flat('revision').amplitude).toBeLessThan(REFERENCE_AMPLITUDE - 50)
    expect(flat('arretee').running).toBe(false)
    expect(flat('amplitude').amplitude).toBeLessThan(flat('revision').amplitude)
    expect(flat('avance').rate).toBeGreaterThan(150)
  })
})

describe('Révision complète', () => {
  it('rend un mouvement sain, sans erreur, lorsque la méthode est correcte', () => {
    let s = fullService('revision')
    s = run(s, [{ type: 'remonter' }])
    const r = measure(M, R, scenario('revision'), s, { position: 'CH' })
    expect(r.running).toBe(true)
    expect(r.amplitude).toBe(REFERENCE_AMPLITUDE)
    expect(r.rate).toBe(scenario('revision').initialRate)
    expect(s.errors).toEqual([])
    expect(s.damages).toEqual([])
  })

  it('permet de régler la marche à la raquette et le repère au porte-piton', () => {
    let s = run(fullService('revision'), [{ type: 'remonter' }])
    const before = measure(M, R, scenario('revision'), s, { position: 'CH' })
    s = run(s, [{ type: 'raquette', delta: -1 }, { type: 'raquette', delta: -1 }, { type: 'porte-piton', delta: -1 }])
    const after = measure(M, R, scenario('revision'), s, { position: 'CH' })
    expect(after.rate).toBe(before.rate - 2 * REGULATOR_STEP_RATE)
    expect(after.beatError).toBeLessThan(before.beatError)
  })

  it('perd de l’amplitude en position verticale', () => {
    const s = run(fullService('revision'), [{ type: 'remonter' }])
    const v = measure(M, R, scenario('revision'), s, { position: 'PB' })
    expect(v.amplitude).toBe(REFERENCE_AMPLITUDE - VERTICAL_AMPLITUDE_LOSS)
  })
})

describe('Contraintes et refus', () => {
  it('refuse une dépose bloquée et explique pourquoi', () => {
    const s = createIntervention(M, scenario('revision'))
    const reason = checkAction(M, R, s, { type: 'deposer', componentId: 'pont-barillet' })
    expect(reason).toMatch(/Déposer d’abord/)
    const r = act(s, { type: 'deposer', componentId: 'pont-barillet' })
    expect(r.refused).toBe(true)
    expect(r.state.parts['pont-barillet']!.mounted).toBe(true)
  })

  it('refuse le nettoyage d’une pièce montée', () => {
    const s = createIntervention(M, scenario('revision'))
    expect(checkAction(M, R, s, { type: 'nettoyer', componentId: 'balancier' })).toMatch(/Déposez/)
  })

  it('ne manipule pas seule une pièce de sous-ensemble', () => {
    const s = createIntervention(M, scenario('revision'))
    expect(checkAction(M, R, s, { type: 'deposer', componentId: 'ressort-moteur' })).toMatch(/fait partie/)
  })

  it('ne fonctionne pas avec un pont non vissé', () => {
    let s = fullService('revision')
    s = run(s, [{ type: 'remonter' }, unscrew('vis-pont-balancier')])
    const r = measure(M, R, scenario('revision'), s, { position: 'CH' })
    expect(r.running).toBe(false)
    expect(r.stopReasons.join(' ')).toMatch(/non vissé/)
  })
})

describe('Erreurs de l’utilisateur et dommages', () => {
  it('cliquet déposé ressort armé : désarmement brutal et ressort de cliquet abîmé', () => {
    let s = createIntervention(M, scenario('revision'))
    s = run(s, ['vis-cliquet'].map(unscrew))
    const r = act(s, { type: 'deposer', componentId: 'cliquet' })
    expect(r.refused).toBe(false)
    expect(r.state.wound).toBe(false)
    expect(r.state.parts['ressort-cliquet']!.defects.map((d) => d.id)).toContain('ressort-perdu')
    expect(r.state.errors.map((e) => e.code)).toContain('depose-sous-tension')
    expect(r.entries.some((e) => e.kind === 'dommage')).toBe(true)
  })

  it('vis à pas à gauche forcée : filetage abîmé, vis toujours en place', () => {
    const s = createIntervention(M, scenario('revision'))
    const r = act(s, { type: 'deposer', componentId: 'vis-roue-couronne', direction: 'anti-horaire' })
    expect(r.state.parts['vis-roue-couronne']!.mounted).toBe(true)
    expect(r.state.parts['vis-roue-couronne']!.defects.map((d) => d.id)).toContain('filetage-force')
  })

  it('vis ordinaire tournée dans le mauvais sens : erreur sans dommage', () => {
    const s = createIntervention(M, scenario('revision'))
    const r = act(s, { type: 'deposer', componentId: 'vis-cliquet', direction: 'horaire' })
    expect(r.state.parts['vis-cliquet']!.mounted).toBe(true)
    expect(r.state.damages).toEqual([])
    expect(r.state.errors.map((e) => e.code)).toEqual(['sens-de-devissage'])
  })

  it('barillet lavé : erreur révélée au bilan, amplitude réduite', () => {
    let s = createIntervention(M, scenario('revision'))
    s = run(s, [{ type: 'desarmer' }])
    s = disassembleAll(s)
    s = cleanAll(s, { skip: [R.barrel.id] })
    s = run(s, [{ type: 'nettoyer', componentId: R.barrel.id }])
    s = lubricateAll(assembleAll(s))
    s = run(s, [{ type: 'remonter' }])
    const error = s.errors.find((e) => e.code === 'barillet-lave')
    expect(error?.visible).toBe(false)
    expect(error?.basis).toMatchObject({ kind: 'source', sourceId: 'ct-6497-2' })
    expect(measure(M, R, scenario('revision'), s, { position: 'CH' }).amplitude).toBeLessThan(REFERENCE_AMPLITUDE)
  })

  it('mauvais lubrifiant : silencieux sur le moment, perte d’amplitude', () => {
    let s = createIntervention(M, scenario('revision'))
    s = run(s, [{ type: 'desarmer' }])
    s = assembleAll(cleanAll(disassembleAll(s)))
    s = lubricateAll(s, (id) => (id === 'ancre' ? 'huile-fine' : undefined))
    s = run(s, [{ type: 'remonter' }])
    const error = s.errors.find((e) => e.code === 'mauvais-lubrifiant')
    expect(error?.visible).toBe(false)
    expect(s.log.some((e) => e.kind === 'erreur')).toBe(false)
    expect(measure(M, R, scenario('revision'), s, { position: 'CH' }).amplitude).toBeLessThan(REFERENCE_AMPLITUDE)
  })

  it('pièce remontée sans nettoyage : erreur signalée et amplitude réduite', () => {
    let s = createIntervention(M, scenario('revision'))
    s = run(s, [{ type: 'desarmer' }])
    s = disassembleAll(s)
    s = cleanAll(s, { skip: ['roue-moyenne'] })
    s = lubricateAll(assembleAll(s))
    s = run(s, [{ type: 'remonter' }])
    expect(s.errors.map((e) => e.code)).toContain('piece-sale-remontee')
    expect(measure(M, R, scenario('revision'), s, { position: 'CH' }).amplitude).toBeLessThan(REFERENCE_AMPLITUDE)
  })
})

describe('Pannes préexistantes et usure', () => {
  it('montre arrêtée : le remontage révèle la panne, le remplacement du barillet la corrige', () => {
    const s0 = createIntervention(M, scenario('arretee'))
    const r = act(s0, { type: 'remonter' })
    expect(r.state.wound).toBe(false)
    expect(r.entries[0]?.kind).toBe('constat')
    expect(r.state.parts['barillet']!.defects[0]?.discovered).toBe(true)

    // La révision complète remplace le barillet (prescription CT 6497-2).
    const s = run(fullService('arretee'), [{ type: 'remonter' }])
    expect(measure(M, R, scenario('arretee'), s, { position: 'CH' }).running).toBe(true)
    const report = buildReport(M, R, scenario('arretee'), s)
    expect(report.initial).toEqual([expect.objectContaining({ origin: 'panne-prealable', resolved: true })])
  })

  it('usure : invisible sur pièce sale, visible sur pièce propre', () => {
    let s = createIntervention(M, scenario('amplitude'))
    s = run(s, [{ type: 'desarmer' }])
    s = disassembleAll(s)
    s = run(s, [{ type: 'inspecter', componentId: 'roue-moyenne' }])
    expect(s.parts['roue-moyenne']!.defects[0]?.discovered).toBe(false)
    s = run(s, [{ type: 'nettoyer', componentId: 'roue-moyenne' }, { type: 'inspecter', componentId: 'roue-moyenne' }])
    expect(s.parts['roue-moyenne']!.defects[0]?.discovered).toBe(true)
  })

  it('usure : la roue remplacée et le barillet neuf rendent l’amplitude de référence', () => {
    const s = run(fullService('amplitude', { replace: ['roue-moyenne'] }), [{ type: 'remonter' }])
    expect(measure(M, R, scenario('amplitude'), s, { position: 'CH' }).amplitude).toBe(REFERENCE_AMPLITUDE)
  })

  it('spiral magnétisé : la démagnétisation supprime l’avance', () => {
    let s = createIntervention(M, scenario('avance'))
    s = run(s, [{ type: 'desarmer' }])
    s = disassembleAll(s)
    s = run(s, [{ type: 'demagnetiser', componentId: 'balancier' }])
    s = run(lubricateAll(assembleAll(cleanAll(s))), [{ type: 'remonter' }])
    expect(measure(M, R, scenario('avance'), s, { position: 'CH' }).rate).toBe(scenario('avance').initialRate)
  })
})

describe('Bilan', () => {
  it('sépare dommages causés, défauts d’origine et erreurs', () => {
    let s = createIntervention(M, scenario('amplitude'))
    s = run(s, ['vis-cliquet'].map(unscrew))
    s = run(s, [{ type: 'deposer', componentId: 'cliquet' }])
    const report = buildReport(M, R, scenario('amplitude'), s)
    expect(report.caused).toEqual([expect.objectContaining({ componentId: 'ressort-cliquet', origin: 'dommage-intervention' })])
    expect(report.initial.map((f) => f.origin).sort()).toEqual(['usure', 'usure'])
    expect(report.errors.map((e) => e.code)).toContain('depose-sous-tension')
    expect(report.missingParts.length).toBeGreaterThan(0)
  })
})

describe('Chronocomparateur', () => {
  it('déduit l’amplitude de la durée de levée et de l’angle de levée saisi', () => {
    const { liftAngleDeg: LIFT, periodS: T } = R.timing
    const t = liftDurationMs(270, LIFT, T)
    expect(amplitudeFromLift(t, LIFT, T)).toBeCloseTo(270, 6)
    // Angle de levée saisi trop grand : amplitude affichée surestimée, proportionnellement.
    expect(amplitudeFromLift(t, 52, T)).toBeCloseTo((270 * 52) / LIFT, 6)
  })

  it('affiche une amplitude faussée si l’angle de levée saisi est erroné', () => {
    const s = run(fullService('revision'), [{ type: 'remonter' }])
    const r = measure(M, R, scenario('revision'), s, { position: 'CH', liftAngle: 52 })
    expect(r.amplitude).toBe(REFERENCE_AMPLITUDE)
    expect(r.displayedAmplitude).toBeGreaterThan(r.amplitude)
  })
})
