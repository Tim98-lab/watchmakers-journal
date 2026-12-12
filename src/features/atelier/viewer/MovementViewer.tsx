import { Canvas, useThree, type ThreeEvent } from '@react-three/fiber'
import { Component, useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react'
import { PMREMGenerator, PerspectiveCamera, Vector3 } from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { CATEGORY_LABEL, CATEGORY_ORDER } from '../../../simulation/movements'
import type { MovementDefinition } from '../../../simulation/types'
import { buildPrimitive } from './geometry'
import type { MovementLayout, PartLayout } from './layout/types'
import { DIM_MATERIALS, HIGHLIGHT_MATERIALS, MATERIALS } from './materials'
import './viewer.css'

type View = 'ponts' | 'cadran'

const CAMERA: Record<View, [number, number, number]> = {
  ponts: [0, 44, 30],
  cadran: [0, -44, 30],
}
const TARGET: [number, number, number] = [0, 1.5, 0]
/** Rayon (mm) de la sphère à cadrer : platine et marge pour la vue éclatée. */
const FRAME_RADIUS = 21
/** Écart vertical (mm) par rang d'éclatement, vue éclatée au maximum. */
const EXPLODE_STEP = 2.4
/** Au-delà de ce déplacement (px), un toucher est une rotation, pas une sélection. */
const TAP_TOLERANCE = 6

interface MovementViewerProps {
  movement: MovementDefinition
  layout: MovementLayout
  /** Ouvre la fiche complète du composant dans la nomenclature. */
  onOpenSheet: (componentId: string) => void
}

/**
 * Visualisation 3D manipulable d'un mouvement : rotation, zoom, vue éclatée et
 * sélection des composants. Rendu à la demande (`frameloop="demand"`) : aucune image
 * n'est calculée tant que rien ne bouge, pour ménager la batterie de l'iPhone.
 */
export default function MovementViewer({ movement, layout, onOpenSheet }: MovementViewerProps) {
  const [selected, setSelected] = useState<string | null>(null)
  const [explode, setExplode] = useState(0)
  const [view, setView] = useState<View>('ponts')
  const [resetKey, setResetKey] = useState(0)
  const [webgl] = useState(hasWebGL)
  const ids = { explode: useId(), select: useId(), hint: useId() }

  const byId = useMemo(() => new Map(movement.components.map((c) => [c.id, c])), [movement])
  const component = selected ? byId.get(selected) : undefined
  // Sélectionner un sous-ensemble (barillet complet, balancier…) éclaire ses pièces.
  const highlighted = useMemo(() => {
    if (!selected) return new Set<string>()
    return new Set([selected, ...movement.components.filter((c) => c.partOf === selected).map((c) => c.id)])
  }, [selected, movement])

  const chooseView = (v: View) => {
    setView(v)
    setResetKey((k) => k + 1)
  }

  return (
    <div className="viewer">
      <div className="viewer__stage" role="region" aria-label={`Modèle 3D du ${movement.name}`} aria-describedby={ids.hint}>
        {webgl ? (
          <ViewerBoundary>
            <Canvas
              camera={{ position: CAMERA.ponts, fov: 35, near: 0.5, far: 400 }}
              frameloop="demand"
              dpr={[1, 2]}
              gl={{ antialias: true }}
            >
              <ambientLight intensity={0.25} />
              <directionalLight position={[20, 40, 25]} intensity={1.6} />
              <directionalLight position={[-25, -30, 10]} intensity={0.6} />
              <Environment />
              <Controls view={view} resetKey={resetKey} />
              {layout.parts.map((part) => (
                <Part
                  key={part.id}
                  part={part}
                  offset={part.layer * explode * EXPLODE_STEP}
                  state={highlighted.size === 0 ? 'normal' : highlighted.has(part.id) ? 'selected' : 'dimmed'}
                  onSelect={setSelected}
                />
              ))}
            </Canvas>
          </ViewerBoundary>
        ) : (
          <p className="viewer__fallback">
            Ce navigateur ne prend pas en charge WebGL : la vue 3D est indisponible. La nomenclature ci-dessous reste
            consultable.
          </p>
        )}
      </div>
      <p id={ids.hint} className="viewer__hint">
        Un doigt : rotation · deux doigts : zoom et déplacement · toucher une pièce : identification.
      </p>

      <div className="viewer__controls">
        <div className="viewer__views" role="group" aria-label="Côté observé">
          <button type="button" className="viewer__button" aria-pressed={view === 'ponts'} onClick={() => chooseView('ponts')}>
            Côté ponts
          </button>
          <button type="button" className="viewer__button" aria-pressed={view === 'cadran'} onClick={() => chooseView('cadran')}>
            Côté cadran
          </button>
          <button type="button" className="viewer__button" onClick={() => setResetKey((k) => k + 1)}>
            Recentrer
          </button>
        </div>

        <div className="viewer__field">
          <label htmlFor={ids.explode}>Vue éclatée</label>
          <input
            id={ids.explode}
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={explode}
            onChange={(e) => setExplode(Number(e.target.value))}
            aria-valuetext={`${Math.round(explode * 100)} %`}
          />
        </div>

        <div className="viewer__field">
          <label htmlFor={ids.select}>Pièce</label>
          <select id={ids.select} value={selected ?? ''} onChange={(e) => setSelected(e.target.value || null)}>
            <option value="">Aucune sélection</option>
            {CATEGORY_ORDER.map((cat) => {
              const parts = movement.components.filter((c) => c.category === cat)
              if (parts.length === 0) return null
              return (
                <optgroup key={cat} label={CATEGORY_LABEL[cat]}>
                  {parts.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.ref} · {c.name}
                    </option>
                  ))}
                </optgroup>
              )
            })}
          </select>
        </div>
      </div>

      <div className="viewer__panel" aria-live="polite">
        {component ? (
          <>
            <p className="viewer__panel-kicker mono">
              {component.ref} · {CATEGORY_LABEL[component.category]}
              {component.quantity > 1 ? ` · ×${component.quantity}` : ''}
            </p>
            <h3 className="viewer__panel-title">{component.name}</h3>
            <p>{component.function}</p>
            {component.partOf && (
              <p className="viewer__panel-note">Fait partie de : {byId.get(component.partOf)?.name ?? component.partOf}.</p>
            )}
            <div className="viewer__panel-actions">
              <button type="button" className="viewer__button" onClick={() => onOpenSheet(component.id)}>
                Fiche complète
              </button>
              <button type="button" className="viewer__button viewer__button--quiet" onClick={() => setSelected(null)}>
                Désélectionner
              </button>
            </div>
          </>
        ) : (
          <p className="viewer__panel-note">Touchez une pièce ou choisissez-la dans la liste pour l’identifier.</p>
        )}
      </div>

      <p className="notice">{layout.fidelityNote}</p>
    </div>
  )
}

