import { playNote } from './instruments'
import { midiToFrequency, parseTrack, themeLength, type NoteEvent } from './notes'
import type { InstrumentId, Theme } from './types'

/** Avance de programmation (s) : les notes sont confiées à l'horloge audio un peu à l'avance. */
const LOOKAHEAD = 0.3
const INTERVAL_MS = 80
const FADE = 1.6

interface PreparedTrack {
  instrument: InstrumentId
  volume: number
  events: NoteEvent[]
  next: number
  loop: number
}

/**
 * Lecture en boucle d'un morceau. L'horloge de l'AudioContext fait foi : la minuterie
 * JavaScript ne sert qu'à programmer les notes des 300 prochaines millisecondes, ce qui
 * garde un tempo stable même si la page est chargée.
 */
export class MusicPlayer {
  readonly theme: Theme
  private readonly ctx: AudioContext
  private readonly gain: GainNode
  private readonly tracks: PreparedTrack[]
  private readonly beat: number
  private readonly loopSeconds: number
  private start = 0
  private timer: number | null = null

  constructor(ctx: AudioContext, destination: AudioNode, theme: Theme) {
    this.ctx = ctx
    this.theme = theme
    this.gain = ctx.createGain()
    this.gain.gain.value = 0.0001
    this.gain.connect(destination)
    this.beat = 60 / theme.bpm
    this.loopSeconds = themeLength(theme) * this.beat
    this.tracks = theme.tracks.map((t) => ({ instrument: t.instrument, volume: t.volume * (theme.gain ?? 1), events: parseTrack(t.notes), next: 0, loop: 0 }))
  }

  play() {
    const now = this.ctx.currentTime
    this.start = now + 0.1
    this.gain.gain.cancelScheduledValues(now)
    this.gain.gain.setValueAtTime(0.0001, now)
    this.gain.gain.exponentialRampToValueAtTime(1, now + FADE)
    this.schedule()
    this.timer = window.setInterval(() => this.schedule(), INTERVAL_MS)
  }

  /** Fondu de sortie puis arrêt complet. */
  stop(fade = FADE) {
    const now = this.ctx.currentTime
    this.gain.gain.cancelScheduledValues(now)
    this.gain.gain.setValueAtTime(Math.max(this.gain.gain.value, 0.0001), now)
    this.gain.gain.exponentialRampToValueAtTime(0.0001, now + fade)
    window.setTimeout(() => {
      if (this.timer !== null) window.clearInterval(this.timer)
      this.timer = null
      this.gain.disconnect()
    }, fade * 1000 + 100)
  }

  /** Moment d'une note, swing compris (croches de contretemps retardées). */
  private when(e: NoteEvent, loop: number) {
    let beats = e.time
    const swing = this.theme.swing ?? 0
    if (swing && Math.abs((beats % 1) - 0.5) < 1e-6) beats += swing
    return this.start + loop * this.loopSeconds + beats * this.beat
  }

  private schedule() {
    const horizon = this.ctx.currentTime + LOOKAHEAD
    const late = this.ctx.currentTime - 0.05
    for (const tr of this.tracks) {
      if (tr.events.length === 0) continue
      for (let guard = 0; guard < 256; guard++) {
        const e = tr.events[tr.next]!
        const t = this.when(e, tr.loop)
        if (t > horizon) break
        if (t >= late && e.midis.length) {
          // Légères variations d'intensité : un jeu moins mécanique.
          const vel = tr.volume * (0.9 + Math.random() * 0.1)
          for (const m of e.midis) playNote(this.ctx, this.gain, tr.instrument, midiToFrequency(m), t, e.duration * this.beat, vel)
        }
        tr.next++
        if (tr.next >= tr.events.length) {
          tr.next = 0
          tr.loop++
        }
      }
    }
  }
}
