import { describe, expect, it } from 'vitest'
import { FIGURES } from '../components/figures/registry'
import { getIntervention, getMovement } from '../simulation/movements'
import type { Block, Question } from '../types/editorial'
import type { LessonLink, MuseumImage, Sourced, SourcedText } from '../types/content'
import { LIBRARY_DOCUMENTS } from './bibliotheque'
import { INVESTIGATIONS, getInvestigation } from './chroniques'
import { JOURNAL_SECTIONS } from './journal'
import { COLLECTION, MUSEUM_CATEGORIES, MUSEUM_TARGET_COUNT, getMuseumRecord, recordsInCategory } from './musee'
import { PARCOURS, getLesson, getParcours } from './parcours'
import { REFERENCES, getReference } from './references'

/** Fichiers présents dans public/images (inventaire établi par Vite au moment du test). */
const PUBLIC_IMAGES = new Set(Object.keys(import.meta.glob('/public/images/**/*.jpg')).map((p) => p.replace('/public/', '')))

const ID_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/

/** Vérifie qu'une liste a des identifiants uniques, utilisables dans une URL. */
function expectValidIds(items: readonly { id: string }[]) {
  const ids = items.map((i) => i.id)
  expect(new Set(ids).size).toBe(ids.length)
  ids.forEach((id) => expect(id).toMatch(ID_PATTERN))
}

function expectValidQuestion(q: Question) {
  expect(q.choices.length).toBeGreaterThanOrEqual(2)
  expect(new Set(q.choices).size, q.id).toBe(q.choices.length)
  expect(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.choices.length, q.id).toBe(true)
  expect(q.explanation.length, q.id).toBeGreaterThan(10)
}

function expectValidBlocks(blocks: readonly Block[]) {
  for (const b of blocks) {
    if (b.kind === 'figure') expect(FIGURES[b.figure], b.figure).toBeDefined()
  }
}

/** Un renvoi doit mener à un contenu existant. */
function expectLinkResolves(link: LessonLink) {
  switch (link.kind) {
    case 'piece': {
      const m = getMovement(link.calibreId)
      expect(m, link.calibreId).toBeDefined()
      expect(
        m!.components.some((c) => c.id === link.componentId),
        `${link.calibreId}/${link.componentId}`,
      ).toBe(true)
      break
    }
    case 'cas': {
      const i = getIntervention(link.calibreId)
      expect(i?.scenarios.some((s) => s.id === link.scenarioId), link.scenarioId).toBe(true)
      break
    }
    case 'musee':
      expect(getMuseumRecord(link.recordId), link.recordId).toBeDefined()
      break
    case 'chronique':
      expect(getInvestigation(link.investigationId), link.investigationId).toBeDefined()
      break
    case 'lecon': {
      const p = getParcours(link.parcoursId)
      expect(p && getLesson(p, link.lessonId), `${link.parcoursId}/${link.lessonId}`).toBeTruthy()
      break
    }
  }
}

