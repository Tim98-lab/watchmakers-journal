import { Link, useParams } from 'react-router'
import { BlockView } from '../../components/editorial/BlockView'
import { LinkList } from '../../components/editorial/LinkList'
import { QuestionCard } from '../../components/editorial/QuestionCard'
import { RichText } from '../../components/editorial/RichText'
import { ReferenceList } from '../../components/editorial/SourceList'
import { BackLink } from '../../components/ui/BackLink'
import { FavoriteButton } from '../../components/ui/FavoriteButton'
import { PageHeader } from '../../components/ui/PageHeader'
import { PaperCard } from '../../components/ui/PaperCard'
import { getLesson, getParcours } from '../../data/parcours'
import { NotFoundPage } from '../../pages/NotFoundPage'
import { lessonKey, recordAnswer, useAnswers } from '../../services/progress/answers'

export function LessonPage() {
  const { parcoursId = '', lessonId = '' } = useParams()
  const answers = useAnswers()
  const parcours = getParcours(parcoursId)
  const lesson = parcours && getLesson(parcours, lessonId)
  if (!parcours || !lesson) return <NotFoundPage />

  const index = parcours.lessons.indexOf(lesson)
  const prev = parcours.lessons[index - 1]
  const next = parcours.lessons[index + 1]
  const base = `/academie/${parcours.id}`

  return (
    <article className="page" aria-labelledby="lesson-title">
      <BackLink to={base} label={parcours.title} />
      <PageHeader
        titleId="lesson-title"
        kicker={`Parcours ${parcours.numeral} · ${lesson.kind === 'cas' ? 'Cas pratique' : `Leçon ${index + 1}`}`}
        title={lesson.title}
        tagline={lesson.summary}
      >
        <FavoriteButton kind="lecon" id={`${parcours.id}/${lesson.id}`} label={lesson.title} path={`${base}/${lesson.id}`} />
      </PageHeader>

      <BlockView blocks={lesson.blocks} />

      <div className="keypoints">
        <PaperCard title="Fiche de synthèse" titleId="synthese-title">
          <ul>
            {lesson.keyPoints.map((k) => (
              <li key={k}>
                <RichText text={k} />
              </li>
            ))}
          </ul>
        </PaperCard>
      </div>

      {lesson.exercise.length > 0 && (
        <section className="section" aria-labelledby="exercices-title">
          <h2 id="exercices-title" className="section-title">
            {lesson.kind === 'cas' ? 'Questions du cas' : 'Exercices'}
          </h2>
          <p className="section-intro">Une seule réponse par question ; la correction s’affiche aussitôt.</p>
          {lesson.exercise.map((q, i) => {
            const key = lessonKey(parcours.id, lesson.id, q.id)
            return (
              <QuestionCard key={q.id} question={q} number={i + 1} selected={answers[key] ?? null} onSelect={(c) => recordAnswer(key, c)} />
            )
          })}
        </section>
      )}

      {lesson.links && <LinkList links={lesson.links} />}

      {lesson.references.length > 0 && (
        <section className="section" aria-labelledby="refs-title">
          <h2 id="refs-title" className="section-title">
            Références
          </h2>
          <ReferenceList ids={lesson.references} />
        </section>
      )}

      <nav className="pager" aria-label="Leçons voisines">
        {prev ? (
          <Link className="btn" to={`${base}/${prev.id}`}>
            ‹ {prev.kind === 'cas' ? 'Cas pratique' : 'Leçon précédente'}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link className="btn" to={`${base}/${next.id}`}>
            {next.kind === 'cas' ? 'Cas pratique' : 'Leçon suivante'} ›
          </Link>
        ) : (
          <Link className="btn" to={`${base}/evaluation`}>
            Évaluation ›
          </Link>
        )}
      </nav>
    </article>
  )
}
