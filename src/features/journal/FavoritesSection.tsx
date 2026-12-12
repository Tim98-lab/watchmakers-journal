import { Link } from 'react-router'
import { toggleFavorite } from '../../services/storage/repositories'
import type { FavoriteKind, FavoriteRecord } from '../../services/storage/records'

const KIND_LABEL: Record<FavoriteKind, string> = {
  lecon: 'Leçon',
  musee: 'Musée',
  chronique: 'Enquête',
  document: 'Document',
  piece: 'Composant',
}

export function FavoritesSection({ favorites }: { favorites: readonly FavoriteRecord[] }) {
  return (
    <section className="section" aria-labelledby="favoris-title">
      <h2 id="favoris-title" className="section-title">
        Favoris
      </h2>
      {favorites.length === 0 ? (
        <p className="notice">Aucun favori. Le bouton ☆ figure sur les leçons, les fiches du Musée, les enquêtes, les documents et les fiches de composants.</p>
      ) : (
        <ul className="link-list__plain">
          {favorites.map((f) => (
            <li key={f.key} className="fav-row">
              <Link to={f.path} className="link-list__item">
                <span className="link-list__kind mono">{KIND_LABEL[f.kind]}</span>
                <span>{f.label}</span>
                <span aria-hidden="true">›</span>
              </Link>
              <button type="button" className="tool tool--small" aria-label={`Retirer ${f.label} des favoris`} onClick={() => void toggleFavorite(f)}>
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
