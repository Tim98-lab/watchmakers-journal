import { describe, expect, it } from 'vitest'
import { playNote } from './instruments'
import type { InstrumentId } from './types'

/** Contexte factice : on note l'instant d'arrêt de chaque source. */
function fakeContext() {
  const stops: number[] = []
  const param = () => ({
    value: 0,
    setValueAtTime() {},
    linearRampToValueAtTime() {},
    exponentialRampToValueAtTime() {},
  })
  const node = () => ({ gain: param(), frequency: param(), detune: param(), Q: param(), connect: (n: unknown) => n })
  const source = () => ({ ...node(), type: '', buffer: null, start() {}, stop: (t: number) => stops.push(t) })
  const ctx = {
    sampleRate: 8000,
    stops,
    createGain: node,
    createBiquadFilter: node,
    createOscillator: source,
    createBufferSource: source,
    createBuffer: (_c: number, length: number) => ({ getChannelData: () => new Float32Array(length) }),
  }
  return ctx
}

const ALL: InstrumentId[] = ['accordeon', 'pizz', 'clavecin', 'boite', 'piano', 'vibra', 'basse', 'cordes', 'flute', 'orgue', 'cloche', 'tic', 'toc', 'balais', 'timbale']

describe('instruments', () => {
  it.each(ALL)('%s : la note s’éteint peu après sa durée, quel que soit l’instant de départ', (inst) => {
    for (const t of [0.05, 100, 3600]) {
      const ctx = fakeContext()
      playNote(ctx as unknown as BaseAudioContext, {} as AudioNode, inst, 440, t, 1, 1)
      const last = Math.max(...ctx.stops)
      // Résonance la plus longue : 2,4 s après l'attaque (cloche, vibraphone).
      expect(last, `${inst} à ${t} s`).toBeGreaterThan(t)
      expect(last - t, `${inst} à ${t} s`).toBeLessThanOrEqual(2.5)
    }
  })
})
