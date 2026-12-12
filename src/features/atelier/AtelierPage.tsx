import { EntryCard, EntryGrid } from '../../components/ui/EntryCard'
import { PageHeader } from '../../components/ui/PageHeader'
import { StatusBadge } from '../../components/ui/PhaseBadge'
import { StepList } from '../../components/ui/StepList'
import { CALIBRES, CALIBRE_STATUS_LABEL, WORKSHOP_STEPS, getCalibreStatus } from '../../data/calibres'
import { getModule } from '../../data/modules'

const WINDING_LABEL = { manuel: 'Remontage manuel', automatique: 'Remontage automatique' } as const

export function AtelierPage() {
  const m = getModule('atelier')

  return (
    <article className="page page--wide" aria-labelledby="atelier-title">
      <PageHeader titleId="atelier-title" icon="atelier" kicker={`Module ${m.numeral}`} title={m.title} tagline={m.tagline} />

      <section aria-labelledby="calibres-title">
        <h2 id="calibres-title" className="section-title">
          Catalogue des calibres
        </h2>
        <p className="section-intro">
          Les calibres s’ouvrent un par un : chacun n’est développé qu’une fois le précédent validé.
        </p>
        <EntryGrid label="Calibres">
          {CALIBRES.map((c, i) => {
            const status = getCalibreStatus(c)
            return (
              <li key={c.id}>
                <EntryCard
                  to={`/atelier/calibres/${c.id}`}
                  marker={String(i + 1)}
                  title={c.name}
                  subtitle={WINDING_LABEL[c.winding]}
                  muted={status === 'verrouille'}
                  meta={
                    <StatusBadge tone={status === 'verrouille' ? 'muted' : 'default'}>
                      {CALIBRE_STATUS_LABEL[status]}
                    </StatusBadge>
                  }
                />
              </li>
            )
          })}
        </EntryGrid>
      </section>

      <section className="section" aria-labelledby="etapes-title">
        <h2 id="etapes-title" className="section-title">
          Travaux à l’établi
        </h2>
        <p className="section-intro">
          Chaque calibre se travaille selon les mêmes étapes. Le moteur de simulation reste indépendant de l’affichage 3D.
        </p>
        <StepList items={WORKSHOP_STEPS} />
      </section>
    </article>
  )
}
