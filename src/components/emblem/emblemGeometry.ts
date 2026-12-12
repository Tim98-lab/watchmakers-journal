import { archimedeanSpiralPath, pointsOnCircle } from '../../utils/geometry.ts'

/**
 * Géométrie de l'emblème : un balancier vissé stylisé avec son spiral.
 * Partagée entre le composant React et le script de génération du logo
 * (scripts/build-logo.ts) pour garantir un dessin identique.
 * Repère : viewBox 0 0 200 200, centre (100, 100).
 */
export const EMBLEM_VIEWBOX = '0 0 200 200'
export const EMBLEM_CENTER = 100

export const emblem = {
  rimRadius: 74,
  rimWidth: 7,
  innerRimRadius: 66,
  screwRadius: 4.2,
  screwOrbit: 79.5,
  screws: pointsOnCircle(EMBLEM_CENTER, EMBLEM_CENTER, 79.5, 16, 360 / 32),
  armHalfLength: 70,
  armWidth: 6,
  hubRadius: 9,
  hairspring: archimedeanSpiralPath({
    cx: EMBLEM_CENTER,
    cy: EMBLEM_CENTER,
    innerRadius: 12,
    outerRadius: 50,
    turns: 6.5,
    stepDeg: 8,
  }),
} as const

export const emblemColors = {
  brass: '#b39257',
  brassShadow: '#7a5f33',
  steel: '#9aa1a8',
  background: '#1c1410',
} as const
