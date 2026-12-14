import { describe, expect, it } from 'vitest'
import { formatHour, gmtAngles, secondHandAngle } from './figureMath'

describe('Trotteuses', () => {
  it('avance de 6° par seconde, quelle que soit la technologie', () => {
    for (const steps of [5, 8, 1, null]) expect(secondHandAngle(10, steps)).toBeCloseTo(60, 9)
  })

  it('saute à chaque alternance : 8 pas par seconde à 28 800 A/h', () => {
    expect(secondHandAngle(0.124, 8)).toBe(0)
    expect(secondHandAngle(0.125, 8)).toBeCloseTo(0.75, 9)
  })

  it('reste immobile entre deux secondes sur un quartz, glisse sur un Spring Drive', () => {
    expect(secondHandAngle(3.9, 1)).toBe(18)
    expect(secondHandAngle(3.9, null)).toBeCloseTo(23.4, 9)
  })
})

describe('GMT', () => {
  it('fait faire à l’aiguille des 24 heures un tour pendant que l’aiguille des heures en fait deux', () => {
    expect(gmtAngles(6)).toEqual({ hour: 180, h24: 90 })
    expect(gmtAngles(18)).toEqual({ hour: 180, h24: 270 })
  })

  it('lit l’exemple de la leçon : 14 h + 9 h = 23 h, et repasse minuit', () => {
    expect(formatHour(14 + 9)).toBe('23 h 00')
    expect(formatHour(20 + 9)).toBe('05 h 00')
    expect(formatHour(2 - 5)).toBe('21 h 00')
    expect(formatHour(14.5)).toBe('14 h 30')
  })
})
