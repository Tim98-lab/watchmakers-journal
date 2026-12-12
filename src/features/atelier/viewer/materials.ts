import { MeshStandardMaterial } from 'three'
import type { GeometryPiece } from './geometry'

type FinishKey = GeometryPiece['finish']

/** Aspects illustratifs : les finitions réelles du calibre ne sont pas documentées ici. */
const SPECS: Record<FinishKey, { color: string; metalness: number; roughness: number }> = {
  plaque: { color: '#a7aaae', metalness: 0.85, roughness: 0.45 },
  dore: { color: '#c9a55a', metalness: 0.9, roughness: 0.3 },
  acier: { color: '#b3b9c0', metalness: 0.95, roughness: 0.22 },
  spiral: { color: '#8c9299', metalness: 0.9, roughness: 0.3 },
  rubis: { color: '#a3152f', metalness: 0.1, roughness: 0.15 },
  fente: { color: '#262626', metalness: 0.5, roughness: 0.6 },
}

type Mode = 'normal' | 'highlight' | 'dim'

function build(mode: Mode): Record<FinishKey, MeshStandardMaterial> {
  const out = {} as Record<FinishKey, MeshStandardMaterial>
  for (const [key, s] of Object.entries(SPECS) as [FinishKey, (typeof SPECS)[FinishKey]][]) {
    out[key] = new MeshStandardMaterial({
      ...s,
      emissive: mode === 'highlight' ? '#cdb27a' : '#000000',
      emissiveIntensity: mode === 'highlight' ? 0.55 : 0,
      // Pièces non sélectionnées rendues translucides : la pièce choisie reste visible
      // même sous un pont.
      transparent: mode === 'dim',
      opacity: mode === 'dim' ? 0.18 : 1,
      depthWrite: mode !== 'dim',
    })
  }
  return out
}

export const MATERIALS = build('normal')
export const HIGHLIGHT_MATERIALS = build('highlight')
export const DIM_MATERIALS = build('dim')
