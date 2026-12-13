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
  voices: {
    lemaire: { pitch: 118, wave: 'sawtooth', color: 0.9, rate: 1.1 },
    baptiste: { pitch: 150, wave: 'triangle', color: 1.05, rate: 1.15 },
    siffert: { pitch: 125, wave: 'triangle', color: 0.95 },
    breguet: { pitch: 115, wave: 'triangle', color: 0.92, rate: 0.85 },
    antoine: { pitch: 145, wave: 'triangle', color: 1.02 },
    commis: { pitch: 135, wave: 'square', color: 0.98, rate: 0.9 },
    berthoud: { pitch: 105, wave: 'triangle', color: 0.88, rate: 0.8 },
  },
}
