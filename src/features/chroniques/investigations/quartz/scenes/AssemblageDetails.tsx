/**
 * Détails de l'atelier d'assemblage de Suwa (décembre 1969) : rangée de postes de montage,
 * plateau de mouvements à quartz, moteur pas à pas sous globe, brucelles amagnétiques.
 * Repère 1600 × 1000.
 *
 * Ce fichier porte aussi la trame de points (façon impression offset) commune aux décors
 * « quartz » de Suwa, Bâle et Bienne ; la palette est dans QuartzStyle2.ts.
 */

import { QZ } from './QuartzStyle2'

/**
 * Motif de trame (points en quinconce, inclinés à 45° comme une trame d'imprimerie).
 * À placer dans les `<defs>` du décor ; `id` doit être préfixé par le décor.
 */
export function HalftonePattern({ id, color = QZ.line, step = 7, r = 1.5 }: { id: string; color?: string; step?: number; r?: number }) {
  return (
    <pattern id={id} width={step} height={step} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <circle cx={step / 2} cy={step / 2} r={r} fill={color} />
    </pattern>
  )
}

/** Voile de trame posé sur tout le décor : texture d'impression très discrète. */
export function HalftoneVeil({ id, opacity = 0.055 }: { id: string; opacity?: number }) {
  return <rect width="1600" height="1000" fill={`url(#${id})`} opacity={opacity} stroke="none" pointerEvents="none" />
}

type Pt = readonly [number, number]

/** Point (u, v) d'un quadrilatère [arrière gauche, arrière droit, avant droit, avant gauche]. */
function quadPoint(q: readonly [Pt, Pt, Pt, Pt], u: number, v: number): Pt {
  const top: Pt = [q[0][0] + (q[1][0] - q[0][0]) * u, q[0][1] + (q[1][1] - q[0][1]) * u]
  const bot: Pt = [q[3][0] + (q[2][0] - q[3][0]) * u, q[3][1] + (q[2][1] - q[3][1]) * u]
  return [top[0] + (bot[0] - top[0]) * v, top[1] + (bot[1] - top[1]) * v]
}

/** Chemin fermé d'un quadrilatère. */
function quadPath(q: readonly Pt[]) {
  return `M${q.map((p) => p.join(' ')).join(' L')} Z`
}

/* ------------------------------------------------------------------------------------------ */
/* Rangée de postes (zone `postes` : 60–340 × 200–700)                                         */
/* ------------------------------------------------------------------------------------------ */

/**
 * Un poste de montage vu de face : établi à plateau stratifié, lampe articulée, loupe sur pied,
 * petit plateau de pièces ; éventuellement une monteuse assise derrière (silhouette simple).
 * (x, y) : coin avant gauche du plateau de l'établi ; `s` : échelle (profondeur).
 */
