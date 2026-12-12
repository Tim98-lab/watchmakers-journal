import { EntryCard, EntryGrid } from '../../components/ui/EntryCard'
import { PageHeader } from '../../components/ui/PageHeader'
import { PaperCard } from '../../components/ui/PaperCard'
import { PhaseBadge, StatusBadge } from '../../components/ui/PhaseBadge'
import { getModule } from '../../data/modules'
import { MUSEUM_CATEGORIES, MUSEUM_RECORD_FIELDS, MUSEUM_TARGET_COUNT } from '../../data/musee'

export function MuseePage() {
  const m = getModule('musee')

  return (
    <article className="page page--wide" aria-labelledby="musee-title">
      <PageHeader titleId="musee-title" icon="musee" kicker={`Module ${m.numeral}`} title={m.title} tagline={m.tagline}>
        <PhaseBadge phase={m.featuresPhase} pendingLabel="Collection" />
      </PageHeader>

      <section aria-labelledby="salles-title">
        <h2 id="salles-title" className="section-title">
          Les salles
        </h2>
        <p className="section-intro">
          {MUSEUM_TARGET_COUNT} montres historiques réparties en {MUSEUM_CATEGORIES.length} salles. Les fiches sont
          documentées une à une, à partir de sources vérifiables : aucune référence ni caractéristique n’est inventée.
        </p>
        <EntryGrid label="Salles du musée">
          {MUSEUM_CATEGORIES.map((c) => (
            <li key={c.id}>
              <EntryCard
                title={c.title}
                subtitle={c.description}
                muted
                meta={<StatusBadge tone="muted">0 fiche</StatusBadge>}
              />
            </li>
          ))}
        </EntryGrid>
      </section>

      <PaperCard title="Contenu de chaque fiche" titleId="fiche-title">
        <ul>
          {MUSEUM_RECORD_FIELDS.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <p className="paper-card__note">Chaque information n’est affichée que lorsqu’elle est disponible et sourcée.</p>
      </PaperCard>
    </article>
  )
}
