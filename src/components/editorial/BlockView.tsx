import { FIGURES } from '../figures/registry'
import type { Block, NoteTone } from '../../types/editorial'
import { RichText } from './RichText'
import './editorial.css'

const NOTE_TONE_LABEL: Record<NoteTone, string> = {
  principe: 'Principe',
  attention: 'Attention',
  pedagogique: 'Valeur pédagogique',
  fait: 'Fait documenté',
  fiction: 'Fiction',
}

function BlockItem({ block }: { block: Block }) {
  switch (block.kind) {
    case 'p':
      return (
        <p>
          <RichText text={block.text} />
        </p>
      )
    case 'h':
      return (
        <h3 className="prose__h">
          <RichText text={block.text} />
        </h3>
      )
    case 'list': {
      const items = block.items.map((item) => (
        <li key={item}>
          <RichText text={item} />
        </li>
      ))
      return block.ordered ? <ol>{items}</ol> : <ul>{items}</ul>
    }
    case 'facts':
      return (
        <dl className="prose__facts">
          {block.items.map((f) => (
            <div key={f.term}>
              <dt>{f.term}</dt>
              <dd>
                <RichText text={f.text} />
              </dd>
            </div>
          ))}
        </dl>
      )
    case 'formula':
      return (
        <div className="prose__formula">
          <p className="mono">{block.expr}</p>
          {block.where && (
            <ul>
              {block.where.map((w) => (
                <li key={w}>
                  <RichText text={w} />
                </li>
              ))}
            </ul>
          )}
        </div>
      )
    case 'figure': {
      const Figure = FIGURES[block.figure]
      return (
        <figure className="plate">
          <Figure />
          <figcaption className="plate__caption">
            <RichText text={block.caption} />
          </figcaption>
        </figure>
      )
    }
    case 'note':
      return (
        <aside className={`prose__note prose__note--${block.tone}`}>
          <p className="prose__note-kind mono">{NOTE_TONE_LABEL[block.tone]}</p>
          {block.title && <p className="prose__note-title">{block.title}</p>}
          <p>
            <RichText text={block.text} />
          </p>
        </aside>
      )
    case 'quote':
      return (
        <blockquote className="prose__quote">
          <p>
            <RichText text={block.text} />
          </p>
          <footer>
            <RichText text={block.cite} />
          </footer>
        </blockquote>
      )
  }
}

/** Rendu des blocs rédactionnels d'une leçon, d'une étape d'enquête ou d'un document. */
export function BlockView({ blocks }: { blocks: readonly Block[] }) {
  return (
    <div className="prose">
      {blocks.map((b, i) => (
        <BlockItem key={i} block={b} />
      ))}
    </div>
  )
}
