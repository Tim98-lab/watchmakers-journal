import { useState } from 'react'
import { BlockView } from '../../../components/editorial/BlockView'
import { RichText } from '../../../components/editorial/RichText'
import { referenceAnswer } from '../engine/check'
import { puzzleMerit, WRONG_COST } from '../engine/score'
import type { ActionResult, Clue, Puzzle, PuzzleAnswer, PuzzleRecord } from '../engine/types'
import { AnswerInput } from './AnswerInput'
import { NatureChip } from './NatureChip'
import { stars } from './labels'
import { Overlay } from './Overlay'

interface PuzzleSheetProps {
  puzzle: Puzzle
  record: PuzzleRecord | undefined
  clues: readonly Clue[]
  onAttempt: (answer: PuzzleAnswer) => ActionResult | null
  onHint: () => void
  onReveal: () => void
  onClose: () => void
}

const EMPTY: PuzzleRecord = { solved: false, wrong: 0, hints: 0, revealed: false }

/** Décrit la solution de référence en clair (affichée après les trois aides). */
function describeSolution(p: Puzzle, clues: readonly Clue[]): string {
  const a = referenceAnswer(p.spec)
  const s = p.spec
  if (a.kind === 'choice' && s.kind === 'choice') return s.choices[a.index] ?? ''
  if (a.kind === 'numeric') return `${String(a.value).replace('.', ',')}${s.kind === 'numeric' && s.unit ? ` ${s.unit}` : ''}`
  if (a.kind === 'ordering' && s.kind === 'ordering') return a.order.map((id) => s.items.find((i) => i.id === id)?.label).join(' → ')
  if (a.kind === 'selection' && s.kind === 'selection') return a.ids.map((id) => s.options.find((o) => o.id === id)?.label).join(', ')
  if (a.kind === 'evidence' && s.kind === 'evidence') {
    const rec = s.recommendations.find((r) => r.id === a.recommendation)?.label ?? ''
    return `${rec} — par exemple : ${a.clues.map((id) => clues.find((c) => c.id === id)?.title).join(', ')}`
  }
  return ''
}

/** Feuillet d'énigme : énoncé, réponse, aides sous cachet, solution expliquée. */
export function PuzzleSheet({ puzzle, record = EMPTY, clues, onAttempt, onHint, onReveal, onClose }: PuzzleSheetProps) {
  const [feedback, setFeedback] = useState<string | null>(null)
  // Choix déjà essayés : on ne peut pas refaire la même erreur.
  const [rejected, setRejected] = useState<readonly number[]>([])
  const done = record.solved || record.revealed
  const refs = clues.filter((c) => puzzle.refs?.includes(c.id))
  const atStake = puzzleMerit({ ...record, solved: true })

  const submit = (answer: PuzzleAnswer) => {
    const r = onAttempt(answer)
    if (!r || r.refused) return
    if (r.events.some((e) => e.kind === 'wrong')) {
      setFeedback(r.feedback ?? 'Ce n’est pas la bonne réponse. Reprenez votre raisonnement.')
      if (answer.kind === 'choice') setRejected((x) => [...x, answer.index])
    } else setFeedback(null)
  }

  return (
    <Overlay label={`Énigme ${puzzle.number} : ${puzzle.title}`} onClose={onClose} className="puzzle">
      <header className="puzzle__head">
        <p className="puzzle__kicker mono">
          Énigme n° {puzzle.number} · {puzzle.category} · <span aria-label={`difficulté ${puzzle.difficulty} sur 3`}>{stars(puzzle.difficulty)}</span>
        </p>
        <h2 className="puzzle__title">{puzzle.title}</h2>
        <div className="puzzle__meta">
          <NatureChip nature={puzzle.nature} />
          <span className="mono puzzle__merit">{done ? `Mérite obtenu : ${puzzleMerit(record)}` : `Mérite en jeu : ${atStake}`}</span>
        </div>
      </header>
      <p className="puzzle__context">
        <RichText text={puzzle.context} />
      </p>
      <BlockView blocks={puzzle.statement} />

      {done ? (
        <section className="puzzle__solution" aria-label="Solution">
          <p className="puzzle__verdict">{record.solved ? 'Énigme résolue.' : 'Solution consultée.'}</p>
          {record.revealed && (
            <p>
              <strong>Réponse : </strong>
              {describeSolution(puzzle, clues)}
            </p>
          )}
          <BlockView blocks={puzzle.explanation} />
          <button type="button" className="btn" onClick={onClose}>
            Reprendre l’enquête
          </button>
        </section>
      ) : (
        <>
          {refs.length > 0 && (
            <details className="puzzle__refs">
              <summary>Relire mes indices utiles</summary>
              {refs.map((c) => (
                <p key={c.id}>
                  <strong>{c.title}.</strong> <RichText text={c.text} />
                </p>
              ))}
            </details>
          )}
          <AnswerInput spec={puzzle.spec} clues={clues} rejected={rejected} onSubmit={submit} />
          {feedback && (
            <p className="puzzle__feedback" role="alert">
              {feedback} <span className="mono">(−{WRONG_COST} mérite)</span>
            </p>
          )}
          <section className="seals" aria-label="Aides">
            <p className="seals__title mono">Aides : la première est gratuite</p>
            <ol className="seals__list">
              {puzzle.hints.map((h, i) => (
                <li key={h}>
                  {i < record.hints ? (
                    <p className="seals__text">
                      <RichText text={h} />
                    </p>
                  ) : i === record.hints ? (
                    <button type="button" className="seal" onClick={onHint}>
                      <span className="seal__wax" aria-hidden="true">
                        {i + 1}
                      </span>
                      Briser le cachet {i + 1}
                    </button>
                  ) : (
                    <span className="seal seal--locked" aria-label={`Aide ${i + 1}, scellée`}>
                      <span className="seal__wax" aria-hidden="true">
                        {i + 1}
                      </span>
                    </span>
                  )}
                </li>
              ))}
            </ol>
            {record.hints === 3 && (
              <button type="button" className="btn btn--quiet" onClick={onReveal}>
                Consulter la solution
              </button>
            )}
          </section>
        </>
      )}
    </Overlay>
  )
}
