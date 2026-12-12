import type { Investigation } from '../types/content'

/**
 * Les cinq premières enquêtes (CLAUDE.md §5.3).
 * Les repères (époque, lieu, objet) sont des faits historiques largement documentés ;
 * les sources détaillées seront jointes avec le contenu des enquêtes (phase 5).
 */
export const INVESTIGATIONS: readonly Investigation[] = [
  {
    id: 'longitude',
    number: 1,
    title: 'Le secret de la longitude',
    subtitle: 'John Harrison et la chronométrie marine',
    nature: 'historique',
    period: 'XVIIIᵉ siècle',
    place: 'Angleterre',
    subject: 'Les garde-temps marins de John Harrison',
    question: 'Comment une horloge peut-elle permettre de déterminer la longitude en mer ?',
  },
  {
    id: 'tourbillon',
    number: 2,
    title: 'L’invention du tourbillon',
    subtitle: 'Abraham-Louis Breguet',
    nature: 'historique',
    period: 'Tournant du XIXᵉ siècle',
    place: 'Paris',
    subject: 'Le régulateur à tourbillon de Breguet',
    question: 'Comment atténuer l’effet de la pesanteur sur l’organe réglant d’une montre de poche ?',
  },
  {
    id: 'tranchees',
    number: 3,
    title: 'Le temps des tranchées',
    subtitle: 'L’évolution de la montre-bracelet',
    nature: 'historique',
    period: '1914 – 1918',
    place: 'Front occidental',
    subject: 'Les montres-bracelets d’officiers',
    question: 'Pourquoi la montre a-t-elle quitté la poche pour le poignet ?',
  },
  {
    id: 'quartz',
    number: 4,
    title: 'La révolution du quartz',
    subtitle: 'Seiko Astron et la crise horlogère',
    nature: 'historique',
    period: '1969 et les années suivantes',
    place: 'Japon et Suisse',
    subject: 'Seiko Quartz Astron',
    question: 'Comment le quartz a-t-il bouleversé l’industrie horlogère mécanique ?',
  },
  {
    id: 'montre-arretee',
    number: 5,
    title: 'Le mystère de la montre arrêtée',
    subtitle: 'Enquête technique contemporaine',
    nature: 'fiction',
    period: 'Époque contemporaine',
    place: 'Un atelier d’horlogerie',
    subject: 'Calibre à définir',
    question: 'Pourquoi cette montre s’est-elle arrêtée, et comment la remettre en marche ?',
  },
]

/** Éléments que chaque enquête intégrera (CLAUDE.md §5.3). */
export const INVESTIGATION_ELEMENTS = [
  'Contexte historique et personnages',
  'Documents à examiner',
  'Opérations techniques',
  'Conclusion',
] as const

export function getInvestigation(id: string): Investigation | undefined {
  return INVESTIGATIONS.find((i) => i.id === id)
}
