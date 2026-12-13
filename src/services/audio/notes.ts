import type { Theme, Track } from './types'

/** Un événement musical : moment et durée en temps, hauteurs MIDI (vide : silence). */
export interface NoteEvent {
  time: number
  duration: number
  midis: readonly number[]
}

const PITCH = /^([A-G])(#|b)?(-?\d)$/
const SEMITONE: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }

/** Nom de note (`C4`, `F#3`, `Bb2`) → numéro MIDI (do 4 = 60). */
export function noteToMidi(name: string): number {
  const m = PITCH.exec(name)
  if (!m) throw new Error(`Note invalide : ${name}`)
  const [, letter, accidental, octave] = m
  const shift = accidental === '#' ? 1 : accidental === 'b' ? -1 : 0
  return 12 * (Number(octave) + 1) + SEMITONE[letter!]! + shift
}

export const midiToFrequency = (midi: number) => 440 * 2 ** ((midi - 69) / 12)

function parseDuration(text: string): number {
  const frac = /^(\d+)\/(\d+)$/.exec(text)
  const value = frac ? Number(frac[1]) / Number(frac[2]) : Number(text)
  if (!Number.isFinite(value) || value <= 0) throw new Error(`Durée invalide : ${text}`)
  return value
}

/** Lit la notation d'une voix (voir Track.notes). */
export function parseTrack(notes: string): NoteEvent[] {
  const events: NoteEvent[] = []
  let time = 0
  for (const token of notes.split(/\s+/)) {
    if (!token || token === '|') continue
    const [pitches, dur] = token.split(':')
    if (!pitches || !dur) throw new Error(`Jeton invalide : ${token}`)
    const duration = parseDuration(dur)
    const midis = pitches === '-' ? [] : pitches.split('+').map(noteToMidi)
    events.push({ time, duration, midis })
    time += duration
  }
  return events
}

/** Durée totale d'une voix, en temps. */
export const trackLength = (track: Track) => parseTrack(track.notes).reduce((sum, e) => sum + e.duration, 0)

/** Longueur d'un morceau, en temps. */
export const themeLength = (theme: Theme) => theme.bars * theme.beatsPerBar
