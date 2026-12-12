import { EntryCard, EntryGrid } from '../../components/ui/EntryCard'
import { PageHeader } from '../../components/ui/PageHeader'
import { INVESTIGATIONS } from '../../data/chroniques'
import { getModule } from '../../data/modules'
import { NatureBadge } from './NatureBadge'

export function ChroniquesPage() {
  const m = getModule('chroniques')

  return (
    <article className="page page--wide" aria-labelledby="chroniques-title">
      <PageHeader titleId="chroniques-title" icon="chroniques" kicker={`Module ${m.numeral}`} title={m.title} tagline={m.tagline} />

      <section aria-labelledby="enquetes-title">
        <h2 id="enquetes-title" className="section-title">
          Les enquêtes
        </h2>
        <p className="section-intro">
          Chaque enquête distingue les faits historiques documentés des éléments de fiction ajoutés pour le scénario.
        </p>
        <EntryGrid label="Enquêtes">
          {INVESTIGATIONS.map((e) => (
            <li key={e.id}>
              <EntryCard
                to={`/chroniques/${e.id}`}
                marker={String(e.number)}
                title={e.title}
                subtitle={`${e.subtitle} · ${e.period}`}
                meta={<NatureBadge nature={e.nature} />}
              />
            </li>
          ))}
        </EntryGrid>
      </section>
    </article>
  )
}