function Station({ x, y, s, worker, look }: { x: number; y: number; s: number; worker?: boolean; look?: 'down' | 'up' }) {
  const w = 260
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeWidth={2 / s > 3 ? 3 : 2 / s}>
      {worker && (
        <g>
          {/* Monteuse assise, vue de face, penchée sur son travail */}
          <path d="M84 -2 Q86 -62 130 -70 Q174 -62 176 -2 Z" fill="#ecebe2" />
          <path d="M150 -66 Q174 -60 176 -2 L156 -2 Q160 -40 150 -66 Z" fill="#cfd0c6" stroke="none" />
          <path d="M96 -26 Q104 -6 124 -4 M164 -26 Q156 -6 136 -4" fill="none" stroke="#9fbcb4" strokeWidth="9" />
          <ellipse cx="130" cy={look === 'down' ? -86 : -92} rx="17" ry="20" fill="#ebcdaa" />
          <path d={`M112 ${look === 'down' ? -90 : -96} Q112 ${look === 'down' ? -118 : -124} 130 ${look === 'down' ? -120 : -126} Q148 ${look === 'down' ? -118 : -124} 148 ${look === 'down' ? -90 : -96} Z`} fill="#f6f5ee" />
          {look === 'down' ? (
            <g>
              {/* Paupières baissées sur le travail */}
              <path d="M119 -86 q3 2 7 0 M134 -86 q3 2 7 0" fill="none" strokeWidth="2" />
              <path d="M127 -76 h6" strokeWidth="1.6" />
            </g>
          ) : (
            <g fill="#2f3230" stroke="none">
              <circle cx="124" cy="-92" r="2" />
              <circle cx="136" cy="-92" r="2" />
            </g>
          )}
        </g>
      )}
      {/* Pieds tubulaires et traverse */}
      <path d={`M10 22 V80 M${w - 10} 22 V80 M10 64 H${w - 10}`} stroke="#6f7573" strokeWidth="6" />
      {/* Plateau : dessus stratifié vert d'eau, chant de teck */}
      <path d={`M14 -26 L${w - 14} -26 L${w} 0 L0 0 Z`} fill="#c3cfc5" />
      <path d={`M0 0 H${w} V22 H0 Z`} fill="#9a6a3e" />
      <path d="M180 2 h60 v18 h-60 Z" fill="#8a5e36" strokeWidth="1.4" />
      <circle cx="210" cy="11" r="2.4" fill="#c9c6bb" strokeWidth="1" />
      {/* Petit plateau de pièces */}
      <path d="M96 -18 L156 -18 L160 -6 L92 -6 Z" fill="#3f7a7a" />
      <path d="M114 -18 L112 -6 M134 -18 L134 -6" strokeWidth="1" strokeOpacity="0.6" />
      {/* Loupe sur pied */}
      <path d="M54 -6 V-34 L70 -46" fill="none" stroke="#6f7573" strokeWidth="3" />
      <ellipse cx="54" cy="-4" rx="12" ry="3" fill="#5a5e5c" />
      <circle cx="76" cy="-50" r="10" fill="#dfe8e6" fillOpacity="0.7" />
      {/* Lampe articulée : socle, deux bras, réflecteur conique */}
      {/* (réflecteur à droite de la monteuse, pour laisser voir son visage) */}
      <ellipse cx="226" cy="-14" rx="16" ry="4" fill="#c9973f" />
      <path d="M226 -14 L248 -104 L204 -96" fill="none" stroke="#c9973f" strokeWidth="5" />
      <path d="M226 -14 L248 -104 L204 -96" fill="none" strokeWidth="1" />
      <circle cx="248" cy="-104" r="4" fill="#8a6a2a" />
      <path d="M186 -104 L216 -88 L206 -64 L170 -80 Z" fill="#c9973f" />
      <path d="M170 -80 L206 -64" stroke="#fbf4d8" strokeWidth="4" />
    </g>
  )
}

/** Rangée de trois postes qui s'enfoncent vers le fond de l'atelier, deux monteuses au travail. */
export function AssemblyStations() {
  return (
    <g>
      <Station x={135} y={388} s={0.52} worker look="down" />
      <Station x={105} y={478} s={0.72} worker look="down" />
      <Station x={70} y={600} s={1} />
      {/* Tabouret du poste vide, assise orange */}
      <path d="M188 640 v56 M222 640 v56" stroke="#6f7573" strokeWidth="5" />
      <ellipse cx="205" cy="636" rx="34" ry="9" fill="#c3622d" strokeWidth="2" />
    </g>
  )
}

/* ------------------------------------------------------------------------------------------ */
/* Plateau de mouvements (zone `plateau` : 560–760 × 580–690)                                  */
/* ------------------------------------------------------------------------------------------ */

/** Pile bouton argentée. */
function Battery() {
  return (
    <g>
      <ellipse cx="0" cy="3" rx="13" ry="6" fill="#8a8e8c" strokeWidth="1.2" />
      <path d="M-13 3 V-1 M13 3 V-1" strokeWidth="1.2" />
      <ellipse cx="0" cy="-1" rx="13" ry="6" fill="#d6d9d6" strokeWidth="1.2" />
      <ellipse cx="0" cy="-1" rx="7" ry="3" fill="#eef0ee" strokeWidth="0.8" />
      <path d="M-3 -1 h6 M0 -3 v4" strokeWidth="1" />
    </g>
  )
}

