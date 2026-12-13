import type { Theme } from '../types'

/**
 * L'invention du tourbillon (Paris, 1801) — composition originale.
 * Ambiance : élégance classique et début de romantisme, un salon parisien éclairé aux bougies.
 * Tonalité : fa majeur (A, mes. 1–8 : demi-cadence mes. 4, cadence mes. 8), passage par
 * ré mineur et sol 7 (B, mes. 9–16) ; la mesure 16 (do 7) ramène à fa.
 * Mesure : 6/8 écrit en 2 temps (un temps = noire pointée) avec des croches en triolets (1/3).
 * Instruments : boîte à musique (mélodie), pizzicati (basse et accords), nappe de cordes.
 */
export const TOURBILLON: Theme = {
  id: 'tourbillon',
  title: 'La cage qui tourne',
  bpm: 63,
  gain: 2.5,
  beatsPerBar: 2,
  bars: 16,
  tracks: [
    {
      instrument: 'boite',
      volume: 0.5,
      notes: `
        A4:2/3 C5:1/3 F5:2/3 E5:1/3 | G5:2/3 E5:1/3 C5:1 | F5:2/3 E5:1/3 D5:1 | D5:2/3 Bb4:1/3 C5:1 |
        A4:2/3 C5:1/3 F5:2/3 A5:1/3 | G5:2/3 F5:1/3 D5:1 | E5:2/3 D5:1/3 C5:1/3 Bb4:1/3 G4:1/3 | A4:1 -:2/3 A4:1/3 |
        D5:2/3 E5:1/3 F5:1 | E5:2/3 F5:1/3 E5:2/3 C#5:1/3 | D5:1 A4:2/3 D5:1/3 | F5:2/3 D5:1/3 B4:1 |
        D5:2/3 C5:1/3 Bb4:2/3 D5:1/3 | C5:1 A4:2/3 C5:1/3 | D5:2/3 C5:1/3 Bb4:2/3 G4:1/3 | C5:2/3 Bb4:1/3 G4:1 |
      `,
    },
    {
      instrument: 'pizz',
      volume: 0.35,
      notes: `
        F2:2/3 A3+C4:1/3 C3:2/3 A3+C4:1/3 | E2:2/3 G3+C4:1/3 G2:2/3 G3+C4:1/3 |
        D3:2/3 F3+A3:1/3 A2:2/3 F3+A3:1/3 | Bb2:2/3 Bb3+D4:1/3 C3:2/3 Bb3+E4:1/3 |
        F2:2/3 A3+C4:1/3 C3:2/3 A3+C4:1/3 | G2:2/3 F3+Bb3:1/3 D3:2/3 F3+Bb3:1/3 |
        C3:2/3 E3+Bb3:1/3 G2:2/3 E3+Bb3:1/3 | F2:2/3 A3+C4:1/3 C3:2/3 A3+C4:1/3 |
        D3:2/3 F3+A3:1/3 A2:2/3 F3+A3:1/3 | C#3:2/3 E3+G3:1/3 A2:2/3 E3+G3:1/3 |
        D3:2/3 F3+A3:1/3 A2:2/3 F3+A3:1/3 | G2:2/3 F3+B3:1/3 D3:2/3 F3+B3:1/3 |
        Bb2:2/3 Bb3+D4:1/3 F2:2/3 Bb3+D4:1/3 | A2:2/3 F3+C4:1/3 C3:2/3 F3+C4:1/3 |
        G2:2/3 F3+Bb3:1/3 D3:2/3 F3+Bb3:1/3 | C3:2/3 E3+Bb3:1/3 G2:2/3 E3+Bb3:1/3 |
      `,
    },
    {
      instrument: 'cordes',
      volume: 0.25,
      notes: `
        A3+C4+F4:2 | G3+C4+E4:2 | A3+D4+F4:2 | Bb3+D4+F4:1 G3+C4+E4:1 |
        A3+C4+F4:2 | Bb3+D4+F4:2 | Bb3+C4+E4:2 | A3+C4+F4:2 |
        A3+D4+F4:2 | A3+C#4+E4:2 | A3+D4+F4:2 | B3+D4+F4:2 |
        Bb3+D4+F4:2 | A3+C4+F4:2 | Bb3+D4+F4:2 | Bb3+C4+E4:2 |
      `,
    },
  ],
}
