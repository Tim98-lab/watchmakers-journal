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
import { ETA_2824 as M } from './index'

/**
 * Numéros ETA de la liste des fournitures (CT 2013 et 2011) : positions 1 à 43 de la CT
 * de 2022, plus les quatre pièces que seule la CT de 2011 détaille (tube de centre,
 * tambour, arbre, ressort) et les vis.
 */
const CT_REFS = [
  '100', '144', '3025', '407', '410', '401', '2648', '443/1', '435', '445', // pos. 1 à 8
  '705', '203', '210', '227', '110', // 9 à 13
  '180/1', '9433', '105', '425', '430', '420', '415', // 14 à 20
  '710', '125', '721', '121/1', '121/3', '375', '303/2', 'pos. 24-4', '358', '3024', // 21 à 24-6
  '1134', '1482', '1530', '1488', '1481', '1141', '1143/1', '1143', '1497', // 25 à 31-2
  '450', '242', '260', '2566', '2557/1', '255/1', '2556', '462', '2576', '2595/1', '145', '259', // 32 à 43
  '161', '185', '195', '771', // CT 2011
  '5445', '5110', '5105', '5420', '5415', '5125', '5121', '51141', '51134', '51497', '5462', '52595', // vis
]

const ids = new Set(M.components.map((c) => c.id))
const sourceIds = new Set(M.sources.map((s) => s.id))

function checkBasis(b: Basis) {
  if (b.kind === 'source') expect(sourceIds, `source ${b.sourceId}`).toContain(b.sourceId)
  if (b.kind === 'deduction') expect(b.note.length).toBeGreaterThan(10)
}

describe('nomenclature ETA 2824-2', () => {
  it('correspond exactement à la liste des fournitures des CT', () => {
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

  it('donne les couples de la CT 2015 et un pas à gauche à la seule vis de roue de couronne', () => {
    const screws = M.components.filter((c) => c.category === 'visserie')
    expect(screws).toHaveLength(12)
    const torque = (id: string) => screws.find((s) => s.id === id)?.screw?.minLooseningTorqueNcm
    expect(torque('vis-pont-minuterie')).toBe(0.8)
    expect(torque('vis-pont-barillet')).toBe(1.2)
    expect(torque('vis-roue-couronne')).toBe(1.6)
    expect(torque('vis-bati-automatique')).toBe(1.6)
    expect(torque('vis-pont-inferieur-automatique')).toBe(1.2)
    expect(torque('vis-masse')).toBe(1.8)
    expect(screws.filter((s) => s.screw?.leftHandThread).map((s) => s.id)).toEqual(['vis-roue-couronne'])
  })

  it('compte 25 rubis dans les caractéristiques et une fréquence de 28 800 A/h', () => {
    expect(M.specs.find((s) => s.label === 'Rubis')?.value).toBe('25')
    expect(M.specs.find((s) => s.label === 'Fréquence')?.value).toMatch(/^28 800/)
  })

  it('ne prévoit aucune lubrification sur les roues d’inversion, livrées prélubrifiées', () => {
    for (const id of ['roue-inversion', 'roue-inversion-auxiliaire']) {
      expect(M.components.find((c) => c.id === id)?.lubrication).toEqual([])
    }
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

    it('commence par la masse oscillante, côté ponts', () => {
      expect(canRemove(M, full, 'vis-masse')).toBe(true)
      expect(blockersForRemoval(M, full, 'vis-bati-automatique')).toContain('masse-oscillante')
    })

    it('interdit de déposer le rochet tant que le dispositif automatique est en place', () => {
      expect(blockersForRemoval(M, full, 'rochet')).toEqual(expect.arrayContaining(['bati-automatique', 'vis-rochet']))
    })

    it('ferme le dispositif automatique par le pont inférieur', () => {
      expect(blockersForRemoval(M, full, 'roue-inversion')).toContain('pont-inferieur-automatique')
    })

    it('interdit de déposer l’ancre avant le balancier', () => {
      expect(blockersForRemoval(M, full, 'ancre')).toContain('balancier')
    })
  })
})
