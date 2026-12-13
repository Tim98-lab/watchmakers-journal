import type { InstrumentId } from './types'

/**
 * Instruments synthétisés. Chaque note crée quelques oscillateurs éphémères, reliés à une
 * enveloppe de volume, puis arrêtés : rien ne reste en mémoire après la note.
 * Les timbres sont des approximations d'esprit (« accordéon », « clavecin »…), pas des
 * reproductions d'instruments réels.
 */

let noiseCache: { ctx: BaseAudioContext; buffer: AudioBuffer } | null = null

/** Bruit blanc d'une seconde, partagé. */
export function noiseBuffer(ctx: BaseAudioContext): AudioBuffer {
  if (noiseCache?.ctx === ctx) return noiseCache.buffer
  const buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  noiseCache = { ctx, buffer }
  return buffer
}

/**
 * Enveloppe attaque–décroissance–maintien–relâchement sur un gain.
 * @param holdUntil instant ABSOLU (horloge audio) de la fin du maintien, en général `t + durée`.
 */
function envelope(g: GainNode, t: number, peak: number, attack: number, decay: number, sustain: number, holdUntil: number, release: number) {
  const p = g.gain
  p.setValueAtTime(0.0001, t)
  // Attaque linéaire : la rampe exponentielle monte presque d'un coup à la fin (petit clic).
  p.linearRampToValueAtTime(Math.max(peak, 0.0002), t + attack)
  const s = Math.max(peak * sustain, 0.0001)
  p.exponentialRampToValueAtTime(s, t + attack + decay)
  // `holdUntil` est déjà un instant absolu : y ajouter `t` faisait tenir chaque note jusqu'à
  // 2t + durée. Une minute après le début d'un morceau, chaque note tenue durait une minute,
  // les oscillateurs s'empilaient et le fil audio saturait : la musique hachait.
  const end = Math.max(t + attack + decay, holdUntil)
  p.setValueAtTime(s, end)
  p.exponentialRampToValueAtTime(0.0001, end + release)
  return end + release
}

/** Note « pincée » : attaque nette, extinction exponentielle. */
function pluck(g: GainNode, t: number, peak: number, length: number) {
  g.gain.setValueAtTime(0.0001, t)
  g.gain.linearRampToValueAtTime(peak, t + 0.005)
  g.gain.exponentialRampToValueAtTime(0.0001, t + length)
  return t + length
}

function osc(ctx: BaseAudioContext, type: OscillatorType, freq: number, t: number, stop: number, dest: AudioNode, detune = 0) {
  const o = ctx.createOscillator()
  o.type = type
  o.frequency.setValueAtTime(freq, t)
  if (detune) o.detune.setValueAtTime(detune, t)
  o.connect(dest)
  o.start(t)
  o.stop(stop + 0.05)
  return o
}

function lowpass(ctx: BaseAudioContext, freq: number, dest: AudioNode, q = 0.7) {
  const f = ctx.createBiquadFilter()
  f.type = 'lowpass'
  f.frequency.value = freq
  f.Q.value = q
  f.connect(dest)
  return f
}

/** Vibrato (ou trémolo) branché sur un paramètre. */
function lfo(ctx: BaseAudioContext, rate: number, depth: number, target: AudioParam, t: number, stop: number) {
  const o = ctx.createOscillator()
  o.frequency.value = rate
  const g = ctx.createGain()
  g.gain.value = depth
  o.connect(g).connect(target)
  o.start(t)
  o.stop(stop + 0.05)
}

function noiseBurst(ctx: BaseAudioContext, t: number, length: number, dest: AudioNode) {
  const src = ctx.createBufferSource()
  src.buffer = noiseBuffer(ctx)
  src.connect(dest)
  src.start(t, Math.random() * 0.5)
  src.stop(t + length + 0.05)
}

/**
 * Joue une note.
 * @param dur durée écrite (s) ; les instruments pincés ou frappés peuvent résonner au-delà.
 * @param vel intensité (0 à 1).
 */
