import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { DOCUMENT_KINDS } from '../../data/bibliotheque'
import { topLevelComponents } from '../../simulation/mechanics/dependencies'
import { getMovement } from '../../simulation/movements'
import { deleteDocument, updateDocument } from '../../services/storage/repositories'
import type { DocumentRecord } from '../../services/storage/records'
import type { LibraryDocument } from '../../types/content'
import { formatBytes } from '../../utils/format'

/** Le calibre documenté de l'Atelier, auquel les documents peuvent être rattachés. */
const CALIBRE_ID = 'unitas-6497'

/** Fiche du document : classement, liens vers les composants, suppression. */
export function DocumentSettings({ meta, onSaved }: { meta: DocumentRecord; onSaved: (m: DocumentRecord) => void }) {
  const navigate = useNavigate()
  const movement = getMovement(CALIBRE_ID)
  const components = movement ? topLevelComponents(movement) : []
  const [title, setTitle] = useState(meta.title)
  const [author, setAuthor] = useState(meta.author)
  const [year, setYear] = useState(meta.year ? String(meta.year) : '')
  const [kind, setKind] = useState(meta.kind)
  const [linked, setLinked] = useState<string[]>(meta.components)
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

  const toggle = (id: string) => {
    setSaved(false)
    setLinked((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]))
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

        {movement && (
          <fieldset className="doc-settings__links">
            <legend className="field__label">Composants du {movement.name} traités par ce document</legend>
            <ul>
              {components.map((c) => (
                <li key={c.id}>
                  <label>
                    <input type="checkbox" checked={linked.includes(c.id)} onChange={() => toggle(c.id)} /> {c.name}
                  </label>
                  {linked.includes(c.id) && (
                    <Link className="doc-settings__open" to={`/atelier/calibres/${CALIBRE_ID}?piece=${c.id}`}>
                      fiche ›
                    </Link>
                  )}
                </li>
              ))}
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
