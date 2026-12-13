import { noiseBuffer, playNote } from './instruments'
import { midiToFrequency, noteToMidi } from './notes'

/**
 * Bruitages synthétisés. Ce sont des évocations (le grincement d'une vis, le claquement d'un
 * cliquet), pas des enregistrements : on ne prétend pas restituer le son réel d'un mouvement.
 */
export type SfxId =
  // Interface et enquête
  | 'tap'
  | 'examine'
  | 'clue'
  | 'location'
  | 'chapter'
  | 'solved'
  | 'wrong'
  | 'hint'
  | 'page'
  | 'travel'
  | 'finished'
  // Établi
  | 'screw'
  | 'remove'
  | 'place'
  | 'wind'
  | 'release'
  | 'oil'
  | 'wash'
  | 'inspect'
  | 'error'
  | 'damage'
  | 'objective'
  | 'streak'
  // Chronocomparateur
  | 'tic'
  | 'tac'

const f = (n: string) => midiToFrequency(noteToMidi(n))

function gainAt(ctx: BaseAudioContext, dest: AudioNode, value: number) {
  const g = ctx.createGain()
  g.gain.value = value
  g.connect(dest)
  return g
}

/** Bruit filtré, avec enveloppe. */
function noise(ctx: BaseAudioContext, dest: AudioNode, t: number, length: number, peak: number, type: BiquadFilterType, freq: number, q = 1, sweepTo?: number) {
  const src = ctx.createBufferSource()
  src.buffer = noiseBuffer(ctx)
  const filter = ctx.createBiquadFilter()
  filter.type = type
  filter.frequency.setValueAtTime(freq, t)
  if (sweepTo) filter.frequency.exponentialRampToValueAtTime(sweepTo, t + length)
  filter.Q.value = q
  const g = ctx.createGain()
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(peak, t + Math.min(0.01, length / 3))
  g.gain.exponentialRampToValueAtTime(0.0001, t + length)
  src.connect(filter).connect(g).connect(dest)
  src.start(t, Math.random() * 0.4)
  src.stop(t + length + 0.05)
}

/** Son pur bref, avec glissement de hauteur éventuel. */
function blip(ctx: BaseAudioContext, dest: AudioNode, t: number, freq: number, length: number, peak: number, type: OscillatorType = 'sine', glideTo?: number) {
  const o = ctx.createOscillator()
  o.type = type
  o.frequency.setValueAtTime(freq, t)
  if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, t + length)
  const g = ctx.createGain()
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(peak, t + 0.005)
  g.gain.exponentialRampToValueAtTime(0.0001, t + length)
  o.connect(g).connect(dest)
  o.start(t)
  o.stop(t + length + 0.05)
}

/** Tintement métallique : partiels inharmoniques, comme une petite pièce d'acier ou de laiton. */
function tink(ctx: BaseAudioContext, dest: AudioNode, t: number, base: number, peak: number, length = 0.25) {
  blip(ctx, dest, t, base, length, peak)
  blip(ctx, dest, t, base * 2.76, length * 0.6, peak * 0.5)
  blip(ctx, dest, t, base * 5.4, length * 0.35, peak * 0.25)
}

function notes(ctx: BaseAudioContext, dest: AudioNode, t: number, inst: Parameters<typeof playNote>[2], seq: readonly [string, number][], step: number, vel = 0.9) {
  seq.forEach(([n, d], i) => playNote(ctx, dest, inst, f(n), t + i * step, d, vel))
}

