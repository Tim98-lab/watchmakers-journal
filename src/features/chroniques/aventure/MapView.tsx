import type { ComponentType } from 'react'
import type { Location } from '../engine/types'
import { Overlay } from './Overlay'

interface MapViewProps {
  Backdrop: ComponentType
  locations: readonly Location[]
  current: string
  visited: readonly string[]
  onTravel: (id: string) => void
  onClose: () => void
}

/** Carte de l'enquête : seuls les lieux accessibles y sont marqués. */
export function MapView({ Backdrop, locations, current, visited, onTravel, onClose }: MapViewProps) {
  const others = locations.filter((l) => l.id !== current)
  return (
    <Overlay label="Carte" onClose={onClose} className="map">
      <h2 className="map__title">Carte</h2>
      <div className="map__frame">
        <Backdrop />
        {locations.map((l) => (
          <button
            key={l.id}
            type="button"
            className={`map__pin${l.id === current ? ' map__pin--here' : ''}`}
            style={{ left: `${l.map.x}%`, top: `${l.map.y}%` }}
            disabled={l.id === current}
            aria-label={l.id === current ? `${l.name} (vous êtes ici)` : `Se rendre : ${l.name}`}
            onClick={() => onTravel(l.id)}
          >
            <span aria-hidden="true" />
          </button>
        ))}
      </div>
      <ul className="map__list">
        {locations.map((l) => (
          <li key={l.id}>
            <strong>{l.name}</strong>
            {l.id === current ? (
              <span className="mono map__here">Vous êtes ici</span>
            ) : (
              <button type="button" className="btn" onClick={() => onTravel(l.id)}>
                {visited.includes(l.id) ? 'Y retourner' : 'S’y rendre'}
              </button>
            )}
          </li>
        ))}
      </ul>
      {others.length === 0 && <p className="notice">Aucun autre lieu n’est encore accessible : l’enquête vous en ouvrira d’autres.</p>}
    </Overlay>
  )
}
