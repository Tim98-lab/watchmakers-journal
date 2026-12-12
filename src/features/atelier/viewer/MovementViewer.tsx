import { useId, useMemo, useState } from 'react'
import { CATEGORY_LABEL } from '../../../simulation/movements'
import type { MovementDefinition } from '../../../simulation/types'
import { ExplodeField, PartSelect, ViewButtons, type View } from './controls'
import type { MovementLayout } from './layout/types'
import MovementStage from './MovementStage'
import { highlightSet } from './selection'
import './viewer.css'

interface MovementViewerProps {
  movement: MovementDefinition
  layout: MovementLayout
  /** Ouvre la fiche complète du composant dans la nomenclature. */
  onOpenSheet: (componentId: string) => void
}

/** Visualisation 3D manipulable d'un mouvement complet : identification des composants. */
export default function MovementViewer({ movement, layout, onOpenSheet }: MovementViewerProps) {
  const [selected, setSelected] = useState<string | null>(null)
  const [explode, setExplode] = useState(0)
  const [view, setView] = useState<View>('ponts')
  const [resetKey, setResetKey] = useState(0)
  const hintId = useId()

  const byId = useMemo(() => new Map(movement.components.map((c) => [c.id, c])), [movement])
  const component = selected ? byId.get(selected) : undefined
  const highlighted = useMemo(() => highlightSet(movement, selected), [movement, selected])

  return (
    <div className="viewer">
      <MovementStage
        layout={layout}
        label={`Modèle 3D du ${movement.name}`}
        describedBy={hintId}
        highlighted={highlighted}
        explode={explode}
        view={view}
        resetKey={resetKey}
        onSelect={setSelected}
        fallback="La nomenclature ci-dessous reste consultable."
      />
      <p id={hintId} className="viewer__hint">
        Un doigt : rotation · deux doigts : zoom et déplacement · toucher une pièce : identification.
      </p>

      <div className="viewer__controls">
        <ViewButtons
          view={view}
          onView={(v) => {
            setView(v)
            setResetKey((k) => k + 1)
          }}
          onReset={() => setResetKey((k) => k + 1)}
        />
        <ExplodeField value={explode} onChange={setExplode} />
        <PartSelect movement={movement} value={selected} onChange={setSelected} />
      </div>

      <div className="viewer__panel" aria-live="polite">
        {component ? (
          <>
            <p className="viewer__panel-kicker mono">
              {component.ref} · {CATEGORY_LABEL[component.category]}
              {component.quantity > 1 ? ` · ×${component.quantity}` : ''}
            </p>
            <h3 className="viewer__panel-title">{component.name}</h3>
            <p>{component.function}</p>
            {component.partOf && (
              <p className="viewer__panel-note">Fait partie de : {byId.get(component.partOf)?.name ?? component.partOf}.</p>
            )}
            <div className="viewer__panel-actions">
              <button type="button" className="viewer__button" onClick={() => onOpenSheet(component.id)}>
                Fiche complète
              </button>
              <button type="button" className="viewer__button viewer__button--quiet" onClick={() => setSelected(null)}>
                Désélectionner
              </button>
            </div>
          </>
        ) : (
          <p className="viewer__panel-note">Touchez une pièce ou choisissez-la dans la liste pour l’identifier.</p>
        )}
      </div>

      <p className="notice">{layout.fidelityNote}</p>
    </div>
  )
}
