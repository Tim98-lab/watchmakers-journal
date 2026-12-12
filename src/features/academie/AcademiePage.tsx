import { EntryCard, EntryGrid } from '../../components/ui/EntryCard'
import { PageHeader } from '../../components/ui/PageHeader'
import { PhaseBadge } from '../../components/ui/PhaseBadge'
import { getModule } from '../../data/modules'
import { PARCOURS } from '../../data/parcours'

export function AcademiePage() {
  const m = getModule('academie')

  return (
    <article className="page page--wide" aria-labelledby="academie-title">
      <PageHeader titleId="academie-title" icon="academie" kicker={`Module ${m.numeral}`} title={m.title} tagline={m.tagline} />

      <section aria-labelledby="parcours-title">
        <h2 id="parcours-title" className="section-title">
          Les parcours
        </h2>
        <p className="section-intro">
          Conçus pour des passionnés déjà avertis : chaque parcours approfondit un domaine de la mécanique horlogère.
        </p>
        <EntryGrid label="Parcours">
          {PARCOURS.map((p) => (
            <li key={p.id}>
              <EntryCard
                to={`/academie/${p.id}`}
                marker={p.numeral}
                title={p.title}
                subtitle={p.summary}
                meta={<PhaseBadge phase={m.featuresPhase} pendingLabel="Leçons" />}
              />
            </li>
          ))}
        </EntryGrid>
      </section>
    </article>
  )
}
