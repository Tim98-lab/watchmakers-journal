import { useEffect, useRef, useState } from 'react'
import { searchPdf, type PdfDocument } from '../../services/pdf/pdf'
import type { SearchHit } from '../../services/pdf/search'

type State =
  | { status: 'idle' }
  | { status: 'running'; done: number; hits: SearchHit[] }
  | { status: 'done'; hits: SearchHit[]; hasText: boolean }

/** Recherche plein texte dans le document, page par page. */
export function SearchPanel({ pdf, onGoTo }: { pdf: PdfDocument; onGoTo: (page: number) => void }) {
  const [query, setQuery] = useState('')
  const [state, setState] = useState<State>({ status: 'idle' })
  const abortRef = useRef<AbortController | null>(null)

  useEffect(() => () => abortRef.current?.abort(), [])

  const run = async () => {
    abortRef.current?.abort()
    const q = query.trim()
    if (q.length < 2) return
    const ctrl = new AbortController()
    abortRef.current = ctrl
    setState({ status: 'running', done: 0, hits: [] })
    try {
      const { hits, hasText } = await searchPdf(pdf, q, ctrl.signal, (done, partial) => {
        if (!ctrl.signal.aborted) setState({ status: 'running', done, hits: partial })
      })
      if (!ctrl.signal.aborted) setState({ status: 'done', hits, hasText })
    } catch {
      if (!ctrl.signal.aborted) setState({ status: 'done', hits: [], hasText: false })
    }
  }

  const hits = state.status === 'idle' ? [] : state.hits
  return (
    <div>
      <form
        className="search-form"
        role="search"
        onSubmit={(e) => {
          e.preventDefault()
          void run()
        }}
      >
        <input type="search" aria-label="Rechercher dans le document" placeholder="Mot ou expression" value={query} onChange={(e) => setQuery(e.target.value)} />
        <button type="submit" className="btn" disabled={query.trim().length < 2}>
          Chercher
        </button>
      </form>
      <p className="search-status" aria-live="polite">
        {state.status === 'running' && `Recherche… ${state.done} / ${pdf.numPages} pages`}
        {state.status === 'done' &&
          (state.hits.length > 0
            ? `${state.hits.reduce((s, h) => s + h.count, 0)} occurrence(s) sur ${state.hits.length} page(s). Accents et majuscules ignorés.`
            : state.hasText
              ? 'Aucune occurrence.'
              : 'Ce document n’a pas de couche texte (numérisation sans reconnaissance de caractères) : la recherche y est impossible.')}
      </p>
      {hits.length > 0 && (
        <ul className="search-hits">
          {hits.map((h) => (
            <li key={h.page}>
              <button type="button" onClick={() => onGoTo(h.page)}>
                <span className="mono">p. {h.page}</span>
                <span>{h.snippet}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
