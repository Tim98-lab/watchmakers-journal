import type { ReactNode } from 'react'
import './ui.css'

interface PaperCardProps {
  title: string
  titleId?: string
  children: ReactNode
}

/** Fiche sur papier ancien, pour les listes de référence et les notices. */
export function PaperCard({ title, titleId, children }: PaperCardProps) {
  return (
    <section className="paper-card" aria-labelledby={titleId}>
      <h2 id={titleId} className="paper-card__title">
        {title}
      </h2>
      {children}
    </section>
  )
}
