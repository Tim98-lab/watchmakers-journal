import { useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { secondHandAngle } from './figureMath'
import { useFigureClock } from './useFigureClock'

interface Dial {
  id: string
  label: string
  detail: string
  /** Sauts de la trotteuse par seconde ; `null` : mouvement continu. */
  stepsPerSecond: number | null
}

/**
 * Une trotteuse mécanique avance d'un pas à chaque alternance : 18 000 A/h = 5 alternances
 * par seconde, 28 800 A/h = 8. La plupart des montres à quartz font avancer la trotteuse une
 * fois par seconde ; celle d'un Spring Drive, freinée en continu, glisse.
 */
const DIALS: Dial[] = [
  { id: 'meca-18000', label: 'Mécanique', detail: '18 000 A/h', stepsPerSecond: 5 },
  { id: 'meca-28800', label: 'Mécanique', detail: '28 800 A/h', stepsPerSecond: 8 },
  { id: 'quartz', label: 'Quartz', detail: '1 pas/s', stepsPerSecond: 1 },
  { id: 'spring-drive', label: 'Spring Drive', detail: 'continu', stepsPerSecond: null },
]

/** Quatre trotteuses en temps réel : ce que l'œil voit selon la technologie. */
export function TrotteusesFigure() {
  const reduce = useReducedMotion()
  const [playing, setPlaying] = useState(!reduce)
  const { elapsed, ref } = useFigureClock(playing)
  // Départ à 10 s pour que les aiguilles ne soient pas superposées au repère.
  const t = elapsed + 10

  return (
    <div className="plate__interactive" ref={ref}>
      <svg viewBox="0 0 320 120" className="plate__svg" role="img" aria-label="Quatre trotteuses : mécanique 18 000 et 28 800 alternances par heure, quartz, Spring Drive">
        {DIALS.map((d, i) => {
          const cx = 40 + i * 80
          return (
            <g key={d.id} transform={`translate(${cx} 48)`}>
              <circle r="32" className="plate__gear plate__gear--thick" />
              {Array.from({ length: 12 }, (_, k) => (
                <line key={k} x1="0" y1="-32" x2="0" y2={k % 3 === 0 ? -25 : -28} transform={`rotate(${k * 30})`} className="plate__ink" />
              ))}
              <line x1="0" y1="6" x2="0" y2="-28" transform={`rotate(${secondHandAngle(t, d.stepsPerSecond)})`} className="plate__ink plate__ink--thick" />
              <circle r="2.5" className="plate__ink-fill" />
              <text y="48" textAnchor="middle" className="plate__label">
                {d.label}
              </text>
              <text y="60" textAnchor="middle" className="plate__note">
                {d.detail}
              </text>
            </g>
          )
        })}
      </svg>
      <div className="plate__segmented">
        <button type="button" className="plate__seg" aria-pressed={playing} onClick={() => setPlaying((p) => !p)}>
          {playing ? 'Pause' : 'Lecture'}
        </button>
      </div>
      <p className="plate__note-text">
        En temps réel. Une trotteuse mécanique avance à chaque alternance du balancier : 5 pas par seconde à 18 000 A/h (Unitas
        6497), 8 à 28 800 A/h (ETA 2824-2, Valjoux 7750). Certaines montres à quartz ont une trotteuse continue : l’observation
        oriente le diagnostic, elle ne le prouve pas.
      </p>
    </div>
  )
}
