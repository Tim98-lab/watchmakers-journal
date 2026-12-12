import type { DevelopmentPhase } from '../../types/module'
import { PhaseBadge } from './PhaseBadge'
import './ui.css'

interface StepItem {
  id: string
  title: string
  description: string
  phase: DevelopmentPhase
}

/** Liste d'étapes ou de rubriques, chacune avec sa phase de livraison. */
export function StepList({ items }: { items: readonly StepItem[] }) {
  return (
    <ul className="step-list">
      {items.map((s) => (
        <li key={s.id}>
          <span className="step-list__title">{s.title}</span>
          <PhaseBadge phase={s.phase} />
          <p className="step-list__desc">{s.description}</p>
        </li>
      ))}
    </ul>
  )
}
