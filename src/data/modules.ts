import type { AppModule, ModuleId } from '../types/module'

/**
 * Les six modules de l'application, dans l'ordre du cahier des charges (CLAUDE.md §5).
 * Les phases indiquées proviennent de la méthode de développement (CLAUDE.md §11).
 */
export const MODULES: readonly AppModule[] = [
  {
    id: 'atelier',
    path: 'atelier',
    numeral: 'I',
    title: 'Atelier',
    shortTitle: 'Atelier',
    tagline: 'L’établi : manipuler, démonter, diagnostiquer.',
    description:
      'Module central : manipulation virtuelle de mouvements horlogers en trois dimensions, du démontage au réglage, avec un chronocomparateur virtuel.',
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
    interfacePhase: 2,
    featuresPhase: 5,
  },
  {
    id: 'chroniques',
    path: 'chroniques',
    numeral: 'III',
    title: 'Chroniques',
    shortTitle: 'Chroniques',
    tagline: 'Enquêtes au fil de l’histoire horlogère.',
    description:
      'Enquêtes historiques interactives distinguant systématiquement les faits documentés des éléments de fiction ajoutés pour le scénario.',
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
    interfacePhase: 2,
    featuresPhase: 6,
  },
  {
    id: 'journal',
    path: 'journal',
    numeral: 'VI',
    title: 'Journal',
    shortTitle: 'Journal',
    tagline: 'Le registre personnel de l’horloger.',
    description:
      'Espace personnel conservé uniquement sur l’appareil : interventions, mouvements étudiés, pannes rencontrées, notes et progression.',
    interfacePhase: 2,
    featuresPhase: 6,
  },
] as const

export function getModule(id: ModuleId): AppModule {
  const found = MODULES.find((m) => m.id === id)
  if (!found) throw new Error(`Module inconnu : ${id}`)
  return found
}
