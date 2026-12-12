/**
 * Trace du chronocomparateur : chaque point est un battement, placé selon son avance
 * ou son retard cumulés. La pente donne la marche ; l'écart entre la ligne des « tic » et
 * celle des « tac » donne le repère ; la dispersion, l'irrégularité.
 */
export function TimingTrace({ rate, beatError, scatter }: { rate: number; beatError: number; scatter: number }) {
  const W = 320
  const H = 120
  const duration = 10 // s affichées
  const beatInterval = 0.2 // s : 18 000 A/h
  const beats = Math.round(duration / beatInterval)

  const points: { x: number; y: number; tac: boolean }[] = []
  for (let k = 0; k < beats; k++) {
    const t = k * beatInterval
    const tac = k % 2 === 1
    // Écart cumulé (ms) : marche, repère (décalage d'une alternance sur deux), dispersion.
    const drift = (t * rate) / 86.4
    const jitter = scatter > 0 ? ((Math.sin(k * 7.13) + Math.sin(k * 3.71)) * scatter) / 600 : 0
    points.push({ x: t, y: drift + (tac ? beatError : 0) + jitter, tac })
  }

  const ys = points.map((p) => p.y)
  const span = Math.max(4, Math.max(...ys) - Math.min(...ys))
  const mid = (Math.max(...ys) + Math.min(...ys)) / 2
  const sx = (t: number) => 12 + (t / duration) * (W - 24)
  const sy = (y: number) => H / 2 - ((y - mid) / (span * 1.2)) * (H - 20)

  return (
    <figure className="chrono__trace">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Trace des battements : pente = marche, écart des deux lignes = repère">
        <rect x="0" y="0" width={W} height={H} className="chrono__paper" />
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1="0" x2={W} y1={H * f} y2={H * f} className="chrono__grid" />
        ))}
        {points.map((p, i) => (
          <circle key={i} cx={sx(p.x)} cy={sy(p.y)} r="1.8" className={p.tac ? 'chrono__dot--tac' : 'chrono__dot--tic'} />
        ))}
      </svg>
      <figcaption className="viewer__panel-note">
        10 s de battements. Pente : marche · écart entre les deux lignes : repère · dispersion : irrégularité.
      </figcaption>
    </figure>
  )
}
