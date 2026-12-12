import type { DevelopmentPhase } from '../../types/module'
import { PhaseBadge, StatusBadge } from './PhaseBadge'
import './ui.css'

interface StepItem {
  id: string
  title: string
  description: string
  phase: DevelopmentPhase
}

interface StepListProps {
  items: readonly StepItem[]
  /**
   * Étapes déjà livrées pour ce contexte précis, avant que leur phase ne soit close
   * (ex. l'identification d'un calibre documenté pendant la phase 3).
   */
  available?: ReadonlySet<string>
}

/** Liste d'étapes ou de rubriques, chacune avec sa phase de livraison. */
export function StepList({ items, available }: StepListProps) {
  return (
    <ul className="step-list">
      {items.map((s) => (
        <li key={s.id}>
          <span className="step-list__title">{s.title}</span>
          {available?.has(s.id) ? <StatusBadge tone="done">Disponible</StatusBadge> : <PhaseBadge phase={s.phase} />}
          <p className="step-list__desc">{s.description}</p>
        </li>
      ))}
    </ul>
  )
}
