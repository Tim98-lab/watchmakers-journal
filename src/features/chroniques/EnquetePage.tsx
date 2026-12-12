import { Link, useParams } from 'react-router'
import { BlockView } from '../../components/editorial/BlockView'
import { LicensedImage } from '../../components/editorial/LicensedImage'
import { LinkList } from '../../components/editorial/LinkList'
import { QuestionCard } from '../../components/editorial/QuestionCard'
import { RichText } from '../../components/editorial/RichText'
import { SourceList } from '../../components/editorial/SourceList'
import { BackLink } from '../../components/ui/BackLink'
import { FavoriteButton } from '../../components/ui/FavoriteButton'
import { PageHeader } from '../../components/ui/PageHeader'
import { PaperCard } from '../../components/ui/PaperCard'
import { StatusBadge } from '../../components/ui/PhaseBadge'
import { DOCUMENT_NATURE_LABEL, STEP_KIND_LABEL, getInvestigation } from '../../data/chroniques'
import { NotFoundPage } from '../../pages/NotFoundPage'
import { clearAnswers, investigationKey, investigationPrefix, recordAnswer, useAnswers } from '../../services/progress/answers'
import { investigationDone, openSteps } from '../../services/progress/derive'
import type { InvestigationDocument } from '../../types/content'
import { hasAdventure } from './investigations'
import { NatureBadge } from './NatureBadge'
import './enquete.css'

function DocumentViewer({ doc }: { doc: InvestigationDocument }) {
  return (
    <details className="dossier-doc">
      <summary>
        <span className="dossier-doc__nature mono">{DOCUMENT_NATURE_LABEL[doc.nature]}</span>
        <span className="dossier-doc__title">{doc.title}</span>
        {doc.date && <span className="dossier-doc__date mono">{doc.date}</span>}
      </summary>
      <div className="dossier-doc__body">
        <p>
          <RichText text={doc.description} />
        </p>
        {doc.image && <LicensedImage image={doc.image} />}
        {doc.content && <BlockView blocks={doc.content} />}
      </div>
    </details>
  )
}

export function EnquetePage() {
  const { enqueteId = '' } = useParams()
  const answers = useAnswers()
  const enquete = getInvestigation(enqueteId)
  if (!enquete) return <NotFoundPage />

  const open = openSteps(enquete, answers)
  const done = investigationDone(enquete, answers)
  const docs = new Map(enquete.documents.map((d) => [d.id, d]))
  const started = enquete.steps.some((s) => answers[investigationKey(enquete.id, s.id)] !== undefined)

  return (
    <article className="page" aria-labelledby="enquete-title">
      <BackLink to="/chroniques" label="Chroniques" />
      <PageHeader titleId="enquete-title" kicker={`Enquête ${enquete.number}`} title={enquete.title} tagline={enquete.subtitle}>
        <NatureBadge nature={enquete.nature} />
        <div>
          <FavoriteButton kind="chronique" id={enquete.id} label={enquete.title} path={`/chroniques/${enquete.id}`} />
        </div>
      </PageHeader>

      {hasAdventure(enquete.id) && (
        <PaperCard title="L’aventure" titleId="aventure-title">
          <p>
            Explorez les lieux, interrogez les personnages, examinez les objets et résolvez les énigmes. Version de démonstration : seul le
            premier chapitre est jouable ; le dossier ci-dessous reste disponible.
          </p>
          <Link to={`/chroniques/${enquete.id}/aventure`} className="btn">
            Jouer le chapitre 1
          </Link>
        </PaperCard>
      )}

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
        <p className="paper-card__note">
          <RichText text={enquete.framing} />
        </p>
      </PaperCard>

      <section className="section" aria-labelledby="personnages-title">
        <h2 id="personnages-title" className="section-title">
          Personnages
        </h2>
        <ul className="characters">
          {enquete.characters.map((c) => (
            <li key={c.name}>
              <p className="characters__name">
                {c.name}
                {c.dates && <span className="mono"> · {c.dates}</span>}
              </p>
              <p className="characters__role">
                <RichText text={c.role} />
              </p>
              <StatusBadge tone={c.nature === 'fiction' ? 'accent' : 'default'}>
                {c.nature === 'fiction' ? 'Personnage inventé' : 'Personnage historique'}
              </StatusBadge>
            </li>
          ))}
        </ul>
      </section>

      <ol className="steps" aria-label="Étapes de l’enquête">
        {enquete.steps.slice(0, open).map((step, i) => {
          const key = investigationKey(enquete.id, step.id)
          return (
            <li key={step.id} className="steps__item">
              <p className="steps__kind mono">
                Étape {i + 1} · {STEP_KIND_LABEL[step.kind]}
              </p>
              <h2 className="steps__title">{step.title}</h2>
              <BlockView blocks={step.blocks} />
              {step.documents && step.documents.length > 0 && (
                <div className="steps__docs">
                  <p className="steps__docs-title mono">Pièces à examiner</p>
                  {step.documents.map((id) => {
                    const doc = docs.get(id)
                    return doc ? <DocumentViewer key={id} doc={doc} /> : null
                  })}
                </div>
              )}
              {step.question && (
                <QuestionCard question={step.question} selected={answers[key] ?? null} onSelect={(c) => recordAnswer(key, c)} />
              )}
              {step.links && <LinkList links={step.links} title="Renvois" />}
            </li>
          )
        })}
      </ol>

      {!done && <p className="notice">Répondez à la question de l’étape pour poursuivre l’enquête.</p>}

      {done && (
        <section className="section" aria-labelledby="conclusion-title">
          <h2 id="conclusion-title" className="section-title">
            Conclusion
          </h2>
          <BlockView blocks={enquete.conclusion} />
        </section>
      )}

      <section className="section" aria-labelledby="dossier-complet-title">
        <h2 id="dossier-complet-title" className="section-title">
          Dossier documentaire
        </h2>
        {enquete.documents.map((d) => (
          <DocumentViewer key={d.id} doc={d} />
        ))}
      </section>

      <section className="section" aria-labelledby="sources-title">
        <h2 id="sources-title" className="section-title">
          Sources
        </h2>
        <SourceList sources={enquete.sources} />
      </section>

      {started && (
        <div className="pager">
          <button type="button" className="btn" onClick={() => clearAnswers(investigationPrefix(enquete.id))}>
            Recommencer l’enquête
          </button>
        </div>
      )}
    </article>
  )
}
