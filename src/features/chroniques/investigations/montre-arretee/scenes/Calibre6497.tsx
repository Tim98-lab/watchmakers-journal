/**
 * Mouvement Unitas 6497 vu côté ponts, en dessin d'atelier (aplats froids, trait net), pour les
 * décors du « Mystère de la montre arrêtée ». Les positions des axes et les rayons reprennent
 * l'implantation 3D du module Atelier (src/features/atelier/viewer/layout/unitas6497.ts, relevée
 * sur la vue éclatée ETA) : pont de barillet portant le grand rochet, la roue de couronne et
 * le cliquet ; pont de rouage à trois rubis ; pont de balancier et grand balancier.
 * Aucune gravure ni inscription n'est représentée.
 *
 * Unités locales : millimètres, origine à l'axe de la roue de centre, x vers la droite, z vers
 * le bas du dessin ; la tige de remontoir est vers le haut avant rotation.
 */

import { C6497, gearPath, hullPath, MA_LINE, spiralPath } from './geometry6497'

/** Vis à tête fendue, vue de dessus. `slot` : angle de la fente en degrés. */
export function Screw({ x, y, r, slot = 30, fill = '#a9b1b7' }: { x: number; y: number; r: number; slot?: number; fill?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={fill} vectorEffect="non-scaling-stroke" />
      <line x1={x - r * 0.85} y1={y} x2={x + r * 0.85} y2={y} transform={`rotate(${slot} ${x} ${y})`} stroke={MA_LINE} strokeWidth={r * 0.28} />
    </g>
  )
}

/** Rubis serti, vu de dessus : chaton d'acier, pierre rouge. */
export function Jewel({ x, y, r = 0.55 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#d9dee2" vectorEffect="non-scaling-stroke" />
      <circle cx={x} cy={y} r={r * 0.55} fill="#b33a4c" stroke="none" />
      <circle cx={x - r * 0.15} cy={y - r * 0.15} r={r * 0.15} fill="#f2c4cc" stroke="none" />
    </g>
  )
}

/**
 * Le mouvement complet côté ponts. `x`, `y` : centre à l'écran ; `s` : pixels par millimètre ;
 * `tilt` : écrasement vertical (vue légèrement inclinée) ; `rot` : rotation du dessin en degrés.
 */
