import type { Circle, Vec2 } from './types'

/**
 * Contour d'une plaque : enveloppe convexe d'un ensemble de cercles, échantillonnés.
 * Donne des ponts et des leviers aux formes arrondies à partir de quelques cercles
 * (paliers, pieds de vis). Si `clampRadius` est fourni, le contour est ramené à
 * l'intérieur de ce rayon (bord de la platine).
 *
 * Retourne les points dans le sens trigonométrique du plan (x, z).
 */
export function hullOfCircles(circles: readonly Circle[], segments = 40, clampRadius?: number): Vec2[] {
  const points: [number, number][] = []
  for (const [cx, cz, r] of circles) {
    for (let i = 0; i < segments; i++) {
      const a = (i / segments) * Math.PI * 2
      points.push([cx + r * Math.cos(a), cz + r * Math.sin(a)])
    }
  }
  const hull = convexHull(points)
  if (clampRadius === undefined) return hull
  return hull.map(([x, z]) => {
    const d = Math.hypot(x, z)
    return d > clampRadius ? ([(x / d) * clampRadius, (z / d) * clampRadius] as const) : ([x, z] as const)
  })
}

/** Enveloppe convexe (algorithme de la chaîne monotone d'Andrew). */
export function convexHull(input: readonly Vec2[]): Vec2[] {
  const pts = [...input].sort((a, b) => a[0] - b[0] || a[1] - b[1])
  if (pts.length < 3) return pts
  const cross = (o: Vec2, a: Vec2, b: Vec2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  const lower: Vec2[] = []
  for (const p of pts) {
    while (lower.length >= 2 && cross(lower[lower.length - 2]!, lower[lower.length - 1]!, p) <= 0) lower.pop()
    lower.push(p)
  }
  const upper: Vec2[] = []
  for (let i = pts.length - 1; i >= 0; i--) {
    const p = pts[i]!
    while (upper.length >= 2 && cross(upper[upper.length - 2]!, upper[upper.length - 1]!, p) <= 0) upper.pop()
    upper.push(p)
  }
  lower.pop()
  upper.pop()
  return lower.concat(upper)
}
