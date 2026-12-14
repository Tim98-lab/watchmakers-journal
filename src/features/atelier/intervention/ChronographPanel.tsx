import { checkAction } from '../../../simulation/engine/intervention'
import { depthLabel, observeChronograph } from '../../../simulation/engine/chronograph'
import type { InterventionAction, InterventionRules, InterventionState } from '../../../simulation/engine/types'
import type { MovementDefinition } from '../../../simulation/types'
import { ActionButton } from './ActionButton'

interface ChronographPanelProps {
  movement: MovementDefinition
  rules: InterventionRules
  state: InterventionState
  /** Le mouvement bat-il ? (sinon la trotteuse ne peut pas tourner) */
  beating: boolean
  dispatch: (action: InterventionAction) => void
}

const MODE_LABEL = { zero: 'À zéro', marche: 'En marche', arret: 'Arrêté' } as const

/**
 * Commande du chronographe (poussoirs A et B) et réglages par excentriques.
 * Ce que l'on voit est la lecture du modèle pédagogique (`observeChronograph`) :
 * la pénétration est donnée à la loupe, en fraction de hauteur de dent, sans verdict.
 */
export function ChronographPanel({ movement, rules, state, beating, dispatch }: ChronographPanelProps) {
  const chrono = rules.chronograph
  const obs = observeChronograph(rules, state, beating)
  if (!chrono || !obs || !state.chrono) return null

  const reason = (action: InterventionAction) => checkAction(movement, rules, state, action)
  const name = (id: string) => movement.components.find((c) => c.id === id)?.name ?? id
  const depthSource = sourceOf(movement, chrono.depth.basis)
  const eccentrics = [chrono.depth.eccentric, chrono.jumper.eccentric]

  return (
    <div className="chrono__regulation chrono__chronograph">
      <h3 className="chrono__subtitle">Chronographe</h3>
      <p className="viewer__panel-note">
        Commande : <span className="mono">{MODE_LABEL[obs.mode]}</span>. Poussoir A : départ et arrêt ; poussoir B : remise à zéro, chronographe arrêté.
      </p>
      <div className="part-panel__actions">
        <ActionButton label="Poussoir A" reason={reason({ type: 'poussoir', button: 'A' })} onClick={() => dispatch({ type: 'poussoir', button: 'A' })} />
        <ActionButton label="Poussoir B" reason={reason({ type: 'poussoir', button: 'B' })} onClick={() => dispatch({ type: 'poussoir', button: 'B' })} />
      </div>
      <ul className="chrono__hints" role="status">
        {obs.notes.map((n) => (
          <li key={n.text} className={n.level === 'ok' ? 'chrono__note--ok' : 'chrono__note--defaut'}>
            {n.text}
          </li>
        ))}
      </ul>

      <p className="viewer__panel-note">
        Pénétration lue à la loupe : <span className="mono">{obs.depth ?? '— (pont de chronographe déposé)'}</span>. {depthSource} prescrit une pénétration
        de {depthLabel(chrono.depth.min)} à {depthLabel(chrono.depth.max)} (h : hauteur de dent). Le sautoir de compteur se centre chronographe à zéro.
      </p>
      <div className="part-panel__actions">
        {eccentrics.flatMap((id) =>
          ([-1, 1] as const).map((delta) => {
            const action: InterventionAction = { type: 'excentrique', componentId: id, delta }
            return (
              <ActionButton
                key={`${id}${delta}`}
                label={`${name(id)} ${delta < 0 ? '−' : '+'}`}
                reason={reason(action)}
                onClick={() => dispatch(action)}
              />
            )
          }),
        )}
      </div>
    </div>
  )
}

function sourceOf(movement: MovementDefinition, basis: NonNullable<InterventionRules['chronograph']>['depth']['basis']): string {
  return basis.kind === 'source' ? (movement.sources.find((x) => x.id === basis.sourceId)?.shortTitle ?? 'La source') : 'La source'
}
