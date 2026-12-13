import type { ComponentType } from 'react'
import type { VoiceProfile } from '../../../services/audio'
import type { Adventure, Mood } from '../engine/types'

/** Portrait de dialogue : buste dont l'expression suit la réplique. */
export type Portrait = ComponentType<{ mood?: Mood }>

/** Une enquête jouable : ses données, un décor par lieu et un portrait par personnage. */
export interface AdventureBundle {
  adventure: Adventure
  /** Décor de chaque lieu : un groupe SVG dans le repère 1600 × 1000. */
  scenes: Readonly<Record<string, ComponentType>>
  portraits: Readonly<Record<string, Portrait>>
  /** Fond de carte ; les lieux y sont placés en pourcentage (Location.map). */
  map: ComponentType
  /** Voix babillée de chaque personnage (à défaut : une voix déduite de son identifiant). */
  voices?: Readonly<Record<string, VoiceProfile>>
}

/** Taille du repère des décors. */
export const SCENE_WIDTH = 1600
export const SCENE_HEIGHT = 1000
