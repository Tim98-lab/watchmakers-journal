import { useEffect, useState } from 'react'
import { subscribeData, type DataTopic } from './repositories'

export type LiveData<T> = { status: 'loading' } | { status: 'ready'; data: T } | { status: 'error'; error: Error }

/**
 * Lit des données locales et les relit à chaque écriture sur l'un des sujets indiqués.
 * `deps` identifie la requête (identifiant de document, etc.).
 */
export function useLiveData<T>(load: () => Promise<T>, topics: readonly DataTopic[], deps: readonly unknown[] = []): LiveData<T> {
  const [state, setState] = useState<LiveData<T>>({ status: 'loading' })

  useEffect(() => {
    let cancelled = false
    let version = 0
    const run = () => {
      const v = ++version
      load().then(
        (data) => {
          if (!cancelled && v === version) setState({ status: 'ready', data })
        },
        (err: unknown) => {
          if (!cancelled && v === version) setState({ status: 'error', error: err instanceof Error ? err : new Error(String(err)) })
        },
      )
    }
    run()
    const unsubscribe = subscribeData((topic) => {
      if (topics.includes(topic)) run()
    })
    return () => {
      cancelled = true
      unsubscribe()
    }
    // La requête est identifiée par `deps` ; `load` et `topics` sont recréés à chaque rendu.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return state
}
