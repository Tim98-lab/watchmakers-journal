import { useEffect, useSyncExternalStore } from 'react'
import { audio } from './engine'

/** Réglages du son, à jour à chaque modification. */
export function useAudioSettings() {
  return useSyncExternalStore(audio.subscribe, audio.getSettings, audio.getSettings)
}

/**
 * Demande une ambiance musicale tant que le composant est affiché.
 * `null` demande le silence avec la même priorité.
 */
export function useMusic(theme: string | null, priority: number, active = true) {
  useEffect(() => {
    if (!active) return
    return audio.requestMusic(theme, priority)
  }, [theme, priority, active])
}
