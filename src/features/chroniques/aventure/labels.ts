import type { Nature } from '../engine/types'

export const NATURE_LABEL: Record<Nature, string> = {
  historique: 'Fait historique',
  reconstitution: 'Reconstitution',
  fiction: 'Fiction',
}

export const stars = (n: 1 | 2 | 3) => '★'.repeat(n) + '☆'.repeat(3 - n)
