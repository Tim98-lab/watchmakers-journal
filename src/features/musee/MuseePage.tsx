import { EntryCard, EntryGrid } from '../../components/ui/EntryCard'
import { PageHeader } from '../../components/ui/PageHeader'
import { getModule } from '../../data/modules'
import { COLLECTION, MUSEUM_CATEGORIES, recordsInCategory } from '../../data/musee'

export function MuseePage() {
  const m = getModule('musee')

  return (
    <article className="page page--wide" aria-labelledby="musee-title">
      <PageHeader titleId="musee-title" icon="musee" kicker={`Module ${m.numeral}`} title={m.title} tagline={m.tagline} />

      <p className="section-intro">
        {COLLECTION.length} montres historiques en {MUSEUM_CATEGORIES.length} salles. Chaque information renvoie à ses
        sources ; un champ absent signifie qu’aucune source consultée ne l’établit. Les photographies proviennent de
        Wikimedia Commons, sous licence libre, avec leurs crédits.
      </p>

      {MUSEUM_CATEGORIES.map((c) => {
        const records = recordsInCategory(c.id)
        const titleId = `salle-${c.id}`
        return (
          <section key={c.id} className="section" aria-labelledby={titleId}>
            <h2 id={titleId} className="section-title">
              {c.title}
            </h2>
            <p className="section-intro">{c.description}</p>
            <EntryGrid label={c.title}>
              {records.map((r) => (
                <li key={r.id}>
                  <EntryCard to={`/musee/${r.id}`} marker={r.year} title={r.name} subtitle={r.manufacture.value} />
                </li>
              ))}
            </EntryGrid>
          </section>
        )
      })}
    </article>
  )
}
