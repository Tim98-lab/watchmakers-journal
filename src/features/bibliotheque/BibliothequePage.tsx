import { EntryCard, EntryGrid } from '../../components/ui/EntryCard'
import { PageHeader } from '../../components/ui/PageHeader'
import { PaperCard } from '../../components/ui/PaperCard'
import { PhaseBadge } from '../../components/ui/PhaseBadge'
import { LIBRARY_DOCUMENTS, LIBRARY_FEATURES } from '../../data/bibliotheque'
import { getModule } from '../../data/modules'
import { RightsBadge } from './RightsBadge'

export function BibliothequePage() {
  const m = getModule('bibliotheque')

  return (
    <article className="page page--wide" aria-labelledby="biblio-title">
      <PageHeader titleId="biblio-title" icon="bibliotheque" kicker={`Module ${m.numeral}`} title={m.title} tagline={m.tagline}>
        <PhaseBadge phase={m.featuresPhase} pendingLabel="Lecteur PDF" />
      </PageHeader>

      <section aria-labelledby="ouvrages-title">
        <h2 id="ouvrages-title" className="section-title">
          Ouvrages de référence
        </h2>
        <p className="section-intro">
          Aucun fichier n’est intégré tant que les conditions de réutilisation de sa numérisation n’ont pas été vérifiées.
        </p>
        <EntryGrid label="Ouvrages">
          {LIBRARY_DOCUMENTS.map((d) => (
            <li key={d.id}>
              <EntryCard
                to={`/bibliotheque/${d.id}`}
                title={d.title}
                subtitle={`${d.author}, ${d.year}`}
                meta={<RightsBadge status={d.rights} />}
              />
            </li>
          ))}
        </EntryGrid>
      </section>

      <PaperCard title="Le lecteur" titleId="lecteur-title">
        <ul>
          {LIBRARY_FEATURES.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </PaperCard>
    </article>
  )
}
