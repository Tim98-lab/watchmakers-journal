import type { Theme } from '../types'

/**
 * La révolution du quartz (Tokyo 1969 / Bâle 1970) — composition originale.
 * Ambiance : jazz lounge de la fin des années 1960, cool et feutré, léger swing.
 * Tonalité : ré dorien (Dm7 – G7 : le si bécarre donne la couleur dorienne), puis
 * Fmaj7 – Bbmaj7 – Em7 – A7 ; la mesure 16 (la 7) relance Dm7.
 * Forme : A (antécédent 1–4 / conséquent 5–8) + B (9–16), basse marchante continue
 * avec notes de passage chromatiques entre les accords.
 * Instruments : vibraphone (mélodie), orgue électrique (accords en contretemps),
 * contrebasse marchante, balais.
 */
export const QUARTZ: Theme = {
  id: 'quartz',
  title: '8 192 Hz',
  bpm: 104,
  gain: 1.25,
  beatsPerBar: 4,
  bars: 16,
  swing: 0.16,
  tracks: [
    {
      instrument: 'vibra',
      volume: 0.5,
      notes: `
        -:0.5 A4:0.5 C5:0.5 D5:0.5 E5:1.5 -:0.5 | D5:0.5 C5:0.5 B4:1 -:2 |
        -:0.5 A4:0.5 C5:0.5 D5:0.5 F5:1 E5:0.5 D5:0.5 | B4:1.5 -:1 A4:0.5 G4:1 |
        -:0.5 B4:0.5 D5:0.5 E5:0.5 G5:1 D5:1 | E5:0.5 C#5:1 A4:0.5 -:2 |
        -:0.5 F5:0.5 E5:0.5 D5:0.5 C5:1 A4:1 | B4:2 -:2 |
        -:0.5 A4:0.5 C5:0.5 E5:0.5 G5:1.5 -:0.5 | F5:1 D5:1 -:2 |
        -:0.5 G4:0.5 B4:0.5 D5:0.5 E5:1.5 -:0.5 | C#5:1.5 B4:0.5 A4:1 -:1 |
        -:0.5 D5:0.5 F5:0.5 E5:0.5 D5:1 C5:1 | B4:1.5 G4:0.5 -:2 |
        -:0.5 E5:0.5 D5:0.5 B4:0.5 D5:1 E5:1 | C#5:2 -:2 |
      `,
    },
    {
      instrument: 'orgue',
      volume: 0.28,
      notes: `
        -:0.5 F3+A3+C4+E4:1.5 -:1 F3+A3+C4+E4:1 | -:0.5 F3+B3+E4:1.5 -:1 F3+B3+E4:1 |
        -:0.5 F3+A3+C4+E4:1.5 -:1 F3+A3+C4+E4:1 | -:0.5 F3+B3+E4:1.5 -:1 F3+B3+E4:1 |
        -:0.5 G3+B3+D4:1.5 -:1 G3+B3+D4:1 | -:0.5 G3+C#4+E4:1.5 -:1 G3+C#4+E4:1 |
        -:0.5 F3+A3+C4+E4:1.5 -:1 F3+A3+C4+E4:1 | -:0.5 F3+B3+E4:1.5 -:1 F3+B3+E4:1 |
        -:0.5 A3+C4+E4:1.5 -:1 A3+C4+E4:1 | -:0.5 A3+D4+F4:1.5 -:1 A3+D4+F4:1 |
        -:0.5 G3+B3+D4:1.5 -:1 G3+B3+D4:1 | -:0.5 G3+C#4+E4:1.5 -:1 G3+C#4+E4:1 |
        -:0.5 F3+A3+C4+E4:1.5 -:1 F3+A3+C4+E4:1 | -:0.5 F3+B3+E4:1.5 -:1 F3+B3+E4:1 |
        -:0.5 G3+B3+D4:1.5 -:1 G3+B3+D4:1 | -:0.5 G3+C#4+E4:1.5 -:1 G3+C#4+E4:1 |
      `,
    },
    {
      instrument: 'basse',
      volume: 0.45,
      notes: `
        D3:1 C3:1 A2:1 F2:1 | G2:1 B2:1 D3:1 C#3:1 | D3:1 E3:1 F3:1 A2:1 | G2:1 B2:1 D3:1 D#3:1 |
        E3:1 D3:1 B2:1 G2:1 | A2:1 C#3:1 E3:1 C#3:1 | D3:1 C3:1 A2:1 Ab2:1 | G2:1 B2:1 D3:1 E3:1 |
        F3:1 E3:1 C3:1 A2:1 | Bb2:1 C3:1 D3:1 D#3:1 | E3:1 D3:1 B2:1 G2:1 | A2:1 C#3:1 E3:1 Eb3:1 |
        D3:1 A2:1 F2:1 A2:1 | G2:1 B2:1 D3:1 D#3:1 | E3:1 D3:1 B2:1 G2:1 | A2:1 C#3:1 E3:1 Eb3:1 |
      `,
    },
    {
      instrument: 'balais',
      volume: 0.18,
      notes: 'C4:1 C4:0.5 C4:0.5 C4:1 C4:0.5 C4:0.5 '.repeat(16),
    },
  ],
}
