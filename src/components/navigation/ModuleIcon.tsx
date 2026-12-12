import type { ReactElement } from 'react'
import type { ModuleId } from '../../types/module'
import { pointsOnCircle } from '../../utils/geometry'

interface ModuleIconProps {
  id: ModuleId
  size?: number
}

/** Dents de la roue de l'icône Atelier : segments radiaux entre deux cercles. */
const TEETH = 12
const teethInner = pointsOnCircle(12, 12, 7.2, TEETH)
const teethOuter = pointsOnCircle(12, 12, 9.4, TEETH)
const wheelTeeth = teethInner
  .map((p, i) => `M${p.x} ${p.y} L${teethOuter[i]?.x ?? p.x} ${teethOuter[i]?.y ?? p.y}`)
  .join(' ')

/**
 * Pictogrammes des modules, dessinés au trait façon gravure.
 * Décoratifs : le libellé texte accompagne toujours l'icône.
 */
export function ModuleIcon({ id, size = 24 }: ModuleIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {ICONS[id]}
    </svg>
  )
}

const ICONS: Record<ModuleId, ReactElement> = {
  // Roue dentée
  atelier: (
    <>
      <path d={wheelTeeth} strokeWidth={2} strokeLinecap="butt" />
      <circle cx="12" cy="12" r="7.2" />
      <circle cx="12" cy="12" r="2" />
      <path d="M12 4.8v5.2M12 14v5.2M4.8 12H10M14 12h5.2" strokeWidth={1} />
    </>
  ),
  // Compas à pointes sèches
  academie: (
    <>
      <circle cx="12" cy="4" r="1.6" />
      <path d="M11.2 5.4 6 20.5M12.8 5.4 18 20.5" />
      <path d="M8.2 14.2q3.8 1.8 7.6 0" />
    </>
  ),
  // Sablier
  chroniques: (
    <>
      <path d="M6 3h12M6 21h12" />
      <path d="M7.5 3c0 5 4.5 6 4.5 9s-4.5 4-4.5 9M16.5 3c0 5-4.5 6-4.5 9s4.5 4 4.5 9" />
      <path d="M9.5 19.5h5l-2.5-2.5z" strokeWidth={1} />
    </>
  ),
  // Montre de poche
  musee: (
    <>
      <circle cx="12" cy="14" r="7" />
      <path d="M10.6 5.2h2.8M12 5.2V7" />
      <path d="M10 3.6a2 2 0 0 1 4 0" />
      <path d="M12 14V10.2M12 14l2.6 1.6" />
    </>
  ),
  // Ouvrages sur rayonnage
  bibliotheque: (
    <>
      <path d="M3 21h18" />
      <rect x="4.5" y="5" width="3.5" height="16" />
      <rect x="8.5" y="7.5" width="3.5" height="13.5" />
      <path d="M13.6 8.2 17 7.3l3.6 13.4-3.4.9z" />
      <path d="M5.5 8h1.5M9.5 10.5H11" strokeWidth={1} />
    </>
  ),
  // Carnet relié avec signet
  journal: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="1" />
      <path d="M8 3v18" />
      <path d="M11 8h5M11 11h5M11 14h3" strokeWidth={1} />
      <path d="M15.5 3v5l1.25-1 1.25 1V3" strokeWidth={1} />
    </>
  ),
}
