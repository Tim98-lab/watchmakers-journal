import { createHashRouter, type RouteObject } from 'react-router'
import { MODULES } from './data/modules'
import { RootLayout } from './layouts/RootLayout'
import { ErrorPage } from './pages/ErrorPage'
import { HomePage } from './pages/HomePage'
import { ModulePage } from './pages/ModulePage'
import { NotFoundPage } from './pages/NotFoundPage'

/**
 * Routage par hash (#/atelier, #/musee…).
 * Choix motivé par l'hébergement GitHub Pages, qui ne sait pas rediriger les URL
 * profondes vers index.html : le hash garantit qu'un rechargement, un favori ou
 * un lancement depuis l'écran d'accueil iOS fonctionnent toujours, y compris hors connexion.
 *
 * Phase 2 : chaque module disposera de ses propres routes, chargées à la demande
 * (propriété `lazy`) pour ne pas alourdir le premier chargement (Three.js, PDF.js).
 */
export const routes: RouteObject[] = [
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      ...MODULES.map((m) => ({ path: m.path, element: <ModulePage moduleId={m.id} /> })),
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]

export const router = createHashRouter(routes)
