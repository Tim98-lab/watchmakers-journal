/// <reference lib="webworker" />
/**
 * Service Worker de The Watchmaker's Journal (stratégie injectManifest de vite-plugin-pwa).
 *
 * - Pré-cache le shell applicatif (HTML, JS, CSS, polices, icônes) : l'application
 *   fonctionne hors connexion dès la fin du premier chargement.
 * - Mise à jour à la demande : la nouvelle version attend l'accord de l'utilisateur
 *   (message SKIP_WAITING envoyé par le bandeau de mise à jour).
 *
 * Phases suivantes : ajouter ici le cache à la demande des modèles 3D et des PDF.
 */
import { clientsClaim } from 'workbox-core'
import { cleanupOutdatedCaches, createHandlerBoundToURL, precacheAndRoute } from 'workbox-precaching'
import { NavigationRoute, registerRoute } from 'workbox-routing'

declare const self: ServiceWorkerGlobalScope

self.addEventListener('message', (event) => {
  if ((event.data as { type?: string } | null)?.type === 'SKIP_WAITING') {
    void self.skipWaiting()
  }
})

precacheAndRoute(self.__WB_MANIFEST)
cleanupOutdatedCaches()

// Toute navigation (lancement depuis l'écran d'accueil, rechargement) reçoit le shell en cache.
registerRoute(new NavigationRoute(createHandlerBoundToURL('index.html')))

/**
 * Photographies du Musée et des Chroniques : trop lourdes pour le pré-cache, elles sont
 * gardées en cache à la première consultation, puis servies hors connexion.
 */
const MEDIA_CACHE = 'media-v1'
const MEDIA_PATH = /\/images\/(musee|chroniques)\/[^/]+\.jpg$/

registerRoute(
  ({ url, request }) => request.method === 'GET' && url.origin === self.location.origin && MEDIA_PATH.test(url.pathname),
  async ({ request }) => {
    const cache = await caches.open(MEDIA_CACHE)
    const cached = await cache.match(request)
    if (cached) return cached
    const response = await fetch(request)
    if (response.ok) await cache.put(request, response.clone())
    return response
  },
)

clientsClaim()
