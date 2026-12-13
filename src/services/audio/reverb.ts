/** Durée (s) de la réverbération de la musique. */
export const REVERB_SECONDS = 1.6
/** Part de son réverbéré mêlée au son direct. */
export const REVERB_WET = 0.22

/** Réverbération synthétique : une réponse impulsionnelle de bruit qui s'éteint. */
export function impulse(ctx: BaseAudioContext, seconds: number) {
  const length = Math.floor(ctx.sampleRate * seconds)
  const buffer = ctx.createBuffer(2, length, ctx.sampleRate)
  for (let ch = 0; ch < 2; ch++) {
    const d = buffer.getChannelData(ch)
    for (let i = 0; i < length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 2.5
  }
  return buffer
}
