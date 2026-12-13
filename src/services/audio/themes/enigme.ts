import type { Theme } from '../types'

/**
 * Énigme — composition originale.
 * Ambiance : mystérieuse et espiègle, légère tension ; musique de réflexion qui peut
 * tourner plusieurs minutes sans lasser (mélodie aérée, respirations fréquentes).
 * Tonalité : ré mineur, couleurs de septième diminuée (mi dim7) et de la 7 avec 9e mineure.
 * Forme : antécédent 1–4 / conséquent 5–8, puis développement 9–16 ; la mesure 16 (la 7)
 * mène au ré de la mesure 1.
 * Instruments : pizzicati (ligne de basse marchante), flûte (motif court), cloche (rares accents).
 */
export const ENIGME: Theme = {
  id: 'enigme',
  title: 'Le rouage manquant',
  bpm: 96,
  gain: 0.9,
  beatsPerBar: 4,
  bars: 16,
  tracks: [
    {
      instrument: 'flute',
      volume: 0.5,
      notes: `
        -:1 A4:0.5 Bb4:0.5 A4:1 -:1 | -:1 F4:0.5 G4:0.5 A4:1 D5:1 | C5:2 -:2 | -:1 E4:0.5 G4:0.5 Bb4:1 A4:1 |
        -:1 A4:0.5 Bb4:0.5 A4:1 -:1 | -:1 D5:0.5 C5:0.5 Bb4:1 G4:1 | E5:2 -:1 C#5:1 | D5:1 C#5:1 -:2 |
        -:4 | -:1 F5:0.5 E5:0.5 D5:1 A4:1 | Bb4:2 -:1 G4:1 | A4:1 Bb4:0.5 A4:0.5 G4:1 E4:1 |
        F4:2 -:2 | -:1 G4:0.5 Bb4:0.5 C#5:1 E5:1 | D5:1 C#5:1 -:2 | -:4 |
      `,
    },
    {
      instrument: 'pizz',
      volume: 0.4,
      notes: `
        D3:1 A2:1 D3:1 E3:1 | F3:1 E3:1 D3:1 C3:1 | Bb2:1 D3:1 F3:1 A3:1 | A2:1 C#3:1 E3:1 C#3:1 |
        D3:1 F3:1 A3:1 F3:1 | G2:1 Bb2:1 D3:1 Bb2:1 | E3:1 G3:1 Bb3:1 G3:1 | A2:1 C#3:1 E3:1 G3:1 |
        G3:1 D3:1 Bb2:1 D3:1 | D3:1 F3:1 A3:1 F3:1 | G2:1 D3:1 Bb2:1 G2:1 | A2:1 C#3:1 E3:1 G3:1 |
        Bb2:1 D3:1 F3:1 D3:1 | E3:1 G3:1 Bb3:1 G3:1 | A2:1 E3:1 G3:1 E3:1 | A2:1 C#3:1 E3:1 C#3:1 |
      `,
    },
    {
      instrument: 'cloche',
      volume: 0.22,
      notes: 'D5:4 | -:28 | D5:4 | -:12 | F5:4 | -:12',
    },
  ],
}
