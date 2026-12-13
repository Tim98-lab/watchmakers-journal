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
  voices: {
    fumiko: { pitch: 215, wave: 'triangle', color: 0.98, rate: 0.95 },
    shota: { pitch: 160, wave: 'square', color: 1.08, rate: 1.2 },
    tanabe: { pitch: 125, wave: 'triangle', color: 0.95, rate: 0.85 },
    mori: { pitch: 235, wave: 'triangle', color: 1.05, rate: 1.1 },
    jaquet: { pitch: 120, wave: 'triangle', color: 0.92, rate: 0.9 },
    redacteur: { pitch: 108, wave: 'sawtooth', color: 0.88, rate: 1.15 },
  },
}
