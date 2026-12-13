import type { AdventureBundle } from '../types'
import { TRANCHEES_ADVENTURE } from './adventure'
import { DaviesPortrait, GermainePortrait, HalePortrait, LaingPortrait, PikePortrait, RousselPortrait } from './portraits'
import { AtelierScene } from './scenes/AtelierScene'
import { CantonnementScene } from './scenes/CantonnementScene'
import { CommandementScene } from './scenes/CommandementScene'
import { GareScene } from './scenes/GareScene'
import { PosteSecoursScene } from './scenes/PosteSecoursScene'
import { SommeMap } from './scenes/SommeMap'

export const bundle: AdventureBundle = {
  adventure: TRANCHEES_ADVENTURE,
  scenes: {
    atelier: AtelierScene,
    gare: GareScene,
    cantonnement: CantonnementScene,
    'poste-secours': PosteSecoursScene,
    commandement: CommandementScene,
  },
  portraits: {
    germaine: GermainePortrait,
    hale: HalePortrait,
    roussel: RousselPortrait,
    pike: PikePortrait,
    laing: LaingPortrait,
    davies: DaviesPortrait,
  },
  map: SommeMap,
  voices: {
    germaine: { pitch: 210, wave: 'triangle', color: 1, rate: 0.95 },
    hale: { pitch: 145, wave: 'triangle', color: 1.02, rate: 1.05 },
    roussel: { pitch: 118, wave: 'square', color: 0.9 },
    pike: { pitch: 100, wave: 'sawtooth', color: 0.85, rate: 0.95 },
    laing: { pitch: 230, wave: 'triangle', color: 1.05 },
    davies: { pitch: 150, wave: 'square', color: 1, rate: 1.15 },
  },
}
