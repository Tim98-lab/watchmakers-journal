import { audio, useAudioSettings, type AudioSettings } from '../../services/audio'
import { PaperCard } from '../ui/PaperCard'
import './audio.css'

const SLIDERS: readonly { key: keyof Omit<AudioSettings, 'enabled'>; label: string; hint: string }[] = [
  { key: 'music', label: 'Musique', hint: 'Ambiances de l’accueil, de l’établi, des enquêtes et des énigmes.' },
  { key: 'voices', label: 'Voix', hint: 'Babillage des personnages pendant les dialogues.' },
  { key: 'effects', label: 'Bruitages', hint: 'Indices, énigmes, gestes à l’établi, chronocomparateur.' },
]

/** Réglages du son, conservés sur l'appareil. */
export function SoundSettings() {
  const s = useAudioSettings()
  if (!audio.supported) return null
  return (
    <PaperCard title="Son" titleId="son-title">
      <label className="sound-settings__switch">
        <input type="checkbox" checked={s.enabled} onChange={(e) => audio.update({ enabled: e.target.checked })} />
        Son activé
      </label>
      {SLIDERS.map(({ key, label, hint }) => (
        <div key={key} className="sound-settings__row">
          <label htmlFor={`son-${key}`} className="sound-settings__label">
            {label} <span className="mono">{Math.round(s[key] * 100)} %</span>
          </label>
          <input
            id={`son-${key}`}
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={s[key]}
            disabled={!s.enabled}
            onChange={(e) => audio.update({ [key]: Number(e.target.value) })}
            onPointerUp={() => key === 'effects' && audio.sfx('clue')}
          />
          <p className="sound-settings__hint">{hint}</p>
        </div>
      ))}
      <p className="paper-card__note">
        Musiques originales, voix et bruitages sont synthétisés en direct par l’appareil : aucun fichier n’est téléchargé.
        Sur iPhone, le son démarre au premier toucher, et l’interrupteur de sonnerie en mode silencieux peut le couper.
      </p>
    </PaperCard>
  )
}
