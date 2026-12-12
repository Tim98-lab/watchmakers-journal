import { useId, useState } from 'react'
import { poiseEffect } from './bessel'

const MIN = 120
const MAX = 330

/**
 * Effet d'un balourd sur la marche en position verticale, selon l'amplitude.
 * Courbe en unités relatives : seul le signe et l'allure sont significatifs.
 */
export function BalourdAmplitudeFigure() {
  const [amplitude, setAmplitude] = useState(270)
  const id = useId()
  const W = 300
  const H = 160
  const values = Array.from({ length: MAX - MIN + 1 }, (_, i) => poiseEffect(MIN + i))
  const top = Math.max(...values.map(Math.abs))
  const sx = (a: number) => 30 + ((a - MIN) / (MAX - MIN)) * (W - 40)
  const sy = (v: number) => H / 2 - (v / top) * (H / 2 - 16)
  const path = values.map((v, i) => `${i === 0 ? 'M' : 'L'}${sx(MIN + i).toFixed(1)},${sy(v).toFixed(1)}`).join(' ')
  const current = poiseEffect(amplitude)
  const sign = Math.abs(current) < 0.01 * top ? 'quasi nul' : current > 0 ? 'de même sens qu’aux faibles amplitudes' : 'de sens inversé'

  return (
    <div className="plate__interactive">
      <svg viewBox={`0 0 ${W} ${H + 20}`} className="plate__svg" role="img" aria-label="Effet relatif d'un balourd sur la marche selon l'amplitude ; il s'annule vers 220 degrés et change de signe">
        <line x1="30" y1={H / 2} x2={W - 10} y2={H / 2} className="plate__ink" />
        <line x1="30" y1="8" x2="30" y2={H - 8} className="plate__ink" />
        <line x1={sx(219.5)} y1="8" x2={sx(219.5)} y2={H - 8} className="plate__ink plate__ink--dashed" />
        <text x={sx(219.5) + 4} y="18" className="plate__note">
          ≈ 220°
        </text>
        <path d={path} className="plate__curve" />
        <circle cx={sx(amplitude)} cy={sy(current)} r="4" className="plate__marker" />
        {[150, 200, 250, 300].map((a) => (
          <text key={a} x={sx(a)} y={H + 12} textAnchor="middle" className="plate__note">
            {a}°
          </text>
        ))}
      </svg>
      <label className="plate__control" htmlFor={id}>
        Amplitude : <span className="mono">{amplitude}°</span>
        <input id={id} type="range" min={MIN} max={MAX} step={1} value={amplitude} onChange={(e) => setAmplitude(Number(e.target.value))} />
      </label>
      <p className="plate__readout" aria-live="polite">
        Effet du balourd sur la marche : {sign}.
      </p>
      <p className="plate__note-text">
        Courbe proportionnelle à J₁(A)/A (A en radians), sans échelle : l’effet réel dépend de la masse du balourd et de sa
        position.
      </p>
    </div>
  )
}
