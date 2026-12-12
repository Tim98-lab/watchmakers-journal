import { useParams } from 'react-router'
import { BackLink } from '../../components/ui/BackLink'
import { EntryCard, EntryGrid } from '../../components/ui/EntryCard'
import { PageHeader } from '../../components/ui/PageHeader'
import { PaperCard } from '../../components/ui/PaperCard'
import { getLibraryDocument } from '../../data/bibliotheque'
import { NotFoundPage } from '../../pages/NotFoundPage'
import { listDocuments } from '../../services/storage/repositories'
import { useLiveData } from '../../services/storage/useLiveData'
import { formatBytes } from '../../utils/format'
import { ImportForm } from './ImportForm'
import { RightsBadge } from './RightsBadge'
import './bibliotheque.css'

/** Notice d'un ouvrage de référence, et exemplaires importés par l'utilisateur. */
export function DocumentPage() {
  const { documentId = '' } = useParams()
  const docs = useLiveData(listDocuments, ['documents'])
  const doc = getLibraryDocument(documentId)
  if (!doc) return <NotFoundPage />
  const copies = docs.status === 'ready' ? docs.data.filter((d) => d.catalogId === doc.id) : []

  return (
    <article className="page" aria-labelledby="doc-title">
      <BackLink to="/bibliotheque" label="Bibliothèque" />
      <PageHeader titleId="doc-title" kicker={`${doc.kind} · ${doc.year}`} title={doc.title} tagline={doc.author}>
        <RightsBadge status={doc.rights} />
      </PageHeader>

      <PaperCard title="Notice" titleId="notice-title">
        <dl className="facts">
          <dt>Auteur</dt>
          <dd>{doc.author}</dd>
          <dt>Titre</dt>
          <dd>{doc.title}</dd>
          <dt>Année</dt>
          <dd>{doc.year}</dd>
          <dt>Type</dt>
          <dd>{doc.kind}</dd>
          <dt>Droits</dt>
          <dd>
            Texte relevant du domaine public. Aucune numérisation n’est livrée avec l’application : leurs conditions de
            réutilisation varient d’une bibliothèque à l’autre.
          </dd>
        </dl>
      </PaperCard>

      <section className="section" aria-labelledby="copies-title">
        <h2 id="copies-title" className="section-title">
          Votre exemplaire
        </h2>
        {copies.length > 0 && (
          <EntryGrid label="Exemplaires importés">
            {copies.map((c) => (
              <li key={c.id}>
                <EntryCard to={`/bibliotheque/lire/${c.id}`} title={c.fileName} subtitle={`${formatBytes(c.size)} · page ${c.lastPage}`} />
              </li>
            ))}
          </EntryGrid>
        )}
        <div className="biblio-panel">
          <p className="section-intro">
            Importez une numérisation de cet ouvrage obtenue auprès d’une bibliothèque numérique, dans le respect de ses
            conditions d’utilisation. Elle sera rangée sous cette notice.
          </p>
          <ImportForm catalogId={doc.id} />
        </div>
      </section>
    </article>
  )
}
