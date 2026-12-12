export interface RichSegment {
  kind: 'text' | 'strong' | 'em'
  text: string
}

/**
 * Découpe un texte en segments : `**gras**` et `*italique*`.
 * Les astérisques isolés (non appariés) restent du texte.
 */
export function parseRichText(text: string): RichSegment[] {
  const out: RichSegment[] = []
  const re = /\*\*([^*]+)\*\*|\*([^*]+)\*/g
  let last = 0
  for (let m = re.exec(text); m; m = re.exec(text)) {
    if (m.index > last) out.push({ kind: 'text', text: text.slice(last, m.index) })
    if (m[1] !== undefined) out.push({ kind: 'strong', text: m[1] })
    else out.push({ kind: 'em', text: m[2]! })
    last = re.lastIndex
  }
  if (last < text.length) out.push({ kind: 'text', text: text.slice(last) })
  return out
}
