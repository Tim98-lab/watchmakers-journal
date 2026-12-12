import {
  BoxGeometry,
  BufferGeometry,
  CatmullRomCurve3,
  CylinderGeometry,
  ExtrudeGeometry,
  Path,
  Quaternion,
  Shape,
  TubeGeometry,
  Vector3,
} from 'three'
import { hullOfCircles } from './layout/hull'
import type { Finish, Primitive, Vec2 } from './layout/types'

/** Morceau de géométrie prêt à afficher, en coordonnées du mouvement (mm). */
export interface GeometryPiece {
  geometry: BufferGeometry
  finish: Finish | 'fente'
}

/*
 * Les formes planes sont dessinées dans le plan (x, -z) puis extrudées et basculées de
 * -90° autour de x : la forme se retrouve dans le plan (x, z), l'épaisseur selon +y.
 */
function extrudeFlat(shape: Shape, y: number, thickness: number, curveSegments = 24): BufferGeometry {
  const geometry = new ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false, curveSegments })
  geometry.rotateX(-Math.PI / 2)
  geometry.translate(0, y, 0)
  return geometry
}

function circlePath(path: Path, [x, z]: Vec2, r: number, clockwise = false) {
  path.absarc(x, -z, r, 0, Math.PI * 2, clockwise)
}

/** Contour denté (dentures illustratives : profil trapézoïdal, non cycloïdal). */
function gearShape(at: Vec2, radius: number, teeth: number, bore?: number, spokes?: number): Shape {
  const [cx, cz] = at
  const depth = radius < 1.5 ? radius * 0.25 : Math.min(radius * 0.06, 0.3)
  const root = radius - depth
  const shape = new Shape()
  const pitch = (Math.PI * 2) / teeth
  for (let i = 0; i < teeth; i++) {
    const a = i * pitch
    const pts: [number, number][] = [
      [root, a],
      [radius, a + pitch * 0.2],
      [radius, a + pitch * 0.45],
      [root, a + pitch * 0.65],
    ]
    pts.forEach(([r, ang], k) => {
      const x = cx + r * Math.cos(ang)
      const y = -cz + r * Math.sin(ang)
      if (i === 0 && k === 0) shape.moveTo(x, y)
      else shape.lineTo(x, y)
    })
  }
  shape.closePath()

  if (bore) {
    const hole = new Path()
    circlePath(hole, at, bore, true)
    shape.holes.push(hole)
  }

  // Croisillons : fenêtres entre le moyeu et la serge.
  if (spokes && spokes > 0) {
    const rimInner = root - Math.max(0.35, radius * 0.08)
    const hub = Math.max((bore ?? 0) + 0.45, radius * 0.18)
    const halfArm = Math.max(0.18, radius * 0.045)
    const innerR = hub + 0.2
    const step = (Math.PI * 2) / spokes
    // Bras de largeur constante : l'angle occupé dépend du rayon.
    const outerHalf = halfArm / rimInner
    const innerHalf = halfArm / innerR
    if (rimInner > innerR + 0.3 && step > 2 * innerHalf + 0.1) {
      for (let k = 0; k < spokes; k++) {
        const win = new Path()
        win.absarc(cx, -cz, rimInner, k * step + outerHalf, (k + 1) * step - outerHalf, false)
        win.absarc(cx, -cz, innerR, (k + 1) * step - innerHalf, k * step + innerHalf, true)
        win.closePath()
        shape.holes.push(win)
      }
    }
  }
  return shape
}

function spiralCurve(at: Vec2, y: number, r0: number, r1: number, turns: number, start = 0): CatmullRomCurve3 {
  const steps = Math.max(12, Math.ceil(turns * 48))
  const pts: Vector3[] = []
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const a = start * Math.PI * 2 + t * turns * Math.PI * 2
    const r = r0 + (r1 - r0) * t
    pts.push(new Vector3(at[0] + r * Math.cos(a), y, at[1] + r * Math.sin(a)))
  }
  return new CatmullRomCurve3(pts)
}

const UP = new Vector3(0, 1, 0)

/** Transforme une primitive de l'implantation en géométries Three.js. */
export function buildPrimitive(p: Primitive): GeometryPiece[] {
  switch (p.kind) {
    case 'gear':
      return [
        {
          geometry: extrudeFlat(gearShape(p.at, p.radius, p.teeth, p.bore, p.spokes), p.y, p.thickness),
          finish: p.finish ?? 'dore',
        },
      ]

    case 'cylinder': {
      const h = p.y1 - p.y0
      if (p.inner) {
        const shape = new Shape()
        circlePath(shape, p.at, p.radius)
        const hole = new Path()
        circlePath(hole, p.at, p.inner, true)
        shape.holes.push(hole)
        return [{ geometry: extrudeFlat(shape, p.y0, h, 48), finish: p.finish ?? 'acier' }]
      }
      const geometry = new CylinderGeometry(p.radius, p.radius, h, Math.max(12, Math.ceil(p.radius * 24)))
      geometry.translate(p.at[0], p.y0 + h / 2, p.at[1])
      return [{ geometry, finish: p.finish ?? 'acier' }]
    }

    case 'slab': {
      const pts = hullOfCircles(p.outline, 40, p.clampRadius)
      const shape = new Shape()
      pts.forEach(([x, z], i) => (i === 0 ? shape.moveTo(x, -z) : shape.lineTo(x, -z)))
      shape.closePath()
      return [{ geometry: extrudeFlat(shape, p.y, p.thickness), finish: p.finish ?? 'plaque' }]
    }

    case 'spiral': {
      const curve = spiralCurve(p.at, p.y, p.r0, p.r1, p.turns, p.start)
      const geometry = new TubeGeometry(curve, Math.max(16, Math.ceil(p.turns * 64)), p.wire, 6, false)
      return [{ geometry, finish: p.finish ?? 'spiral' }]
    }

    case 'rod': {
      const from = new Vector3(...p.from)
      const to = new Vector3(...p.to)
      const dir = to.clone().sub(from)
      const geometry = new CylinderGeometry(p.radius, p.radius, dir.length(), 20)
      geometry.applyQuaternion(new Quaternion().setFromUnitVectors(UP, dir.clone().normalize()))
      const mid = from.add(to).multiplyScalar(0.5)
      geometry.translate(mid.x, mid.y, mid.z)
      return [{ geometry, finish: p.finish ?? 'acier' }]
    }

    case 'jewel': {
      const r = p.radius ?? 0.35
      const geometry = new CylinderGeometry(r, r, 0.08, 20)
      geometry.translate(p.at[0], p.y + 0.04, p.at[1])
      return [{ geometry, finish: 'rubis' }]
    }

    case 'screw': {
      const h = Math.max(0.18, p.head * 0.4)
      const sign = p.down ? -1 : 1
      const head = new CylinderGeometry(p.head, p.head, h, 24)
      head.translate(p.at[0], p.y + (sign * h) / 2, p.at[1])
      const slot = new BoxGeometry(p.head * 2.02, h * 0.5, p.head * 0.22)
      slot.translate(p.at[0], p.y + sign * (h - h * 0.24), p.at[1])
      return [
        { geometry: head, finish: 'acier' },
        { geometry: slot, finish: 'fente' },
      ]
    }
  }
}