export function playNote(ctx: BaseAudioContext, dest: AudioNode, inst: InstrumentId, freq: number, t: number, dur: number, vel: number) {
  const g = ctx.createGain()
  g.connect(dest)
  const v = vel

  switch (inst) {
    case 'accordeon': {
      const end = envelope(g, t, 0.09 * v, 0.04, 0.1, 0.85, t + dur, 0.09)
      const f = lowpass(ctx, 2200, g)
      const a = osc(ctx, 'sawtooth', freq, t, end, f, -7)
      const b = osc(ctx, 'sawtooth', freq, t, end, f, 7)
      osc(ctx, 'square', freq / 2, t, end, f).detune.value = 3
      lfo(ctx, 5.5, 6, a.detune, t, end)
      lfo(ctx, 5.2, 6, b.detune, t, end)
      break
    }
    case 'pizz': {
      const end = pluck(g, t, 0.22 * v, 0.35 + Math.min(dur, 0.4))
      osc(ctx, 'triangle', freq, t, end, lowpass(ctx, 2600, g))
      break
    }
    case 'clavecin': {
      const end = pluck(g, t, 0.07 * v, 0.9)
      const f = lowpass(ctx, 5200, g, 2)
      f.frequency.setValueAtTime(5200, t)
      f.frequency.exponentialRampToValueAtTime(1400, t + 0.6)
      osc(ctx, 'sawtooth', freq, t, end, f)
      const octave = ctx.createGain()
      octave.gain.value = 0.35
      octave.connect(f)
      osc(ctx, 'square', freq * 2, t, end, octave, 4)
      break
    }
    case 'boite': {
      const end = pluck(g, t, 0.16 * v, 1.4)
      osc(ctx, 'sine', freq, t, end, g)
      // Harmonique métallique : elle s'éteint d'elle-même avant l'arrêt de l'oscillateur.
      const h = ctx.createGain()
      h.connect(g)
      osc(ctx, 'sine', freq * 4.2, t, pluck(h, t, 0.25, 0.35), h)
      break
    }
    case 'piano': {
      const end = pluck(g, t, 0.2 * v, Math.min(2.2, 0.7 + dur * 1.2))
      const f = lowpass(ctx, 3200, g)
      f.frequency.setValueAtTime(3200, t)
      f.frequency.exponentialRampToValueAtTime(900, t + 1.2)
      osc(ctx, 'triangle', freq, t, end, f)
      const h = ctx.createGain()
      h.gain.value = 0.3
      h.connect(f)
      osc(ctx, 'sine', freq * 2, t, end, h, 3)
      break
    }
    case 'vibra': {
      const end = pluck(g, t, 0.18 * v, Math.min(2.4, 1 + dur))
      const trem = ctx.createGain()
      trem.gain.value = 0.8
      trem.connect(g)
      lfo(ctx, 5.8, 0.2, trem.gain, t, end)
      osc(ctx, 'sine', freq, t, end, trem)
      const h = ctx.createGain()
      h.connect(trem)
      osc(ctx, 'sine', freq * 4, t, pluck(h, t, 0.12, 0.4), h)
      break
    }
    case 'basse': {
      const end = envelope(g, t, 0.3 * v, 0.01, 0.25, 0.5, t + dur * 0.9, 0.12)
      osc(ctx, 'triangle', freq, t, end, lowpass(ctx, 700, g))
      break
    }
    case 'cordes': {
      const end = envelope(g, t, 0.045 * v, 0.35, 0.2, 0.9, t + dur, 0.5)
      const f = lowpass(ctx, 1500, g)
      const a = osc(ctx, 'sawtooth', freq, t, end, f, -9)
      osc(ctx, 'sawtooth', freq, t, end, f, 9)
      lfo(ctx, 4.8, 5, a.detune, t, end)
      break
    }
    case 'flute': {
      const end = envelope(g, t, 0.13 * v, 0.07, 0.1, 0.8, t + dur, 0.15)
      const a = osc(ctx, 'sine', freq, t, end, g)
      lfo(ctx, 5, 8, a.detune, t + 0.2, end)
      const breath = ctx.createBiquadFilter()
      breath.type = 'bandpass'
      breath.frequency.value = freq * 2
      breath.Q.value = 3
      const bg = ctx.createGain()
      bg.gain.value = 0.04
      breath.connect(bg).connect(g)
      noiseBurst(ctx, t, end - t, breath)
      break
    }
    case 'orgue': {
      const end = envelope(g, t, 0.05 * v, 0.01, 0.05, 0.9, t + dur, 0.06)
      const trem = ctx.createGain()
      trem.gain.value = 0.85
      trem.connect(lowpass(ctx, 2800, g))
      lfo(ctx, 6.5, 0.15, trem.gain, t, end)
      osc(ctx, 'sine', freq, t, end, trem)
      osc(ctx, 'sine', freq * 2, t, end, trem)
      osc(ctx, 'sine', freq * 3, t, end, trem)
      break
    }
    case 'cloche': {
      const end = pluck(g, t, 0.12 * v, 2.4)
      const carrier = osc(ctx, 'sine', freq, t, end, g)
      const mod = ctx.createOscillator()
      mod.frequency.value = freq * 3.5
      const depth = ctx.createGain()
      depth.gain.setValueAtTime(freq * 2.5, t)
      depth.gain.exponentialRampToValueAtTime(1, t + 1.5)
      mod.connect(depth).connect(carrier.frequency)
      mod.start(t)
      mod.stop(end + 0.05)
      break
    }
    case 'tic':
    case 'toc': {
      const end = pluck(g, t, (inst === 'tic' ? 0.25 : 0.2) * v, 0.05)
      const f = ctx.createBiquadFilter()
      f.type = 'bandpass'
      f.frequency.value = inst === 'tic' ? 3200 : 1900
      f.Q.value = 6
      f.connect(g)
      noiseBurst(ctx, t, end - t, f)
      break
    }
    case 'balais': {
      const end = envelope(g, t, 0.05 * v, 0.02, 0.08, 0.3, t + Math.min(dur, 0.2), 0.08)
      const f = ctx.createBiquadFilter()
      f.type = 'highpass'
      f.frequency.value = 5000
      f.connect(g)
      noiseBurst(ctx, t, end - t, f)
      break
    }
    case 'timbale': {
      const end = pluck(g, t, 0.35 * v, 0.9)
      const o = osc(ctx, 'sine', freq, t, end, lowpass(ctx, 400, g))
      o.frequency.setValueAtTime(freq * 1.5, t)
      o.frequency.exponentialRampToValueAtTime(freq, t + 0.08)
      break
    }
  }
}
