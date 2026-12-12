import { describe, expect, it } from 'vitest'
import { applyAction, createIntervention } from '../../../simulation/engine/intervention'
import { benchProgress } from '../../../simulation/engine/progress'
import type { InterventionAction, InterventionState, Scenario } from '../../../simulation/engine/types'
import { getComponent } from '../../../simulation/mechanics/dependencies'
import { UNITAS_6497 as M } from '../../../simulation/movements/unitas6497'
import { UNITAS_6497_RULES as R, UNITAS_6497_SCENARIOS } from '../../../simulation/movements/unitas6497/intervention'
import { gesture, reachable, trayReady } from './tools'

const SC = UNITAS_6497_SCENARIOS.find((s) => s.id === 'revision') as Scenario
const ORDER = M.referenceAssemblyOrder

function apply(s: InterventionState, a: InterventionAction): InterventionState {
  const r = applyAction(M, R, s, a)
  if (r.refused) throw new Error(`Refusé ${JSON.stringify(a)} : ${r.entries[0]?.text}`)
  return r.state
}

describe('Outils de l’établi', () => {
  it('une révision complète se fait entièrement aux outils', () => {
    let s = createIntervention(M, SC)
    if (s.wound) s = apply(s, { type: 'desarmer' })

    // Démontage : chaque pièce s'éclaire sous le bon outil, puis se dépose.
    for (const id of [...ORDER].reverse()) {
      const tool = getComponent(M, id)!.screw ? 'tournevis' : 'brucelles'
      expect(reachable(M, R, s, tool).has(id), `${id} éclairé`).toBe(true)
      const g = gesture(M, s, tool, id, null)
      if (g.kind === 'direction') {
        s = apply(s, { type: 'deposer', componentId: id, direction: R.leftHandScrews.includes(id) ? 'horaire' : 'anti-horaire' })
      } else if (g.kind === 'action') {
        s = apply(s, g.action)
      } else throw new Error(`${id} : ${g.kind}`)
    }

    // Lavage au panier, barillet remplacé par une fourniture.
    for (const id of ORDER) {
      if (id === R.barrel.id) {
        expect(gesture(M, s, 'fourniture', id, null)).toEqual({ kind: 'confirmer', componentId: id })
        s = apply(s, { type: 'remplacer', componentId: id })
      } else {
        expect(trayReady(M, R, s, 'lavage', id)).toBe(true)
        expect(gesture(M, s, 'lavage', id, null)).toEqual({ kind: 'panier', componentId: id })
        s = apply(s, { type: 'nettoyer', componentId: id })
      }
    }

    // Remontage.
    for (const id of ORDER) {
      const tool = getComponent(M, id)!.screw ? 'tournevis' : 'brucelles'
      expect(trayReady(M, R, s, tool, id), `${id} prêt`).toBe(true)
      const g = gesture(M, s, tool, id, null)
      if (g.kind !== 'action') throw new Error(`${id} : ${g.kind}`)
      s = apply(s, g.action)
    }

    // Huilage : chaque point avec le lubrifiant prescrit.
    for (const c of M.components) {
      c.lubrication.forEach((p, i) => {
        const g = gesture(M, s, 'huilier', c.id, p.lubricant)
        if (g.kind === 'action') s = apply(s, g.action)
        else if (g.kind === 'points') {
          const point = g.points.find((x) => x.componentId === c.id && x.index === i)!
          s = apply(s, { type: 'lubrifier', componentId: point.componentId, point: point.index, lubricant: p.lubricant })
        } else throw new Error(`${c.id} : ${g.kind}`)
      })
    }

    const progress = benchProgress(M, SC, s, null)
    const done = Object.fromEntries(progress.objectives.map((o) => [o.id, o.complete]))
    expect(done).toMatchObject({ demontage: true, nettoyage: true, lubrification: true, remontage: true })
    expect(s.errors).toHaveLength(0)
  })

  it('le mauvais outil donne un conseil, sans opération', () => {
    const s = createIntervention(M, SC)
    const screw = ORDER.find((id) => getComponent(M, id)!.screw)!
    expect(gesture(M, s, 'brucelles', screw, null).kind).toBe('conseil')
    expect(gesture(M, s, 'tournevis', 'platine', null).kind).toBe('conseil')
    expect(gesture(M, s, 'lavage', 'platine', null).kind).toBe('conseil')
    expect(gesture(M, s, 'huilier', 'ancre', null).kind).toBe('conseil')
  })

  it('le tournevis laisse l’horloger choisir le sens', () => {
    const s = createIntervention(M, SC)
    const screw = ORDER.find((id) => getComponent(M, id)!.screw)!
    expect(gesture(M, s, 'tournevis', screw, null)).toEqual({ kind: 'direction', componentId: screw })
  })
})