/* ---------- Scène ---------- */

function Part({
  part,
  offset,
  state,
  onSelect,
}: {
  part: PartLayout
  offset: number
  state: 'normal' | 'selected' | 'dimmed'
  onSelect: (id: string) => void
}) {
  const pieces = useMemo(() => part.primitives.flatMap(buildPrimitive), [part])
  useEffect(() => () => pieces.forEach((p) => p.geometry.dispose()), [pieces])
  const materials = state === 'selected' ? HIGHLIGHT_MATERIALS : state === 'dimmed' ? DIM_MATERIALS : MATERIALS

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    if (e.delta > TAP_TOLERANCE) return
    e.stopPropagation()
    onSelect(part.id)
  }

  return (
    <group position-y={offset} onClick={handleClick}>
      {pieces.map((p, i) => (
        <mesh key={i} geometry={p.geometry} material={materials[p.finish]} />
      ))}
    </group>
  )
}

/** Commandes orbitales de Three.js (rotation, zoom, déplacement ; tactile compris). */
function Controls({ view, resetKey }: { view: View; resetKey: number }) {
  const { camera, gl, invalidate } = useThree()
  const ref = useRef<OrbitControls | null>(null)

  useEffect(() => {
    const controls = new OrbitControls(camera, gl.domElement)
    controls.minDistance = 16
    controls.target.set(...TARGET)
    controls.update()
    const onChange = () => invalidate()
    controls.addEventListener('change', onChange)
    ref.current = controls
    return () => {
      controls.removeEventListener('change', onChange)
      controls.dispose()
      ref.current = null
    }
  }, [camera, gl, invalidate])

  // Cadrage : tout le mouvement dans le champ, y compris en portrait (écran étroit).
  const aspect = useThree((s) => (s.size.height > 0 ? s.size.width / s.size.height : 1))
  useEffect(() => {
    const controls = ref.current
    if (!controls || !(camera instanceof PerspectiveCamera)) return
    const vFov = (camera.fov * Math.PI) / 180
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect)
    const distance = FRAME_RADIUS / Math.sin(Math.min(vFov, hFov) / 2)
    const dir = new Vector3(...CAMERA[view]).normalize()
    camera.position.copy(dir.multiplyScalar(distance).add(new Vector3(...TARGET)))
    controls.target.set(...TARGET)
    controls.maxDistance = distance * 2.5
    controls.update()
    invalidate()
  }, [view, resetKey, aspect, camera, invalidate])

  return null
}

/** Éclairage d'ambiance pour les reflets métalliques, généré localement (aucun fichier externe). */
function Environment() {
  const gl = useThree((s) => s.gl)
  const texture = useMemo(() => {
    const pmrem = new PMREMGenerator(gl)
    const room = new RoomEnvironment()
    const env = pmrem.fromScene(room, 0.04).texture
    room.dispose()
    pmrem.dispose()
    return env
  }, [gl])
  useEffect(() => () => texture.dispose(), [texture])
  // Attachée à la scène (parent direct) comme carte d'environnement.
  return <primitive object={texture} attach="environment" />
}

/* ---------- Robustesse ---------- */

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'))
  } catch {
    return false
  }
}

class ViewerBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (this.state.failed) {
      return (
        <p className="viewer__fallback">
          La vue 3D n’a pas pu être affichée sur cet appareil. La nomenclature ci-dessous reste consultable.
        </p>
      )
    }
    return this.props.children
  }
}
