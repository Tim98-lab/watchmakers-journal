import type { MouseEvent } from 'react'
import { useParams } from 'react-router'
import { LicensedImage } from '../../components/editorial/LicensedImage'
import { RichText } from '../../components/editorial/RichText'
import { SourceList } from '../../components/editorial/SourceList'
import '../../components/editorial/editorial.css'
import { BackLink } from '../../components/ui/BackLink'
import { FavoriteButton } from '../../components/ui/FavoriteButton'
import { PageHeader } from '../../components/ui/PageHeader'
import { PaperCard } from '../../components/ui/PaperCard'
import { DATE_KIND_LABEL, getMuseumCategory, getMuseumRecord } from '../../data/musee'
import { NotFoundPage } from '../../pages/NotFoundPage'
import type { MuseumRecord, Sourced, SourcedText } from '../../types/content'
import './musee.css'

/** Appels de note renvoyant aux sources numérotées de la fiche. */
function SourceMarks({ src, recordId }: { src: readonly number[]; recordId: string }) {
  if (src.length === 0) return null
  return (
    <sup className="src-marks">
      {src.map((i) => (
        <a key={i} href={`#${recordId}-src-${i}`} onClick={(e) => jumpTo(e, `${recordId}-src-${i}`)} aria-label={`source ${i + 1}`}>
          [{i + 1}]
        </a>
      ))}
    </sup>
  )
}

/** Le routage par hash occupe déjà le fragment d'URL : on fait défiler sans le modifier. */
function jumpTo(e: MouseEvent, id: string) {
  e.preventDefault()
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

const FIELDS: { key: keyof MuseumRecord; label: string }[] = [
  { key: 'model', label: 'Modèle' },
  { key: 'reference', label: 'Référence' },
  { key: 'calibre', label: 'Calibre' },
  { key: 'movementType', label: 'Mouvement' },
  { key: 'frequency', label: 'Fréquence' },
  { key: 'powerReserve', label: 'Réserve de marche' },
  { key: 'functions', label: 'Fonctions' },
  { key: 'location', label: 'Conservation' },
]

function TextSection({ title, items, recordId }: { title: string; items: readonly SourcedText[]; recordId: string }) {
  if (items.length === 0) return null
  return (
    <section className="section">
      <h2 className="section-title">{title}</h2>
      <div className="prose">
        {items.map((t) => (
          <p key={t.text}>
            <RichText text={t.text} />
            <SourceMarks src={t.src} recordId={recordId} />
          </p>
        ))}
      </div>
    </section>
  )
}

export function MuseumRecordPage() {
  const { recordId = '' } = useParams()
  const record = getMuseumRecord(recordId)
  if (!record) return <NotFoundPage />
  const category = getMuseumCategory(record.category)

  return (
    <article className="page" aria-labelledby="record-title">
      <BackLink to="/musee" label="Musée" />
      <PageHeader titleId="record-title" kicker={category?.title} title={record.name} tagline={record.year}>
        <FavoriteButton kind="musee" id={record.id} label={record.name} path={`/musee/${record.id}`} />
      </PageHeader>

      {record.image ? (
        <LicensedImage image={record.image} />
      ) : (
        <p className="section-intro">{record.imageNote ?? 'Aucune photographie sous licence libre n’a été trouvée pour cette montre.'}</p>
      )}

      <PaperCard title="Fiche" titleId="fiche-title">
        <dl className="facts">
          <dt>Manufacture</dt>
          <dd>
            {record.manufacture.value}
            <SourceMarks src={record.manufacture.src} recordId={record.id} />
          </dd>
          <dt>{DATE_KIND_LABEL[record.date.kind]}</dt>
          <dd>
            {record.date.value}
            <SourceMarks src={record.date.src} recordId={record.id} />
          </dd>
          {FIELDS.map(({ key, label }) => {
            const v = record[key] as Sourced | undefined
            if (!v) return null
            return [
              <dt key={`${key}-t`}>{label}</dt>,
              <dd key={`${key}-d`}>
                {v.value}
                <SourceMarks src={v.src} recordId={record.id} />
              </dd>,
            ]
          })}
        </dl>
        <p className="paper-card__note">Un champ absent n’est établi par aucune des sources consultées.</p>
      </PaperCard>

      <TextSection title="Innovations" items={record.innovations} recordId={record.id} />
      <TextSection title="Contexte historique" items={record.context} recordId={record.id} />
      <TextSection title="Anecdotes" items={record.anecdotes} recordId={record.id} />

      {record.notes.length > 0 && (
        <aside className="prose__note prose__note--pedagogique record-notes">
          <p className="prose__note-kind mono">Points discutés</p>
          <ul>
            {record.notes.map((n) => (
              <li key={n}>
                <RichText text={n} />
              </li>
            ))}
          </ul>
        </aside>
      )}

      <section className="section" aria-labelledby="sources-title">
        <h2 id="sources-title" className="section-title">
          Sources
        </h2>
        <SourceList sources={record.sources} idPrefix={`${record.id}-src`} />
      </section>
    </article>
  )
}
