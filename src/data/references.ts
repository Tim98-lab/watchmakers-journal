import type { Reference } from '../types/editorial'

/**
 * Registre des références citées par l'Académie et les Chroniques.
 * Seuls des ouvrages et documents existants y figurent ; la note précise ce que
 * chacun permet d'établir. Aucune page n'est citée sans avoir été vérifiée.
 */
export const REFERENCES: readonly Reference[] = [
  {
    id: 'saunier-1887',
    author: 'Claudius Saunier',
    title: 'Traité d’horlogerie moderne, théorique et pratique',
    publisher: 'Paris, Bureau de la Revue chronométrique',
    date: '1887 (3ᵉ éd.)',
    note: 'Ouvrage du domaine public : engrenages, échappements, organes du mouvement, pratique de l’atelier.',
  },
  {
    id: 'reymondin-1998',
    author: 'C.-A. Reymondin, G. Monnier, D. Jeanneret, U. Pelaratti',
    title: 'Théorie d’horlogerie',
    publisher: 'Fédération des Écoles Techniques (FET), Suisse',
    date: '1998',
    note: 'Manuel de référence des écoles d’horlogerie suisses : oscillateur, échappement à ancre, engrenages, réglage.',
  },
  {
    id: 'daniels-1981',
    author: 'George Daniels',
    title: 'Watchmaking',
    publisher: 'Londres, Sotheby’s Publications',
    date: '1981',
    note: 'Pratique de la construction et de la réparation, échappements, réglage.',
  },
  {
    id: 'de-carle',
    author: 'Donald de Carle',
    title: 'Practical Watch Repairing',
    publisher: 'Londres, NAG Press',
    date: '1946 (nombreuses rééditions)',
    note: 'Méthodes d’atelier : démontage, nettoyage, contrôle, huilage, réglage.',
  },
  {
    id: 'airy-1830',
    author: 'George Biddell Airy',
    title: 'On the Disturbances of Pendulums and Balances, and on the Theory of Escapements',
    publisher: 'Transactions of the Cambridge Philosophical Society, vol. 3',
    date: '1830 (mémoire lu en 1826)',
    note: 'Effet d’une impulsion selon sa position par rapport au point mort de l’oscillateur.',
  },
  {
    id: 'iso-3159',
    title: 'ISO 3159 — Horlogerie : montres-bracelets chronomètres à balancier-spiral',
    publisher: 'Organisation internationale de normalisation',
    url: 'https://www.iso.org/standard/37766.html',
    note: 'Critères de certification des chronomètres, appliqués par le COSC.',
  },
  {
    id: 'ct-6497-1',
    title: 'Communication technique 16½‴ ETA 6497-1',
    publisher: 'ETA SA Manufacture Horlogère Suisse',
    date: '2009',
    note: 'Caractéristiques, nomenclature, ordre d’assemblage et lubrification du calibre étudié dans l’Atelier.',
  },
  {
    id: 'ct-6497-2',
    title: 'Communication technique 16½‴ ETA 6497-2',
    publisher: 'ETA SA Manufacture Horlogère Suisse',
    date: '2017',
    note: 'Ordre d’assemblage par étapes et lubrifiants par étape ; règle de non-lavage du barillet.',
  },
]

export function getReference(id: string): Reference | undefined {
  return REFERENCES.find((r) => r.id === id)
}
