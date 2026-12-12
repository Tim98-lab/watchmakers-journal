import { useId, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { DOCUMENT_KINDS, LARGE_DOCUMENT_BYTES, getLibraryDocument } from '../../data/bibliotheque'
import { addDocument, newId } from '../../services/storage/repositories'
import type { LibraryDocument } from '../../types/content'
import { formatBytes } from '../../utils/format'
import { readPdfFile, storageErrorMessage } from './readPdfFile'

/**
 * Import d'un PDF depuis l'appareil (Fichiers sur iPhone). Le fichier est copié dans la
 * base locale du navigateur : il n'est ni envoyé ni publié.
 */
export function ImportForm({ catalogId, onDone }: { catalogId?: string; onDone?: () => void }) {
  const catalog = catalogId ? getLibraryDocument(catalogId) : undefined
  const navigate = useNavigate()
  const id = useId()
  const [file, setFile] = useState<File | null>(null)
  const [title, setTitle] = useState(catalog?.title ?? '')
  const [author, setAuthor] = useState(catalog?.author ?? '')
  const [year, setYear] = useState(catalog ? String(catalog.year) : '')
  const [kind, setKind] = useState<LibraryDocument['kind']>(catalog?.kind ?? 'traité')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (!file) return
    setBusy(true)
    setError(null)
    try {
      const data = await readPdfFile(file)
      const docId = newId()
      const y = Number.parseInt(year, 10)
      await addDocument(
        {
          id: docId,
          title: title.trim() || file.name.replace(/\.pdf$/i, ''),
          author: author.trim(),
          year: Number.isFinite(y) ? y : null,
          kind,
          catalogId: catalog?.id ?? null,
          fileName: file.name,
          size: file.size,
          components: [],
          addedAt: Date.now(),
          lastPage: 1,
        },
        data,
      )
      onDone?.()
      void navigate(`/bibliotheque/lire/${docId}`)
    } catch (err) {
      setError(storageErrorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className="import-form" onSubmit={(e) => void submit(e)}>
      <label className="field" htmlFor={`${id}-file`}>
        <span className="field__label">Fichier PDF</span>
        <input
          id={`${id}-file`}
          type="file"
          accept="application/pdf,.pdf"
          required
          onChange={(e) => {
            const f = e.target.files?.[0] ?? null
            setFile(f)
            if (f && !title) setTitle(f.name.replace(/\.pdf$/i, ''))
          }}
        />
      </label>
      {file && file.size > LARGE_DOCUMENT_BYTES && (
        <p className="notice">
          Fichier lourd ({formatBytes(file.size)}) : l’import peut échouer sur un iPhone si l’espace de stockage du
          navigateur est insuffisant.
        </p>
      )}
      <label className="field" htmlFor={`${id}-title`}>
        <span className="field__label">Titre</span>
        <input id={`${id}-title`} type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
      </label>
      <label className="field" htmlFor={`${id}-author`}>
        <span className="field__label">Auteur</span>
        <input id={`${id}-author`} type="text" value={author} onChange={(e) => setAuthor(e.target.value)} />
      </label>
      <div className="field-row">
        <label className="field" htmlFor={`${id}-year`}>
          <span className="field__label">Année</span>
          <input id={`${id}-year`} type="text" inputMode="numeric" value={year} onChange={(e) => setYear(e.target.value)} />
        </label>
        <label className="field" htmlFor={`${id}-kind`}>
          <span className="field__label">Type</span>
          <select id={`${id}-kind`} value={kind} onChange={(e) => setKind(e.target.value as LibraryDocument['kind'])}>
            {DOCUMENT_KINDS.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
        </label>
      </div>
      {error && (
        <p className="notice" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="btn" disabled={!file || busy}>
        {busy ? 'Import en cours…' : 'Importer'}
      </button>
      <p className="import-form__note">
        Le fichier reste sur cet appareil. Vérifiez que vous pouvez le conserver : œuvre du domaine public, numérisation
        dont les conditions le permettent, ou document vous appartenant.
      </p>
    </form>
  )
}
