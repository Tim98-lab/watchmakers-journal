import { useParams } from 'react-router'
import '../../components/editorial/editorial.css'
import { QuestionCard } from '../../components/editorial/QuestionCard'
import { BackLink } from '../../components/ui/BackLink'
import { PageHeader } from '../../components/ui/PageHeader'
import { StatusBadge } from '../../components/ui/PhaseBadge'
import { getParcours } from '../../data/parcours'
import { NotFoundPage } from '../../pages/NotFoundPage'
import { clearAnswers, evaluationKey, evaluationPrefix, recordAnswer, useAnswers } from '../../services/progress/answers'
import { levelResult, levelUnlocked } from '../../services/progress/derive'

const ROMAN = ['I', 'II', 'III'] as const

export function EvaluationPage() {
  const { parcoursId = '' } = useParams()
  const answers = useAnswers()
  const parcours = getParcours(parcoursId)
  if (!parcours) return <NotFoundPage />

  return (
    <article className="page" aria-labelledby="eval-title">
      <BackLink to={`/academie/${parcours.id}`} label={parcours.title} />
      <PageHeader
        titleId="eval-title"
        kicker={`Parcours ${parcours.numeral}`}
        title="Évaluation progressive"
        tagline="Deux bonnes réponses sur trois ouvrent le niveau suivant. Un niveau manqué peut être repris."
      />

      {parcours.evaluation.map((lvl) => {
        const open = levelUnlocked(parcours, lvl.level, answers)
        const r = levelResult(parcours, lvl.level, answers)
        const headingId = `niveau-${lvl.level}`
        return (
          <section key={lvl.level} className="section" aria-labelledby={headingId}>
            <h2 id={headingId} className="section-title">
              Niveau {ROMAN[lvl.level - 1]} · {lvl.title}
            </h2>
            {!open ? (
              <p className="notice">Réussissez le niveau précédent pour ouvrir celui-ci.</p>
            ) : (
              <>
                {lvl.questions.map((q, i) => {
                  const key = evaluationKey(parcours.id, lvl.level, q.id)
                  return (
                    <QuestionCard
                      key={q.id}
                      question={q}
                      number={i + 1}
                      selected={answers[key] ?? null}
                      onSelect={(c) => recordAnswer(key, c)}
                    />
                  )
                })}
                {r.complete && (
                  <div className="pager" role="status">
                    <StatusBadge tone={r.passed ? 'done' : 'accent'}>
                      {`${r.correct}/${r.total} · ${r.passed ? 'niveau réussi' : 'niveau non réussi'}`}
                    </StatusBadge>
                    {!r.passed && (
                      <button type="button" className="btn" onClick={() => clearAnswers(evaluationPrefix(parcours.id, lvl.level))}>
                        Reprendre le niveau
                      </button>
                    )}
                  </div>
                )}
              </>
            )}
          </section>
        )
      })}
    </article>
  )
}
