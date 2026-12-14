import { describe, expect, it } from 'vitest'
import { ETA_2824 } from '../../../../simulation/movements/eta2824'
import { UNITAS_6497 } from '../../../../simulation/movements/unitas6497'
import { ETA_2824_LAYOUT } from './eta2824'
import { convexHull, hullOfCircles } from './hull'
import { getMovementLayout } from './index'
import { stageMetrics, TARGET_Y } from './stage'
import type { Primitive } from './types'
import { UNITAS_6497_LAYOUT as L } from './unitas6497'
import { VALJOUX_7750 } from '../../../../simulation/movements/valjoux7750'
import { VALJOUX_7750_LAYOUT } from './valjoux7750'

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

/** Sommet d'une primitive. */
function primitiveTop(p: Primitive): number {
  return p.kind === 'cylinder' ? p.y1 : p.kind === 'gear' || p.kind === 'slab' ? p.y + p.thickness : primitiveY(p)
}

const CASES = [
  { movement: UNITAS_6497, layout: L, radius: 36.6 / 2, height: 4.5 },
  { movement: ETA_2824, layout: ETA_2824_LAYOUT, radius: 25.6 / 2, height: 4.6 },
  { movement: VALJOUX_7750, layout: VALJOUX_7750_LAYOUT, radius: 30.0 / 2, height: 7.9 },
]

describe.each(CASES)('Implantation 3D : $movement.name', ({ movement, layout: L, radius, height }) => {
  const ids = new Set(movement.components.map((c) => c.id))
  const layoutIds = L.parts.map((p) => p.id)

  it('est enregistrée et porte le diamètre documenté', () => {
    expect(getMovementLayout(movement.id)).toBe(L)
    expect(L.movementId).toBe(movement.id)
    expect(L.plateRadius).toBeCloseTo(radius, 1)
  })

  it('ne référence que des composants existants, une seule fois chacun', () => {
    for (const id of layoutIds) expect(ids, id).toContain(id)
    expect(new Set(layoutIds).size).toBe(layoutIds.length)
  })

  it('représente chaque composant (directement ou par ses pièces constitutives)', () => {
    for (const c of movement.components) {
      const drawn = layoutIds.includes(c.id)
      const children = movement.components.filter((p) => p.partOf === c.id)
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

  it('reste dans la hauteur documentée côté ponts (avec tolérance d’illustration de 0,5 mm)', () => {
    const top = Math.max(...L.parts.flatMap((part) => part.primitives.map(primitiveTop)))
    expect(top).toBeLessThanOrEqual(height + 0.5)
  })
})

describe('Implantation 3D de l’ETA 2824-2 : architecture', () => {
  const part = (id: string) => ETA_2824_LAYOUT.parts.find((p) => p.id === id)!
  const axis = (id: string): readonly [number, number] => {
    const p = part(id).primitives.find((q) => q.kind === 'gear')
    if (!p || p.kind !== 'gear') throw new Error(id)
    return p.at
  }

  it('place la roue de seconde au centre et la roue intermédiaire hors du centre', () => {
    expect(axis('roue-seconde')).toEqual([0, 0])
    expect(Math.hypot(...axis('roue-intermediaire'))).toBeGreaterThan(2)
  })

  it('donne à la chaussée côté cadran un pignon de la roue intermédiaire', () => {
    const pinions = part('roue-intermediaire').primitives.filter((p) => p.kind === 'gear' && p.y < 0)
    expect(pinions).toHaveLength(1)
  })

  it('empile le dispositif automatique et la masse au-dessus de tous les ponts', () => {
    const bridges = ['pont-barillet', 'pont-rouage', 'pont-ancre', 'pont-balancier-seul']
    const bridgeTop = Math.max(...bridges.flatMap((id) => part(id).primitives.map(primitiveTop)))
    const auto = ['pont-inferieur-automatique', 'bati-automatique', 'masse']
    for (const id of auto) {
      const bottom = Math.min(...part(id).primitives.map(primitiveY))
      expect(bottom, id).toBeGreaterThan(bridgeTop)
    }
    // La masse, première pièce déposée, est la plus haute de la vue éclatée.
    expect(part('masse').layer).toBeGreaterThan(part('bati-automatique').layer)
  })
})

describe('Implantation 3D du Valjoux 7750 : architecture', () => {
  const part = (id: string) => VALJOUX_7750_LAYOUT.parts.find((p) => p.id === id)!
  const axis = (id: string): readonly [number, number] => {
    const p = part(id).primitives.find((q) => q.kind === 'gear')
    if (!p || p.kind !== 'gear') throw new Error(id)
    return p.at
  }
  const top = (id: string) => Math.max(...part(id).primitives.map(primitiveTop))
  const bottom = (id: string) => Math.min(...part(id).primitives.map(primitiveY))

  it('place la roue de chronographe au centre et la petite seconde hors du centre', () => {
    expect(axis('roue-chronographe')).toEqual([0, 0])
    expect(Math.hypot(...axis('roue-seconde'))).toBeGreaterThan(5)
  })

  it('met le pignon oscillant à portée de la roue de seconde et de la roue de chronographe', () => {
    const osc = axis('pignon-oscillant')
    const dist = (a: readonly [number, number]) => Math.hypot(osc[0] - a[0], osc[1] - a[1])
    // Rayon du pignon (0,8) + rayon de la roue, à ±0,4 mm près.
    expect(dist(axis('roue-chronographe'))).toBeCloseTo(0.8 + 4.0, 0)
    expect(Math.abs(dist(axis('roue-seconde')) - (0.8 + 2.4))).toBeLessThan(0.4)
  })

  it('construit le chronographe au-dessus du pont de barillet, puis le pont automatique et la masse', () => {
    const chrono = ['came', 'detente', 'pont-chronographe', 'embrayage', 'marteau']
    for (const id of chrono) expect(bottom(id), id).toBeGreaterThan(top('pont-barillet'))
    // La roue de chronographe a un long axe traversant : on compare sa planche (denture).
    const wheel = part('roue-chronographe').primitives.find((p) => p.kind === 'gear')!
    expect(primitiveY(wheel)).toBeGreaterThan(top('pont-barillet'))
    expect(bottom('pont-automatique')).toBeGreaterThan(top('pont-chronographe'))
    expect(bottom('masse')).toBeGreaterThan(top('pont-automatique'))
    expect(part('masse').layer).toBeGreaterThan(part('pont-automatique').layer)
  })

  it('place le compteur d’heures et le calendrier côté cadran', () => {
    for (const id of ['roue-compteuse-heures', 'planche-calendrier', 'indicateur-quantieme', 'indicateur-jour']) {
      expect(part(id).layer, id).toBeLessThan(0)
    }
  })
})

describe('Réglages de la scène', () => {
  it('laisse inchangés ceux du 6497, pour lequel ils ont été choisis', () => {
    const m = stageMetrics(L)
    expect(m.explodeStep).toBeCloseTo(2.4, 9)
    expect(m.frameRadius).toBeCloseTo(21, 9)
  })

  it('proportionne ceux du 2824-2 et cadre sa vue éclatée côté ponts', () => {
    const m = stageMetrics(ETA_2824_LAYOUT)
    expect(m.explodeStep).toBeCloseTo((2.4 * 12.8) / 18.3, 9)
    expect(m.frameRadius).toBeLessThan(21)
    const masse = ETA_2824_LAYOUT.parts.find((p) => p.id === 'masse')!
    expect(4.6 + masse.layer * m.explodeStep - TARGET_Y).toBeLessThanOrEqual(m.frameRadius)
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
