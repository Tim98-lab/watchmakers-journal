import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { CALIBRES, getCalibreStatus } from '../../data/calibres'
import { DOCUMENT_KINDS } from '../../data/bibliotheque'
import { topLevelComponents } from '../../simulation/mechanics/dependencies'
import { getMovement } from '../../simulation/movements'
import { isLinked, linkKey, normalizeLinks, parseLink } from '../../services/library/componentLinks'
import { deleteDocument, updateDocument } from '../../services/storage/repositories'
import type { DocumentRecord } from '../../services/storage/records'
import type { LibraryDocument } from '../../types/content'
import { formatBytes } from '../../utils/format'

/** Calibres de l'Atelier ouverts (non verrouillés) et documentés, auxquels un document peut être rattaché. */
function linkableCalibres() {
  return CALIBRES.filter((c) => getCalibreStatus(c) !== 'verrouille' && getMovement(c.id))
}

/** Fiche du document : classement, liens vers les composants, suppression. */
export function DocumentSettings({ meta, onSaved }: { meta: DocumentRecord; onSaved: (m: DocumentRecord) => void }) {
  const navigate = useNavigate()
  const calibres = linkableCalibres()
  // Calibre affiché d'emblée : celui du premier lien existant, sinon le premier ouvert.
  const firstLinked = meta.components.length > 0 ? parseLink(meta.components[0]!).calibreId : undefined
  const [calibreId, setCalibreId] = useState(calibres.find((c) => c.id === firstLinked)?.id ?? calibres[0]?.id ?? '')
  const movement = getMovement(calibreId)
  const components = movement ? topLevelComponents(movement) : []
  const [title, setTitle] = useState(meta.title)
  const [author, setAuthor] = useState(meta.author)
  const [year, setYear] = useState(meta.year ? String(meta.year) : '')
  const [kind, setKind] = useState(meta.kind)
  // Les liens vers les autres calibres (même verrouillés) sont conservés tels quels.
  const [linked, setLinked] = useState<string[]>(() => normalizeLinks(meta.components))
  const [saved, setSaved] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)

  const save = async () => {
    const y = Number.parseInt(year, 10)
    const next: DocumentRecord = {
      ...meta,
      title: title.trim() || meta.title,
      author: author.trim(),
      year: Number.isFinite(y) ? y : null,
      kind,
      components: linked,
    }
    await updateDocument(next)
    onSaved(next)
    setSaved(true)
  }

  const toggle = (componentId: string) => {
    setSaved(false)
    const key = linkKey(calibreId, componentId)
    setLinked((l) => (l.includes(key) ? l.filter((x) => x !== key) : [...l, key]))
  }

  return (
    <div className="doc-settings">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          void save()
        }}
        onChange={() => setSaved(false)}
      >
        <label className="field">
          <span className="field__label">Titre</span>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
        </label>
        <label className="field">
          <span className="field__label">Auteur</span>
          <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)} />
        </label>
        <div className="field-row">
          <label className="field">
            <span className="field__label">Année</span>
            <input type="text" inputMode="numeric" value={year} onChange={(e) => setYear(e.target.value)} />
          </label>
          <label className="field">
            <span className="field__label">Type</span>
            <select value={kind} onChange={(e) => setKind(e.target.value as LibraryDocument['kind'])}>
              {DOCUMENT_KINDS.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
          </label>
        </div>

        {calibres.length > 1 && (
          <label className="field">
            <span className="field__label">Calibre</span>
            <select value={calibreId} onChange={(e) => setCalibreId(e.target.value)}>
              {calibres.map((c) => {
                const n = linked.filter((k) => parseLink(k).calibreId === c.id).length
                return (
                  <option key={c.id} value={c.id}>
                    {c.name}
                    {n > 0 ? ` · ${n} lié${n > 1 ? 's' : ''}` : ''}
                  </option>
                )
              })}
            </select>
          </label>
        )}

        {movement && (
          <fieldset className="doc-settings__links">
            <legend className="field__label">Composants du {movement.name} traités par ce document</legend>
            <ul>
              {components.map((c) => {
                const checked = isLinked(linked, calibreId, c.id)
                return (
                  <li key={c.id}>
                    <label>
                      <input type="checkbox" checked={checked} onChange={() => toggle(c.id)} /> {c.name}
                    </label>
                    {checked && (
                      <Link className="doc-settings__open" to={`/atelier/calibres/${calibreId}?piece=${c.id}`}>
                        fiche ›
                      </Link>
                    )}
                  </li>
                )
              })}
            </ul>
          </fieldset>
        )}

        <button type="submit" className="btn">
          Enregistrer
        </button>
        {saved && (
          <span className="search-status" role="status">
            {' '}
            Enregistré.
          </span>
        )}
      </form>

      <p className="search-status">
        Fichier : {meta.fileName} · {formatBytes(meta.size)} · importé le {new Date(meta.addedAt).toLocaleDateString('fr-FR')}
      </p>

      {confirmDelete ? (
        <div className="doc-settings__danger">
          <p>Supprimer ce document, ses signets et ses annotations de cet appareil ?</p>
          <button
            type="button"
            className="btn btn--danger"
            onClick={() => void deleteDocument(meta.id).then(() => navigate('/bibliotheque'))}
          >
            Supprimer définitivement
          </button>{' '}
          <button type="button" className="btn btn--quiet" onClick={() => setConfirmDelete(false)}>
            Annuler
          </button>
        </div>
      ) : (
        <button type="button" className="btn btn--quiet" onClick={() => setConfirmDelete(true)}>
          Supprimer le document
        </button>
      )}
    </div>
  )
}
