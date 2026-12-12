import { useState, type ReactNode } from 'react'
import { PaperCard } from '../../../components/ui/PaperCard'
import {
  CATEGORY_LABEL,
  CATEGORY_ORDER,
  DEFECT_ORIGIN_LABEL,
  LINK_LABEL,
} from '../../../simulation/movements'
import type { MovementComponent, MovementDefinition } from '../../../simulation/types'
import { FavoriteButton } from '../../../components/ui/FavoriteButton'
import { recordStudy } from '../../../services/storage/repositories'
import { ComponentDocuments } from '../../bibliotheque/ComponentDocuments'
import { componentAnchorId } from './anchors'
import { BasisTag } from './BasisTag'
import './movement.css'

/**
 * Nomenclature documentée d'un mouvement : caractéristiques, sources, composants par
 * organe, ordre d'assemblage de référence et lubrifiants. Lecture seule : la manipulation
 * (démontage, remontage) relève du moteur de simulation de la phase 4.
 */
export function MovementNomenclature({ movement }: { movement: MovementDefinition }) {
  const byId = new Map(movement.components.map((c) => [c.id, c]))
  const nameOf = (id: string) => byId.get(id)?.name ?? id
  const lubricantLabel = new Map(movement.lubricants.map((l) => [l.id, l.label]))
  const { sources } = movement

  return (
    <>
      <PaperCard title={`Caractéristiques · ${movement.variant}`} titleId="specs-title">
        <dl className="facts">
          {movement.specs.map((s) => (
            <SpecRow key={s.label} label={s.label} value={s.value}>
              <BasisTag basis={s.basis} sources={sources} />
            </SpecRow>
          ))}
        </dl>
      </PaperCard>

      <section className="section" aria-labelledby="nomenclature-title">
        <h2 id="nomenclature-title" className="section-title">
          Nomenclature
        </h2>
        <p className="section-intro">
          {movement.components.length} composants, numérotés selon la liste des fournitures ETA. Chaque information
          indique sa provenance : source technique, principe horloger général ou déduction à confirmer.
        </p>
        {CATEGORY_ORDER.map((category) => {
          const parts = movement.components.filter((c) => c.category === category)
          if (parts.length === 0) return null
          return (
            <div key={category} className="nomenclature-group">
              <h3 className="nomenclature-group__title">{CATEGORY_LABEL[category]}</h3>
              <ul className="nomenclature-list">
                {parts.map((c) => (
                  <li key={c.id}>
                    <ComponentEntry component={c} nameOf={nameOf} lubricantLabel={lubricantLabel} movement={movement} />
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </section>

      <section className="section" aria-labelledby="ordre-title">
        <h2 id="ordre-title" className="section-title">
          Ordre d’assemblage de référence
        </h2>
        <p className="section-intro">
          Listes d’assemblage de la CT 6497-1, ajustées d’après la CT 6497-2 : mise à l’heure montée d’abord, tige posée
          après ses pignons, chaussée et roue des heures en fin de montage. Les pièces préassemblées suivent leur
          sous-ensemble. Le moteur vérifie les dépendances de montage : d’autres ordres compatibles restent possibles.
        </p>
        <ol className="assembly-order">
          {movement.referenceAssemblyOrder.map((id) => (
            <li key={id}>
              <span>{nameOf(id)}</span> <span className="mono assembly-order__ref">{byId.get(id)?.ref}</span>
            </li>
          ))}
        </ol>
      </section>

      <PaperCard title="Lubrifiants" titleId="lubrifiants-title">
        <dl className="facts">
          {movement.lubricants.map((l) => (
            <SpecRow key={l.id} label={l.label} value={l.products.join(' ou ')} />
          ))}
        </dl>
        <p className="paper-card__note">Désignations de la légende de la CT 6497-1.</p>
      </PaperCard>

      <section className="section" aria-labelledby="sources-title">
        <h2 id="sources-title" className="section-title">
          Sources
        </h2>
        <ul className="source-list">
          {sources.map((s) => (
            <li key={s.id}>
              <p className="source-list__title">
                <span className="mono">{s.shortTitle}</span>{' '}
                {s.url ? (
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.title}
                  </a>
                ) : (
                  s.title
                )}
              </p>
              <p className="source-list__meta">
                {s.publisher}
                {s.date ? ` · ${s.date}` : ''}
              </p>
              <p className="source-list__usage">{s.usage}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

function SpecRow({ label, value, children }: { label: string; value: string; children?: ReactNode }) {
  return (
    <>
      <dt>{label}</dt>
      <dd>
        {value}
        {children && <> {children}</>}
      </dd>
    </>
  )
}

interface ComponentEntryProps {
  component: MovementComponent
  movement: MovementDefinition
  nameOf: (id: string) => string
  lubricantLabel: ReadonlyMap<string, string>
}

function ComponentEntry({ component: c, movement, nameOf, lubricantLabel }: ComponentEntryProps) {
  const { sources } = movement
  const subparts = movement.components.filter((p) => p.partOf === c.id)
  // Les compléments liés au Journal ne sont chargés qu'à l'ouverture de la fiche.
  const [open, setOpen] = useState(false)

  return (
    <details
      className="component-entry"
      id={componentAnchorId(c.id)}
      onToggle={(e) => {
        const isOpen = e.currentTarget.open
        setOpen(isOpen)
        if (isOpen) recordStudy(movement.id, c.id).catch(() => undefined)
      }}
    >
      <summary>
        <span className="component-entry__ref mono">{c.ref}</span>
        <span className="component-entry__name">
          {c.name}
          {c.quantity > 1 && <span className="mono component-entry__qty"> ×{c.quantity}</span>}
        </span>
      </summary>

      <div className="component-entry__body">
        <p>
          <strong>Fonction.</strong> {c.function}
        </p>
        <p>{c.description}</p>
        <p className="component-entry__basis">
          Pièce : <BasisTag basis={c.basis} sources={sources} />
        </p>

        {c.partOf && (
          <Field title="Sous-ensemble">
            <p>Préassemblé avec : {nameOf(c.partOf)}. Suit cette pièce au montage et au démontage.</p>
          </Field>
        )}
        {subparts.length > 0 && (
          <Field title="Pièces solidaires">
            <p>{subparts.map((p) => p.name).join(' ; ')}.</p>
          </Field>
        )}

        {c.requires.length > 0 && (
          <Field title="Prérequis de montage">
            <p>{c.requires.map(nameOf).join(' ; ')}.</p>
          </Field>
        )}

        {c.links.length > 0 && (
          <Field title="Relations mécaniques">
            <ul>
              {c.links.map((l) => (
                <li key={`${l.kind}-${l.target}`}>
                  {LINK_LABEL[l.kind]} {nameOf(l.target).toLowerCase()}
                  {l.note ? `. ${l.note}` : '.'} <BasisTag basis={l.basis} sources={sources} />
                </li>
              ))}
            </ul>
          </Field>
        )}

        {c.disassembly.length > 0 && (
          <Field title="Démontage">
            <ul>
              {c.disassembly.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </Field>
        )}
        {c.assembly.length > 0 && (
          <Field title="Remontage">
            <ul>
              {c.assembly.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </Field>
        )}

        {c.lubrication.length > 0 && (
          <Field title="Lubrification">
            <ul>
              {c.lubrication.map((p) => (
                <li key={p.location}>
                  {p.location} : {lubricantLabel.get(p.lubricant)?.toLowerCase() ?? p.lubricant}
                  {p.quantity ? ` (${p.quantity})` : ''}. <BasisTag basis={p.basis} sources={sources} />
                </li>
              ))}
            </ul>
          </Field>
        )}

        {c.screw && (
          <Field title="Vissage">
            <p>
              Couple minimum de desserrage : <span className="mono">{formatTorque(c.screw.minLooseningTorqueNcm)}</span>
              {c.screw.leftHandThread ? ' · pas à gauche' : ''}. <BasisTag basis={c.screw.basis} sources={sources} />
            </p>
          </Field>
        )}

        {c.defects.length > 0 && (
          <Field title="Défauts possibles">
            <ul>
              {c.defects.map((d) => (
                <li key={d.id}>
                  <strong>{d.label}</strong> : {d.effect}.{' '}
                  <span className="component-entry__origins">
                    ({d.origins.map((o) => DEFECT_ORIGIN_LABEL[o]).join(', ')})
                  </span>
                </li>
              ))}
            </ul>
            <p className="component-entry__basis">
              <BasisTag basis={{ kind: 'principe' }} sources={sources} />
            </p>
          </Field>
        )}

        {open && (
          <>
            <ComponentDocuments componentId={c.id} />
            <FavoriteButton kind="piece" id={`${movement.id}/${c.id}`} label={`${c.name} (${movement.name})`} path={`/atelier/calibres/${movement.id}?piece=${c.id}`} />
          </>
        )}
      </div>
    </details>
  )
}

function Field({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="component-entry__field">
      <h4>{title}</h4>
      {children}
    </div>
  )
}

function formatTorque(ncm: number): string {
  return `${ncm.toLocaleString('fr-FR', { minimumFractionDigits: 1 })} N·cm`
}
