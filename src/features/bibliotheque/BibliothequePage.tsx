import { useState } from 'react'
import { EntryCard, EntryGrid } from '../../components/ui/EntryCard'
import { PageHeader } from '../../components/ui/PageHeader'
import { StatusBadge } from '../../components/ui/PhaseBadge'
import { DOCUMENT_KINDS, LIBRARY_DOCUMENTS } from '../../data/bibliotheque'
import { getModule } from '../../data/modules'
import { listDocuments, listFavorites } from '../../services/storage/repositories'
import { useLiveData } from '../../services/storage/useLiveData'
import type { DocumentRecord } from '../../services/storage/records'
import { formatBytes } from '../../utils/format'
import { ImportForm } from './ImportForm'
import { RightsBadge } from './RightsBadge'
import './bibliotheque.css'

type Filter = 'tous' | 'favoris' | DocumentRecord['kind']
type Sort = 'titre' | 'annee' | 'ajout'

async function loadLibrary() {
  const [docs, favs] = await Promise.all([listDocuments(), listFavorites()])
  return { docs, favorites: new Set(favs.filter((f) => f.kind === 'document').map((f) => f.key.slice('document:'.length))) }
}

function sortDocs(docs: DocumentRecord[], sort: Sort): DocumentRecord[] {
  const copy = [...docs]
  if (sort === 'annee') copy.sort((a, b) => (a.year ?? 9999) - (b.year ?? 9999))
  else if (sort === 'ajout') copy.sort((a, b) => b.addedAt - a.addedAt)
  return copy
}

export function BibliothequePage() {
  const m = getModule('bibliotheque')
  const library = useLiveData(loadLibrary, ['documents', 'favorites'])
  const [filter, setFilter] = useState<Filter>('tous')
  const [sort, setSort] = useState<Sort>('titre')
  const [importing, setImporting] = useState(false)

  const docs = library.status === 'ready' ? library.data.docs : []
  const shown = sortDocs(
    docs.filter((d) => (filter === 'tous' ? true : filter === 'favoris' ? library.status === 'ready' && library.data.favorites.has(d.id) : d.kind === filter)),
    sort,
  )

  return (
    <article className="page page--wide" aria-labelledby="biblio-title">
      <PageHeader titleId="biblio-title" icon="bibliotheque" kicker={`Module ${m.numeral}`} title={m.title} tagline={m.tagline} />

      <section className="section" aria-labelledby="mes-docs-title">
        <h2 id="mes-docs-title" className="section-title">
          Mes documents
        </h2>
        <p className="section-intro">
          Importez vos PDF (traités, brevets, catalogues, fiches de calibre) : ils sont lus avec zoom, recherche, signets
          et annotations, et restent sur cet appareil, consultables hors connexion.
        </p>

        {importing ? (
          <div className="biblio-panel">
            <ImportForm onDone={() => setImporting(false)} />
            <button type="button" className="btn btn--quiet" onClick={() => setImporting(false)}>
              Annuler
            </button>
          </div>
        ) : (
          <button type="button" className="btn" onClick={() => setImporting(true)}>
            Importer un PDF
          </button>
        )}

        {library.status === 'error' && <p className="notice">Base locale indisponible : {library.error.message}</p>}

        {docs.length > 0 && (
          <div className="biblio-filters">
            <div className="chips" role="group" aria-label="Classement">
              {(['tous', 'favoris', ...DOCUMENT_KINDS] as Filter[]).map((f) => (
                <button key={f} type="button" className="chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>
                  {f === 'tous' ? 'Tous' : f === 'favoris' ? '★ Favoris' : f}
                </button>
              ))}
            </div>
            <label className="biblio-sort">
              Trier par{' '}
              <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
                <option value="titre">titre</option>
                <option value="annee">année</option>
                <option value="ajout">date d’import</option>
              </select>
            </label>
          </div>
        )}

        {library.status === 'ready' && docs.length === 0 && !importing && (
          <p className="notice">Aucun document importé pour l’instant.</p>
        )}
        {docs.length > 0 && shown.length === 0 && <p className="notice">Aucun document dans ce classement.</p>}

        {shown.length > 0 && (
          <EntryGrid label="Mes documents">
            {shown.map((d) => (
              <li key={d.id}>
                <EntryCard
                  to={`/bibliotheque/lire/${d.id}`}
                  title={d.title}
                  subtitle={[d.author, d.year].filter(Boolean).join(', ') || d.fileName}
                  meta={<StatusBadge tone="muted">{`${d.kind} · ${formatBytes(d.size)}`}</StatusBadge>}
                />
              </li>
            ))}
          </EntryGrid>
        )}
      </section>

      <section className="section" aria-labelledby="ouvrages-title">
        <h2 id="ouvrages-title" className="section-title">
          Ouvrages de référence
        </h2>
        <p className="section-intro">
          Les textes relèvent du domaine public, mais chaque numérisation a ses propres conditions de réutilisation :
          aucune n’est livrée avec l’application. Ouvrez une notice pour y rattacher votre exemplaire.
        </p>
        <EntryGrid label="Ouvrages">
          {LIBRARY_DOCUMENTS.map((d) => {
            const copies = docs.filter((x) => x.catalogId === d.id).length
            return (
              <li key={d.id}>
                <EntryCard
                  to={`/bibliotheque/${d.id}`}
                  title={d.title}
                  subtitle={`${d.author}, ${d.year}`}
                  meta={copies > 0 ? <StatusBadge tone="done">Exemplaire importé</StatusBadge> : <RightsBadge status={d.rights} />}
                />
              </li>
            )
          })}
        </EntryGrid>
      </section>
    </article>
  )
}
