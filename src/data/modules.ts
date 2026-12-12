import type { AppModule, ModuleId } from '../types/module'

/**
 * Les six modules de l'application, dans l'ordre du cahier des charges (Claude.md §5).
 * Les phases indiquées proviennent de la méthode de développement (Claude.md §11).
 */
export const MODULES: readonly AppModule[] = [
  {
    id: 'atelier',
    path: 'atelier',
    numeral: 'I',
    title: 'Atelier',
    shortTitle: 'Atelier',
    tagline: "L'établi : manipuler, démonter, diagnostiquer.",
    description:
      'Module central : manipulation virtuelle de mouvements horlogers en trois dimensions, du démontage au réglage, avec un chronocomparateur virtuel.',
    plannedFeatures: [
      'Catalogue des calibres (Unitas 6497 en premier)',
      'Visualisation 3D : rotation, zoom, sélection',
      'Identification des composants',
      'Démontage, nettoyage, inspection, lubrification, remontage',
      'Diagnostic et réglage',
      'Chronocomparateur virtuel',
    ],
    interfacePhase: 2,
    featuresPhase: 4,
  },
  {
    id: 'academie',
    path: 'academie',
    numeral: 'II',
    title: 'Académie',
    shortTitle: 'Académie',
    tagline: 'Six parcours pour comprendre le mouvement.',
    description:
      'Parcours pédagogiques destinés aux passionnés avertis : leçons techniques, fiches détaillées, exercices, cas pratiques et évaluations progressives.',
    plannedFeatures: [
      'Anatomie horlogère',
      "Transmission d'énergie",
      'Régulation',
      'Complications',
      'Technologies horlogères',
      'Expertise et restauration',
    ],
    interfacePhase: 2,
    featuresPhase: 5,
  },
  {
    id: 'chroniques',
    path: 'chroniques',
    numeral: 'III',
    title: 'Chroniques',
    shortTitle: 'Chroniques',
    tagline: "Enquêtes au fil de l'histoire horlogère.",
    description:
      'Enquêtes historiques interactives distinguant systématiquement les faits documentés des éléments de fiction ajoutés pour le scénario.',
    plannedFeatures: [
      'Le secret de la longitude : John Harrison',
      "L'invention du tourbillon : Abraham-Louis Breguet",
      'Le temps des tranchées : la montre-bracelet',
      'La révolution du quartz : Seiko Astron',
      'Le mystère de la montre arrêtée',
    ],
    interfacePhase: 2,
    featuresPhase: 5,
  },
  {
    id: 'musee',
    path: 'musee',
    numeral: 'IV',
    title: 'Musée',
    shortTitle: 'Musée',
    tagline: 'Trente montres qui ont marqué leur temps.',
    description:
      'Collection de montres historiques documentées : manufacture, référence, calibre, innovations, contexte et sources. Aucune caractéristique inventée.',
    plannedFeatures: [
      'Montres de poche et premières montres-bracelets',
      'Montres militaires, de plongée et spatiales',
      'Chronographes et montres électroniques',
      'Grandes complications',
    ],
    interfacePhase: 2,
    featuresPhase: 5,
  },
  {
    id: 'bibliotheque',
    path: 'bibliotheque',
    numeral: 'V',
    title: 'Bibliothèque',
    shortTitle: 'Biblio.',
    tagline: 'Traités, brevets et dessins techniques.',
    description:
      'Bibliothèque documentaire intégrée avec lecteur PDF, recherche, signets et annotations, dans le respect des droits de reproduction.',
    plannedFeatures: [
      'Lecture PDF, zoom et recherche',
      'Signets, annotations et favoris',
      'Classement des documents',
      'Liens entre documents et composants',
    ],
    interfacePhase: 2,
    featuresPhase: 6,
  },
  {
    id: 'journal',
    path: 'journal',
    numeral: 'VI',
    title: 'Journal',
    shortTitle: 'Journal',
    tagline: "Le registre personnel de l'horloger.",
    description:
      "Espace personnel conservé uniquement sur l'appareil : interventions, mouvements étudiés, pannes rencontrées, notes et progression.",
    plannedFeatures: [
      'Historique des interventions',
      'Mouvements étudiés et opérations réalisées',
      'Pannes rencontrées et notes personnelles',
      'Favoris, progression, succès',
    ],
    interfacePhase: 2,
    featuresPhase: 6,
  },
] as const

export function getModule(id: ModuleId): AppModule {
  const found = MODULES.find((m) => m.id === id)
  if (!found) throw new Error(`Module inconnu : ${id}`)
  return found
}
