import { useParams } from 'react-router'
import { BackLink } from '../../components/ui/BackLink'
import { PageHeader } from '../../components/ui/PageHeader'
import { PaperCard } from '../../components/ui/PaperCard'
import { PhaseBadge } from '../../components/ui/PhaseBadge'
import { INVESTIGATION_ELEMENTS, getInvestigation } from '../../data/chroniques'
import { getModule } from '../../data/modules'
import { NotFoundPage } from '../../pages/NotFoundPage'
import { NatureBadge } from './NatureBadge'

export function EnquetePage() {
  const { enqueteId = '' } = useParams()
  const enquete = getInvestigation(enqueteId)
  if (!enquete) return <NotFoundPage />

  const phase = getModule('chroniques').featuresPhase

  return (
    <article className="page" aria-labelledby="enquete-title">
      <BackLink to="/chroniques" label="Chroniques" />
      <PageHeader
        titleId="enquete-title"
        kicker={`Enquête ${enquete.number}`}
        title={enquete.title}
        tagline={enquete.subtitle}
      >
        <NatureBadge nature={enquete.nature} />
      </PageHeader>

      <PaperCard title="Dossier" titleId="dossier-title">
        <dl className="facts">
          <dt>Époque</dt>
          <dd>{enquete.period}</dd>
          <dt>Lieu</dt>
          <dd>{enquete.place}</dd>
          <dt>Objet</dt>
          <dd>{enquete.subject}</dd>
          <dt>Question</dt>
          <dd>{enquete.question}</dd>
        </dl>
        {enquete.nature === 'fiction' && (
          <p className="paper-card__note">
            Scénario fictif à vocation pédagogique ; les opérations techniques resteront fondées sur des principes
            horlogers documentés.
          </p>
        )}
      </PaperCard>

      <section className="section" aria-labelledby="deroule-title">
        <h2 id="deroule-title" className="section-title">
          Déroulé de l’enquête
        </h2>
        <ul className="step-list">
          {INVESTIGATION_ELEMENTS.map((el) => (
            <li key={el}>
              <span className="step-list__title">{el}</span>
              <PhaseBadge phase={phase} />
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}
