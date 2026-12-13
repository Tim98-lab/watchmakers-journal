import type { Circle, MovementLayout, PartLayout, Primitive, Vec2 } from './types'

/**
 * Implantation 3D de l'ETA 2824-2.
 *
 * Méthode — et limites, à lire avant toute réutilisation :
 *  - seules les cotes d'ensemble sont documentées (Ø 25,60 mm, hauteur 4,60 mm : CT 2824-2) ;
 *    les sources consultées ne publient pas les coordonnées des axes ;
 *  - la disposition respecte l'architecture documentée : seconde au centre (le long pivot de
 *    la roue de seconde traverse le tube de centre), roue intermédiaire décentrée qui mène la
 *    chaussée côté cadran, échappement à côté du balancier, dispositif automatique et masse
 *    oscillante au-dessus des ponts, quantième périphérique côté cadran ;
 *  - les positions sont choisies pour que les mobiles qui engrènent soient à distance
 *    plausible (roue de l'un ≈ pignon de l'autre) et que deux pièces d'un même niveau ne se
 *    chevauchent pas ; elles ne reproduisent pas un relevé du calibre réel ;
 *  - le dispositif automatique est dessiné tel qu'il est physiquement empilé (pont inférieur,
 *    roues, bâti). Le simulateur, lui, le démonte pièce par pièce sur le mouvement : voir la
 *    note de démontage du bâti.
 *
 * Repère : voir `types.ts` (tige vers -z, y = 0 face cadran de la platine).
 */

const R = 12.8
const EDGE = R - 0.2

/* Axes (plan x, z). */
const SECONDS = [0, 0] as const
const BARREL = [-5.6, -4.2] as const
const INTER = [-3.0, 1.0] as const
const THIRD = [-0.8, 3.2] as const
const ESCAPE = [2.2, -1.4] as const
const PALLET = [4.4, -3.0] as const
const BALANCE = [7.2, -5.6] as const
const CROWN_WHEEL = [-2.0, -9.8] as const
const CLICK = [-9.8, -6.6] as const
/* Dispositif automatique. */
const DRIVE = [-1.6, -2.0] as const
const REDUCTION = [0.4, -3.6] as const
const REVERSER = [2.2, -1.2] as const
const REVERSER_AUX = [2.4, -4.4] as const
/* Côté cadran. */
const MINUTE_WHEEL = [2.8, -3.1] as const
const SETTING_WHEEL = [1.6, -7.2] as const
const DATE_DRIVER = [4.0, 2.6] as const
const DATE_CORRECTOR = [-6.0, -7.2] as const

/* Niveaux (y, mm). */
const PLATE_TOP = 1.0
const BRIDGE_Y = 2.6
const BRIDGE_TOP = 3.0
const AUTO_Y = 3.25
const STEM_Y = -0.4

/** Point du balancier tourné vers l'ancre, à `d` mm de son axe. */
function towardPallet(d: number): Vec2 {
  const dx = PALLET[0] - BALANCE[0]
  const dz = PALLET[1] - BALANCE[1]
  const n = Math.hypot(dx, dz)
  return [BALANCE[0] + (dx / n) * d, BALANCE[1] + (dz / n) * d]
}

/** Segment lourd de la masse : une suite de plaques le long de l'arc (côté -x). */
function rotorSegment(): Primitive[] {
  const pts: Circle[] = []
  for (let a = 90; a <= 270; a += 22.5) {
    const r = (a * Math.PI) / 180
    pts.push([11.0 * Math.cos(r), 11.0 * Math.sin(r), 1.1])
  }
  return pts.slice(1).map((p, i) => ({
    kind: 'slab' as const,
    outline: [pts[i]!, p],
    clampRadius: EDGE,
    y: 4.3,
    thickness: 0.3,
    finish: 'dore' as const,
  }))
}

const ELLIPSE = towardPallet(0.7)
const FORK_TIP = towardPallet(1.1)

