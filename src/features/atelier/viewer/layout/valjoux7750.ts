import type { Circle, MovementLayout, PartLayout, Primitive, Vec2 } from './types'

/**
 * Implantation 3D du Valjoux 7750.
 *
 * Méthode — et limites, à lire avant toute réutilisation :
 *  - seules les cotes d'ensemble sont documentées (Ø 30,00 mm, hauteur 7,90 mm : CT 7750) ;
 *    les sources consultées ne publient pas les coordonnées des axes ;
 *  - la disposition respecte l'architecture documentée par la liste des fournitures et les
 *    schémas d'assemblage : roue de chronographe au centre, petite seconde excentrée, pignon
 *    oscillant entre la roue de seconde et la roue de chronographe, chronographe construit
 *    au-dessus du pont de barillet et de rouage, pont automatique et masse au sommet,
 *    compteur d'heures, minuterie et calendrier côté cadran ;
 *  - les positions sont choisies pour que les mobiles qui engrènent soient à distance
 *    plausible ; elles ne reproduisent pas un relevé du calibre réel.
 *
 * Repère : voir `types.ts` (tige vers -z, y = 0 face cadran de la platine).
 */

const R = 15.0
const EDGE = R - 0.2

/* Axes (plan x, z). */
const CENTER = [0, 0] as const
const BARREL = [-7.0, -3.2] as const
const GREAT = [-2.6, 1.4] as const
const THIRD = [0.4, 4.0] as const
const SECONDS = [0, 7.2] as const
const ESCAPE = [2.6, 8.4] as const
const PALLET = [4.6, 9.6] as const
const BALANCE = [7.6, 8.6] as const
const CROWN_WHEEL = [-1.6, -11.0] as const
/* Chronographe. */
const OSC = [1.6, 4.6] as const
const DRIVER_30 = [-4.6, 2.2] as const
const MIN_COUNTER = [-7.8, 3.6] as const
const CAM = [4.2, -4.6] as const
/* Dispositif automatique. */
const REVERSER = [-1.2, -3.0] as const
const REDUCTION = [-1.4, -6.4] as const
const RATCHET_DRIVER = [-3.6, -8.0] as const
/* Côté cadran. */
const HOUR_COUNTER = [7.4, 0] as const
const MINUTE_WHEEL = [-3.6, -2.0] as const
const DATE_INTER = [4.0, 2.4] as const
const DATE_DRIVE = [5.8, 4.8] as const
const DATE_FINGER = [8.0, 6.6] as const
const CORRECTOR = [-3.4, -10.6] as const

/* Niveaux (y, mm). */
const PLATE_TOP = 1.2
const BRIDGE_Y = 3.2
const BRIDGE_TOP = 3.7
const CHRONO_BRIDGE_Y = 4.6
const CHRONO_BRIDGE_TOP = 5.0
const AUTO_BRIDGE_Y = 5.8
const AUTO_BRIDGE_TOP = 6.15
const ROTOR_Y = 6.6
const STEM_Y = -0.5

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
    pts.push([13.0 * Math.cos(r), 13.0 * Math.sin(r), 1.3])
  }
  return pts.slice(1).map((p, i) => ({
    kind: 'slab' as const,
    outline: [pts[i]!, p],
    clampRadius: EDGE,
    y: ROTOR_Y + 0.2,
    thickness: 0.4,
    finish: 'dore' as const,
  }))
}

/** Levier plat d'acier entre deux points. */
const lever = (a: Circle, b: Circle, y: number, thickness = 0.15): Primitive => ({ kind: 'slab', outline: [a, b], y, thickness, finish: 'acier' })

const ELLIPSE = towardPallet(0.7)
const FORK_TIP = towardPallet(1.1)

