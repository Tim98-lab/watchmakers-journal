import type { Calibre, CalibreId, CalibreStatus, WorkshopStep } from '../types/calibre'
import { isDelivered } from './project'

/**
 * Calibres de l'Atelier, dans l'ordre imposé par CLAUDE.md §6 :
 * un calibre n'est ouvert qu'après validation du précédent.
 */
export const CALIBRES: readonly Calibre[] = [
  {
    id: 'unitas-6497',
    name: 'Unitas 6497',
    maker: 'Unitas (aujourd’hui ETA)',
    winding: 'manuel',
    focus:
      'Mouvement à remontage manuel à l’architecture lisible : base idéale pour comprendre chaque organe et l’ordre d’intervention.',
    prerequisite: null,
    modelingPhase: 3,
  },
  {
    id: 'eta-2824-2',
    name: 'ETA 2824-2',
    maker: 'ETA',
    winding: 'automatique',
    focus: 'Ajoute les spécificités du remontage automatique.',
    prerequisite: 'unitas-6497',
    modelingPhase: 3,
  },
  {
    id: 'valjoux-7750',
    name: 'Valjoux 7750',
    maker: 'Valjoux (aujourd’hui ETA)',
    winding: 'automatique',
    focus: 'Intègre les mécanismes propres au chronographe.',
    prerequisite: 'eta-2824-2',
    modelingPhase: 3,
  },
]

/**
 * Calibres dont la simulation a été validée.
 * Ne compléter cette liste qu'une fois un calibre réellement terminé et vérifié.
 */
export const VALIDATED_CALIBRES: ReadonlySet<CalibreId> = new Set<CalibreId>([
  // Validé le 13 décembre 2026 : tests automatiques et essai de l'utilisateur sur iPhone.
  'unitas-6497',
  // Validé par l'utilisateur le 16 décembre 2026.
  'eta-2824-2',
])

export function getCalibre(id: string): Calibre | undefined {
  return CALIBRES.find((c) => c.id === id)
}

export function getCalibreStatus(
  calibre: Calibre,
  validated: ReadonlySet<CalibreId> = VALIDATED_CALIBRES,
): CalibreStatus {
  if (calibre.prerequisite && !validated.has(calibre.prerequisite)) return 'verrouille'
  return isDelivered(calibre.modelingPhase) ? 'disponible' : 'en-preparation'
}

export const CALIBRE_STATUS_LABEL: Record<CalibreStatus, string> = {
  disponible: 'Disponible',
  'en-preparation': 'En préparation',
  verrouille: 'Verrouillé',
}

/** Étapes de travail communes à tous les calibres (CLAUDE.md §5.1, §6, §7). */
export const WORKSHOP_STEPS: readonly WorkshopStep[] = [
  {
    id: 'identification',
    title: 'Identification',
    description: 'Nomenclature des composants, fonction et relations mécaniques de chacun.',
    phase: 3,
  },
  {
    id: 'visualisation',
    title: 'Visualisation 3D',
    description: 'Mouvement manipulable : rotation, zoom et sélection des composants.',
    phase: 3,
  },
  {
    id: 'montage',
    title: 'Jeu de montage',
    description: 'Assembler le calibre étape par étape, pour connaître ses pièces avant la première intervention.',
    phase: 4,
  },
  {
    id: 'demontage',
    title: 'Démontage',
    description: 'Démontage progressif respectant les contraintes et l’ordre d’intervention.',
    phase: 4,
  },
  {
    id: 'nettoyage',
    title: 'Nettoyage et inspection',
    description: 'Nettoyage des pièces, contrôle de l’usure et des dommages.',
    phase: 4,
  },
  {
    id: 'lubrification',
    title: 'Lubrification',
    description: 'Points de lubrification et choix des lubrifiants selon les organes.',
    phase: 4,
  },
  {
    id: 'remontage',
    title: 'Remontage',
    description: 'Remontage contrôlé, avec conséquences cohérentes des erreurs de manipulation.',
    phase: 4,
  },
  {
    id: 'diagnostic',
    title: 'Diagnostic et réglage',
    description: 'Distinguer pannes préexistantes, usure et dommages causés pendant l’intervention.',
    phase: 4,
  },
  {
    id: 'chronocomparateur',
    title: 'Chronocomparateur virtuel',
    description:
      'Étude pédagogique de la marche, de l’amplitude et du repère, cohérente avec la simulation (pas une mesure physique réelle).',
    phase: 4,
  },
]
