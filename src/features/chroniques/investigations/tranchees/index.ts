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
}
