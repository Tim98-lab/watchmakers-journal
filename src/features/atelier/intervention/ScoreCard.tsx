import type { WorkshopScore } from '../../../simulation/engine/progress'

/** Note d'atelier du bilan : étoiles, total et détail du barème. */
export function ScoreCard({ score }: { score: WorkshopScore }) {
  return (
    <section className="score-card" aria-labelledby="score-title">
      <p className="score-card__kicker mono">Note d’atelier</p>
      <p className="score-card__stars" role="img" aria-label={`${score.stars} étoile${score.stars > 1 ? 's' : ''} sur 3`}>
        {[1, 2, 3].map((n) => (
          <span key={n} className={n <= score.stars ? 'is-on' : ''}>
            ★
          </span>
        ))}
      </p>
      <h3 id="score-title" className="score-card__title">
        {score.title}
      </h3>
      <p className="score-card__points mono">
        {score.points}
        <small> / {score.max}</small>
      </p>
      <table className="score-card__lines">
        <tbody>
          {score.lines.map((l) => (
            <tr key={l.label} className={l.points === l.max ? 'is-full' : l.points === 0 ? 'is-empty' : ''}>
              <th scope="row">{l.label}</th>
              <td className="mono">
                {l.points}/{l.max}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="bench-note">
        Barème de jeu, pas une norme horlogère. Seule la tolérance de marche reprend une valeur documentée (ISO 3159 : −4 à
        +6 s/j).
      </p>
    </section>
  )
}
