import { audio, useAudioSettings } from '../../services/audio'
import './audio.css'

/** Coupure rapide du son, dans l'en-tête. Les volumes se règlent dans le Journal. */
export function SoundToggle() {
  const s = useAudioSettings()
  if (!audio.supported) return null
  return (
    <button
      type="button"
      className="sound-toggle"
      aria-pressed={s.enabled}
      aria-label={s.enabled ? 'Couper le son' : 'Activer le son'}
      title={s.enabled ? 'Couper le son' : 'Activer le son'}
      onClick={() => audio.update({ enabled: !s.enabled })}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path d="M4 9 H8 L13 5 V19 L8 15 H4 Z" fill="currentColor" />
        {s.enabled ? (
          <path d="M16 9 Q18 12 16 15 M18.5 6.5 Q22.5 12 18.5 17.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        ) : (
          <path d="M16 9 L21 15 M21 9 L16 15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        )}
      </svg>
    </button>
  )
}