/** Circuit : petite plaquette verte, composants et pistes de cuivre. */
function Circuit() {
  return (
    <g>
      <path d="M-16 -8 L14 -8 L17 7 L-17 7 Z" fill="#4f7a5a" strokeWidth="1.2" />
      <rect x="-10" y="-5" width="9" height="6" fill="#2a2c2c" strokeWidth="0.8" />
      <rect x="3" y="-4" width="7" height="5" fill="#2a2c2c" strokeWidth="0.8" />
      <path d="M-12 4 h22 M-1 -2 h4 M-6 1 v3" stroke={QZ.brass} strokeWidth="1" />
      {[-13, -9, 9, 13].map((cx) => (
        <circle key={cx} cx={cx} cy="4.5" r="1" fill={QZ.brass} stroke="none" />
      ))}
    </g>
  )
}

/** Capsule du résonateur à quartz : petit cylindre métallique et ses deux fils. */
function CrystalCapsule() {
  return (
    <g>
      <path d="M-14 -4 Q-14 -7 -11 -7 H8 Q11 -7 11 -4 V3 Q11 6 8 6 H-11 Q-14 6 -14 3 Z" fill="#c9ccc9" strokeWidth="1.2" />
      <path d="M-10 -4 H7" stroke="#ffffff" strokeWidth="1.4" />
      <path d="M11 -2 h7 M11 2 h9" strokeWidth="1" />
      <path d="M-14 -7 v13" strokeWidth="1" />
    </g>
  )
}

/** Moteur pas à pas miniature : stator, bobine de cuivre, rotor. */
function MiniMotor() {
  return (
    <g>
      <path d="M-16 -6 H10 Q16 -6 16 0 Q16 6 10 6 H-16 Z" fill={QZ.steel} strokeWidth="1.2" />
      <rect x="-14" y="-5" width="16" height="10" rx="2" fill={QZ.copper} strokeWidth="1" />
      <path d="M-10 -5 v10 M-6 -5 v10 M-2 -5 v10" strokeWidth="0.7" strokeOpacity="0.6" />
      <circle cx="10" cy="0" r="4" fill="#3a3c3e" strokeWidth="1" />
    </g>
  )
}

/** Deux mobiles de laiton du rouage. */
function Wheels() {
  return (
    <g>
      <circle cx="-6" cy="0" r="9" fill={QZ.brass} stroke="#7a5a1a" strokeWidth="2.6" strokeDasharray="1.6 1.4" />
      <circle cx="-6" cy="0" r="5" fill="none" strokeWidth="0.8" />
      <circle cx="-6" cy="0" r="1.4" fill={QZ.line} stroke="none" />
      <circle cx="10" cy="2" r="6" fill={QZ.brass} stroke="#7a5a1a" strokeWidth="2.2" strokeDasharray="1.4 1.2" />
      <circle cx="10" cy="2" r="1.2" fill={QZ.line} stroke="none" />
    </g>
  )
}

/** Jeu d'aiguilles : heures, minutes, trotteuse. */
function Hands() {
  return (
    <g>
      <path d="M-14 -1 L4 -3 L6 0 L4 3 Z" fill="#e8e4d6" strokeWidth="1" />
      <path d="M-16 6 L12 4 L14 7 L12 9 Z" fill="#e8e4d6" strokeWidth="1" />
      <path d="M-14 -7 L16 -9" stroke={QZ.orange} strokeWidth="1.4" />
      <circle cx="-14" cy="-7" r="1.6" fill={QZ.orange} stroke="none" />
    </g>
  )
}

const TRAY: readonly [Pt, Pt, Pt, Pt] = [
  [588, 614],
  [734, 614],
  [752, 684],
  [568, 684],
]

