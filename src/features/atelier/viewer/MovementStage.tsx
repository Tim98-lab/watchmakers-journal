import { Canvas, useThree, type ThreeEvent } from '@react-three/fiber'
import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { PMREMGenerator, PerspectiveCamera, Vector3 } from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import type { View } from './controls'
import { buildPrimitive } from './geometry'
import { stageMetrics, TARGET_Y } from './layout/stage'
import type { MovementLayout, PartLayout } from './layout/types'
import { DIM_MATERIALS, HIGHLIGHT_MATERIALS, MATERIALS } from './materials'
import './viewer.css'

const CAMERA: Record<View, [number, number, number]> = {
  ponts: [0, 44, 30],
  cadran: [0, -44, 30],
}
const TARGET: [number, number, number] = [0, TARGET_Y, 0]
/** Au-delà de ce déplacement (px), un toucher est une rotation, pas une sélection. */
const TAP_TOLERANCE = 6

export interface MovementStageProps {
  layout: MovementLayout
  /** Libellé accessible de la scène. */
  label: string
  describedBy?: string
  /** Pièces affichées (toutes si absent) : les pièces déposées disparaissent de l'établi. */
  visible?: ReadonlySet<string>
  /** Pièces éclairées ; les autres deviennent translucides tant qu'il y en a. */
  highlighted: ReadonlySet<string>
  /** Vue éclatée, de 0 (assemblé) à 1. */
  explode: number
  view: View
  /** Cadre le mouvement assemblé au plus près, sans réserver la place de la vue éclatée. */
  tight?: boolean
  /** À incrémenter pour recadrer la vue. */
  resetKey: number
  onSelect: (componentId: string) => void
  /** Texte affiché si la 3D est indisponible. */
  fallback: string
}

/**
 * Scène 3D d'un mouvement : rotation, zoom, sélection au toucher. Rendu à la demande
 * (`frameloop="demand"`) : aucune image n'est calculée tant que rien ne bouge, pour
 * ménager la batterie de l'iPhone.
 */
export default function MovementStage(props: MovementStageProps) {
  const { layout, label, describedBy, visible, highlighted, explode, view, tight = false, resetKey, onSelect, fallback } = props
  const [webgl] = useState(hasWebGL)
  const parts = visible ? layout.parts.filter((p) => visible.has(p.id)) : layout.parts
  const { explodeStep, frameRadius, assembledRadius } = useMemo(() => stageMetrics(layout), [layout])

  return (
    <div className="viewer__stage" role="region" aria-label={label} aria-describedby={describedBy}>
      {webgl ? (
        <ViewerBoundary fallback={fallback}>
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
            <Controls view={view} resetKey={resetKey} frameRadius={tight ? assembledRadius : frameRadius} />
            {parts.map((part) => (
              <Part
                key={part.id}
                part={part}
                offset={part.layer * explode * explodeStep}
                state={highlighted.size === 0 ? 'normal' : highlighted.has(part.id) ? 'selected' : 'dimmed'}
                onSelect={onSelect}
              />
            ))}
          </Canvas>
        </ViewerBoundary>
      ) : (
        <p className="viewer__fallback">Ce navigateur ne prend pas en charge WebGL : la vue 3D est indisponible. {fallback}</p>
      )}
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
function Controls({ view, resetKey, frameRadius }: { view: View; resetKey: number; frameRadius: number }) {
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
    const distance = frameRadius / Math.sin(Math.min(vFov, hFov) / 2)
    const dir = new Vector3(...CAMERA[view]).normalize()
    camera.position.copy(dir.multiplyScalar(distance).add(new Vector3(...TARGET)))
    controls.target.set(...TARGET)
    controls.maxDistance = distance * 2.5
    controls.update()
    invalidate()
  }, [view, resetKey, aspect, frameRadius, camera, invalidate])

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

class ViewerBoundary extends Component<{ children: ReactNode; fallback: string }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (this.state.failed) {
      return <p className="viewer__fallback">La vue 3D n’a pas pu être affichée sur cet appareil. {this.props.fallback}</p>
    }
    return this.props.children
  }
}
