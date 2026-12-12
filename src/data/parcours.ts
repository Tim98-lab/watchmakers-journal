import type { Parcours } from '../types/content'

/** Les six parcours de l'Académie (CLAUDE.md §5.2). */
export const PARCOURS: readonly Parcours[] = [
  {
    id: 'anatomie',
    numeral: 'I',
    title: 'Anatomie horlogère',
    summary: 'Les organes d’un mouvement mécanique, leur rôle et leur agencement.',
    topics: [
      'Platine, ponts et coqs',
      'Organe moteur : barillet et ressort',
      'Rouage de finissage',
      'Échappement',
      'Organe réglant : balancier-spiral',
      'Minuterie, remontoir et mise à l’heure',
    ],
  },
  {
    id: 'transmission',
    numeral: 'II',
    title: 'Transmission d’énergie',
    summary: 'Du ressort de barillet à l’échappement : comment l’énergie circule et se perd.',
    topics: [
      'Ressort de barillet et couple moteur',
      'Engrenages et profils de denture',
      'Rapports de transmission',
      'Pivots, pierres et frottements',
    ],
  },
  {
    id: 'regulation',
    numeral: 'III',
    title: 'Régulation',
    summary: 'L’oscillateur et l’échappement : ce qui donne à la montre sa précision.',
    topics: [
      'Balancier-spiral et isochronisme',
      'Échappement à ancre suisse',
      'Amplitude, marche et repère',
      'Dispositifs de réglage',
      'Influence des positions',
    ],
  },
  {
    id: 'complications',
    numeral: 'IV',
    title: 'Complications',
    summary: 'Les mécanismes qui ajoutent des fonctions à l’affichage de l’heure.',
    topics: [
      'Chronographe : roue à colonnes et commande à cames',
      'Quantièmes simple, annuel et perpétuel',
      'Phases de lune',
      'Répétition minutes',
      'Tourbillon',
    ],
  },
  {
    id: 'technologies',
    numeral: 'V',
    title: 'Technologies horlogères',
    summary: 'Les innovations qui ont transformé la montre au fil des siècles.',
    topics: [
      'Remontage automatique',
      'Systèmes antichocs',
      'Matériaux des spiraux',
      'Montres électroniques et quartz',
    ],
  },
  {
    id: 'expertise',
    numeral: 'VI',
    title: 'Expertise et restauration',
    summary: 'La démarche de l’horloger face à un mouvement à réviser.',
    topics: [
      'Démontage méthodique',
      'Nettoyage et inspection',
      'Lubrification',
      'Diagnostic des pannes',
      'Contrôle au chronocomparateur',
    ],
  },
]

/** Formes de contenu prévues pour chaque parcours (CLAUDE.md §5.2). */
export const PARCOURS_CONTENT_TYPES = [
  'Leçons techniques',
  'Illustrations et animations pédagogiques',
  'Fiches détaillées',
  'Exercices et cas pratiques',
  'Évaluations progressives',
] as const

export function getParcours(id: string): Parcours | undefined {
  return PARCOURS.find((p) => p.id === id)
}
