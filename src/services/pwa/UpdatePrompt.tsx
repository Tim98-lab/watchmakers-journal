import { AnimatePresence, motion } from 'framer-motion'
import { useRegisterSW } from 'virtual:pwa-register/react'
import './UpdatePrompt.css'

/** Vérification périodique d'une nouvelle version, application ouverte. */
const UPDATE_CHECK_INTERVAL_MS = 60 * 60 * 1000

/**
 * Enregistre le Service Worker et informe l'utilisateur :
 *  - quand l'application est prête à fonctionner hors connexion ;
 *  - quand une nouvelle version est disponible (rechargement à sa demande).
 */
export function UpdatePrompt() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    offlineReady: [offlineReady, setOfflineReady],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_swUrl, registration) {
      if (!registration) return
      const check = () => {
        if (navigator.onLine) registration.update().catch(() => undefined)
      }
      setInterval(check, UPDATE_CHECK_INTERVAL_MS)
      // iOS fige les minuteurs d'une application en arrière-plan et la reprend sans la
      // recharger : sans cette vérification au retour, elle garderait une ancienne version.
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) check()
      })
    },
    onRegisterError(error) {
      console.error("Échec de l'enregistrement du Service Worker", error)
    },
  })

  const close = () => {
    setNeedRefresh(false)
    setOfflineReady(false)
  }

  const visible = needRefresh || offlineReady

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="update-prompt"
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25 }}
        >
          <p className="update-prompt__text">
            {needRefresh
              ? 'Une nouvelle version du Journal est disponible.'
              : "L'application est prête à fonctionner hors connexion."}
          </p>
          <div className="update-prompt__actions">
            {needRefresh && (
              <button type="button" className="btn" onClick={() => void updateServiceWorker(true)}>
                Mettre à jour
              </button>
            )}
            <button type="button" className="btn update-prompt__dismiss" onClick={close}>
              {needRefresh ? 'Plus tard' : 'Fermer'}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
