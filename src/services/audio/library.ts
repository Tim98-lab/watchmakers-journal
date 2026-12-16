import manifest from '../../assets/audio/manifest.json'
import type { MusicTrack } from './music'

/** Adresses des fichiers de musique (src/assets/audio, produits par `npm run render-music`). */
const FILES = import.meta.glob<string>('../../assets/audio/*.aac', { eager: true, query: '?url', import: 'default' })

/** Morceaux livrés avec l'application, par identifiant. */
export const MUSIC: Readonly<Record<string, MusicTrack>> = Object.fromEntries(
  Object.entries(manifest).flatMap(([id, { loop }]) => {
    const url = FILES[`../../assets/audio/${id}.aac`]
    return url ? [[id, { id, url, loop }]] : []
  }),
)
