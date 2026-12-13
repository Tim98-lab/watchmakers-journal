import { getSetting, setSetting } from '../storage/db'
import { MusicPlayer } from './music'
import { playSfx, type SfxId } from './sfx'
import { THEMES } from './themes'
import { DEFAULT_SETTINGS, type AudioSettings, type VoiceProfile } from './types'
import { isSpoken, playSyllable, syllableGap, type VoiceMood } from './voice'

const SETTINGS_KEY = 'audio'

/** Priorités des demandes de musique : la plus haute l'emporte, puis la plus récente. */
export const MUSIC_PRIORITY = { page: 0, enquete: 1, enigme: 2, fin: 3 } as const

type Ctor = typeof AudioContext
const AudioCtor: Ctor | undefined =
  typeof window === 'undefined' ? undefined : (window.AudioContext ?? (window as unknown as { webkitAudioContext?: Ctor }).webkitAudioContext)

/** Réverbération synthétique : une réponse impulsionnelle de bruit qui s'éteint. */
function impulse(ctx: AudioContext, seconds: number) {
  const length = Math.floor(ctx.sampleRate * seconds)
  const buffer = ctx.createBuffer(2, length, ctx.sampleRate)
  for (let ch = 0; ch < 2; ch++) {
    const d = buffer.getChannelData(ch)
    for (let i = 0; i < length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 2.5
  }
  return buffer
}

/**
 * Moteur audio de l'application (un seul par page).
 *
 * Le navigateur n'autorise le son qu'après un geste de l'utilisateur (règle stricte sur
 * iPhone) : le contexte audio n'est créé qu'au premier toucher. Les demandes faites avant
 * (une musique de page, par exemple) sont simplement prises en compte à ce moment-là.
 */
class AudioEngine {
  private settings: AudioSettings = DEFAULT_SETTINGS
  private readonly listeners = new Set<() => void>()
  private ctx: AudioContext | null = null
  private master!: GainNode
  private buses!: { music: GainNode; voices: GainNode; effects: GainNode }
  private player: MusicPlayer | null = null
  private readonly requests = new Map<symbol, { theme: string; priority: number; order: number }>()
  private order = 0
  private nextSyllable = 0
  private installed = false

  readonly supported = AudioCtor !== undefined

  /** Charge les réglages et attend le premier geste de l'utilisateur. */
  install() {
    if (this.installed || !this.supported) return
    this.installed = true
    getSetting<Partial<AudioSettings>>(SETTINGS_KEY)
      .then((saved) => saved && this.apply({ ...DEFAULT_SETTINGS, ...saved }, false))
      .catch(() => undefined)
    const unlock = () => {
      this.unlock()
      if (this.ctx?.state === 'running') for (const e of ['pointerdown', 'keydown', 'touchend'] as const) window.removeEventListener(e, unlock, true)
    }
    for (const e of ['pointerdown', 'keydown', 'touchend'] as const) window.addEventListener(e, unlock, true)
    // Page masquée : on suspend le contexte (batterie), on le reprend au retour.
    document.addEventListener('visibilitychange', () => {
      if (!this.ctx) return
      if (document.hidden) void this.ctx.suspend()
      else if (this.settings.enabled) void this.ctx.resume()
    })
  }

  private unlock() {
    if (!AudioCtor || !this.settings.enabled) return
    if (!this.ctx) {
      // « playback » : tampon audio plus long. Quelques centièmes de seconde de latence en
      // plus, mais plus de micro-coupures quand l'appareil est chargé (iPhone, vue 3D).
      const ctx = new AudioCtor({ latencyHint: 'playback' })
      this.ctx = ctx
      this.master = ctx.createGain()
      this.master.connect(ctx.destination)
      const music = ctx.createGain()
      const voices = ctx.createGain()
      const effects = ctx.createGain()
      const reverb = ctx.createConvolver()
      reverb.buffer = impulse(ctx, 1.6)
      const wet = ctx.createGain()
      wet.gain.value = 0.22
      music.connect(this.master)
      music.connect(reverb).connect(wet).connect(this.master)
      voices.connect(this.master)
      effects.connect(this.master)
      this.buses = { music, voices, effects }
      this.applyVolumes()
    }
    if (this.ctx.state !== 'running') void this.ctx.resume().then(() => this.refreshMusic())
    else this.refreshMusic()
  }

  /* ---------- Réglages ---------- */

  getSettings = () => this.settings

  subscribe = (fn: () => void) => {
    this.listeners.add(fn)
    return () => this.listeners.delete(fn)
  }

  update(patch: Partial<AudioSettings>) {
    this.apply({ ...this.settings, ...patch }, true)
  }

  private apply(next: AudioSettings, persist: boolean) {
    this.settings = next
    if (persist) setSetting(SETTINGS_KEY, next).catch(() => undefined)
    this.applyVolumes()
    if (next.enabled) this.unlock()
    this.refreshMusic()
    for (const l of this.listeners) l()
  }

  private applyVolumes() {
    if (!this.ctx) return
    const now = this.ctx.currentTime
    const s = this.settings
    const set = (g: GainNode, v: number) => g.gain.setTargetAtTime(v, now, 0.08)
    set(this.master, s.enabled ? 1 : 0)
    set(this.buses.music, s.music * 0.7)
    set(this.buses.voices, s.voices * 0.6)
    set(this.buses.effects, s.effects)
  }

  private get audible() {
    return this.ctx !== null && this.ctx.state === 'running' && this.settings.enabled
  }

  /* ---------- Musique ---------- */

  /** Demande une ambiance ; la fonction renvoyée retire la demande. */
  requestMusic(theme: string | null, priority: number) {
    const key = Symbol(theme ?? 'silence')
    this.requests.set(key, { theme: theme ?? '', priority, order: ++this.order })
    this.refreshMusic()
    return () => {
      this.requests.delete(key)
      this.refreshMusic()
    }
  }

  private wantedTheme() {
    let best: { theme: string; priority: number; order: number } | null = null
    for (const r of this.requests.values()) if (!best || r.priority > best.priority || (r.priority === best.priority && r.order > best.order)) best = r
    return best?.theme ? (THEMES[best.theme] ?? null) : null
  }

  private refreshMusic() {
    const wanted = this.settings.enabled && this.settings.music > 0 ? this.wantedTheme() : null
    if (this.player?.theme === wanted) return
    if (!this.ctx || this.ctx.state !== 'running') {
      if (!wanted && this.player) {
        this.player.stop(0.1)
        this.player = null
      }
      return
    }
    this.player?.stop()
    this.player = wanted ? new MusicPlayer(this.ctx, this.buses.music, wanted) : null
    this.player?.play()
  }

  /* ---------- Effets ---------- */

  sfx(id: SfxId, delay = 0) {
    if (!this.audible || this.settings.effects === 0) return
    playSfx(this.ctx!, this.buses.effects, id, this.ctx!.currentTime + 0.01 + delay)
  }

  /**
   * Syllabe babillée pour un caractère affiché. Les appels trop rapprochés sont ignorés :
   * le débit dépend de la voix et de l'humeur, pas de la vitesse d'affichage du texte.
   */
  babble(ch: string, profile: VoiceProfile, mood: VoiceMood = 'neutre', rise = 0) {
    if (!this.audible || this.settings.voices === 0 || !isSpoken(ch)) return
    const now = this.ctx!.currentTime
    if (now < this.nextSyllable) return
    this.nextSyllable = now + syllableGap(profile, mood)
    playSyllable(this.ctx!, this.buses.voices, profile, ch, mood, rise, now + 0.005)
  }

  /**
   * Battements d'une montre au chronocomparateur : tic et tac alternés à la fréquence
   * donnée (alternances par heure), le tac décalé du défaut de repère. Renvoie l'arrêt.
   */
  ticking(beatsPerHour: number, beatErrorMs: number) {
    const period = 3600 / beatsPerHour
    let next = 0
    let n = 0
    // Les battements sont programmés à l'avance : un gain propre permet de les couper net.
    let out: GainNode | null = null
    const timer = window.setInterval(() => {
      if (!this.audible || this.settings.effects === 0) return
      const ctx = this.ctx!
      if (!out) {
        out = ctx.createGain()
        out.connect(this.buses.effects)
      }
      if (next < ctx.currentTime) next = ctx.currentTime + 0.05
      while (next < ctx.currentTime + 0.8) {
        const odd = n % 2 === 1
        playSfx(ctx, out, odd ? 'tac' : 'tic', next + (odd ? beatErrorMs / 1000 : 0))
        next += period
        n++
      }
    }, 100)
    return () => {
      window.clearInterval(timer)
      out?.disconnect()
    }
  }
}

export const audio = new AudioEngine()
