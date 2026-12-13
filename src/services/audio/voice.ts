import { noiseBuffer } from './instruments'
import type { VoiceProfile } from './types'

/**
 * Voix « babillées » : chaque syllabe est une note brève, filtrée par deux formants qui
 * évoquent la voyelle de la lettre écrite. On n'entend aucun mot, seulement une intonation
 * propre au personnage (hauteur, timbre, débit) et à son humeur.
 */

export type VoiceMood = 'neutre' | 'sourire' | 'surpris' | 'contrarie' | 'pensif'

/** Formants approximatifs (Hz) des voyelles. */
const VOWELS: Record<string, readonly [number, number]> = {
  a: [800, 1250],
  e: [480, 1750],
  i: [300, 2250],
  o: [520, 900],
  u: [330, 1900],
}

const FOLD: Record<string, string> = {
  à: 'a', â: 'a', ä: 'a', é: 'e', è: 'e', ê: 'e', ë: 'e', î: 'i', ï: 'i', y: 'i', ô: 'o', ö: 'o', ù: 'u', û: 'u', ü: 'u', œ: 'e', æ: 'a',
}

const FRICATIVES = new Set(['s', 'z', 'f', 'v', 'x', 'j', 'c', 'h', 'ç'])
/** Gamme pentatonique : des syllabes qui « chantent » sans dissonance. */
const SCALE = [0, 2, 4, 7, 9, 12]

const MOOD: Record<VoiceMood, { shift: number; spread: number; rate: number; edge: number }> = {
  neutre: { shift: 0, spread: 1, rate: 1, edge: 0 },
  sourire: { shift: 2, spread: 1.1, rate: 1.05, edge: 0 },
  surpris: { shift: 5, spread: 1.4, rate: 1.15, edge: 0 },
  contrarie: { shift: -2, spread: 0.8, rate: 1.1, edge: 1 },
  pensif: { shift: -1, spread: 0.6, rate: 0.8, edge: 0 },
}

export const isSpoken = (ch: string) => /\p{L}/u.test(ch)

/** Intervalle minimal entre deux syllabes (s), selon le débit. */
export const syllableGap = (profile: VoiceProfile, mood: VoiceMood) => 0.068 / ((profile.rate ?? 1) * MOOD[mood].rate)

/**
 * Prononce une syllabe pour la lettre `ch`.
 * @param rise montée finale (0 à 1) : les questions finissent plus haut.
 */
export function playSyllable(ctx: BaseAudioContext, dest: AudioNode, profile: VoiceProfile, ch: string, mood: VoiceMood, rise: number, t: number) {
  const lower = ch.toLowerCase()
  const letter = FOLD[lower] ?? lower
  const m = MOOD[mood]
  const color = profile.color ?? 1
  const [f1, f2] = VOWELS[letter] ?? VOWELS.e!
  const code = letter.codePointAt(0) ?? 97
  const step = SCALE[code % SCALE.length]! * m.spread - 4
  const semis = step + m.shift + rise * 5
  const freq = profile.pitch * 2 ** (semis / 12)
  const length = 0.075 / ((profile.rate ?? 1) * m.rate)

  const out = ctx.createGain()
  out.gain.setValueAtTime(0.0001, t)
  out.gain.exponentialRampToValueAtTime(0.5, t + 0.008)
  out.gain.exponentialRampToValueAtTime(0.0001, t + length)
  out.connect(dest)

  const o = ctx.createOscillator()
  o.type = m.edge ? 'sawtooth' : profile.wave
  o.frequency.setValueAtTime(freq * 1.04, t)
  o.frequency.exponentialRampToValueAtTime(freq * 0.97, t + length)

  for (const [fq, gain] of [
    [f1 * color, 0.9],
    [f2 * color, 0.45],
  ] as const) {
    const bp = ctx.createBiquadFilter()
    bp.type = 'bandpass'
    bp.frequency.value = fq
    bp.Q.value = 4
    const g = ctx.createGain()
    g.gain.value = gain
    o.connect(bp).connect(g).connect(out)
  }
  const body = ctx.createBiquadFilter()
  body.type = 'lowpass'
  body.frequency.value = 900
  const bg = ctx.createGain()
  bg.gain.value = 0.25
  o.connect(body).connect(bg).connect(out)
  o.start(t)
  o.stop(t + length + 0.05)

  // Souffle des consonnes sifflantes.
  if (FRICATIVES.has(letter)) {
    const src = ctx.createBufferSource()
    src.buffer = noiseBuffer(ctx)
    const hp = ctx.createBiquadFilter()
    hp.type = 'highpass'
    hp.frequency.value = 4500
    const ng = ctx.createGain()
    ng.gain.setValueAtTime(0.06, t)
    ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.04)
    src.connect(hp).connect(ng).connect(out)
    src.start(t, Math.random() * 0.5)
    src.stop(t + 0.06)
  }
}

/** Voix de l'enquêteur et voix par défaut d'un personnage sans profil. */
export const PLAYER_VOICE: VoiceProfile = { pitch: 175, wave: 'triangle', color: 1 }

/** Profil déduit de l'identifiant, à défaut d'un profil écrit. */
export function fallbackVoice(id: string): VoiceProfile {
  let h = 0
  for (const c of id) h = (h * 31 + (c.codePointAt(0) ?? 0)) >>> 0
  return { pitch: 130 + (h % 90), wave: 'triangle', color: 0.9 + ((h >> 8) % 20) / 100 }
}
