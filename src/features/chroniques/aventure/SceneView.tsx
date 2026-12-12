import { useEffect, useRef, useState, type ComponentType, type KeyboardEvent, type MouseEvent } from 'react'
import { centroid, toPoints } from '../engine/geometry'
import type { Character, Hotspot } from '../engine/types'
import { SCENE_HEIGHT, SCENE_WIDTH } from '../investigations/types'

interface SceneViewProps {
  locationId: string
  label: string
  Decor: ComponentType
  hotspots: readonly Hotspot[]
  characters: readonly Character[]
  examined: readonly string[]
  /** Personnages ayant encore un sujet de conversation inédit. */
  newTopics: ReadonlySet<string>
  onExamine: (id: string) => void
  onTalk: (id: string) => void
}

interface Probe {
  n: number
  x: number
  y: number
  /** Toucher dans le vide : la loupe ne trouve rien. */
  miss: boolean
}

const activate = (fn: () => void) => (e: KeyboardEvent) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault()
    fn()
  }
}

/**
 * Décor panoramique exploré en glissant horizontalement. Les objets ne sont pas surlignés :
 * on fouille la scène, et une loupe répond à chaque toucher. Un éclat discret trahit de temps
 * à autre un objet encore inexploré. Objets et personnages restent des boutons accessibles
 * au clavier et aux lecteurs d'écran.
 */
export function SceneView({ locationId, label, Decor, hotspots, characters, examined, newTopics, onExamine, onTalk }: SceneViewProps) {
  const scroller = useRef<HTMLDivElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const [probe, setProbe] = useState<Probe | null>(null)

  // À l'arrivée dans un lieu, on centre le panorama.
  useEffect(() => {
    const el = scroller.current
    if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2
  }, [locationId])

  const show = (x: number, y: number, miss: boolean) => setProbe((p) => ({ n: (p?.n ?? 0) + 1, x, y, miss }))

  const onBackground = (e: MouseEvent<SVGSVGElement>) => {
    if ((e.target as Element).closest('.hotspot')) return
    const ctm = svg.current?.getScreenCTM()
    if (!ctm) return
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse())
    show(p.x, p.y, true)
  }

  return (
    <div className="scene" ref={scroller}>
      <svg ref={svg} className="scene__svg" viewBox={`0 0 ${SCENE_WIDTH} ${SCENE_HEIGHT}`} role="group" aria-label={label} onClick={onBackground}>
        <Decor />
        {characters.map((c) => {
          if (!c.figure) return null
          const [cx] = centroid(c.figure)
          const top = Math.min(...c.figure.map((p) => p[1]))
          return (
            <g
              key={c.id}
              className="hotspot hotspot--character"
              role="button"
              tabIndex={0}
              aria-label={`Parler à ${c.name}`}
              onClick={() => onTalk(c.id)}
              onKeyDown={activate(() => onTalk(c.id))}
            >
              <polygon points={toPoints(c.figure)} />
              {newTopics.has(c.id) && (
                <g transform={`translate(${cx} ${top - 30})`} className="speech">
                  <path d="M-20 -18 H20 V8 H6 L0 18 L-6 8 H-20 Z" />
                  <text y="1" textAnchor="middle">
                    !
                  </text>
                </g>
              )}
            </g>
          )
        })}
        {hotspots.map((h, i) => {
          const [x, y] = centroid(h.shape)
          const seen = examined.includes(h.id)
          const open = () => {
            show(x, y, false)
            onExamine(h.id)
          }
          return (
            <g
              key={h.id}
              className={`hotspot${seen ? ' hotspot--seen' : ''}`}
              role="button"
              tabIndex={0}
              aria-label={`Examiner : ${h.label}${seen ? ' (déjà examiné)' : ''}`}
              onClick={open}
              onKeyDown={activate(open)}
            >
              <polygon points={toPoints(h.shape)} />
              {!seen && (
                <path
                  className="hotspot__twinkle"
                  transform={`translate(${x} ${y})`}
                  style={{ animationDelay: `${(i * 2.3) % 9}s` }}
                  d="M0 -16 L4 -4 L16 0 L4 4 L0 16 L-4 4 L-16 0 L-4 -4 Z"
                />
              )}
            </g>
          )
        })}
        {probe && (
          <g key={probe.n} className={`loupe${probe.miss ? ' loupe--miss' : ''}`} transform={`translate(${probe.x} ${probe.y})`} pointerEvents="none">
            <g className="loupe__body">
              <circle r="38" className="loupe__lens" />
              <circle r="38" className="loupe__rim" />
              <path d="M27 27 L58 58" className="loupe__handle" />
            </g>
          </g>
        )}
      </svg>
    </div>
  )
}
