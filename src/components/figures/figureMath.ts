/** Calculs des figures animées, séparés des composants pour être testés. */

/** Angle (degrés) d'une trotteuse au temps `t` (s) : 6° par seconde, par sauts ou en continu (`null`). */
export function secondHandAngle(t: number, stepsPerSecond: number | null): number {
  const seconds = stepsPerSecond === null ? t : Math.floor(t * stepsPerSecond) / stepsPerSecond
  return (seconds * 6) % 360
}

const pad = (n: number) => String(n).padStart(2, '0')

/** Heure (décimale, éventuellement hors de 0–24) → « hh h mm ». */
export function formatHour(h: number): string {
  const norm = ((h % 24) + 24) % 24
  const total = Math.floor(norm * 60 + 1e-6)
  return `${pad(Math.floor(total / 60))} h ${pad(total % 60)}`
}

/** Angles (degrés) de l'aiguille des heures (tour en 12 h) et de l'aiguille des 24 heures. */
export function gmtAngles(hour: number): { hour: number; h24: number } {
  return { hour: ((hour % 12) / 12) * 360, h24: ((hour % 24) / 24) * 360 }
}
