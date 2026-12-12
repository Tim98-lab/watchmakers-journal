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
}
