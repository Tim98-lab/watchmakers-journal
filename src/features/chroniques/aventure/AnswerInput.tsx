import { useState } from 'react'
import { RichText } from '../../../components/editorial/RichText'
import { relevantClues } from '../engine/check'
import type { Clue, PuzzleAnswer, PuzzleSpec } from '../engine/types'

interface AnswerInputProps {
  spec: PuzzleSpec
  clues: readonly Clue[]
  /** Choix déjà essayés et faux. */
  rejected: readonly number[]
  onSubmit: (answer: PuzzleAnswer) => void
}

/** Saisie de la réponse, adaptée au type d'énigme. */
export function AnswerInput({ spec, clues, rejected, onSubmit }: AnswerInputProps) {
  const [choice, setChoice] = useState<number | null>(null)
  const [text, setText] = useState('')
  const [order, setOrder] = useState<string[]>(() => (spec.kind === 'ordering' ? spec.items.map((i) => i.id) : []))
  const [picked, setPicked] = useState<string[]>([])
  // Énigme de preuve : un indice par question, une seule question ouverte à la fois.
  const [proofs, setProofs] = useState<readonly (string | null)[]>(() => (spec.kind === 'evidence' ? spec.questions.map(() => null) : []))
  const [open, setOpen] = useState(0)
  const [recommendation, setRecommendation] = useState<string | null>(null)

  const toggle = (id: string, max: number) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length >= max ? p : [...p, id]))
  const move = (i: number, d: -1 | 1) =>
    setOrder((o) => {
      const j = i + d
      if (j < 0 || j >= o.length) return o
      const n = [...o]
      ;[n[i], n[j]] = [n[j]!, n[i]!]
      return n
    })

  let answer: PuzzleAnswer | null = null
  let body
  switch (spec.kind) {
    case 'choice':
      answer = choice === null || rejected.includes(choice) ? null : { kind: 'choice', index: choice }
      body = (
        <div className="answer__list" role="radiogroup">
          {spec.choices.map((c, i) => (
            <button key={c} type="button" role="radio" aria-checked={choice === i && !rejected.includes(i)} disabled={rejected.includes(i)} className="answer__option" onClick={() => setChoice(i)}>
              <RichText text={c} />
            </button>
          ))}
        </div>
      )
      break
    case 'numeric': {
      const value = Number(text.replace(',', '.').trim())
      answer = text.trim() && Number.isFinite(value) ? { kind: 'numeric', value } : null
      body = (
        <label className="answer__numeric">
          <span className="visually-hidden">Votre réponse</span>
          <input type="text" inputMode="decimal" autoComplete="off" value={text} onChange={(e) => setText(e.target.value)} className="mono" />
          {spec.unit && <span className="mono">{spec.unit}</span>}
        </label>
      )
      break
    }
    case 'ordering': {
      answer = { kind: 'ordering', order }
      const label = new Map(spec.items.map((i) => [i.id, i.label]))
      body = (
        <ol className="answer__order">
          {order.map((id, i) => (
            <li key={id}>
              <span className="answer__rank mono">{i + 1}</span>
              <span className="answer__label">{label.get(id)}</span>
              <button type="button" className="btn btn--quiet answer__move" aria-label={`Monter : ${label.get(id)}`} disabled={i === 0} onClick={() => move(i, -1)}>
                ↑
              </button>
              <button type="button" className="btn btn--quiet answer__move" aria-label={`Descendre : ${label.get(id)}`} disabled={i === order.length - 1} onClick={() => move(i, 1)}>
                ↓
              </button>
            </li>
          ))}
        </ol>
      )
      break
    }
    case 'selection':
      answer = picked.length === spec.answer.length ? { kind: 'selection', ids: picked } : null
      body = (
        <>
          <p className="answer__step">
            Votre choix ({picked.length}/{spec.answer.length}) :
          </p>
          <div className="chips">
          {spec.options.map((o) => (
            <button key={o.id} type="button" className="chip" aria-pressed={picked.includes(o.id)} onClick={() => toggle(o.id, spec.answer.length)}>
              {o.label}
            </button>
          ))}
          </div>
        </>
      )
      break
    case 'evidence': {
      const candidates = relevantClues(spec, clues)
      const chosen = proofs.filter((id): id is string => id !== null)
      answer = recommendation && chosen.length === spec.count ? { kind: 'evidence', recommendation, clues: chosen } : null
      const choose = (id: string) => {
        const next = proofs.map((p, i) => (i === open ? id : p))
        setProofs(next)
        setOpen(next.indexOf(null))
      }
      body = (
        <>
          <p className="answer__step">1. Votre conclusion :</p>
          <div className="answer__list" role="radiogroup">
            {spec.recommendations.map((r) => (
              <button key={r.id} type="button" role="radio" aria-checked={recommendation === r.id} className="answer__option" onClick={() => setRecommendation(r.id)}>
                {r.label}
              </button>
            ))}
          </div>
          <p className="answer__step">2. Un indice pour répondre à chaque question :</p>
          {spec.questions.map((q, i) => {
            const proof = candidates.find((c) => c.id === proofs[i])
            return (
              <div key={q} className="proof">
                <p className="proof__question">{q}</p>
                {open === i ? (
                  <div className="chips">
                    {candidates
                      .filter((c) => c.id === proofs[i] || !chosen.includes(c.id))
                      .map((c) => (
                        <button key={c.id} type="button" className="chip" aria-pressed={c.id === proofs[i]} onClick={() => choose(c.id)}>
                          {c.title}
                        </button>
                      ))}
                  </div>
                ) : (
                  <>
                    {proof && (
                      <p className="proof__clue">
                        <strong>{proof.title}.</strong> <RichText text={proof.text} />
                      </p>
                    )}
                    <button type="button" className="btn btn--quiet" onClick={() => setOpen(i)}>
                      {proof ? 'Changer d’indice' : 'Choisir un indice'}
                    </button>
                  </>
                )}
              </div>
            )
          })}
        </>
      )
      break
    }
  }

  return (
    <div className="answer">
      {body}
      <button type="button" className="btn answer__submit" disabled={!answer} onClick={() => answer && onSubmit(answer)}>
        Proposer cette réponse
      </button>
    </div>
  )
}
