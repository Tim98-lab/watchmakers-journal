import { ASSEMBLY_LEVELS, assemblyStars, type AssemblyLevel, type AssemblyResults, type AssemblyStage } from '../../../simulation/assembly/engine'
import { LEVEL_HELP, LEVEL_LABEL } from './labels'
import { Stars } from './Stars'

interface StageListProps {
  stages: readonly AssemblyStage[]
  results: AssemblyResults
  unlocked: (stageId: string) => boolean
  onStart: (stageId: string, level: AssemblyLevel) => void
}

/** Étapes du montage, avec leur meilleur résultat à chaque niveau. */
export function StageList({ stages, results, unlocked, onStart }: StageListProps) {
  return (
    <section aria-labelledby="etapes-montage-title">
      <h2 id="etapes-montage-title" className="section-title">
        Les étapes
      </h2>
      <dl className="montage__levels">
        {ASSEMBLY_LEVELS.map((l) => (
          <div key={l}>
            <dt>{LEVEL_LABEL[l]}</dt>
            <dd>{LEVEL_HELP[l]}</dd>
          </div>
        ))}
      </dl>
      <ol className="stages">
        {stages.map((s, i) => {
          const open = unlocked(s.id)
          return (
            <li key={s.id} className={open ? 'stage' : 'stage stage--locked'}>
              <p className="stage__count mono">
                Étape {i + 1} · {s.parts.length} pièces
              </p>
              <h3 className="stage__title">{s.title}</h3>
              <p className="stage__goal">{open ? s.goal : `S’ouvre après «\u00a0${stages[i - 1]!.title}\u00a0».`}</p>
              {open && (
                <div className="stage__actions">
                  {ASSEMBLY_LEVELS.map((l) => {
                    const faults = results[s.id]?.[l]
                    return (
                      <button
                        key={l}
                        type="button"
                        className={l === 'apprenti' ? 'btn' : 'btn btn--quiet'}
                        aria-label={`${LEVEL_LABEL[l]} : ${s.title}${faults === undefined ? '' : `, ${assemblyStars(faults)} étoiles sur 3`}`}
                        onClick={() => onStart(s.id, l)}
                      >
                        {LEVEL_LABEL[l]}
                        {faults !== undefined && <Stars value={assemblyStars(faults)} />}
                      </button>
                    )
                  })}
                </div>
              )}
            </li>
          )
        })}
      </ol>
    </section>
  )
}
