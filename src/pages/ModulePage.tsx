import { Link } from 'react-router'
import { ModuleIcon } from '../components/navigation/ModuleIcon'
import { Ornament } from '../components/ornament/Ornament'
import { getModule } from '../data/modules'
import type { ModuleId } from '../types/module'
import './ModulePage.css'

interface ModulePageProps {
  moduleId: ModuleId
}

/**
 * Page d'attente d'un module : présente honnêtement son contenu prévu et la phase
 * de livraison, sans simuler de fonctionnalité. Remplacée module par module en phase 2.
 */
export function ModulePage({ moduleId }: ModulePageProps) {
  const m = getModule(moduleId)

  return (
    <article className="module-page" aria-labelledby="module-title">
      <header className="module-page__header">
        <span className="module-page__icon">
          <ModuleIcon id={m.id} size={40} />
        </span>
        <p className="module-page__ref mono">Module {m.numeral}</p>
        <h1 id="module-title">{m.title}</h1>
        <p className="module-page__tagline">{m.tagline}</p>
      </header>

      <p>{m.description}</p>

      <section className="module-page__plan" aria-labelledby="plan-title">
        <h2 id="plan-title" className="module-page__plan-title">
          Au programme
        </h2>
        <ul>
          {m.plannedFeatures.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </section>

      <dl className="module-page__status mono">
        <div>
          <dt>Interface</dt>
          <dd>phase {m.interfacePhase}</dd>
        </div>
        <div>
          <dt>Fonctionnalités</dt>
          <dd>phase {m.featuresPhase}</dd>
        </div>
      </dl>
      <p className="module-page__notice">
        Ce module n'est pas encore disponible : rien n'est simulé sur cette page.
      </p>

      <Ornament />

      <p className="module-page__back">
        <Link to="/" className="btn">
          Retour à l'accueil
        </Link>
      </p>
    </article>
  )
}
