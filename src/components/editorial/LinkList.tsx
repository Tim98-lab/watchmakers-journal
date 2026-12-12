import { Link } from 'react-router'
import type { LessonLink } from '../../types/content'
import { LINK_KIND_LABEL, linkTarget } from './links'
import './editorial.css'

/** Renvois vers l'Atelier, le Musée, les Chroniques ou d'autres leçons. */
export function LinkList({ links, title = 'Pour aller plus loin' }: { links: readonly LessonLink[]; title?: string }) {
  if (links.length === 0) return null
  return (
    <nav className="link-list" aria-label={title}>
      <p className="link-list__title mono">{title}</p>
      <ul>
        {links.map((l) => (
          <li key={`${l.kind}-${linkTarget(l)}`}>
            <Link to={linkTarget(l)} className="link-list__item">
              <span className="link-list__kind mono">{LINK_KIND_LABEL[l.kind]}</span>
              <span>{l.label}</span>
              <span aria-hidden="true">›</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
