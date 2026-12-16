import { describe, expect, it } from 'vitest'
import { CALIBRES } from '../../data/calibres'
import { getComponent, topLevelComponents } from '../mechanics/dependencies'
import { getMovement } from '../movements'
import {
  askHint,
  assemblyStars,
  basePart,
  choicesFor,
  installedBefore,
  nextPart,
  placePart,
  shuffled,
  stageDone,
  stageUnlocked,
  startRun,
  withResult,
  type AssemblyResults,
} from './engine'
import { getAssemblyStages } from './stages'

describe.each(CALIBRES.map((c) => c.id))('jeu de montage : %s', (id) => {
  const movement = getMovement(id)!
  const stages = getAssemblyStages(id)!

  it('les étapes couvrent toutes les pièces, une seule fois, dans l’ordre de référence', () => {
    expect(basePart(movement)).toBe('platine')
    expect([basePart(movement), ...stages.flatMap((s) => s.parts)]).toEqual(movement.referenceAssemblyOrder)
    expect(new Set(movement.referenceAssemblyOrder)).toEqual(new Set(topLevelComponents(movement).map((c) => c.id)))
    for (const s of stages) expect(s.parts.length, s.id).toBeGreaterThan(1)
    expect(new Set(stages.map((s) => s.id)).size).toBe(stages.length)
  })

  it('apprenti : la bonne pièce figure toujours parmi trois noms différents, et l’étape se termine sans faute', () => {
    for (const stage of stages) {
      let run = startRun(stage.id, 'apprenti')
      for (let part = nextPart(stage, run); part; part = nextPart(stage, run)) {
        const choices = choicesFor(movement, stage, part, 'graine')
        expect(choices).toContain(part)
        expect(new Set(choices.map((c) => getComponent(movement, c)!.name)).size, part).toBe(3)
        expect(choices).toEqual(choicesFor(movement, stage, part, 'graine'))
        const wrong = placePart(movement, stages, run, choices.find((c) => c !== part)!)
        expect(wrong.ok).toBe(false)
        expect(wrong.run).toMatchObject({ faults: 1, placed: run.placed })
        run = placePart(movement, stages, run, part).run
      }
      expect(run).toMatchObject({ placed: stage.parts, faults: 0 })
    }
  })

  it('compagnon : aucun ordre accepté ne mène à une impasse, et tout refus nomme les pièces manquantes', () => {
    for (const stage of stages) {
      for (let seed = 0; seed < 20; seed++) {
        let run = startRun(stage.id, 'compagnon')
        while (run.placed.length < stage.parts.length) {
          const left = shuffled(stage.parts.filter((p) => !run.placed.includes(p)), `${seed}-${run.placed.length}`)
          const tries = left.map((p) => placePart(movement, stages, run, p))
          for (const t of tries) if (!t.ok) expect(t.missing.length).toBeGreaterThan(0)
          const ok = tries.find((t) => t.ok)
          expect(ok, `${stage.id} bloquée après ${run.placed.join(', ')}`).toBeDefined()
          run = ok!.run
        }
      }
    }
  })
})

describe('jeu de montage : règles', () => {
  const movement = getMovement('unitas-6497')!
  const stages = getAssemblyStages('unitas-6497')!

  it('refuse un pont dont les mobiles manquent', () => {
    const r = placePart(movement, stages, startRun('rouage', 'compagnon'), 'pont-rouage')
    expect(r.ok).toBe(false)
    expect(r.missing).toEqual(['roue-moyenne', 'roue-seconde', 'roue-echappement'])
    expect(r.run.faults).toBe(1)
  })

  it('une aide compte une faute et désigne une pièce posable', () => {
    const run = startRun('balancier', 'compagnon')
    const h = askHint(stages[2]!, run)
    expect(h.run.faults).toBe(1)
    expect(placePart(movement, stages, h.run, h.part!).ok).toBe(true)
  })

  it('une étape s’ouvre quand la précédente est réussie ; le meilleur résultat est gardé', () => {
    let results: AssemblyResults = {}
    expect(stages.map((s) => stageUnlocked(stages, results, s.id))).toEqual([true, false, false, false, false])
    results = withResult(results, { ...startRun('mise-a-l-heure', 'apprenti'), faults: 4 })
    results = withResult(results, { ...startRun('mise-a-l-heure', 'apprenti'), faults: 1 })
    results = withResult(results, { ...startRun('mise-a-l-heure', 'apprenti'), faults: 6 })
    expect(results['mise-a-l-heure']).toEqual({ apprenti: 1 })
    expect(stageUnlocked(stages, results, 'rouage')).toBe(true)
    expect(stageDone(results, 'mise-a-l-heure', 'compagnon')).toBe(false)
    expect(installedBefore(movement, stages, 'rouage')).toEqual(['platine', ...stages[0]!.parts])
    expect([0, 3, 4].map(assemblyStars)).toEqual([3, 2, 1])
  })
})