const PARTS: PartLayout[] = [
  /* ===== Bâti ===== */
  {
    id: 'platine',
    layer: 0,
    primitives: [{ kind: 'slab', outline: [[0, 0, R]], y: 0, thickness: PLATE_TOP, finish: 'plaque' }],
  },
  {
    // Fixé dans la platine : la roue de seconde le traverse, la chaussée tourne autour.
    id: 'tube-centre',
    layer: -0.4,
    primitives: [{ kind: 'cylinder', at: SECONDS, y0: -2.8, y1: 0.6, radius: 0.42, inner: 0.26, finish: 'acier' }],
  },
  {
    // Deux fixateurs, au bord de la platine côté cadran (position illustrative).
    id: 'fixateur-cadran',
    layer: -0.4,
    primitives: [
      { kind: 'cylinder', at: [-8.6, 8.6], y0: -0.5, y1: -0.05, radius: 0.45, finish: 'acier' },
      { kind: 'cylinder', at: [8.6, 8.6], y0: -0.5, y1: -0.05, radius: 0.45, finish: 'acier' },
    ],
  },
  {
    id: 'pont-barillet',
    layer: 4.4,
    primitives: [
      {
        kind: 'slab',
        outline: [[...BARREL, 4.7], [...CROWN_WHEEL, 2.2], [-1.4, -2.8, 0.9], [-5.2, -10.4, 0.9]],
        clampRadius: EDGE,
        y: BRIDGE_Y,
        thickness: 0.4,
        finish: 'plaque',
      },
    ],
  },
  {
    id: 'pont-rouage',
    layer: 4.4,
    primitives: [
      {
        kind: 'slab',
        outline: [[...INTER, 0.9], [...THIRD, 1.1], [...SECONDS, 1.1], [...ESCAPE, 1.0], [-3.2, 3.8, 0.8], [3.4, 1.0, 0.8]],
        clampRadius: EDGE,
        y: BRIDGE_Y,
        thickness: 0.4,
        finish: 'plaque',
      },
      { kind: 'jewel', at: INTER, y: BRIDGE_TOP },
      { kind: 'jewel', at: THIRD, y: BRIDGE_TOP },
      { kind: 'jewel', at: SECONDS, y: BRIDGE_TOP },
      { kind: 'jewel', at: ESCAPE, y: BRIDGE_TOP },
    ],
  },
  {
    id: 'pont-ancre',
    layer: 3.2,
    primitives: [
      { kind: 'slab', outline: [[...PALLET, 0.8], [4.6, -0.6, 0.7], [2.4, -4.6, 0.7]], y: 1.95, thickness: 0.3, finish: 'plaque' },
      { kind: 'jewel', at: PALLET, y: 2.25 },
    ],
  },

  /* ===== Pont de balancier, monté (dessiné par ses pièces) ===== */
  {
    id: 'pont-balancier-seul',
    layer: 5,
    primitives: [
      { kind: 'slab', outline: [[...BALANCE, 1.6], [9.8, -2.2, 1.0]], clampRadius: EDGE, y: 2.75, thickness: 0.35, finish: 'plaque' },
    ],
  },
  {
    id: 'raquette-inferieure',
    layer: 4.8,
    primitives: [
      { kind: 'cylinder', at: BALANCE, y0: 2.66, y1: 2.72, radius: 1.2, inner: 0.85, finish: 'acier' },
      { kind: 'slab', outline: [[...BALANCE, 0.2], [5.6, -7.6, 0.18]], y: 2.66, thickness: 0.06, finish: 'acier' },
    ],
  },
  {
    id: 'porte-piton',
    layer: 5.4,
    primitives: [
      { kind: 'cylinder', at: BALANCE, y0: 3.1, y1: 3.15, radius: 1.5, inner: 1.2, finish: 'acier' },
      { kind: 'slab', outline: [[8.6, -4.4, 0.25], [9.0, -3.6, 0.25]], y: 3.1, thickness: 0.05, finish: 'acier' },
    ],
  },
  {
    id: 'raquette-superieure',
    layer: 5.6,
    primitives: [
      { kind: 'cylinder', at: BALANCE, y0: 3.16, y1: 3.22, radius: 1.1, inner: 0.75, finish: 'acier' },
      { kind: 'slab', outline: [[...BALANCE, 0.2], [4.4, -4.4, 0.18]], y: 3.16, thickness: 0.06, finish: 'acier' },
    ],
  },
  {
    id: 'correcteur-raquette',
    layer: 5.8,
    primitives: [{ kind: 'cylinder', at: [4.9, -4.0], y0: 3.1, y1: 3.28, radius: 0.3, finish: 'acier' }],
  },
  {
    id: 'amortisseur-dessus',
    layer: 6,
    primitives: [
      { kind: 'cylinder', at: BALANCE, y0: 3.1, y1: 3.25, radius: 0.65, finish: 'acier' },
      { kind: 'jewel', at: BALANCE, y: 3.25, radius: 0.24 },
    ],
  },

  /* ===== Organe moteur (barillet complet : ses trois pièces) ===== */
  {
    id: 'tambour-barillet',
    layer: 2,
    primitives: [
      { kind: 'gear', at: BARREL, y: 1.1, radius: 4.8, thickness: 0.25, teeth: 80, bore: 4.3, finish: 'dore' },
      { kind: 'cylinder', at: BARREL, y0: 1.1, y1: 1.22, radius: 4.4, inner: 0.75, finish: 'dore' },
      { kind: 'cylinder', at: BARREL, y0: 1.1, y1: 2.2, radius: 4.55, inner: 4.25, finish: 'dore' },
      { kind: 'cylinder', at: BARREL, y0: 2.08, y1: 2.2, radius: 4.4, inner: 0.75, finish: 'dore' },
    ],
  },
  {
    id: 'ressort-moteur',
    layer: 2.8,
    primitives: [{ kind: 'spiral', at: BARREL, y: 1.65, r0: 1.0, r1: 4.1, turns: 8, wire: 0.2, finish: 'spiral' }],
  },
  {
    id: 'arbre-barillet',
    layer: 3.4,
    primitives: [
      { kind: 'cylinder', at: BARREL, y0: PLATE_TOP, y1: BRIDGE_TOP, radius: 0.7, finish: 'acier' },
      { kind: 'cylinder', at: BARREL, y0: 1.45, y1: 1.85, radius: 1.0, finish: 'acier' },
    ],
  },

  /* ===== Rouage (seconde au centre) ===== */
  {
    id: 'roue-intermediaire',
    layer: 1.6,
    primitives: [
      // Roue au-dessus du barillet, pignon dans sa denture.
      { kind: 'gear', at: INTER, y: 2.35, radius: 2.5, thickness: 0.15, teeth: 64, bore: 0.22, spokes: 4, finish: 'dore' },
      { kind: 'gear', at: INTER, y: 1.1, radius: 1.0, thickness: 0.35, teeth: 10, finish: 'acier' },
      // Pignon côté cadran : mène la chaussée.
      { kind: 'gear', at: INTER, y: -0.55, radius: 0.9, thickness: 0.25, teeth: 10, finish: 'acier' },
      { kind: 'cylinder', at: INTER, y0: -0.6, y1: BRIDGE_Y, radius: 0.22, finish: 'acier' },
    ],
  },
  {
    id: 'roue-moyenne',
    layer: 1.2,
    primitives: [
      { kind: 'gear', at: THIRD, y: 1.9, radius: 2.75, thickness: 0.15, teeth: 70, bore: 0.22, spokes: 4, finish: 'dore' },
      { kind: 'gear', at: THIRD, y: 2.2, radius: 0.6, thickness: 0.35, teeth: 8, finish: 'acier' },
      { kind: 'cylinder', at: THIRD, y0: PLATE_TOP, y1: BRIDGE_Y, radius: 0.2, finish: 'acier' },
    ],
  },
  {
    id: 'roue-seconde',
    layer: 0.8,
    primitives: [
      { kind: 'gear', at: SECONDS, y: 1.4, radius: 2.1, thickness: 0.15, teeth: 75, bore: 0.2, spokes: 4, finish: 'dore' },
      { kind: 'gear', at: SECONDS, y: 1.8, radius: 0.5, thickness: 0.3, teeth: 8, finish: 'acier' },
      // Long pivot : traverse le tube de centre et porte l'aiguille de seconde.
      { kind: 'cylinder', at: SECONDS, y0: -3.1, y1: BRIDGE_Y, radius: 0.2, finish: 'acier' },
    ],
  },

  /* ===== Échappement ===== */
  {
    id: 'roue-echappement',
    layer: 2.2,
    primitives: [
      { kind: 'gear', at: ESCAPE, y: 1.75, radius: 1.9, thickness: 0.15, teeth: 20, bore: 0.18, spokes: 4, finish: 'acier' },
      { kind: 'gear', at: ESCAPE, y: 1.3, radius: 0.45, thickness: 0.3, teeth: 7, finish: 'acier' },
      { kind: 'cylinder', at: ESCAPE, y0: PLATE_TOP, y1: BRIDGE_Y, radius: 0.18, finish: 'acier' },
    ],
  },
  {
    id: 'ancre',
    layer: 2.6,
    primitives: [
      {
        kind: 'slab',
        outline: [[...PALLET, 0.5], [FORK_TIP[0], FORK_TIP[1], 0.25], [4.27, -1.79, 0.3], [3.21, -3.25, 0.3]],
        y: 1.75,
        thickness: 0.15,
        finish: 'acier',
      },
      // Levées d'entrée et de sortie, au contact de la roue d'échappement.
      { kind: 'jewel', at: [4.27, -1.79], y: 1.9, radius: 0.2 },
      { kind: 'jewel', at: [3.21, -3.25], y: 1.9, radius: 0.2 },
      { kind: 'cylinder', at: PALLET, y0: PLATE_TOP, y1: 2.2, radius: 0.18, finish: 'acier' },
    ],
  },

  /* ===== Organe réglant ===== */
  {
    id: 'amortisseur-dessous',
    layer: 0.4,
    primitives: [
      { kind: 'cylinder', at: BALANCE, y0: PLATE_TOP, y1: 1.12, radius: 0.8, finish: 'acier' },
      { kind: 'jewel', at: BALANCE, y: 1.12, radius: 0.24 },
    ],
  },
  {
    id: 'balancier',
    layer: 4.2,
    primitives: [
      { kind: 'cylinder', at: BALANCE, y0: 2.25, y1: 2.5, radius: 3.4, inner: 3.1, finish: 'dore' },
      { kind: 'slab', outline: [[4.0, -5.6, 0.18], [10.4, -5.6, 0.18]], y: 2.28, thickness: 0.15, finish: 'dore' },
      { kind: 'cylinder', at: BALANCE, y0: 2.25, y1: 2.5, radius: 0.5, finish: 'dore' },
      { kind: 'cylinder', at: BALANCE, y0: 1.12, y1: 3.1, radius: 0.16, finish: 'acier' },
      // Plateau et ellipse, tournés vers la fourchette.
      { kind: 'cylinder', at: BALANCE, y0: 1.6, y1: 1.72, radius: 0.85, finish: 'acier' },
      { kind: 'cylinder', at: ELLIPSE, y0: 1.5, y1: 1.85, radius: 0.1, finish: 'rubis' },
      // Spiral : fait partie du balancier dans la nomenclature.
      { kind: 'spiral', at: BALANCE, y: 2.56, r0: 0.5, r1: 2.3, turns: 12, wire: 0.035, finish: 'spiral' },
    ],
  },
  {
    id: 'levier-stop',
    layer: 1.4,
    primitives: [
      { kind: 'slab', outline: [[1.0, -8.4, 0.4], [4.2, -7.8, 0.3]], y: PLATE_TOP, thickness: 0.12, finish: 'acier' },
      // Doigt qui vient toucher la serge du balancier en position de mise à l'heure.
      { kind: 'cylinder', at: [4.2, -7.8], y0: PLATE_TOP, y1: 2.3, radius: 0.12, finish: 'acier' },
    ],
  },

  /* ===== Remontage par la tige ===== */
  {
    id: 'tige-remontoir',
    layer: -0.6,
    primitives: [{ kind: 'rod', from: [0, STEM_Y, -7.0], to: [0, STEM_Y, -18], radius: 0.35, finish: 'acier' }],
  },
  {
    id: 'pignon-remontoir',
    layer: -0.6,
    primitives: [{ kind: 'rod', from: [0, STEM_Y, -9.2], to: [0, STEM_Y, -10.4], radius: 0.85, finish: 'acier' }],
  },
  {
    id: 'pignon-coulant',
    layer: -0.6,
    primitives: [{ kind: 'rod', from: [0, STEM_Y, -7.6], to: [0, STEM_Y, -8.9], radius: 0.75, finish: 'acier' }],
  },
  {
    id: 'rochet',
    layer: 5.8,
    primitives: [{ kind: 'gear', at: BARREL, y: BRIDGE_TOP, radius: 4.2, thickness: 0.3, teeth: 72, bore: 0.7, finish: 'acier' }],
  },
  {
    id: 'roue-couronne',
    layer: 5.8,
    primitives: [{ kind: 'gear', at: CROWN_WHEEL, y: BRIDGE_TOP, radius: 2.4, thickness: 0.3, teeth: 30, bore: 0.6, finish: 'acier' }],
  },
  {
    id: 'cliquet',
    layer: 5.6,
    primitives: [{ kind: 'slab', outline: [[...CLICK, 0.5], [-9.0, -7.6, 0.3]], clampRadius: EDGE, y: BRIDGE_TOP, thickness: 0.25, finish: 'acier' }],
  },
  {
    id: 'ressort-cliquet',
    layer: 5.4,
    primitives: [{ kind: 'spiral', at: CLICK, y: 3.1, r0: 0.9, r1: 1.0, turns: 0.6, wire: 0.05, start: 3.2, finish: 'acier' }],
  },

  /* ===== Remontage automatique (au-dessus des ponts) ===== */
  {
    id: 'pont-inferieur-automatique',
    layer: 6.5,
    primitives: [
      {
        kind: 'slab',
        outline: [[...DRIVE, 0.9], [...REDUCTION, 0.9], [...REVERSER, 0.9], [...REVERSER_AUX, 0.9]],
        y: AUTO_Y,
        thickness: 0.15,
        finish: 'plaque',
      },
    ],
  },
  {
    id: 'roue-entraineuse-rochet',
    layer: 6.7,
    primitives: [
      { kind: 'gear', at: DRIVE, y: 3.45, radius: 1.9, thickness: 0.15, teeth: 40, bore: 0.15, finish: 'dore' },
      // Pignon descendu au niveau du rochet.
      { kind: 'gear', at: DRIVE, y: BRIDGE_TOP, radius: 0.4, thickness: 0.3, teeth: 8, finish: 'acier' },
    ],
  },
  {
    id: 'roue-reduction',
    layer: 6.7,
    primitives: [
      { kind: 'gear', at: REDUCTION, y: 3.45, radius: 1.6, thickness: 0.15, teeth: 36, bore: 0.15, finish: 'dore' },
      { kind: 'gear', at: REDUCTION, y: 3.6, radius: 0.65, thickness: 0.12, teeth: 9, finish: 'acier' },
    ],
  },
  {
    id: 'roue-inversion',
    layer: 6.7,
    primitives: [{ kind: 'gear', at: REVERSER, y: 3.45, radius: 1.6, thickness: 0.15, teeth: 34, bore: 0.15, finish: 'dore' }],
  },
  {
    id: 'roue-inversion-auxiliaire',
    layer: 6.7,
    primitives: [
      { kind: 'gear', at: REVERSER_AUX, y: 3.45, radius: 1.4, thickness: 0.15, teeth: 30, bore: 0.15, finish: 'dore' },
      { kind: 'gear', at: REVERSER_AUX, y: 3.6, radius: 0.55, thickness: 0.12, teeth: 8, finish: 'acier' },
    ],
  },
  {
    id: 'bati-automatique',
    layer: 6.9,
    primitives: [
      {
        kind: 'slab',
        outline: [[...DRIVE, 2.1], [...REDUCTION, 1.9], [...REVERSER, 1.9], [...REVERSER_AUX, 1.7], [...SECONDS, 1.6], [-3.8, -4.6, 0.8], [4.6, -2.6, 0.8]],
        clampRadius: EDGE,
        y: 3.75,
        thickness: 0.25,
        finish: 'plaque',
      },
      { kind: 'jewel', at: DRIVE, y: 4.0, radius: 0.22 },
      { kind: 'jewel', at: REDUCTION, y: 4.0, radius: 0.22 },
      { kind: 'jewel', at: REVERSER, y: 4.0, radius: 0.22 },
      { kind: 'jewel', at: REVERSER_AUX, y: 4.0, radius: 0.22 },
    ],
  },
  {
    id: 'roulement-billes',
    layer: 7.1,
    primitives: [
      // Pignon de masse, au niveau des roues d'inversion.
      { kind: 'gear', at: SECONDS, y: 3.45, radius: 0.9, thickness: 0.15, teeth: 12, finish: 'acier' },
      { kind: 'cylinder', at: SECONDS, y0: 3.6, y1: 4.3, radius: 1.4, inner: 0.4, finish: 'acier' },
    ],
  },
  {
    id: 'masse',
    layer: 7.3,
    primitives: [
      {
        kind: 'slab',
        outline: [[...SECONDS, 2.0], [0, 11.0, 1.2], [-7.8, 7.8, 1.2], [-11.0, 0, 1.2], [-7.8, -7.8, 1.2], [0, -11.0, 1.2]],
        clampRadius: EDGE,
        y: 4.3,
        thickness: 0.15,
        finish: 'dore',
      },
      ...rotorSegment(),
    ],
  },

  /* ===== Mise à l'heure et correction (côté cadran) ===== */
  {
    id: 'tirette',
    layer: -1.2,
    primitives: [
      { kind: 'slab', outline: [[-2.8, -8.0, 0.8], [-0.9, -9.0, 0.4], [-5.6, -6.4, 0.6]], y: -1.0, thickness: 0.3, finish: 'acier' },
    ],
  },
  {
    id: 'bascule',
    layer: -1.2,
    primitives: [{ kind: 'slab', outline: [[3.4, -5.2, 0.6], [1.0, -8.6, 0.4]], y: -1.0, thickness: 0.25, finish: 'acier' }],
  },
  {
    id: 'levier-correcteur',
    layer: -1.4,
    primitives: [{ kind: 'slab', outline: [[-3.6, -4.0, 0.45], [-5.4, -6.6, 0.35]], y: -1.05, thickness: 0.2, finish: 'acier' }],
  },
  {
    id: 'sautoir-tirette',
    layer: -2.0,
    primitives: [
      { kind: 'slab', outline: [[-5.6, -6.4, 0.8], [-7.2, -9.0, 0.8], [-1.8, -6.0, 0.5]], clampRadius: EDGE, y: -1.45, thickness: 0.2, finish: 'acier' },
    ],
  },
  {
    id: 'renvoi',
    layer: -1.6,
    primitives: [{ kind: 'gear', at: SETTING_WHEEL, y: -0.75, radius: 1.2, thickness: 0.2, teeth: 16, bore: 0.2, finish: 'acier' }],
  },

  /* ===== Minuterie et quantième (côté cadran) ===== */
  {
    id: 'chaussee',
    layer: -1.2,
    primitives: [
      { kind: 'gear', at: SECONDS, y: -0.45, radius: 2.2, thickness: 0.18, teeth: 48, bore: 0.45, finish: 'dore' },
      { kind: 'cylinder', at: SECONDS, y0: -2.9, y1: -0.05, radius: 0.85, inner: 0.45, finish: 'acier' },
      { kind: 'gear', at: SECONDS, y: -0.95, radius: 0.9, thickness: 0.2, teeth: 12, bore: 0.45, finish: 'acier' },
    ],
  },
  {
    id: 'roue-minuterie',
    layer: -1.8,
    primitives: [
      { kind: 'gear', at: MINUTE_WHEEL, y: -0.95, radius: 3.3, thickness: 0.18, teeth: 36, bore: 0.25, finish: 'dore' },
      { kind: 'gear', at: MINUTE_WHEEL, y: -1.7, radius: 0.6, thickness: 0.6, teeth: 10, finish: 'acier' },
    ],
  },
  {
    id: 'roue-entraineuse-quantieme',
    layer: -1.8,
    primitives: [
      { kind: 'gear', at: DATE_DRIVER, y: -1.65, radius: 1.2, thickness: 0.18, teeth: 24, bore: 0.2, finish: 'acier' },
      { kind: 'cylinder', at: [4.9, 3.2], y0: -1.85, y1: -1.65, radius: 0.15, finish: 'acier' },
    ],
  },
  {
    id: 'pont-minuterie',
    layer: -2.4,
    primitives: [
      { kind: 'slab', outline: [[...SETTING_WHEEL, 0.9], [...MINUTE_WHEEL, 0.9], [...DATE_DRIVER, 0.9]], y: -1.35, thickness: 0.15, finish: 'plaque' },
    ],
  },
  {
    id: 'roue-heures',
    layer: -2.6,
    primitives: [
      { kind: 'gear', at: SECONDS, y: -1.65, radius: 3.6, thickness: 0.18, teeth: 40, bore: 0.9, finish: 'dore' },
      { kind: 'cylinder', at: SECONDS, y0: -2.6, y1: -1.5, radius: 1.2, inner: 0.9, finish: 'dore' },
    ],
  },
  {
    id: 'correcteur-quantieme',
    layer: -2.6,
    primitives: [{ kind: 'gear', at: DATE_CORRECTOR, y: -1.9, radius: 1.0, thickness: 0.15, teeth: 12, bore: 0.2, finish: 'acier' }],
  },
  {
    id: 'indicateur-quantieme',
    layer: -3.2,
    primitives: [{ kind: 'cylinder', at: SECONDS, y0: -2.05, y1: -1.9, radius: 12.4, inner: 10.4, finish: 'acier' }],
  },
  {
    id: 'sautoir-quantieme',
    layer: -3.4,
    primitives: [{ kind: 'slab', outline: [[6.0, 7.2, 0.5], [8.4, 4.4, 0.35]], y: -2.1, thickness: 0.1, finish: 'acier' }],
  },
  {
    id: 'plaque-sautoir-quantieme',
    layer: -3.8,
    primitives: [{ kind: 'cylinder', at: SECONDS, y0: -2.35, y1: -2.2, radius: 10.8, inner: 1.6, finish: 'plaque' }],
  },
  {
    id: 'support-cadran',
    layer: -4.4,
    primitives: [{ kind: 'cylinder', at: SECONDS, y0: -2.7, y1: -2.45, radius: 12.6, inner: 11.2, finish: 'plaque' }],
  },
  {
    id: 'clavette',
    layer: -4.2,
    primitives: [{ kind: 'cylinder', at: SECONDS, y0: -2.5, y1: -2.4, radius: 1.6, inner: 1.2, finish: 'acier' }],
  },

  /* ===== Visserie ===== */
  {
    id: 'vis-pont-barillet',
    layer: 5,
    primitives: [
      { kind: 'screw', at: [-9.8, -1.6], y: BRIDGE_TOP, head: 0.55 },
      { kind: 'screw', at: [-1.4, -2.8], y: BRIDGE_TOP, head: 0.55 },
      { kind: 'screw', at: [-5.2, -10.4], y: BRIDGE_TOP, head: 0.55 },
    ],
  },
  {
    id: 'vis-pont-rouage',
    layer: 5,
    primitives: [
      { kind: 'screw', at: [-3.2, 3.8], y: BRIDGE_TOP, head: 0.5 },
      { kind: 'screw', at: [3.4, 1.0], y: BRIDGE_TOP, head: 0.5 },
    ],
  },
  {
    id: 'vis-pont-ancre',
    layer: 3.6,
    primitives: [
      { kind: 'screw', at: [4.6, -0.6], y: 2.25, head: 0.45 },
      { kind: 'screw', at: [2.4, -4.6], y: 2.25, head: 0.45 },
    ],
  },
  { id: 'vis-pont-balancier', layer: 5.8, primitives: [{ kind: 'screw', at: [9.8, -2.2], y: 3.1, head: 0.55 }] },
  { id: 'vis-rochet', layer: 6.4, primitives: [{ kind: 'screw', at: BARREL, y: 3.3, head: 0.75 }] },
  { id: 'vis-roue-couronne', layer: 6.4, primitives: [{ kind: 'screw', at: CROWN_WHEEL, y: 3.3, head: 0.55 }] },
  { id: 'vis-pont-inferieur-automatique', layer: 7.0, primitives: [{ kind: 'screw', at: [0.9, -2.6], y: 4.0, head: 0.4 }] },
  {
    id: 'vis-bati-automatique',
    layer: 7.1,
    primitives: [
      { kind: 'screw', at: [-3.8, -4.6], y: 4.0, head: 0.5 },
      { kind: 'screw', at: [4.6, -2.6], y: 4.0, head: 0.5 },
    ],
  },
  { id: 'vis-masse', layer: 7.7, primitives: [{ kind: 'screw', at: SECONDS, y: 4.45, head: 0.7 }] },
  { id: 'vis-sautoir-tirette', layer: -2.4, primitives: [{ kind: 'screw', at: [-7.2, -9.0], y: -1.45, head: 0.45, down: true }] },
  { id: 'vis-pont-minuterie', layer: -2.8, primitives: [{ kind: 'screw', at: MINUTE_WHEEL, y: -1.35, head: 0.4, down: true }] },
  { id: 'vis-plaque-sautoir-quantieme', layer: -4.2, primitives: [{ kind: 'screw', at: [-7.6, 3.4], y: -2.35, head: 0.45, down: true }] },
]

export const ETA_2824_LAYOUT: MovementLayout = {
  movementId: 'eta-2824-2',
  plateRadius: R,
  parts: PARTS,
  fidelityNote:
    'Diamètre (25,60 mm) et hauteur (4,60 mm) documentés par la CT ETA 2824-2. Les sources ne publient pas les positions des axes : la disposition respecte l’architecture du calibre (seconde au centre, roue intermédiaire décentrée, dispositif automatique et masse au-dessus des ponts, quantième côté cadran), mais n’est pas un relevé du mouvement réel. Formes, dentures, épaisseurs et finitions sont illustratives.',
}
