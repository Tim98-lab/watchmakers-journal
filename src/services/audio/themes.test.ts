import { describe, expect, it } from 'vitest'
import { midiToFrequency, noteToMidi, parseTrack, themeLength, trackLength } from './notes'
import { THEMES } from './themes'

describe('notation musicale', () => {
  it('lit les notes, les accords et les silences', () => {
    expect(noteToMidi('C4')).toBe(60)
    expect(noteToMidi('A4')).toBe(69)
    expect(noteToMidi('F#3')).toBe(54)
    expect(noteToMidi('Bb2')).toBe(46)
    expect(midiToFrequency(69)).toBe(440)
    expect(parseTrack('C4:1 | E4+G4:1/2 -:1.5')).toEqual([
      { time: 0, duration: 1, midis: [60] },
      { time: 1, duration: 0.5, midis: [64, 67] },
      { time: 1.5, duration: 1.5, midis: [] },
    ])
    expect(() => parseTrack('H4:1')).toThrow()
    expect(() => parseTrack('C4:0')).toThrow()
  })
})

describe('musiques', () => {
  it('chaque voix couvre exactement la longueur de son morceau', () => {
    for (const theme of Object.values(THEMES)) {
      expect(theme.tracks.length, theme.id).toBeGreaterThan(0)
      for (const [i, track] of theme.tracks.entries()) {
        expect(trackLength(track), `${theme.id}, voix ${i} (${track.instrument})`).toBeCloseTo(themeLength(theme), 6)
      }
    }
  })

  it('les hauteurs restent dans une tessiture raisonnable', () => {
    for (const theme of Object.values(THEMES)) {
      for (const track of theme.tracks) {
        for (const e of parseTrack(track.notes)) for (const m of e.midis) expect(m, `${theme.id} ${track.instrument}`).toBeGreaterThanOrEqual(28)
        for (const e of parseTrack(track.notes)) for (const m of e.midis) expect(m, `${theme.id} ${track.instrument}`).toBeLessThanOrEqual(100)
      }
    }
  })

  it('toutes les ambiances attendues existent', () => {
    expect(Object.keys(THEMES).sort()).toEqual(
      ['accueil', 'atelier', 'enigme', 'fin', 'longitude', 'montre-arretee', 'quartz', 'tourbillon', 'tranchees'].sort(),
    )
    for (const [id, t] of Object.entries(THEMES)) expect(t.id).toBe(id)
  })
})
