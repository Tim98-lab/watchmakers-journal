import { describe, expect, it } from 'vitest'
import { ETA_2824 } from '../movements/eta2824'
import { ETA_2824_RULES, ETA_2824_SCENARIOS } from '../movements/eta2824/intervention'
import { UNITAS_6497_RULES } from '../movements/unitas6497/intervention'
import { createIntervention } from './intervention'
import { measure, type TimingResult } from './timing'
import { checkTolerances } from './tolerances'

const grades = ETA_2824_RULES.tolerances!.grades
const grade = (id: string) => grades.find((g) => g.id === id)!

const result = (over: Partial<TimingResult>): TimingResult => ({
  running: true,
  stopReasons: [],
  amplitude: 290,
  displayedAmplitude: 290,
  liftDurationMs: 2,
  rate: 10,
  beatError: 0.3,
  scatter: 0,
  contributions: [],
  ...over,
})

const verdict = (checks: ReturnType<typeof checkTolerances>, criterion: string) => checks.find((c) => c.criterion.startsWith(criterion))!.verdict

describe('tolérances ETA 2824-2 (IH, § 8 et 8.1)', () => {
  it('reprennent les quatre exécutions de la source, sans valeur inventée pour le chronomètre', () => {
    expect(grades.map((g) => g.label)).toEqual(['Standard', 'Élaboré', 'Top', 'Chronomètre'])
    expect(grade('standard').meanRate).toEqual({ target: 12, spread: 12 })
    expect(grade('top').maxBeatErrorMs).toBe(0.6)
    expect(grade('chronometre').meanRate).toBeUndefined()
    expect(grade('chronometre').maxPositionSpread).toBeUndefined()
    // Le 6497 n'a pas de source équivalente : aucune tolérance.
    expect(UNITAS_6497_RULES.tolerances).toBeUndefined()
  })

  it('juge la marche moyenne dans la plage valeur ± écart (12 ± 12 : de 0 à +24 s/j)', () => {
    expect(verdict(checkTolerances(result({ rate: 0 }), grade('standard')), 'Marche')).toBe('conforme')
    expect(verdict(checkTolerances(result({ rate: 24 }), grade('standard')), 'Marche')).toBe('conforme')
    expect(verdict(checkTolerances(result({ rate: -1 }), grade('standard')), 'Marche')).toBe('hors-tolerance')
    expect(verdict(checkTolerances(result({ rate: 10 }), grade('top')), 'Marche')).toBe('hors-tolerance')
  })

  it('juge le repère et l’amplitude maximale cadran en haut', () => {
    expect(verdict(checkTolerances(result({ beatError: 0.7 }), grade('elabore')), 'Repère')).toBe('conforme')
    expect(verdict(checkTolerances(result({ beatError: 0.7 }), grade('top')), 'Repère')).toBe('hors-tolerance')
    expect(verdict(checkTolerances(result({ amplitude: 320 }), grade('standard')), 'Amplitude maximale')).toBe('hors-tolerance')
  })

  it('ne déclare jamais conforme ce que le modèle ne simule pas, ni ce que la source ne chiffre pas', () => {
    const std = checkTolerances(result({}), grade('standard'))
    expect(verdict(std, 'Écart entre positions')).toBe('non-simule')
    expect(verdict(std, 'Isochronisme')).toBe('non-simule')
    expect(verdict(std, 'Amplitude minimale')).toBe('non-simule')
    const chrono = checkTolerances(result({}), grade('chronometre'))
    expect(verdict(chrono, 'Marche')).toBe('non-chiffre')
    expect(verdict(chrono, 'Écart entre positions')).toBe('non-chiffre')
    expect(verdict(chrono, 'Isochronisme')).toBe('non-chiffre')
  })

  it('classe hors tolérance la forte avance d’un spiral magnétisé', () => {
    const sc = ETA_2824_SCENARIOS.find((s) => s.id === 'avance')!
    const state = createIntervention(ETA_2824, sc)
    const ch = measure(ETA_2824, ETA_2824_RULES, sc, { ...state, wound: true }, { position: 'CH' })
    expect(ch.running).toBe(true)
    for (const g of grades.filter((x) => x.meanRate)) expect(verdict(checkTolerances(ch, g), 'Marche'), g.id).toBe('hors-tolerance')
  })
})
