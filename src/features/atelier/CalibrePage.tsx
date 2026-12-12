import { useParams } from 'react-router'
import { BackLink } from '../../components/ui/BackLink'
import { PageHeader } from '../../components/ui/PageHeader'
import { PaperCard } from '../../components/ui/PaperCard'
import { StatusBadge } from '../../components/ui/PhaseBadge'
import { StepList } from '../../components/ui/StepList'
import { CALIBRE_STATUS_LABEL, WORKSHOP_STEPS, getCalibre, getCalibreStatus } from '../../data/calibres'
import { NotFoundPage } from '../../pages/NotFoundPage'
import { getMovement } from '../../simulation/movements'
import { MovementNomenclature } from './movement/MovementNomenclature'

/** Étapes livrées dès qu'un calibre est documenté : la nomenclature (identification). */
const DOCUMENTED_STEPS: ReadonlySet<string> = new Set(['identification'])

export function CalibrePage() {
  const { calibreId = '' } = useParams()
  const calibre = getCalibre(calibreId)
  if (!calibre) return <NotFoundPage />
  const movement = getMovement(calibre.id)

  const status = getCalibreStatus(calibre)
  const prerequisite = calibre.prerequisite ? getCalibre(calibre.prerequisite) : undefined

  return (
    <article className="page" aria-labelledby="calibre-title">
      <BackLink to="/atelier" label="Atelier" />
      <PageHeader titleId="calibre-title" kicker="Calibre" title={calibre.name} tagline={calibre.maker}>
        <StatusBadge tone={status === 'verrouille' ? 'muted' : 'default'}>{CALIBRE_STATUS_LABEL[status]}</StatusBadge>
      </PageHeader>

      <PaperCard title="Fiche du calibre" titleId="fiche-title">
        <dl className="facts">
          <dt>Remontage</dt>
          <dd>{calibre.winding === 'manuel' ? 'Manuel' : 'Automatique'}</dd>
          <dt>Intérêt</dt>
          <dd>{calibre.focus}</dd>
          <dt>Modélisation</dt>
          <dd>Prévue en phase {calibre.modelingPhase}</dd>
        </dl>
        {!movement && (
          <p className="paper-card__note">
            Les caractéristiques techniques (fréquence, réserve de marche, nombre de rubis…) seront ajoutées avec leurs
            sources lors de la documentation du calibre.
          </p>
        )}
      </PaperCard>

      {status === 'verrouille' && prerequisite && (
        <p className="notice">
          Ce calibre sera ouvert lorsque la simulation du {prerequisite.name} aura été validée.
        </p>
      )}

      <section className="section" aria-labelledby="travaux-title">
        <h2 id="travaux-title" className="section-title">
          Travaux prévus
        </h2>
        <StepList items={WORKSHOP_STEPS} available={movement ? DOCUMENTED_STEPS : undefined} />
      </section>

      {movement && <MovementNomenclature movement={movement} />}
    </article>
  )
}
