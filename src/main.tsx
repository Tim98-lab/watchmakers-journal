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
import { requestPersistentStorage } from './services/storage/persistence'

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

// Protège les futures données du Journal contre une purge automatique du navigateur.
void requestPersistentStorage()