const PARTS: PartLayout[] = [
  /* ===== Bâti ===== */
  { id: 'platine', layer: 0, primitives: [{ kind: 'slab', outline: [[0, 0, R]], y: 0, thickness: PLATE_TOP, finish: 'plaque' }] },
  {
    id: 'fixateur-cadran',
    layer: -0.4,
    primitives: [
      { kind: 'cylinder', at: [-10.2, 10.2], y0: -0.5, y1: -0.05, radius: 0.5, finish: 'acier' },
      { kind: 'cylinder', at: [10.2, -10.2], y0: -0.5, y1: -0.05, radius: 0.5, finish: 'acier' },
    ],
  },
  {
    // Pont de barillet et de rouage : couvre le barillet, le rouage et l'échappement.
    id: 'pont-barillet',
    layer: 3.6,
    primitives: [
      {
        kind: 'slab',
        outline: [[...BARREL, 5.4], [...GREAT, 1.4], [...THIRD, 1.2], [...SECONDS, 1.3], [...ESCAPE, 1.1], [-6.0, 6.4, 0.9], [...CROWN_WHEEL, 2.6]],
        clampRadius: EDGE,
        y: BRIDGE_Y,
        thickness: BRIDGE_TOP - BRIDGE_Y,
        finish: 'plaque',
      },
      { kind: 'jewel', at: GREAT, y: BRIDGE_TOP },
      { kind: 'jewel', at: THIRD, y: BRIDGE_TOP },
      { kind: 'jewel', at: SECONDS, y: BRIDGE_TOP },
      { kind: 'jewel', at: ESCAPE, y: BRIDGE_TOP },
    ],
  },
  { id: 'excentrique-sautoir', layer: 3.8, primitives: [{ kind: 'cylinder', at: [-6.0, 6.4], y0: BRIDGE_Y, y1: BRIDGE_TOP + 0.1, radius: 0.35, finish: 'acier' }] },
  {
    id: 'pont-ancre',
    layer: 2.8,
    primitives: [
      { kind: 'slab', outline: [[...PALLET, 0.9], [5.6, 7.0, 0.8], [3.4, 11.4, 0.7]], clampRadius: EDGE, y: 2.6, thickness: 0.35, finish: 'plaque' },
      { kind: 'jewel', at: PALLET, y: 2.95 },
    ],
  },

  /* ===== Pont de balancier, monté (dessiné par ses pièces) ===== */
  {
    id: 'pont-balancier-seul',
    layer: 4.4,
    primitives: [{ kind: 'slab', outline: [[...BALANCE, 1.8], [11.6, 5.4, 1.1]], clampRadius: EDGE, y: 3.5, thickness: 0.4, finish: 'plaque' }],
  },
  {
    id: 'raquette',
    layer: 4.2,
    primitives: [
      { kind: 'cylinder', at: BALANCE, y0: 3.42, y1: 3.48, radius: 1.3, inner: 0.95, finish: 'acier' },
      { kind: 'slab', outline: [[...BALANCE, 0.2], [5.0, 7.0, 0.18]], y: 3.42, thickness: 0.06, finish: 'acier' },
    ],
  },
  {
    id: 'porte-piton',
    layer: 4.8,
    primitives: [
      { kind: 'cylinder', at: BALANCE, y0: 3.9, y1: 3.95, radius: 1.6, inner: 1.3, finish: 'acier' },
      { kind: 'slab', outline: [[9.2, 10.4, 0.25], [8.6, 11.0, 0.25]], y: 3.9, thickness: 0.05, finish: 'acier' },
    ],
  },
  {
    id: 'fleche-raquette',
    layer: 5,
    primitives: [{ kind: 'slab', outline: [[...BALANCE, 0.25], [4.8, 6.4, 0.2]], y: 3.96, thickness: 0.06, finish: 'acier' }],
  },
  { id: 'correcteur-raquette', layer: 5.2, primitives: [{ kind: 'cylinder', at: [5.4, 6.0], y0: 3.9, y1: 4.08, radius: 0.32, finish: 'acier' }] },
  {
    id: 'amortisseur-dessus',
    layer: 5.4,
    primitives: [
      { kind: 'cylinder', at: BALANCE, y0: 3.9, y1: 4.05, radius: 0.7, finish: 'acier' },
      { kind: 'jewel', at: BALANCE, y: 4.05, radius: 0.25 },
    ],
  },

  /* ===== Organe moteur ===== */
  {
    id: 'barillet',
    layer: 2,
    primitives: [
      { kind: 'gear', at: BARREL, y: 1.3, radius: 5.2, thickness: 0.3, teeth: 90, bore: 4.7, finish: 'dore' },
      { kind: 'cylinder', at: BARREL, y0: 1.3, y1: 3.0, radius: 4.95, inner: 4.65, finish: 'dore' },
      { kind: 'cylinder', at: BARREL, y0: 2.85, y1: 3.0, radius: 4.8, inner: 0.8, finish: 'dore' },
      { kind: 'cylinder', at: BARREL, y0: PLATE_TOP, y1: BRIDGE_TOP, radius: 0.75, finish: 'acier' },
    ],
  },

  /* ===== Rouage ===== */
  {
    id: 'roue-grande-moyenne',
    layer: 1.6,
    primitives: [
      { kind: 'gear', at: GREAT, y: 2.75, radius: 3.6, thickness: 0.15, teeth: 80, bore: 0.25, spokes: 4, finish: 'dore' },
      { kind: 'gear', at: GREAT, y: 1.4, radius: 1.1, thickness: 0.4, teeth: 12, finish: 'acier' },
      { kind: 'cylinder', at: GREAT, y0: -0.6, y1: BRIDGE_Y, radius: 0.25, finish: 'acier' },
    ],
  },
  {
    id: 'roue-moyenne',
    layer: 1.2,
    primitives: [
      { kind: 'gear', at: THIRD, y: 2.3, radius: 2.6, thickness: 0.15, teeth: 70, bore: 0.22, spokes: 4, finish: 'dore' },
      { kind: 'gear', at: THIRD, y: 2.75, radius: 0.55, thickness: 0.35, teeth: 8, finish: 'acier' },
      { kind: 'cylinder', at: THIRD, y0: PLATE_TOP, y1: BRIDGE_Y, radius: 0.2, finish: 'acier' },
    ],
  },
  {
    id: 'roue-seconde',
    layer: 0.8,
    primitives: [
      { kind: 'gear', at: SECONDS, y: 1.85, radius: 2.4, thickness: 0.15, teeth: 75, bore: 0.2, spokes: 4, finish: 'dore' },
      { kind: 'gear', at: SECONDS, y: 2.3, radius: 0.5, thickness: 0.3, teeth: 8, finish: 'acier' },
      // Pivot côté cadran : porte l'aiguille de petite seconde.
      { kind: 'cylinder', at: SECONDS, y0: -3.2, y1: BRIDGE_Y, radius: 0.2, finish: 'acier' },
    ],
  },

  /* ===== Échappement ===== */
  {
    id: 'roue-echappement',
    layer: 2.2,
    primitives: [
      { kind: 'gear', at: ESCAPE, y: 2.3, radius: 1.95, thickness: 0.15, teeth: 20, bore: 0.18, spokes: 4, finish: 'acier' },
      { kind: 'gear', at: ESCAPE, y: 1.85, radius: 0.45, thickness: 0.3, teeth: 7, finish: 'acier' },
      { kind: 'cylinder', at: ESCAPE, y0: PLATE_TOP, y1: BRIDGE_Y, radius: 0.18, finish: 'acier' },
    ],
  },
  {
    id: 'ancre',
    layer: 2.4,
    primitives: [
      {
        kind: 'slab',
        outline: [[...PALLET, 0.55], [FORK_TIP[0], FORK_TIP[1], 0.25], [3.2, 10.2, 0.3], [4.0, 8.0, 0.3]],
        y: 2.3,
        thickness: 0.15,
        finish: 'acier',
      },
      { kind: 'jewel', at: [3.2, 10.2], y: 2.45, radius: 0.2 },
      { kind: 'jewel', at: [4.0, 8.0], y: 2.45, radius: 0.2 },
      { kind: 'cylinder', at: PALLET, y0: PLATE_TOP, y1: 2.6, radius: 0.18, finish: 'acier' },
    ],
  },

  /* ===== Organe réglant ===== */
  {
    id: 'amortisseur-dessous',
    layer: 0.4,
    primitives: [
      { kind: 'cylinder', at: BALANCE, y0: PLATE_TOP, y1: 1.32, radius: 0.85, finish: 'acier' },
      { kind: 'jewel', at: BALANCE, y: 1.32, radius: 0.25 },
    ],
  },
  {
    id: 'balancier',
    layer: 3.8,
    primitives: [
      { kind: 'cylinder', at: BALANCE, y0: 2.9, y1: 3.2, radius: 3.6, inner: 3.3, finish: 'dore' },
      { kind: 'slab', outline: [[4.2, 8.6, 0.2], [11.0, 8.6, 0.2]], y: 2.95, thickness: 0.15, finish: 'dore' },
      { kind: 'cylinder', at: BALANCE, y0: 2.9, y1: 3.2, radius: 0.55, finish: 'dore' },
      { kind: 'cylinder', at: BALANCE, y0: 1.32, y1: 3.9, radius: 0.17, finish: 'acier' },
      { kind: 'cylinder', at: BALANCE, y0: 2.1, y1: 2.22, radius: 0.9, finish: 'acier' },
      { kind: 'cylinder', at: ELLIPSE, y0: 2.0, y1: 2.35, radius: 0.1, finish: 'rubis' },
      { kind: 'spiral', at: BALANCE, y: 3.28, r0: 0.55, r1: 2.5, turns: 12, wire: 0.035, finish: 'spiral' },
    ],
  },
  {
    id: 'levier-stop',
    layer: 1.4,
    primitives: [
      lever([3.0, 4.6, 0.4], [6.0, 5.4, 0.3], PLATE_TOP, 0.12),
      { kind: 'cylinder', at: [6.0, 5.4], y0: PLATE_TOP, y1: 3.0, radius: 0.12, finish: 'acier' },
    ],
  },

  /* ===== Remontage ===== */
  { id: 'tige-remontoir', layer: -0.6, primitives: [{ kind: 'rod', from: [0, STEM_Y, -8.5], to: [0, STEM_Y, -21], radius: 0.4, finish: 'acier' }] },
  { id: 'pignon-remontoir', layer: -0.6, primitives: [{ kind: 'rod', from: [0, STEM_Y, -11.2], to: [0, STEM_Y, -12.6], radius: 0.95, finish: 'acier' }] },
  { id: 'pignon-coulant', layer: -0.6, primitives: [{ kind: 'rod', from: [0, STEM_Y, -9.2], to: [0, STEM_Y, -10.8], radius: 0.85, finish: 'acier' }] },
  { id: 'roue-couronne', layer: 4.4, primitives: [{ kind: 'gear', at: CROWN_WHEEL, y: BRIDGE_TOP, radius: 2.6, thickness: 0.3, teeth: 32, bore: 0.7, finish: 'acier' }] },
  { id: 'noyau-couronne', layer: 4.8, primitives: [{ kind: 'cylinder', at: CROWN_WHEEL, y0: BRIDGE_TOP, y1: 4.1, radius: 0.9, finish: 'acier' }] },
  { id: 'rochet', layer: 4.4, primitives: [{ kind: 'gear', at: BARREL, y: BRIDGE_TOP, radius: 4.4, thickness: 0.3, teeth: 76, bore: 0.75, finish: 'acier' }] },
  {
    id: 'ressort-cliquet',
    layer: 4.2,
    primitives: [{ kind: 'spiral', at: [-11.4, -6.2], y: 3.85, r0: 1.0, r1: 1.1, turns: 0.6, wire: 0.05, start: 3.0, finish: 'acier' }],
  },
  {
    id: 'roue-entraineuse-rochet',
    layer: 5.4,
    primitives: [
      { kind: 'gear', at: RATCHET_DRIVER, y: 4.15, radius: 2.0, thickness: 0.15, teeth: 44, bore: 0.15, finish: 'dore' },
      { kind: 'gear', at: RATCHET_DRIVER, y: BRIDGE_TOP, radius: 0.6, thickness: 0.4, teeth: 9, finish: 'acier' },
    ],
  },
  {
    id: 'roue-reduction',
    layer: 6.6,
    primitives: [
      { kind: 'gear', at: REDUCTION, y: 5.2, radius: 1.7, thickness: 0.15, teeth: 38, bore: 0.15, finish: 'dore' },
      { kind: 'gear', at: REDUCTION, y: 4.4, radius: 0.6, thickness: 0.6, teeth: 9, finish: 'acier' },
    ],
  },
  {
    id: 'roue-inversion',
    layer: 6.6,
    primitives: [
      { kind: 'gear', at: REVERSER, y: 5.4, radius: 1.8, thickness: 0.15, teeth: 36, bore: 0.15, finish: 'dore' },
      { kind: 'gear', at: REVERSER, y: 5.2, radius: 0.6, thickness: 0.15, teeth: 9, finish: 'acier' },
    ],
  },
  {
    id: 'roulement-billes',
    layer: 8.4,
    primitives: [
      // Denture du roulement, au niveau de la roue d'inversion.
      { kind: 'gear', at: CENTER, y: 5.4, radius: 1.3, thickness: 0.15, teeth: 16, finish: 'acier' },
      { kind: 'cylinder', at: CENTER, y0: AUTO_BRIDGE_TOP, y1: ROTOR_Y, radius: 1.6, inner: 0.45, finish: 'acier' },
    ],
  },
  { id: 'verrou-masse', layer: 8.8, primitives: [{ kind: 'cylinder', at: CENTER, y0: ROTOR_Y + 0.2, y1: ROTOR_Y + 0.3, radius: 1.5, inner: 1.1, finish: 'acier' }] },
  {
    id: 'masse',
    layer: 8.6,
    primitives: [
      {
        kind: 'slab',
        outline: [[...CENTER, 2.2], [0, 13.0, 1.4], [-9.2, 9.2, 1.4], [-13.0, 0, 1.4], [-9.2, -9.2, 1.4], [0, -13.0, 1.4]],
        clampRadius: EDGE,
        y: ROTOR_Y,
        thickness: 0.2,
        finish: 'dore',
      },
      ...rotorSegment(),
    ],
  },

  /* ===== Chronographe A (sur le pont de barillet) ===== */
  { id: 'roue-entraineuse-compteur', layer: 5.6, primitives: [{ kind: 'gear', at: DRIVER_30, y: 4.2, radius: 1.0, thickness: 0.15, teeth: 15, bore: 0.15, finish: 'acier' }] },
  { id: 'sautoir-came', layer: 5.2, primitives: [lever([7.4, -7.4, 0.55], [5.4, -5.6, 0.25], 3.9)] },
  {
    id: 'came',
    layer: 5.4,
    primitives: [
      { kind: 'gear', at: CAM, y: 4.05, radius: 1.5, thickness: 0.2, teeth: 7, bore: 0.25, finish: 'acier' },
      { kind: 'slab', outline: [[...CAM, 0.9], [5.6, -3.4, 0.5]], y: 4.25, thickness: 0.15, finish: 'acier' },
    ],
  },
  { id: 'detente', layer: 5.4, primitives: [lever([7.0, -0.8, 0.5], [9.6, 1.8, 0.3], 3.95)] },
  {
    // Ressort-friction : contre le moyeu de la roue de chronographe.
    id: 'ressort-friction',
    layer: 5.6,
    primitives: [{ kind: 'spiral', at: CENTER, y: 4.3, r0: 0.7, r1: 0.8, turns: 0.7, wire: 0.05, start: 1.5, finish: 'acier' }],
  },
  { id: 'bloqueur', layer: 5.6, primitives: [lever([6.6, 2.8, 0.55], [3.6, 2.0, 0.3], 4.0)] },
  {
    id: 'pont-chronographe',
    layer: 6.2,
    primitives: [
      {
        kind: 'slab',
        outline: [[...CENTER, 2.6], [...CAM, 1.6], [...DRIVER_30, 1.3], [...RATCHET_DRIVER, 1.5], [2.6, -8.4, 1.0], [6.6, 2.8, 0.9]],
        clampRadius: EDGE,
        y: CHRONO_BRIDGE_Y,
        thickness: CHRONO_BRIDGE_TOP - CHRONO_BRIDGE_Y,
        finish: 'plaque',
      },
      { kind: 'jewel', at: CENTER, y: CHRONO_BRIDGE_TOP },
      { kind: 'jewel', at: RATCHET_DRIVER, y: CHRONO_BRIDGE_TOP },
    ],
  },
  { id: 'excentrique-embrayage', layer: 6.4, primitives: [{ kind: 'cylinder', at: [5.4, 2.2], y0: CHRONO_BRIDGE_Y, y1: CHRONO_BRIDGE_TOP + 0.12, radius: 0.35, finish: 'acier' }] },
  {
    // Cliquet d'arrêt, sous le pont de chronographe, au contact du rochet.
    id: 'cliquet-arret',
    layer: 6.0,
    primitives: [lever([-6.2, -8.6, 0.5], [-4.6, -7.4, 0.3], 4.1, 0.2)],
  },
  { id: 'ressort-commande', layer: 6.6, primitives: [lever([8.8, -5.2, 0.15], [11.2, -2.0, 0.15], CHRONO_BRIDGE_TOP, 0.08)] },
  {
    id: 'commande',
    layer: 6.8,
    primitives: [lever([5.8, -3.6, 0.6], [10.8, -8.6, 0.45], CHRONO_BRIDGE_TOP + 0.08, 0.2)],
  },

  /* ===== Chronographe B (sous le pont automatique) ===== */
  {
    id: 'roue-chronographe',
    layer: 6.8,
    primitives: [
      { kind: 'gear', at: CENTER, y: 5.15, radius: 4.0, thickness: 0.12, teeth: 120, bore: 0.25, spokes: 3, finish: 'acier' },
      // Cœur de remise à zéro, et axe qui traverse le mouvement jusqu'à la trotteuse.
      { kind: 'slab', outline: [[0.2, 0, 0.7], [-0.5, 0, 0.4]], y: 5.3, thickness: 0.12, finish: 'acier' },
      { kind: 'cylinder', at: CENTER, y0: -3.4, y1: AUTO_BRIDGE_Y, radius: 0.16, finish: 'acier' },
    ],
  },
  {
    id: 'roue-compteuse-minutes',
    layer: 6.8,
    primitives: [
      { kind: 'gear', at: MIN_COUNTER, y: 5.15, radius: 2.4, thickness: 0.12, teeth: 30, bore: 0.2, finish: 'acier' },
      { kind: 'slab', outline: [[-7.6, 3.6, 0.6], [-8.2, 3.6, 0.35]], y: 5.3, thickness: 0.12, finish: 'acier' },
      { kind: 'cylinder', at: MIN_COUNTER, y0: -3.0, y1: AUTO_BRIDGE_Y, radius: 0.18, finish: 'acier' },
    ],
  },
  {
    id: 'pignon-oscillant',
    layer: 7,
    primitives: [
      { kind: 'gear', at: OSC, y: 5.15, radius: 0.8, thickness: 0.15, teeth: 10, finish: 'acier' },
      { kind: 'cylinder', at: OSC, y0: 3.2, y1: 5.5, radius: 0.15, finish: 'acier' },
    ],
  },
  { id: 'embrayage', layer: 7.2, primitives: [lever([4.6, 1.4, 0.6], [...OSC, 0.75], 5.35, 0.15)] },
  {
    id: 'marteau',
    layer: 7.2,
    primitives: [lever([2.6, -6.6, 0.8], [0.9, -0.9, 0.45], 5.35), lever([1.6, -4.0, 0.5], [-6.4, 2.2, 0.4], 5.35)],
  },

  /* ===== Pont automatique et ressorts ===== */
  {
    id: 'pont-automatique',
    layer: 7.6,
    primitives: [
      {
        kind: 'slab',
        outline: [[...CENTER, 4.6], [...REDUCTION, 2.0], [...RATCHET_DRIVER, 2.2], [...MIN_COUNTER, 2.6], [...OSC, 1.4], [3.0, -6.6, 1.0]],
        clampRadius: EDGE,
        y: AUTO_BRIDGE_Y,
        thickness: AUTO_BRIDGE_TOP - AUTO_BRIDGE_Y,
        finish: 'plaque',
      },
      { kind: 'jewel', at: CENTER, y: AUTO_BRIDGE_TOP, radius: 0.3 },
      { kind: 'jewel', at: REVERSER, y: AUTO_BRIDGE_TOP },
      { kind: 'jewel', at: REDUCTION, y: AUTO_BRIDGE_TOP },
      { kind: 'jewel', at: MIN_COUNTER, y: AUTO_BRIDGE_TOP },
    ],
  },
  { id: 'pied-vis', layer: 7.4, primitives: [{ kind: 'cylinder', at: [3.0, -6.6], y0: CHRONO_BRIDGE_TOP, y1: AUTO_BRIDGE_Y, radius: 0.4, finish: 'acier' }] },
  {
    id: 'ressort-marteau',
    layer: 7.8,
    primitives: [{ kind: 'spiral', at: [3.8, -8.4], y: AUTO_BRIDGE_TOP, r0: 1.6, r1: 1.7, turns: 0.45, wire: 0.06, start: 1.0, finish: 'acier' }],
  },
  { id: 'sautoir-compteur-minutes', layer: 7.8, primitives: [lever([-4.8, 6.8, 0.5], [-7.2, 5.8, 0.22], AUTO_BRIDGE_TOP, 0.1)] },
  {
    id: 'ressort-embrayage',
    layer: 7.8,
    primitives: [{ kind: 'spiral', at: [5.2, 4.4], y: AUTO_BRIDGE_TOP, r0: 0.9, r1: 1.0, turns: 0.5, wire: 0.05, start: 3.6, finish: 'acier' }],
  },

  /* ===== Mise à l'heure (côté cadran) ===== */
  { id: 'ressort-bascule', layer: -1.0, primitives: [lever([3.6, -7.0, 0.3], [5.6, -9.6, 0.3], -1.0, 0.1)] },
  { id: 'tirette', layer: -1.2, primitives: [{ kind: 'slab', outline: [[-3.2, -9.6, 0.9], [-1.0, -10.6, 0.45], [-6.4, -7.6, 0.7]], y: -1.1, thickness: 0.3, finish: 'acier' }] },
  { id: 'bascule', layer: -1.2, primitives: [lever([3.8, -6.2, 0.7], [1.1, -10.0, 0.45], -1.1, 0.25)] },
  { id: 'bascule-renvoi', layer: -1.4, primitives: [lever([-4.0, -4.8, 0.55], [-6.4, -7.8, 0.4], -1.15, 0.2)] },
  { id: 'renvoi', layer: -1.6, primitives: [{ kind: 'gear', at: [1.8, -8.4], y: -0.85, radius: 1.3, thickness: 0.2, teeth: 16, bore: 0.2, finish: 'acier' }] },
  { id: 'renvoi-intermediaire', layer: -1.6, primitives: [{ kind: 'gear', at: [-0.6, -6.0], y: -0.85, radius: 1.1, thickness: 0.2, teeth: 14, bore: 0.2, finish: 'acier' }] },
  {
    id: 'sautoir-tirette',
    layer: -2.0,
    primitives: [{ kind: 'slab', outline: [[-6.4, -7.6, 0.9], [-8.4, -10.4, 0.9], [-2.0, -7.2, 0.55]], clampRadius: EDGE, y: -1.6, thickness: 0.2, finish: 'acier' }],
  },

  /* ===== Minuterie et compteur d'heures (côté cadran) ===== */
  {
    id: 'chaussee-entraineuse',
    layer: -1.2,
    primitives: [{ kind: 'gear', at: GREAT, y: -0.75, radius: 1.7, thickness: 0.2, teeth: 28, bore: 0.25, finish: 'dore' }],
  },
  {
    id: 'chaussee-libre',
    layer: -1.6,
    primitives: [
      { kind: 'gear', at: CENTER, y: -1.0, radius: 1.0, thickness: 0.2, teeth: 12, bore: 0.45, finish: 'acier' },
      { kind: 'cylinder', at: CENTER, y0: -3.2, y1: -0.05, radius: 0.7, inner: 0.4, finish: 'acier' },
    ],
  },
  {
    id: 'roue-minuterie',
    layer: -1.8,
    primitives: [
      { kind: 'gear', at: MINUTE_WHEEL, y: -1.0, radius: 2.4, thickness: 0.18, teeth: 36, bore: 0.25, finish: 'dore' },
      { kind: 'gear', at: MINUTE_WHEEL, y: -1.7, radius: 0.6, thickness: 0.5, teeth: 10, finish: 'acier' },
    ],
  },
  {
    id: 'roue-heures',
    layer: -2.2,
    primitives: [
      { kind: 'gear', at: CENTER, y: -1.75, radius: 3.0, thickness: 0.18, teeth: 40, bore: 0.9, finish: 'dore' },
      { kind: 'cylinder', at: CENTER, y0: -3.0, y1: -1.6, radius: 1.1, inner: 0.8, finish: 'dore' },
    ],
  },
  { id: 'roue-intermediaire-quantieme', layer: -1.8, primitives: [{ kind: 'gear', at: DATE_INTER, y: -1.75, radius: 1.0, thickness: 0.18, teeth: 16, bore: 0.2, finish: 'acier' }] },
  { id: 'roue-entraineuse-quantieme-jour', layer: -1.8, primitives: [{ kind: 'gear', at: DATE_DRIVE, y: -1.75, radius: 1.8, thickness: 0.18, teeth: 32, bore: 0.2, finish: 'acier' }] },
  {
    id: 'roue-entraineuse-indicateur',
    layer: -2.0,
    primitives: [
      { kind: 'gear', at: DATE_FINGER, y: -1.75, radius: 1.0, thickness: 0.18, teeth: 16, bore: 0.2, finish: 'acier' },
      { kind: 'cylinder', at: [8.8, 7.2], y0: -1.95, y1: -1.75, radius: 0.15, finish: 'acier' },
    ],
  },
  {
    id: 'roue-compteuse-heures',
    layer: -1.4,
    primitives: [
      { kind: 'gear', at: HOUR_COUNTER, y: -0.9, radius: 2.4, thickness: 0.18, teeth: 48, bore: 0.2, finish: 'dore' },
      { kind: 'cylinder', at: HOUR_COUNTER, y0: -3.0, y1: -0.6, radius: 0.18, finish: 'acier' },
    ],
  },
  { id: 'commande-heures', layer: -1.6, primitives: [lever([10.6, -3.6, 0.5], [8.0, -1.8, 0.3], -1.2)] },
  { id: 'marteau-heures', layer: -1.8, primitives: [lever([10.4, 3.4, 0.55], [7.6, 0.6, 0.35], -1.3)] },
  { id: 'bloqueur-heures', layer: -1.8, primitives: [lever([4.6, -2.4, 0.4], [5.6, -1.0, 0.25], -1.25)] },
  {
    id: 'ressort-marteau-heures',
    layer: -2.0,
    primitives: [{ kind: 'spiral', at: [11.2, 1.0], y: -1.4, r0: 1.0, r1: 1.1, turns: 0.5, wire: 0.05, start: 2.0, finish: 'acier' }],
  },

  /* ===== Calendrier (côté cadran) ===== */
  {
    id: 'planche-calendrier',
    layer: -3.0,
    primitives: [{ kind: 'cylinder', at: CENTER, y0: -2.2, y1: -2.0, radius: 13.6, inner: 1.6, finish: 'plaque' }],
  },
  { id: 'indicateur-quantieme', layer: -3.6, primitives: [{ kind: 'cylinder', at: CENTER, y0: -2.45, y1: -2.3, radius: 14.6, inner: 12.4, finish: 'acier' }] },
  { id: 'sautoir-quantieme', layer: -3.8, primitives: [lever([8.4, 9.6, 0.5], [10.4, 7.2, 0.35], -2.4, 0.1)] },
  { id: 'sautoir-jours', layer: -3.8, primitives: [lever([5.2, -8.6, 0.5], [3.0, -6.6, 0.3], -2.4, 0.1)] },
  {
    id: 'ressort-sautoirs',
    layer: -4.0,
    primitives: [{ kind: 'spiral', at: [7.6, -6.8], y: -2.45, r0: 1.0, r1: 1.1, turns: 0.5, wire: 0.05, start: 4.0, finish: 'acier' }],
  },
  { id: 'plaque-sautoir-quantieme', layer: -4.2, primitives: [{ kind: 'slab', outline: [[8.4, 9.6, 1.4], [10.8, 5.6, 1.0]], clampRadius: EDGE, y: -2.65, thickness: 0.15, finish: 'plaque' }] },
  { id: 'correcteur-double', layer: -4.0, primitives: [{ kind: 'gear', at: CORRECTOR, y: -2.5, radius: 1.1, thickness: 0.15, teeth: 12, bore: 0.2, finish: 'acier' }] },
  { id: 'plaque-indicateur', layer: -4.6, primitives: [{ kind: 'slab', outline: [[...CORRECTOR, 1.5], [-8.2, -9.2, 1.2]], clampRadius: EDGE, y: -2.75, thickness: 0.15, finish: 'plaque' }] },
  { id: 'indicateur-jour', layer: -5.2, primitives: [{ kind: 'cylinder', at: CENTER, y0: -3.0, y1: -2.9, radius: 6.4, inner: 3.8, finish: 'acier' }] },
  { id: 'entretoise-indicateur', layer: -5.6, primitives: [{ kind: 'cylinder', at: CENTER, y0: -3.2, y1: -3.1, radius: 3.6, inner: 2.8, finish: 'plaque' }] },

  /* ===== Visserie ===== */
  { id: 'vis-ressort-bascule', layer: -1.4, primitives: [{ kind: 'screw', at: [5.6, -9.6], y: -1.0, head: 0.4, down: true }] },
  {
    id: 'vis-sautoir-tirette',
    layer: -2.4,
    primitives: [
      { kind: 'screw', at: [-8.4, -10.4], y: -1.6, head: 0.45, down: true },
      { kind: 'screw', at: [-2.0, -7.2], y: -1.6, head: 0.45, down: true },
    ],
  },
  {
    id: 'vis-pont-barillet',
    layer: 4.0,
    primitives: [
      { kind: 'screw', at: [-11.6, -1.6], y: BRIDGE_TOP, head: 0.55 },
      { kind: 'screw', at: [-1.0, -3.6], y: BRIDGE_TOP, head: 0.55 },
      { kind: 'screw', at: [-2.6, 6.2], y: BRIDGE_TOP, head: 0.55 },
    ],
  },
  {
    id: 'vis-noyau-couronne',
    layer: 5.0,
    primitives: [
      { kind: 'screw', at: [-2.2, -11.0], y: 4.1, head: 0.35 },
      { kind: 'screw', at: [-1.0, -11.0], y: 4.1, head: 0.35 },
    ],
  },
  { id: 'vis-rochet', layer: 4.8, primitives: [{ kind: 'screw', at: BARREL, y: 4.0, head: 0.8 }] },
  {
    id: 'vis-pont-ancre',
    layer: 3.2,
    primitives: [
      { kind: 'screw', at: [5.6, 7.0], y: 2.95, head: 0.45 },
      { kind: 'screw', at: [3.4, 11.4], y: 2.95, head: 0.45 },
    ],
  },
  { id: 'vis-pont-balancier', layer: 5.2, primitives: [{ kind: 'screw', at: [11.6, 5.4], y: 3.9, head: 0.55 }] },
  { id: 'vis-came', layer: 5.8, primitives: [{ kind: 'screw', at: CAM, y: 4.4, head: 0.4 }] },
  { id: 'vis-bloqueur', layer: 5.8, primitives: [{ kind: 'screw', at: [6.6, 2.8], y: 4.15, head: 0.4 }] },
  {
    id: 'vis-pont-chronographe',
    layer: 6.4,
    primitives: [
      { kind: 'screw', at: [2.6, -8.4], y: CHRONO_BRIDGE_TOP, head: 0.5 },
      { kind: 'screw', at: [-4.6, 2.2], y: CHRONO_BRIDGE_TOP, head: 0.5 },
    ],
  },
  { id: 'vis-commande', layer: 7.0, primitives: [{ kind: 'screw', at: [5.8, -3.6], y: CHRONO_BRIDGE_TOP + 0.28, head: 0.45 }] },
  {
    id: 'vis-pont-automatique',
    layer: 7.8,
    primitives: [
      { kind: 'screw', at: [3.0, -6.6], y: AUTO_BRIDGE_TOP, head: 0.5 },
      { kind: 'screw', at: [-9.6, 4.6], y: AUTO_BRIDGE_TOP, head: 0.5 },
      { kind: 'screw', at: [-5.2, -9.4], y: AUTO_BRIDGE_TOP, head: 0.5 },
    ],
  },
  { id: 'vis-sautoir-compteur', layer: 8.0, primitives: [{ kind: 'screw', at: [-4.8, 6.8], y: AUTO_BRIDGE_TOP + 0.1, head: 0.4 }] },
  { id: 'vis-masse', layer: 9.0, primitives: [{ kind: 'screw', at: CENTER, y: ROTOR_Y + 0.3, head: 0.8 }] },
  {
    id: 'vis-planche-calendrier',
    layer: -3.4,
    primitives: [
      { kind: 'screw', at: [-11.0, 6.0], y: -2.2, head: 0.45, down: true },
      { kind: 'screw', at: [-6.0, -11.4], y: -2.2, head: 0.45, down: true },
      { kind: 'screw', at: [11.6, -4.6], y: -2.2, head: 0.45, down: true },
    ],
  },
  { id: 'vis-plaque-sautoir-quantieme', layer: -4.6, primitives: [{ kind: 'screw', at: [10.8, 5.6], y: -2.65, head: 0.4, down: true }] },
  {
    id: 'vis-plaque-indicateur',
    layer: -5.0,
    primitives: [
      { kind: 'screw', at: [-3.4, -12.0], y: -2.75, head: 0.4, down: true },
      { kind: 'screw', at: [-8.2, -9.2], y: -2.75, head: 0.4, down: true },
    ],
  },
]

export const VALJOUX_7750_LAYOUT: MovementLayout = {
  movementId: 'valjoux-7750',
  plateRadius: R,
  parts: PARTS,
  // Masse large (r ≈ 13 mm) au sommet d'un éclaté haut : sans marge, ses bords sortent du cadre
  // (constaté sur capture, vue côté ponts, éclaté au maximum).
  frameScale: 1.3,
  fidelityNote:
    'Diamètre (30,00 mm) et hauteur (7,90 mm) documentés par la CT ETA 7750. Les sources ne publient pas les positions des axes : la disposition respecte l’architecture lue sur la liste des fournitures et les schémas ETA (roue de chronographe au centre, petite seconde excentrée, pignon oscillant entre la roue de seconde et la roue de chronographe, chronographe sur le pont de barillet, pont automatique et masse au sommet, compteur d’heures et calendrier côté cadran), mais n’est pas un relevé du mouvement réel. Formes, dentures, épaisseurs et finitions sont illustratives.',
}
