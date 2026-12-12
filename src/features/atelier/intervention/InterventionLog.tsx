import { useState } from 'react'
import type { LogEntry } from '../../../simulation/engine/types'
import { LOG_KIND_LABEL } from './labels'

const COLLAPSED = 12

/** Journal de l'intervention, du plus récent au plus ancien. */
export function InterventionLog({ log }: { log: readonly LogEntry[] }) {
  const [all, setAll] = useState(false)
  const entries = [...log].reverse()
  const shown = all ? entries : entries.slice(0, COLLAPSED)

  return (
    <section className="section" aria-labelledby="journal-intervention-title">
      <h2 id="journal-intervention-title" className="section-title">
        Journal de l’intervention
      </h2>
      {entries.length === 0 ? (
        <p className="section-intro">Aucune opération pour l’instant.</p>
      ) : (
        <>
          <ol className="intervention-log" reversed>
            {shown.map((e, i) => (
              <li key={`${e.step}-${i}`} className={`log-entry log-entry--${e.kind}`}>
                <span className="log-entry__kind mono">{LOG_KIND_LABEL[e.kind]}</span> {e.text}
              </li>
            ))}
          </ol>
          {entries.length > COLLAPSED && (
            <button type="button" className="viewer__button viewer__button--quiet" onClick={() => setAll((v) => !v)}>
              {all ? 'Réduire' : `Tout afficher (${entries.length})`}
            </button>
          )}
        </>
      )}
    </section>
  )
}
