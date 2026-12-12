import { getReference } from '../../data/references'
import type { MuseumSource } from '../../types/content'
import { RichText } from './RichText'
import './editorial.css'

/** Références d'une leçon, tirées du registre commun. */
export function ReferenceList({ ids }: { ids: readonly string[] }) {
  const refs = ids.map(getReference).filter((r) => r !== undefined)
  if (refs.length === 0) return null
  return (
    <ol className="sources">
      {refs.map((r) => (
        <li key={r.id}>
          {r.author && <span>{r.author}, </span>}
          <cite>
            {r.url ? (
              <a href={r.url} target="_blank" rel="noreferrer">
                {r.title}
              </a>
            ) : (
              r.title
            )}
          </cite>
          {r.publisher && <span>, {r.publisher}</span>}
          {r.date && <span>, {r.date}</span>}.{r.note && (
            <span className="sources__note">
              {' '}
              <RichText text={r.note} />
            </span>
          )}
        </li>
      ))}
    </ol>
  )
}

/** Sources numérotées d'une fiche du Musée ou d'une enquête ; les appels [n] y renvoient. */
export function SourceList({ sources, idPrefix }: { sources: readonly MuseumSource[]; idPrefix?: string }) {
  return (
    <ol className="sources">
      {sources.map((s, i) => (
        <li key={`${s.title}-${i}`} id={idPrefix ? `${idPrefix}-${i}` : undefined}>
          <cite>
            {s.url ? (
              <a href={s.url} target="_blank" rel="noreferrer">
                {s.title}
              </a>
            ) : (
              s.title
            )}
          </cite>
          <span>, {s.publisher}</span>
          {s.date && <span>, {s.date}</span>}.
        </li>
      ))}
    </ol>
  )
}
