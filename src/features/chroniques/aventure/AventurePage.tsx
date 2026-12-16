import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import { BlockView } from '../../../components/editorial/BlockView'
import { LicensedImage } from '../../../components/editorial/LicensedImage'
import { RichText } from '../../../components/editorial/RichText'
import { SourceList } from '../../../components/editorial/SourceList'
import '../../../components/editorial/editorial.css'
import { NotFoundPage } from '../../../pages/NotFoundPage'
import { MUSIC_PRIORITY, PLAYER_VOICE, audio, fallbackVoice, useMusic, type SfxId } from '../../../services/audio'
import {
  charactersAt,
  currentChapter,
  discoveredPuzzles,
  hotspotsAt,
  puzzleDone,
  topicsOf,
  unlockedLocations,
} from '../engine/conditions'
import { describeStep, nextStep } from '../engine/guide'
import { summarize } from '../engine/score'
import type { ActionResult, AdventureAction, AdventureEvent, AdventureState, Line } from '../engine/types'
import { hasAdventure, loadAdventure } from '../investigations'
import type { AdventureBundle } from '../investigations/types'
import { EngravingDefs } from '../scenes/EngravingDefs'
import { DialoguePanel } from './DialoguePanel'
import { MapView } from './MapView'
import { NatureChip } from './NatureChip'
import { Notebook } from './Notebook'
import { Overlay } from './Overlay'
import { PuzzleSheet } from './PuzzleSheet'
import { SceneView } from './SceneView'
import { useAdventureGame, type AdventureGame } from './useAdventureGame'
import '../enquete.css'
import './aventure.css'

type Panel = { kind: 'idle' } | { kind: 'examine'; id: string } | { kind: 'talk'; id: string; lines: readonly Line[] | null }
type Sheet = { kind: 'none' } | { kind: 'puzzle'; id: string } | { kind: 'notebook' } | { kind: 'map' } | { kind: 'document'; id: string } | { kind: 'ending' } | { kind: 'intro' }

interface Toast {
  id: number
  text: string
}

/** Bruitage d'une action : l'événement le plus marquant l'emporte, sinon le geste lui-même. */
function soundFor(a: AdventureAction, r: ActionResult | null): SfxId | null {
  if (!r || r.refused) return null
  const kinds = new Set(r.events.map((e) => e.kind))
  for (const [kind, sound] of [
    ['finished', 'finished'],
    ['solved', 'solved'],
    ['wrong', 'wrong'],
    ['location', 'location'],
    ['chapter', 'chapter'],
    ['clue', 'clue'],
  ] as const) {
    if (kinds.has(kind)) return sound
  }
  if (a.type === 'hint') return 'hint'
  if (a.type === 'reveal') return 'page'
  if (a.type === 'examine') return 'examine'
  return null
}

export function AventurePage() {
  const { enqueteId = '' } = useParams()
  const [bundle, setBundle] = useState<AdventureBundle | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let alive = true
    loadAdventure(enqueteId)
      ?.then((b) => alive && setBundle(b))
      .catch(() => alive && setFailed(true))
    return () => {
      alive = false
    }
  }, [enqueteId])

  if (!hasAdventure(enqueteId)) return <NotFoundPage />
  if (failed) return <p className="notice page">Impossible de charger l’enquête. Vérifiez votre connexion lors du premier chargement.</p>
  if (!bundle) return <p className="page aventure__loading">Ouverture du dossier…</p>
  return <Game bundle={bundle} />
}

function Game({ bundle }: { bundle: AdventureBundle }) {
  const adv = bundle.adventure
  const game = useAdventureGame(adv)
  if (!game.state) return <p className="page aventure__loading">Ouverture du dossier…</p>
  return <GameView bundle={bundle} game={game} state={game.state} />
}

