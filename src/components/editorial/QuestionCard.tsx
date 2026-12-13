import { useId } from 'react'
import { audio } from '../../services/audio'
import type { Question } from '../../types/editorial'
import { RichText } from './RichText'
import './editorial.css'

interface QuestionCardProps {
  question: Question
  number?: number
  /** Réponse choisie (indice), ou null tant que la question n'a pas reçu de réponse. */
  selected: number | null
  onSelect: (choice: number) => void
}

/**
 * Question à choix unique. La réponse est définitive : une fois donnée, la bonne réponse
 * et son explication s'affichent, ce qui empêche de « deviner » par essais successifs.
 */
export function QuestionCard({ question, number, selected, onSelect }: QuestionCardProps) {
  const id = useId()
  const answered = selected !== null
  const correct = selected === question.answer

  return (
    <fieldset className="quiz" aria-describedby={answered ? `${id}-fb` : undefined}>
      <legend className="quiz__prompt">
        {number !== undefined && <span className="quiz__number mono">{number}.</span>} <RichText text={question.prompt} />
      </legend>
      <ul className="quiz__choices">
        {question.choices.map((choice, i) => {
          const state = !answered ? '' : i === question.answer ? ' quiz__choice--right' : i === selected ? ' quiz__choice--wrong' : ''
          return (
            <li key={choice}>
              <button
                type="button"
                className={`quiz__choice${state}`}
                disabled={answered}
                aria-pressed={selected === i}
                onClick={() => {
                  audio.sfx(i === question.answer ? 'solved' : 'wrong')
                  onSelect(i)
                }}
              >
                <span className="quiz__letter mono" aria-hidden="true">
                  {String.fromCharCode(65 + i)}
                </span>
                <span>
                  <RichText text={choice} />
                </span>
              </button>
            </li>
          )
        })}
      </ul>
      {answered && (
        <div id={`${id}-fb`} className={`quiz__feedback${correct ? ' quiz__feedback--right' : ''}`} role="status">
          <p className="mono">{correct ? 'Juste' : 'Inexact'}</p>
          <p>
            <RichText text={question.explanation} />
          </p>
        </div>
      )}
    </fieldset>
  )
}
