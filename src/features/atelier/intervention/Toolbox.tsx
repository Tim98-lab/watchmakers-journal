import type { LubricantId, MovementDefinition } from '../../../simulation/types'
import { ToolIcon } from './ToolIcons'
import { TOOLS, toolDef, type ToolId } from './tools'

/** Râtelier d'outils : un outil en main à la fois. */
export function ToolRail({ tool, onTool }: { tool: ToolId; onTool: (t: ToolId) => void }) {
  return (
    <div className="toolrail" role="toolbar" aria-label="Outils">
      {TOOLS.map((t) => (
        <button
          key={t.id}
          type="button"
          className="toolrail__tool"
          aria-pressed={tool === t.id}
          aria-label={t.name}
          onClick={() => onTool(t.id)}
        >
          <ToolIcon tool={t.id} />
          <span className="toolrail__name">{t.name}</span>
        </button>
      ))}
    </div>
  )
}

/** Choix en attente après un geste : sens de vissage, point à huiler, remplacement. */
export type Pending =
  | { kind: 'direction'; name: string }
  | { kind: 'points'; name: string; points: { key: string; label: string; state: string }[] }
  | { kind: 'confirmer'; name: string }

interface ToolContextProps {
  movement: MovementDefinition
  tool: ToolId
  guidance: string
  pending: Pending | null
  onDirection: (d: 'anti-horaire' | 'horaire') => void
  onPoint: (key: string) => void
  onConfirm: () => void
  onCancel: () => void
  pot: LubricantId | null
  onPot: (p: LubricantId) => void
  basket: readonly string[]
  onWash: () => void
  onEmptyBasket: () => void
  wound: boolean
  onDesarmer: () => void
  onRemonter: () => void
  /** Calibre automatique : la masse peut être tournée à la main. */
  automatic: boolean
  onMasse: () => void
}

/**
 * Bandeau de l'outil en main : à quoi il sert, et ses commandes propres (pots de
 * l'huilier, panier de lavage, remontoir). Un choix en attente passe devant.
 */
export function ToolContext(p: ToolContextProps) {
  if (p.pending) {
    const { pending } = p
    return (
      <div className="toolctx toolctx--ask" role="group" aria-label="Choix en attente">
        {pending.kind === 'direction' && (
          <>
            <p className="toolctx__text">
              <strong>{pending.name}</strong> : dans quel sens tourner le tournevis ?
            </p>
            <div className="toolctx__row">
              <button type="button" className="toolctx__btn toolctx__btn--big" onClick={() => p.onDirection('anti-horaire')}>
                <span aria-hidden="true">↺</span> Anti-horaire
              </button>
              <button type="button" className="toolctx__btn toolctx__btn--big" onClick={() => p.onDirection('horaire')}>
                <span aria-hidden="true">↻</span> Horaire
              </button>
              <button type="button" className="toolctx__btn toolctx__btn--quiet" onClick={p.onCancel}>
                Annuler
              </button>
            </div>
          </>
        )}
        {pending.kind === 'points' && (
          <>
            <p className="toolctx__text">
              <strong>{pending.name}</strong> : touchez le point à huiler.
            </p>
            <ul className="toolctx__points">
              {pending.points.map((pt) => (
                <li key={pt.key}>
                  <button type="button" className="toolctx__point" onClick={() => p.onPoint(pt.key)}>
                    <span>{pt.label}</span>
                    <span className="mono">{pt.state}</span>
                  </button>
                </li>
              ))}
            </ul>
            <button type="button" className="toolctx__btn toolctx__btn--quiet" onClick={p.onCancel}>
              Terminé
            </button>
          </>
        )}
        {pending.kind === 'confirmer' && (
          <>
            <p className="toolctx__text">
              Remplacer <strong>{pending.name.toLowerCase()}</strong> par une fourniture neuve ?
            </p>
            <div className="toolctx__row">
              <button type="button" className="toolctx__btn" onClick={p.onConfirm}>
                Remplacer
              </button>
              <button type="button" className="toolctx__btn toolctx__btn--quiet" onClick={p.onCancel}>
                Annuler
              </button>
            </div>
          </>
        )}
      </div>
    )
  }

  const def = toolDef(p.tool)
  return (
    <div className="toolctx" role="group" aria-label={`Outil en main : ${def.name}`}>
      <p className="toolctx__text">
        {p.tool === 'main' ? (
          p.guidance
        ) : (
          <>
            <strong>{def.name}.</strong> {def.usage}
          </>
        )}
      </p>

      {p.tool === 'cle' && (
        <div className="toolctx__row">
          <button type="button" className={`toolctx__btn${p.wound ? '' : ' is-unavailable'}`} aria-disabled={!p.wound} onClick={p.onDesarmer}>
            Désarmer
          </button>
          <button type="button" className={`toolctx__btn${p.wound ? ' is-unavailable' : ''}`} aria-disabled={p.wound} onClick={p.onRemonter}>
            Armer
          </button>
          {p.automatic && (
            <button type="button" className={`toolctx__btn${p.wound ? ' is-unavailable' : ''}`} aria-disabled={p.wound} onClick={p.onMasse}>
              Tourner la masse
            </button>
          )}
        </div>
      )}

      {p.tool === 'huilier' && (
        <div className="pots" role="radiogroup" aria-label="Pots d’huile">
          {p.movement.lubricants.map((l) => (
            <button
              key={l.id}
              type="button"
              role="radio"
              aria-checked={p.pot === l.id}
              className={`pot pot--${l.id}`}
              onClick={() => p.onPot(l.id)}
              title={l.products.join(', ')}
            >
              <span className="pot__jar" aria-hidden="true" />
              <span className="pot__label">{l.label}</span>
            </button>
          ))}
        </div>
      )}

      {p.tool === 'lavage' && (
        <div className="toolctx__row">
          <span className="basket mono" aria-live="polite">
            Panier : {p.basket.length} pièce{p.basket.length > 1 ? 's' : ''}
          </span>
          <button
            type="button"
            className={`toolctx__btn${p.basket.length === 0 ? ' is-unavailable' : ''}`}
            aria-disabled={p.basket.length === 0}
            onClick={p.onWash}
          >
            Lancer le cycle
          </button>
          {p.basket.length > 0 && (
            <button type="button" className="toolctx__btn toolctx__btn--quiet" onClick={p.onEmptyBasket}>
              Vider
            </button>
          )}
        </div>
      )}
    </div>
  )
}
