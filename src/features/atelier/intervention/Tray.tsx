import type { InterventionState } from '../../../simulation/engine/types'
import { topLevelComponents } from '../../../simulation/mechanics/dependencies'
import type { MovementDefinition } from '../../../simulation/types'

/** Plateau : pièces déposées, avec leur état. Touchez une pièce pour la sélectionner. */
export function Tray({
  movement,
  state,
  selected,
  onSelect,
}: {
  movement: MovementDefinition
  state: InterventionState
  selected: string | null
  onSelect: (id: string) => void
}) {
  const removed = topLevelComponents(movement).filter((c) => !state.parts[c.id]!.mounted)

  return (
    <section className="section" aria-labelledby="plateau-title">
      <h2 id="plateau-title" className="section-title">
        Plateau
      </h2>
      {removed.length === 0 ? (
        <p className="section-intro">Aucune pièce déposée : le mouvement est complet.</p>
      ) : (
        <ul className="tray">
          {removed.map((c) => {
            const p = state.parts[c.id]!
            const known = p.defects.some((d) => d.discovered)
            return (
              <li key={c.id}>
                <button
                  type="button"
                  className="tray__item"
                  aria-pressed={selected === c.id}
                  onClick={() => onSelect(c.id)}
                >
                  <span className="tray__ref mono">{c.ref}</span>
                  <span className="tray__name">{c.name}</span>
                  <span className={`tray__state mono${known ? ' tray__state--defect' : ''}`}>
                    {known ? 'défaut' : p.replaced ? 'neuf' : p.clean ? 'propre' : 'sale'}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
