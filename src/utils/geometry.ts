/**
 * Utilitaires géométriques pour les illustrations vectorielles (SVG).
 * Purement décoratifs : aucune valeur ici n'est une donnée technique horlogère.
 */

export interface SpiralOptions {
  cx: number
  cy: number
  /** Rayon de départ (virole). */
  innerRadius: number
  /** Rayon d'arrivée (dernière spire). */
  outerRadius: number
  /** Nombre de spires. */
  turns: number
  /** Pas angulaire en degrés : plus petit = courbe plus lisse. */
  stepDeg?: number
}

/**
 * Chemin SVG d'une spirale d'Archimède r(θ) = r0 + (r1 − r0)·θ / θmax,
 * utilisée pour dessiner un spiral de balancier stylisé.
 */
export function archimedeanSpiralPath({
  cx,
  cy,
  innerRadius,
  outerRadius,
  turns,
  stepDeg = 10,
}: SpiralOptions): string {
  if (turns <= 0 || outerRadius <= innerRadius) {
    throw new RangeError('Spirale invalide : turns > 0 et outerRadius > innerRadius requis.')
  }
  const thetaMax = turns * 2 * Math.PI
  const step = (stepDeg * Math.PI) / 180
  const parts: string[] = []
  for (let theta = 0; theta <= thetaMax + 1e-9; theta += step) {
    const r = innerRadius + ((outerRadius - innerRadius) * theta) / thetaMax
    const x = cx + r * Math.cos(theta)
    const y = cy + r * Math.sin(theta)
    parts.push(`${parts.length === 0 ? 'M' : 'L'}${round(x)} ${round(y)}`)
  }
  return parts.join(' ')
}

/** Points répartis régulièrement sur un cercle (vis de balancier, index, etc.). */
export function pointsOnCircle(
  cx: number,
  cy: number,
  radius: number,
  count: number,
  offsetDeg = 0,
): Array<{ x: number; y: number }> {
  return Array.from({ length: count }, (_, i) => {
    const a = ((offsetDeg + (360 * i) / count) * Math.PI) / 180
    return { x: round(cx + radius * Math.cos(a)), y: round(cy + radius * Math.sin(a)) }
  })
}

function round(n: number): number {
  return Math.round(n * 100) / 100
}
