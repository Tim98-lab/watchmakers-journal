/**
 * Instruments du cabinet de Ferdinand Berthoud : horloge marine en suspension à la Cardan,
 * pendule astronomique, globe et carte de l'Atlantique. Repère 1600 × 1000 ; les dégradés
 * `ber-*` sont définis par BerthoudScene.
 */
import { PARIS_OUT } from './BreguetDetails'

const OUT = PARIS_OUT

/**
 * Horloge marine dans sa boîte, sur une sellette. La boîte est inclinée (calée d'un côté) pour
 * faire voir le principe : l'anneau extérieur pivote sur un axe gauche-droite porté par la
 * boîte et s'incline avec elle ; l'anneau intérieur pivote sur un axe avant-arrière porté par
 * l'anneau extérieur et rattrape l'inclinaison : le mouvement reste horizontal. Reconstitution.
 */
export function MarineClock() {
  return (
    <g>
      {/* Sellette à trois pieds */}
      <ellipse cx="740" cy="900" rx="110" ry="11" fill="#0e1420" opacity="0.4" stroke="none" filter="url(#ber-blur)" />
      <path d="M740 700 L740 850 M740 850 L680 896 M740 850 L800 896 M740 850 L744 900" fill="none" stroke="#4a2c1e" strokeWidth="9" />
      <rect x="726" y="760" width="28" height="26" rx="4" fill="url(#ber-gilt)" strokeWidth="1.6" />
      <path d="M636 684 L844 684 L850 700 L630 700 Z" fill="url(#ber-acajou)" strokeWidth="2.4" />
      {/* Cale glissée sous la boîte */}
      <path d="M786 684 L838 684 L838 664 Z" fill="#b48a5a" strokeWidth="1.8" />

      {/* Boîte inclinée : couvercle ouvert, intérieur, montants des pivots */}
      <g transform="rotate(-8 660 680)">
        <rect x="672" y="494" width="160" height="80" rx="2" fill="url(#ber-acajou)" strokeWidth="2.2" />
        <rect x="684" y="504" width="136" height="60" fill="none" strokeWidth="1.4" strokeOpacity="0.6" />
        <path d="M660 590 L820 590 L832 574 L672 574 Z" fill="#2a1a12" strokeWidth="2" />
        <rect x="662" y="526" width="10" height="64" fill="url(#ber-brass)" strokeWidth="1.6" />
        <rect x="808" y="526" width="10" height="64" fill="url(#ber-brass)" strokeWidth="1.6" />
      </g>

      {/* Cuve du mouvement, qui pend sous les anneaux et reste d'aplomb */}
      <path d="M672 520 Q676 590 718 596 Q760 590 764 520 Z" fill="url(#ber-brass)" strokeWidth="2" />

      <g transform="rotate(-8 660 680)">
        {/* Face avant de la boîte */}
        <rect x="660" y="590" width="160" height="90" rx="2" fill="url(#ber-acajou)" strokeWidth="2.4" />
        <rect x="674" y="602" width="132" height="66" fill="none" strokeWidth="1.4" strokeOpacity="0.6" />
        <rect x="732" y="630" width="16" height="10" rx="2" fill="url(#ber-gilt)" strokeWidth="1" />
        <path d="M820 590 L832 574 L832 664 L820 680 Z" fill="#4a2c1e" strokeWidth="2" />
        {/* Anneau extérieur : pivots à gauche et à droite, sur les montants */}
        <ellipse cx="740" cy="530" rx="72" ry="20" fill="none" stroke="#8a6428" strokeWidth="8" />
        <ellipse cx="740" cy="530" rx="72" ry="20" fill="none" stroke="#f0d793" strokeWidth="3" />
        <circle cx="667" cy="530" r="6" fill="url(#ber-gilt)" strokeWidth="1.6" />
        <circle cx="813" cy="530" r="6" fill="url(#ber-gilt)" strokeWidth="1.6" />
      </g>

      {/* Anneau intérieur, resté horizontal : pivots à l'avant et à l'arrière */}
      <ellipse cx="718" cy="520" rx="56" ry="15" fill="none" stroke="#8a6428" strokeWidth="7" />
      <ellipse cx="718" cy="520" rx="56" ry="15" fill="none" stroke="#f6e3a0" strokeWidth="2.5" />
      <path d="M717 505 L716 499 M719 535 L721 541" stroke="#8a6428" strokeWidth="6" />
      <circle cx="716" cy="500" r="4.5" fill="url(#ber-gilt)" strokeWidth="1.4" />
      <circle cx="721" cy="540" r="4.5" fill="url(#ber-gilt)" strokeWidth="1.4" />
      {/* Cadran, à plat */}
      <ellipse cx="718" cy="519" rx="46" ry="11" fill="#f7f3e8" strokeWidth="1.8" />
      <ellipse cx="718" cy="519" rx="40" ry="9" fill="none" strokeWidth="0.8" strokeOpacity="0.5" />
      <path d="M718 519 L718 512 M718 519 L734 521" strokeWidth="1.8" />
      <ellipse cx="704" cy="522" rx="7" ry="2" fill="none" strokeWidth="0.8" />
      <path d="M694 514 q8 -2 14 -1" fill="none" stroke="#ffffff" strokeWidth="2" />
    </g>
  )
}

