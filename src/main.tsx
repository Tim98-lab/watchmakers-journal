import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import { RouterProvider } from 'react-router'

// Polices embarquées (sous-ensemble latin, accents français inclus) : disponibles hors connexion.
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import '@fontsource/cormorant-garamond/latin-600.css'
import '@fontsource/source-sans-3/latin-400.css'
import '@fontsource/source-sans-3/latin-600.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import './styles/global.css'

import { router } from './router'
import { audio } from './services/audio'
import { setPersistence } from './services/progress/answers'
import { requestPersistentStorage } from './services/storage/persistence'
import { deleteAnswers, loadAnswers, putAnswer } from './services/storage/repositories'

const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('Élément #root introuvable dans index.html')

createRoot(rootElement).render(
  <StrictMode>
    {/* Respecte le réglage « Réduire les animations » d'iOS / du système. */}
    <MotionConfig reducedMotion="user">
      <RouterProvider router={router} />
    </MotionConfig>
  </StrictMode>,
)

// Protège les données du Journal contre une purge automatique du navigateur.
void requestPersistentStorage()

// Progression de l'Académie et des Chroniques : conservée dans la base locale.
// Si IndexedDB est indisponible (navigation privée stricte), elle reste valable pour la session.
setPersistence({ load: loadAnswers, put: putAnswer, remove: deleteAnswers }).catch(() => undefined)

// Son synthétisé : réglages chargés maintenant, contexte audio créé au premier toucher.
audio.install()
