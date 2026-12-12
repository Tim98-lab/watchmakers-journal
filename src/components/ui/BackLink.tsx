import { Link } from 'react-router'
import './ui.css'

/** Lien de retour vers la page parente, placé en haut des pages de détail. */
export function BackLink({ to, label }: { to: string; label: string }) {
  return (
    <Link to={to} className="back-link">
      <span aria-hidden="true">‹</span> {label}
    </Link>
  )
}
