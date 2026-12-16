import { describe, expect, it } from 'vitest'
import manifest from '../../assets/audio/manifest.json'
import instruments from './instruments.ts?raw'
import { MUSIC } from './library'
import { LOOP_MARGIN } from './music'
import notes from './notes.ts?raw'
import { cutLoop, fingerprint, loopedNotes, loopFrames, loopSeconds, RENDER_RATE, scheduleTheme } from './prerender'
import reverb from './reverb.ts?raw'
import { THEMES } from './themes'
import type { Theme } from './types'

// Deux pistes de 4 temps à 60 bpm : une note par temps, et une note par demi-temps.
const THEME: Theme = {
  id: 'essai',
  title: 'Essai',
  bpm: 60,
  beatsPerBar: 4,
  bars: 1,
  tracks: [
    { instrument: 'piano', volume: 1, notes: 'C4:1 D4:1 E4:1 F4:1' },
    { instrument: 'basse', volume: 1, notes: 'C2:0.5 C2:0.5 C2:0.5 C2:0.5 C2:0.5 C2:0.5 C2:0.5 C2:0.5' },
  ],
}

describe('partition d’une boucle', () => {
  it('contient toutes les notes, à leur place, pistes synchrones', () => {
    const all = scheduleTheme(THEME, () => 0.5)
    const piano = all.filter((n) => n.instrument === 'piano')
    expect(piano.map((n) => Math.round(n.frequency))).toEqual([262, 294, 330, 349])
    expect(piano.map((n) => n.time)).toEqual([0, 1, 2, 3])
    expect(all.filter((n) => n.instrument === 'basse').map((n) => n.time)).toEqual([0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5])
    expect(loopSeconds(THEME)).toBe(4)
  })

  it('retarde les contretemps quand le morceau est « swing »', () => {
    const basse = scheduleTheme({ ...THEME, swing: 0.1 }, () => 0).filter((n) => n.instrument === 'basse')
    expect(basse.map((n) => +n.time.toFixed(6))).toEqual([0, 0.6, 1, 1.6, 2, 2.6, 3, 3.6])
  })

  it('applique le gain du morceau et une légère variation d’intensité', () => {
    const [low] = scheduleTheme({ ...THEME, gain: 2 }, () => 0)
    const [high] = scheduleTheme({ ...THEME, gain: 2 }, () => 1)
    expect(low!.velocity).toBeCloseTo(1.8, 9)
    expect(high!.velocity).toBeCloseTo(2, 9)
  })
})

describe('boucle en régime établi', () => {
  it('joue deux tours, puis le début du troisième pour la marge de fin', () => {
    const piano = loopedNotes(scheduleTheme(THEME), 4).filter((n) => n.instrument === 'piano')
    expect(piano.map((n) => n.time)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8])
  })

  it('rend le signal identique de part et d’autre du raccord, même si deux tours diffèrent', () => {
    // Tours de 100 échantillons tous différents (signal jamais périodique), marge 10, fondu 20.
    const signal = Float32Array.from({ length: 210 }, (_, i) => i)
    const out = cutLoop(signal, 100, 10, 20)
    expect(out).toHaveLength(120)
    expect(out[10]).toBe(100)
    // Dernière marge doublée = première : un décalage de l'encodeur reste sans effet.
    expect([...out.slice(100, 120)]).toEqual([...out.slice(0, 20)])
    // Avant le fondu, le signal n'est pas modifié ; le fondu part de lui sans marche.
    expect(out[79]).toBe(169)
    expect(out[80]).toBe(170)
  })
})

describe('fichiers de musique livrés', () => {
  it.each(Object.values(THEMES))('$id : fichier présent et à jour (sinon : npm run render-music)', (theme) => {
    const entry = (manifest as Record<string, { loop: number; hash: string }>)[theme.id]
    expect(MUSIC[theme.id]?.url).toMatch(/\.aac/)
    expect(entry?.loop).toBeCloseTo(loopFrames(theme) / RENDER_RATE, 9)
    expect(entry?.hash).toBe(fingerprint(theme, [instruments, reverb, notes]))
    // La boucle est bien plus longue que la résonance d'une note (environ 6 s).
    expect(entry!.loop).toBeGreaterThan(6 + LOOP_MARGIN)
  })
})