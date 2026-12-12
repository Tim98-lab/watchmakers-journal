/** Normalise un texte pour la recherche : minuscules, sans accents, espaces réduits. */
export function normalizeForSearch(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[’']/g, "'")
    .replace(/\s+/g, ' ')
    .toLowerCase()
}

export interface SearchHit {
  page: number
  /** Extrait autour de la première occurrence. */
  snippet: string
  count: number
}

/**
 * Cherche `query` dans le texte d'une page. Les accents et la casse sont ignorés,
 * ce qui convient à l'orthographe ancienne des traités (« méchanique », « horlogerie »).
 */
export function searchPageText(page: number, text: string, query: string, context = 50): SearchHit | null {
  const q = normalizeForSearch(query.trim())
  if (q.length < 2) return null
  // La normalisation NFD ne change pas la longueur une fois les diacritiques retirés
  // de la même manière dans les deux chaînes : on travaille sur la version normalisée.
  const hay = normalizeForSearch(text)
  let index = hay.indexOf(q)
  if (index < 0) return null
  const first = index
  let count = 0
  while (index >= 0) {
    count++
    index = hay.indexOf(q, index + q.length)
  }
  const start = Math.max(0, first - context)
  const end = Math.min(hay.length, first + q.length + context)
  const flat = text.replace(/\s+/g, ' ')
  // Extrait pris dans le texte d'origine, aux positions approchées de la version normalisée.
  const snippet = `${start > 0 ? '…' : ''}${flat.slice(start, end).trim()}${end < hay.length ? '…' : ''}`
  return { page, snippet, count }
}
