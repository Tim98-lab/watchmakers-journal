import { isRouteErrorResponse, useRouteError } from 'react-router'

/**
 * Écran d'erreur de dernier recours (erreur de rendu ou de route).
 * Volontairement autonome : il ne dépend pas du layout, qui a pu échouer.
 */
export function ErrorPage() {
  const error = useRouteError()
  const detail = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
      ? error.message
      : 'Erreur inconnue'

  console.error(error)

  return (
    <main className="message-page" role="alert">
      <h1>Un rouage s'est grippé</h1>
      <p>Une erreur inattendue a interrompu l'affichage. Vos données locales ne sont pas affectées.</p>
      <p className="mono message-page__detail">{detail}</p>
      <button type="button" className="btn" onClick={() => window.location.reload()}>
        Recharger l'application
      </button>
    </main>
  )
}
