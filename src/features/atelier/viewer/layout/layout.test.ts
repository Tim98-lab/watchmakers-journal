import { describe, expect, it } from 'vitest'
import { UNITAS_6497 } from '../../../../simulation/movements/unitas6497'
import { convexHull, hullOfCircles } from './hull'
import type { Primitive } from './types'
import { UNITAS_6497_LAYOUT as L } from './unitas6497'

/** Hauteur de référence d'une primitive (pour savoir de quel côté de la platine elle est). */
function primitiveY(p: Primitive): number {
  switch (p.kind) {
    case 'cylinder':
      return (p.y0 + p.y1) / 2
    case 'rod':
      return (p.from[1] + p.to[1]) / 2
    default:
      return p.y
  }
}

function primitiveCentres(p: Primitive): readonly (readonly [number, number])[] {
  switch (p.kind) {
    case 'slab':
      return p.outline.map(([x, z]) => [x, z] as const)
    case 'rod':
      return [[p.from[0], p.from[2]]]
    default:
      return [p.at]
  }
}

describe('Implantation 3D du Unitas 6497', () => {
  const ids = new Set(UNITAS_6497.components.map((c) => c.id))
  const layoutIds = L.parts.map((p) => p.id)

  it('ne référence que des composants existants, une seule fois chacun', () => {
    for (const id of layoutIds) expect(ids, id).toContain(id)
    expect(new Set(layoutIds).size).toBe(layoutIds.length)
  })

  it('représente chaque composant (directement ou par ses pièces constitutives)', () => {
    for (const c of UNITAS_6497.components) {
      const drawn = layoutIds.includes(c.id)
      const children = UNITAS_6497.components.filter((p) => p.partOf === c.id)
      const drawnThroughChildren = children.length > 0 && children.every((p) => layoutIds.includes(p.id))
      expect(drawn || drawnThroughChildren, c.id).toBe(true)
    }
  })

  it('place tous les axes et contours sur la platine', () => {
    for (const part of L.parts) {
      for (const p of part.primitives) {
        for (const [x, z] of primitiveCentres(p)) {
          expect(Math.hypot(x, z), part.id).toBeLessThanOrEqual(L.plateRadius + 1e-9)
        }
      }
    }
  })

  it('éclate côté cadran les pièces situées sous la platine', () => {
    for (const part of L.parts) {
      const allBelow = part.primitives.every((p) => primitiveY(p) < 0)
      const allAbove = part.primitives.every((p) => primitiveY(p) > 0)
      if (allBelow) expect(part.layer, part.id).toBeLessThan(0)
      if (allAbove && part.id !== 'platine') expect(part.layer, part.id).toBeGreaterThan(0)
    }
  })

  it('reste dans la hauteur documentée côté ponts (4,50 mm, avec tolérance d’illustration)', () => {
    const top = Math.max(
      ...L.parts.flatMap((part) =>
        part.primitives.map((p) => (p.kind === 'cylinder' ? p.y1 : p.kind === 'gear' || p.kind === 'slab' ? p.y + p.thickness : primitiveY(p))),
      ),
    )
    expect(top).toBeLessThanOrEqual(5)
  })
})

describe('Enveloppe convexe', () => {
  it('élimine les points intérieurs', () => {
    const hull = convexHull([
      [0, 0],
      [2, 0],
      [2, 2],
      [0, 2],
      [1, 1],
    ])
    expect(hull).toHaveLength(4)
    expect(hull).not.toContainEqual([1, 1])
  })

  it('englobe tous les cercles et respecte le rayon de bridage', () => {
    const hull = hullOfCircles(
      [
        [0, 0, 2],
        [10, 0, 1],
      ],
      32,
      10.5,
    )
    const xs = hull.map(([x]) => x)
    expect(Math.min(...xs)).toBeCloseTo(-2, 5)
    for (const [x, z] of hull) expect(Math.hypot(x, z)).toBeLessThanOrEqual(10.5 + 1e-9)
  })
})