/**
 * Plateau de mouvements à alvéoles (bakélite bleu-vert) : au fond la pile, le circuit et la
 * capsule du quartz ; devant le moteur, le rouage et les aiguilles.
 */
export function MovementTray() {
  const items = [<Battery key="p" />, <Circuit key="c" />, <CrystalCapsule key="q" />, <MiniMotor key="m" />, <Wheels key="r" />, <Hands key="a" />]
  const inner: readonly [Pt, Pt, Pt, Pt] = [quadPoint(TRAY, 0.04, 0.1), quadPoint(TRAY, 0.96, 0.1), quadPoint(TRAY, 0.96, 0.92), quadPoint(TRAY, 0.04, 0.92)]
  return (
    <g>
      {/* Ombre et bord épais du plateau */}
      <path d={quadPath(TRAY)} fill="#1e2020" opacity="0.25" stroke="none" transform="translate(4 5)" />
      <path d={`M568 684 L752 684 L752 692 L568 692 Z`} fill={QZ.tealDark} strokeWidth="1.8" />
      <path d={quadPath(TRAY)} fill={QZ.teal} strokeWidth="2" />
      <path d={quadPath(inner)} fill="#356a6a" strokeWidth="1.2" />
      {/* Cloisons des alvéoles : 3 colonnes, 2 rangées */}
      {[1 / 3, 2 / 3].map((u) => {
        const a = quadPoint(inner, u, 0)
        const b = quadPoint(inner, u, 1)
        return <path key={u} d={`M${a[0]} ${a[1]} L${b[0]} ${b[1]}`} stroke="#5e9a98" strokeWidth="3" />
      })}
      {(() => {
        const a = quadPoint(inner, 0, 0.5)
        const b = quadPoint(inner, 1, 0.5)
        return <path d={`M${a[0]} ${a[1]} L${b[0]} ${b[1]}`} stroke="#5e9a98" strokeWidth="3" />
      })()}
      {items.map((item, i) => {
        const col = i % 3
        const row = Math.floor(i / 3)
        const [cx, cy] = quadPoint(inner, (col + 0.5) / 3, (row + 0.5) / 2)
        return (
          <g key={i} transform={`translate(${cx} ${cy}) scale(${row === 0 ? 1.05 : 1.2})`}>
            {item}
          </g>
        )
      })}
      {/* Étiquette de lot, sans inscription lisible */}
      <path d="M640 686 h40 v5 h-40 Z" fill={QZ.paper} strokeWidth="1" />
    </g>
  )
}

/* ------------------------------------------------------------------------------------------ */
/* Moteur pas à pas sous globe (zone `moteur` : 800–940 × 580–690)                             */
/* ------------------------------------------------------------------------------------------ */

/**
 * Moteur pas à pas présenté sous un petit globe de verre, grossi par la loupe : stator en
 * fer doux, bobine de fil de cuivre, rotor aimanté (pôles colorés) et son pignon.
 */
