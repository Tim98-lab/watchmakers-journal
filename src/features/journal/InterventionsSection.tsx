import { useState } from 'react'
import { Link } from 'react-router'
import { StatusBadge } from '../../components/ui/PhaseBadge'
import { getCalibre } from '../../data/calibres'
import { sumOperations } from '../../services/journal/operations'
import { deleteIntervention } from '../../services/storage/repositories'
import type { InterventionRecord } from '../../services/storage/records'
import { starsFor } from '../../simulation/engine/progress'
import { DEFECT_ORIGIN_LABEL } from '../../simulation/movements'
import type { DefectOrigin } from '../../simulation/types'
import { formatDate } from './snapshot'

const fmtRate = (r: number) => `${r > 0 ? '+' : ''}${r.toLocaleString('fr-FR')} s/j`

function InterventionItem({ record }: { record: InterventionRecord }) {
  const [confirm, setConfirm] = useState(false)
  const calibre = getCalibre(record.calibreId)
  const sum = record.summary
  const path = `/atelier/calibres/${record.calibreId}/intervention?reprise=${record.id}`
  return (
    <li className="journal-item">
      <div className="journal-item__head">
        <p className="journal-item__title">{record.scenarioTitle}</p>
        <StatusBadge tone={record.finishedAt ? 'done' : 'accent'}>{record.finishedAt ? 'Bilan établi' : 'En cours'}</StatusBadge>
      </div>
      <p className="journal-item__meta mono">
        {calibre?.name ?? record.calibreId} · {formatDate(record.updatedAt)} · {record.state.step} action{record.state.step > 1 ? 's' : ''}
      </p>
      {sum && (
        <p className="journal-item__text">
          {sum.rate !== null && sum.amplitude !== null
            ? `À plat : marche ${fmtRate(sum.rate)}, amplitude ${sum.amplitude}°.`
            : 'La montre ne marche pas au bilan.'}{' '}
          {sum.errors.length} erreur{sum.errors.length > 1 ? 's' : ''} de manipulation, {sum.caused.length} dommage
          {sum.caused.length > 1 ? 's' : ''}
          {sum.missingParts.length > 0 ? `, ${sum.missingParts.length} pièce(s) non remontée(s)` : ''}.
          {sum.score !== undefined && (
            <>
              {' '}
              Note d’atelier : <strong className="mono">{sum.score}/100</strong>{' '}
              <span role="img" aria-label={`${starsFor(sum.score)} étoile(s) sur 3`}>
                {'★'.repeat(starsFor(sum.score))}
              </span>
            </>
          )}
        </p>
      )}
      <div className="journal-item__actions">
        <Link className="btn" to={path}>
          {record.finishedAt ? 'Rouvrir' : 'Reprendre'}
        </Link>
        {confirm ? (
          <>
            <button type="button" className="btn btn--danger" onClick={() => void deleteIntervention(record.id)}>
              Confirmer la suppression
            </button>
            <button type="button" className="btn btn--quiet" onClick={() => setConfirm(false)}>
              Annuler
            </button>
          </>
        ) : (
          <button type="button" className="btn btn--quiet" onClick={() => setConfirm(true)}>
            Supprimer
          </button>
        )}
      </div>
    </li>
  )
}

/** Historique des interventions, opérations réalisées et pannes rencontrées. */
export function InterventionsSection({ interventions }: { interventions: readonly InterventionRecord[] }) {
  const ops = sumOperations(interventions.map((i) => i.state))
  const finished = interventions.filter((i) => i.summary)
  const findings = finished.flatMap((i) =>
    i.summary!.findings.map((f) => ({ ...f, when: i.finishedAt!, key: `${i.id}-${f.componentName}-${f.defectLabel}` })),
  )
  const caused = finished.flatMap((i) =>
    i.summary!.caused.map((f) => ({ ...f, origin: 'dommage-intervention', discovered: true, when: i.finishedAt!, key: `${i.id}-c-${f.componentName}-${f.defectLabel}` })),
  )
  const pannes = [...findings, ...caused].sort((a, b) => b.when - a.when)

  return (
    <>
      <section className="section" aria-labelledby="interventions-title">
        <h2 id="interventions-title" className="section-title">
          Interventions
        </h2>
        {interventions.length === 0 ? (
          <p className="notice">
            Aucune intervention. Ouvrez un cas d’atelier depuis l’<Link to="/atelier">Atelier</Link> : chaque action y est
            sauvegardée.
          </p>
        ) : (
          <ul className="journal-list">
            {interventions.map((r) => (
              <InterventionItem key={r.id} record={r} />
            ))}
          </ul>
        )}
      </section>

      {interventions.length > 0 && (
        <section className="section" aria-labelledby="operations-title">
          <h2 id="operations-title" className="section-title">
            Opérations réalisées
          </h2>
          <dl className="journal-stats">
            <div>
              <dt>Opérations</dt>
              <dd className="mono">{ops.operations}</dd>
            </div>
            <div>
              <dt>Pièces nettoyées</dt>
              <dd className="mono">{ops.cleaned}</dd>
            </div>
            <div>
              <dt>Points lubrifiés</dt>
              <dd className="mono">{ops.lubricated}</dd>
            </div>
            <div>
              <dt>Pièces remplacées</dt>
              <dd className="mono">{ops.replaced}</dd>
            </div>
          </dl>
        </section>
      )}

      {pannes.length > 0 && (
        <section className="section" aria-labelledby="pannes-title">
          <h2 id="pannes-title" className="section-title">
            Pannes rencontrées
          </h2>
          <p className="section-intro">Relevées au bilan des interventions closes.</p>
          <ul className="journal-list">
            {pannes.map((p) => (
              <li key={p.key} className="journal-item">
                <p className="journal-item__title">
                  {p.componentName} : {p.defectLabel.toLowerCase()}
                </p>
                <p className="journal-item__meta mono">
                  {DEFECT_ORIGIN_LABEL[p.origin as DefectOrigin] ?? p.origin} · {p.resolved ? 'traitée' : 'non traitée'}
                  {!p.discovered ? ' · non constatée pendant l’intervention' : ''}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}
