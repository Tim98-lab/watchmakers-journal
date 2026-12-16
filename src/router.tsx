import type { ComponentType } from 'react'
import { createHashRouter, type RouteObject } from 'react-router'
import { RootLayout } from './layouts/RootLayout'
import { AppLoading } from './pages/AppLoading'
import { ErrorPage } from './pages/ErrorPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'

/**
 * Charge une page à la demande : chaque module forme un fichier JavaScript séparé,
 * téléchargé à la première visite (puis disponible hors connexion grâce au pré-cache).
 */
function lazyPage<M>(load: () => Promise<M>, pick: (m: M) => ComponentType): Pick<RouteObject, 'lazy'> {
  return { lazy: async () => ({ Component: pick(await load()) }) }
}

/**
 * Routage par hash (#/atelier, #/musee…).
 * Choix motivé par l'hébergement GitHub Pages, qui ne sait pas rediriger les URL
 * profondes vers index.html : le hash garantit qu'un rechargement, un favori ou
 * un lancement depuis l'écran d'accueil iOS fonctionnent toujours, y compris hors connexion.
 */
export const routes: RouteObject[] = [
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    hydrateFallbackElement: <AppLoading />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: 'atelier',
        children: [
          { index: true, ...lazyPage(() => import('./features/atelier/AtelierPage'), (m) => m.AtelierPage) },
          {
            path: 'calibres/:calibreId',
            ...lazyPage(() => import('./features/atelier/CalibrePage'), (m) => m.CalibrePage),
          },
          {
            path: 'calibres/:calibreId/montage',
            ...lazyPage(() => import('./features/atelier/montage/AssemblyPage'), (m) => m.AssemblyPage),
          },
          {
            path: 'calibres/:calibreId/intervention',
            ...lazyPage(() => import('./features/atelier/intervention/InterventionPage'), (m) => m.InterventionPage),
          },
        ],
      },
      {
        path: 'academie',
        children: [
          { index: true, ...lazyPage(() => import('./features/academie/AcademiePage'), (m) => m.AcademiePage) },
          { path: ':parcoursId', ...lazyPage(() => import('./features/academie/ParcoursPage'), (m) => m.ParcoursPage) },
          {
            path: ':parcoursId/evaluation',
            ...lazyPage(() => import('./features/academie/EvaluationPage'), (m) => m.EvaluationPage),
          },
          { path: ':parcoursId/:lessonId', ...lazyPage(() => import('./features/academie/LessonPage'), (m) => m.LessonPage) },
        ],
      },
      {
        path: 'chroniques',
        children: [
          { index: true, ...lazyPage(() => import('./features/chroniques/ChroniquesPage'), (m) => m.ChroniquesPage) },
          { path: ':enqueteId', ...lazyPage(() => import('./features/chroniques/EnquetePage'), (m) => m.EnquetePage) },
          { path: ':enqueteId/histoire', ...lazyPage(() => import('./features/chroniques/HistoirePage'), (m) => m.HistoirePage) },
          { path: ':enqueteId/aventure', ...lazyPage(() => import('./features/chroniques/aventure/AventurePage'), (m) => m.AventurePage) },
        ],
      },
      {
        path: 'musee',
        children: [
          { index: true, ...lazyPage(() => import('./features/musee/MuseePage'), (m) => m.MuseePage) },
          { path: ':recordId', ...lazyPage(() => import('./features/musee/MuseumRecordPage'), (m) => m.MuseumRecordPage) },
        ],
      },
      {
        path: 'bibliotheque',
        children: [
          {
            index: true,
            ...lazyPage(() => import('./features/bibliotheque/BibliothequePage'), (m) => m.BibliothequePage),
          },
          {
            path: ':documentId',
            ...lazyPage(() => import('./features/bibliotheque/DocumentPage'), (m) => m.DocumentPage),
          },
          {
            path: 'lire/:docId',
            ...lazyPage(() => import('./features/bibliotheque/ReaderPage'), (m) => m.ReaderPage),
          },
        ],
      },
      { path: 'journal', ...lazyPage(() => import('./features/journal/JournalPage'), (m) => m.JournalPage) },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]

export const router = createHashRouter(routes)