/** Pendule astronomique de référence : caisse d'acajou sombre, balancier à gril qui bat la seconde. */
export function AstronomicalRegulator() {
  const rods = [-12, -6, 0, 6, 12]
  return (
    <g>
      <ellipse cx="1450" cy="900" rx="96" ry="12" fill="#0e1420" opacity="0.4" stroke="none" filter="url(#ber-blur)" />
      <path d="M1376 286 L1450 248 L1524 286 Z" fill="url(#ber-acajou)" strokeWidth="2.5" />
      <path d="M1440 248 h20 v-6 h-20 Z" fill="url(#ber-gilt)" strokeWidth="1.4" />
      <rect x="1380" y="286" width="140" height="120" rx="3" fill="url(#ber-acajou)" strokeWidth="2.5" />
      <circle cx="1450" cy="346" r="50" fill="url(#ber-gilt)" strokeWidth="2" />
      <circle cx="1450" cy="346" r="44" fill="#f7f3e8" strokeWidth="1.8" />
      {Array.from({ length: 60 }, (_, i) => i * 6).map((a) => (
        <line key={a} x1="1450" y1="304" x2="1450" y2={a % 30 === 0 ? 311 : 307} transform={`rotate(${a} 1450 346)`} strokeWidth={a % 30 === 0 ? 1.8 : 0.7} />
      ))}
      {/* Petit cadran des secondes et des heures */}
      <circle cx="1450" cy="326" r="11" fill="none" strokeWidth="1" />
      <circle cx="1450" cy="368" r="11" fill="none" strokeWidth="1" />
      <path d="M1450 326 l0 -9 M1450 368 l6 -6 M1450 346 L1474 340" strokeWidth="1.8" stroke="#2e4a7a" />
      <circle cx="1450" cy="346" r="2.6" fill={OUT} />
      <rect x="1392" y="406" width="116" height="380" fill="url(#ber-acajou)" strokeWidth="2.5" />
      <rect x="1410" y="422" width="80" height="348" rx="4" fill="#161a22" strokeWidth="2" />
      <g className="scene-pendulum" style={{ transformOrigin: '1450px 424px' }}>
        <line x1="1450" y1="424" x2="1450" y2="460" stroke="#c9ced2" strokeWidth="3" />
        <rect x="1434" y="460" width="32" height="6" fill="url(#ber-brass)" strokeWidth="1" />
        {rods.map((dx) => (
          <line key={dx} x1={1450 + dx} y1="466" x2={1450 + dx} y2="640" stroke={dx % 12 === 0 ? '#c9ced2' : '#d8b86a'} strokeWidth="2.4" />
        ))}
        <rect x="1434" y="600" width="32" height="6" fill="url(#ber-brass)" strokeWidth="1" />
        <rect x="1434" y="640" width="32" height="6" fill="url(#ber-brass)" strokeWidth="1" />
        <line x1="1450" y1="646" x2="1450" y2="700" stroke="#c9ced2" strokeWidth="3" />
        <ellipse cx="1450" cy="716" rx="22" ry="20" fill="url(#ber-gilt)" strokeWidth="2" />
      </g>
      <path d="M1418 428 L1418 762" stroke="#ffffff" strokeWidth="3" strokeOpacity="0.2" />
      <rect x="1384" y="786" width="132" height="104" rx="3" fill="url(#ber-acajou)" strokeWidth="2.5" />
      <rect x="1400" y="800" width="100" height="76" fill="none" strokeWidth="1.4" strokeOpacity="0.6" />
      <path d="M1420 838 h60" stroke="url(#ber-gilt)" strokeWidth="3" />
    </g>
  )
}

