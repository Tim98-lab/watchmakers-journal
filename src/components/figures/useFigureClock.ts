import { useEffect, useRef, useState, type RefObject } from 'react'

/**
 * Horloge d'animation d'une figure : temps écoulé (s) pendant que `running` est vrai
 * et que la figure est visible à l'écran. Hors de l'écran, aucune image n'est calculée
 * (économie de batterie sur iPhone) ; le temps reprend là où il s'était arrêté.
 */
export function useFigureClock(running: boolean): { elapsed: number; ref: RefObject<HTMLDivElement | null> } {
  const ref = useRef<HTMLDivElement | null>(null)
  const [elapsed, setElapsed] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const obs = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? true))
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (!running || !visible) return
    let frame = 0
    let last = performance.now()
    const tick = (now: number) => {
      // Un onglet mis en veille ne doit pas faire faire un bond à l'animation.
      const dt = Math.min(0.25, (now - last) / 1000)
      last = now
      setElapsed((e) => e + dt)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [running, visible])

  return { elapsed, ref }
}
