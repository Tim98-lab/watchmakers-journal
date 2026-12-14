import { useId, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { formatHour, gmtAngles } from './figureMath'
import { useFigureClock } from './useFigureClock'

/** Heures simulées par seconde réelle : une journée en 24 secondes. */
const HOURS_PER_SECOND = 1
const START_HOUR = 14

/**
 * GMT à aiguilles liées : l'aiguille des 24 heures tourne deux fois moins vite que celle des
 * heures ; une lunette graduée sur 24 heures, tournée du décalage, donne un autre fuseau.
 */
export function GmtFigure() {
  const reduce = useReducedMotion()
  const [playing, setPlaying] = useState(!reduce)
  const [offset, setOffset] = useState(9)
  const id = useId()
  const { elapsed, ref } = useFigureClock(playing)
  const hour = START_HOUR + elapsed * HOURS_PER_SECOND
  const a = gmtAngles(hour)

  return (
    <div className="plate__interactive" ref={ref}>
      <svg viewBox="-110 -110 220 220" className="plate__svg plate__svg--square" role="img" aria-label={`Montre GMT : aiguille des 24 heures sur ${formatHour(hour)}, lunette décalée de ${offset} heures`}>
        {/* Lunette tournante graduée sur 24 heures */}
        <g transform={`rotate(${-offset * 15})`} style={{ transition: 'transform 0.3s ease' }}>
          <circle r="104" className="plate__gear" />
          <circle r="86" className="plate__gear" />
          {Array.from({ length: 24 }, (_, n) => (
            <text key={n} transform={`rotate(${n * 15}) translate(0 -91) rotate(${-n * 15 + offset * 15})`} textAnchor="middle" dominantBaseline="middle" className="plate__note">
              {n % 2 === 0 ? n : '·'}
            </text>
          ))}
        </g>
        {/* Rehaut fixe des 24 heures (temps de référence) */}
        {Array.from({ length: 24 }, (_, n) => (
          <line key={n} x1="0" y1="-86" x2="0" y2={n % 6 === 0 ? -76 : -80} transform={`rotate(${n * 15})`} className="plate__ink" />
        ))}
        {/* Cadran des 12 heures */}
        {Array.from({ length: 12 }, (_, n) => (
          <text key={n} transform={`rotate(${n * 30}) translate(0 -64) rotate(${-n * 30})`} textAnchor="middle" dominantBaseline="middle" className="plate__label">
            {n === 0 ? 12 : n}
          </text>
        ))}
        <line x1="0" y1="8" x2="0" y2="-42" transform={`rotate(${a.hour})`} className="plate__ink plate__ink--thick" />
        <g transform={`rotate(${a.h24})`}>
          <line x1="0" y1="0" x2="0" y2="-80" className="plate__ink plate__ink--dashed" />
          <path d="M0,-86 L-5,-76 L5,-76 Z" className="plate__marker" />
        </g>
        <circle r="4" className="plate__ink-fill" />
      </svg>
      <div className="plate__segmented">
        <button type="button" className="plate__seg" aria-pressed={playing} onClick={() => setPlaying((p) => !p)}>
          {playing ? 'Pause' : 'Lecture'}
        </button>
      </div>
      <label className="plate__control" htmlFor={id}>
        Décalage de la lunette : <span className="mono">{offset > 0 ? `+${offset}` : offset} h</span>
        <input id={id} type="range" min={-12} max={12} step={1} value={offset} onChange={(e) => setOffset(Number(e.target.value))} />
      </label>
      <p className="plate__readout" aria-live="off">
        Aiguille des 24 heures sur le rehaut fixe : <span className="mono">{formatHour(hour)}</span> · sur la lunette :{' '}
        <span className="mono">{formatHour(hour + offset)}</span>
      </p>
      <p className="plate__note-text">
        Accéléré : une journée en 24 secondes. L’aiguille des heures fait deux tours pendant que l’aiguille des 24 heures (pointillés,
        triangle) en fait un.
      </p>
    </div>
  )
}
