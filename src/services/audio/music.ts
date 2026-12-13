import { playNote } from './instruments'
import { midiToFrequency, parseTrack, themeLength } from './notes'
import { impulse, REVERB_SECONDS, REVERB_WET } from './reverb'
import type { InstrumentId, Theme } from './types'

/**
 * Musique de fond, pré-rendue par tranches.
 *
 * Pourquoi : jouer les notes en temps réel crée une dizaine de nœuds audio par note, plus
 * une réverbération par convolution permanente. Mesure faite, un morceau ne se calcule
 * qu'une dizaine de fois plus vite que le temps réel sur ordinateur : en direct, ce graphe
 * occupe une bonne part du fil audio, et sur iPhone (vue 3D en plus) la musique hache.
 *
 * Comment : le morceau est calculé hors temps réel (OfflineAudioContext), avec les mêmes
 * instruments et sa réverbération, par tranches de quelques secondes. Chaque tranche
 * contient les notes qui y commencent, plus leur résonance au-delà. Les tranches sont
 * programmées bout à bout sur l'horloge audio : leurs résonances se superposent comme en
 * lecture continue, y compris au retour au début de la boucle. La lecture commence dès la
 * première tranche ; en temps réel, il ne reste qu'une source audio toutes les 8 s.
 */

const FADE = 1.6
/** Durée (s) d'une tranche de rendu. */
export const CHUNK = 8
/**
 * Résonance maximale (s) d'une note au-delà de sa durée écrite : le plus long relâchement
 * des instruments (cloche, vibraphone : 2,4 s après l'attaque ; enveloppes : 0,5 s après
 * la fin). La réverbération s'y ajoute.
 */
const RING = 2.5
/** Fréquence d'échantillonnage du rendu : suffisante pour ces timbres, et moitié moins de mémoire. */
const RENDER_RATE = 24000
/** En dessous de ce niveau, la fin d'une résonance est du silence : on ne la garde pas. */
const SILENCE = 1e-4
/** Avance (s) avec laquelle les tranches sont confiées à l'horloge audio. */
const AHEAD = 3
const INTERVAL_MS = 500
/** Morceaux rendus gardés en mémoire. */
const CACHE_SIZE = 2

export interface ScheduledNote {
  instrument: InstrumentId
  frequency: number
  /** Début (s) depuis le début de la boucle. */
  time: number
  /** Durée écrite (s). */
  duration: number
  velocity: number
}

/** Durée d'une boucle (s). */
export const loopSeconds = (theme: Theme) => (themeLength(theme) * 60) / theme.bpm

/**
 * Toutes les notes d'une boucle, swing compris (croches de contretemps retardées), avec de
 * légères variations d'intensité pour un jeu moins mécanique.
 */
export function scheduleTheme(theme: Theme, random: () => number = Math.random): ScheduledNote[] {
  const beat = 60 / theme.bpm
  const swing = theme.swing ?? 0
  const notes: ScheduledNote[] = []
  for (const track of theme.tracks) {
    const volume = track.volume * (theme.gain ?? 1)
    for (const e of parseTrack(track.notes)) {
      let beats = e.time
      if (swing && Math.abs((beats % 1) - 0.5) < 1e-6) beats += swing
      for (const m of e.midis)
        notes.push({
          instrument: track.instrument,
          frequency: midiToFrequency(m),
          time: beats * beat,
          duration: e.duration * beat,
          velocity: volume * (0.9 + random() * 0.1),
        })
    }
  }
  return notes
}

/** Nombre de tranches d'une boucle. */
export const chunkCount = (loop: number) => Math.max(1, Math.ceil(loop / CHUNK - 1e-9))

/** Notes qui commencent dans la tranche `k`, avec leur instant relatif au début de la tranche. */
export function chunkNotes(notes: readonly ScheduledNote[], k: number, loop: number): ScheduledNote[] {
  const from = k * CHUNK
  const to = Math.min(from + CHUNK, loop)
  return notes.filter((n) => n.time >= from && n.time < to).map((n) => ({ ...n, time: n.time - from }))
}

/** Durée (s) à calculer pour une tranche : jusqu'à l'extinction de sa note la plus longue, réverbération comprise. */
export function renderSeconds(notes: readonly ScheduledNote[], span: number): number {
  const end = notes.reduce((max, n) => Math.max(max, n.time + n.duration + RING), span)
  return end + REVERB_SECONDS
}

/** Nombre d'échantillons à garder : au moins la tranche, plus sa résonance audible. */
export function audibleLength(channels: readonly Float32Array[], minFrames: number): number {
  let last = minFrames - 1
  for (const d of channels)
    for (let i = d.length - 1; i > last; i--)
      if (Math.abs(d[i]!) > SILENCE) {
        last = i
        break
      }
  return last + 1
}

type OfflineCtor = new (channels: number, length: number, sampleRate: number) => OfflineAudioContext
const OfflineCtor: OfflineCtor | undefined =
  typeof window === 'undefined' ? undefined : (window.OfflineAudioContext ?? (window as unknown as { webkitOfflineAudioContext?: OfflineCtor }).webkitOfflineAudioContext)

/** Un morceau en cours de rendu : ses tranches arrivent l'une après l'autre. */
export interface RenderedTheme {
  loop: number
  chunks: Promise<AudioBuffer>[]
}

/**
 * Lance le rendu d'un morceau, tranche par tranche, dans l'ordre (la première tranche
 * d'abord, pour démarrer vite). La réverbération utilise la même réponse pour toutes.
 */
