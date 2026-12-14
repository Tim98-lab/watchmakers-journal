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
    id: 'seiko-musee-spring-drive',
    title: 'Spring Drive (jalons de l’histoire de Seiko)',
    publisher: 'The Seiko Museum Ginza',
    url: 'https://museum.seiko.co.jp/en/seiko_history/milestone/a6946f3e0078a97d44d08dd303293ba0d8ca8430/',
    note: 'Développement à partir de 1982, calibre 7R68 commercialisé le 11 décembre 1999 ; principe (quartz à 32 768 Hz alimenté par le ressort, frein électromagnétique), écart mensuel annoncé inférieur à ±15 s, absence de pile et d’accumulateur.',
  },
  {
    id: 'seiko-spring-drive',
    title: 'Spring Drive : connaissances',
    publisher: 'Seiko Watch Corporation',
    url: 'https://www.seikowatches.com/us-en/customerservice/knowledge/springdrive-knowledge',
    note: 'Le ressort comme seule source d’énergie ; régulateur Tri-synchro (production d’électricité, référence à quartz, freinage de la roue glissante) ; précision annoncée de 1 s par jour.',
  },
  {
    id: 'citizen-crystron',
    title: 'Crystron Solar Cell (1976)',
    publisher: 'Citizen Watch Co.',
    url: 'https://citizenwatch-global.com/milanosalone/2014/product/crystronsolarcell_en.html',
    note: 'Première montre-bracelet analogique à quartz alimentée par la lumière, cellules solaires visibles sur le cadran ; origine des montres Eco-Drive.',
  },
  {
    id: 'sothebys-gmt',
    title: 'The Rolex GMT-Master: A Complete Collector’s Guide',
    publisher: 'Sotheby’s',
    url: 'https://www.sothebys.com/en/articles/the-rolex-gmt-master-the-complete-collectors-guide',
    note: 'Référence 6542 conçue pour les équipages de Pan Am ; aiguille des 24 heures et lunette tournante graduée sur 24 heures.',
  },
  {
    id: 'icom-cc-2008',
    title: 'Terminologie de la conservation-restauration du patrimoine culturel matériel (résolution)',
    publisher: 'ICOM-CC, 15ᵉ conférence triennale, New Delhi',
    date: '2008',
    url: 'https://icom-cc.org/en/terminology-for-conservation',
    note: 'Définitions de la conservation préventive, de la conservation curative et de la restauration ; respect de la signification et des propriétés physiques du bien.',
  },
  {
    id: 'ecco-2003',
    title: 'E.C.C.O. Professional Guidelines II : Code of Ethics',
    publisher: 'European Confederation of Conservator-Restorers’ Organisations',
    date: '2003',
    url: 'https://www.wipo.int/tk/en/databases/creative_heritage/docs/ecco_guidelines.pdf',
    note: 'Déontologie du conservateur-restaurateur : documentation conservée pour référence future, information du propriétaire et conseils d’entretien.',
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