function expectImageOnDisk(image: MuseumImage) {
  expect(PUBLIC_IMAGES.has(image.path), image.path).toBe(true)
  expect(image.author.length).toBeGreaterThan(0)
  expect(image.license.length).toBeGreaterThan(0)
  expect(image.sourcePage).toMatch(/^https:\/\/commons\.wikimedia\.org\//)
}

describe('Académie (CLAUDE.md §5.2)', () => {
  it('six parcours aux identifiants valides', () => {
    expect(PARCOURS).toHaveLength(6)
    expectValidIds(PARCOURS)
  })

  it('chaque parcours a des leçons, et chaque leçon une synthèse et des exercices valides', () => {
    for (const p of PARCOURS) {
      expect(p.lessons.length, p.id).toBeGreaterThanOrEqual(4)
      expectValidIds(p.lessons)
      for (const l of p.lessons) {
        expect(l.blocks.length, l.id).toBeGreaterThan(0)
        expect(l.keyPoints.length, l.id).toBeGreaterThan(0)
        expect(l.exercise.length, l.id).toBeGreaterThan(0)
        expectValidIds(l.exercise)
        l.exercise.forEach(expectValidQuestion)
        expectValidBlocks(l.blocks)
        l.references.forEach((r) => expect(getReference(r), r).toBeDefined())
        l.links?.forEach(expectLinkResolves)
      }
    }
  })

  it('les leçons contiennent des illustrations et des cas pratiques', () => {
    const lessons = PARCOURS.flatMap((p) => p.lessons)
    expect(lessons.filter((l) => l.kind === 'cas').length).toBeGreaterThanOrEqual(5)
    const figures = new Set(lessons.flatMap((l) => l.blocks).flatMap((b) => (b.kind === 'figure' ? [b.figure] : [])))
    expect(figures.size).toBeGreaterThanOrEqual(8)
  })

  it('évaluation progressive : trois niveaux ordonnés de questions valides', () => {
    for (const p of PARCOURS) {
      expect(p.evaluation.map((e) => e.level), p.id).toEqual([1, 2, 3])
      for (const lvl of p.evaluation) {
        expect(lvl.questions.length).toBeGreaterThanOrEqual(3)
        expectValidIds(lvl.questions)
        lvl.questions.forEach(expectValidQuestion)
      }
    }
  })

  it('registre des références sans doublon', () => {
    expectValidIds(REFERENCES)
  })
})

describe('Chroniques (CLAUDE.md §5.3)', () => {
  it('cinq enquêtes numérotées, la nature toujours indiquée', () => {
    expect(INVESTIGATIONS).toHaveLength(5)
    expectValidIds(INVESTIGATIONS)
    expect(INVESTIGATIONS.map((i) => i.number)).toEqual([1, 2, 3, 4, 5])
    // Seule l'enquête contemporaine est une fiction.
    expect(INVESTIGATIONS.filter((i) => i.nature === 'fiction').map((i) => i.id)).toEqual(['montre-arretee'])
  })

  it('chaque enquête a ses éléments, des documents résolus et des questions valides', () => {
    for (const inv of INVESTIGATIONS) {
      expect(inv.characters.length, inv.id).toBeGreaterThan(0)
      expect(inv.steps.length, inv.id).toBeGreaterThanOrEqual(3)
      expect(inv.conclusion.length, inv.id).toBeGreaterThan(0)
      expect(inv.sources.length, inv.id).toBeGreaterThan(0)
      expectValidIds(inv.documents)
      expectValidIds(inv.steps)
      expect(inv.steps.some((s) => s.kind === 'operation'), `${inv.id} : opération technique`).toBe(true)
      const docIds = new Set(inv.documents.map((d) => d.id))
      for (const s of inv.steps) {
        s.documents?.forEach((d) => expect(docIds.has(d), `${inv.id}/${d}`).toBe(true))
        if (s.question) expectValidQuestion(s.question)
        s.links?.forEach(expectLinkResolves)
        expectValidBlocks(s.blocks)
      }
      for (const d of inv.documents) {
        if (d.image) expectImageOnDisk(d.image)
        if (d.content) expectValidBlocks(d.content)
      }
      // L'enquête de fiction signale ses personnages inventés.
      if (inv.nature === 'fiction') expect(inv.characters.some((c) => c.nature === 'fiction'), inv.id).toBe(true)
    }
  })
})

describe('Musée (CLAUDE.md §5.4)', () => {
  it('trente fiches réparties dans les huit catégories', () => {
    expect(MUSEUM_CATEGORIES).toHaveLength(8)
    expectValidIds(MUSEUM_CATEGORIES)
    expect(COLLECTION).toHaveLength(MUSEUM_TARGET_COUNT)
    expectValidIds(COLLECTION)
    MUSEUM_CATEGORIES.forEach((c) => expect(recordsInCategory(c.id).length, c.id).toBeGreaterThan(0))
  })

  it('chaque valeur renvoie à une source existante de sa fiche', () => {
    for (const r of COLLECTION) {
      expect(r.sources.length, r.id).toBeGreaterThan(0)
      const check = (src: readonly number[], what: string) => {
        expect(src.length, `${r.id} : ${what}`).toBeGreaterThan(0)
        src.forEach((i) => expect(i >= 0 && i < r.sources.length, `${r.id} : ${what} [${i}]`).toBe(true))
      }
      const fields = [r.manufacture, r.date, r.model, r.reference, r.calibre, r.movementType, r.frequency, r.powerReserve, r.functions, r.location]
      fields.forEach((f: Sourced | undefined, i) => f && check(f.src, `champ ${i}`))
      const texts: SourcedText[] = [...r.innovations, ...r.context, ...r.anecdotes]
      texts.forEach((t) => check(t.src, t.text.slice(0, 30)))
      if (r.image) expectImageOnDisk(r.image)
    }
  })
})

describe('autres modules', () => {
  it('Bibliothèque : aucun fichier intégré sans droits vérifiés', () => {
    expectValidIds(LIBRARY_DOCUMENTS)
    LIBRARY_DOCUMENTS.forEach((d) => {
      if (d.rights !== 'verifie') expect(d.file).toBeNull()
    })
  })

  it('Journal : rubriques uniques', () => {
    expectValidIds(JOURNAL_SECTIONS)
  })
})
