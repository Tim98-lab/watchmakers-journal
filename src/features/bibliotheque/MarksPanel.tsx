import { useState } from 'react'
import { deleteMark, listMarks, newId, saveMark } from '../../services/storage/repositories'
import { useLiveData } from '../../services/storage/useLiveData'

/** Signets et annotations du document ; la page courante peut être marquée ou annotée. */
export function MarksPanel({ documentId, page, onGoTo }: { documentId: string; page: number; onGoTo: (page: number) => void }) {
  const marks = useLiveData(() => listMarks(documentId), ['marks'], [documentId])
  const [text, setText] = useState('')
  const list = marks.status === 'ready' ? marks.data : []
  const bookmark = list.find((m) => m.kind === 'signet' && m.page === page)

  const toggleBookmark = () => {
    if (bookmark) void deleteMark(bookmark.id)
    else void saveMark({ id: newId(), documentId, page, kind: 'signet', text: '', createdAt: Date.now() })
  }

  const addNote = () => {
    const t = text.trim()
    if (!t) return
    void saveMark({ id: newId(), documentId, page, kind: 'annotation', text: t, createdAt: Date.now() }).then(() => setText(''))
  }

  return (
    <div className="marks">
      <button type="button" className={`btn${bookmark ? '' : ' btn--quiet'}`} aria-pressed={!!bookmark} onClick={toggleBookmark}>
        {bookmark ? `Page ${page} marquée · retirer le signet` : `Marquer la page ${page}`}
      </button>

      <form
        className="marks__form"
        onSubmit={(e) => {
          e.preventDefault()
          addNote()
        }}
      >
        <label className="field">
          <span className="field__label">Annotation sur la page {page}</span>
          <textarea rows={3} value={text} onChange={(e) => setText(e.target.value)} />
        </label>
        <button type="submit" className="btn" disabled={!text.trim()}>
          Ajouter l’annotation
        </button>
      </form>

      {marks.status === 'error' && <p className="notice">Base locale indisponible.</p>}
      {list.length === 0 && marks.status === 'ready' && <p className="search-status">Aucun signet ni annotation.</p>}
      {list.length > 0 && (
        <ul className="marks__list">
          {list.map((m) => (
            <li key={m.id} className={m.page === page ? 'marks__item marks__item--current' : 'marks__item'}>
              <button type="button" className="marks__go" onClick={() => onGoTo(m.page)}>
                <span className="mono">{m.kind === 'signet' ? '❘ signet' : '✎ note'} · p. {m.page}</span>
                {m.text && <span className="marks__text">{m.text}</span>}
              </button>
              <button type="button" className="tool tool--small" aria-label={`Supprimer (${m.kind}, page ${m.page})`} onClick={() => void deleteMark(m.id)}>
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
