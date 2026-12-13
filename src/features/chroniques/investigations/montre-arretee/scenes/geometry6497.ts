/**
 * Géométrie partagée des décors du « Mystère de la montre arrêtée » : trait commun, axes du
 * Unitas 6497 et tracés de pièces (ponts, roues dentées, spirales) en chemins SVG.
 *
 * Les axes (mm) reprennent l'implantation 3D du module Atelier
 * (src/features/atelier/viewer/layout/unitas6497.ts, relevée sur la vue éclatée ETA).
 * Unités locales : millimètres, origine à l'axe de la roue de centre, x vers la droite, z vers
 * le bas du dessin ; la tige de remontoir est vers le haut avant rotation.
 */

export type Circle = readonly [number, number, number]
export type Pt = readonly [number, number]

/** Trait du dessin technique : gris anthracite froid. */
export const MA_LINE = '#2b3238'

/** Axes relevés (mm), comme dans l'implantation 3D de l'Atelier. */
export const C6497 = {
  R: 18.3,
  barrel: [-8.5, -3.2] as Pt,
  centre: [0, 0] as Pt,
  third: [-2.4, 7.6] as Pt,
  seconds: [0, 11.7] as Pt,
  escape: [4.3, 12.2] as Pt,
  pallet: [7, 7.7] as Pt,
  balance: [10, 5] as Pt,
  crownWheel: [-2.2, -10.2] as Pt,
  click: [-2.6, -5.8] as Pt,
}

const cross = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])

/** Une moitié d'enveloppe convexe (chaîne monotone d'Andrew) sur des points déjà triés. */
function chain(pts: readonly Pt[]): Pt[] {
  const out: Pt[] = []
  for (const p of pts) {
    while (out.length >= 2) {
      const a = out[out.length - 2]
      const b = out[out.length - 1]
      if (!a || !b || cross(a, b, p) > 0) break
      out.pop()
    }
    out.push(p)
  }
  return out
}

/** Enveloppe convexe d'une série de cercles (forme d'un pont), en chemin SVG fermé. */
export function hullPath(circles: readonly Circle[], steps = 40): string {
  const pts: Pt[] = []
  for (const [x, y, r] of circles) {
    for (let i = 0; i < steps; i++) {
      const a = (i / steps) * Math.PI * 2
      pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r])
    }
  }
  pts.sort((a, b) => a[0] - b[0] || a[1] - b[1])
  const hull = [...chain(pts).slice(0, -1), ...chain([...pts].reverse()).slice(0, -1)]
  return `M${hull.map((p) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join(' L')} Z`
}

/**
 * Roue dentée en chemin SVG : `ratchet` donne la denture en dents de scie du rochet, sinon
 * une denture trapézoïdale simplifiée. `depth` : hauteur de dent relative au rayon.
 */
export function gearPath(cx: number, cy: number, r: number, teeth: number, depth = 0.08, ratchet = false): string {
  const root = r * (1 - depth)
  const step = (Math.PI * 2) / teeth
  const pt = (a: number, rr: number) => `${(cx + Math.cos(a) * rr).toFixed(2)} ${(cy + Math.sin(a) * rr).toFixed(2)}`
  const parts: string[] = []
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step
    if (ratchet) {
      parts.push(pt(a0, root), pt(a0 + step * 0.85, r), pt(a0 + step, root))
    } else {
      parts.push(pt(a0, root), pt(a0 + step * 0.2, r), pt(a0 + step * 0.5, r), pt(a0 + step * 0.7, root))
    }
  }
  return `M${parts.join(' L')} Z`
}

/** Spirale d'Archimède (spiral du balancier, ressort-moteur) de r0 à r1 en `turns` tours. */
export function spiralPath(cx: number, cy: number, r0: number, r1: number, turns: number, start = 0): string {
  const n = Math.ceil(turns * 36)
  const pts: string[] = []
  for (let i = 0; i <= n; i++) {
    const t = i / n
    const a = start + t * turns * Math.PI * 2
    const r = r0 + (r1 - r0) * t
    pts.push(`${(cx + Math.cos(a) * r).toFixed(2)} ${(cy + Math.sin(a) * r).toFixed(2)}`)
  }
  return `M${pts.join(' L')}`
}
