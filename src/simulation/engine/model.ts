/**
 * Modèle pédagogique du chronocomparateur virtuel (CLAUDE.md §7).
 *
 * AVERTISSEMENT — Les grandeurs de ce fichier ne sont pas des spécifications ETA : ce sont
 * des ordres de grandeur pédagogiques, choisis pour que les conséquences des défauts soient
 * cohérentes entre elles et dans le bon sens. Elles ne doivent jamais être présentées comme
 * des mesures physiques réelles.
 *
 * Les données documentées propres à chaque calibre (fréquence, angle de levée) sont dans
 * ses règles d'intervention (`InterventionRules.timing`), avec leur source.
 */

import type { ComponentCategory } from '../types'

/** Amplitude d'un mouvement sain, propre, bien huilé, plein armage, à plat. Pédagogique. */
export const REFERENCE_AMPLITUDE = 280

/** Perte d'amplitude dans les positions verticales (frottement des pivots sur leurs flancs). Pédagogique. */
export const VERTICAL_AMPLITUDE_LOSS = 35

/** En dessous de cette amplitude, l'échappement ne s'entretient plus : arrêt. Pédagogique. */
export const STOP_AMPLITUDE = 110

/** Effet d'un cran de raquette sur la marche (s/j). Pédagogique. */
export const REGULATOR_STEP_RATE = 3

/** Effet d'un cran de porte-piton sur le repère (ms). Pédagogique. */
export const BEAT_STEP_MS = 0.2

/**
 * Pertes d'amplitude (°) dues à la lubrification, par point, selon l'organe qui porte le
 * point. Les organes du remontage et de la mise à l'heure n'agissent pas sur l'amplitude.
 */
export const LUBRICATION_WEIGHT: Record<ComponentCategory, number> = {
  bati: 8,
  moteur: 10,
  rouage: 6,
  echappement: 20,
  reglant: 15,
  remontage: 0,
  'mise-a-l-heure': 0,
  minuterie: 0,
  // Le chronographe ne freine le balancier que lorsqu'il est en marche : voir `CHRONO_LUBRICATION_WEIGHT`.
  chronographe: 0,
  visserie: 0,
}

/** Coefficients appliqués au poids d'un point selon son état. */
export const LUBRICATION_FAULT = {
  /** Point resté sec après nettoyage. */
  sec: 1,
  /** Ancienne huile (mouvement non révisé) : épaissie, encrassée. */
  ancienne: 0.4,
  /** Lubrifiant différent de celui prescrit. */
  mauvais: 0.6,
  /** Huile posée sur une pièce sale. */
  contamine: 0.7,
} as const

/** Perte d'amplitude par pièce mobile remontée sale (°). Pédagogique. */
export const DIRTY_PART_LOSS = 3

/** Catégories dont l'encrassement freine le mouvement. */
export const DIRT_SENSITIVE: ReadonlySet<ComponentCategory> = new Set(['bati', 'rouage', 'echappement', 'reglant'])

/**
 * Chronographe en marche : le rouage entraîne en plus la roue de chronographe et ses
 * compteurs, l'amplitude baisse (principe connu ; la valeur est pédagogique).
 */
export const CHRONO_RUNNING_LOSS = 10

/** Perte par sixième de hauteur de dent au-delà de la pénétration maximale (dentures qui talonnent). Pédagogique. */
export const CHRONO_DEPTH_EXCESS_LOSS = 25

/** Poids d'un point de lubrification du chronographe, quand il est en marche (°). Pédagogique. */
export const CHRONO_LUBRICATION_WEIGHT = 3

/** Course des excentriques du chronographe dans le simulateur (crans). */
export const ECCENTRIC_RANGE = { depth: { min: 1, max: 9 }, jumper: { min: -3, max: 3 } } as const

/** Perte d'amplitude d'un barillet lavé : lubrification interne du ressort éliminée. Pédagogique. */
export const WASHED_BARREL_LOSS = 45

/**
 * Effets des défauts (par identifiant de défaut). Les conséquences qualitatives (arrêt,
 * avance, irrégularité) suivent la description du défaut dans la nomenclature ; les
 * chiffres sont pédagogiques.
 */
export interface DefectEffect {
  /** Le mouvement ne peut pas battre. */
  stops?: string
  /** Perte d'amplitude (°). */
  amplitudeLoss?: number
  /** Perte supplémentaire en positions verticales (°). */
  verticalLoss?: number
  /** Décalage de marche (s/j). */
  rate?: number
  /** Dispersion de la marche d'une mesure à l'autre (s/j). */
  rateScatter?: number
  /** Repère supplémentaire (ms). */
  beatError?: number
  /** Le ressort ne peut pas être armé ou ne reste pas armé. */
  preventsWinding?: string
  /** La masse oscillante n'arme pas le ressort (remontage automatique). */
  preventsAutoWinding?: string
}

export const DEFECT_EFFECTS: Readonly<Record<string, DefectEffect>> = {
  'ressort-casse': {
    stops: 'Aucune énergie : ressort-moteur cassé.',
    preventsWinding: 'Le remontage tourne dans le vide : le ressort-moteur ne s’arme pas.',
  },
  'ressort-fatigue': { amplitudeLoss: 45 },
  'denture-abimee': { amplitudeLoss: 40, rateScatter: 20 },
  'pivot-use': { amplitudeLoss: 25, verticalLoss: 20 },
  'pivot-tordu': { stops: 'Un mobile frotte ou se bloque : pivot tordu ou cassé.' },
  'rubis-fele': { amplitudeLoss: 20, verticalLoss: 10 },
  'dent-abimee': { amplitudeLoss: 30, rateScatter: 40 },
  'levee-dessertie': { stops: 'Échappement bloqué : levée dessertie.' },
  'pivot-balancier-casse': { stops: 'Le balancier ne bat plus : pivot cassé.' },
  'spiral-deforme': { amplitudeLoss: 20, rate: 60, rateScatter: 30, beatError: 2 },
  'spiral-magnetise': { rate: 240, rateScatter: 40 },
  'cheville-dessertie': { stops: 'Plus d’impulsion au balancier : cheville de plateau dessertie.' },
  'ressort-amortisseur-perdu': { amplitudeLoss: 15, verticalLoss: 40, rateScatter: 25 },
  'tige-cassee': { preventsWinding: 'Tige cassée : le remontage est impossible.' },
  'denture-usee': { preventsWinding: 'Le remontage patine : denture usée.' },
  'bec-use': { preventsWinding: 'Le cliquet ne retient pas : le ressort se désarme aussitôt.' },
  'ressort-perdu': { preventsWinding: 'Ressort de cliquet ou de bascule hors d’usage : le remontage ne tient pas.' },
  'inverseur-grippe': {
    preventsAutoWinding: 'La masse tourne, mais le ressort ne s’arme pas : une roue d’inversion grippée ne transmet plus son mouvement.',
  },
  'roulement-use': { preventsAutoWinding: 'La masse frotte et accroche : le roulement à billes usé freine le remontage automatique.' },
  'levier-stop-deforme': { amplitudeLoss: 30, rateScatter: 15 },
}
