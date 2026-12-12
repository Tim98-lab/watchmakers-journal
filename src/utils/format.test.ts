import { describe, expect, it } from 'vitest'
import { formatBytes } from './format'

// Intl insère une espace insécable entre milliers et décimales selon les environnements :
// on normalise les espaces pour comparer.
const norm = (s: string) => s.replace(/\s/g, ' ')

describe('formatBytes', () => {
  it('formate octets, Ko, Mo et Go en français', () => {
    expect(norm(formatBytes(512))).toBe('512 o')
    expect(norm(formatBytes(1536))).toBe('1,5 Ko')
    expect(norm(formatBytes(5 * 1024 * 1024))).toBe('5 Mo')
    expect(norm(formatBytes(250 * 1024 ** 3))).toBe('250 Go')
  })

  it('renvoie un tiret pour une valeur invalide', () => {
    expect(formatBytes(-1)).toBe('—')
    expect(formatBytes(Number.NaN)).toBe('—')
  })
})
