import type { Theme } from '../types'

/**
 * Fin d'enquête — composition originale.
 * Ambiance : chaleur discrètement triomphale, soulagement de l'énigme résolue.
 * Tonalité : ré majeur ; basse descendante D – C# – B – G puis cadence sur la sus4 → la,
 * qui relance la boucle vers ré.
 * Forme : 8 mesures, antécédent 1–4 (arrêt sur sol) / conséquent 5–8 (demi-cadence).
 * Instruments : boîte à musique (mélodie), piano (arpèges graves), nappe de cordes, cloche.
 */
export const FIN: Theme = {
  id: 'fin',
  title: "L'affaire est close",
  bpm: 84,
  gain: 2.6,
  beatsPerBar: 4,
  bars: 8,
  tracks: [
    {
      instrument: 'boite',
      volume: 0.55,
      notes: `
        A4:1 D5:1 F#5:1.5 E5:0.5 | E5:2 C#5:1 A4:1 | B4:1 D5:1 F#5:1 A5:1 | G5:3 -:1 |
        F#5:1.5 E5:0.5 D5:1 A4:1 | G5:1.5 F#5:0.5 E5:1 B4:1 | D5:2 E5:1 F#5:1 | E5:3 -:1 |
      `,
    },
    {
      instrument: 'piano',
      volume: 0.35,
      notes: `
        D3:1 A3:1 D4:1 A3:1 | C#3:1 E3:1 A3:1 E3:1 | B2:1 F#3:1 B3:1 F#3:1 | G2:1 D3:1 G3:1 D3:1 |
        F#2:1 D3:1 A3:1 D3:1 | E2:1 B2:1 E3:1 G3:1 | G2:1 D3:1 G3:1 D3:1 | A2:1 E3:1 A3:1 C#4:1 |
      `,
    },
    {
      instrument: 'cordes',
      volume: 0.32,
      notes: `
        F#3+A3+D4:4 | E3+A3+C#4:4 | F#3+A3+D4:4 | G3+B3+D4:4 |
        F#3+A3+D4:4 | E3+G3+B3+D4:4 | G3+B3+D4:2 G3+B3+E4:2 | E3+A3+D4:2 E3+A3+C#4:2 |
      `,
    },
    {
      instrument: 'cloche',
      volume: 0.25,
      notes: 'D5:4 | -:12 | A4:4 | -:12',
    },
  ],
}
