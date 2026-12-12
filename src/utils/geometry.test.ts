import { describe, expect, it } from 'vitest'
import { archimedeanSpiralPath, pointsOnCircle } from './geometry'

describe('archimedeanSpiralPath', () => {
  it('commence au rayon intérieur et finit au rayon extérieur', () => {
    const d = archimedeanSpiralPath({ cx: 0, cy: 0, innerRadius: 2, outerRadius: 10, turns: 3, stepDeg: 30 })
    expect(d.startsWith('M2 0')).toBe(true)
    expect(d.endsWith('L10 0')).toBe(true)
  })

  it('refuse une géométrie incohérente', () => {
    expect(() =>
      archimedeanSpiralPath({ cx: 0, cy: 0, innerRadius: 10, outerRadius: 5, turns: 2 }),
    ).toThrow(RangeError)
  })
})

describe('pointsOnCircle', () => {
  it('répartit le nombre de points demandé sur le cercle', () => {
    const pts = pointsOnCircle(0, 0, 10, 4)
    expect(pts).toHaveLength(4)
    expect(pts[0]).toEqual({ x: 10, y: 0 })
    expect(pts[2]?.x).toBeCloseTo(-10)
  })
})
