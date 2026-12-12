import type { MovementLayout, PartLayout } from './types'

/**
 * Implantation 3D du Unitas / ETA 6497-1.
 *
 * Méthode :
 *  - positions des axes relevées sur la vue éclatée de la platine (CT 6497-1, p. 5),
 *    redressée de sa perspective et mise à l'échelle du diamètre documenté (36,60 mm) ;
 *  - rayons des roues choisis pour que les mobiles qui engrènent soient à bonne distance
 *    (roue de l'un ≈ pignon de l'autre) et que les pièces d'un même niveau ne se
 *    chevauchent pas ;
 *  - hauteurs : empilement cohérent avec la hauteur documentée (4,50 mm côté ponts) ;
 *    les épaisseurs individuelles ne sont pas publiées.
 *
 * Repère : voir `types.ts`. La tige est vers -z ; la roue de seconde, à l'opposé (+z),
 * comme sur ce calibre Lépine (couronne à 3 h, petite seconde à 9 h côté cadran).
 */

const R = 18.3
const EDGE = R - 0.2

/* Axes principaux (plan x, z), relevés sur la vue éclatée ETA. */
const BARREL = [-8.5, -3.2] as const
const CENTRE = [0, 0] as const
const THIRD = [-2.4, 7.6] as const
const SECONDS = [0, 11.7] as const
const ESCAPE = [4.3, 12.2] as const
const PALLET = [7, 7.7] as const
const BALANCE = [10, 5] as const
const CROWN_WHEEL = [-2.2, -10.2] as const
const CLICK = [-2.6, -5.8] as const
const SETTING_LEVER = [-2.4, -14.5] as const

/* Niveaux (y, mm). */
const PLATE_TOP = 1.2
const BRIDGE_Y = 3.45
const BRIDGE_TOP = 4.25
const STEM_Y = -0.45

