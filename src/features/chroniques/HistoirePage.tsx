import { useParams } from 'react-router'
import { BlockView } from '../../components/editorial/BlockView'
import { LicensedImage } from '../../components/editorial/LicensedImage'
import { LinkList } from '../../components/editorial/LinkList'
import { QuestionCard } from '../../components/editorial/QuestionCard'
import { RichText } from '../../components/editorial/RichText'
import { SourceList } from '../../components/editorial/SourceList'
import { BackLink } from '../../components/ui/BackLink'
import { DOCUMENT_NATURE_LABEL, getInvestigation } from '../../data/chroniques'
import { NotFoundPage } from '../../pages/NotFoundPage'
import { clearAnswers, investigationKey, investigationPrefix, recordAnswer, useAnswers } from '../../services/progress/answers'
import { investigationDone, openSteps } from '../../services/progress/derive'
import type { InvestigationDocument } from '../../types/content'
import './enquete.css'

/** Pièce d'archive montrée dans le récit, image visible d'emblée. */
function DocumentFigure({ doc }: { doc: InvestigationDocument }) {
  return (
    <div className="histoire-doc">
      <p className="histoire-doc__head">
        <span className="mono">
          {DOCUMENT_NATURE_LABEL[doc.nature]}
          {doc.date && ` · ${doc.date}`}
        </span>
        <strong>{doc.title}</strong>
      </p>
      {doc.image && <LicensedImage image={doc.image} />}
      {doc.content && <BlockView blocks={doc.content} />}
      {!doc.image && !doc.content && (
        <p>
          <RichText text={doc.description} />
        </p>
      )}
    </div>
  )
}

/**
 * Le récit historique d'une enquête, en frise : les protagonistes, puis chaque étape
 * avec ses documents d'époque et sa question. Les sources sont repliées en fin de page.
 */
export function HistoirePage() {
  const { enqueteId = '' } = useParams()
  const answers = useAnswers()
  const enquete = getInvestigation(enqueteId)
  if (!enquete) return <NotFoundPage />

  const open = openSteps(enquete, answers)
  const done = investigationDone(enquete, answers)
  const docs = new Map(enquete.documents.map((d) => [d.id, d]))
  const shown = new Set(enquete.steps.flatMap((s) => s.documents ?? []))
  const others = enquete.documents.filter((d) => !shown.has(d.id))
  const started = enquete.steps.some((s) => answers[investigationKey(enquete.id, s.id)] !== undefined)

  return (
    <article className="page histoire" aria-labelledby="histoire-title">
      <BackLink to={`/chroniques/${enquete.id}`} label={enquete.title} />
      <header className="histoire__head">
        <p className="histoire__kicker mono">L’histoire vraie · {enquete.period}</p>
        <h1 id="histoire-title" className="histoire__title">
          {enquete.title}
        </h1>
        <details className="histoire__truth">
          <summary>Vrai ou inventé ?</summary>
          <p>
            <RichText text={enquete.framing} />
          </p>
        </details>
      </header>

      <section aria-labelledby="protagonistes-title">
        <h2 id="protagonistes-title" className="histoire__section">
          Les protagonistes
        </h2>
        <ul className="cast">
          {enquete.characters.map((c) => (
            <li key={c.name} className={c.nature === 'fiction' ? 'cast__card cast__card--fiction' : 'cast__card'}>
              <span className="cast__initial" aria-hidden="true">
                {c.name.replace(/^(Le |La |Lord |Sir )/, '').charAt(0)}
              </span>
              <strong className="cast__name">{c.name}</strong>
              {c.dates && <span className="cast__dates mono">{c.dates}</span>}
              <span className="cast__role">
                <RichText text={c.role} />
              </span>
              {c.nature === 'fiction' && <span className="cast__tag mono">inventé</span>}
            </li>
          ))}
        </ul>
      </section>

      <ol className="frise" aria-label="Le récit, étape par étape">
        {enquete.steps.slice(0, open).map((step, i) => {
          const key = investigationKey(enquete.id, step.id)
          return (
            <li key={step.id} className="frise__step">
              <span className="frise__num mono" aria-hidden="true">
                {i + 1}
              </span>
              <h2 className="frise__title">{step.title}</h2>
              <BlockView blocks={step.blocks} />
              {step.documents?.map((id) => {
                const doc = docs.get(id)
                return doc ? <DocumentFigure key={id} doc={doc} /> : null
              })}
              {step.question && (
                <div className="frise__quiz">
                  <p className="frise__quiz-label mono">Testez-vous</p>
                  <QuestionCard question={step.question} selected={answers[key] ?? null} onSelect={(c) => recordAnswer(key, c)} />
                </div>
              )}
              {step.links && <LinkList links={step.links} title="Pour aller plus loin" />}
            </li>
          )
        })}
      </ol>

      {!done && (
        <p className="frise__next">
          Répondez à la question pour découvrir la suite ({open}/{enquete.steps.length}).
        </p>
      )}

      {done && (
        <section className="frise__end" aria-labelledby="epilogue-title">
          <h2 id="epilogue-title" className="histoire__section">
            Épilogue
          </h2>
          <BlockView blocks={enquete.conclusion} />
        </section>
      )}

      {others.length > 0 && (
        <section aria-labelledby="pieces-title">
          <h2 id="pieces-title" className="histoire__section">
            Autres pièces du dossier
          </h2>
          {others.map((d) => (
            <DocumentFigure key={d.id} doc={d} />
          ))}
        </section>
      )}

      <details className="histoire__sources">
        <summary>Sources ({enquete.sources.length})</summary>
        <SourceList sources={enquete.sources} />
      </details>

      {started && (
        <div className="pager">
          <button type="button" className="btn" onClick={() => clearAnswers(investigationPrefix(enquete.id))}>
            Recommencer les questions
          </button>
        </div>
      )}
    </article>
  )
}
