import { Link } from 'react-router'
import { isLinked } from '../../services/library/componentLinks'
import { listDocuments } from '../../services/storage/repositories'
import { useLiveData } from '../../services/storage/useLiveData'

/** Documents de la Bibliothèque rattachés à un composant d'un calibre (liens posés par l'utilisateur). */
export function ComponentDocuments({ calibreId, componentId }: { calibreId: string; componentId: string }) {
  const docs = useLiveData(listDocuments, ['documents'])
  if (docs.status !== 'ready') return null
  const linked = docs.data.filter((d) => isLinked(d.components, calibreId, componentId))
  if (linked.length === 0) return null
  return (
    <div className="component-entry__field">
      <h4>Documents de la Bibliothèque</h4>
      <ul>
        {linked.map((d) => (
          <li key={d.id}>
            <Link to={`/bibliotheque/lire/${d.id}`}>{d.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
