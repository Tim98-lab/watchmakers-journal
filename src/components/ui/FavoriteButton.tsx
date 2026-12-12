import { isFavorite, toggleFavorite } from '../../services/storage/repositories'
import type { FavoriteKind } from '../../services/storage/records'
import { useLiveData } from '../../services/storage/useLiveData'
import './ui.css'

interface FavoriteButtonProps {
  kind: FavoriteKind
  id: string
  label: string
  path: string
}

/** Marque un contenu comme favori ; la liste des favoris est tenue dans le Journal. */
export function FavoriteButton({ kind, id, label, path }: FavoriteButtonProps) {
  const key = `${kind}:${id}`
  const fav = useLiveData(() => isFavorite(key), ['favorites'], [key])
  if (fav.status === 'error') return null
  const on = fav.status === 'ready' && fav.data
  return (
    <button
      type="button"
      className={`fav-button${on ? ' fav-button--on' : ''}`}
      aria-pressed={on}
      disabled={fav.status === 'loading'}
      onClick={() => void toggleFavorite({ key, kind, label, path })}
    >
      <span aria-hidden="true">{on ? '★' : '☆'}</span> {on ? 'Dans les favoris' : 'Ajouter aux favoris'}
    </button>
  )
}
