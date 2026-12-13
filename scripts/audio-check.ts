/**
 * Vérification du son, réservée au développement (ouverte par scripts/audio-check.mjs).
 * Chaque musique, bruitage et voix est rendu hors ligne (OfflineAudioContext), sans haut-parleur :
 * on mesure le niveau crête et le niveau moyen pour détecter un silence, une saturation ou un NaN.
 */
import { playNote } from '../src/services/audio/instruments'
import { CHUNK, renderTheme } from '../src/services/audio/music'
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
  return { id, peak: Math.round(peak * 1e5) / 1e5, rms: Math.round(Math.sqrt(sum / (buffer.length * buffer.numberOfChannels)) * 1e5) / 1e5, nan }
}

async function render(seconds: number, draw: (ctx: OfflineAudioContext, out: AudioNode) => void) {
  const ctx = new OfflineAudioContext(1, Math.ceil(seconds * RATE), RATE)
  draw(ctx, ctx.destination)
  return ctx.startRendering()
}

/**
 * Clics : une coupure brutale (oscillateur arrêté alors qu'il sonne encore) crée une
 * discontinuité. On compare chaque pic de la dérivée seconde au niveau de son voisinage
 * (± 5 ms) : un son continu reste vers 1 à 3, un clic dépasse nettement.
 */
function clickiness(buffer: AudioBuffer) {
  const d = buffer.getChannelData(0)
  const n = d.length
  const d2 = new Float64Array(n)
  for (let i = 2; i < n; i++) d2[i] = d[i]! - 2 * d[i - 1]! + d[i - 2]!
  const sq = new Float64Array(n + 1)
  for (let i = 0; i < n; i++) sq[i + 1] = sq[i]! + d2[i]! * d2[i]!
  let peak = 0
  for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(d2[i]!))
  const W = Math.round(buffer.sampleRate * 0.005)
  let worst = 0
  let at = 0
  let size = 0
  for (let i = W + 3; i < n - W - 3; i++) {
    const a = Math.abs(d2[i]!)
    if (a < peak * 0.02) continue
    const local = sq[i - 2]! - sq[i - W]! + (sq[i + W]! - sq[i + 3]!)
    const rms = Math.sqrt(local / (2 * W - 5))
    const ratio = a / Math.max(rms, peak * 1e-3)
    if (ratio > worst) {
      worst = ratio
      at = i / buffer.sampleRate
      size = a
    }
  }
  return { ratio: Math.round(worst * 10) / 10, at: Math.round(at * 1000) / 1000, size: Number(size.toPrecision(2)) }
}

const INSTRUMENTS = ['accordeon', 'pizz', 'clavecin', 'boite', 'piano', 'vibra', 'basse', 'cordes', 'flute', 'orgue', 'cloche', 'tic', 'toc', 'balais', 'timbale'] as const

async function run() {
  const clicks: { id: string; ratio: number; at: number; size: number }[] = []
  for (const inst of INSTRUMENTS) {
    const ctx = new OfflineAudioContext(1, 44100 * 4, 44100)
    playNote(ctx, ctx.destination, inst, 220, 0.05, 0.25, 1)
    playNote(ctx, ctx.destination, inst, 440, 1.3, 0.5, 1)
    playNote(ctx, ctx.destination, inst, 880, 2.6, 0.12, 1)
    clicks.push({ id: inst, ...clickiness(await ctx.startRendering()) })
  }

  // Musique : rendu exactement comme dans l'application (renderTheme), puis contrôle du
  // raccord de la boucle (fin → début) et du temps de calcul.
  type Click = ReturnType<typeof clickiness>
  const music: (Measure & { firstMs: number; totalMs: number; seconds: number; seams: Click[]; inside: Click })[] = []
  for (const theme of Object.values(THEMES)) {
    const t0 = performance.now()
    const { loop, chunks } = renderTheme(theme)
    const first = await chunks[0]!
    const firstMs = Math.round(performance.now() - t0)
    const parts = await Promise.all(chunks)
    const totalMs = Math.round(performance.now() - t0)
    // Régime établi de la lecture : chaque tranche posée à son instant, résonance repliée
    // sur le tour suivant (exactement ce qu'entend l'auditeur en boucle).
    const rate = first.sampleRate
    const frames = Math.round(loop * rate)
    const full = new AudioBuffer({ length: frames, sampleRate: rate, numberOfChannels: 1 })
    const mix = full.getChannelData(0)
    parts.forEach((b, k) => {
      const d = b.getChannelData(0)
      const offset = Math.round(k * CHUNK * rate)
      for (let i = 0; i < d.length; i++) mix[(offset + i) % frames]! += d[i]!
    })
    const half = Math.round(rate * 0.5)
    const excerpt = (centre: number) => {
      const b = new AudioBuffer({ length: 2 * half, sampleRate: rate, numberOfChannels: 1 })
      const dst = b.getChannelData(0)
      for (let i = 0; i < 2 * half; i++) dst[i] = mix[(centre - half + i + frames) % frames]!
      return b
    }
    // Jonctions entre tranches, et retour au début de la boucle (instant 0).
    const seams = parts.map((_, k) => clickiness(excerpt(Math.round(k * CHUNK * rate))))
    // Gain du bus musique par défaut (0,5 × 0,7), comme dans le moteur.
    const m = analyse(theme.id, full)
    music.push({
      ...m,
      peak: Math.round(m.peak * 0.35 * 1e4) / 1e4,
      rms: Math.round(m.rms * 0.35 * 1e4) / 1e4,
      firstMs,
      totalMs,
      seconds: Math.round(loop * 10) / 10,
      seams,
      inside: clickiness(excerpt(Math.round(frames / 2 + rate))),
    })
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
  return { clicks, music, sfx, voices }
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
