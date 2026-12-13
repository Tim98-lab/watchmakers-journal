import type { Theme } from '../types'

/**
 * Le temps des tranchées (1916) — composition originale.
 * Ambiance : grave, recueillie et respectueuse ; rien de martial ni de joueur. Une flûte
 * seule, beaucoup de silence, un battement de timbale à peine audible.
 * Tonalité : mi éolien (mi mineur naturel, sans sensible) ; la mesure 16 (si sus4,
 * suspendue et non résolue) revient vers mi mineur.
 * Forme : deux phrases de 8 mesures (antécédent 1–8 / conséquent 9–16), la flûte entre
 * après une mesure de silence.
 * Instruments : piano sobre (quintes graves et accords), nappe de cordes, flûte, timbale.
 */
export const TRANCHEES: Theme = {
  id: 'tranchees',
  title: 'Lettre du front',
  bpm: 62,
  gain: 1.65,
  beatsPerBar: 4,
  bars: 16,
  tracks: [
    {
      instrument: 'flute',
      volume: 0.45,
      notes: `
        -:4 | -:2 B4:1 E5:1 | E5:2 D5:1 C5:1 | D5:3 -:1 |
        -:2 C5:1 E5:1 | B4:2 A4:1 G4:1 | C5:2 B4:1 G4:1 | F#4:4 |
        -:4 | -:2 A4:1 C5:1 | E5:3 -:1 | D5:2 B4:2 |
        C5:1.5 B4:0.5 A4:2 | E4:2 G4:2 | F#4:2 A4:2 | B4:3 -:1 |
      `,
    },
    {
      instrument: 'piano',
      volume: 0.3,
      notes: `
        E2+B2:2 G3+B3:2 | E2+B2:2 F#3+B3:2 | C3+G3:2 B3+E4:2 | D3+A3:2 F#3+D4:2 |
        A2+E3:2 A3+C4:2 | G2+B2:2 E3+B3:2 | C3+G3:2 E3+C4:2 | B2+F#3:2 B3+D4:2 |
        E2+B2:2 G3+B3:2 | A2+E3:2 A3+C4:2 | C3+G3:2 C4+E4:2 | G2+D3:2 B3+D4:2 |
        A2+E3:2 G3+C4:2 | C3+G3:2 E3+C4:2 | D3+A3:2 F#3+D4:2 | B2+F#3:2 B3+E4:2 |
      `,
    },
    {
      instrument: 'cordes',
      volume: 0.28,
      notes: `
        G3+B3+E4:4 | G3+B3+F#4:4 | G3+C4+E4:4 | F#3+A3+D4:4 |
        A3+C4+E4:4 | G3+B3+E4:4 | G3+C4+E4:4 | F#3+B3+D4:4 |
        G3+B3+E4:4 | A3+C4+E4:4 | G3+C4+E4:4 | G3+B3+D4:4 |
        G3+C4+E4:4 | G3+C4+E4:4 | F#3+A3+D4:4 | F#3+B3+E4:4 |
      `,
    },
    {
      instrument: 'timbale',
      volume: 0.2,
      notes: 'E2:0.5 E2:1.5 -:2 '.repeat(16),
    },
  ],
}
