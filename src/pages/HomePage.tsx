import { motion } from 'framer-motion'
import { BalanceEmblem } from '../components/emblem/BalanceEmblem'
import { Ornament } from '../components/ornament/Ornament'
import { EntryCard } from '../components/ui/EntryCard'
import { PhaseBadge } from '../components/ui/PhaseBadge'
import { MODULES } from '../data/modules'
import './HomePage.css'

export function HomePage() {
  return (
    <div className="home">
      <section className="home__hero" aria-labelledby="home-title">
        <BalanceEmblem size={148} className="home__emblem" />
        <h1 id="home-title" className="home__title">
          The Watchmaker's Journal
        </h1>
        <p className="home__tagline">
          « Chaque montre raconte une histoire. À vous de découvrir ce qui la fait battre. »
        </p>
      </section>

      <Ornament />

      <section aria-labelledby="modules-title">
        <h2 id="modules-title" className="home__section-title">
          L’établi
        </h2>
        <ol className="entry-grid home__modules">
          {MODULES.map((m, i) => (
            <motion.li
              key={m.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 * i, duration: 0.3 }}
            >
              <EntryCard
                to={`/${m.path}`}
                marker={m.numeral}
                title={m.title}
                subtitle={m.tagline}
                meta={<PhaseBadge phase={m.featuresPhase} pendingLabel="Contenu" />}
              />
            </motion.li>
          ))}
        </ol>
      </section>

      <p className="home__note">
        Les six modules sont en place ; leurs contenus et simulations arrivent au fil des phases de développement. Vos
        données restent uniquement sur cet appareil.
      </p>
    </div>
  )
}
