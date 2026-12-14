/**
 * Description géométrique d'un mouvement pour la visualisation 3D.
 *
 * Données pures (aucune dépendance à Three.js) : elles sont testées indépendamment et
 * transformées en géométries par `../geometry.ts`.
 *
 * Repère, en millimètres :
 *  - plan (x, z) : plan de la platine, origine au centre (axe de la roue de centre) ;
 *    la tige de remontoir est orientée vers -z ;
 *  - y : hauteur ; y = 0 est la face cadran de la platine, côté ponts vers +y.
 */

/** Point du plan de la platine : [x, z]. */
export type Vec2 = readonly [number, number]

/** Cercle du plan : [x, z, rayon]. */
export type Circle = readonly [number, number, number]

/** Aspect illustratif (les finitions réelles ne sont pas documentées par les sources). */
export type Finish = 'plaque' | 'dore' | 'acier' | 'spiral' | 'rubis'

interface Base {
  finish?: Finish
}

export type Primitive =
  /** Roue ou pignon denté, à plat. Les dentures sont illustratives. */
  | (Base & {
      kind: 'gear'
      at: Vec2
      y: number
      radius: number
      thickness: number
      teeth: number
      bore?: number
      /** Nombre de bras (croisillons) ; 0 ou absent pour une roue pleine. */
      spokes?: number
    })
  /** Cylindre vertical plein ou percé (axe, canon, virole, tambour). */
  | (Base & { kind: 'cylinder'; at: Vec2; y0: number; y1: number; radius: number; inner?: number })
  /** Plaque plate dont le contour est l'enveloppe convexe de cercles (pont, levier). */
  | (Base & { kind: 'slab'; outline: readonly Circle[]; y: number; thickness: number; clampRadius?: number })
  /** Spirale plane (ressort-moteur, spiral, ressort de fil). */
  | (Base & { kind: 'spiral'; at: Vec2; y: number; r0: number; r1: number; turns: number; wire: number; start?: number })
  /** Tige cylindrique quelconque, de `from` à `to` (points [x, y, z]). */
  | (Base & {
      kind: 'rod'
      from: readonly [number, number, number]
      to: readonly [number, number, number]
      radius: number
    })
  /** Pierre (rubis) vue de dessus. */
  | { kind: 'jewel'; at: Vec2; y: number; radius?: number }
  /** Vis : tête fendue posée en `y`, vers le haut (ou vers le bas, côté cadran). */
  | { kind: 'screw'; at: Vec2; y: number; head: number; down?: boolean }

export interface PartLayout {
  /** Identifiant du composant dans la définition du mouvement. */
  id: string
  /**
   * Rang dans la vue éclatée : décalage vertical proportionnel, positif côté ponts,
   * négatif côté cadran.
   */
  layer: number
  primitives: readonly Primitive[]
}

export interface MovementLayout {
  movementId: string
  /** Rayon de la platine (mm). */
  plateRadius: number
  parts: readonly PartLayout[]
  /** Ce qui est à l'échelle, et ce qui ne l'est pas. */
  fidelityNote: string
  /**
   * Agrandissement du cadrage (1 par défaut), pour un mouvement dont la vue éclatée déborde
   * par ses bords (masse large au sommet d'un éclaté haut).
   */
  frameScale?: number
}
