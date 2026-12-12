import { Fragment } from 'react'
import { parseRichText } from './parseRichText'

/** Texte des contenus : `**terme**` en gras, `*titre*` en italique. */
export function RichText({ text }: { text: string }) {
  return (
    <>
      {parseRichText(text).map((s, i) =>
        s.kind === 'strong' ? (
          <strong key={i}>{s.text}</strong>
        ) : s.kind === 'em' ? (
          <em key={i}>{s.text}</em>
        ) : (
          <Fragment key={i}>{s.text}</Fragment>
        ),
      )}
    </>
  )
}
