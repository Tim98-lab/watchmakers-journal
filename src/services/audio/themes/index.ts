import type { Theme } from '../types'
import { ACCUEIL } from './accueil'
import { ATELIER } from './atelier'
import { ENIGME } from './enigme'
import { FIN } from './fin'
import { LONGITUDE } from './longitude'
import { MONTRE_ARRETEE } from './montre-arretee'
import { QUARTZ } from './quartz'
import { TOURBILLON } from './tourbillon'
import { TRANCHEES } from './tranchees'

/** Toutes les musiques de l'application (compositions originales), par identifiant. */
export const THEMES: Readonly<Record<string, Theme>> = {
  accueil: ACCUEIL,
  atelier: ATELIER,
  enigme: ENIGME,
  fin: FIN,
  longitude: LONGITUDE,
  tourbillon: TOURBILLON,
  tranchees: TRANCHEES,
  quartz: QUARTZ,
  'montre-arretee': MONTRE_ARRETEE,
}
