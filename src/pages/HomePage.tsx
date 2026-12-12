import { motion } from 'framer-motion'
import { Link } from 'react-router'
import { BalanceEmblem } from '../components/emblem/BalanceEmblem'
import { Ornament } from '../components/ornament/Ornament'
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
          L'établi
        </h2>
        <ol className="home__modules">
          {MODULES.map((m, i) => (
            <motion.li
              key={m.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * i, duration: 0.35 }}
            >
              <Link to={`/${m.path}`} className="module-card">
                <span className="module-card__numeral" aria-hidden="true">
                  {m.numeral}
                </span>
                <span className="module-card__body">
                  <span className="module-card__title">{m.title}</span>
                  <span className="module-card__tagline">{m.tagline}</span>
                </span>
                <span className="module-card__status mono">En préparation</span>
              </Link>
            </motion.li>
          ))}
        </ol>
      </section>

      <p className="home__note">
        Version de fondation. Les modules ouvrent leurs portes au fil des phases de développement.
        Vos données restent uniquement sur cet appareil.
      </p>
    </div>
  )
}
