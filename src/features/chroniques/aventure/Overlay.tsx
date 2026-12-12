import { motion } from 'framer-motion'
import { useEffect, useRef, type ReactNode } from 'react'

interface OverlayProps {
  label: string
  onClose: () => void
  className?: string
  children: ReactNode
}

/**
 * Feuillet posé sur le décor (énigme, carnet, carte, document) : fenêtre modale
 * fermée par le bouton, la touche Échap ou un toucher sur le voile.
 */
export function Overlay({ label, onClose, className = '', children }: OverlayProps) {
  const panel = useRef<HTMLDivElement>(null)
  const close = useRef(onClose)
  useEffect(() => {
    close.current = onClose
  }, [onClose])

  // Focus à l'ouverture, rendu à l'élément d'origine à la fermeture.
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    panel.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close.current()
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      previous?.focus?.()
    }
  }, [])

  return (
    <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className={`overlay__sheet ${className}`}
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 24, opacity: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 0.61, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="overlay__close btn btn--quiet" onClick={onClose}>
          Fermer
        </button>
        {children}
      </motion.div>
    </motion.div>
  )
}
