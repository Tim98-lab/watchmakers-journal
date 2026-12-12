import { beforeEach, describe, expect, it } from 'vitest'
import { parseRichText } from '../../components/editorial/parseRichText'
import { besselJ1, poiseEffect } from '../../components/figures/bessel'
import { INVESTIGATIONS } from '../../data/chroniques'
import { PARCOURS } from '../../data/parcours'
import { clearAnswers, evaluationKey, getAnswers, investigationKey, lessonKey, recordAnswer } from './answers'
import { investigationDone, lessonDone, levelResult, levelUnlocked, openSteps } from './derive'

const P = PARCOURS[0]!

beforeEach(() => clearAnswers(''))

describe('réponses et progression', () => {
  it('une réponse est définitive', () => {
    recordAnswer('x', 1)
    recordAnswer('x', 2)
    expect(getAnswers().x).toBe(1)
  })

  it('une leçon est faite quand tous ses exercices ont une réponse', () => {
    const lesson = P.lessons[0]!
    expect(lessonDone(P, lesson, getAnswers())).toBe(false)
    lesson.exercise.forEach((q) => recordAnswer(lessonKey(P.id, lesson.id, q.id), 0))
    expect(lessonDone(P, lesson, getAnswers())).toBe(true)
  })

  it('évaluation : deux bonnes réponses sur trois ouvrent le niveau suivant', () => {
    const [l1] = P.evaluation
    expect(levelUnlocked(P, 1, getAnswers())).toBe(true)
    expect(levelUnlocked(P, 2, getAnswers())).toBe(false)
    const qs = l1!.questions
    // Deux justes, une fausse.
    qs.forEach((q, i) => recordAnswer(evaluationKey(P.id, 1, q.id), i === 0 ? (q.answer + 1) % q.choices.length : q.answer))
    const r = levelResult(P, 1, getAnswers())
    expect(r.correct).toBe(qs.length - 1)
    expect(r.passed).toBe(qs.length - 1 >= (2 / 3) * qs.length)
    expect(levelUnlocked(P, 2, getAnswers())).toBe(r.passed)
  })

  it('un niveau manqué peut être repris', () => {
    const qs = P.evaluation[0]!.questions
    qs.forEach((q) => recordAnswer(evaluationKey(P.id, 1, q.id), (q.answer + 1) % q.choices.length))
    expect(levelResult(P, 1, getAnswers()).passed).toBe(false)
    clearAnswers(`eval:${P.id}:1:`)
    expect(levelResult(P, 1, getAnswers()).answered).toBe(0)
  })

  it('enquête : une étape à question bloque les suivantes jusqu’à la réponse', () => {
    for (const inv of INVESTIGATIONS) {
      clearAnswers('')
      const firstQ = inv.steps.findIndex((s) => s.question)
      expect(firstQ, inv.id).toBeGreaterThanOrEqual(0)
      expect(openSteps(inv, getAnswers())).toBe(firstQ + 1)
      inv.steps.forEach((s) => s.question && recordAnswer(investigationKey(inv.id, s.id), 0))
      expect(openSteps(inv, getAnswers())).toBe(inv.steps.length)
      expect(investigationDone(inv, getAnswers())).toBe(true)
    }
  })
})

describe('outils des figures et du texte', () => {
  it('J1 : valeurs connues et premier zéro vers 3,8317', () => {
    expect(besselJ1(1)).toBeCloseTo(0.44005, 4)
    expect(Math.abs(besselJ1(3.8317))).toBeLessThan(1e-4)
    // Effet du balourd nul vers 219,5° d'amplitude, de signe opposé de part et d'autre.
    expect(poiseEffect(200)).toBeGreaterThan(0)
    expect(poiseEffect(240)).toBeLessThan(0)
  })

  it('texte enrichi : gras et italique', () => {
    expect(parseRichText('a **b** *c* d')).toEqual([
      { kind: 'text', text: 'a ' },
      { kind: 'strong', text: 'b' },
      { kind: 'text', text: ' ' },
      { kind: 'em', text: 'c' },
      { kind: 'text', text: ' d' },
    ])
  })
})
