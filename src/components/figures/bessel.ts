/** Fonction de Bessel J1 par sa série entière (suffisamment précise pour x < 8). */
export function besselJ1(x: number): number {
  let term = x / 2
  let sum = term
  for (let k = 1; k < 40; k++) {
    term *= -(x * x) / (4 * k * (k + 1))
    sum += term
    if (Math.abs(term) < 1e-14) break
  }
  return sum
}

/**
 * Effet relatif d'un balourd sur la marche, en position verticale, pour une amplitude
 * donnée en degrés : proportionnel à J1(A)/A (A en radians). S'annule vers 220°.
 */
export function poiseEffect(amplitudeDeg: number): number {
  const a = (amplitudeDeg * Math.PI) / 180
  return besselJ1(a) / a
}