export function playSfx(ctx: BaseAudioContext, dest: AudioNode, id: SfxId, t: number) {
  switch (id) {
    case 'tap':
      noise(ctx, dest, t, 0.04, 0.45, 'bandpass', 2400, 4)
      break
    case 'examine':
      noise(ctx, dest, t, 0.18, 0.12, 'bandpass', 1800, 1, 4200)
      tink(ctx, dest, t + 0.05, 1900, 0.05, 0.15)
      break
    case 'page':
      noise(ctx, dest, t, 0.22, 0.14, 'bandpass', 2500, 0.8, 900)
      noise(ctx, dest, t + 0.12, 0.16, 0.08, 'highpass', 3500)
      break
    case 'clue':
      notes(ctx, dest, t, 'boite', [['E5', 0.2], ['G5', 0.2], ['C6', 0.6]], 0.09)
      break
    case 'location':
      notes(ctx, dest, t, 'cloche', [['G4', 0.5], ['D5', 0.8]], 0.18, 0.7)
      break
    case 'chapter':
      ;['C4', 'G4', 'E5'].forEach((n) => playNote(ctx, dest, 'cordes', f(n), t, 1.6, 1.2))
      playNote(ctx, dest, 'cloche', f('G5'), t + 0.1, 1, 0.6)
      break
    case 'solved':
      notes(ctx, dest, t, 'pizz', [['C5', 0.15], ['E5', 0.15], ['G5', 0.15]], 0.08)
      notes(ctx, dest, t + 0.26, 'boite', [['C6', 0.8]], 0, 1)
      ;['C4', 'E4', 'G4'].forEach((n) => playNote(ctx, dest, 'accordeon', f(n), t + 0.26, 0.6, 0.8))
      break
    case 'wrong':
      notes(ctx, dest, t, 'pizz', [['E3', 0.2], ['Eb3', 0.4]], 0.16, 1)
      noise(ctx, dest, t, 0.08, 0.05, 'lowpass', 600)
      break
    case 'hint':
      // Cachet de cire qui se brise : craquement sec puis note grave.
      noise(ctx, dest, t, 0.09, 0.3, 'bandpass', 1400, 2)
      noise(ctx, dest, t + 0.03, 0.06, 0.2, 'highpass', 4000)
      playNote(ctx, dest, 'timbale', f('G2'), t + 0.02, 0.4, 0.5)
      break
    case 'travel':
      noise(ctx, dest, t, 0.9, 0.08, 'bandpass', 500, 0.7, 2400)
      notes(ctx, dest, t + 0.2, 'boite', [['D5', 0.3], ['A5', 0.3], ['F#5', 0.5]], 0.16, 0.6)
      break
    case 'finished':
      notes(ctx, dest, t, 'boite', [['C5', 0.3], ['E5', 0.3], ['G5', 0.3], ['C6', 1.2]], 0.14)
      ;['C3', 'G3', 'E4', 'C5'].forEach((n) => playNote(ctx, dest, 'cordes', f(n), t + 0.42, 2, 1.3))
      playNote(ctx, dest, 'cloche', f('C6'), t + 0.45, 1.5, 0.6)
      break

    /* ---------- Établi ---------- */
    case 'screw': {
      // Lame dans la fente, puis petits à-coups de la vis qui tourne.
      tink(ctx, dest, t, 2600, 0.06, 0.16)
      for (let i = 0; i < 5; i++) noise(ctx, dest, t + 0.08 + i * 0.07, 0.035, 0.28, 'bandpass', 4200 + i * 180, 8)
      blip(ctx, dest, t + 0.1, 5200, 0.3, 0.012, 'sine', 4300)
      break
    }
    case 'remove':
      noise(ctx, dest, t, 0.12, 0.05, 'highpass', 3000)
      tink(ctx, dest, t + 0.1, 2200, 0.07, 0.18)
      break
    case 'place':
      tink(ctx, dest, t, 1700, 0.1, 0.22)
      noise(ctx, dest, t, 0.03, 0.1, 'bandpass', 3000, 3)
      break
    case 'wind':
      // Cliquet qui claque sur le rochet à chaque dent.
      for (let i = 0; i < 12; i++) noise(ctx, dest, t + i * 0.055, 0.025, 0.34, 'bandpass', 3400 + (i % 2) * 300, 6)
      break
    case 'release':
      for (let i = 0; i < 8; i++) noise(ctx, dest, t + i * (0.05 + i * 0.012), 0.025, 0.36 - i * 0.03, 'bandpass', 3000, 6)
      break
    case 'oil':
      blip(ctx, dest, t, 1100, 0.12, 0.08, 'sine', 380)
      blip(ctx, dest, t + 0.13, 700, 0.06, 0.03, 'sine', 300)
      break
    case 'wash':
      noise(ctx, dest, t, 1.1, 0.11, 'bandpass', 900, 0.8, 1800)
      for (let i = 0; i < 9; i++) blip(ctx, dest, t + 0.05 + Math.random() * 0.9, 500 + Math.random() * 700, 0.05, 0.07, 'sine', 1400)
      break
    case 'inspect':
      tink(ctx, dest, t, 2900, 0.03, 0.18)
      noise(ctx, dest, t, 0.1, 0.09, 'bandpass', 2000, 1)
      break
    case 'error': {
      const g = gainAt(ctx, dest, 1)
      blip(ctx, g, t, 155, 0.22, 0.07, 'square', 140)
      blip(ctx, g, t + 0.24, 138, 0.3, 0.07, 'square', 120)
      break
    }
    case 'damage':
      noise(ctx, dest, t, 0.14, 0.35, 'highpass', 2500)
      tink(ctx, dest, t + 0.02, 1500, 0.08, 0.4)
      tink(ctx, dest, t + 0.03, 1590, 0.06, 0.35)
      break
    case 'objective':
      notes(ctx, dest, t, 'boite', [['G5', 0.2], ['D6', 0.6]], 0.11)
      break
    case 'streak':
      notes(ctx, dest, t, 'pizz', [['C5', 0.12], ['E5', 0.12], ['G5', 0.12], ['C6', 0.3]], 0.07)
      break
    case 'tic':
      noise(ctx, dest, t, 0.018, 0.3, 'bandpass', 3600, 5)
      break
    case 'tac':
      noise(ctx, dest, t, 0.018, 0.26, 'bandpass', 2700, 5)
      break
  }
}
