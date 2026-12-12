import { EntryCard, EntryGrid } from '../../components/ui/EntryCard'
import { PageHeader } from '../../components/ui/PageHeader'
import { StatusBadge } from '../../components/ui/PhaseBadge'
import { getModule } from '../../data/modules'
import { PARCOURS } from '../../data/parcours'
import { useAnswers } from '../../services/progress/answers'
import { parcoursProgress } from '../../services/progress/derive'

export function AcademiePage() {
  const m = getModule('academie')
  const answers = useAnswers()

  return (
    <article className="page page--wide" aria-labelledby="academie-title">
      <PageHeader titleId="academie-title" icon="academie" kicker={`Module ${m.numeral}`} title={m.title} tagline={m.tagline} />

      <section aria-labelledby="parcours-title">
        <h2 id="parcours-title" className="section-title">
          Les parcours
        </h2>
        <p className="section-intro">
          Conçus pour des passionnés déjà avertis : chaque parcours réunit des leçons, un cas pratique et une évaluation en
          trois niveaux. L’ordre proposé est conseillé, non imposé.
        </p>
        <EntryGrid label="Parcours">
          {PARCOURS.map((p) => {
            const pr = parcoursProgress(p, answers)
            return (
              <li key={p.id}>
                <EntryCard
                  to={`/academie/${p.id}`}
                  marker={p.numeral}
                  title={p.title}
                  subtitle={p.summary}
                  meta={
                    <StatusBadge tone={pr.levelsPassed === pr.levelsTotal ? 'done' : 'default'}>
                      {`${pr.lessonsDone}/${pr.lessonsTotal} leçons · ${pr.levelsPassed}/${pr.levelsTotal} niveaux`}
                    </StatusBadge>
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
