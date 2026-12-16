import { beforeEach, describe, expect, it, vi } from 'vitest'
import { loadTrack, LOOP_MARGIN, MusicPlayer, type MusicTrack } from './music'

let seq = 0
/** Morceau au nom unique : le cache est commun à tous les tests. */
const track = (): MusicTrack => ({ id: `essai-${++seq}`, url: `essai-${seq}.aac`, loop: 20 })

const fetchMock = vi.fn()

function fakeContext() {
  const sources: { loop: boolean; loopStart: number; loopEnd: number; started: number[] | null; stopped: number | null }[] = []
  const param = { value: 0, cancelScheduledValues() {}, setValueAtTime() {}, exponentialRampToValueAtTime() {} }
  const ctx = {
    currentTime: 3,
    sources,
    createGain: () => ({ gain: param, connect() {}, disconnect() {} }),
    decodeAudioData: async (data: ArrayBuffer) => ({ data }),
    createBufferSource: () => {
      const s = {
        buffer: null,
        loop: false,
        loopStart: 0,
        loopEnd: 0,
        started: null as number[] | null,
        stopped: null as number | null,
        connect() {},
        start: (...a: number[]) => void (s.started = a),
        stop: (t: number) => void (s.stopped = t),
      }
      sources.push(s)
      return s
    },
  }
  return ctx
}

const player = (ctx: ReturnType<typeof fakeContext>, t: MusicTrack) => new MusicPlayer(ctx as unknown as AudioContext, {} as AudioNode, t)

beforeEach(() => {
  fetchMock.mockReset()
  fetchMock.mockImplementation(async () => ({ ok: true, arrayBuffer: async () => new ArrayBuffer(8) }))
  vi.stubGlobal('fetch', fetchMock)
  vi.stubGlobal('window', { setTimeout: () => 1 })
})

describe('lecture d’un morceau', () => {
  it('confie la boucle au moteur audio : une seule source, entre les deux marges', async () => {
    const ctx = fakeContext()
    expect(await player(ctx, track()).play()).toBe(true)
    expect(ctx.sources).toHaveLength(1)
    expect(ctx.sources[0]).toMatchObject({ loop: true, loopStart: LOOP_MARGIN, loopEnd: LOOP_MARGIN + 20, started: [3, LOOP_MARGIN] })
  })

  it('ne joue rien si la page a changé pendant le chargement', async () => {
    const ctx = fakeContext()
    const p = player(ctx, track())
    const playing = p.play()
    p.stop()
    await playing
    expect(ctx.sources).toHaveLength(0)
  })

  it('s’arrête après son fondu de sortie', async () => {
    const ctx = fakeContext()
    const p = player(ctx, track())
    await p.play()
    p.stop(1)
    expect(ctx.sources[0]!.stopped).toBeCloseTo(4.05, 9)
  })
})

describe('chargement', () => {
  it('ne télécharge qu’une fois un morceau déjà en mémoire', async () => {
    const ctx = fakeContext() as unknown as AudioContext
    const t = track()
    await loadTrack(ctx, t)
    await loadTrack(ctx, t)
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('signale un échec sans erreur, et réessaie à la demande suivante', async () => {
    fetchMock.mockImplementationOnce(async () => {
      throw new TypeError('hors connexion')
    })
    const ctx = fakeContext()
    const t = track()
    expect(await player(ctx, t).play()).toBe(false)
    expect(await player(ctx, t).play()).toBe(true)
    expect(ctx.sources).toHaveLength(1)
  })
})