import type { ReactNode } from 'react'
import { Link } from 'react-router'
import './ui.css'

interface EntryCardProps {
  title: string
  subtitle?: string
  /** Repère à gauche : chiffre romain, numéro… */
  marker?: string
  /** Ligne d'état en bas de carte (badge, métadonnées). */
  meta?: ReactNode
  /** Destination ; sans destination, la carte est un simple encadré non interactif. */
  to?: string
  /** Action, si la carte déclenche un choix sur place plutôt qu'une navigation. */
  onClick?: () => void
  /** Atténue la carte (élément verrouillé). */
  muted?: boolean
}

/** Plaque d'acajou bordée de laiton, utilisée pour toutes les listes d'entrées. */
export function EntryCard({ title, subtitle, marker, meta, to, onClick, muted }: EntryCardProps) {
  const className = `entry-card${to || onClick ? ' entry-card--link' : ''}${onClick ? ' entry-card--button' : ''}${muted ? ' entry-card--muted' : ''}${marker ? '' : ' entry-card--no-marker'}`
  const content = (
    <>
      {marker && (
        <span className="entry-card__marker" aria-hidden="true">
          {marker}
        </span>
      )}
      <span className="entry-card__body">
        <span className="entry-card__title">{title}</span>
        {subtitle && <span className="entry-card__subtitle">{subtitle}</span>}
      </span>
      {meta && <span className="entry-card__meta">{meta}</span>}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={className}>
        {content}
      </Link>
    )
  }
  if (onClick) {
    return (
      <button type="button" className={className} onClick={onClick}>
        {content}
      </button>
    )
  }
  return <div className={className}>{content}</div>
}

/** Grille responsive de cartes (1 colonne sur iPhone, 2 à 3 sur tablette et ordinateur). */
export function EntryGrid({ children, label }: { children: ReactNode; label?: string }) {
  return (
    <ul className="entry-grid" aria-label={label}>
      {children}
    </ul>
  )
}
