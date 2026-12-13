import type { Theme } from '../types'

/**
 * Le mystère de la montre arrêtée (époque contemporaine) — composition originale.
 * Ambiance : moderne et intime, un peu mélancolique mais confiante ; l'atelier le soir.
 * Tonalité : do majeur avec couleurs de la mineur, fa et sol (C – G/B – Am7 – F…) ;
 * la mesure 16 (sol sus4) ramène à do.
 * Forme : antécédent 1–4 / conséquent 5–8, puis seconde phrase 9–16.
 * Le piano tient un ostinato en croches autour d'un sol 3 répété (note pivot commune
 * à tous les accords) ; la cloche chante une mélodie lente en blanches et rondes.
 * Instruments : piano (ostinato), nappe de cordes, cloche.
 */
export const MONTRE_ARRETEE: Theme = {
  id: 'montre-arretee',
  title: "L'aiguille immobile",
  bpm: 80,
  gain: 2.6,
  beatsPerBar: 4,
  bars: 16,
  tracks: [
    {
      instrument: 'cloche',
      volume: 0.3,
      notes: `
        G5:2 E5:2 | D5:4 | C5:2 E5:2 | A4:4 |
        G5:2 E5:2 | D5:3 -:1 | A4:2 C5:2 | E5:4 |
        F5:2 C5:2 | D5:4 | B4:2 E5:2 | C5:4 |
        C5:2 A4:2 | G4:2 C5:2 | D5:2 C5:2 | D5:4 |
      `,
    },
    {
      instrument: 'piano',
      volume: 0.32,
      notes: `
        C3:0.5 G3:0.5 C4:0.5 G3:0.5 E4:0.5 G3:0.5 C4:0.5 G3:0.5 |
        B2:0.5 G3:0.5 B3:0.5 G3:0.5 D4:0.5 G3:0.5 B3:0.5 G3:0.5 |
        A2:0.5 G3:0.5 A3:0.5 G3:0.5 C4:0.5 G3:0.5 A3:0.5 G3:0.5 |
        F2:0.5 G3:0.5 A3:0.5 G3:0.5 C4:0.5 G3:0.5 A3:0.5 G3:0.5 |
        C3:0.5 G3:0.5 C4:0.5 G3:0.5 E4:0.5 G3:0.5 C4:0.5 G3:0.5 |
        B2:0.5 G3:0.5 B3:0.5 G3:0.5 D4:0.5 G3:0.5 B3:0.5 G3:0.5 |
        A2:0.5 G3:0.5 A3:0.5 G3:0.5 C4:0.5 G3:0.5 A3:0.5 G3:0.5 |
        F2:0.5 G3:0.5 A3:0.5 G3:0.5 E4:0.5 G3:0.5 A3:0.5 G3:0.5 |
        F2:0.5 G3:0.5 A3:0.5 G3:0.5 C4:0.5 G3:0.5 A3:0.5 G3:0.5 |
        G2:0.5 G3:0.5 B3:0.5 G3:0.5 D4:0.5 G3:0.5 B3:0.5 G3:0.5 |
        E2:0.5 G3:0.5 B3:0.5 G3:0.5 E4:0.5 G3:0.5 B3:0.5 G3:0.5 |
        A2:0.5 G3:0.5 A3:0.5 G3:0.5 C4:0.5 G3:0.5 A3:0.5 G3:0.5 |
        F2:0.5 G3:0.5 A3:0.5 G3:0.5 C4:0.5 G3:0.5 A3:0.5 G3:0.5 |
        E2:0.5 G3:0.5 C4:0.5 G3:0.5 E4:0.5 G3:0.5 C4:0.5 G3:0.5 |
        D3:0.5 G3:0.5 A3:0.5 G3:0.5 C4:0.5 G3:0.5 A3:0.5 G3:0.5 |
        G2:0.5 G3:0.5 C4:0.5 G3:0.5 D4:0.5 G3:0.5 C4:0.5 G3:0.5 |
      `,
    },
    {
      instrument: 'cordes',
      volume: 0.28,
      notes: `
        G3+C4+E4:4 | G3+B3+D4:4 | A3+C4+E4:4 | A3+C4+F4:4 |
        G3+C4+E4:4 | G3+B3+D4:4 | A3+C4+E4:4 | A3+C4+E4:4 |
        A3+C4+F4:4 | G3+B3+D4:4 | G3+B3+E4:4 | A3+C4+E4:4 |
        A3+C4+F4:4 | G3+C4+E4:4 | A3+C4+F4:4 | G3+C4+D4:4 |
      `,
    },
  ],
}
