import { useState, type ComponentType } from 'react'
import { BlockView } from '../../../components/editorial/BlockView'
import { LicensedImage } from '../../../components/editorial/LicensedImage'
import { RichText } from '../../../components/editorial/RichText'
import { SourceList } from '../../../components/editorial/SourceList'
import { evaluate, discoveredPuzzles, openHypotheses, puzzleDone } from '../engine/conditions'
import { puzzleMerit, summarize } from '../engine/score'
import type { Adventure, AdventureState } from '../engine/types'
import { NatureChip } from './NatureChip'
import { stars } from './labels'
import { Overlay } from './Overlay'

const TABS = [
  ['indices', 'Indices'],
  ['questions', 'Questions'],
  ['personnages', 'Personnages'],
  ['lieux', 'Lieux'],
  ['documents', 'Documents'],
  ['enigmes', 'Énigmes'],
  ['bilan', 'Bilan'],
] as const
type Tab = (typeof TABS)[number][0]

interface NotebookProps {
  adventure: Adventure
  state: AdventureState
  portraits: Readonly<Record<string, ComponentType>>
  onOpenPuzzle: (id: string) => void
  onShowEnding: () => void
  onRestart: () => void
  onClose: () => void
}

/** Carnet d'enquête : tout ce qui a été découvert, consultable à tout moment. */
export function Notebook({ adventure: adv, state, portraits, onOpenPuzzle, onShowEnding, onRestart, onClose }: NotebookProps) {
  const [tab, setTab] = useState<Tab>('indices')
  const [confirm, setConfirm] = useState(false)
  const clues = adv.clues.filter((c) => state.clues.includes(c.id))
  const met = adv.characters.filter((c) => state.talked.some((k) => k.startsWith(`${c.id}:`)))
  const places = adv.locations.filter((l) => state.visited.includes(l.id))
  const docIds = new Set(adv.hotspots.filter((h) => h.document && state.examined.includes(h.id)).map((h) => h.document!))
  const docs = adv.documents.filter((d) => docIds.has(d.id))
  const puzzles = discoveredPuzzles(adv, state)
  const hypotheses = openHypotheses(adv, state)
  const sum = summarize(adv, state)

  return (
    <Overlay label="Carnet d’enquête" onClose={onClose} className="notebook">
      <h2 className="notebook__title">Carnet d’enquête</h2>
      <div className="notebook__tabs" role="tablist" aria-label="Sections du carnet">
        {TABS.map(([id, label]) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} className="notebook__tab" onClick={() => setTab(id)}>
            {label}
          </button>
        ))}
      </div>

      <div className="notebook__page" role="tabpanel">
        {tab === 'indices' &&
          (clues.length ? (
            <ul className="nb-list">
              {clues.map((c) => (
                <li key={c.id}>
                  <p className="nb-list__title">{c.title}</p>
                  <p>
                    <RichText text={c.text} />
                  </p>
                  <NatureChip nature={c.nature} />
                  {c.src?.map((i) => {
                    const s = adv.sources[i]
                    return s ? (
                      <p key={i} className="nb-list__src">
                        Source : {s.publisher}, « {s.title} »
                      </p>
                    ) : null
                  })}
                </li>
              ))}
            </ul>
          ) : (
            <p className="notice">Aucun indice pour l’instant : examinez les lieux et interrogez les personnages.</p>
          ))}

        {tab === 'questions' &&
          (hypotheses.length ? (
            <ul className="nb-list">
              {hypotheses.map((h) => {
                const solved = evaluate(h.resolvedBy, state)
                return (
                  <li key={h.id}>
                    <p className="nb-list__title">{h.question}</p>
                    <p className={solved ? '' : 'nb-list__open'}>{solved ? h.answer : 'Question ouverte.'}</p>
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className="notice">Aucune question ouverte.</p>
          ))}

        {tab === 'personnages' &&
          (met.length ? (
            <ul className="nb-list">
              {met.map((c) => {
                const Portrait = portraits[c.id]
                return (
                  <li key={c.id} className="nb-person">
                    {Portrait && (
                      <div className="nb-person__portrait">
                        <Portrait />
                      </div>
                    )}
                    <div>
                      <p className="nb-list__title">
                        {c.name}
                        {c.dates && <span className="mono"> · {c.dates}</span>}
                      </p>
                      <p>{c.role}</p>
                      <p className="nb-list__muted">{c.personality}</p>
                      <NatureChip nature={c.nature} />
                    </div>
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className="notice">Vous n’avez encore parlé à personne.</p>
          ))}

        {tab === 'lieux' && (
          <ul className="nb-list">
            {places.map((l) => (
              <li key={l.id}>
                <p className="nb-list__title">{l.name}</p>
                <p className="mono nb-list__muted">{l.caption}</p>
                <p>
                  <RichText text={l.description} />
                </p>
                <NatureChip nature={l.nature} />
              </li>
            ))}
          </ul>
        )}

        {tab === 'documents' && (
          <>
            {docs.length === 0 && <p className="notice">Aucun document recueilli.</p>}
            {docs.map((d) => (
              <article key={d.id} className="nb-doc">
                <p className="nb-list__title">
                  {d.title}
                  {d.date && <span className="mono"> · {d.date}</span>}
                </p>
                <p>
                  <RichText text={d.description} />
                </p>
                {d.image && <LicensedImage image={d.image} />}
                {d.content && <BlockView blocks={d.content} />}
              </article>
            ))}
            <h3 className="nb-subtitle">Sources de l’enquête</h3>
            <SourceList sources={adv.sources} idPrefix={`${adv.id}-nb`} />
          </>
        )}

        {tab === 'enigmes' &&
          (puzzles.length ? (
            <ul className="nb-list">
              {puzzles.map((p) => {
                const done = puzzleDone(state, p.id)
                return (
                  <li key={p.id}>
                    <button type="button" className="nb-puzzle" onClick={() => onOpenPuzzle(p.id)}>
                      <span className="mono">n° {p.number}</span>
                      <span className="nb-puzzle__title">{p.title}</span>
                      <span className="mono" aria-label={`difficulté ${p.difficulty} sur 3`}>
                        {stars(p.difficulty)}
                      </span>
                      <span className="mono nb-puzzle__status">{done ? `Résolue · ${puzzleMerit(state.puzzles[p.id])} mérite` : 'À résoudre'}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className="notice">Aucune énigme découverte.</p>
          ))}

        {tab === 'bilan' && (
          <>
            <dl className="facts">
              <dt>Mérite</dt>
              <dd>
                {sum.merit} / {sum.maxMerit}
              </dd>
              <dt>Énigmes résolues</dt>
              <dd>
                {sum.solved} / {adv.puzzles.length}
              </dd>
              <dt>Aides utilisées</dt>
              <dd>{sum.hints}</dd>
              <dt>Erreurs</dt>
              <dd>{sum.wrong}</dd>
              <dt>Objets examinés</dt>
              <dd>
                {sum.examined} / {sum.hotspots}
              </dd>
              <dt>Lieux explorés</dt>
              <dd>
                {sum.visited} / {sum.locations}
              </dd>
              <dt>Indices</dt>
              <dd>
                {sum.clues} / {sum.totalClues}
              </dd>
              <dt>Conclusion</dt>
              <dd>{sum.finished ? 'Obtenue' : 'Pas encore'}</dd>
            </dl>
            <div className="pager">
              {sum.finished && (
                <button type="button" className="btn" onClick={onShowEnding}>
                  Relire la conclusion
                </button>
              )}
              {confirm ? (
                <>
                  <button
                    type="button"
                    className="btn btn--danger"
                    onClick={() => {
                      setConfirm(false)
                      onRestart()
                    }}
                  >
                    Effacer et recommencer
                  </button>
                  <button type="button" className="btn btn--quiet" onClick={() => setConfirm(false)}>
                    Annuler
                  </button>
                </>
              ) : (
                <button type="button" className="btn btn--quiet" onClick={() => setConfirm(true)}>
                  Recommencer l’enquête…
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </Overlay>
  )
}
