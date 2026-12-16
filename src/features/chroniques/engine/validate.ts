import { checkAnswer, referenceAnswer } from './check'
import { charactersAt, discoveredPuzzles, hotspotsAt, puzzleDone, topicsOf, unlockedLocations } from './conditions'
import { applyAction, createState } from './reducer'
import type { Adventure, AdventureAction, AdventureState, Condition, Effect } from './types'

/**
 * Vérification statique d'une enquête :
 * 1. toutes les références (lieux, indices, énigmes, documents…) existent et les identifiants sont uniques ;
 * 2. chaque solution de référence est acceptée par le vérificateur ;
 * 3. une exploration exhaustive depuis l'état initial atteint la conclusion et
 *    découvre chaque lieu, objet, énigme et indice.
 *
 * L'état ne faisant que croître (aucune condition négative), la propriété 3
 * garantit qu'aucune suite d'actions du joueur ne mène à une impasse.
 * Renvoie la liste des problèmes (vide si l'enquête est valide).
 */
export function validateAdventure(adv: Adventure): string[] {
  const problems: string[] = []
  const ids = (label: string, xs: readonly { id: string }[]) => {
    const set = new Set<string>()
    for (const x of xs) {
      if (set.has(x.id)) problems.push(`${label} en double : ${x.id}`)
      set.add(x.id)
    }
    return set
  }
  const locations = ids('Lieu', adv.locations)
  const hotspots = ids('Objet', adv.hotspots)
  const characters = ids('Personnage', adv.characters)
  const clues = ids('Indice', adv.clues)
  const puzzles = ids('Énigme', adv.puzzles)
  const documents = ids('Document', adv.documents)
  ids('Chapitre', adv.chapters)
  ids('Hypothèse', adv.hypotheses)

  const flags = new Set<string>()
  const collect = (effects?: readonly Effect[]) => effects?.forEach((e) => 'setFlag' in e && flags.add(e.setFlag))
  adv.hotspots.forEach((h) => collect(h.effects))
  adv.puzzles.forEach((p) => collect(p.effects))
  adv.characters.forEach((c) => {
    c.topics.forEach((t) => collect(t.effects))
    c.reactions?.forEach((r) => collect(r.effects))
  })

  const checkCond = (where: string, c?: Condition): void => {
    if (!c) return
    if ('all' in c) return c.all.forEach((x) => checkCond(where, x))
    if ('any' in c) return c.any.forEach((x) => checkCond(where, x))
    const ref = (ok: boolean, what: string) => ok || problems.push(`${where} : ${what} inconnu`)
    if ('clue' in c) ref(clues.has(c.clue), `indice ${c.clue}`)
    else if ('puzzle' in c) ref(puzzles.has(c.puzzle), `énigme ${c.puzzle}`)
    else if ('visited' in c) ref(locations.has(c.visited), `lieu ${c.visited}`)
    else if ('examined' in c) ref(hotspots.has(c.examined), `objet ${c.examined}`)
    else if ('flag' in c) ref(flags.has(c.flag), `drapeau ${c.flag}`)
    else {
      const key = 'talked' in c ? c.talked : c.presented
      const [who, what = ''] = key.split(':')
      const ch = adv.characters.find((x) => x.id === who)
      ref(!!ch && ('talked' in c ? ch.topics.some((t) => t.id === what) : clues.has(what)), `échange ${key}`)
    }
  }
  const checkEffects = (where: string, effects?: readonly Effect[]) =>
    effects?.forEach((e) => 'giveClue' in e && !clues.has(e.giveClue) && problems.push(`${where} : indice ${e.giveClue} inconnu`))
  const known = (where: string, set: Set<string>, id: string | undefined, what: string) =>
    id !== undefined && !set.has(id) && problems.push(`${where} : ${what} ${id} inconnu`)

  known('Départ', locations, adv.start, 'lieu')
  known('Finale', puzzles, adv.finale, 'énigme')
  adv.chapters.forEach((c) => checkCond(`Chapitre ${c.id}`, c.startsWhen))
  adv.locations.forEach((l) => checkCond(`Lieu ${l.id}`, l.unlockedBy))
  adv.hypotheses.forEach((h) => {
    checkCond(`Hypothèse ${h.id}`, h.openedBy)
    checkCond(`Hypothèse ${h.id}`, h.resolvedBy)
  })
  for (const h of adv.hotspots) {
    const w = `Objet ${h.id}`
    known(w, locations, h.location, 'lieu')
    known(w, documents, h.document, 'document')
    known(w, puzzles, h.puzzle, 'énigme')
    checkCond(w, h.requires)
    checkEffects(w, h.effects)
    if (h.shape.length < 3) problems.push(`${w} : zone tactile incomplète`)
  }
  for (const c of adv.characters) {
    const w = `Personnage ${c.id}`
    known(w, locations, c.location, 'lieu')
    checkCond(w, c.present)
    if (c.figure && c.figure.length < 3) problems.push(`${w} : silhouette incomplète`)
    ids(`${w}, sujet`, c.topics)
    for (const t of c.topics) {
      checkCond(`${w}, sujet ${t.id}`, t.requires)
      checkEffects(`${w}, sujet ${t.id}`, t.effects)
      known(`${w}, sujet ${t.id}`, puzzles, t.puzzle, 'énigme')
      t.lines.forEach((l) => l.speaker !== 'vous' && l.speaker !== 'recit' && known(`${w}, sujet ${t.id}`, characters, l.speaker, 'personnage'))
    }
    for (const r of c.reactions ?? []) {
      known(w, clues, r.clue, 'indice')
      checkCond(`${w}, réaction ${r.clue}`, r.requires)
      checkEffects(`${w}, réaction ${r.clue}`, r.effects)
    }
  }
  for (const p of adv.puzzles) {
    const w = `Énigme ${p.id}`
    known(w, locations, p.location, 'lieu')
    checkCond(w, p.requires)
    checkEffects(w, p.effects)
    p.refs?.forEach((c) => known(w, clues, c, 'indice'))
    const s = p.spec
    if (s.kind === 'choice' && !(s.answer >= 0 && s.answer < s.choices.length)) problems.push(`${w} : réponse hors des choix`)
    if (s.kind === 'ordering' && [...s.answer].sort().join() !== s.items.map((i) => i.id).sort().join()) problems.push(`${w} : ordre incohérent`)
    if (s.kind === 'selection' && !s.answer.every((a) => s.options.some((o) => o.id === a))) problems.push(`${w} : sélection inconnue`)
    if (s.kind === 'choice') {
      for (const i of Object.keys(s.remarks ?? {}).map(Number)) if (i === s.answer || !s.choices[i]) problems.push(`${w} : remarque ${i} mal placée`)
    }
    if (s.kind === 'evidence') {
      if (s.questions.length !== s.requiredTags.length || s.count !== s.requiredTags.length) problems.push(`${w} : une question par indice demandé`)
      s.reference.clues.forEach((c) => known(w, clues, c, 'indice'))
      if (!s.recommendations.some((r) => r.id === s.reference.recommendation && r.outcome === 'juste')) {
        problems.push(`${w} : la recommandation de référence doit être juste`)
      }
    }
  }
  if (problems.length) return problems

  // Exploration exhaustive : on applique toutes les actions possibles jusqu'à stabilité,
  // en résolvant chaque énigme par sa solution de référence.
  let state = createState(adv, 0)
  const act = (a: AdventureAction) => {
    const r = applyAction(adv, state, a, 0)
    if (!r.refused) state = r.state
    return !r.refused
  }
  let progressed = true
  while (progressed) {
    progressed = false
    const before = JSON.stringify(state)
    for (const loc of unlockedLocations(adv, state)) {
      if (loc.id !== state.location) act({ type: 'travel', location: loc.id })
      exploreHere(adv, () => state, act)
    }
    for (const p of discoveredPuzzles(adv, state)) {
      if (puzzleDone(state, p.id)) continue
      const answer = referenceAnswer(p.spec)
      const res = checkAnswer(p.spec, answer, adv.clues, state.clues)
      // Les indices d'une preuve peuvent ne pas être encore réunis : on réessaiera.
      if (res.correct) act({ type: 'attempt', puzzle: p.id, answer })
      else if (p.spec.kind !== 'evidence') problems.push(`Énigme ${p.id} : la solution de référence est refusée`)
    }
    progressed = JSON.stringify(state) !== before
    if (problems.length) return problems
  }

  const missing = (label: string, all: readonly { id: string }[], got: (id: string) => boolean) =>
    all.filter((x) => !got(x.id)).forEach((x) => problems.push(`${label} inaccessible : ${x.id}`))
  missing('Lieu', adv.locations, (id) => state.visited.includes(id))
  missing('Objet', adv.hotspots, (id) => state.examined.includes(id))
  missing('Indice', adv.clues, (id) => state.clues.includes(id))
  missing('Énigme', adv.puzzles, (id) => puzzleDone(state, id))
  if (state.finishedAt === undefined) problems.push('La conclusion est inaccessible')
  return problems
}

/** Examine tout, parle de tout et présente chaque indice à chaque personnage du lieu courant. */
function exploreHere(adv: Adventure, get: () => AdventureState, act: (a: AdventureAction) => boolean) {
  for (const h of hotspotsAt(adv, get())) if (!get().examined.includes(h.id)) act({ type: 'examine', hotspot: h.id })
  for (const c of charactersAt(adv, get())) {
    for (const t of topicsOf(c, get())) if (!get().talked.includes(`${c.id}:${t.id}`)) act({ type: 'talk', character: c.id, topic: t.id })
    for (const r of c.reactions ?? []) {
      if (get().clues.includes(r.clue) && !get().presented.includes(`${c.id}:${r.clue}`)) act({ type: 'present', character: c.id, clue: r.clue })
    }
  }
}
