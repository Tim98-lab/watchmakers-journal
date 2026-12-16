import { playNote } from './instruments'
import { midiToFrequency, parseTrack, themeLength } from './notes'
import { impulse, REVERB_SECONDS, REVERB_WET } from './reverb'
import { LOOP_MARGIN } from './music'
import type { InstrumentId, Theme } from './types'

/**
 * Fabrication des fichiers de musique (outil de développement : `npm run render-music`).
 * Ce module n'est pas importé par l'application : sur l'appareil, rien n'est synthétisé
 * pour la musique (voir music.ts pour la raison).
 */

/** Fréquence d'échantillonnage du rendu : celle de la plupart des appareils, dont l'iPhone. */
export const RENDER_RATE = 48000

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

/** Générateur pseudo-aléatoire : deux rendus d'un même morceau ont les mêmes nuances. */
export function seededRandom(seed = 1): () => number {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Toutes les notes d'une boucle, swing compris (croches de contretemps retardées), avec de
 * légères variations d'intensité pour un jeu moins mécanique.
 */
export function scheduleTheme(theme: Theme, random: () => number = seededRandom()): ScheduledNote[] {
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

/** Durée (s) du fondu enchaîné qui rend la boucle strictement périodique. */
const BLEND = 0.3

/** Durée de boucle arrondie à un nombre entier d'échantillons : le raccord tombe juste. */
export const loopFrames = (theme: Theme) => Math.round(loopSeconds(theme) * RENDER_RATE)

/**
 * Notes à jouer pour obtenir une boucle « en régime établi » : le morceau est joué deux fois,
 * plus le début d'une troisième. Le fichier est découpé autour du deuxième tour, dont le
 * début contient déjà la résonance de la fin du tour précédent.
 */
export function loopedNotes(notes: readonly ScheduledNote[], loop: number): ScheduledNote[] {
  const end = 2 * loop + LOOP_MARGIN
  return [0, 1, 2].flatMap((n) => notes.map((x) => ({ ...x, time: x.time + n * loop }))).filter((x) => x.time < end)
}

/**
 * Découpe [marge | boucle | marge] dans un rendu de plusieurs tours, et rend le signal
 * strictement périodique autour du raccord. Deux tours ne sont jamais identiques (le souffle
 * des instruments est aléatoire) : juste avant la dernière marge, on passe en fondu enchaîné
 * de la fin de ce tour à la fin du tour précédent, celle que suit le début de la boucle.
 */
export function cutLoop(signal: Float32Array, loop: number, margin: number, blend: number): Float32Array {
  const from = loop - margin
  const out = signal.slice(from, from + loop + 2 * margin)
  for (let i = loop - blend; i < out.length; i++) {
    const w = Math.min(1, (i - (loop - blend)) / blend)
    out[i] = (1 - w) * out[i]! + w * signal[from + i - loop]!
  }
  return out
}

/**
 * Calcule un morceau : [marge | boucle | marge]. Les deux marges prolongent la boucle de part
 * et d'autre ; le signal y est périodique, si bien que le petit décalage ajouté par tout
 * encodeur ne s'entend pas au raccord.
 */
export async function renderLoop(theme: Theme): Promise<{ loop: number; channels: [Float32Array, Float32Array] }> {
  const frames = loopFrames(theme)
  const loop = frames / RENDER_RATE
  const margin = LOOP_MARGIN * RENDER_RATE
  const ctx = new OfflineAudioContext(2, 2 * frames + margin, RENDER_RATE)
  const bus = ctx.createGain()
  bus.connect(ctx.destination)
  const reverb = ctx.createConvolver()
  reverb.buffer = impulse(ctx, REVERB_SECONDS)
  const wet = ctx.createGain()
  wet.gain.value = REVERB_WET
  bus.connect(reverb).connect(wet).connect(ctx.destination)
  for (const n of loopedNotes(scheduleTheme(theme), loop)) playNote(ctx, bus, n.instrument, n.frequency, n.time, n.duration, n.velocity)
  const rendered = await ctx.startRendering()
  const cut = (ch: number) => cutLoop(rendered.getChannelData(ch), frames, margin, BLEND * RENDER_RATE)
  return { loop, channels: [cut(0), cut(1)] }
}
/**
 * Empreinte d'un morceau et des sources qui le synthétisent (FNV-1a, 32 bits). Un test la
 * compare à celle du fichier livré : une partition modifiée sans nouveau rendu est signalée.
 */
export function fingerprint(theme: Theme, sources: readonly string[]): string {
  const text = [JSON.stringify(theme), ...sources].join('\n').replace(/\r\n/g, '\n')
  let h = 0x811c9dc5
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193)
  return (h >>> 0).toString(16).padStart(8, '0')
}