function GameView({ bundle, game, state }: { bundle: AdventureBundle; game: AdventureGame; state: AdventureState }) {
  const adv = bundle.adventure
  const fresh = state.examined.length === 0 && state.talked.length === 0 && state.visited.length === 1
  const [panel, setPanel] = useState<Panel>({ kind: 'idle' })
  const [sheet, setSheet] = useState<Sheet>(fresh ? { kind: 'intro' } : { kind: 'none' })
  const [toasts, setToasts] = useState<Toast[]>([])
  const [journey, setJourney] = useState<string | null>(null)
  const [guided, setGuided] = useState(false)
  const toastId = useRef(0)

  const location = adv.locations.find((l) => l.id === state.location)!
  const Decor = bundle.scenes[state.location]
  const hotspots = hotspotsAt(adv, state)
  const characters = charactersAt(adv, state)
  const chapter = currentChapter(adv, state)
  const step = nextStep(adv, state)
  const clueById = useMemo(() => new Map(adv.clues.map((c) => [c.id, c])), [adv])
  const ownedClues = state.clues.map((id) => clueById.get(id)!).filter(Boolean)
  const discovered = discoveredPuzzles(adv, state)
  const pending = discovered.filter((p) => !puzzleDone(state, p.id) && p.location === state.location)
  const newTopics = new Set(characters.filter((c) => topicsOf(c, state).some((t) => !state.talked.includes(`${c.id}:${t.id}`))).map((c) => c.id))

  const describe = useCallback(
    (e: AdventureEvent): string | null => {
      switch (e.kind) {
        case 'clue':
          return `Nouvel indice : ${clueById.get(e.id)?.title}`
        case 'location':
          return `Nouveau lieu accessible : ${adv.locations.find((l) => l.id === e.id)?.name}`
        case 'puzzle': {
          const p = adv.puzzles.find((x) => x.id === e.id)
          return p ? `Énigme n° ${p.number} découverte : ${p.title}` : null
        }
        case 'hypothesis': {
          const h = adv.hypotheses.find((x) => x.id === e.id)
          return h ? (e.status === 'ouverte' ? `Nouvelle question au carnet : ${h.question}` : `Question résolue : ${h.question}`) : null
        }
        case 'chapter':
          return adv.chapters.find((c) => c.id === e.id)?.title ?? null
        default:
          return null
      }
    },
    [adv, clueById],
  )

  const announce = useCallback(
    (r: ActionResult | null) => {
      if (!r || r.refused) return r
      const texts = r.events.map(describe).filter((t): t is string => !!t)
      if (texts.length) {
        const added = texts.map((text) => ({ id: ++toastId.current, text }))
        setToasts((t) => [...t, ...added].slice(-3))
        added.forEach((a) => window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== a.id)), 4200))
      }
      if (r.events.some((e) => e.kind === 'finished')) window.setTimeout(() => setSheet({ kind: 'ending' }), 900)
      return r
    },
    [describe],
  )

  const act = useCallback(
    (a: AdventureAction) => {
      const r = announce(game.dispatch(a))
      const sound = soundFor(a, r)
      if (sound) audio.sfx(sound)
      return r
    },
    [announce, game],
  )

  // Ambiances : celle de l'époque, puis l'énigme ou la conclusion par-dessus.
  useMusic(adv.id, MUSIC_PRIORITY.enquete)
  useMusic('enigme', MUSIC_PRIORITY.enigme, sheet.kind === 'puzzle')
  useMusic('fin', MUSIC_PRIORITY.fin, sheet.kind === 'ending')
  useEffect(() => {
    if (['notebook', 'map', 'document', 'puzzle'].includes(sheet.kind)) audio.sfx('page')
  }, [sheet.kind])

  const voiceOf = useCallback(
    (id: string) => (id === 'recit' ? null : id === 'vous' ? PLAYER_VOICE : (bundle.voices?.[id] ?? fallbackVoice(id))),
    [bundle],
  )

  // Sur iPhone, le panneau (dialogue, examen) passe sous le décor : on l'amène à l'écran.
  const panelRef = useRef<HTMLDivElement>(null)
  const panelKey = panel.kind === 'idle' ? 'idle' : `${panel.kind}:${panel.id}`
  useEffect(() => {
    if (panelKey === 'idle') return
    const el = panelRef.current
    if (!el) return
    const box = el.getBoundingClientRect()
    if (box.top > window.innerHeight * 0.6) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [panelKey])

  const travel = (id: string) => {
    const dest = adv.locations.find((l) => l.id === id)
    setSheet({ kind: 'none' })
    setPanel({ kind: 'idle' })
    setJourney(dest?.journey ?? `En route vers ${dest?.name ?? ''}…`)
    audio.sfx('travel')
    window.setTimeout(() => {
      act({ type: 'travel', location: id })
      setJourney(null)
    }, 1100)
  }

  const examined = panel.kind === 'examine' ? adv.hotspots.find((h) => h.id === panel.id) : undefined
  const talking = panel.kind === 'talk' ? characters.find((c) => c.id === panel.id) : undefined
  const sheetPuzzle = sheet.kind === 'puzzle' ? adv.puzzles.find((p) => p.id === sheet.id) : undefined
  const ending = adv.epilogues.find((e) => e.outcome === (state.puzzles[adv.finale]?.outcome ?? 'juste')) ?? adv.epilogues[0]
  const speakerName = (id: string) => (id === 'vous' ? 'Vous' : id === 'recit' ? '' : (adv.characters.find((c) => c.id === id)?.name ?? id))
  const closeSheet = useCallback(() => setSheet({ kind: 'none' }), [])

  return (
    <article className="aventure" aria-labelledby="aventure-title">
      <EngravingDefs />
      <header className="aventure__bar">
        <Link to={`/chroniques/${adv.id}`} className="aventure__back">
          ‹ Dossier
        </Link>
        <div className="aventure__heading">
          <h1 id="aventure-title" className="aventure__title">
            {adv.title}
          </h1>
          <p className="aventure__chapter mono">{chapter?.title}</p>
        </div>
        <div className="aventure__tools">
          <button type="button" className="btn btn--quiet" onClick={() => setSheet({ kind: 'map' })}>
            Carte
          </button>
          <button type="button" className="btn" onClick={() => setSheet({ kind: 'notebook' })}>
            Carnet
          </button>
        </div>
      </header>

      <div className="aventure__stage">
        {Decor ? (
          <SceneView
            locationId={location.id}
            label={`Décor : ${location.name}`}
            Decor={Decor}
            hotspots={hotspots}
            characters={characters}
            examined={state.examined}
            newTopics={newTopics}
            onExamine={(id) => {
              act({ type: 'examine', hotspot: id })
              setPanel({ kind: 'examine', id })
            }}
            onTalk={(id) => setPanel({ kind: 'talk', id, lines: null })}
          />
        ) : (
          <p className="notice">Le décor de ce lieu n’est pas encore dessiné.</p>
        )}
        <ArrivalCartouche key={location.id} caption={location.caption} />
        <AnimatePresence>
          {journey && (
            <motion.div key="journey" className="journey" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
              <p>{journey}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="aventure__panel" ref={panelRef}>
        {examined ? (
          <section className="examine" aria-label={examined.label}>
            <h2 className="examine__title">{examined.label}</h2>
            <NatureChip nature={examined.nature} />
            <BlockView blocks={examined.examine} />
            <div className="examine__actions">
              {examined.document && (
                <button type="button" className="btn" onClick={() => setSheet({ kind: 'document', id: examined.document! })}>
                  Lire la pièce
                </button>
              )}
              {examined.puzzle &&
                (() => {
                  const p = discovered.find((x) => x.id === examined.puzzle)
                  return p ? (
                    <button type="button" className="btn" onClick={() => setSheet({ kind: 'puzzle', id: p.id })}>
                      Énigme n° {p.number} : {p.title}
                      {puzzleDone(state, p.id) && ' (résolue)'}
                    </button>
                  ) : null
                })()}
              <button type="button" className="btn btn--quiet" onClick={() => setPanel({ kind: 'idle' })}>
                Reposer
              </button>
            </div>
          </section>
        ) : talking ? (
          <DialoguePanel
            key={talking.id}
            character={talking}
            Portrait={bundle.portraits[talking.id]}
            lines={panel.kind === 'talk' ? panel.lines : null}
            topics={topicsOf(talking, state)}
            talked={state.talked}
            clues={ownedClues}
            speakerName={speakerName}
            voiceOf={voiceOf}
            onTopic={(t) => {
              const r = act({ type: 'talk', character: talking.id, topic: t })
              if (r && !r.refused) setPanel({ kind: 'talk', id: talking.id, lines: r.lines ?? null })
            }}
            onPresent={(c) => {
              const r = act({ type: 'present', character: talking.id, clue: c })
              if (r && !r.refused) setPanel({ kind: 'talk', id: talking.id, lines: r.lines ?? null })
            }}
            onLinesDone={() => setPanel({ kind: 'talk', id: talking.id, lines: null })}
            onLeave={() => setPanel({ kind: 'idle' })}
          />
        ) : (
          <section className="idle" aria-label={location.name}>
            <h2 className="idle__title">{location.name}</h2>
            <p className="idle__hint">
              Faites glisser le décor et touchez tout ce qui attire votre attention : objets, détails, personnages. Un éclat trahit parfois ce qui reste à examiner.
            </p>
            {guided && step && (
              <p className="idle__guide" role="status">
                {describeStep(adv, step)}
              </p>
            )}
            {pending.length > 0 && (
              <div className="idle__puzzles">
                {pending.map((p) => (
                  <button key={p.id} type="button" className="btn" onClick={() => setSheet({ kind: 'puzzle', id: p.id })}>
                    Énigme n° {p.number} : {p.title}
                  </button>
                ))}
              </div>
            )}
            <div className="idle__puzzles">
              {step && (
                <button type="button" className="btn btn--quiet" aria-pressed={guided} onClick={() => setGuided((g) => !g)}>
                  {guided ? 'Masquer la piste' : 'Que faire maintenant ?'}
                </button>
              )}
              {unlockedLocations(adv, state).length > 1 && (
                <button type="button" className="btn btn--quiet" onClick={() => setSheet({ kind: 'map' })}>
                  Quitter ce lieu…
                </button>
              )}
            </div>
            {game.saveFailed && <p className="notice">La sauvegarde a échoué : votre progression ne sera pas conservée si vous quittez l’enquête.</p>}
          </section>
        )}
      </div>

      <div className="toasts" aria-live="polite">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.p key={t.id} className="toast" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              {t.text}
            </motion.p>
          ))}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {sheet.kind === 'intro' && (
          <Overlay key="intro" label="Introduction" onClose={closeSheet} className="intro">
            <p className="puzzle__kicker mono">Les Chroniques</p>
            <h2 className="puzzle__title">{adv.title}</h2>
            <BlockView blocks={adv.intro} />
            <button type="button" className="btn" onClick={closeSheet}>
              Commencer l’enquête
            </button>
          </Overlay>
        )}
        {sheet.kind === 'puzzle' && sheetPuzzle && (
          <PuzzleSheet
            key={sheetPuzzle.id}
            puzzle={sheetPuzzle}
            record={state.puzzles[sheetPuzzle.id]}
            clues={ownedClues}
            onAttempt={(answer) => act({ type: 'attempt', puzzle: sheetPuzzle.id, answer })}
            onHint={() => act({ type: 'hint', puzzle: sheetPuzzle.id })}
            onReveal={() => act({ type: 'reveal', puzzle: sheetPuzzle.id })}
            onClose={closeSheet}
          />
        )}
        {sheet.kind === 'notebook' && (
          <Notebook
            key="notebook"
            adventure={adv}
            state={state}
            portraits={bundle.portraits}
            onOpenPuzzle={(id) => setSheet({ kind: 'puzzle', id })}
            onShowEnding={() => setSheet({ kind: 'ending' })}
            onRestart={() => {
              game.restart()
              setPanel({ kind: 'idle' })
              setSheet({ kind: 'intro' })
            }}
            onClose={closeSheet}
          />
        )}
        {sheet.kind === 'map' && (
          <MapView key="map" Backdrop={bundle.map} locations={unlockedLocations(adv, state)} current={state.location} visited={state.visited} onTravel={travel} onClose={closeSheet} />
        )}
        {sheet.kind === 'document' &&
          (() => {
            const d = adv.documents.find((x) => x.id === sheet.id)
            return d ? (
              <Overlay key="doc" label={d.title} onClose={closeSheet} className="document">
                <p className="puzzle__kicker mono">{d.date}</p>
                <h2 className="puzzle__title">{d.title}</h2>
                <p>
                  <RichText text={d.description} />
                </p>
                {d.image && <LicensedImage image={d.image} />}
                {d.content && <BlockView blocks={d.content} />}
              </Overlay>
            ) : null
          })()}
        {sheet.kind === 'ending' && ending && (
          <Overlay key="ending" label={ending.title} onClose={closeSheet} className="ending">
            <p className="puzzle__kicker mono">Conclusion</p>
            <h2 className="puzzle__title">{ending.title}</h2>
            <BlockView blocks={ending.blocks} />
            <h3 className="nb-subtitle">Ce que dit l’histoire</h3>
            <BlockView blocks={adv.history} />
            <EndingSummary bundle={bundle} state={state} />
            <h3 className="nb-subtitle">Sources</h3>
            <SourceList sources={adv.sources} idPrefix={`${adv.id}-fin`} />
            <div className="pager">
              <button type="button" className="btn" onClick={closeSheet}>
                Continuer à explorer
              </button>
              <Link to="/chroniques" className="btn btn--quiet">
                Retour aux Chroniques
              </Link>
            </div>
          </Overlay>
        )}
      </AnimatePresence>
    </article>
  )
}

