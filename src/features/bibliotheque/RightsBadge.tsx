import { StatusBadge } from '../../components/ui/PhaseBadge'
import type { RightsStatus } from '../../types/content'

export function RightsBadge({ status }: { status: RightsStatus }) {
  return status === 'verifie' ? (
    <StatusBadge>Droits vérifiés</StatusBadge>
  ) : (
    <StatusBadge tone="muted">Numérisation à vérifier</StatusBadge>
  )
}
