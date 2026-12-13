import type { Theme } from '../types'

/**
 * Atelier — composition originale.
 * Ambiance : calme et concentrée, pour les longues séances à l'établi ; un tic-tac régulier
 * en croches alterne comme un échappement.
 * Tonalité : ré majeur (Dmaj7, Bm7, Gmaj7, A sus4), couleurs de septièmes.
 * Forme : deux phrases de 8 mesures (antécédent 1–4 / conséquent 5–8, puis 9–16) ;
 * la mesure 16 (la sus4) appelle le retour à Dmaj7.
 * Instruments : piano (arpèges doux), nappe de cordes, boîte à musique (mélodie très
 * clairsemée), tic et toc.
 */
export const ATELIER: Theme = {
  id: 'atelier',
  title: "Sur l'établi",
  bpm: 76,
  gain: 2.9,
  beatsPerBar: 4,
  bars: 16,
  tracks: [
    {
      instrument: 'boite',
      volume: 0.45,
      notes: `
        -:2 F#5:1 E5:1 | D5:3 -:1 | -:2 B4:1 D5:1 | E5:2 C#5:2 |
        -:2 A5:1 F#5:1 | E5:3 -:1 | -:1 B4:1 D5:1 F#5:1 | E5:4 |
        -:2 G5:1 F#5:1 | E5:2 C#5:2 | -:2 D5:1 B4:1 | A4:3 -:1 |
        -:2 F#5:1 D5:1 | B4:2 D5:2 | -:2 B4:1 D5:1 | E5:4 |
      `,
    },
    {
      instrument: 'piano',
      volume: 0.32,
      notes: `
        D3:1 A3:0.5 C#4:0.5 F#4:1 A3:1 | B2:1 F#3:0.5 A3:0.5 D4:1 F#3:1 |
        G2:1 D3:0.5 F#3:0.5 B3:1 D3:1 | A2:1 E3:0.5 D4:0.5 C#4:1 E3:1 |
        D3:1 A3:0.5 C#4:0.5 F#4:1 A3:1 | F#2:1 C#3:0.5 E3:0.5 A3:1 C#3:1 |
        G2:1 D3:0.5 F#3:0.5 B3:1 D3:1 | A2:1 E3:0.5 G3:0.5 C#4:1 E3:1 |
        E2:1 B2:0.5 D3:0.5 G3:1 B2:1 | F#2:1 C#3:0.5 E3:0.5 A3:1 C#3:1 |
        G2:1 D3:0.5 F#3:0.5 B3:1 D3:1 | F#2:1 D3:0.5 A3:0.5 C#4:1 A3:1 |
        B2:1 F#3:0.5 A3:0.5 D4:1 F#3:1 | E2:1 B2:0.5 D3:0.5 G3:1 B2:1 |
        G2:1 D3:0.5 F#3:0.5 B3:1 D3:1 | A2:1 E3:0.5 G3:0.5 D4:1 E3:1 |
      `,
    },
    {
      instrument: 'cordes',
      volume: 0.3,
      notes: `
        F#3+A3+C#4:4 | F#3+A3+D4:4 | F#3+B3+D4:4 | E3+A3+D4:2 E3+A3+C#4:2 |
        F#3+A3+C#4:4 | E3+A3+C#4:4 | F#3+B3+D4:4 | E3+G3+C#4:4 |
        E3+G3+D4:4 | E3+A3+C#4:4 | F#3+B3+D4:4 | F#3+A3+C#4:4 |
        F#3+A3+D4:4 | E3+G3+D4:4 | F#3+B3+D4:4 | E3+G3+D4:4 |
      `,
    },
    {
      instrument: 'tic',
      volume: 0.2,
      notes: 'C6:0.5 -:0.5 '.repeat(64),
    },
    {
      instrument: 'toc',
      volume: 0.2,
      notes: '-:0.5 G5:0.5 '.repeat(64),
    },
  ],
}
