/**
 * Liens entre un document de la Bibliothèque et des composants de l'Atelier.
 *
 * Un lien est enregistré sous la forme `calibre/composant` (ex. `eta-2824-2/barillet`) :
 * plusieurs calibres partagent des identifiants de pièces (`barillet`, `ancre`…), un
 * identifiant seul serait ambigu.
 *
 * Compatibilité : avant l'arrivée d'un deuxième calibre, les liens étaient enregistrés sans
 * calibre ; ils désignent tous des pièces du Unitas 6497 (seul calibre liable alors). Ils sont
 * lus comme tels, sans migration de la base, et réécrits au format complet au prochain
 * enregistrement de la fiche du document.
 */

/** Calibre des liens enregistrés avant l'introduction du format `calibre/composant`. */
export const LEGACY_CALIBRE_ID = 'unitas-6497'

export interface ComponentLink {
  calibreId: string
  componentId: string
}

export function linkKey(calibreId: string, componentId: string): string {
  return `${calibreId}/${componentId}`
}

export function parseLink(key: string): ComponentLink {
  const slash = key.indexOf('/')
  return slash < 0 ? { calibreId: LEGACY_CALIBRE_ID, componentId: key } : { calibreId: key.slice(0, slash), componentId: key.slice(slash + 1) }
}

/** Réécrit des liens au format complet (sans doublon, ordre conservé). */
export function normalizeLinks(keys: readonly string[]): string[] {
  const out: string[] = []
  for (const k of keys) {
    const { calibreId, componentId } = parseLink(k)
    const full = linkKey(calibreId, componentId)
    if (!out.includes(full)) out.push(full)
  }
  return out
}

export function isLinked(keys: readonly string[], calibreId: string, componentId: string): boolean {
  return keys.some((k) => {
    const l = parseLink(k)
    return l.calibreId === calibreId && l.componentId === componentId
  })
}

/** Nombre de composants liés, par calibre, dans l'ordre de première apparition. */
export function countByCalibre(keys: readonly string[]): { calibreId: string; count: number }[] {
  const counts = new Map<string, number>()
  for (const k of normalizeLinks(keys)) {
    const { calibreId } = parseLink(k)
    counts.set(calibreId, (counts.get(calibreId) ?? 0) + 1)
  }
  return [...counts].map(([calibreId, count]) => ({ calibreId, count }))
}
