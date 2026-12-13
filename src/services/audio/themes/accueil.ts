import type { Theme } from '../types'

/**
 * Accueil — composition originale.
 * Ambiance : chaleureuse et curieuse, une petite valse d'Europe qui invite au voyage.
 * Tonalité : ré mineur (A, mes. 1–8) puis fa majeur (B, mes. 9–16) ; la mesure 16 (la 7)
 * ramène vers ré mineur pour une boucle sans couture.
 * Forme : A (antécédent 1–4 / conséquent 5–8) + B (antécédent 9–12 / conséquent 13–16).
 * Instruments : accordéon (mélodie), pizzicati (« pah-pah »), basse (« oom »), tic d'horloge.
 */
export const ACCUEIL: Theme = {
  id: 'accueil',
  title: 'La valse du carnet',
  bpm: 106,
  gain: 0.65,
  beatsPerBar: 3,
  bars: 16,
  tracks: [
    {
      instrument: 'accordeon',
      volume: 0.55,
      notes: `
        A4:1.5 F4:0.5 D4:1 | G4:1 Bb4:1 A4:0.5 G4:0.5 | E4:1 C#5:1.5 A4:0.5 | D5:2 -:1 |
        F5:1.5 D5:0.5 Bb4:1 | G4:1 Bb4:1 D5:1 | C5:1.5 Bb4:0.5 E4:1 | F4:2 -:1 |
        C5:1 A4:0.5 C5:0.5 F5:1 | E5:1 D5:1 A4:1 | Bb4:1.5 D5:0.5 G4:1 | C5:1 Bb4:0.5 A4:0.5 G4:1 |
        A4:1.5 C5:0.5 F5:1 | D5:1 F5:1 Bb4:1 | G4:1 Bb4:1 E5:1 | C#5:1.5 A4:0.5 E4:1 |
      `,
    },
    {
      instrument: 'pizz',
      volume: 0.35,
      notes: `
        -:1 F3+A3+D4:1 F3+A3+D4:1 | -:1 G3+Bb3+D4:1 G3+Bb3+D4:1 | -:1 G3+C#4+E4:1 G3+C#4+E4:1 | -:1 F3+A3+D4:1 F3+A3+D4:1 |
        -:1 F3+Bb3+D4:1 F3+Bb3+D4:1 | -:1 G3+Bb3+D4:1 G3+Bb3+D4:1 | -:1 G3+Bb3+E4:1 G3+Bb3+E4:1 | -:1 F3+A3+C4:1 F3+A3+C4:1 |
        -:1 F3+A3+C4:1 F3+A3+C4:1 | -:1 F3+A3+D4:1 F3+A3+D4:1 | -:1 G3+Bb3+D4:1 G3+Bb3+D4:1 | -:1 G3+Bb3+E4:1 G3+Bb3+E4:1 |
        -:1 F3+A3+C4:1 F3+A3+C4:1 | -:1 F3+Bb3+D4:1 F3+Bb3+D4:1 | -:1 G3+Bb3+E4:1 G3+Bb3+E4:1 | -:1 G3+C#4+E4:1 G3+C#4+E4:1 |
      `,
    },
    {
      instrument: 'basse',
      volume: 0.4,
      notes: `
        D3:1 -:2 | G2:1 -:2 | A2:1 -:2 | D3:1 -:2 |
        Bb2:1 -:2 | G2:1 -:2 | C3:1 -:2 | F2:1 -:2 |
        F2:1 -:2 | D3:1 -:2 | G2:1 -:2 | C3:1 -:2 |
        F2:1 -:2 | Bb2:1 -:2 | G2:1 -:2 | A2:1 -:2 |
      `,
    },
    {
      instrument: 'tic',
      volume: 0.18,
      notes: 'G5:1 '.repeat(48),
    },
  ],
}
