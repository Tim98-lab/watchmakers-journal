import type { MovementLayout, Primitive } from './types'

/** Rayon de platine pour lequel les réglages de la scène ont été choisis (Unitas 6497). */
const REFERENCE_RADIUS = 18.3
/** Écart vertical (mm) par rang d'éclatement, vue éclatée au maximum, pour ce rayon. */
const REFERENCE_STEP = 2.4
/** Rayon (mm) de la sphère cadrée pour ce rayon : platine et marge. */
const REFERENCE_FRAME = 21
/** Marge (mm) au-dessus de la pièce la plus haute de l'éclaté : vue de biais, elle est plus près de l'objectif. */
const PERSPECTIVE_MARGIN = 2
/** Hauteur visée par la caméra (mm). */
export const TARGET_Y = 1.5

function top(p: Primitive): number {
  switch (p.kind) {
    case 'cylinder':
      return p.y1
    case 'rod':
      return Math.max(p.from[1], p.to[1])
    case 'gear':
    case 'slab':
      return p.y + p.thickness
    default:
      return p.y
  }
}

export interface StageMetrics {
  /** Écart vertical (mm) par rang d'éclatement. */
  explodeStep: number
  /** Rayon (mm) de la sphère à cadrer, vue éclatée comprise côté ponts. */
  frameRadius: number
  /** Rayon (mm) à cadrer quand la vue éclatée n'est pas proposée : le mouvement remplit le champ. */
  assembledRadius: number
}

/**
 * Réglages de la scène proportionnés au mouvement : un petit calibre n'est pas perdu au
 * milieu du champ, et sa vue éclatée côté ponts reste dans le cadre.
 */
export function stageMetrics(layout: MovementLayout): StageMetrics {
  const scale = layout.plateRadius / REFERENCE_RADIUS
  const explodeStep = REFERENCE_STEP * scale
  const explodedTop = Math.max(...layout.parts.flatMap((part) => part.primitives.map((p) => top(p) + Math.max(0, part.layer) * explodeStep)))
  const frameRadius = Math.max(REFERENCE_FRAME * scale, explodedTop - TARGET_Y + PERSPECTIVE_MARGIN)
  return { explodeStep, frameRadius: frameRadius * (layout.frameScale ?? 1), assembledRadius: REFERENCE_FRAME * scale }
}
