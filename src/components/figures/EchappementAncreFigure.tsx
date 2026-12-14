import { useEffect, useState } from 'react'

const PHASE_MS = 2200

interface Phase {
  id: string
  label: string
  /** Inclinaison schématique de l'ancre (degrés), pour la lisibilité. */
  lever: number
  /** Rotation schématique de la roue d'échappement (degrés). */
  wheel: number
  /** Position schématique de l'ellipse du plateau (degrés). */
  roller: number
  text: string
}

const PHASES: Phase[] = [
  {
    id: 'repos',
    label: 'Repos',
    lever: -9,
    wheel: 0,
    roller: 70,
    text: 'Une dent de la roue repose sur la face de repos de la levée d’entrée. Le tirage plaque la fourchette contre sa goupille de limitation. Le balancier oscille librement : c’est l’arc supplémentaire.',
  },
  {
    id: 'degagement',
    label: 'Dégagement',
    lever: -6,
    wheel: -1,
    roller: 8,
    text: 'De retour, l’ellipse entre dans le cornet et fait pivoter l’ancre. La levée glisse hors de la dent ; à cause du tirage, la roue recule très légèrement. Ce travail est pris au balancier.',
  },
  {
    id: 'impulsion',
    label: 'Impulsion',
    lever: 9,
    wheel: 9,
    roller: -8,
    text: 'La dent glisse sur le plan d’impulsion de la levée, puis le sien. L’ancre bascule et la fourchette pousse l’ellipse : le balancier reçoit l’énergie du rouage.',
  },
  {
    id: 'chute',
    label: 'Chute',
    lever: 9,
    wheel: 12,
    roller: -40,
    text: 'La dent quitte la levée d’entrée. La roue tourne librement jusqu’à ce qu’une dent tombe sur la levée de sortie : énergie perdue, réduite au minimum par le réglage.',
  },
  {
    id: 'repos-sortie',
    label: 'Repos (sortie)',
    lever: 9,
    wheel: 12,
    roller: -70,
    text: 'La levée de sortie verrouille la roue. Le tirage plaque la fourchette contre l’autre goupille ; le dard empêche tout renversement de l’ancre. Le cycle reprend en sens inverse.',
  },
]

/** Phases de l'échappement à ancre suisse : schéma, non à l'échelle. */
export function EchappementAncreFigure() {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const phase = PHASES[index]!

  // Lecture du cycle, une phase toutes les 2,2 s (temps de lire le commentaire). Lancée
  // seulement à la demande : le réglage « réduire les animations » est ainsi respecté.
  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => setIndex((i) => (i + 1) % PHASES.length), PHASE_MS)
    return () => clearInterval(timer)
  }, [playing])
  const teeth = Array.from({ length: 15 }, (_, i) => (i * 360) / 15)

  return (
    <div className="plate__interactive">
      <svg viewBox="0 0 320 190" className="plate__svg" role="img" aria-label={`Échappement à ancre, phase : ${phase.label}`}>
        {/* Roue d'échappement */}
        <g transform={`translate(70 95) rotate(${phase.wheel})`} style={{ transition: 'transform 0.4s ease' }}>
          <circle r="46" className="plate__gear" />
          {teeth.map((a) => (
            <path key={a} d="M0,-46 L5,-58 L9,-57 L3,-45" transform={`rotate(${a})`} className="plate__ink" />
          ))}
          <circle r="4" className="plate__ink-fill" />
        </g>
        {/* Ancre */}
        <g transform={`translate(160 95) rotate(${phase.lever})`} style={{ transition: 'transform 0.4s ease' }}>
          <path d="M-46,-26 L0,0 L-46,26" className="plate__ink plate__ink--thick" />
          <rect x="-54" y="-32" width="10" height="12" className="plate__jewel" />
          <rect x="-54" y="20" width="10" height="12" className="plate__jewel" />
          <line x1="0" y1="0" x2="86" y2="0" className="plate__ink plate__ink--thick" />
          <path d="M86,-7 L98,-7 M86,7 L98,7" className="plate__ink plate__ink--thick" />
          <circle r="4" className="plate__ink-fill" />
        </g>
        {/* Goupilles de limitation */}
        <circle cx="244" cy="76" r="3" className="plate__ink-fill" />
        <circle cx="244" cy="114" r="3" className="plate__ink-fill" />
        {/* Plateau et ellipse */}
        <g transform={`translate(286 95) rotate(${phase.roller})`} style={{ transition: 'transform 0.4s ease' }}>
          <circle r="20" className="plate__gear" />
          <rect x="-26" y="-3" width="8" height="6" className="plate__jewel" />
        </g>
        <text x="70" y="182" textAnchor="middle" className="plate__note">
          roue
        </text>
        <text x="170" y="182" textAnchor="middle" className="plate__note">
          ancre
        </text>
        <text x="286" y="182" textAnchor="middle" className="plate__note">
          plateau
        </text>
      </svg>
      <div className="plate__segmented" role="group" aria-label="Phase de l’échappement">
        {PHASES.map((p, i) => (
          <button
            key={p.id}
            type="button"
            className="plate__seg"
            aria-pressed={i === index}
            onClick={() => {
              setPlaying(false)
              setIndex(i)
            }}
          >
            {p.label}
          </button>
        ))}
      </div>
      <div className="plate__segmented">
        <button type="button" className="plate__seg" aria-pressed={playing} onClick={() => setPlaying((p) => !p)}>
          {playing ? 'Pause' : 'Lire le cycle'}
        </button>
      </div>
      <p className="plate__readout" aria-live="polite">
        {phase.text}
      </p>
    </div>
  )
}
