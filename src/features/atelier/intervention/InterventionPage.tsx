import { useEffect, useState } from 'react'
import { useParams, useSearchParams } from 'react-router'
import { BackLink } from '../../../components/ui/BackLink'
import { EntryCard, EntryGrid } from '../../../components/ui/EntryCard'
import { PageHeader } from '../../../components/ui/PageHeader'
import { StatusBadge } from '../../../components/ui/PhaseBadge'
import { getCalibre } from '../../../data/calibres'
import { NotFoundPage } from '../../../pages/NotFoundPage'
import { getIntervention, getMovement } from '../../../simulation/movements'
import { getMovementLayout } from '../viewer/layout'
import { getIntervention as loadSavedIntervention, newId } from '../../../services/storage/repositories'
import { Workbench, type WorkbenchSession } from './Workbench'
import './intervention.css'

/** Intervention sur un calibre : choix d'un cas d'atelier, puis établi. */
export function InterventionPage() {
  const { calibreId = '' } = useParams()
  const [params] = useSearchParams()
  // Renvoi depuis l'Académie ou les Chroniques (?cas=…) : le cas est ouvert directement.
  const [scenarioId, setScenarioId] = useState<string | null>(() => params.get('cas'))
  const [session, setSession] = useState<WorkbenchSession>(() => ({ id: newId(), startedAt: Date.now(), finishedAt: null }))
  const resumeId = params.get('reprise')
  const [resumeError, setResumeError] = useState(false)

  // Reprise depuis le Journal (?reprise=…) : l'état sauvegardé est rechargé sur l'établi.
  useEffect(() => {
    if (!resumeId) return
    let cancelled = false
    loadSavedIntervention(resumeId).then(
      (record) => {
        if (cancelled) return
        if (!record) return setResumeError(true)
        setSession({ id: record.id, startedAt: record.startedAt, initialState: record.state, finishedAt: record.finishedAt })
        setScenarioId(record.scenarioId)
      },
      () => !cancelled && setResumeError(true),
    )
    return () => {
      cancelled = true
    }
  }, [resumeId])

  const startScenario = (id: string) => {
    setSession({ id: newId(), startedAt: Date.now(), finishedAt: null })
    setScenarioId(id)
  }
  const calibre = getCalibre(calibreId)
  const movement = calibre ? getMovement(calibre.id) : undefined
  const intervention = calibre ? getIntervention(calibre.id) : undefined
  const layout = movement ? getMovementLayout(movement.id) : undefined
  if (!calibre || !movement || !intervention || !layout) return <NotFoundPage />

  const scenario = intervention.scenarios.find((s) => s.id === scenarioId)

  return (
    <article className="page" aria-labelledby="intervention-title">
      <BackLink to={`/atelier/calibres/${calibre.id}`} label={calibre.name} />
      <PageHeader titleId="intervention-title" kicker="Intervention" title={calibre.name} tagline={movement.variant} />

      {resumeError && <p className="notice">Intervention introuvable dans le Journal de cet appareil.</p>}

      {scenario ? (
        <Workbench
          key={session.id}
          session={session}
          movement={movement}
          layout={layout}
          rules={intervention.rules}
          scenario={scenario}
          onLeave={() => setScenarioId(null)}
        />
      ) : (
        <section className="section" aria-labelledby="cas-title">
          <h2 id="cas-title" className="section-title">
            Choisir un cas d’atelier
          </h2>
          <p className="section-intro">
            Cas fictifs, conçus pour l’exercice : les clients et les pannes sont inventés, les pièces, les défauts possibles
            et les prescriptions viennent de la nomenclature documentée. Le mouvement arrive complet, encrassé, avec ses
            huiles d’origine.
          </p>
          <EntryGrid>
            {intervention.scenarios.map((s) => (
              <li key={s.id}>
                <EntryCard
                  title={s.title}
                  subtitle={s.complaint}
                  onClick={() => startScenario(s.id)}
                  meta={<StatusBadge tone="accent">Fiction pédagogique</StatusBadge>}
                />
              </li>
            ))}
          </EntryGrid>
        </section>
      )}
    </article>
  )
}
