import { useParams } from 'react-router'
import { RichText } from '../../components/editorial/RichText'
import '../../components/editorial/editorial.css'
import { BackLink } from '../../components/ui/BackLink'
import { EntryCard, EntryGrid } from '../../components/ui/EntryCard'
import { PageHeader } from '../../components/ui/PageHeader'
import { StatusBadge } from '../../components/ui/PhaseBadge'
import { getParcours } from '../../data/parcours'
import { NotFoundPage } from '../../pages/NotFoundPage'
import { useAnswers } from '../../services/progress/answers'
import { lessonDone, levelResult, levelUnlocked } from '../../services/progress/derive'

export function ParcoursPage() {
  const { parcoursId = '' } = useParams()
  const parcours = getParcours(parcoursId)
  const answers = useAnswers()
  if (!parcours) return <NotFoundPage />

  return (
    <article className="page" aria-labelledby="parcours-title">
      <BackLink to="/academie" label="Académie" />
      <PageHeader titleId="parcours-title" kicker={`Parcours ${parcours.numeral}`} title={parcours.title} tagline={parcours.summary} />

      <div className="prose">
        <p>
          <RichText text={parcours.intro} />
        </p>
      </div>

      <section className="section" aria-labelledby="lecons-title">
        <h2 id="lecons-title" className="section-title">
          Leçons et cas pratique
        </h2>
        <EntryGrid label="Leçons">
          {parcours.lessons.map((l, i) => (
            <li key={l.id}>
              <EntryCard
                to={`/academie/${parcours.id}/${l.id}`}
                marker={l.kind === 'cas' ? 'Cas' : String(i + 1)}
                title={l.title}
                subtitle={l.summary}
                meta={lessonDone(parcours, l, answers) ? <StatusBadge tone="done">Exercices faits</StatusBadge> : undefined}
              />
            </li>
          ))}
        </EntryGrid>
      </section>

      <section className="section" aria-labelledby="evaluation-title">
        <h2 id="evaluation-title" className="section-title">
          Évaluation progressive
        </h2>
        <p className="section-intro">
          Trois niveaux de difficulté croissante. Chaque niveau réussi (au moins deux bonnes réponses sur trois) ouvre le
          suivant.
        </p>
        <EntryGrid label="Niveaux">
          {parcours.evaluation.map((lvl) => {
            const r = levelResult(parcours, lvl.level, answers)
            const open = levelUnlocked(parcours, lvl.level, answers)
            return (
              <li key={lvl.level}>
                <EntryCard
                  to={open ? `/academie/${parcours.id}/evaluation` : undefined}
                  muted={!open}
                  marker={['I', 'II', 'III'][lvl.level - 1]}
                  title={lvl.title}
                  meta={
                    !open ? (
                      <StatusBadge tone="muted">Verrouillé</StatusBadge>
                    ) : r.complete ? (
                      <StatusBadge tone={r.passed ? 'done' : 'accent'}>{`${r.correct}/${r.total} · ${r.passed ? 'réussi' : 'à reprendre'}`}</StatusBadge>
                    ) : (
                      <StatusBadge>Ouvert</StatusBadge>
                    )
                  }
                />
              </li>
            )
          })}
        </EntryGrid>
      </section>
    </article>
  )
}
