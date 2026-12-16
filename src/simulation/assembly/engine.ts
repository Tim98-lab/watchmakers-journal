/**
 * Jeu de montage : assembler un calibre étape par étape, avant de passer aux interventions.
 *
 * Fonctions pures, indépendantes de l'affichage. Aucune règle n'est propre au jeu : les étapes
 * découpent l'ordre d'assemblage de référence du mouvement, et une pose n'est refusée que si
 * une dépendance documentée (`requires`) manque.
 */

import { getComponent, missingForInstall } from '../mechanics/dependencies'
import type { MovementDefinition } from '../types'

/**
 * - `apprenti` : un emplacement est montré, il faut trouver sa pièce, dans l'ordre de référence ;
 * - `compagnon` : les pièces de l'étape sont mélangées, tout ordre mécaniquement possible convient.
 */
export type AssemblyLevel = 'apprenti' | 'compagnon'

export const ASSEMBLY_LEVELS: readonly AssemblyLevel[] = ['apprenti', 'compagnon']

/** Étape telle qu'elle est décrite avec chaque mouvement. */
export interface AssemblyStageDef {
  id: string
  title: string
  /** Première pièce de l'étape dans l'ordre de référence. */
  from: string
  /** Ce qu'on va monter. */
  goal: string
  /** Ce que fait l'organe, une fois monté. */
  learned: string
}

export interface AssemblyStage extends AssemblyStageDef {
  /** Pièces à poser, dans l'ordre de référence. La platine, déjà sur le porte-pièce, n'y figure pas. */
  parts: readonly string[]
}

/** Étape en cours de jeu. */
export interface AssemblyRun {
  stageId: string
  level: AssemblyLevel
  placed: readonly string[]
  /** Pièces refusées et aides demandées. */
  faults: number
}

/** Meilleur résultat (nombre de fautes) par étape et par niveau. */
export type AssemblyResults = Readonly<Record<string, Partial<Record<AssemblyLevel, number>>>>

/** Pièce de départ, posée d'office : tout le reste se monte sur elle. */
export const basePart = (movement: MovementDefinition): string => movement.referenceAssemblyOrder[0]!

/** Découpe l'ordre de référence en étapes. */
export function buildStages(movement: MovementDefinition, defs: readonly AssemblyStageDef[]): AssemblyStage[] {
  const order = movement.referenceAssemblyOrder
  const starts = defs.map((d) => order.indexOf(d.from))
  return defs.map((d, i) => ({ ...d, parts: order.slice(starts[i], starts[i + 1] ?? order.length).filter((id) => id !== basePart(movement)) }))
}

/** Pièces en place au début d'une étape. */
export function installedBefore(movement: MovementDefinition, stages: readonly AssemblyStage[], stageId: string): string[] {
  const index = stages.findIndex((s) => s.id === stageId)
  return [basePart(movement), ...stages.slice(0, index).flatMap((s) => s.parts)]
}

export const startRun = (stageId: string, level: AssemblyLevel): AssemblyRun => ({ stageId, level, placed: [], faults: 0 })

/** Prochaine pièce dans l'ordre de référence, ou undefined si l'étape est terminée. */
export const nextPart = (stage: AssemblyStage, run: AssemblyRun): string | undefined => stage.parts.find((id) => !run.placed.includes(id))

export interface PlaceResult {
  run: AssemblyRun
  ok: boolean
  /** Pièces à poser d'abord (niveau compagnon). */
  missing: readonly string[]
}

/** Tente de poser une pièce. Une pose refusée compte une faute. */
export function placePart(movement: MovementDefinition, stages: readonly AssemblyStage[], run: AssemblyRun, id: string): PlaceResult {
  const stage = stages.find((s) => s.id === run.stageId)
  if (!stage || !stage.parts.includes(id) || run.placed.includes(id)) return refuse(run, [])
  if (run.level === 'apprenti') {
    if (id !== nextPart(stage, run)) return refuse(run, [])
  } else {
    const missing = missingForInstall(movement, new Set([...installedBefore(movement, stages, stage.id), ...run.placed]), id)
    if (missing.length) return refuse(run, missing)
  }
  return { run: { ...run, placed: [...run.placed, id] }, ok: true, missing: [] }
}

const refuse = (run: AssemblyRun, missing: readonly string[]): PlaceResult => ({ run: { ...run, faults: run.faults + 1 }, ok: false, missing })

/** Aide du niveau compagnon : une pièce qui peut être posée maintenant. Elle compte une faute. */
export function askHint(stage: AssemblyStage, run: AssemblyRun): { run: AssemblyRun; part: string | undefined } {
  return { run: { ...run, faults: run.faults + 1 }, part: nextPart(stage, run) }
}

/** 3 étoiles sans faute, 2 jusqu'à trois fautes, 1 au-delà. Barème de jeu. */
export const assemblyStars = (faults: number): 1 | 2 | 3 => (faults === 0 ? 3 : faults <= 3 ? 2 : 1)

/** Une étape s'ouvre quand la précédente est réussie, à n'importe quel niveau. */
export function stageUnlocked(stages: readonly AssemblyStage[], results: AssemblyResults, stageId: string): boolean {
  const index = stages.findIndex((s) => s.id === stageId)
  return index === 0 || (index > 0 && stageDone(results, stages[index - 1]!.id))
}

export const stageDone = (results: AssemblyResults, stageId: string, level?: AssemblyLevel): boolean => {
  const r = results[stageId]
  return !!r && (level ? r[level] !== undefined : ASSEMBLY_LEVELS.some((l) => r[l] !== undefined))
}

/** Enregistre un résultat, en gardant le meilleur. */
export function withResult(results: AssemblyResults, run: AssemblyRun): AssemblyResults {
  const previous = results[run.stageId]?.[run.level]
  return { ...results, [run.stageId]: { ...results[run.stageId], [run.level]: Math.min(run.faults, previous ?? run.faults) } }
}

/** Tirage reproductible : le même texte donne toujours le même ordre. */
function rank(seed: string): number {
  let h = 2166136261
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619)
  h = Math.imul(h ^ (h >>> 15), 2246822507)
  return (h ^ (h >>> 13)) >>> 0
}

export const shuffled = (ids: readonly string[], seed: string): string[] => [...ids].sort((a, b) => rank(seed + a) - rank(seed + b))

/**
 * Niveau apprenti : la bonne pièce et deux autres, dont une de la même famille si possible.
 * Les pièces proposées portent toutes un nom différent.
 */
export function choicesFor(movement: MovementDefinition, stage: AssemblyStage, part: string, seed: string): string[] {
  const component = (id: string) => getComponent(movement, id)!
  const target = component(part)
  const picked = [part]
  const add = (pool: readonly string[]) => {
    const id = shuffled(pool, seed + part).find((x) => !picked.some((p) => component(p).name === component(x).name))
    if (id) picked.push(id)
  }
  const others = movement.referenceAssemblyOrder.filter((id) => id !== part && id !== basePart(movement))
  const inStage = others.filter((id) => stage.parts.includes(id))
  add(others.filter((id) => component(id).category === target.category))
  add(inStage.length > 2 ? inStage : others)
  while (picked.length < 3) {
    const before = picked.length
    add(others)
    if (picked.length === before) break
  }
  return shuffled(picked, `${seed}:${part}:ordre`)
}
