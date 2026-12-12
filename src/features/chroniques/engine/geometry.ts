import type { Point } from './types'

/** Zone rectangulaire d'un décor, de (x1, y1) à (x2, y2). */
export function rect(x1: number, y1: number, x2: number, y2: number): readonly Point[] {
  return [
    [x1, y1],
    [x2, y1],
    [x2, y2],
    [x1, y2],
  ]
}

/** Centre approximatif d'une zone (moyenne des sommets), pour y placer un repère. */
export function centroid(shape: readonly Point[]): Point {
  const n = shape.length || 1
  return [shape.reduce((s, p) => s + p[0], 0) / n, shape.reduce((s, p) => s + p[1], 0) / n]
}

export const toPoints = (shape: readonly Point[]) => shape.map((p) => p.join(',')).join(' ')
