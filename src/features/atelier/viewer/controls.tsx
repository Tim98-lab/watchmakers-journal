import { useId } from 'react'
import { CATEGORY_LABEL, CATEGORY_ORDER } from '../../../simulation/movements'
import type { MovementDefinition } from '../../../simulation/types'

/** Côté du mouvement présenté à la caméra. */
export type View = 'ponts' | 'cadran'

/** Choix du côté observé et recadrage. */
export function ViewButtons({ view, onView, onReset }: { view: View; onView: (v: View) => void; onReset: () => void }) {
  return (
    <div className="viewer__views" role="group" aria-label="Côté observé">
      <button type="button" className="viewer__button" aria-pressed={view === 'ponts'} onClick={() => onView('ponts')}>
        Côté ponts
      </button>
      <button type="button" className="viewer__button" aria-pressed={view === 'cadran'} onClick={() => onView('cadran')}>
        Côté cadran
      </button>
      <button type="button" className="viewer__button" onClick={onReset}>
        Recentrer
      </button>
    </div>
  )
}

export function ExplodeField({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const id = useId()
  return (
    <div className="viewer__field">
      <label htmlFor={id}>Vue éclatée</label>
      <input
        id={id}
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-valuetext={`${Math.round(value * 100)} %`}
      />
    </div>
  )
}

/** Liste des pièces par organe : alternative accessible au toucher dans la scène. */
export function PartSelect({
  movement,
  value,
  onChange,
  label = 'Pièce',
  describe,
}: {
  movement: MovementDefinition
  value: string | null
  onChange: (id: string | null) => void
  label?: string
  /** Mention ajoutée au libellé de chaque pièce (ex. « sur le plateau »). */
  describe?: (componentId: string) => string | undefined
}) {
  const id = useId()
  return (
    <div className="viewer__field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value ?? ''} onChange={(e) => onChange(e.target.value || null)}>
        <option value="">Aucune sélection</option>
        {CATEGORY_ORDER.map((cat) => {
          const parts = movement.components.filter((c) => c.category === cat)
          if (parts.length === 0) return null
          return (
            <optgroup key={cat} label={CATEGORY_LABEL[cat]}>
              {parts.map((c) => {
                const extra = describe?.(c.id)
                return (
                  <option key={c.id} value={c.id}>
                    {c.ref} · {c.name}
                    {extra ? ` (${extra})` : ''}
                  </option>
                )
              })}
            </optgroup>
          )
        })}
      </select>
    </div>
  )
}
