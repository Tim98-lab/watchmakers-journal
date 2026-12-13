import { PaperGrain } from '../../../scenes/EngravingDefs'
import { HalftonePattern, HalftoneVeil } from './AssemblageDetails'
import { QZ } from './QuartzStyle2'
import { RedacteurFigure } from './QuartzFigures2'
import { Bookshelf, FilingCabinet, FramedCover, PageMockup, TelexMachine, Typewriter, WallCalendar, WallPendulumClock } from './RedactionDetails'

/** Lames du store vénitien remonté en haut de la fenêtre : y. */
const SLATS = [132, 142, 152, 162, 172, 182, 192] as const

/**
 * Rédaction de la revue, à Bienne, avril 1970 (viewBox 1600 × 1000). Bureau lambrissé de teck
 * sous un papier peint clair ; grande fenêtre à store vénitien sur les toits de la vieille
 * ville et les pentes du Jura. À gauche, le télex et son ruban ; au centre, le bureau avec la
 * machine à écrire et la maquette ; à droite, le calendrier, la pendule et le classeur.
 * Fiction ; les zones tactiles de adventure.ts reprennent ces coordonnées.
 */
export function RedactionScene() {
  return (
    <g stroke={QZ.line} strokeLinejoin="round" strokeLinecap="round" strokeWidth="2">
      <defs>
        <HalftonePattern id="qz-re-dots" />
      </defs>

      {/* Papier peint à fines rayures, lambris de teck */}
      <rect width="1600" height="640" fill="#e4d8ba" stroke="none" />
      {Array.from({ length: 54 }, (_, i) => i * 30).map((x) => (
        <path key={x} d={`M${x} 40 V470`} stroke="#d4c6a2" strokeWidth="6" />
      ))}
      <rect y="470" width="1600" height="170" fill={QZ.teak} stroke="none" />
      {Array.from({ length: 16 }, (_, i) => i * 100).map((x) => (
        <path key={x} d={`M${x + 12} 492 h76 v126 h-76 Z`} fill="none" stroke={QZ.teakDark} strokeWidth="2" />
      ))}
      <path d="M0 470 H1600" strokeWidth="2" />
      <path d="M0 462 H1600 V474 H0 Z" fill="#7e5434" strokeWidth="1.6" />
      {/* Plafond et corniche */}
      <rect width="1600" height="40" fill="#efe9da" stroke="none" />
      <path d="M0 40 H1600 M0 46 H1600" strokeWidth="1.6" />

      {/* Fenêtre : ciel de printemps, toits de la vieille ville, pentes du Jura */}
      <g>
        <rect x="560" y="120" width="440" height="330" fill="#d3e0de" stroke="none" />
        <path d="M560 300 Q640 240 740 250 Q840 220 920 236 Q970 244 1000 230 V450 H560 Z" fill="#7f9466" strokeWidth="1.6" />
        <path d="M560 330 Q700 300 820 318 Q920 300 1000 312 V450 H560 Z" fill="#94a476" stroke="none" />
        {/* Toits de tuiles et clocher */}
        <path d="M560 390 L600 360 L640 390 L680 352 L730 392 L770 366 L812 392 L850 358 L900 394 L944 362 L1000 392 V450 H560 Z" fill="#a85a3a" strokeWidth="1.6" />
        <path d="M600 360 L604 380 M680 352 L684 376 M850 358 L852 380" strokeWidth="1" strokeOpacity="0.5" />
        <path d="M876 394 V312 L890 286 L904 312 V394 Z" fill="#c9c6bb" strokeWidth="1.6" />
        <path d="M874 314 L890 270 L906 314 Z" fill="#5e7a62" strokeWidth="1.6" />
        <circle cx="890" cy="328" r="6" fill="#f4efdc" strokeWidth="1" />
        <rect x="560" y="400" width="440" height="50" fill="#e4d8ba" stroke="none" />
        {[580, 640, 700, 760, 820, 880, 940].map((x) => (
          <rect key={x} x={x} y="410" width="34" height="40" fill={x % 120 === 40 ? '#d2c7a8' : '#e9e1c8'} strokeWidth="1.4" />
        ))}
        {/* Store vénitien remonté */}
        {SLATS.map((y) => (
          <path key={y} d={`M564 ${y} H996 V${y + 8} H564 Z`} fill="#efe9da" strokeWidth="1.2" />
        ))}
        <path d="M640 200 V230 M920 200 V230" strokeWidth="1.2" />
        <circle cx="640" cy="232" r="3" fill="#efe9da" strokeWidth="1" />
        {/* Châssis et appui de fenêtre */}
        <path d="M560 120 H1000 V450 H560 Z" fill="none" stroke="#f4f2ea" strokeWidth="14" />
        <path d="M780 120 V450 M560 290 H1000" stroke="#f4f2ea" strokeWidth="10" />
        <path d="M552 112 H1008 V458 H552 Z M568 128 H992 V442 H568 Z" fill="none" strokeWidth="1.6" />
        <path d="M540 450 H1020 V464 H540 Z" fill="#f4f2ea" strokeWidth="2" />
      </g>

      <Bookshelf />
      <WallCalendar />
      <FramedCover />
      <WallPendulumClock />

      {/* Moquette brun-orangé */}
      <rect y="640" width="1600" height="360" fill="#8e5e3c" stroke="none" />
      <rect y="640" width="1600" height="360" fill="url(#qz-re-dots)" opacity="0.12" stroke="none" />
      <path d="M0 640 H1600" strokeWidth="2.4" />
      <path d="M0 640 H1600 V650 H0 Z" fill="#5a3c22" strokeWidth="1.4" />

      <TelexMachine />
      <FilingCabinet />

      {/* Portemanteau : imperméable et chapeau */}
      <g>
        <path d="M1540 880 V340" stroke="#3a3c3e" strokeWidth="7" />
        <path d="M1504 896 L1540 870 L1576 896" fill="none" stroke="#3a3c3e" strokeWidth="6" />
        <path d="M1520 352 L1540 340 L1560 352" fill="none" stroke="#3a3c3e" strokeWidth="4" />
        <path d="M1514 360 Q1504 420 1508 560 L1572 560 Q1576 420 1566 360 Q1540 350 1514 360 Z" fill="#b8a27a" strokeWidth="2.2" />
        <path d="M1540 362 V556 M1520 470 h40" strokeWidth="1.2" strokeOpacity="0.55" />
        <path d="M1510 340 Q1540 330 1570 340 L1562 322 Q1540 306 1518 322 Z" fill="#4c5866" strokeWidth="2" />
        <path d="M1518 330 H1562" stroke="#2a2c2c" strokeWidth="3" />
      </g>

      {/* Bureau de teck */}
      <g>
        <ellipse cx="776" cy="892" rx="290" ry="14" fill="#1e2020" opacity="0.25" stroke="none" />
        <path d="M534 730 H700 V890 H534 Z" fill={QZ.teak} strokeWidth="2.2" />
        {[770, 816, 862].map((y) => (
          <g key={y}>
            <path d={`M542 ${y - 34} H692 V${y + 6} H542 Z`} fill="#a87448" strokeWidth="1.4" />
            <path d={`M600 ${y - 14} h34`} stroke={QZ.brass} strokeWidth="4" />
          </g>
        ))}
        <path d="M700 736 H1012 V760 H700 Z" fill="#7e5434" strokeWidth="1.6" />
        <path d="M984 730 H1018 V890 H984 Z" fill={QZ.teak} strokeWidth="2.2" />
        <path d="M540 616 L1010 616 L1030 700 L520 700 Z" fill="#b48452" strokeWidth="2.4" />
        <path d="M520 700 H1030 V730 H520 Z" fill={QZ.teak} strokeWidth="2.4" />
        <path d="M520 708 H1030" stroke="#c99a68" strokeWidth="1.6" />
        {/* Sous-main de cuir vert */}
        <path d="M600 640 L960 640 L966 690 L594 690 Z" fill="#5e7a62" opacity="0.55" strokeWidth="1.4" />
      </g>

      {/* Lampe de bureau articulée, réflecteur tourné vers la machine */}
      <g>
        <ellipse cx="790" cy="620" rx="20" ry="5" fill={QZ.orange} strokeWidth="1.8" />
        <path d="M790 618 L812 500 L730 506" fill="none" stroke={QZ.orange} strokeWidth="7" />
        <path d="M790 618 L812 500 L730 506" fill="none" strokeWidth="1.2" />
        <circle cx="812" cy="500" r="6" fill="#8a4422" strokeWidth="1.6" />
        <path d="M712 494 L752 512 L740 548 L684 528 Z" fill={QZ.orange} strokeWidth="2.2" />
        <path d="M684 528 L740 548" stroke="#fbf4d8" strokeWidth="6" />
      </g>

      {/* Cendrier de verre et pipe, entre la machine et la maquette */}
      <g>
        <ellipse cx="792" cy="676" rx="20" ry="7" fill="#cfe0de" fillOpacity="0.7" strokeWidth="1.6" />
        <ellipse cx="792" cy="674" rx="11" ry="3.5" fill="#8a8c8a" strokeWidth="1" />
        <path d="M778 668 Q792 664 806 670" fill="none" stroke="#3a2a22" strokeWidth="3" />
        <path d="M804 662 h10 v10 h-10 Z" fill="#5e3e2a" strokeWidth="1.4" />
      </g>

      {/* Revues empilées en bout de bureau, côté fenêtre */}
      {[0, 1, 2, 3].map((k) => (
        <path key={k} d={`M524 ${690 - k * 7} h34 l2 -6 h-34 Z`} fill={k % 2 ? '#f2efe4' : QZ.ochreLight} strokeWidth="1.2" />
      ))}

      <Typewriter />
      <PageMockup />

      <RedacteurFigure x={1130} y={900} />

      <HalftoneVeil id="qz-re-dots" />
      <PaperGrain width={1600} height={1000} />
    </g>
  )
}
