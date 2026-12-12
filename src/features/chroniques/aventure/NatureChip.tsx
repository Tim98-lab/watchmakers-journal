import { StatusBadge } from '../../../components/ui/PhaseBadge'
import type { Nature } from '../engine/types'
import { NATURE_LABEL } from './labels'

/** Signale toujours si un élément est historique, reconstitué ou inventé (CLAUDE.md §5.3). */
export function NatureChip({ nature }: { nature: Nature }) {
  return <StatusBadge tone={nature === 'fiction' ? 'accent' : nature === 'historique' ? 'default' : 'muted'}>{NATURE_LABEL[nature]}</StatusBadge>
}
