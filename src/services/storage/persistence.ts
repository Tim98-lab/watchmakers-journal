/**
 * Demande au navigateur de ne pas purger automatiquement les données locales.
 *
 * Sur iOS, Safari peut effacer les données d'un site peu visité ; une PWA installée
 * sur l'écran d'accueil est mieux protégée. Le résultat est indicatif : le navigateur
 * reste seul juge, et peut refuser sans le signaler à l'utilisateur.
 */
export type PersistenceStatus = 'persistent' | 'best-effort' | 'unsupported'

/** Lit l'état de persistance sans rien demander au navigateur. */
export async function getPersistenceStatus(): Promise<PersistenceStatus> {
  if (typeof navigator === 'undefined' || !navigator.storage?.persisted) return 'unsupported'
  try {
    return (await navigator.storage.persisted()) ? 'persistent' : 'best-effort'
  } catch {
    return 'best-effort'
  }
}

/** Espace utilisé et quota estimés par le navigateur (valeurs indicatives, en octets). */
export async function getStorageEstimate(): Promise<{ usage: number; quota: number } | null> {
  if (typeof navigator === 'undefined' || !navigator.storage?.estimate) return null
  try {
    const { usage = 0, quota = 0 } = await navigator.storage.estimate()
    return { usage, quota }
  } catch {
    return null
  }
}

export async function requestPersistentStorage(): Promise<PersistenceStatus> {
  if (typeof navigator === 'undefined' || !navigator.storage?.persist) {
    return 'unsupported'
  }
  try {
    if (await navigator.storage.persisted()) return 'persistent'
    return (await navigator.storage.persist()) ? 'persistent' : 'best-effort'
  } catch {
    return 'best-effort'
  }
}
