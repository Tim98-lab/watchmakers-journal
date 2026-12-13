/**
 * Vérification du son, réservée au développement (ouverte par scripts/audio-check.mjs).
 * Chaque musique, bruitage et voix est rendu hors ligne (OfflineAudioContext), sans haut-parleur :
 * on mesure le niveau crête et le niveau moyen pour détecter un silence, une saturation ou un NaN.
 */
import { playNote } from '../src/services/audio/instruments'
import { midiToFrequency, parseTrack, themeLength } from '../src/services/audio/notes'
import { playSfx, type SfxId } from '../src/services/audio/sfx'
import { THEMES } from '../src/services/audio/themes'
import { playSyllable } from '../src/services/audio/voice'

const RATE = 22050

interface Measure {
  id: string
  peak: number
  rms: number
  nan: boolean
}

function analyse(id: string, buffer: AudioBuffer): Measure {
  let peak = 0
  let sum = 0
  let nan = false
  for (let ch = 0; ch < buffer.numberOfChannels; ch++) {
    const d = buffer.getChannelData(ch)
    for (let i = 0; i < d.length; i++) {
      const v = d[i]!
      if (Number.isNaN(v)) nan = true
      const a = Math.abs(v)
      if (a > peak) peak = a
      sum += v * v
    }
  }
  return { id, peak: Math.round(peak * 1000) / 1000, rms: Math.round(Math.sqrt(sum / (buffer.length * buffer.numberOfChannels)) * 1000) / 1000, nan }
}

async function render(seconds: number, draw: (ctx: OfflineAudioContext, out: AudioNode) => void) {
  const ctx = new OfflineAudioContext(1, Math.ceil(seconds * RATE), RATE)
  draw(ctx, ctx.destination)
  return ctx.startRendering()
}

async function run() {
  const music: Measure[] = []
  for (const theme of Object.values(THEMES)) {
    const beat = 60 / theme.bpm
    const seconds = themeLength(theme) * beat
    // Gain du bus musique par défaut (0,5 × 0,7), comme dans le moteur.
    const buffer = await render(seconds + 2, (ctx, out) => {
      const bus = ctx.createGain()
      bus.gain.value = 0.35
      bus.connect(out)
      for (const tr of theme.tracks)
        for (const e of parseTrack(tr.notes))
          for (const m of e.midis) playNote(ctx, bus, tr.instrument, midiToFrequency(m), 0.05 + e.time * beat, e.duration * beat, tr.volume * (theme.gain ?? 1))
    })
    music.push(analyse(theme.id, buffer))
  }

  const ids: SfxId[] = ['tap', 'examine', 'clue', 'location', 'chapter', 'solved', 'wrong', 'hint', 'page', 'travel', 'finished', 'screw', 'remove', 'place', 'wind', 'release', 'oil', 'wash', 'inspect', 'error', 'damage', 'objective', 'streak', 'tic', 'tac']
  const sfx: Measure[] = []
  for (const id of ids) {
    const buffer = await render(3, (ctx, out) => {
      const bus = ctx.createGain()
      bus.gain.value = 0.8
      bus.connect(out)
      playSfx(ctx, bus, id, 0.05)
    })
    sfx.push(analyse(id, buffer))
  }

  const voices: Measure[] = []
  const sentence = 'Je l’ai remontée comme papa, jusqu’à ce que ça bloque ?'
  for (const [id, profile] of [
    ['grave', { pitch: 100, wave: 'sawtooth' as OscillatorType, color: 0.85 }],
    ['medium', { pitch: 150, wave: 'triangle' as OscillatorType }],
    ['aigue', { pitch: 230, wave: 'square' as OscillatorType, color: 1.05 }],
  ] as const) {
    for (const mood of ['neutre', 'surpris', 'contrarie', 'pensif'] as const) {
      const buffer = await render(5, (ctx, out) => {
        const bus = ctx.createGain()
        bus.gain.value = 0.42
        bus.connect(out)
        let t = 0.05
        for (const ch of sentence) {
          if (/\p{L}/u.test(ch)) playSyllable(ctx, bus, profile, ch, mood, 0, t)
          t += 0.07
        }
      })
      voices.push(analyse(`${id}-${mood}`, buffer))
    }
  }
  return { music, sfx, voices }
}

const w = window as unknown as { __audioReport?: unknown }
run().then(
  (r) => {
    w.__audioReport = r
    console.log(JSON.stringify(r))
  },
  (e: unknown) => {
    w.__audioReport = { error: String(e) }
  },
)
