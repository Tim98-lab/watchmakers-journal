import { GlobalWorkerOptions, getDocument, type PDFDocumentProxy } from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import { searchPageText, type SearchHit } from './search'

/**
 * Accès à PDF.js. Le module n'est chargé qu'avec le lecteur (page chargée à la demande).
 * Les décodeurs d'images (JBIG2, JPEG 2000) et les polices standard sont servis depuis
 * public/pdfjs : les numérisations anciennes en dépendent souvent.
 */
GlobalWorkerOptions.workerSrc = workerUrl

// Adresse absolue : le worker résout les chemins relatifs depuis son propre emplacement.
const base = new URL(`${import.meta.env.BASE_URL}pdfjs/`, document.baseURI).href

export type PdfDocument = PDFDocumentProxy

/** Ouvre un PDF depuis ses octets (copiés : PDF.js transfère le tampon au worker). */
export function openPdf(data: ArrayBuffer): Promise<PdfDocument> {
  return getDocument({
    data: new Uint8Array(data.slice(0)),
    wasmUrl: `${base}wasm/`,
    standardFontDataUrl: `${base}standard_fonts/`,
    enableXfa: false,
  }).promise
}

const textCache = new WeakMap<PdfDocument, Map<number, string>>()

async function pageText(doc: PdfDocument, n: number): Promise<string> {
  let cache = textCache.get(doc)
  if (!cache) {
    cache = new Map()
    textCache.set(doc, cache)
  }
  const cached = cache.get(n)
  if (cached !== undefined) return cached
  const page = await doc.getPage(n)
  const content = await page.getTextContent()
  const text = content.items.map((i) => ('str' in i ? i.str + (i.hasEOL ? '\n' : '') : '')).join(' ')
  cache.set(n, text)
  return text
}

/**
 * Recherche plein texte, page par page. Seuls les PDF possédant une couche texte
 * (texte natif ou numérisation océrisée) peuvent être cherchés.
 */
export async function searchPdf(
  doc: PdfDocument,
  query: string,
  signal: AbortSignal,
  onProgress: (done: number, hits: SearchHit[]) => void,
): Promise<{ hits: SearchHit[]; hasText: boolean }> {
  const hits: SearchHit[] = []
  let hasText = false
  for (let n = 1; n <= doc.numPages; n++) {
    if (signal.aborted) break
    const text = await pageText(doc, n)
    if (text.trim()) hasText = true
    const hit = searchPageText(n, text, query)
    if (hit) hits.push(hit)
    if (n % 5 === 0 || n === doc.numPages) onProgress(n, [...hits])
  }
  return { hits, hasText }
}
