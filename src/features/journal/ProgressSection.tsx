import { Link } from 'react-router'
import { StatusBadge } from '../../components/ui/PhaseBadge'
import { getCalibre } from '../../data/calibres'
import { INVESTIGATIONS } from '../../data/chroniques'
import { PARCOURS } from '../../data/parcours'
import { ACHIEVEMENTS, investigationConcluded, type JournalSnapshot } from '../../services/journal/achievements'
import { openSteps, parcoursProgress } from '../../services/progress/derive'
import { investigationKey } from '../../services/progress/answers'
import { getMovement } from '../../simulation/movements'
import { formatDate } from './snapshot'

/** Avancement dans l'Académie et les Chroniques, calibres étudiés, succès. */
export function ProgressSection({ snapshot }: { snapshot: JournalSnapshot }) {
  const { answers } = snapshot
  const obtained = ACHIEVEMENTS.filter((a) => a.test(snapshot))

  return (
    <>
      <section className="section" aria-labelledby="progression-title">
        <h2 id="progression-title" className="section-title">
          Progression
        </h2>
        <ul className="journal-progress">
          {PARCOURS.map((p) => {
            const pr = parcoursProgress(p, answers)
            const ratio = (pr.lessonsDone + pr.levelsPassed) / (pr.lessonsTotal + pr.levelsTotal)
            return (
              <li key={p.id}>
                <Link to={`/academie/${p.id}`} className="journal-progress__label">
                  <span className="mono">{p.numeral}</span> {p.title}
                </Link>
                <span className="progress-line">
                  <span className="progress-line__bar">
                    <span className="progress-line__fill" style={{ width: `${Math.round(ratio * 100)}%` }} />
                  </span>
                  {pr.lessonsDone}/{pr.lessonsTotal} leçons · {pr.levelsPassed}/{pr.levelsTotal} niveaux
                </span>
              </li>
            )
          })}
          {INVESTIGATIONS.map((inv) => {
            const done = investigationConcluded(snapshot, inv)
            const started = inv.steps.some((s) => answers[investigationKey(inv.id, s.id)] !== undefined)
            const open = openSteps(inv, answers)
            const game = snapshot.adventures.find((a) => a.adventureId === inv.id)
            const solved = game ? Object.values(game.puzzles).filter((p) => p.solved).length : 0
            return (
              <li key={inv.id}>
                <Link to={game ? `/chroniques/${inv.id}/aventure` : `/chroniques/${inv.id}`} className="journal-progress__label">
                  <span className="mono">E{inv.number}</span> {inv.title}
                </Link>
                <span className="progress-line">
                  <span className="progress-line__bar">
                    <span
                      className="progress-line__fill"
                      style={{ width: `${done ? 100 : started && !game ? Math.round((open / inv.steps.length) * 100) : 0}%` }}
                    />
                  </span>
                  {done
                    ? 'conclue'
                    : game
                      ? `aventure en cours · ${solved} énigme${solved > 1 ? 's' : ''} résolue${solved > 1 ? 's' : ''}`
                      : started
                        ? `étape ${open}/${inv.steps.length}`
                        : 'non commencée'}
                </span>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="section" aria-labelledby="etudies-title">
        <h2 id="etudies-title" className="section-title">
          Mouvements étudiés
        </h2>
        {snapshot.study.length === 0 ? (
          <p className="notice">Aucun calibre ouvert pour l’instant.</p>
        ) : (
          <ul className="journal-list">
            {snapshot.study.map((s) => {
              const movement = getMovement(s.calibreId)
              const total = movement?.components.length ?? 0
              return (
                <li key={s.calibreId} className="journal-item">
                  <p className="journal-item__title">
                    <Link to={`/atelier/calibres/${s.calibreId}`}>{getCalibre(s.calibreId)?.name ?? s.calibreId}</Link>
                  </p>
                  <p className="journal-item__meta mono">
                    {s.components.length}/{total} fiches de composants ouvertes · dernière visite {formatDate(s.lastOpenedAt)}
                  </p>
                </li>
              )
            })}
          </ul>
        )}
      </section>

      <section className="section" aria-labelledby="succes-title">
        <h2 id="succes-title" className="section-title">
          Succès
        </h2>
        <p className="section-intro">
          {obtained.length} sur {ACHIEVEMENTS.length}. Chaque succès se calcule à partir de vos données réelles.
        </p>
        <ul className="achievements">
          {ACHIEVEMENTS.map((a) => {
            const ok = obtained.includes(a)
            return (
              <li key={a.id} className={ok ? 'achievement achievement--ok' : 'achievement'}>
                <span className="achievement__seal" aria-hidden="true">
                  {ok ? '✦' : '○'}
                </span>
                <span>
                  <span className="achievement__title">{a.title}</span>
                  <span className="achievement__desc">{a.description}</span>
                </span>
                <span className="visually-hidden">{ok ? 'obtenu' : 'non obtenu'}</span>
                {ok && <StatusBadge tone="done">Obtenu</StatusBadge>}
              </li>
            )
          })}
        </ul>
      </section>
    </>
  )
}
