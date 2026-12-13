import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { Theme } from './types'

/** Notes jouées pendant un rendu : instrument, fréquence, instant. */
const played: { inst: string; f: number; t: number }[] = []
vi.mock('./instruments', () => ({
  playNote: (_ctx: unknown, _dest: unknown, inst: string, f: number, t: number) => void played.push({ inst, f, t }),
}))

const { audibleLength, CHUNK, chunkCount, chunkNotes, loopSeconds, MusicPlayer, renderSeconds, renderTheme, scheduleTheme } = await import('./music')
type Rendered = ReturnType<typeof renderTheme>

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

describe('partition d’une boucle', () => {
  it('contient toutes les notes, à leur place, pistes synchrones', () => {
    const notes = scheduleTheme(THEME, () => 0.5)
    const piano = notes.filter((n) => n.instrument === 'piano')
    expect(piano.map((n) => Math.round(n.frequency))).toEqual([262, 294, 330, 349])
    expect(piano.map((n) => n.time)).toEqual([0, 1, 2, 3])
    expect(notes.filter((n) => n.instrument === 'basse').map((n) => n.time)).toEqual([0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5])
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

describe('tranches de rendu', () => {
  it('répartit chaque note dans une seule tranche, à l’instant relatif juste', () => {
    // 20 notes, une par seconde, sur une boucle de 20 s : tranches de 8, 8 et 4 s.
    const notes = Array.from({ length: 20 }, (_, i) => ({ instrument: 'piano' as const, frequency: 440, time: i, duration: 1, velocity: 1 }))
    expect(chunkCount(20)).toBe(3)
    const chunks = [0, 1, 2].map((k) => chunkNotes(notes, k, 20))
    expect(chunks.map((c) => c.length)).toEqual([8, 8, 4])
    expect(chunks[1]!.map((n) => n.time)).toEqual([0, 1, 2, 3, 4, 5, 6, 7])
    // Recomposées, les tranches redonnent exactement la partition.
    const back = chunks.flatMap((c, k) => c.map((n) => n.time + k * CHUNK))
    expect(back).toEqual(notes.map((n) => n.time))
  })

  it('garde la tranche entière et sa résonance audible, pas le silence qui suit', () => {
    const d = new Float32Array(100)
    d[70] = 0.01
    d[90] = 1e-6
    expect(audibleLength([d, new Float32Array(100)], 40)).toBe(71)
    expect(audibleLength([new Float32Array(100), new Float32Array(100)], 40)).toBe(40)
  })

  it('rend chaque tranche avec ses notes seulement', async () => {
    const lengths: number[] = []
    class FakeOffline {
      sampleRate: number
      length: number
      destination = {}
      constructor(_ch: number, length: number, rate: number) {
        this.length = length
        this.sampleRate = rate
        lengths.push(length)
      }
      createGain = () => ({ gain: { value: 1 }, connect: (n: unknown) => n })
      createConvolver = () => ({ buffer: null, connect: (n: unknown) => n })
      createBuffer = (ch: number, length: number) => {
        const data = Array.from({ length: ch }, () => new Float32Array(length))
        return { length, getChannelData: (c: number) => data[c]! }
      }
      startRendering = async () => {
        const data = [new Float32Array(this.length), new Float32Array(this.length)]
        return { getChannelData: (c: number) => data[c]! }
      }
    }
    // Quatre mesures : 16 s, deux tranches.
    const r = renderTheme({ ...THEME, bars: 4 }, FakeOffline as unknown as Parameters<typeof renderTheme>[1])
    expect(r.loop).toBe(16)
    const buffers = await Promise.all(r.chunks)
    expect(buffers).toHaveLength(2)
    // Le thème d'essai n'a de notes que dans ses 4 premières secondes : toutes dans la tranche 0.
    expect(played).toHaveLength(12)
    // Tranche silencieuse : on garde sa durée (8 s), sans la résonance inutile.
    expect(buffers.map((b) => b.length)).toEqual([8 * 24000, 8 * 24000])
    // Tranche + réverbération (1,6 s) : aucune note n'y résonne au-delà de 8 s.
    expect(lengths).toEqual([Math.ceil(9.6 * 24000), Math.ceil(9.6 * 24000)])
  })

  it('prolonge le calcul jusqu’à l’extinction d’une longue note posée en fin de tranche', () => {
    const tenue = { instrument: 'cordes' as const, frequency: 220, time: 7.5, duration: 4, velocity: 1 }
    // 7,5 + 4 + 2,5 de résonance + 1,6 de réverbération : la note n'est jamais coupée.
    expect(renderSeconds([tenue], 8)).toBeCloseTo(15.6, 9)
    expect(renderSeconds([], 8)).toBeCloseTo(9.6, 9)
  })
})

/** Contexte audio minimal : horloge et sources dont on note le départ. */
function fakeContext() {
  const param = { value: 0, cancelScheduledValues() {}, setValueAtTime() {}, exponentialRampToValueAtTime() {} }
  const starts: { buffer: unknown; at: number }[] = []
  const ctx = {
    currentTime: 0,
    starts,
    createGain: () => ({ gain: param, connect() {}, disconnect() {} }),
    createBufferSource: () => {
      const s = { buffer: null as unknown, onended: null, connect() {}, stop() {}, start: (at: number) => starts.push({ buffer: s.buffer, at }) }
      return s
    },
  }
  return ctx
}

/** Rendu factice dont on décide quand chaque tranche arrive. */
function controlledRender(loop: number) {
  const n = chunkCount(loop)
  const resolvers: ((b: AudioBuffer) => void)[] = []
  const chunks = Array.from({ length: n }, () => new Promise<AudioBuffer>((r) => resolvers.push(r)))
  const buffers = Array.from({ length: n }, (_, k) => ({ id: k }) as unknown as AudioBuffer)
  const deliver = async (k: number) => {
    resolvers[k]!(buffers[k]!)
    await Promise.resolve()
    await Promise.resolve()
  }
  return { rendered: { loop, chunks } as Rendered, buffers, deliver }
}

describe('lecture des tranches', () => {
  it('enchaîne les tranches bout à bout et reprend au début de la boucle', async () => {
    const ctx = fakeContext()
    const { rendered, buffers, deliver } = controlledRender(20)
    const player = new MusicPlayer(ctx as unknown as AudioContext, {} as AudioNode, THEME, rendered)
    const tick = () => (player as unknown as { schedule(): void }).schedule()
    player.play()
    for (let k = 0; k < 3; k++) await deliver(k)
    for (let t = 0; t <= 45; t += 0.5) {
      ctx.currentTime = t
      tick()
    }
    const order = ctx.starts.map((s) => buffers.indexOf(s.buffer as AudioBuffer))
    expect(order.slice(0, 7)).toEqual([0, 1, 2, 0, 1, 2, 0])
    const at = ctx.starts.map((s) => +(s.at - ctx.starts[0]!.at).toFixed(6))
    // Tranches de 8, 8 et 4 s : la boucle de 20 s revient sans trou ni chevauchement.
    expect(at.slice(0, 7)).toEqual([0, 8, 16, 20, 28, 36, 40])
  })

  it('après une page figée, décale la suite au lieu de jouer en retard ou de sauter une tranche', async () => {
    const ctx = fakeContext()
    const { rendered, buffers, deliver } = controlledRender(24)
    const player = new MusicPlayer(ctx as unknown as AudioContext, {} as AudioNode, THEME, rendered)
    const tick = () => (player as unknown as { schedule(): void }).schedule()
    player.play()
    for (let k = 0; k < 3; k++) await deliver(k)
    // Page figée de 0 à 12 s : la tranche 1 (prévue à 8 s) n'a pas été confiée à temps.
    ctx.currentTime = 12
    tick()
    const order = ctx.starts.map((s) => buffers.indexOf(s.buffer as AudioBuffer))
    expect(order).toEqual([0, 1])
    // Elle part tout de suite (pas dans le passé), et la suivante reste 8 s après elle.
    expect(ctx.starts[1]!.at).toBeGreaterThanOrEqual(12)
    ctx.currentTime = 18
    tick()
    expect(ctx.starts[2]!.at - ctx.starts[1]!.at).toBeCloseTo(8, 9)
  })

  it('attend une tranche pas encore calculée, sans trouer la partition', async () => {
    const ctx = fakeContext()
    const { rendered, buffers, deliver } = controlledRender(24)
    const player = new MusicPlayer(ctx as unknown as AudioContext, {} as AudioNode, THEME, rendered)
    const tick = () => (player as unknown as { schedule(): void }).schedule()
    player.play()
    // Rien n'est prêt : silence, rien n'est programmé.
    tick()
    expect(ctx.starts).toHaveLength(0)
    ctx.currentTime = 1
    await deliver(0)
    expect(ctx.starts.map((s) => s.at)).toEqual([1.05])
    // La tranche 1 arrive en retard (à 10 s au lieu de 9,05 s).
    ctx.currentTime = 10
    tick()
    expect(ctx.starts).toHaveLength(1)
    await deliver(1)
    expect(ctx.starts.map((s) => buffers.indexOf(s.buffer as AudioBuffer))).toEqual([0, 1])
    expect(ctx.starts[1]!.at).toBeGreaterThanOrEqual(10)
  })
})
