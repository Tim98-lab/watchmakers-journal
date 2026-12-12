import { describe, expect, it } from 'vitest'
import {
  blockersForRemoval,
  canInstall,
  canRemove,
  disassemblyOrder,
  topLevelComponents,
  validateAssemblySequence,
  validateDisassemblySequence,
} from '../../mechanics/dependencies'
import type { Basis } from '../../types'
import { UNITAS_6497 as M } from './index'

/** Numéros de la liste des fournitures du CT 6497-1, hors 220 (roue de seconde pour mouvement sans seconde). */
const CT_6497_1_REFS = [
  '100', '105', '110', '121/3', '125', '180/1', '182', '195', '201', '210', '224', '240', '250', '260',
  '303/5', '375', '401', '407', '410', '415', '420', '422', '425', '430', '435', '440', '443', '445',
  '450', '453', '705', '710', '721', '728', '730', '770', '3024', '3025',
  '5105', '5110', '5121', '5125', '5415', '5420', '5425', '5443', '5445',
]

const ids = new Set(M.components.map((c) => c.id))
const sourceIds = new Set(M.sources.map((s) => s.id))

function checkBasis(b: Basis) {
  if (b.kind === 'source') expect(sourceIds, `source ${b.sourceId}`).toContain(b.sourceId)
  if (b.kind === 'deduction') expect(b.note.length).toBeGreaterThan(10)
}

describe('nomenclature Unitas / ETA 6497-1', () => {
  it('correspond exactement à la liste des fournitures du CT 6497-1', () => {
    expect(M.components.map((c) => c.ref).sort()).toEqual([...CT_6497_1_REFS].sort())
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
      const parent = M.components.find((p) => p.id === c.partOf)
      expect(parent?.partOf, `${c.id}`).toBeUndefined()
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

  it('donne un couple de desserrage à chaque vis, et un pas à gauche à la seule vis de roue de couronne', () => {
    const screws = M.components.filter((c) => c.category === 'visserie')
    expect(screws).toHaveLength(9)
    screws.forEach((s) => expect(s.screw?.minLooseningTorqueNcm).toBeGreaterThan(0))
    expect(screws.filter((s) => s.screw?.leftHandThread).map((s) => s.id)).toEqual(['vis-roue-couronne'])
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

  it('détecte un montage impossible', () => {
    const errors = validateAssemblySequence(M, ['platine', 'pont-rouage'])
    expect(errors).toHaveLength(1)
    expect(errors[0]?.id).toBe('pont-rouage')
  })

  describe('sur un mouvement complet', () => {
    const full = new Set(topLevelComponents(M).map((c) => c.id))

    it('interdit de déposer l’ancre avant le balancier', () => {
      expect(canRemove(M, full, 'ancre')).toBe(false)
      expect(blockersForRemoval(M, full, 'ancre')).toContain('balancier')
    })

    it('interdit de déposer le pont de barillet tant que le rochet est en place', () => {
      expect(blockersForRemoval(M, full, 'pont-barillet')).toEqual(
        expect.arrayContaining(['rochet', 'vis-pont-barillet', 'bague-roue-couronne', 'ressort-cliquet']),
      )
    })

    it('autorise à déposer d’abord les vis des ponts', () => {
      expect(canRemove(M, full, 'vis-pont-balancier')).toBe(true)
      expect(canRemove(M, full, 'pont-balancier')).toBe(false)
    })

    it('n’autorise pas à remonter une pièce déjà en place', () => {
      expect(canInstall(M, full, 'balancier')).toBe(false)
    })
  })
})
