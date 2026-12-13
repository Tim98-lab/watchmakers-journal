import { useEffect, useState } from 'react'
import { RichText } from '../../../components/editorial/RichText'
import { audio, type VoiceProfile } from '../../../services/audio'
import type { Character, Clue, Line, Mood, Topic } from '../engine/types'
import type { Portrait } from '../investigations/types'
import { NatureChip } from './NatureChip'

interface DialoguePanelProps {
  character: Character
  Portrait?: Portrait
  /** Répliques en cours d'affichage (null : choix d'un sujet). */
  lines: readonly Line[] | null
  topics: readonly Topic[]
  talked: readonly string[]
  clues: readonly Clue[]
  speakerName: (id: string) => string
  /** Voix babillée de l'orateur (null : narration, sans voix). */
  voiceOf: (id: string) => VoiceProfile | null
  onTopic: (topicId: string) => void
  onPresent: (clueId: string) => void
  onLinesDone: () => void
  onLeave: () => void
}

/** Vitesse d'écriture des répliques (caractères par seconde). */
const CHARS_PER_SECOND = 45

const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/**
 * Réplique qui s'écrit progressivement. Un premier toucher l'affiche en entier,
 * le suivant passe à la réplique suivante. Remontée (clé) à chaque réplique.
 */
function LineBubble({ line, speaker, voice, last, onNext }: { line: Line; speaker: string; voice: VoiceProfile | null; last: boolean; onNext: () => void }) {
  const plain = line.text.replace(/\*\*|\*/g, '')
  const [count, setCount] = useState(() => (reducedMotion() ? plain.length : 0))
  const typing = count < plain.length

  useEffect(() => {
    if (!typing) return
    const t = window.setInterval(() => setCount((c) => Math.min(plain.length, c + 1)), 1000 / CHARS_PER_SECOND)
    return () => window.clearInterval(t)
  }, [typing, plain.length])

  // Voix babillée : une syllabe par lettre qui s'écrit ; les questions montent en fin de phrase.
  useEffect(() => {
    if (!voice || count === 0 || count > plain.length) return
    const progress = count / plain.length
    const rise = plain.trimEnd().endsWith('?') && progress > 0.7 ? (progress - 0.7) / 0.3 : 0
    audio.babble(plain[count - 1]!, voice, line.mood ?? 'neutre', rise)
  }, [count, plain, voice, line.mood])

  return (
    <button
      type="button"
      className={`dialogue__line${line.speaker === 'vous' ? ' dialogue__line--vous' : ''}`}
      onClick={() => (typing ? setCount(plain.length) : onNext())}
      aria-label={typing ? 'Afficher toute la réplique' : last ? 'Terminer' : 'Réplique suivante'}
    >
      {speaker && <span className="dialogue__speaker">{speaker}</span>}
      <span className="dialogue__text" aria-live="polite">
        {typing ? (
          <>
            {plain.slice(0, count)}
            <span className="dialogue__ghost" aria-hidden="true">
              {plain.slice(count)}
            </span>
          </>
        ) : (
          <RichText text={line.text} />
        )}
      </span>
      <span className={`dialogue__next${typing ? ' dialogue__next--wait' : ''}`} aria-hidden="true">
        ▼
      </span>
    </button>
  )
}

/** Conversation : buste expressif, répliques une à une, puis sujets ou présentation d'un indice. */
export function DialoguePanel(props: DialoguePanelProps) {
  const { character, Portrait, lines, topics, talked, clues, speakerName } = props
  const [index, setIndex] = useState(0)
  const [presenting, setPresenting] = useState(false)
  const [mood, setMood] = useState<Mood>('neutre')
  const line = lines?.[index]
  // L'expression suit les répliques du personnage ; elle se maintient pendant les vôtres.
  const shownMood: Mood = line && line.speaker === character.id ? (line.mood ?? 'neutre') : mood

  const next = () => {
    setMood(shownMood)
    if (lines && index < lines.length - 1) setIndex(index + 1)
    else {
      setIndex(0)
      props.onLinesDone()
    }
  }

  return (
    <section className="dialogue" aria-label={`Conversation avec ${character.name}`}>
      <div className="dialogue__head">
        {Portrait && (
          <div className="dialogue__bust">
            <Portrait mood={shownMood} />
          </div>
        )}
        <div className="dialogue__id">
          <p className="dialogue__name">{character.name}</p>
          <p className="dialogue__role">{character.role}</p>
          <NatureChip nature={character.nature} />
        </div>
      </div>

      {line ? (
        <LineBubble
          key={`${index}-${line.text.length}`}
          line={line}
          speaker={speakerName(line.speaker)}
          voice={props.voiceOf(line.speaker)}
          last={!lines || index === lines.length - 1}
          onNext={next}
        />
      ) : presenting ? (
        <div className="dialogue__choices">
          <p className="dialogue__prompt">Quel indice présenter ?</p>
          {clues.length === 0 && <p className="notice">Votre carnet ne contient encore aucun indice.</p>}
          {clues.map((c) => (
            <button
              key={c.id}
              type="button"
              className="btn btn--quiet dialogue__choice"
              onClick={() => {
                setPresenting(false)
                setIndex(0)
                props.onPresent(c.id)
              }}
            >
              {c.title}
            </button>
          ))}
          <button type="button" className="btn btn--quiet" onClick={() => setPresenting(false)}>
            Annuler
          </button>
        </div>
      ) : (
        <div className="dialogue__choices">
          {topics.map((t) => {
            const isNew = !talked.includes(`${character.id}:${t.id}`)
            return (
              <button
                key={t.id}
                type="button"
                className="btn dialogue__choice"
                onClick={() => {
                  setIndex(0)
                  props.onTopic(t.id)
                }}
              >
                {t.label}
                {isNew && <span className="dialogue__new mono">nouveau</span>}
              </button>
            )
          })}
          <button type="button" className="btn btn--quiet dialogue__choice" onClick={() => setPresenting(true)}>
            Présenter un indice…
          </button>
          <button type="button" className="btn btn--quiet" onClick={props.onLeave}>
            Prendre congé
          </button>
        </div>
      )}
      {character.nature === 'historique' && <p className="dialogue__note">Propos imaginés, fondés sur les sources citées dans le carnet.</p>}
    </section>
  )
}
