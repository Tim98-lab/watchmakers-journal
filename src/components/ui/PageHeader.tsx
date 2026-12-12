import type { ReactNode } from 'react'
import type { ModuleId } from '../../types/module'
import { ModuleIcon } from '../navigation/ModuleIcon'
import './ui.css'

interface PageHeaderProps {
  /** Identifiant utilisé par aria-labelledby sur la page. */
  titleId: string
  title: string
  /** Petite ligne monospace au-dessus du titre (« Module I », « Parcours III »…). */
  kicker?: string
  tagline?: string
  icon?: ModuleId
  children?: ReactNode
}

/** En-tête centré des pages de module : pictogramme, référence, titre, sous-titre. */
export function PageHeader({ titleId, title, kicker, tagline, icon, children }: PageHeaderProps) {
  return (
    <header className="page-header">
      {icon && (
        <span className="page-header__icon">
          <ModuleIcon id={icon} size={40} />
        </span>
      )}
      {kicker && <p className="page-header__kicker mono">{kicker}</p>}
      <h1 id={titleId}>{title}</h1>
      {tagline && <p className="page-header__tagline">{tagline}</p>}
      {children}
    </header>
  )
}