export function SteppingMotorDome() {
  return (
    <g>
      <ellipse cx="872" cy="684" rx="62" ry="9" fill="#1e2020" opacity="0.25" stroke="none" />
      {/* Socle noir */}
      <path d="M814 672 H930 V682 Q872 692 814 682 Z" fill="#2a2c2c" strokeWidth="1.8" />
      <ellipse cx="872" cy="672" rx="58" ry="8" fill="#3e4242" strokeWidth="1.8" />
      {/* Platine de présentation */}
      <ellipse cx="872" cy="668" rx="44" ry="5" fill="#d6d9d6" strokeWidth="1.2" />
      {/* Stator : U de fer doux */}
      <path d="M828 664 V626 H890 V638 H842 V652 H890 V664 Z" fill={QZ.steel} strokeWidth="1.6" />
      {/* Bobine de cuivre sur le bras du stator */}
      <rect x="834" y="620" width="40" height="24" rx="5" fill={QZ.copper} strokeWidth="1.6" />
      {[840, 846, 852, 858, 864, 870].map((x) => (
        <path key={x} d={`M${x} 621 v22`} stroke="#8a4e22" strokeWidth="1" />
      ))}
      <path d="M836 624 h36" stroke="#e8a66a" strokeWidth="1.6" />
      <path d="M874 626 q10 -6 14 -2 M874 640 q12 6 16 2" fill="none" stroke={QZ.copper} strokeWidth="1.2" />
      {/* Rotor aimanté : deux demi-disques de couleur, pignon */}
      <circle cx="902" cy="645" r="15" fill="#d8d8d0" strokeWidth="1.6" />
      <path d="M902 630 A15 15 0 0 1 902 660 Z" fill={QZ.orange} strokeWidth="1.2" />
      <path d="M902 630 A15 15 0 0 0 902 660 Z" fill="#4c5866" strokeWidth="1.2" />
      <circle cx="902" cy="645" r="5" fill={QZ.brass} stroke="#7a5a1a" strokeWidth="2" strokeDasharray="1.4 1.2" />
      <circle cx="902" cy="645" r="1.6" fill={QZ.line} stroke="none" />
      {/* Globe de verre */}
      <path d="M818 672 V626 Q818 588 872 588 Q926 588 926 626 V672" fill="#dfeceb" fillOpacity="0.22" strokeWidth="2" />
      <path d="M828 660 V630 Q828 602 852 596" fill="none" stroke="#ffffff" strokeWidth="3.4" strokeOpacity="0.85" />
      <path d="M914 640 V628 Q914 612 904 604" fill="none" stroke="#ffffff" strokeWidth="2" strokeOpacity="0.6" />
      <ellipse cx="872" cy="590" rx="7" ry="3" fill="#cfdcdc" strokeWidth="1.2" />
    </g>
  )
}

/* ------------------------------------------------------------------------------------------ */
/* Brucelles amagnétiques (zone `brucelles` : 380–520 × 600–700)                                */
/* ------------------------------------------------------------------------------------------ */

/** Brucelles en alliage non magnétique (teinte bronze clair), posées sur un tapis d'établi. */
export function NonMagneticTweezers() {
  return (
    <g>
      {/* Tapis de caoutchouc vert */}
      <path d="M402 626 L504 626 L514 690 L390 690 Z" fill="#5e7a62" strokeWidth="2" />
      <path d="M390 690 L514 690 L514 695 L390 695 Z" fill="#46604a" strokeWidth="1.4" />
      {/* Ombre des brucelles */}
      <path d="M412 680 Q458 660 502 640" fill="none" stroke="#1e2020" strokeOpacity="0.3" strokeWidth="10" transform="translate(2 6)" />
      {/* Deux lames soudées à la tête (à gauche), écartées au milieu, jointes aux pointes */}
      <path d="M412 680 Q466 672 502 640" fill="none" strokeWidth="8" />
      <path d="M412 680 Q466 672 502 640" fill="none" stroke="#c4a96e" strokeWidth="5" />
      <path d="M412 678 Q448 646 502 639" fill="none" strokeWidth="8" />
      <path d="M412 678 Q448 646 502 639" fill="none" stroke="#dcc590" strokeWidth="5" />
      <path d="M418 676 Q450 652 490 643" fill="none" stroke="#f6ecd0" strokeWidth="1.4" />
      {/* Stries de préhension */}
      <path d="M440 662 l5 4 M446 659 l5 4 M452 656 l5 4" stroke="#8a7244" strokeWidth="1.2" />
      <path d="M408 676 h8 v6 h-8 Z" fill="#b89a5e" strokeWidth="1.4" />
      {/* Tournevis d'horloger à côté */}
      <path d="M430 640 L476 632" stroke={QZ.teal} strokeWidth="5" />
      <path d="M476 632 L494 629" stroke={QZ.steel} strokeWidth="2" />
      <path d="M424 641 L432 640" stroke="#9a9e9c" strokeWidth="6" />
    </g>
  )
}
