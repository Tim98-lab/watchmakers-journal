import { useParams } from 'react-router'
import { BackLink } from '../../components/ui/BackLink'
import { PageHeader } from '../../components/ui/PageHeader'
import { PaperCard } from '../../components/ui/PaperCard'
import { PhaseBadge } from '../../components/ui/PhaseBadge'
import { getModule } from '../../data/modules'
import { PARCOURS_CONTENT_TYPES, getParcours } from '../../data/parcours'
import { NotFoundPage } from '../../pages/NotFoundPage'

export function ParcoursPage() {
  const { parcoursId = '' } = useParams()
  const parcours = getParcours(parcoursId)
  if (!parcours) return <NotFoundPage />

  const phase = getModule('academie').featuresPhase

  return (
    <article className="page" aria-labelledby="parcours-title">
      <BackLink to="/academie" label="Académie" />
      <PageHeader
        titleId="parcours-title"
        kicker={`Parcours ${parcours.numeral}`}
        title={parcours.title}
        tagline={parcours.summary}
      />

      <PaperCard title="Notions abordées" titleId="notions-title">
        <ul>
          {parcours.topics.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </PaperCard>

      <section className="section" aria-labelledby="contenus-title">
        <h2 id="contenus-title" className="section-title">
          Contenus du parcours
        </h2>
        <ul className="step-list">
          {PARCOURS_CONTENT_TYPES.map((c) => (
            <li key={c}>
              <span className="step-list__title">{c}</span>
              <PhaseBadge phase={phase} />
            </li>
          ))}
        </ul>
        <p className="notice">Les leçons ne sont pas encore rédigées : aucune n’est présentée comme disponible.</p>
      </section>
    </article>
  )
}
