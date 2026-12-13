import type { AdventureBundle } from '../types'
import { TOURBILLON_ADVENTURE } from './adventure'
import {
  AntoinePortrait,
  BaptistePortrait,
  BerthoudPortrait,
  BreguetPortrait,
  CommisPortrait,
  LemairePortrait,
  SiffertPortrait,
} from './portraits'
import { BerthoudScene } from './scenes/BerthoudScene'
import { BreguetScene } from './scenes/BreguetScene'
import { BrevetsScene } from './scenes/BrevetsScene'
import { LemaireScene } from './scenes/LemaireScene'
import { PalaisRoyalScene } from './scenes/PalaisRoyalScene'
import { ParisMap } from './scenes/ParisMap'

export const bundle: AdventureBundle = {
  adventure: TOURBILLON_ADVENTURE,
  scenes: {
    lemaire: LemaireScene,
    'palais-royal': PalaisRoyalScene,
    breguet: BreguetScene,
    brevets: BrevetsScene,
    berthoud: BerthoudScene,
  },
  portraits: {
    lemaire: LemairePortrait,
    baptiste: BaptistePortrait,
    siffert: SiffertPortrait,
    breguet: BreguetPortrait,
    antoine: AntoinePortrait,
    commis: CommisPortrait,
    berthoud: BerthoudPortrait,
  },
  map: ParisMap,
}
