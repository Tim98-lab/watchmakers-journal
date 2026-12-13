import type { Theme } from '../types'

/**
 * Le secret de la longitude (Londres, 1772) — composition originale.
 * Ambiance : couleur baroque, menuet sobre et posé, comme une pièce de clavecin domestique.
 * Tonalité : sol majeur (A, mes. 1–8 : demi-cadence mes. 4, cadence parfaite mes. 8),
 * puis mi mineur (B, mes. 9–16 : cadence rompue si 7 → do mes. 12–13, puis ré 7 qui
 * ramène à sol).
 * Forme : menuet binaire A (antécédent / conséquent) + B.
 * Instruments : clavecin (dessus), basse continue, cordes légères (tierces et sixtes).
 */
export const LONGITUDE: Theme = {
  id: 'longitude',
  title: 'Menuet pour un chronomètre',
  bpm: 108,
  gain: 1.9,
  beatsPerBar: 3,
  bars: 16,
  tracks: [
    {
      instrument: 'clavecin',
      volume: 0.5,
      notes: `
        G4:1 B4:0.5 C5:0.5 D5:1 | A4:1 F#4:0.5 G4:0.5 A4:1 | B4:0.5 C5:0.5 B4:0.5 A4:0.5 G4:1 | F#4:2 D4:1 |
        D5:1 G5:0.5 F#5:0.5 E5:0.5 D5:0.5 | C5:1 E5:0.5 D5:0.5 C5:0.5 B4:0.5 | A4:0.5 B4:0.5 C5:1 F#4:1 | G4:2 -:1 |
        B4:1 E5:0.5 D#5:0.5 E5:1 | F#5:1.5 E5:0.5 D#5:1 | E5:0.5 F#5:0.5 G5:1 B4:1 | C5:1 A4:0.5 C5:0.5 B4:1 |
        E5:1 C5:0.5 D5:0.5 E5:1 | D5:1 B4:0.5 G4:0.5 C5:1 | C5:1 B4:0.5 A4:0.5 G4:0.5 F#4:0.5 | E4:0.5 F#4:0.5 A4:0.5 C5:0.5 F#4:1 |
      `,
    },
    {
      instrument: 'basse',
      volume: 0.38,
      notes: `
        G2:2 B2:1 | F#2:2 D2:1 | E2:2 G2:1 | D2:2 D3:1 |
        B2:2 G2:1 | A2:2 C3:1 | D3:2 C3:1 | G2:2 F#2:1 |
        E2:2 G2:1 | B2:2 A2:1 | G2:2 E2:1 | A2:2 B2:1 |
        C3:2 E3:1 | B2:2 A2:1 | D3:2 C3:1 | D3:1 F#2:1 D2:1 |
      `,
    },
    {
      instrument: 'cordes',
      volume: 0.22,
      notes: `
        B3+D4:3 | A3+D4:3 | G3+B3:3 | F#3+A3:3 |
        G3+B3:3 | A3+C4:3 | F#3+C4:3 | G3+B3:3 |
        G3+B3:3 | A3+D#4:3 | G3+E4:3 | A3+C4:2 A3+D#4:1 |
        G3+E4:3 | G3+D4:2 A3+C4:1 | F#3+C4:3 | F#3+A3:3 |
      `,
    },
  ],
}
