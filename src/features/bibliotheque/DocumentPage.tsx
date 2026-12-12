import { useParams } from 'react-router'
import { BackLink } from '../../components/ui/BackLink'
import { PageHeader } from '../../components/ui/PageHeader'
import { PaperCard } from '../../components/ui/PaperCard'
import { getLibraryDocument } from '../../data/bibliotheque'
import { getModule } from '../../data/modules'
import { NotFoundPage } from '../../pages/NotFoundPage'
import { RightsBadge } from './RightsBadge'

export function DocumentPage() {
  const { documentId = '' } = useParams()
  const doc = getLibraryDocument(documentId)
  if (!doc) return <NotFoundPage />

  const readerPhase = getModule('bibliotheque').featuresPhase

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
            {doc.rights === 'verifie'
              ? 'Texte relevant du domaine public ; conditions de réutilisation de la numérisation vérifiées.'
              : 'Texte relevant du domaine public. Les conditions de réutilisation de la numérisation choisie restent à vérifier avant intégration.'}
          </dd>
        </dl>
      </PaperCard>

      <p className="notice">
        {doc.file
          ? `Lecture intégrée prévue en phase ${readerPhase}.`
          : `Aucun fichier intégré pour l’instant. Le lecteur PDF (zoom, recherche, signets, annotations) est prévu en phase ${readerPhase}.`}
      </p>
    </article>
  )
}
