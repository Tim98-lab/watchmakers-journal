import type { LibraryDocument } from '../types/content'

/**
 * Ouvrages historiques de référence (CLAUDE.md §5.5).
 * Les auteurs étant décédés depuis plus de 70 ans, les textes relèvent du domaine public ;
 * en revanche les conditions de réutilisation de chaque numérisation doivent être vérifiées
 * avant toute intégration d'un fichier : d'où `rights: 'a-verifier'` et `file: null`.
 */
export const LIBRARY_DOCUMENTS: readonly LibraryDocument[] = [
  {
    id: 'thiout-1741',
    author: 'Antoine Thiout',
    title: 'Traité de l’horlogerie, méchanique et pratique',
    year: 1741,
    kind: 'traité',
    rights: 'a-verifier',
    file: null,
  },
  {
    id: 'lepaute-1755',
    author: 'Jean-André Lepaute',
    title: 'Traité d’horlogerie',
    year: 1755,
    kind: 'traité',
    rights: 'a-verifier',
    file: null,
  },
  {
    id: 'berthoud-1763',
    author: 'Ferdinand Berthoud',
    title: 'Essai sur l’horlogerie',
    year: 1763,
    kind: 'traité',
    rights: 'a-verifier',
    file: null,
  },
  {
    id: 'saunier-1887',
    author: 'Claudius Saunier',
    title: 'Traité d’horlogerie moderne, théorique et pratique',
    year: 1887,
    kind: 'traité',
    rights: 'a-verifier',
    file: null,
  },
]

/** Types de documents, pour le classement (CLAUDE.md §5.5). */
export const DOCUMENT_KINDS: readonly LibraryDocument['kind'][] = ['traité', 'brevet', 'dessin technique', 'catalogue', 'fiche de calibre']

/** Taille au-delà de laquelle l'import est signalé comme lourd pour un iPhone. */
export const LARGE_DOCUMENT_BYTES = 150 * 1024 * 1024

export function getLibraryDocument(id: string): LibraryDocument | undefined {
  return LIBRARY_DOCUMENTS.find((d) => d.id === id)
}
