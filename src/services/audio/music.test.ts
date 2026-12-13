import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { Theme } from './types'

/** Notes jouées : instrument et instant programmé. */
const played: { inst: string; f: number; t: number }[] = []
vi.mock('./instruments', () => ({
  playNote: (_ctx: unknown, _dest: unknown, inst: string, f: number, t: number) => void played.push({ inst, f, t }),
}))

const { MusicPlayer } = await import('./music')

/** Contexte audio minimal : seule l'horloge compte pour le séquenceur. */
function fakeContext() {
  const param = { value: 0, cancelScheduledValues() {}, setValueAtTime() {}, exponentialRampToValueAtTime() {} }
  return {
    currentTime: 0,
    createGain: () => ({ gain: param, connect() {}, disconnect() {} }),
  }
}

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

beforeEach(() => {
  played.length = 0
  vi.stubGlobal('window', { setInterval: () => 1, clearInterval() {}, setTimeout: () => 1 })
})

describe('séquenceur', () => {
  it('ne perd aucune note quand la page reste bloquée, et garde les pistes synchrones', () => {
    const ctx = fakeContext()
    const player = new MusicPlayer(ctx as unknown as AudioContext, {} as AudioNode, THEME)
    const tick = () => (player as unknown as { schedule(): void }).schedule()
    player.play()
    // Lecture régulière pendant 2 s, puis la page se fige 3 s, puis reprend.
    for (let t = 0.2; t <= 2; t += 0.2) {
      ctx.currentTime = t
      tick()
    }
    ctx.currentTime = 5
    tick()
    for (let t = 5.2; t <= 12; t += 0.2) {
      ctx.currentTime = t
      tick()
    }
    // La mélodie s'enchaîne sans note manquante : do, ré, mi, fa, do, ré…
    const melody = played.filter((p) => p.inst === 'piano').map((p) => Math.round(p.f))
    melody.forEach((f, i) => expect(f).toBe([262, 294, 330, 349][i % 4]))
    expect(melody.length).toBeGreaterThanOrEqual(11)
    const piano = played.filter((p) => p.inst === 'piano').map((p) => p.t)
    const basse = played.filter((p) => p.inst === 'basse').map((p) => p.t)
    // Intervalles : un seul « trou » (le blocage), toutes les autres notes à 1 s d'écart.
    const gaps = piano.slice(1).map((t, i) => +(t - piano[i]!).toFixed(3))
    expect(gaps.filter((g) => g !== 1)).toHaveLength(1)
    // La basse tombe toujours exactement sur les temps du piano (synchronisme).
    for (const t of piano) expect(basse.some((b) => Math.abs(b - t) < 1e-9)).toBe(true)
    // Après la reprise, la première note est programmée dans le futur, pas dans le passé.
    const resumed = piano.find((t) => t > 3.5)!
    expect(resumed).toBeGreaterThanOrEqual(5)
  })
})
