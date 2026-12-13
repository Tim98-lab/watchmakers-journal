import type { AdventureBundle } from '../types'
import { QUARTZ_ADVENTURE } from './adventure'
import { FumikoPortrait, JaquetPortrait, MoriPortrait, RedacteurPortrait, ShotaPortrait, TanabePortrait } from './portraits'
import { AssemblageScene } from './scenes/AssemblageScene'
import { BaleScene } from './scenes/BaleScene'
import { BoutiqueScene } from './scenes/BoutiqueScene'
import { LaboScene } from './scenes/LaboScene'
import { QuartzMap } from './scenes/QuartzMap'
import { RedactionScene } from './scenes/RedactionScene'

export const bundle: AdventureBundle = {
  adventure: QUARTZ_ADVENTURE,
  scenes: {
    boutique: BoutiqueScene,
    labo: LaboScene,
    assemblage: AssemblageScene,
    bale: BaleScene,
    redaction: RedactionScene,
  },
  portraits: {
    fumiko: FumikoPortrait,
    shota: ShotaPortrait,
    tanabe: TanabePortrait,
    mori: MoriPortrait,
    jaquet: JaquetPortrait,
    redacteur: RedacteurPortrait,
  },
  map: QuartzMap,
}
