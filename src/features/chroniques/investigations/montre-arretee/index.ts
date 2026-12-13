import type { AdventureBundle } from '../types'
import { MONTRE_ARRETEE_ADVENTURE } from './adventure'
import { HelenePortrait, JulienPortrait, OdilePortrait } from './portraits'
import { ArreteeMap } from './scenes/ArreteeMap'
import { BureauScene } from './scenes/BureauScene'
import { ComptoirScene } from './scenes/ComptoirScene'
import { EtabliScene } from './scenes/EtabliScene'
import { ExpertiseScene } from './scenes/ExpertiseScene'
import { LaboScene } from './scenes/LaboScene'
import { ReserveScene } from './scenes/ReserveScene'

export const bundle: AdventureBundle = {
  adventure: MONTRE_ARRETEE_ADVENTURE,
  scenes: {
    comptoir: ComptoirScene,
    bureau: BureauScene,
    etabli: EtabliScene,
    reserve: ReserveScene,
    expertise: ExpertiseScene,
    labo: LaboScene,
  },
  portraits: {
    helene: HelenePortrait,
    julien: JulienPortrait,
    odile: OdilePortrait,
  },
  map: ArreteeMap,
}
