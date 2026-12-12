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
   * Disponibilité propre au contexte (ex. un calibre) : si fournie, elle remplace la phase
   * globale. Une étape absente de l'ensemble est « à venir », même si sa phase est passée
   * (un calibre non encore modélisé n'a pas de démontage disponible).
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
          {available ? (
            available.has(s.id) ? (
              <StatusBadge tone="done">Disponible</StatusBadge>
            ) : (
              <StatusBadge tone="muted">À venir</StatusBadge>
            )
          ) : (
            <PhaseBadge phase={s.phase} />
          )}
          <p className="step-list__desc">{s.description}</p>
        </li>
      ))}
    </ul>
  )
}
