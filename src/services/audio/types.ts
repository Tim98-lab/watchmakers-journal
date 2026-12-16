/**
 * Son de l'application. Voix et bruitages sont synthétisés en direct (Web Audio API). Les
 * musiques sont des compositions originales écrites comme des données (voir ./themes), puis
 * transformées en fichiers par `npm run render-music` (voir ./prerender et ./music).
 * Aucune dépendance ; les fichiers sont pré-cachés pour le fonctionnement hors connexion.
 */

/** Instruments synthétisés disponibles (voir instruments.ts). */
export type InstrumentId =
  | 'accordeon'
  | 'pizz'
  | 'clavecin'
  | 'boite'
  | 'piano'
  | 'vibra'
  | 'basse'
  | 'cordes'
  | 'flute'
  | 'orgue'
  | 'cloche'
  | 'tic'
  | 'toc'
  | 'balais'
  | 'timbale'

/**
 * Une voix d'un morceau. `notes` est une suite de jetons séparés par des espaces :
 * - `C4:1` : une note (do 4) d'une durée d'un temps ; `F#3:0.5`, `Bb4:1/3` ;
 * - `C4+E4+G4:2` : un accord ;
 * - `-:1` : un silence.
 * Les barres `|` sont ignorées : elles servent seulement à la lecture.
 * La somme des durées doit être égale à la longueur du morceau (vérifié par les tests).
 */
export interface Track {
  instrument: InstrumentId
  /** Volume relatif de la voix (0 à 1). */
  volume: number
  notes: string
}

export interface Theme {
  id: string
  title: string
  /** Tempo en noires par minute. */
  bpm: number
  beatsPerBar: number
  bars: number
  /** Retard des croches de contretemps, en fraction de temps (0 : droit ; 0,16 : léger swing). */
  swing?: number
  /** Gain d'ensemble du thème, pour égaliser le niveau perçu d'un thème à l'autre (1 par défaut). */
  gain?: number
  tracks: readonly Track[]
}

/** Timbre d'une voix « babillée » de personnage. */
export interface VoiceProfile {
  /** Hauteur moyenne (Hz) : environ 100–140 pour une voix grave, 200–280 pour une voix aiguë. */
  pitch: number
  wave: OscillatorType
  /** Couleur des voyelles : décale les formants (0,85 sombre, 1,15 clair). */
  color?: number
  /** Débit relatif (1 : normal ; 0,8 : posé ; 1,2 : vif). */
  rate?: number
}

export interface AudioSettings {
  enabled: boolean
  music: number
  voices: number
  effects: number
}

export const DEFAULT_SETTINGS: AudioSettings = { enabled: true, music: 0.5, voices: 0.7, effects: 0.8 }
