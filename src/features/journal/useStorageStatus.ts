import { useEffect, useState } from 'react'
import { getDb } from '../../services/storage/db'
import { getPersistenceStatus, getStorageEstimate, type PersistenceStatus } from '../../services/storage/persistence'

export interface StorageStatus {
  /** IndexedDB ouvrable sur cet appareil (false en navigation privée stricte, par exemple). */
  databaseAvailable: boolean
  persistence: PersistenceStatus
  usage: number | null
  quota: number | null
}

/** État réel du stockage local, lu une fois à l'affichage. `null` pendant la lecture. */
export function useStorageStatus(): StorageStatus | null {
  const [status, setStatus] = useState<StorageStatus | null>(null)

  useEffect(() => {
    let cancelled = false
    void (async () => {
      const databaseAvailable = await getDb().then(
        () => true,
        () => false,
      )
      const [persistence, estimate] = await Promise.all([getPersistenceStatus(), getStorageEstimate()])
      if (!cancelled) {
        setStatus({
          databaseAvailable,
          persistence,
          usage: estimate?.usage ?? null,
          quota: estimate?.quota ?? null,
        })
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  return status
}
