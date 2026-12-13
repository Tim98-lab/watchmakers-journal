import type { AdventureBundle } from '../types'
import { LONGITUDE_ADVENTURE } from './adventure'
import {
  DemainbrayPortrait,
  HarrisonPortrait,
  KendallPortrait,
  MaskelynePortrait,
  PenrosePortrait,
  RookPortrait,
  WalesPortrait,
  WilliamPortrait,
} from './portraits'
import { GreenwichScene } from './scenes/GreenwichScene'
import { KendallScene } from './scenes/KendallScene'
import { KewScene } from './scenes/KewScene'
import { LondonMap } from './scenes/LondonMap'
import { PlymouthScene } from './scenes/PlymouthScene'
import { RedLionScene } from './scenes/RedLionScene'
import { WappingScene } from './scenes/WappingScene'

export const bundle: AdventureBundle = {
  adventure: LONGITUDE_ADVENTURE,
  scenes: {
    wapping: WappingScene,
    'red-lion': RedLionScene,
    greenwich: GreenwichScene,
    kendall: KendallScene,
    kew: KewScene,
    plymouth: PlymouthScene,
  },
  portraits: {
    penrose: PenrosePortrait,
    rook: RookPortrait,
    harrison: HarrisonPortrait,
    william: WilliamPortrait,
    maskelyne: MaskelynePortrait,
    kendall: KendallPortrait,
    demainbray: DemainbrayPortrait,
    wales: WalesPortrait,
  },
  map: LondonMap,
  voices: {
    penrose: { pitch: 225, wave: 'triangle', color: 1.05 },
    rook: { pitch: 98, wave: 'sawtooth', color: 0.85, rate: 1.1 },
    harrison: { pitch: 112, wave: 'triangle', color: 0.9, rate: 0.85 },
    william: { pitch: 140, wave: 'triangle', color: 1 },
    maskelyne: { pitch: 128, wave: 'square', color: 0.95, rate: 0.95 },
    kendall: { pitch: 120, wave: 'triangle', color: 0.92, rate: 0.9 },
    demainbray: { pitch: 132, wave: 'square', color: 1, rate: 1.05 },
    wales: { pitch: 136, wave: 'triangle', color: 1.02, rate: 1.05 },
  },
}
