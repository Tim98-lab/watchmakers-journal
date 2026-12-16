import { useState } from 'react'
import { Link } from 'react-router'
import { CALIBRES } from '../../data/calibres'
import { deleteNote, newId, saveNote } from '../../services/storage/repositories'
import type { FavoriteRecord, NoteRecord } from '../../services/storage/records'
import { formatDate } from './snapshot'

interface Draft {
  id: string | null
  title: string
  body: string
  target: string
}

const EMPTY: Draft = { id: null, title: '', body: '', target: '' }

/** Notes personnelles, rattachables à un calibre ou à un contenu mis en favori. */
export function NotesSection({ notes, favorites }: { notes: readonly NoteRecord[]; favorites: readonly FavoriteRecord[] }) {
  const [draft, setDraft] = useState<Draft | null>(null)
  const [confirmId, setConfirmId] = useState<string | null>(null)

  const targets = [
    ...CALIBRES.map((c) => ({ path: `/atelier/calibres/${c.id}`, label: `Calibre ${c.name}` })),
    ...favorites.map((f) => ({ path: f.path, label: f.label })),
  ]

  const submit = async () => {
    if (!draft || !(draft.title.trim() || draft.body.trim())) return
    const now = Date.now()
    const previous = draft.id ? notes.find((n) => n.id === draft.id) : undefined
    const target = targets.find((t) => t.path === draft.target)
    await saveNote({
      id: draft.id ?? newId(),
      title: draft.title.trim() || draft.body.trim().slice(0, 40),
      body: draft.body.trim(),
      ...(target ? { target } : {}),
      createdAt: previous?.createdAt ?? now,
      updatedAt: now,
    })
    setDraft(null)
  }

  return (
    <section className="section" aria-labelledby="notes-title">
      <h2 id="notes-title" className="section-title">
        Notes personnelles
      </h2>

      {draft ? (
        <form
          className="biblio-panel"
          onSubmit={(e) => {
            e.preventDefault()
            void submit()
          }}
        >
          <label className="field">
            <span className="field__label">Titre</span>
            <input type="text" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
          </label>
          <label className="field">
            <span className="field__label">Note</span>
            <textarea rows={5} value={draft.body} onChange={(e) => setDraft({ ...draft, body: e.target.value })} />
          </label>
          <label className="field">
            <span className="field__label">Rattacher à</span>
            <select value={draft.target} onChange={(e) => setDraft({ ...draft, target: e.target.value })}>
              <option value="">— aucun contenu —</option>
              {targets.map((t) => (
                <option key={t.path} value={t.path}>
                  {t.label}
                </option>
              ))}
            </select>
          </label>
          <div className="journal-item__actions">
            <button type="submit" className="btn" disabled={!(draft.title.trim() || draft.body.trim())}>
              Enregistrer
            </button>
            <button type="button" className="btn btn--quiet" onClick={() => setDraft(null)}>
              Annuler
            </button>
          </div>
          <p className="import-form__note">Les contenus mis en favoris apparaissent dans la liste « Rattacher à ».</p>
        </form>
      ) : (
        <button type="button" className="btn" onClick={() => setDraft(EMPTY)}>
          Nouvelle note
        </button>
      )}

      {notes.length > 0 && (
        <ul className="journal-list">
          {notes.map((n) => (
            <li key={n.id} className="journal-item">
              <p className="journal-item__title">{n.title}</p>
              <p className="journal-item__meta mono">
                {formatDate(n.updatedAt)}
                {n.target && (
                  <>
                    {' · '}
                    <Link to={n.target.path}>{n.target.label}</Link>
                  </>
                )}
              </p>
              {n.body && <p className="journal-item__text journal-item__text--pre">{n.body}</p>}
              <div className="journal-item__actions">
                <button
                  type="button"
                  className="btn btn--quiet"
                  onClick={() => setDraft({ id: n.id, title: n.title, body: n.body, target: n.target?.path ?? '' })}
                >
                  Modifier
                </button>
                {confirmId === n.id ? (
                  <button type="button" className="btn btn--danger" onClick={() => void deleteNote(n.id)}>
                    Confirmer
                  </button>
                ) : (
                  <button type="button" className="btn btn--quiet" onClick={() => setConfirmId(n.id)}>
                    Supprimer
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
