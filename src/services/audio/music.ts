/**
 * Musique de fond : lecture en boucle de fichiers préparés à l'avance.
 *
 * Pourquoi des fichiers : la musique était d'abord synthétisée en direct, puis calculée sur
 * l'appareil par tranches pendant la lecture. Sur iPhone, ce calcul partageait le processeur
 * avec la lecture et la vue 3D, et l'enchaînement des tranches dépendait d'un minuteur que
 * l'affichage peut retarder. Ici l'appareil ne fait que lire : un seul son, dont la boucle
 * est tenue par le moteur audio lui-même, sans minuteur ni calcul.
 *
 * Les compositions restent écrites comme des données (./themes) ; `npm run render-music`
 * les transforme en fichiers (./prerender).
 */

const FADE = 1.6
/** Prolongement (s) de la boucle avant et après, dans chaque fichier (voir prerender.ts). */
export const LOOP_MARGIN = 0.5
/** Morceaux décodés gardés en mémoire (20 Mo environ pour une minute). */
const CACHE_SIZE = 2

export interface MusicTrack {
  id: string
  url: string
  /** Durée de la boucle (s). */
  loop: number
}

const cache = new Map<string, Promise<AudioBuffer>>()

/** Télécharge et décode un morceau, une seule fois tant qu'il reste en cache. */
export function loadTrack(ctx: BaseAudioContext, track: MusicTrack): Promise<AudioBuffer> {
  let pending = cache.get(track.id)
  if (!pending) {
    pending = fetch(track.url)
      .then((r) => {
        if (!r.ok) throw new Error(`Musique indisponible (${r.status}) : ${track.id}`)
        return r.arrayBuffer()
      })
      .then((data) => ctx.decodeAudioData(data))
    // Un échec (hors connexion avant la mise en cache) n'est pas retenu : on réessaiera.
    const attempt = pending
    attempt.catch(() => cache.get(track.id) === attempt && cache.delete(track.id))
  }
  // Le plus récemment utilisé passe en fin de liste.
  cache.delete(track.id)
  cache.set(track.id, pending)
  while (cache.size > CACHE_SIZE) cache.delete(cache.keys().next().value!)
  return pending
}

/** Lecture en boucle d'un morceau, avec fondus d'entrée et de sortie. */
export class MusicPlayer {
  readonly track: MusicTrack
  private readonly ctx: AudioContext
  private readonly gain: GainNode
  private source: AudioBufferSourceNode | null = null
  private stopped = false

  constructor(ctx: AudioContext, destination: AudioNode, track: MusicTrack) {
    this.ctx = ctx
    this.track = track
    this.gain = ctx.createGain()
    this.gain.gain.value = 0.0001
    this.gain.connect(destination)
  }

  /** Lance la lecture ; renvoie faux si le morceau n'a pas pu être chargé. */
  async play(): Promise<boolean> {
    let buffer: AudioBuffer
    try {
      buffer = await loadTrack(this.ctx, this.track)
    } catch {
      return false
    }
    // La page a pu changer pendant le chargement.
    if (this.stopped) return true
    const source = this.ctx.createBufferSource()
    source.buffer = buffer
    source.loop = true
    source.loopStart = LOOP_MARGIN
    source.loopEnd = LOOP_MARGIN + this.track.loop
    source.connect(this.gain)
    const now = this.ctx.currentTime
    this.gain.gain.setValueAtTime(0.0001, now)
    this.gain.gain.exponentialRampToValueAtTime(1, now + FADE)
    source.start(now, LOOP_MARGIN)
    this.source = source
    return true
  }

  /** Fondu de sortie puis arrêt complet. */
  stop(fade = FADE) {
    if (this.stopped) return
    this.stopped = true
    const now = this.ctx.currentTime
    this.gain.gain.cancelScheduledValues(now)
    this.gain.gain.setValueAtTime(Math.max(this.gain.gain.value, 0.0001), now)
    this.gain.gain.exponentialRampToValueAtTime(0.0001, now + fade)
    this.source?.stop(now + fade + 0.05)
    window.setTimeout(() => this.gain.disconnect(), fade * 1000 + 150)
  }
}
