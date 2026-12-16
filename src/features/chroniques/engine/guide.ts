import { openQuestions } from './check'
import { charactersAt, discoveredPuzzles, evaluate, hotspotsAt, puzzleDone, topicsOf, unlockedLocations } from './conditions'
import type { Adventure, AdventureState, Effect } from './types'

/** Prochaine action utile, proposée par « Que faire maintenant ? ». */
export type GuideStep =
  | { kind: 'puzzle'; puzzle: string }
  | { kind: 'talk'; character: string; topic: string }
  | { kind: 'present'; character: string; clue: string }
  | { kind: 'examine'; hotspot: string }
  | { kind: 'travel'; location: string }

/** Cette conséquence apporterait-elle quelque chose de nouveau ? */
const isNews = (effects: readonly Effect[] | undefined, s: AdventureState) =>
  !!effects?.some((e) => ('giveClue' in e ? !s.clues.includes(e.giveClue) : !s.flags.includes(e.setFlag)))

function stepAt(adv: Adventure, s: AdventureState, location: string): GuideStep | null {
  const owned = adv.clues.filter((c) => s.clues.includes(c.id))
  for (const p of discoveredPuzzles(adv, s)) {
    if (p.location !== location || puzzleDone(s, p.id)) continue
    // Conclusion impossible à étayer pour l'instant : il manque encore un indice.
    if (p.spec.kind === 'evidence' && openQuestions(p.spec, owned).length) continue
    return { kind: 'puzzle', puzzle: p.id }
  }
  const characters = charactersAt(adv, s, location)
  for (const c of characters) {
    const t = topicsOf(c, s).find((x) => !s.talked.includes(`${c.id}:${x.id}`))
    if (t) return { kind: 'talk', character: c.id, topic: t.id }
  }
  for (const c of characters) {
    const r = c.reactions?.find((x) => s.clues.includes(x.clue) && evaluate(x.requires, s) && isNews(x.effects, s))
    if (r) return { kind: 'present', character: c.id, clue: r.clue }
  }
  const h = hotspotsAt(adv, s, location).find((x) => !s.examined.includes(x.id) && isNews(x.effects, s))
  return h ? { kind: 'examine', hotspot: h.id } : null
}

/**
 * Prochaine étape : d'abord ce qui reste à faire ici, puis ailleurs, puis les lieux
 * encore inconnus. Les tests vérifient qu'en suivant ce seul guide, on termine
 * chaque enquête. Renvoie null une fois l'enquête terminée.
 */
export function nextStep(adv: Adventure, s: AdventureState): GuideStep | null {
  if (s.finishedAt !== undefined) return null
  const here = stepAt(adv, s, s.location)
  if (here) return here
  const others = unlockedLocations(adv, s).filter((l) => l.id !== s.location)
  const target = others.find((l) => stepAt(adv, s, l.id)) ?? others.find((l) => !s.visited.includes(l.id))
  return target ? { kind: 'travel', location: target.id } : null
}

/** Formule la piste pour le joueur, sans jamais donner la solution d'une énigme. */
export function describeStep(adv: Adventure, step: GuideStep): string {
  const name = (id: string) => adv.characters.find((c) => c.id === id)?.name ?? id
  switch (step.kind) {
    case 'puzzle': {
      const p = adv.puzzles.find((x) => x.id === step.puzzle)
      return `Une énigme vous attend ici : « ${p?.title} ».`
    }
    case 'talk': {
      const t = adv.characters.find((c) => c.id === step.character)?.topics.find((x) => x.id === step.topic)
      return `Parlez à ${name(step.character)} : « ${t?.label} ».`
    }
    case 'present':
      return `Présentez à ${name(step.character)} l’indice « ${adv.clues.find((c) => c.id === step.clue)?.title} ».`
    case 'examine':
      return `Examinez ceci dans le décor : ${adv.hotspots.find((h) => h.id === step.hotspot)?.label}.`
    case 'travel':
      return `Plus rien d’urgent ici. Ouvrez la carte et allez à : ${adv.locations.find((l) => l.id === step.location)?.name}.`
  }
}