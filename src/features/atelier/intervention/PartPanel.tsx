import { useState } from 'react'
import { checkAction, withSubparts } from '../../../simulation/engine/intervention'
import type { InterventionAction, InterventionRules, InterventionState } from '../../../simulation/engine/types'
import { getComponent } from '../../../simulation/mechanics/dependencies'
import { CATEGORY_LABEL } from '../../../simulation/movements'
import type { LubricantId, MovementDefinition } from '../../../simulation/types'
import { ActionButton } from './ActionButton'
import { pointStateLabel } from './labels'

interface PartPanelProps {
  movement: MovementDefinition
  rules: InterventionRules
  state: InterventionState
  componentId: string
  dispatch: (action: InterventionAction) => void
  onSelect: (id: string | null) => void
}

/** Fiche de travail de la pièce sélectionnée : état, opérations possibles, lubrification. */
export function PartPanel({ movement, rules, state, componentId, dispatch, onSelect }: PartPanelProps) {
  const c = getComponent(movement, componentId)
  if (!c) return null
  const part = state.parts[c.id]!
  const reason = (action: InterventionAction) => checkAction(movement, rules, state, action)
  const parent = c.partOf ? getComponent(movement, c.partOf) : undefined
  const knownDefects = withSubparts(movement, c.id).flatMap((id) =>
    state.parts[id]!.defects
      .filter((d) => d.discovered)
      .map((d) => getComponent(movement, id)?.defects.find((x) => x.id === d.id)?.label ?? d.id),
  )

  const condition = part.replaced ? 'Neuf' : part.washed ? 'Lavé' : part.clean ? 'Propre' : 'Encrassé'
  const button = (label: string, action: InterventionAction) => (
    <ActionButton key={label} label={label} reason={reason(action)} onClick={() => dispatch(action)} />
  )

  return (
    <section className="part-panel" aria-labelledby="part-panel-title">
      <p className="viewer__panel-kicker mono">
        {c.ref} · {CATEGORY_LABEL[c.category]}
        {c.quantity > 1 ? ` · ×${c.quantity}` : ''}
      </p>
      <h3 id="part-panel-title" className="viewer__panel-title">
        {c.name}
      </h3>
      <ul className="part-panel__chips" aria-label="État de la pièce">
        <li>{part.mounted ? 'En place' : 'Sur le plateau'}</li>
        <li>{condition}</li>
        {knownDefects.map((label) => (
          <li key={label} className="part-panel__chip--defect">
            {label}
          </li>
        ))}
      </ul>

      {parent ? (
        <div className="part-panel__actions">
          <p className="viewer__panel-note">
            Pièce du sous-ensemble « {parent.name} » : elle se manipule avec lui.
          </p>
          <button type="button" className="viewer__button" onClick={() => onSelect(parent.id)}>
            Sélectionner le sous-ensemble
          </button>
        </div>
      ) : part.mounted ? (
        <div className="part-panel__actions">
          {c.screw ? (
            <>
              {button('Dévisser ↺ (anti-horaire)', { type: 'deposer', componentId: c.id, direction: 'anti-horaire' })}
              {button('Dévisser ↻ (horaire)', { type: 'deposer', componentId: c.id, direction: 'horaire' })}
            </>
          ) : (
            button('Déposer', { type: 'deposer', componentId: c.id })
          )}
        </div>
      ) : (
        <div className="part-panel__actions">
          {button('Nettoyer', { type: 'nettoyer', componentId: c.id })}
          {button('Inspecter', { type: 'inspecter', componentId: c.id })}
          {button('Démagnétiser', { type: 'demagnetiser', componentId: c.id })}
          {button('Remplacer', { type: 'remplacer', componentId: c.id })}
          {button(c.screw ? 'Revisser' : 'Poser', { type: 'poser', componentId: c.id })}
        </div>
      )}

      <Lubrication movement={movement} state={state} componentId={c.id} dispatch={dispatch} />

      <button type="button" className="viewer__button viewer__button--quiet part-panel__close" onClick={() => onSelect(null)}>
        Désélectionner
      </button>
    </section>
  )
}

/** Points de lubrification de la pièce (et de son sous-ensemble). Le lubrifiant prescrit n'est pas soufflé. */
function Lubrication({
  movement,
  state,
  componentId,
  dispatch,
}: {
  movement: MovementDefinition
  state: InterventionState
  componentId: string
  dispatch: (action: InterventionAction) => void
}) {
  const [choice, setChoice] = useState<Record<string, LubricantId | ''>>({})
  const points = withSubparts(movement, componentId).flatMap((id) => {
    const c = getComponent(movement, id)!
    return c.lubrication.map((p, i) => ({ id, name: c.name, index: i, location: p.location, key: `${id}:${i}` }))
  })
  if (points.length === 0) return null

  return (
    <div className="part-panel__lub">
      <h4>Lubrification</h4>
      <p className="viewer__panel-note">
        Se fait pièce en place. Choisissez le lubrifiant de chaque point ; la nomenclature indique les prescriptions.
      </p>
      <ul>
        {points.map((p) => {
          const current = state.parts[p.id]!.lubrication[p.index]!
          const selected = choice[p.key] ?? ''
          return (
            <li key={p.key}>
              <p className="part-panel__lub-location">
                {p.id !== componentId && <span className="mono">{p.name} · </span>}
                {p.location}
                <span className="part-panel__lub-state"> — {pointStateLabel(movement, current)}</span>
              </p>
              <div className="part-panel__lub-row">
                <select
                  aria-label={`Lubrifiant pour : ${p.location}`}
                  value={selected}
                  onChange={(e) => setChoice((c) => ({ ...c, [p.key]: e.target.value as LubricantId | '' }))}
                >
                  <option value="">Choisir…</option>
                  {movement.lubricants.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.label} ({l.products.join(', ')})
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className="viewer__button"
                  disabled={!selected}
                  onClick={() => selected && dispatch({ type: 'lubrifier', componentId: p.id, point: p.index, lubricant: selected })}
                >
                  Appliquer
                </button>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