function EndingSummary({ bundle, state }: { bundle: AdventureBundle; state: AdventureState }) {
  const s = summarize(bundle.adventure, state)
  return (
    <dl className="facts">
      <dt>Mérite</dt>
      <dd>
        {s.merit} / {s.maxMerit}
      </dd>
      <dt>Énigmes résolues</dt>
      <dd>
        {s.solved} / {bundle.adventure.puzzles.length}
      </dd>
      <dt>Aides utilisées</dt>
      <dd>{s.hints}</dd>
      <dt>Objets examinés</dt>
      <dd>
        {s.examined} / {s.hotspots}
      </dd>
      <dt>Indices recueillis</dt>
      <dd>
        {s.clues} / {s.totalClues}
      </dd>
    </dl>
  )
}


/** Cartouche du lieu, affiché quelques secondes à chaque arrivée (remonté par sa clé). */
function ArrivalCartouche({ caption }: { caption: string }) {
  const [shown, setShown] = useState(true)
  useEffect(() => {
    const t = window.setTimeout(() => setShown(false), 2400)
    return () => window.clearTimeout(t)
  }, [])
  return (
    <AnimatePresence>
      {shown && (
        <motion.p className="cartouche" initial={{ opacity: 0, x: '-50%', y: -8 }} animate={{ opacity: 1, x: '-50%', y: 0 }} exit={{ opacity: 0, x: '-50%' }} transition={{ duration: 0.6 }}>
          {caption}
        </motion.p>
      )}
    </AnimatePresence>
  )
}