export function Calibre6497({ x, y, s, tilt = 1, rot = 0, id }: { x: number; y: number; s: number; tilt?: number; rot?: number; id: string }) {
  const { R, barrel, centre, third, seconds, escape, pallet, balance, crownWheel, click } = C6497
  const clip = `${id}-plate`
  const bridge = '#c6ccd1'
  const bridgeHi = '#d6dbdf'
  return (
    <g transform={`translate(${x} ${y}) scale(${s} ${s * tilt}) rotate(${rot})`} stroke={MA_LINE} strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <clipPath id={clip}>
          <circle cx="0" cy="0" r={R - 0.2} />
        </clipPath>
      </defs>
      <g vectorEffect="non-scaling-stroke">
        {/* Tige de remontoir qui sort de la platine */}
        <rect x="-0.45" y={-R - 3.2} width="0.9" height="3.6" fill="#9aa3aa" vectorEffect="non-scaling-stroke" />
        {/* Platine */}
        <circle cx="0" cy="0" r={R} fill="#aeb5bb" vectorEffect="non-scaling-stroke" />
        <circle cx="0" cy="0" r={R - 0.9} fill="none" strokeOpacity="0.35" vectorEffect="non-scaling-stroke" />

        <g clipPath={`url(#${clip})`}>
          {/* Roues du rouage visibles entre les ponts (laiton doré) */}
          <path d={gearPath(seconds[0], seconds[1], 3.8, 40)} fill="#c9a964" strokeOpacity="0.8" vectorEffect="non-scaling-stroke" />
          <path d={gearPath(escape[0], escape[1], 3.0, 15, 0.22, true)} fill="#b9c0c5" strokeOpacity="0.8" vectorEffect="non-scaling-stroke" />
          {/* Ancre et son petit pont */}
          <path d={hullPath([[pallet[0], pallet[1], 0.7], [9.3, 5.6, 0.4], [4.9, 9.2, 0.45], [7.0, 10.7, 0.45]])} fill="#9ea7ad" vectorEffect="non-scaling-stroke" />
          <path d={hullPath([[pallet[0], pallet[1], 1.5], [9.8, 10.8, 1.4], [5.6, 6.4, 1.1]])} fill={bridge} vectorEffect="non-scaling-stroke" />
          <Jewel x={pallet[0]} y={pallet[1]} r={0.5} />
          <Screw x={9.8} y={10.8} r={0.6} slot={70} />
          <Screw x={5.6} y={6.4} r={0.6} slot={10} />

          {/* Pont de rouage à trois rubis */}
          <path d={hullPath([[third[0], third[1], 2.0], [seconds[0], seconds[1], 2.3], [escape[0], escape[1], 2.4], [-4.8, 10.2, 1.4], [6.2, 14.6, 1.4]])} fill={bridge} vectorEffect="non-scaling-stroke" />
          <path d={hullPath([[third[0], third[1], 1.4], [seconds[0], seconds[1], 1.6], [escape[0], escape[1], 1.6]])} fill={bridgeHi} stroke="none" />
          <Jewel x={third[0]} y={third[1]} />
          <Jewel x={seconds[0]} y={seconds[1]} />
          <Jewel x={escape[0]} y={escape[1]} r={0.5} />
          <Screw x={-4.8} y={10.2} r={0.65} slot={40} />
          <Screw x={6.2} y={14.6} r={0.65} slot={-20} />

          {/* Pont de barillet : rochet, roue de couronne, cliquet */}
          <path d={hullPath([[barrel[0], barrel[1], 8.2], [centre[0], centre[1], 2.6], [crownWheel[0], crownWheel[1], 3.4]])} fill={bridge} vectorEffect="non-scaling-stroke" />
          <path d={hullPath([[barrel[0], barrel[1], 7.4], [centre[0], centre[1], 1.8], [crownWheel[0], crownWheel[1], 2.6]])} fill={bridgeHi} stroke="none" />
          <Jewel x={centre[0]} y={centre[1]} />
          <Screw x={-14.5} y={1.5} r={0.7} slot={20} />
          <Screw x={-4.2} y={3.6} r={0.7} slot={-35} />
          <Screw x={-9.5} y={-10.2} r={0.7} slot={60} />
        </g>

        {/* Grand rochet en dents de scie, vis centrale */}
        <path d={gearPath(barrel[0], barrel[1], 6.0, 60, 0.07, true)} fill="#9aa4ab" vectorEffect="non-scaling-stroke" />
        <circle cx={barrel[0]} cy={barrel[1]} r="4.6" fill="none" strokeOpacity="0.3" vectorEffect="non-scaling-stroke" />
        <circle cx={barrel[0]} cy={barrel[1]} r="2.8" fill="none" strokeOpacity="0.2" vectorEffect="non-scaling-stroke" />
        <Screw x={barrel[0]} y={barrel[1]} r={0.95} slot={-15} fill="#b8c0c6" />
        {/* Roue de couronne, sa vis centrale (pas à gauche) */}
        <path d={gearPath(crownWheel[0], crownWheel[1], 3.0, 36, 0.1)} fill="#9aa4ab" vectorEffect="non-scaling-stroke" />
        <circle cx={crownWheel[0]} cy={crownWheel[1]} r="1.2" fill="#b8c0c6" vectorEffect="non-scaling-stroke" />
        <Screw x={crownWheel[0]} y={crownWheel[1]} r={0.7} slot={45} fill="#c4cbd0" />
        {/* Cliquet engagé dans le rochet, son ressort et sa vis */}
        {/* (silhouette élargie par rapport à l'implantation 3D pour rester lisible à petite échelle) */}
        <path d={hullPath([[click[0], click[1], 0.9], [-3.6, -6.4, 0.6], [-4.3, -6.9, 0.25]])} fill="#7f8991" vectorEffect="non-scaling-stroke" />
        <path d="M-1.4 -4.6 q1.2 -1.6 0 -3.2" fill="none" vectorEffect="non-scaling-stroke" />
        <Screw x={click[0]} y={click[1]} r={0.42} slot={0} />

        {/* Balancier et spiral, puis le pont de balancier et la raquette */}
        <circle cx={balance[0]} cy={balance[1]} r="5.8" fill="none" stroke={MA_LINE} strokeWidth="6" vectorEffect="non-scaling-stroke" />
        <circle cx={balance[0]} cy={balance[1]} r="5.8" fill="none" stroke="#c9a85a" strokeWidth="4" vectorEffect="non-scaling-stroke" />
        <path d={`M${balance[0] - 5.6} ${balance[1]} H${balance[0] + 5.6}`} stroke="#a8873e" strokeWidth="2.2" vectorEffect="non-scaling-stroke" />
        <path d={spiralPath(balance[0], balance[1], 0.8, 3.4, 9)} fill="none" strokeWidth="0.8" strokeOpacity="0.7" vectorEffect="non-scaling-stroke" />
        <path d={hullPath([[balance[0], balance[1], 2.2], [15.2, 1.0, 2.6]])} fill={bridge} vectorEffect="non-scaling-stroke" />
        <path d={`M${balance[0]} ${balance[1]} L8.0 3.6`} stroke="#7e878e" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <Jewel x={balance[0]} y={balance[1]} r={0.75} />
        <Screw x={15.2} y={1.0} r={0.7} slot={-50} />
      </g>
    </g>
  )
}
