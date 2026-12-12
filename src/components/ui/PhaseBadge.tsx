import { isDelivered } from '../../data/project'
import type { DevelopmentPhase } from '../../types/module'
import './ui.css'

interface PhaseBadgeProps {
  phase: DevelopmentPhase
  /** Libellé lorsque l'élément n'est pas encore livré. */
  pendingLabel?: string
}

/** Indique honnêtement si un élément est disponible ou à quelle phase il est prévu. */
export function PhaseBadge({ phase, pendingLabel = 'Prévu' }: PhaseBadgeProps) {
  const delivered = isDelivered(phase)
  return (
    <span className={`phase-badge mono${delivered ? ' phase-badge--done' : ''}`}>
      {delivered ? 'Disponible' : `${pendingLabel} · phase ${phase}`}
    </span>
  )
}

/** Badge libre, pour les statuts qui ne sont pas des phases (verrouillé, fiction…). */
export function StatusBadge({ children, tone = 'default' }: { children: string; tone?: 'default' | 'muted' | 'accent' | 'done' }) {
  return <span className={`phase-badge mono phase-badge--${tone}`}>{children}</span>
}
