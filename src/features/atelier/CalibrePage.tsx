import { Suspense, lazy, useEffect } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { BackLink } from '../../components/ui/BackLink'
import { PageHeader } from '../../components/ui/PageHeader'
import { PaperCard } from '../../components/ui/PaperCard'
import { StatusBadge } from '../../components/ui/PhaseBadge'
import { StepList } from '../../components/ui/StepList'
import { CALIBRE_STATUS_LABEL, WORKSHOP_STEPS, getCalibre, getCalibreStatus } from '../../data/calibres'
import { NotFoundPage } from '../../pages/NotFoundPage'
import { recordStudy } from '../../services/storage/repositories'
import { getAssemblyStages } from '../../simulation/assembly/stages'
import { getIntervention, getMovement } from '../../simulation/movements'
import { componentAnchorId } from './movement/anchors'
import { MovementNomenclature } from './movement/MovementNomenclature'
import { AssemblyCta } from './montage/AssemblyCta'
import { getMovementLayout } from './viewer/layout'

/** Three.js n'est chargé que lorsqu'une vue 3D est affichée. */
const MovementViewer = lazy(() => import('./viewer/MovementViewer'))

/** Étapes livrées avec le moteur d'intervention. */
const INTERVENTION_STEPS = ['demontage', 'nettoyage', 'lubrification', 'remontage', 'diagnostic', 'chronocomparateur']

/** Ouvre la fiche d'un composant dans la nomenclature et la fait défiler à l'écran. */
function openComponentSheet(componentId: string) {
  const el = document.getElementById(componentAnchorId(componentId))
  if (!(el instanceof HTMLDetailsElement)) return
  el.open = true
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
  el.querySelector('summary')?.focus({ preventScroll: true })
}

export function CalibrePage() {
  const { calibreId = '' } = useParams()
  const [params] = useSearchParams()
  const piece = params.get('piece')
  // Renvoi depuis l'Académie (?piece=…) : ouvre la fiche du composant une fois la page affichée.
  useEffect(() => {
    if (!piece) return
    const frame = requestAnimationFrame(() => openComponentSheet(piece))
    return () => cancelAnimationFrame(frame)
  }, [piece])
  // Journal : calibres étudiés.
  useEffect(() => {
    if (getMovement(calibreId)) recordStudy(calibreId).catch(() => undefined)
  }, [calibreId])
  const calibre = getCalibre(calibreId)
  if (!calibre) return <NotFoundPage />
  const movement = getMovement(calibre.id)
  const layout = movement ? getMovementLayout(movement.id) : undefined
  const intervention = movement && layout ? getIntervention(movement.id) : undefined

  const stages = layout ? getAssemblyStages(calibre.id) : undefined

  const status = getCalibreStatus(calibre)
  const prerequisite = calibre.prerequisite ? getCalibre(calibre.prerequisite) : undefined
  // Étapes déjà livrées pour ce calibre : nomenclature, puis vue 3D.
  const available = new Set<string>([
    ...(movement ? ['identification'] : []),
    ...(layout ? ['visualisation'] : []),
    ...(stages ? ['montage'] : []),
    ...(intervention ? INTERVENTION_STEPS : []),
  ])

  return (
    <article className="page" aria-labelledby="calibre-title">
      <BackLink to="/atelier" label="Atelier" />
      <PageHeader titleId="calibre-title" kicker="Calibre" title={calibre.name} tagline={calibre.maker}>
        <StatusBadge tone={status === 'verrouille' ? 'muted' : 'default'}>{CALIBRE_STATUS_LABEL[status]}</StatusBadge>
      </PageHeader>

      {movement && layout && (
        <section className="section" aria-labelledby="vue-3d-title">
          <h2 id="vue-3d-title" className="section-title">
            Sur l’établi
          </h2>
          <Suspense fallback={<div className="viewer__loading">Préparation du mouvement…</div>}>
            <MovementViewer movement={movement} layout={layout} onOpenSheet={openComponentSheet} />
          </Suspense>
          {stages && <AssemblyCta calibreId={calibre.id} stages={stages} />}
          {intervention && (
            <div className="calibre__cta">
              <p>
                Démontage, nettoyage, inspection, lubrification, remontage, réglage et chronocomparateur, sur{' '}
                {intervention.scenarios.length} cas d’atelier.
              </p>
              <Link to={`/atelier/calibres/${calibre.id}/intervention`} className="calibre__cta-link">
                Commencer une intervention
              </Link>
            </div>
          )}
        </section>
      )}

      <PaperCard title="Fiche du calibre" titleId="fiche-title">
        <dl className="facts">
          <dt>Remontage</dt>
          <dd>{calibre.winding === 'manuel' ? 'Manuel' : 'Automatique'}</dd>
          <dt>Intérêt</dt>
          <dd>{calibre.focus}</dd>
          <dt>Modélisation</dt>
          <dd>{layout ? 'Vue 3D disponible' : `Prévue en phase ${calibre.modelingPhase}`}</dd>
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
        <StepList items={WORKSHOP_STEPS} available={available} />
      </section>

      {movement && <MovementNomenclature movement={movement} />}
    </article>
  )
}
