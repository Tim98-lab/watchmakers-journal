import { describe, expect, it } from 'vitest'
import {
  blockersForRemoval,
  canRemove,
  disassemblyOrder,
  topLevelComponents,
  validateAssemblySequence,
  validateDisassemblySequence,
} from '../../mechanics/dependencies'
import type { Basis } from '../../types'
import { VALJOUX_7750 as M } from './index'

/**
 * Positions 1 à 70 de la CT 7750 de 2022 : anciens numéros de la CT de 2010, ou position
 * pour les pièces de sous-ensemble ; pos. 55 : numéro d'article de 2022. Puis les vis.
 */
const CT_REFS = [
  '100', 'pos. 1-1', 'pos. 1-2', '410', '407', '401', '443/1', '435', '440', '437', '450', '453', '445', // 1 à 11
  '180/1', '705', '224', '210', '201/1', '9433', '106', 'pos. 18-1', // 12 à 18-1
  '8062', '434', '420', '423', '415', '710', '125', '721', '121', // 19 à 27
  'pos. 27-1', 'pos. 27-2', 'pos. 27-3', 'pos. 27-4', 'pos. 27-5', 'pos. 27-6', // 27-1 à 27-6
  '8356', '8171', '8660', '1482', '8290', '8200', '8500', 'pos. 34-1', 'pos. 34-2', '8335', '8139', // 28 à 36
  '8000', '8020', '8086', '8080', '1481', '8220', '1488', '1142', 'pos. 44-1', '8350', '8270', '8320', // 37 à 47
  '1143/1', 'pos. 48-1', 'pos. 48-2', 'pos. 48-3', // 48
  '240', '243', '260', '2543', '255', '2556', 'GTIN 7613226236011', '8600', '8670', '8670', '8690', '8730', '2551/1', // 49 à 61
  '2557/1', '2576', '2577', '2611', '2595', '2569', '2535', '2561/1', '2753', // 62 à 70
  '902', '906', '903', '902', '902', '903', '904', '901', '903', '903', '901', '903', '903', '900', '902', '905', '905', // vis
]

const ids = new Set(M.components.map((c) => c.id))
const sourceIds = new Set(M.sources.map((s) => s.id))
const get = (id: string) => {
  const c = M.components.find((x) => x.id === id)
  if (!c) throw new Error(id)
  return c
}

function checkBasis(b: Basis) {
  if (b.kind === 'source') expect(sourceIds, `source ${b.sourceId}`).toContain(b.sourceId)
  if (b.kind === 'deduction') expect(b.note.length).toBeGreaterThan(10)
}

