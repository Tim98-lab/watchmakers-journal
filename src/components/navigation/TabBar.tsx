import { NavLink } from 'react-router'
import { MODULES } from '../../data/modules'
import { ModuleIcon } from './ModuleIcon'
import './TabBar.css'

/** Barre d'onglets inférieure, accessible au pouce sur iPhone en mode portrait. */
export function TabBar() {
  return (
    <nav className="tabbar" aria-label="Modules">
      <ul className="tabbar__list">
        {MODULES.map((m) => (
          <li key={m.id}>
            <NavLink to={`/${m.path}`} className="tabbar__link">
              <ModuleIcon id={m.id} />
              <span className="tabbar__label">{m.shortTitle}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
