import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { BackLink } from '../../components/ui/BackLink'
import { FavoriteButton } from '../../components/ui/FavoriteButton'
import { getLibraryDocument } from '../../data/bibliotheque'
import { getCalibre } from '../../data/calibres'
import { countByCalibre } from '../../services/library/componentLinks'
import { openPdf, type PdfDocument } from '../../services/pdf/pdf'
import { getDocument, getDocumentFile, updateDocument } from '../../services/storage/repositories'
import type { DocumentRecord } from '../../services/storage/records'
import { DocumentSettings } from './DocumentSettings'
import { MarksPanel } from './MarksPanel'
import { PdfCanvas } from './PdfCanvas'
import { SearchPanel } from './SearchPanel'
import './bibliotheque.css'

type Panel = 'recherche' | 'notes' | 'fiche'
const ZOOMS = [0.75, 1, 1.5, 2, 3] as const

type Loaded = { status: 'loading' } | { status: 'error'; message: string } | { status: 'ready'; meta: DocumentRecord; pdf: PdfDocument }

/** Lecteur PDF : pages, zoom, recherche, signets, annotations, liens vers les composants. */
export function ReaderPage() {
  const { docId = '' } = useParams()
  const [loaded, setLoaded] = useState<Loaded>({ status: 'loading' })
  const [page, setPage] = useState(1)
  const [zoomIndex, setZoomIndex] = useState(1)
  const [panel, setPanel] = useState<Panel>('notes')
  const [pageInput, setPageInput] = useState('1')

  useEffect(() => {
    let cancelled = false
    let pdf: PdfDocument | null = null
    void (async () => {
      try {
        const [meta, data] = await Promise.all([getDocument(docId), getDocumentFile(docId)])
        if (!meta || !data) throw new Error('Document introuvable sur cet appareil.')
        pdf = await openPdf(data)
        if (cancelled) return void pdf.loadingTask.destroy()
        const start = Math.min(Math.max(1, meta.lastPage), pdf.numPages)
        setPage(start)
        setPageInput(String(start))
        setLoaded({ status: 'ready', meta, pdf })
      } catch (err) {
        if (!cancelled) setLoaded({ status: 'error', message: err instanceof Error ? err.message : 'Lecture impossible.' })
      }
    })()
    return () => {
      cancelled = true
      void pdf?.loadingTask.destroy()
    }
  }, [docId])

  // Mémorise la dernière page lue.
  const meta = loaded.status === 'ready' ? loaded.meta : null
  useEffect(() => {
    if (!meta) return
    const t = setTimeout(() => {
      void getDocument(meta.id).then((current) => current && updateDocument({ ...current, lastPage: page }))
    }, 800)
    return () => clearTimeout(t)
  }, [meta, page])

  if (loaded.status === 'loading') {
    return (
      <article className="page">
        <BackLink to="/bibliotheque" label="Bibliothèque" />
        <p className="notice">Ouverture du document…</p>
      </article>
    )
  }
  if (loaded.status === 'error') {
    return (
      <article className="page">
        <BackLink to="/bibliotheque" label="Bibliothèque" />
        <p className="notice">{loaded.message}</p>
      </article>
    )
  }

  const { pdf } = loaded
  const total = pdf.numPages
  const goTo = (n: number) => {
    const p = Math.min(Math.max(1, Math.round(n)), total)
    setPage(p)
    setPageInput(String(p))
  }
  const catalog = loaded.meta.catalogId ? getLibraryDocument(loaded.meta.catalogId) : undefined

  return (
    <article className="page page--reader" aria-labelledby="reader-title">
      <BackLink to={catalog ? `/bibliotheque/${catalog.id}` : '/bibliotheque'} label={catalog ? 'Notice' : 'Bibliothèque'} />
      <header className="reader__head">
        <p className="page-header__kicker mono">
          {loaded.meta.kind}
          {loaded.meta.year ? ` · ${loaded.meta.year}` : ''}
        </p>
        <h1 id="reader-title" className="reader__title">
          {loaded.meta.title}
        </h1>
        {loaded.meta.author && <p className="reader__author">{loaded.meta.author}</p>}
        <FavoriteButton kind="document" id={loaded.meta.id} label={loaded.meta.title} path={`/bibliotheque/lire/${loaded.meta.id}`} />
      </header>

      <div className="reader__toolbar" role="toolbar" aria-label="Navigation dans le document">
        <button type="button" className="tool" onClick={() => goTo(page - 1)} disabled={page <= 1} aria-label="Page précédente">
          ‹
        </button>
        <form
          className="reader__page"
          onSubmit={(e) => {
            e.preventDefault()
            goTo(Number(pageInput) || page)
          }}
        >
          <input
            aria-label="Numéro de page"
            inputMode="numeric"
            value={pageInput}
            onChange={(e) => setPageInput(e.target.value)}
            onBlur={() => goTo(Number(pageInput) || page)}
          />
          <span className="mono">/ {total}</span>
        </form>
        <button type="button" className="tool" onClick={() => goTo(page + 1)} disabled={page >= total} aria-label="Page suivante">
          ›
        </button>
        <span className="reader__sep" />
        <button type="button" className="tool" onClick={() => setZoomIndex((z) => Math.max(0, z - 1))} disabled={zoomIndex === 0} aria-label="Réduire">
          −
        </button>
        <span className="mono reader__zoom">{Math.round(ZOOMS[zoomIndex]! * 100)} %</span>
        <button
          type="button"
          className="tool"
          onClick={() => setZoomIndex((z) => Math.min(ZOOMS.length - 1, z + 1))}
          disabled={zoomIndex === ZOOMS.length - 1}
          aria-label="Agrandir"
        >
          +
        </button>
      </div>

      <PdfCanvas doc={pdf} page={page} zoom={ZOOMS[zoomIndex]!} />

      <div className="chips reader__tabs" role="tablist" aria-label="Outils">
        {(
          [
            ['notes', 'Signets et notes'],
            ['recherche', 'Recherche'],
            ['fiche', 'Fiche et liens'],
          ] as const
        ).map(([id, label]) => (
          <button key={id} type="button" role="tab" className="chip" aria-selected={panel === id} aria-pressed={panel === id} onClick={() => setPanel(id)}>
            {label}
          </button>
        ))}
      </div>

      <div className="biblio-panel" role="tabpanel">
        {panel === 'notes' && <MarksPanel documentId={loaded.meta.id} page={page} onGoTo={goTo} />}
        {panel === 'recherche' && <SearchPanel pdf={pdf} onGoTo={goTo} />}
        {panel === 'fiche' && (
          <DocumentSettings
            meta={loaded.meta}
            onSaved={(m) => setLoaded({ status: 'ready', meta: m, pdf })}
          />
        )}
      </div>

      {loaded.meta.components.length > 0 && panel !== 'fiche' && (
        <p className="reader__linked">
          Lié à{' '}
          {countByCalibre(loaded.meta.components).map(({ calibreId, count }, i) => (
            <span key={calibreId}>
              {i > 0 && ', '}
              {count} composant{count > 1 ? 's' : ''} du <Link to={`/atelier/calibres/${calibreId}`}>{getCalibre(calibreId)?.name ?? calibreId}</Link>
            </span>
          ))}{' '}
          (onglet « Fiche et liens »).
        </p>
      )}
    </article>
  )
}