/**
 * Carte de l'Atlantique, encadrée : côtes des Amériques à gauche, de l'Europe et de l'Afrique
 * à droite, rose des vents et réseau de rhumbs, méridiens, route pointillée. Sans légende.
 */
export function AtlanticChart() {
  return (
    <g>
      <rect x="404" y="156" width="232" height="220" fill="url(#ber-acajou)" strokeWidth="2.5" />
      <rect x="414" y="166" width="212" height="200" fill="url(#ber-parchment)" strokeWidth="1.6" />
      <g strokeWidth="0.7" strokeOpacity="0.35" fill="none">
        {[444, 474, 504, 534, 564, 594].map((x) => (
          <line key={x} x1={x} y1="166" x2={x} y2="366" />
        ))}
        {[196, 236, 276, 316, 346].map((y) => (
          <line key={y} x1="414" y1={y} x2="626" y2={y} />
        ))}
        {Array.from({ length: 8 }, (_, i) => i * 22.5).map((a) => (
          <line key={a} x1="420" y1="270" x2="620" y2="270" transform={`rotate(${a} 520 270)`} stroke="#8a4a3a" />
        ))}
      </g>
      {/* Amériques */}
      <path d="M414 180 Q440 186 446 204 Q436 220 452 236 Q462 250 448 262 Q440 276 456 290 Q476 300 480 318 Q470 340 458 366 L414 366 Z" fill="#c9b98e" strokeWidth="1.4" />
      {/* Europe et Afrique */}
      <path d="M626 168 L586 172 Q574 186 590 196 Q576 206 584 222 Q572 238 578 248 Q566 262 576 280 Q596 290 600 306 Q596 330 612 350 Q620 362 626 366 Z" fill="#c9b98e" strokeWidth="1.4" />
      <path d="M574 192 q-8 -6 -2 -14 q8 2 6 12 Z" fill="#c9b98e" strokeWidth="1.2" />
      {/* Rose des vents */}
      <circle cx="520" cy="270" r="16" fill="#f4ecd4" strokeWidth="1.2" />
      <path d="M520 250 L524 270 L520 290 L516 270 Z M500 270 L520 266 L540 270 L520 274 Z" fill="#8a4a3a" strokeWidth="0.8" />
      <path d="M520 250 L524 270 L520 270 Z" fill="#2e4a7a" stroke="none" />
      {/* Route d'un navire, longitudes portées en marge */}
      <path d="M592 214 Q550 236 520 250 Q490 266 470 300" fill="none" stroke="#a0402e" strokeWidth="1.6" strokeDasharray="4 4" />
      {[
        [560, 228],
        [500, 262],
        [478, 290],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="2.4" fill="#a0402e" stroke="none" />
      ))}
      <path d="M420 172 h40 M580 360 h40" strokeWidth="1" strokeOpacity="0.5" />
    </g>
  )
}

/** Globe terrestre sur son pied, cercle méridien de laiton et cercle d'horizon. */
export function Globe() {
  return (
    <g>
      <ellipse cx="935" cy="900" rx="70" ry="10" fill="#0e1420" opacity="0.4" stroke="none" filter="url(#ber-blur)" />
      <path d="M935 720 L935 840 M935 840 L895 896 M935 840 L975 896" fill="none" stroke="#4a2c1e" strokeWidth="8" />
      <circle cx="935" cy="640" r="46" fill="url(#ber-globe)" strokeWidth="2.2" />
      <path d="M915 606 q12 8 6 22 q-10 6 -4 20 q10 10 4 24 M950 612 q-10 10 0 20 q14 4 10 20 q-8 10 2 20" fill="none" stroke="#7a6a48" strokeWidth="1.6" />
      <path d="M889 640 Q935 656 981 640" fill="none" strokeWidth="1" strokeOpacity="0.5" />
      <circle cx="935" cy="640" r="54" fill="none" stroke="#a47b35" strokeWidth="5" transform="rotate(-20 935 640)" />
      <ellipse cx="935" cy="664" rx="66" ry="12" fill="none" stroke="#6e4430" strokeWidth="7" />
      <path d="M935 694 L935 720" stroke="#a47b35" strokeWidth="6" />
    </g>
  )
}
