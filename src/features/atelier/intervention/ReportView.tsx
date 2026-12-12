import { PaperCard } from '../../../components/ui/PaperCard'
import { buildReport, type ReportFinding } from '../../../simulation/engine/report'
import type { TimingResult } from '../../../simulation/engine/timing'
import type { InterventionRules, InterventionState, Scenario } from '../../../simulation/engine/types'
import type { MovementDefinition } from '../../../simulation/types'
import { BasisTag } from '../movement/BasisTag'
import { ERROR_LABEL, ORIGIN_LABEL, formatRate } from './labels'

interface ReportViewProps {
  movement: MovementDefinition
  rules: InterventionRules
  scenario: Scenario
  state: InterventionState
}

/** Bilan : origine de chaque problème (CLAUDE.md §5.1) et état final du mouvement. */
export function ReportView({ movement, rules, scenario, state }: ReportViewProps) {
  const report = buildReport(movement, rules, scenario, state)

  return (
    <div className="report">
      <PaperCard title="État du mouvement" titleId="report-state-title">
        <dl className="facts">
          <TimingFacts label="Cadran en haut" result={report.flat} />
          <TimingFacts label="Couronne en bas" result={report.vertical} />
          {report.missingParts.length > 0 && (
            <>
              <dt>Non remonté</dt>
              <dd>{report.missingParts.join(' ; ')}.</dd>
            </>
          )}
        </dl>
        <p className="paper-card__note">Valeurs du modèle pédagogique : ce ne sont pas des mesures physiques.</p>
      </PaperCard>

      <ReportSection
        title="Défauts présents à l’arrivée"
        empty="Aucun : le mouvement n’avait pas de pièce défectueuse."
        findings={report.initial}
      />
      <ReportSection
        title="Dommages causés pendant l’intervention"
        empty="Aucun dommage causé."
        findings={report.caused}
      />

      <h3 className="report__title">Erreurs de manipulation</h3>
      {report.errors.length === 0 ? (
        <p className="section-intro">Aucune erreur de manipulation.</p>
      ) : (
        <ul className="report__list">
          {report.errors.map((e, i) => (
            <li key={i}>
              <span className="mono report__label">{ERROR_LABEL[e.code]}</span> {e.text}{' '}
              <span className="report__meta">
                {e.visible ? 'Signalée sur le moment.' : 'Non signalée sur le moment : révélée au bilan.'}
              </span>{' '}
              <BasisTag basis={e.basis} sources={movement.sources} />
            </li>
          ))}
        </ul>
      )}

      {report.flat.contributions.length > 0 && (
        <>
          <h3 className="report__title">Ce qui freine encore le balancier</h3>
          <ul className="report__list">
            {report.flat.contributions.map((c) => (
              <li key={c.label}>
                {c.label} : <span className="mono">−{Math.round(c.loss)}°</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

function TimingFacts({ label, result }: { label: string; result: TimingResult }) {
  return (
    <>
      <dt>{label}</dt>
      <dd>
        {result.running ? (
          <span className="mono">
            {formatRate(result.rate)} · {result.amplitude}° · {result.beatError.toLocaleString('fr-FR')} ms
          </span>
        ) : (
          <>Arrêt. {result.stopReasons.join(' ')}</>
        )}
      </dd>
    </>
  )
}

function ReportSection({ title, empty, findings }: { title: string; empty: string; findings: ReportFinding[] }) {
  return (
    <>
      <h3 className="report__title">{title}</h3>
      {findings.length === 0 ? (
        <p className="section-intro">{empty}</p>
      ) : (
        <ul className="report__list">
          {findings.map((f, i) => (
            <li key={i}>
              <span className="mono report__label">{ORIGIN_LABEL[f.origin]}</span> {f.componentName} : {f.defectLabel.toLowerCase()}
              {f.effect ? ` — ${f.effect.toLowerCase()}.` : '.'}{' '}
              <span className={`report__meta${f.resolved ? ' report__meta--ok' : ' report__meta--ko'}`}>
                {f.resolved ? 'Corrigé.' : 'Non corrigé.'} {f.discovered ? 'Constaté pendant l’intervention.' : 'Jamais constaté.'}
              </span>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
