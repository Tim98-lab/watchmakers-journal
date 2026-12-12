import { StatusBadge } from '../../components/ui/PhaseBadge'
import type { InvestigationNature } from '../../types/content'

/** Signale toujours la nature d'une enquête : faits documentés ou fiction pédagogique. */
export function NatureBadge({ nature }: { nature: InvestigationNature }) {
  return nature === 'historique' ? (
    <StatusBadge>Faits documentés</StatusBadge>
  ) : (
    <StatusBadge tone="accent">Fiction pédagogique</StatusBadge>
  )
}
