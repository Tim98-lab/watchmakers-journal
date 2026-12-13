import type { ReactNode } from 'react'

/** Trait des bustes : brun profond, jamais de noir pur. */
const OUT = '#3b2414'

/**
 * Buste de dialogue (viewBox 200 × 240), sans cadre : il se pose au-dessus de la bande de texte.
 * Partagé par les portraits de toutes les enquêtes.
 */
export function Bust({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 200 240" role="img" aria-label={label} className="bust" stroke={OUT} strokeLinejoin="round" strokeLinecap="round">
      {children}
    </svg>
  )
}
