import type { InterventionState } from '../../../simulation/engine/types'
import { topLevelComponents } from '../../../simulation/mechanics/dependencies'
import type { ComponentCategory, MovementDefinition } from '../../../simulation/types'

/** Petite silhouette de la pièce, selon sa famille (24 unités). */
export function Glyph({ category }: { category: ComponentCategory }) {
  switch (category) {
    case 'visserie':
      return (
        <>
          <circle cx="12" cy="12" r="7" className="tg-steel" />
          <path d="M7.5 12 H16.5" className="tg-slot" />
        </>
      )
    case 'bati':
      return <path d="M3 15 Q6 7 12 8 Q18 9 21 6 L21 12 Q16 16 12 14 Q7 13 5 18 Z" className="tg-brass" />
    case 'moteur':
      return (
        <>
          <circle cx="12" cy="12" r="8" className="tg-brass" />
          <path d="M12 12 m0 -2 a2 2 0 1 1 -2 2 a4 4 0 1 1 4 4 a6 6 0 1 1 -6 -6" className="tg-spring" />
        </>
      )
    case 'reglant':
      return (
        <>
          <circle cx="12" cy="12" r="8" className="tg-ring" />
          <path d="M4 12 H20" className="tg-spring" />
          <circle cx="12" cy="12" r="1.8" className="tg-steel" />
        </>
      )
    case 'echappement':
      return (
        <>
          <circle cx="12" cy="12" r="6.5" className="tg-teeth tg-teeth--fine" />
          <circle cx="12" cy="12" r="1.5" className="tg-steel" />
        </>
      )
    case 'mise-a-l-heure':
      return <path d="M4 18 L14 6 L18 9 L9 20 Z" className="tg-steel" />
    default:
      return (
        <>
          <circle cx="12" cy="12" r="6.5" className="tg-teeth" />
          <circle cx="12" cy="12" r="1.5" className="tg-steel" />
        </>
      )
  }
}

interface TrayStripProps {
  movement: MovementDefinition
  state: InterventionState
  /** La pièce répond-elle à l'outil en main ? */
  ready: (id: string) => boolean
  basket: readonly string[]
  selected: string | null
  onTouch: (id: string) => void
}

/**
 * Plateau de l'établi, toujours visible : les pièces déposées, avec leur état
 * (sale, propre, neuve, défaut connu). Toucher une pièce lui applique l'outil en main.
 */
export function TrayStrip({ movement, state, ready, basket, selected, onTouch }: TrayStripProps) {
  const removed = topLevelComponents(movement).filter((c) => !state.parts[c.id]!.mounted)

  return (
    <section className="traystrip" aria-label={`Plateau : ${removed.length} pièce${removed.length > 1 ? 's' : ''} déposée${removed.length > 1 ? 's' : ''}`}>
      {removed.length === 0 ? (
        <p className="traystrip__empty">Plateau vide : les pièces déposées viendront ici.</p>
      ) : (
        <ul className="traystrip__list">
          {removed.map((c) => {
            const p = state.parts[c.id]!
            const defect = p.defects.some((d) => d.discovered)
            const status = defect ? 'défaut' : p.replaced ? 'neuve' : p.clean ? 'propre' : 'sale'
            const inBasket = basket.includes(c.id)
            const cls = [
              'tray-tile',
              `tray-tile--${p.replaced ? 'neuve' : p.clean ? 'propre' : 'sale'}`,
              defect ? 'tray-tile--defaut' : '',
              ready(c.id) ? 'is-ready' : '',
              inBasket ? 'is-basket' : '',
              selected === c.id ? 'is-selected' : '',
            ]
              .filter(Boolean)
              .join(' ')
            return (
              <li key={c.id}>
                <button type="button" className={cls} onClick={() => onTouch(c.id)} aria-label={`${c.name}, ${status}${inBasket ? ', dans le panier' : ''}`}>
                  <svg viewBox="0 0 24 24" className="tray-tile__glyph" aria-hidden="true">
                    <Glyph category={c.category} />
                  </svg>
                  <span className="tray-tile__name">{c.name}</span>
                  <span className="tray-tile__state mono" aria-hidden="true">
                    {inBasket ? 'panier' : status}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
