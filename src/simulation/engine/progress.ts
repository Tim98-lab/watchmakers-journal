/**
 * Progression et barème de jeu de l'établi.
 *
 * Tout se déduit de l'état du moteur (jamais d'un compteur parallèle) : objectifs de la
 * révision, série d'opérations sans faute, note d'atelier.
 *
 * AVERTISSEMENT — La note d'atelier est un barème de jeu, pas une norme horlogère. Seule
 * la tolérance de marche reprend une valeur documentée : ISO 3159 (chronomètres-bracelets),
 * marche diurne moyenne de −4 à +6 s/j.
 */

import { topLevelComponents } from '../mechanics/dependencies'
import type { MovementDefinition } from '../types'
import type { InterventionReport } from './report'
import type { InterventionState, Scenario } from './types'

/** Tolérance de marche diurne moyenne d'un chronomètre-bracelet selon ISO 3159 (s/j). */
export const ISO_3159_RATE = { min: -4, max: 6 } as const

export type ObjectiveId = 'demontage' | 'nettoyage' | 'lubrification' | 'remontage' | 'reglage'

export interface BenchObjective {
  id: ObjectiveId
  label: string
  detail: string
  done: number
  total: number
  complete: boolean
}

export interface BenchProgress {
  objectives: BenchObjective[]
  /** Défauts d'origine constatés ou déjà traités (le total reste caché jusqu'au bilan). */
  defectsFound: number
  /** Opérations réussies depuis la dernière erreur ou le dernier dommage. */
  streak: number
}

const objective = (id: ObjectiveId, label: string, detail: string, done: number, total: number): BenchObjective => ({
  id,
  label,
  detail,
  done,
  total,
  complete: total > 0 && done >= total,
})

function lubricationPoints(movement: MovementDefinition, state: InterventionState) {
  return movement.components.flatMap((c) =>
    c.lubrication.map((p, i) => ({ prescribed: p.lubricant, current: state.parts[c.id]?.lubrication[i] })),
  )
}

/** Série en cours : opérations consécutives depuis la dernière erreur ou le dernier dommage. */
export function currentStreak(state: InterventionState): number {
  let n = 0
  for (let i = state.log.length - 1; i >= 0; i--) {
    const kind = state.log[i]!.kind
    if (kind === 'erreur' || kind === 'dommage') break
    if (kind === 'operation') n++
  }
  return n
}

/**
 * Objectifs d'une révision complète, dans l'ordre de l'atelier.
 * `flatRate` : marche simulée à plat (s/j), ou null si la montre ne marche pas.
 */
export function benchProgress(
  movement: MovementDefinition,
  scenario: Scenario,
  state: InterventionState,
  flatRate: number | null,
): BenchProgress {
  const top = topLevelComponents(movement)
  const part = (id: string) => state.parts[id]
  // Une pièce propre ou remplacée a forcément été déposée : le démontage reste acquis au remontage.
  const dismantled = top.filter((c) => !part(c.id)?.mounted || part(c.id)?.clean || part(c.id)?.replaced).length
  const cleaned = top.filter((c) => part(c.id)?.clean || part(c.id)?.replaced).length
  const remounted = top.filter((c) => part(c.id)?.mounted && (part(c.id)?.clean || part(c.id)?.replaced)).length
  const points = lubricationPoints(movement, state)
  const oiled = points.filter((p) => p.current !== undefined && p.current !== 'ancienne' && p.current !== 'sec').length
  const allBackIn = remounted === top.length
  const inTolerance = flatRate !== null && flatRate >= ISO_3159_RATE.min && flatRate <= ISO_3159_RATE.max

  const defectsFound = scenario.defects.filter((d) => {
    const current = part(d.componentId)?.defects.find((x) => x.id === d.defectId)
    return !current || current.discovered
  }).length

  return {
    objectives: [
      objective('demontage', 'Démonter', 'Déposer chaque pièce, ressort désarmé.', dismantled, top.length),
      objective('nettoyage', 'Nettoyer', 'Nettoyer ou remplacer chaque pièce déposée.', cleaned, top.length),
      objective('lubrification', 'Lubrifier', 'Poser un lubrifiant neuf sur chaque point.', oiled, points.length),
      objective('remontage', 'Remonter', 'Remettre en place chaque pièce révisée.', remounted, top.length),
      objective(
        'reglage',
        'Régler',
        `Amener la marche à plat entre ${ISO_3159_RATE.min} et +${ISO_3159_RATE.max} s/j (ISO 3159).`,
        allBackIn && inTolerance ? 1 : 0,
        1,
      ),
    ],
    defectsFound,
    streak: currentStreak(state),
  }
}

export interface ScoreLine {
  label: string
  points: number
  max: number
}

export interface WorkshopScore {
  points: number
  max: number
  /** 0 à 3 étoiles. */
  stars: 0 | 1 | 2 | 3
  title: string
  lines: ScoreLine[]
}

export const STAR_TITLES = ['À reprendre', 'Apprenti', 'Compagnon', 'Maître horloger'] as const

/** Étoiles d'une note d'atelier : 90, 70 et 40 points. */
export function starsFor(points: number): 0 | 1 | 2 | 3 {
  return points >= 90 ? 3 : points >= 70 ? 2 : points >= 40 ? 1 : 0
}

/** Note d'atelier, sur 100. Barème de jeu (voir l'avertissement en tête de fichier). */
export function workshopScore(movement: MovementDefinition, state: InterventionState, report: InterventionReport): WorkshopScore {
  const top = topLevelComponents(movement)
  const points = lubricationPoints(movement, state)
  const ratio = (n: number, d: number) => (d === 0 ? 1 : n / d)
  const resolved = report.initial.filter((f) => f.resolved).length
  const rightOil = points.filter((p) => p.current === p.prescribed).length
  const clean = top.filter((c) => state.parts[c.id]?.clean || state.parts[c.id]?.replaced).length
  const faults = report.errors.length + report.caused.length
  const flat = report.flat
  const inTolerance = flat.running && flat.rate >= ISO_3159_RATE.min && flat.rate <= ISO_3159_RATE.max

  // Sans défaut d'origine, ces points vont à un mouvement rendu complet et en marche (pas à un travail non fait).
  const defectPoints =
    report.initial.length > 0
      ? Math.round(25 * ratio(resolved, report.initial.length))
      : report.missingParts.length === 0 && flat.running && clean === top.length
        ? 25
        : 0

  const lines: ScoreLine[] = [
    { label: 'Défauts d’origine traités', points: defectPoints, max: 25 },
    { label: 'Lubrifiant prescrit sur chaque point', points: Math.round(20 * ratio(rightOil, points.length)), max: 20 },
    { label: 'Marche à plat', points: inTolerance ? 20 : flat.running ? 10 : 0, max: 20 },
    { label: 'Mouvement complet', points: report.missingParts.length === 0 ? 15 : 0, max: 15 },
    { label: 'Pièces propres', points: Math.round(10 * ratio(clean, top.length)), max: 10 },
    { label: 'Soin (5 points par erreur ou dommage)', points: Math.max(0, 10 - 5 * faults), max: 10 },
  ]
  const total = lines.reduce((s, l) => s + l.points, 0)
  const stars = starsFor(total)
  return { points: total, max: 100, stars, title: STAR_TITLES[stars], lines }
}
