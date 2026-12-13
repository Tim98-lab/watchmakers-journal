import { motion } from 'framer-motion'
import { Link, Outlet, ScrollRestoration, useLocation, useNavigation } from 'react-router'
import { SoundToggle } from '../components/audio/SoundToggle'
import { TabBar } from '../components/navigation/TabBar'
import { MUSIC_PRIORITY, useMusic } from '../services/audio'
import { useOnlineStatus } from '../hooks/useOnlineStatus'
import { UpdatePrompt } from '../services/pwa/UpdatePrompt'
import './RootLayout.css'

/** Cadre commun : en-tête, contenu animé, barre d'onglets et notifications PWA. */
export function RootLayout() {
  const location = useLocation()
  const online = useOnlineStatus()
  const loading = useNavigation().state === 'loading'
  const isHome = location.pathname === '/'
  // Ambiance de fond : l'établi a la sienne ; les enquêtes et énigmes la remplacent (priorité plus haute).
  useMusic(location.pathname.startsWith('/atelier') ? 'atelier' : 'accueil', MUSIC_PRIORITY.page)

  return (
    <div className="layout">
      {/* Bouton plutôt que lien d'ancre : avec le HashRouter, « #contenu » serait lu comme une route. */}
      <button
        type="button"
        className="layout__skip"
        onClick={() => document.getElementById('contenu')?.focus()}
      >
        Aller au contenu
      </button>
      <header className="layout__header">
        <Link to="/" className="layout__brand" aria-current={isHome ? 'page' : undefined}>
          The Watchmaker's Journal
        </Link>
        {!online && (
          <span className="layout__offline mono" role="status">
            Hors connexion
          </span>
        )}
        <SoundToggle />
        {/* Chargement d'un module à la demande : filet de laiton sous l'en-tête. */}
        <span className={`layout__progress${loading ? ' layout__progress--active' : ''}`} aria-hidden="true" />
        {loading && <span className="visually-hidden" role="status">Chargement…</span>}
      </header>

      <motion.main
        id="contenu"
        tabIndex={-1}
        className="layout__main"
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 0.61, 0.36, 1] }}
      >
        <Outlet />
      </motion.main>

      <TabBar />
      <UpdatePrompt />
      <ScrollRestoration />
    </div>
  )
}