export function renderTheme(theme: Theme, Ctor: OfflineCtor | undefined = OfflineCtor): RenderedTheme {
  const loop = loopSeconds(theme)
  const notes = scheduleTheme(theme)
  let ir: AudioBuffer | null = null
  const renderChunk = async (k: number) => {
    if (!Ctor) throw new Error('Rendu audio hors ligne indisponible')
    const span = Math.min(CHUNK, loop - k * CHUNK)
    const own = chunkNotes(notes, k, loop)
    const ctx = new Ctor(2, Math.ceil(renderSeconds(own, span) * RENDER_RATE), RENDER_RATE)
    const bus = ctx.createGain()
    bus.connect(ctx.destination)
    const reverb = ctx.createConvolver()
    ir ??= impulse(ctx, REVERB_SECONDS)
    reverb.buffer = ir
    const wet = ctx.createGain()
    wet.gain.value = REVERB_WET
    bus.connect(reverb).connect(wet).connect(ctx.destination)
    for (const n of own) playNote(ctx, bus, n.instrument, n.frequency, n.time, n.duration, n.velocity)
    const rendered = await ctx.startRendering()
    const channels = [rendered.getChannelData(0), rendered.getChannelData(1)]
    const length = audibleLength(channels, Math.round(span * RENDER_RATE))
    const out = ctx.createBuffer(2, length, RENDER_RATE)
    channels.forEach((d, ch) => out.getChannelData(ch).set(d.subarray(0, length)))
    return out
  }
  const chunks: Promise<AudioBuffer>[] = []
  let previous: Promise<unknown> = Promise.resolve()
  for (let k = 0; k < chunkCount(loop); k++) {
    const current = previous.then(() => renderChunk(k))
    current.catch(() => undefined)
    chunks.push(current)
    previous = current.catch(() => undefined)
  }
  return { loop, chunks }
}

const cache = new Map<string, RenderedTheme>()

/** Rendu d'un morceau, calculé une seule fois tant qu'il reste en cache. */
function renderedTheme(theme: Theme): RenderedTheme {
  const rendered = cache.get(theme.id) ?? renderTheme(theme)
  // Le plus récemment utilisé passe en fin de liste.
  cache.delete(theme.id)
  cache.set(theme.id, rendered)
  while (cache.size > CACHE_SIZE) cache.delete(cache.keys().next().value!)
  return rendered
}

/** Lecture en boucle d'un morceau pré-rendu, avec fondus d'entrée et de sortie. */
export class MusicPlayer {
  readonly theme: Theme
  private readonly ctx: AudioContext
  private readonly gain: GainNode
  private readonly rendered: RenderedTheme
  private readonly ready: (AudioBuffer | undefined)[] = []
  private readonly sources = new Set<AudioBufferSourceNode>()
  /** Instant (horloge audio) du début du premier tour ; null tant que rien n'a commencé. */
  private origin: number | null = null
  private next = 0
  private timer: number | null = null
  private stopped = false

  constructor(ctx: AudioContext, destination: AudioNode, theme: Theme, rendered: RenderedTheme = renderedTheme(theme)) {
    this.ctx = ctx
    this.theme = theme
    this.rendered = rendered
    this.gain = ctx.createGain()
    this.gain.gain.value = 0.0001
    this.gain.connect(destination)
  }

  play() {
    this.rendered.chunks.forEach((p, k) =>
      p.then(
        (buffer) => {
          this.ready[k] = buffer
          this.schedule()
        },
        () => undefined,
      ),
    )
    this.timer = window.setInterval(() => this.schedule(), INTERVAL_MS)
  }

  /** Fondu de sortie puis arrêt complet. */
  stop(fade = FADE) {
    this.stopped = true
    if (this.timer !== null) window.clearInterval(this.timer)
    this.timer = null
    const now = this.ctx.currentTime
    this.gain.gain.cancelScheduledValues(now)
    this.gain.gain.setValueAtTime(Math.max(this.gain.gain.value, 0.0001), now)
    this.gain.gain.exponentialRampToValueAtTime(0.0001, now + fade)
    for (const s of this.sources) s.stop(now + fade + 0.05)
    window.setTimeout(() => this.gain.disconnect(), fade * 1000 + 150)
  }

  /** Confie à l'horloge audio les tranches des prochaines secondes. */
  private schedule() {
    if (this.stopped) return
    const now = this.ctx.currentTime
    const n = this.rendered.chunks.length
    for (let guard = 0; guard < 64; guard++) {
      const k = this.next % n
      const buffer = this.ready[k]
      if (this.origin === null) {
        if (!buffer) return
        // Première tranche prête : la musique commence, en fondu.
        this.origin = now + 0.05
        this.gain.gain.cancelScheduledValues(now)
        this.gain.gain.setValueAtTime(0.0001, now)
        this.gain.gain.exponentialRampToValueAtTime(1, now + FADE)
      }
      const at = this.origin + Math.floor(this.next / n) * this.rendered.loop + k * CHUNK
      if (at > now + AHEAD) return
      if (!buffer) {
        // Tranche pas encore calculée et déjà attendue : on décale la suite plutôt que
        // de jouer une partition trouée.
        if (at < now + 0.1) this.origin += now + 0.1 - at
        return
      }
      // Page restée figée au-delà de l'avance : même principe, la suite est décalée.
      const start = at < now ? now + 0.02 : at
      if (at < now) this.origin += start - at
      const source = this.ctx.createBufferSource()
      source.buffer = buffer
      source.connect(this.gain)
      source.onended = () => this.sources.delete(source)
      source.start(start)
      this.sources.add(source)
      this.next++
    }
  }
}
