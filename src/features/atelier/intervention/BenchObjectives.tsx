import { StatusBadge } from '../../../components/ui/PhaseBadge'
import type { BenchProgress } from '../../../simulation/engine/progress'
import type { Scenario } from '../../../simulation/engine/types'

/** Onglet « Objectifs » : le cas du client et l'avancement de la révision. */
export function BenchObjectives({ scenario, progress }: { scenario: Scenario; progress: BenchProgress }) {
  const current = progress.objectives.find((o) => !o.complete)
  return (
    <div className="bench-objectives">
      <section className="bench-case" aria-labelledby="case-title">
        <div className="bench-case__head">
          <h2 id="case-title" className="bench-case__title">
            {scenario.title}
          </h2>
          <StatusBadge tone="accent">Fiction pédagogique</StatusBadge>
        </div>
        <p className="bench-case__complaint">« {scenario.complaint} »</p>
        <p className="bench-case__summary">{scenario.summary}</p>
      </section>

      <ol className="objectives" aria-label="Objectifs de la révision">
        {progress.objectives.map((o, i) => {
          const pct = o.total === 0 ? 100 : Math.round((o.done / o.total) * 100)
          const status = o.complete ? 'fait' : o === current ? 'en cours' : 'à venir'
          return (
            <li key={o.id} className={`objective objective--${o.complete ? 'done' : o === current ? 'current' : 'todo'}`}>
              <span className="objective__seal mono" aria-hidden="true">
                {o.complete ? '✓' : i + 1}
              </span>
              <div className="objective__body">
                <p className="objective__label">
                  {o.label} <span className="objective__status mono">{status}</span>
                </p>
                <p className="objective__detail">{o.detail}</p>
                <div className="objective__bar" role="progressbar" aria-label={o.label} aria-valuemin={0} aria-valuemax={o.total} aria-valuenow={o.done}>
                  <span style={{ width: `${pct}%` }} />
                </div>
              </div>
              <span className="objective__count mono">
                {o.done}/{o.total}
              </span>
            </li>
          )
        })}
      </ol>

      <dl className="bench-tally">
        <div>
          <dt>Défauts constatés</dt>
          <dd className="mono">{progress.defectsFound}</dd>
        </div>
        <div>
          <dt>Série sans faute</dt>
          <dd className="mono">{progress.streak}</dd>
        </div>
      </dl>
      <p className="bench-note">
        Le nombre de défauts cachés n’est révélé qu’au bilan : inspectez chaque pièce déposée. La série compte les opérations
        réussies depuis la dernière erreur ou le dernier dommage.
      </p>
    </div>
  )
}
