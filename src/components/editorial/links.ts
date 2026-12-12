import type { LessonLink } from '../../types/content'

/** Adresse dans l'application d'un renvoi de contenu. */
export function linkTarget(link: LessonLink): string {
  switch (link.kind) {
    case 'piece':
      return `/atelier/calibres/${link.calibreId}?piece=${encodeURIComponent(link.componentId)}`
    case 'cas':
      return `/atelier/calibres/${link.calibreId}/intervention?cas=${encodeURIComponent(link.scenarioId)}`
    case 'musee':
      return `/musee/${link.recordId}`
    case 'chronique':
      return `/chroniques/${link.investigationId}`
    case 'lecon':
      return `/academie/${link.parcoursId}/${link.lessonId}`
  }
}

export const LINK_KIND_LABEL: Record<LessonLink['kind'], string> = {
  piece: 'Atelier',
  cas: 'Cas d’atelier',
  musee: 'Musée',
  chronique: 'Chroniques',
  lecon: 'Académie',
}

/** Chemin public résolu selon la base de déploiement (GitHub Pages sert l'application dans un sous-dossier). */
export function publicUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path}`
}