describe('nomenclature Valjoux 7750', () => {
  it('correspond exactement à la liste des fournitures de la CT', () => {
    expect(M.components.map((c) => c.ref).sort()).toEqual([...CT_REFS].sort())
  })

  it('a des identifiants uniques', () => {
    expect(ids.size).toBe(M.components.length)
  })

  it('ne référence que des composants existants', () => {
    for (const c of M.components) {
      c.requires.forEach((r) => expect(ids, `${c.id} requiert ${r}`).toContain(r))
      c.links.forEach((l) => expect(ids, `${c.id} → ${l.target}`).toContain(l.target))
      if (c.partOf) expect(ids, `${c.id} fait partie de ${c.partOf}`).toContain(c.partOf)
    }
  })

  it('rattache les sous-ensembles à des pièces de premier niveau', () => {
    for (const c of M.components.filter((x) => x.partOf)) {
      expect(M.components.find((p) => p.id === c.partOf)?.partOf, c.id).toBeUndefined()
      expect(c.requires).toEqual([])
    }
  })

  it('cite uniquement des sources et des lubrifiants déclarés', () => {
    const lubricantIds = new Set(M.lubricants.map((l) => l.id))
    M.specs.forEach((s) => checkBasis(s.basis))
    for (const c of M.components) {
      checkBasis(c.basis)
      c.links.forEach((l) => checkBasis(l.basis))
      c.lubrication.forEach((p) => {
        expect(lubricantIds).toContain(p.lubricant)
        checkBasis(p.basis)
      })
      if (c.screw) checkBasis(c.screw.basis)
    }
  })

  it('compte les vis de la liste ETA et leurs couples de la CT 2010', () => {
    const screws = M.components.filter((c) => c.category === 'visserie')
    const count = (type: string) => screws.filter((s) => s.ref === type).reduce((n, s) => n + s.quantity, 0)
    expect([count('900'), count('901'), count('902'), count('903'), count('904'), count('905'), count('906')]).toEqual([1, 2, 7, 12, 1, 3, 2])
    const torque = (id: string) => screws.find((s) => s.id === id)?.screw?.minLooseningTorqueNcm
    expect(torque('vis-masse')).toBe(1.4)
    expect(torque('vis-sautoir-tirette')).toBe(1.0)
    expect(torque('vis-planche-calendrier')).toBe(0.6)
    expect(torque('vis-plaque-indicateur')).toBe(0.6)
    expect(torque('vis-pont-chronographe')).toBe(1.2)
    expect(screws.some((s) => s.screw?.leftHandThread)).toBe(false)
  })

  it('reprend les caractéristiques de la CT : 25 rubis, 28 800 A/h, angle de levée 49°', () => {
    expect(M.specs.find((s) => s.label === 'Rubis')?.value).toBe('25')
    expect(M.specs.find((s) => s.label === 'Fréquence')?.value).toMatch(/^28 800/)
    expect(M.specs.find((s) => s.label === 'Angle de levée du balancier')?.value).toBe('49°')
  })

  it('ne prévoit aucune lubrification sur la roue d’inversion, livrée prélubrifiée', () => {
    expect(get('roue-inversion').lubrication).toEqual([])
  })

  it('place le cliquet d’arrêt sur le pont de chronographe', () => {
    expect(get('cliquet-arret').partOf).toBe('pont-chronographe')
    expect(get('excentrique-embrayage').partOf).toBe('pont-chronographe')
    expect(get('excentrique-sautoir').partOf).toBe('pont-barillet')
  })
})

describe('ordre de référence et dépendances', () => {
  const order = M.referenceAssemblyOrder

  it('contient chaque pièce de premier niveau une seule fois', () => {
    expect([...order].sort()).toEqual(topLevelComponents(M).map((c) => c.id).sort())
  })

  it('est réalisable pièce après pièce', () => {
    expect(validateAssemblySequence(M, order)).toEqual([])
  })

  it('donne, inversé, un démontage réalisable', () => {
    expect(validateDisassemblySequence(M, disassemblyOrder(order))).toEqual([])
  })

  describe('sur un mouvement complet', () => {
    const full = new Set(topLevelComponents(M).map((c) => c.id))

    it('commence par la masse côté ponts et par l’entretoise côté cadran', () => {
      expect(canRemove(M, full, 'vis-masse')).toBe(true)
      expect(canRemove(M, full, 'entretoise-indicateur')).toBe(true)
      expect(blockersForRemoval(M, full, 'vis-pont-automatique')).toContain('masse-oscillante')
    })

    it('impose de déposer tout le chronographe avant le pont de barillet', () => {
      const removable = (id: string) => canRemove(M, full, id)
      expect(removable('pont-barillet')).toBe(false)
      expect(blockersForRemoval(M, full, 'pont-chronographe')).toEqual(
        expect.arrayContaining(['roue-chronographe', 'pignon-oscillant', 'roue-inversion', 'ressort-commande']),
      )
    })

    it('interdit de déposer l’ancre avant le balancier', () => {
      expect(blockersForRemoval(M, full, 'ancre')).toContain('balancier')
    })

    it('ferme le côté cadran par la planche de calendrier', () => {
      expect(blockersForRemoval(M, full, 'roue-compteuse-heures')).toEqual(expect.arrayContaining(['marteau-heures', 'bloqueur-heures']))
      expect(blockersForRemoval(M, full, 'sautoir-tirette')).toContain('planche-calendrier')
    })
  })
})