const PARTS: PartLayout[] = [
  /* ===== Bâti ===== */
  {
    id: 'platine',
    layer: 0,
    primitives: [{ kind: 'slab', outline: [[0, 0, R]], y: 0, thickness: PLATE_TOP, finish: 'plaque' }],
  },
  {
    id: 'pont-barillet',
    layer: 4.4,
    primitives: [
      {
        kind: 'slab',
        outline: [[...BARREL, 8.2], [...CENTRE, 2.6], [...CROWN_WHEEL, 3.4]],
        clampRadius: EDGE,
        y: BRIDGE_Y,
        thickness: 0.8,
        finish: 'plaque',
      },
      { kind: 'jewel', at: CENTRE, y: BRIDGE_TOP },
    ],
  },
  {
    id: 'pont-rouage',
    layer: 4.4,
    primitives: [
      {
        kind: 'slab',
        outline: [[...THIRD, 2.0], [...SECONDS, 2.3], [...ESCAPE, 2.4], [-4.8, 10.2, 1.4], [6.2, 14.6, 1.4]],
        clampRadius: EDGE,
        y: BRIDGE_Y,
        thickness: 0.8,
        finish: 'plaque',
      },
      { kind: 'jewel', at: THIRD, y: BRIDGE_TOP },
      { kind: 'jewel', at: SECONDS, y: BRIDGE_TOP },
      { kind: 'jewel', at: ESCAPE, y: BRIDGE_TOP },
    ],
  },
  {
    id: 'pont-ancre',
    layer: 3.2,
    primitives: [
      { kind: 'slab', outline: [[...PALLET, 1.5], [9.8, 10.8, 1.4], [5.6, 6.4, 1.1]], y: 2.88, thickness: 0.42, finish: 'plaque' },
      { kind: 'jewel', at: PALLET, y: 3.3 },
    ],
  },
  {
    id: 'pont-balancier',
    layer: 5,
    primitives: [
      {
        kind: 'slab',
        outline: [[...BALANCE, 2.2], [15.2, 1.0, 2.6]],
        clampRadius: EDGE,
        y: 4.1,
        thickness: 0.5,
        finish: 'plaque',
      },
    ],
  },

  /* ===== Organe moteur (barillet complet 180/1 : ses trois pièces) ===== */
  {
    id: 'tambour-barillet',
    layer: 2,
    primitives: [
      { kind: 'gear', at: BARREL, y: 1.7, radius: 8.0, thickness: 0.3, teeth: 96, bore: 7.3, finish: 'dore' },
      { kind: 'cylinder', at: BARREL, y0: 1.7, y1: 1.85, radius: 7.4, inner: 0.95, finish: 'dore' },
      { kind: 'cylinder', at: BARREL, y0: 1.7, y1: 3.25, radius: 7.75, inner: 7.35, finish: 'dore' },
      { kind: 'cylinder', at: BARREL, y0: 3.1, y1: 3.25, radius: 7.6, inner: 0.95, finish: 'dore' },
    ],
  },
  {
    id: 'ressort-moteur',
    layer: 2.8,
    primitives: [{ kind: 'spiral', at: BARREL, y: 2.45, r0: 1.3, r1: 7.1, turns: 9, wire: 0.25, finish: 'spiral' }],
  },
  {
    id: 'arbre-barillet',
    layer: 3.4,
    primitives: [
      { kind: 'cylinder', at: BARREL, y0: PLATE_TOP, y1: BRIDGE_TOP, radius: 0.9, finish: 'acier' },
      { kind: 'cylinder', at: BARREL, y0: 2.2, y1: 2.7, radius: 1.4, finish: 'acier' },
    ],
  },

  /* ===== Rouage de finissage ===== */
  {
    id: 'roue-centre',
    layer: 1,
    primitives: [
      { kind: 'gear', at: CENTRE, y: 1.35, radius: 7.3, thickness: 0.2, teeth: 84, bore: 0.35, spokes: 4, finish: 'dore' },
      { kind: 'gear', at: CENTRE, y: 1.6, radius: 0.85, thickness: 0.6, teeth: 10, finish: 'acier' },
      { kind: 'cylinder', at: CENTRE, y0: -1.6, y1: 3.6, radius: 0.35, finish: 'acier' },
    ],
  },
  {
    id: 'roue-moyenne',
    layer: 1.4,
    primitives: [
      { kind: 'gear', at: THIRD, y: 1.9, radius: 4.2, thickness: 0.2, teeth: 72, bore: 0.25, spokes: 4, finish: 'dore' },
      { kind: 'gear', at: THIRD, y: 1.3, radius: 0.6, thickness: 0.55, teeth: 8, finish: 'acier' },
      { kind: 'cylinder', at: THIRD, y0: PLATE_TOP, y1: 3.5, radius: 0.25, finish: 'acier' },
    ],
  },
  {
    id: 'roue-seconde',
    layer: 1.8,
    primitives: [
      { kind: 'gear', at: SECONDS, y: 2.3, radius: 3.8, thickness: 0.18, teeth: 70, bore: 0.22, spokes: 4, finish: 'dore' },
      { kind: 'gear', at: SECONDS, y: 1.75, radius: 0.55, thickness: 0.5, teeth: 8, finish: 'acier' },
      // Long pivot inférieur : traverse la platine et porte l'aiguille de petite seconde.
      { kind: 'cylinder', at: SECONDS, y0: -1.6, y1: 3.5, radius: 0.22, finish: 'acier' },
    ],
  },

  /* ===== Échappement ===== */
  {
    id: 'roue-echappement',
    layer: 2.2,
    primitives: [
      { kind: 'gear', at: ESCAPE, y: 2.62, radius: 3.0, thickness: 0.2, teeth: 15, bore: 0.2, spokes: 4, finish: 'acier' },
      { kind: 'gear', at: ESCAPE, y: 2.15, radius: 0.5, thickness: 0.45, teeth: 7, finish: 'acier' },
      { kind: 'cylinder', at: ESCAPE, y0: PLATE_TOP, y1: 3.5, radius: 0.2, finish: 'acier' },
    ],
  },
  {
    id: 'ancre',
    layer: 2.6,
    primitives: [
      {
        kind: 'slab',
        outline: [[...PALLET, 0.7], [9.3, 5.6, 0.4], [4.9, 9.2, 0.45], [7.0, 10.7, 0.45]],
        y: 2.5,
        thickness: 0.2,
        finish: 'acier',
      },
      // Levées (palettes d'entrée et de sortie), au contact de la roue d'échappement.
      { kind: 'jewel', at: [4.9, 9.2], y: 2.7, radius: 0.25 },
      { kind: 'jewel', at: [7.0, 10.7], y: 2.7, radius: 0.25 },
      { kind: 'cylinder', at: PALLET, y0: PLATE_TOP, y1: 3.25, radius: 0.2, finish: 'acier' },
    ],
  },

  /* ===== Organe réglant ===== */
  {
    id: 'amortisseur-dessous',
    layer: 0.4,
    primitives: [
      { kind: 'cylinder', at: BALANCE, y0: PLATE_TOP, y1: 1.32, radius: 1.0, finish: 'acier' },
      { kind: 'jewel', at: BALANCE, y: 1.32, radius: 0.3 },
    ],
  },
  {
    id: 'balancier',
    layer: 4.2,
    primitives: [
      { kind: 'cylinder', at: BALANCE, y0: 3.5, y1: 3.8, radius: 6.0, inner: 5.6, finish: 'dore' },
      { kind: 'slab', outline: [[4.5, 5, 0.22], [15.5, 5, 0.22]], y: 3.55, thickness: 0.2, finish: 'dore' },
      { kind: 'cylinder', at: BALANCE, y0: 3.5, y1: 3.8, radius: 0.6, finish: 'dore' },
      // Spiral : livré avec le balancier « réglé ».
      { kind: 'spiral', at: BALANCE, y: 4.0, r0: 0.6, r1: 3.4, turns: 11, wire: 0.04, finish: 'spiral' },
    ],
  },
  {
    id: 'axe-balancier',
    layer: 4.0,
    primitives: [{ kind: 'cylinder', at: BALANCE, y0: 1.32, y1: 4.6, radius: 0.2, finish: 'acier' }],
  },
  {
    id: 'plateau-double',
    layer: 3.8,
    primitives: [
      { kind: 'cylinder', at: BALANCE, y0: 2.15, y1: 2.3, radius: 1.0, finish: 'acier' },
      { kind: 'cylinder', at: BALANCE, y0: 2.5, y1: 2.62, radius: 0.55, finish: 'acier' },
      // Ellipse (cheville de plateau), tournée vers la fourchette.
      { kind: 'cylinder', at: [9.4, 5.5], y0: 2.0, y1: 2.45, radius: 0.12, finish: 'rubis' },
    ],
  },
  {
    id: 'porte-piton',
    layer: 5.4,
    primitives: [
      { kind: 'cylinder', at: BALANCE, y0: 4.6, y1: 4.66, radius: 1.9, inner: 1.55, finish: 'acier' },
      { kind: 'slab', outline: [[8.2, 4.4, 0.3], [7.6, 2.9, 0.3]], y: 4.6, thickness: 0.06, finish: 'acier' },
    ],
  },
  {
    id: 'raquette',
    layer: 5.6,
    primitives: [
      { kind: 'cylinder', at: BALANCE, y0: 4.68, y1: 4.76, radius: 1.45, inner: 1.0, finish: 'acier' },
      { kind: 'slab', outline: [[...BALANCE, 0.25], [13.6, 2.6, 0.2]], y: 4.68, thickness: 0.08, finish: 'acier' },
    ],
  },
  {
    id: 'amortisseur-dessus',
    layer: 5.8,
    primitives: [
      { kind: 'cylinder', at: BALANCE, y0: 4.6, y1: 4.82, radius: 0.8, finish: 'acier' },
      { kind: 'jewel', at: BALANCE, y: 4.82, radius: 0.28 },
    ],
  },

  /* ===== Remontage ===== */
  {
    id: 'tige-remontoir',
    layer: -0.6,
    primitives: [{ kind: 'rod', from: [0, STEM_Y, -9.5], to: [0, STEM_Y, -22], radius: 0.42, finish: 'acier' }],
  },
  {
    id: 'pignon-remontoir',
    layer: -0.6,
    primitives: [{ kind: 'rod', from: [0, STEM_Y, -14.4], to: [0, STEM_Y, -15.8], radius: 1.05, finish: 'acier' }],
  },
  {
    id: 'pignon-coulant',
    layer: -0.6,
    primitives: [{ kind: 'rod', from: [0, STEM_Y, -11.8], to: [0, STEM_Y, -13.8], radius: 0.9, finish: 'acier' }],
  },
  {
    id: 'rochet',
    layer: 5.8,
    primitives: [
      { kind: 'gear', at: BARREL, y: BRIDGE_TOP, radius: 6.0, thickness: 0.35, teeth: 60, bore: 0.9, finish: 'acier' },
    ],
  },
  {
    id: 'bague-roue-couronne',
    layer: 5.4,
    primitives: [{ kind: 'cylinder', at: CROWN_WHEEL, y0: BRIDGE_TOP, y1: 4.6, radius: 0.85, inner: 0.45, finish: 'acier' }],
  },
  {
    id: 'roue-couronne',
    layer: 5.8,
    primitives: [
      { kind: 'gear', at: CROWN_WHEEL, y: BRIDGE_TOP, radius: 3.0, thickness: 0.3, teeth: 36, bore: 0.85, finish: 'acier' },
    ],
  },
  {
    id: 'cliquet',
    layer: 5.6,
    primitives: [
      { kind: 'slab', outline: [[...CLICK, 0.55], [-3.9, -6.6, 0.35]], y: BRIDGE_TOP, thickness: 0.3, finish: 'acier' },
    ],
  },
  {
    id: 'ressort-cliquet',
    layer: 5.4,
    primitives: [
      { kind: 'spiral', at: CLICK, y: 4.35, r0: 1.0, r1: 1.15, turns: 0.7, wire: 0.06, start: 0.4, finish: 'acier' },
    ],
  },

  /* ===== Mise à l'heure (côté cadran) ===== */
  {
    id: 'tirette',
    layer: -1.2,
    primitives: [
      {
        kind: 'slab',
        outline: [[...SETTING_LEVER, 0.9], [-0.9, -12.6, 0.45], [-4.5, -9.5, 0.7]],
        y: -1.3,
        thickness: 0.3,
        finish: 'acier',
      },
    ],
  },
  {
    id: 'bascule',
    layer: -1.2,
    primitives: [
      { kind: 'slab', outline: [[2.8, -8.2, 0.7], [0.9, -12.8, 0.45], [1.8, -11.4, 0.5]], y: -1.3, thickness: 0.25, finish: 'acier' },
    ],
  },
  {
    id: 'ressort-bascule',
    layer: -1.6,
    primitives: [
      { kind: 'slab', outline: [[4.6, -10.5, 0.28], [2.2, -13.6, 0.18]], y: -1.3, thickness: 0.15, finish: 'acier' },
    ],
  },
  {
    id: 'renvoi',
    layer: -1.6,
    primitives: [{ kind: 'gear', at: [2.2, -10.8], y: -0.85, radius: 1.4, thickness: 0.25, teeth: 16, bore: 0.25, finish: 'acier' }],
  },
  {
    id: 'renvoi-intermediaire',
    layer: -1.6,
    primitives: [{ kind: 'gear', at: [3.3, -8.0], y: -0.85, radius: 1.4, thickness: 0.25, teeth: 14, bore: 0.25, finish: 'acier' }],
  },
  {
    id: 'sautoir-tirette',
    layer: -2.4,
    primitives: [
      { kind: 'slab', outline: [[-4.5, -9.5, 0.9], [-6.5, -13, 0.9], [-1.5, -7.5, 0.7]], y: -1.75, thickness: 0.2, finish: 'acier' },
    ],
  },

  /* ===== Minuterie (côté cadran) ===== */
  {
    id: 'chaussee',
    layer: -1.2,
    primitives: [
      { kind: 'cylinder', at: CENTRE, y0: -1.9, y1: -0.1, radius: 0.9, inner: 0.36, finish: 'acier' },
      { kind: 'gear', at: CENTRE, y: -0.85, radius: 1.0, thickness: 0.25, teeth: 12, bore: 0.36, finish: 'acier' },
    ],
  },
  {
    id: 'roue-minuterie',
    layer: -2.0,
    primitives: [
      { kind: 'gear', at: [3.1, -3.3], y: -0.85, radius: 3.4, thickness: 0.2, teeth: 40, bore: 0.3, finish: 'dore' },
      { kind: 'gear', at: [3.1, -3.3], y: -1.45, radius: 0.6, thickness: 0.55, teeth: 10, finish: 'acier' },
    ],
  },
  {
    id: 'roue-heures',
    layer: -2.6,
    primitives: [
      { kind: 'gear', at: CENTRE, y: -1.6, radius: 3.9, thickness: 0.2, teeth: 40, bore: 1.0, finish: 'dore' },
      { kind: 'cylinder', at: CENTRE, y0: -2.5, y1: -1.4, radius: 1.35, inner: 1.0, finish: 'dore' },
    ],
  },

  /* ===== Visserie ===== */
  {
    id: 'vis-pont-barillet',
    layer: 5,
    primitives: [
      { kind: 'screw', at: [-14.5, 1.5], y: BRIDGE_TOP, head: 0.7 },
      { kind: 'screw', at: [-4.2, 3.6], y: BRIDGE_TOP, head: 0.7 },
      { kind: 'screw', at: [-9.5, -10.2], y: BRIDGE_TOP, head: 0.7 },
    ],
  },
  {
    id: 'vis-pont-rouage',
    layer: 5,
    primitives: [
      { kind: 'screw', at: [-4.8, 10.2], y: BRIDGE_TOP, head: 0.65 },
      { kind: 'screw', at: [6.2, 14.6], y: BRIDGE_TOP, head: 0.65 },
    ],
  },
  {
    id: 'vis-pont-ancre',
    layer: 3.6,
    primitives: [
      { kind: 'screw', at: [9.8, 10.8], y: 3.3, head: 0.6 },
      { kind: 'screw', at: [5.6, 6.4], y: 3.3, head: 0.6 },
    ],
  },
  { id: 'vis-pont-balancier', layer: 5.8, primitives: [{ kind: 'screw', at: [15.2, 1.0], y: 4.6, head: 0.7 }] },
  { id: 'vis-rochet', layer: 6.6, primitives: [{ kind: 'screw', at: BARREL, y: 4.6, head: 0.95 }] },
  { id: 'vis-roue-couronne', layer: 6.6, primitives: [{ kind: 'screw', at: CROWN_WHEEL, y: 4.6, head: 0.7 }] },
  { id: 'vis-cliquet', layer: 6.4, primitives: [{ kind: 'screw', at: CLICK, y: 4.55, head: 0.45 }] },
  { id: 'vis-tirette', layer: 0.6, primitives: [{ kind: 'screw', at: SETTING_LEVER, y: PLATE_TOP, head: 0.55 }] },
  { id: 'vis-sautoir', layer: -3, primitives: [{ kind: 'screw', at: [-6.5, -13], y: -1.75, head: 0.6, down: true }] },
]

export const UNITAS_6497_LAYOUT: MovementLayout = {
  movementId: 'unitas-6497',
  plateRadius: R,
  parts: PARTS,
  fidelityNote:
    'Disposition des organes relevée sur la vue éclatée de la CT 6497-1 et mise à l’échelle du diamètre documenté (36,60 mm). Les formes des ponts, les dentures, les épaisseurs et les finitions sont illustratives : les sources ne publient pas ces cotes.',
}
