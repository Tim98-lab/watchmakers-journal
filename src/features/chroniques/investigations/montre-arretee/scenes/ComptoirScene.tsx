import { HeleneFigure } from './ArreteeFigures'
import { CleEtLoupe, FicheReception, INK, MontrePere, PenduleAtelier, RegistreReparations, Vitrine } from './ComptoirDetails'

const STEEL = '#aab2b8'
const MONO = "'IBM Plex Mono', ui-monospace, Menlo, monospace"

/** Plan technique affiché au mur : le 6497 vu côté ponts, en traits bleu-gris. */
function PlanCalibre() {
  const ratchet = Array.from({ length: 36 }, (_, i) => (i * Math.PI) / 18)
  return (
    <g>
      <rect x="626" y="150" width="250" height="300" fill="#fbfbf8" strokeWidth="2" />
      <rect x="636" y="160" width="230" height="280" fill="none" stroke="#8fa3b4" strokeWidth="1" />
      <g fill="none" stroke="#4c6a86" strokeWidth="1.4">
        {/* Platine, pont de barillet, pont de rouage, coq */}
        <circle cx="751" cy="290" r="100" />
        <circle cx="751" cy="290" r="94" strokeDasharray="4 4" strokeOpacity="0.6" />
        <path d="M676 250 Q700 200 760 206 Q806 214 812 258 Q790 300 740 300 Q690 296 676 250 Z" />
        <path d="M712 318 Q760 300 816 312 Q826 342 790 360 L730 356 Q706 340 712 318 Z" />
        <path d="M672 300 Q660 340 690 372 L712 360 Q700 330 700 308 Z" />
        <circle cx="694" cy="340" r="26" strokeDasharray="6 3" />
        {/* Rochet et roue de couronne */}
        {ratchet.map((a) => (
          <line key={a} x1={742 + Math.cos(a) * 30} y1={252 + Math.sin(a) * 30} x2={742 + Math.cos(a) * 35} y2={252 + Math.sin(a) * 35} />
        ))}
        <circle cx="742" cy="252" r="30" />
        <circle cx="742" cy="252" r="5" />
        <circle cx="792" cy="240" r="16" />
        <circle cx="792" cy="240" r="3" />
        <path d="M670 290 L640 290 M651 286 v8" />
      </g>
      {/* Cotes et annotations */}
      <g stroke="#8a6a3a" strokeWidth="1">
        <path d="M651 404 L851 404 M651 398 v12 M851 398 v12" />
      </g>
      <text x="751" y="422" fontSize="10" textAnchor="middle" fill="#8a6a3a" stroke="none" fontFamily={MONO}>
        Ø 36,6 mm
      </text>
      <text x="751" y="180" fontSize="12" textAnchor="middle" fill={INK} stroke="none" fontFamily={MONO} fontWeight="600">
        CALIBRE 6497 · CÔTÉ PONTS
      </text>
      <rect x="622" y="144" width="12" height="10" fill="#d6dadb" strokeWidth="1" opacity="0.8" />
      <rect x="868" y="144" width="12" height="10" fill="#d6dadb" strokeWidth="1" opacity="0.8" />
    </g>
  )
}

/** Porte d'entrée vitrée de la boutique : la rue grise d'une ville de province, un matin. */
function PorteEntree() {
  return (
    <g>
      <rect x="360" y="160" width="220" height="704" fill="#8e979d" strokeWidth="2.4" />
      <rect x="376" y="176" width="188" height="672" fill="#c9d3d6" strokeWidth="1.6" />
      {/* La rue : façade d'en face, fenêtre à volets, trottoir */}
      <rect x="376" y="176" width="188" height="440" fill="#d8d4c8" stroke="none" />
      {[230, 290, 350, 410, 470, 530].map((y) => (
        <line key={y} x1="376" y1={y} x2="564" y2={y} stroke="#b9b4a6" strokeWidth="1" />
      ))}
      <rect x="420" y="250" width="70" height="120" fill="#7c8a90" stroke="#9a9384" strokeWidth="2" />
      <rect x="400" y="250" width="20" height="120" fill="#8aa0a2" stroke="#9a9384" strokeWidth="1.4" />
      <rect x="490" y="250" width="20" height="120" fill="#8aa0a2" stroke="#9a9384" strokeWidth="1.4" />
      <rect x="376" y="616" width="188" height="120" fill="#a9acab" stroke="none" />
      <rect x="376" y="736" width="188" height="112" fill="#bfc2c0" stroke="none" />
      <line x1="376" y1="736" x2="564" y2="736" stroke="#8e9294" strokeWidth="2" />
      {/* Vitrage : reflets froids */}
      <rect x="376" y="176" width="188" height="672" fill="#e6eef0" opacity="0.35" stroke="none" />
      <path d="M392 190 L430 190 L390 340 L384 340 Z M520 520 L548 520 L520 700 L506 700 Z" fill="#ffffff" opacity="0.45" stroke="none" />
      <rect x="376" y="176" width="188" height="672" fill="none" strokeWidth="1.6" />
      {/* Barre de tirage et pancarte « Ouvert » */}
      <rect x="540" y="430" width="10" height="170" rx="4" fill={STEEL} strokeWidth="1.6" />
      <path d="M448 200 L470 232 L492 200" fill="none" stroke="#6c757c" strokeWidth="1.2" />
      <rect x="430" y="232" width="80" height="30" rx="3" fill="#f7f7f3" strokeWidth="1.6" />
      <text x="470" y="252" fontSize="13" textAnchor="middle" fill="#3f6553" stroke="none" fontFamily={MONO} fontWeight="600">
        OUVERT
      </text>
    </g>
  )
}

/** Porte vers l'atelier, au fond de la boutique : verre dépoli et mention « Atelier · privé ». */
function PorteAtelier() {
  return (
    <g>
      <rect x="1180" y="392" width="172" height="474" fill="#cfd4d4" strokeWidth="2.4" />
      <rect x="1192" y="404" width="148" height="462" fill="#e9ebea" strokeWidth="1.8" />
      <rect x="1212" y="426" width="108" height="220" fill="#dde6e8" strokeWidth="1.4" />
      <rect x="1212" y="426" width="108" height="220" fill="#ffffff" opacity="0.4" stroke="none" />
      <text x="1266" y="526" fontSize="14" textAnchor="middle" fill="#5a646b" stroke="none" fontFamily={MONO} fontWeight="600" letterSpacing="2">
        ATELIER
      </text>
      <text x="1266" y="546" fontSize="11" textAnchor="middle" fill="#5a646b" stroke="none" fontFamily={MONO}>
        privé
      </text>
      <rect x="1212" y="672" width="108" height="160" fill="none" strokeWidth="1.2" strokeOpacity="0.5" />
      <path d="M1316 660 h-22" stroke={STEEL} strokeWidth="6" />
      <circle cx="1318" cy="660" r="5" fill={STEEL} strokeWidth="1.4" />
    </g>
  )
}

/**
 * Comptoir de l'atelier Fabre, aujourd'hui (décor inventé, viewBox 1600 × 1000). Boutique
 * d'un horloger indépendant dans une ville de province : murs gris clair, plafond à dalles LED,
 * sol en vinyle gris. À gauche, la vitrine des montres révisées et la porte vitrée sur la rue,
 * devant laquelle se tient Hélène Marchal ; au centre, le comptoir blanc et son tapis vert, où
 * attendent la montre du père, la clé à fond et la loupe, la fiche de réception ; au mur, un
 * plan du 6497 et la vieille pendule de l'atelier ; à droite, la porte de l'atelier et le
 * bureau latéral avec le registre. Lumière froide et nette, sans dégradé décoratif.
 * Les zones tactiles de adventure.ts reprennent les coordonnées des objets dessinés ici.
 */
export function ComptoirScene() {
  return (
    <g stroke={INK} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="ma-co-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e4e7e6" />
          <stop offset="1" stopColor="#d3d7d6" />
        </linearGradient>
        <linearGradient id="ma-co-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b9bebe" />
          <stop offset="1" stopColor="#9fa5a6" />
        </linearGradient>
        <linearGradient id="ma-co-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Mur gris clair et plafond à dalles LED */}
      <rect width="1600" height="1000" fill="url(#ma-co-wall)" stroke="none" />
      <rect width="1600" height="56" fill="#eef0ef" strokeWidth="0" />
      <line x1="0" y1="56" x2="1600" y2="56" strokeWidth="2" />
      {[400, 0, 800, 1200].map((x) => (
        <line key={x} x1={x} y1="0" x2={x} y2="56" strokeWidth="1" strokeOpacity="0.3" />
      ))}
      {[180, 860, 1380].map((x) => (
        <g key={x}>
          <rect x={x - 90} y="18" width="180" height="22" fill="#ffffff" strokeWidth="1.6" />
          <path d={`M${x - 84} 40 L${x + 84} 40 L${x + 170} 560 L${x - 170} 560 Z`} fill="url(#ma-co-beam)" stroke="none" opacity="0.6" />
        </g>
      ))}
      {/* Plinthe et sol en vinyle gris, lés en fuite */}
      <path d="M0 860 L1600 860 L1600 1000 L0 1000 Z" fill="url(#ma-co-floor)" stroke="none" />
      <line x1="0" y1="860" x2="1600" y2="860" strokeWidth="2" />
      <rect x="0" y="848" width="1600" height="12" fill="#c3c8c8" strokeWidth="1.2" />
      {Array.from({ length: 15 }, (_, i) => i * 140 - 180).map((x) => (
        <line key={x} x1={800 + (x - 800) * 0.82} y1="860" x2={x} y2="1000" strokeWidth="1" strokeOpacity="0.18" />
      ))}
      {[900, 952].map((y) => (
        <line key={y} x1="0" y1={y} x2="1600" y2={y} strokeWidth="1" strokeOpacity="0.14" />
      ))}

      {/* Enseigne intérieure de l'atelier */}
      <g>
        <rect x="910" y="120" width="250" height="70" fill="#2f4a3e" strokeWidth="2" />
        <text x="1035" y="152" fontSize="22" textAnchor="middle" fill="#eef0ea" stroke="none" fontFamily="'Cormorant Garamond', Georgia, serif" fontWeight="700" letterSpacing="3">
          ATELIER FABRE
        </text>
        <text x="1035" y="174" fontSize="11" textAnchor="middle" fill="#cfe0d4" stroke="none" fontFamily={MONO} letterSpacing="2">
          HORLOGERIE · RÉPARATION
        </text>
      </g>
      <PlanCalibre />
      {/* Étagère : boîtes de rangement grises, étiquetées */}
      <g>
        <rect x="910" y="352" width="250" height="10" fill="#cfd3d2" strokeWidth="1.6" />
        <path d="M930 362 l0 14 l10 0 M1140 362 l0 14 l-10 0" fill="none" strokeWidth="1.6" />
        {[916, 976, 1036, 1096].map((x, i) => (
          <g key={x}>
            <rect x={x} y={i % 2 ? 300 : 290} width="54" height={i % 2 ? 52 : 62} fill={i === 2 ? '#e7e9e8' : '#9aa3a8'} strokeWidth="1.6" />
            <rect x={x + 12} y={i % 2 ? 316 : 308} width="30" height="12" fill="#f7f7f3" strokeWidth="1" />
          </g>
        ))}
      </g>

      <Vitrine />
      <PorteEntree />
      <PorteAtelier />
      <PenduleAtelier />

      {/* Comptoir : plateau blanc, chant, façade rainurée, socle d'acier */}
      <g>
        <path d="M592 566 L1150 566 L1166 702 L576 702 Z" fill="#f3f3f0" strokeWidth="2.4" />
        <rect x="574" y="702" width="594" height="16" fill="#d5d8d6" strokeWidth="2" />
        <rect x="582" y="718" width="578" height="138" fill="#e6e8e6" strokeWidth="2.2" />
        {Array.from({ length: 13 }, (_, i) => 626 + i * 42).map((x) => (
          <line key={x} x1={x} y1="722" x2={x} y2="850" strokeWidth="1" strokeOpacity="0.25" />
        ))}
        <rect x="586" y="856" width="570" height="22" fill="#8e979d" strokeWidth="2" />
        {/* Tapis de comptoir vert, bord surpiqué */}
        <path d="M604 582 L1128 582 L1138 694 L594 694 Z" fill="#4e7a64" strokeWidth="2" />
        <path d="M612 588 L1120 588 L1129 688 L603 688 Z" fill="none" stroke="#7aa08a" strokeWidth="1" strokeDasharray="5 4" />
      </g>
      <MontrePere />
      <CleEtLoupe />
      <FicheReception />

      {/* Bureau latéral : plateau, caisson à tiroirs ; lampe LED articulée */}
      <g>
        <path d="M1378 576 L1570 576 L1580 694 L1368 694 Z" fill="#eef0ee" strokeWidth="2.2" />
        <rect x="1366" y="694" width="216" height="14" fill="#cdd1cf" strokeWidth="1.8" />
        <rect x="1374" y="708" width="96" height="152" fill="#dfe2e0" strokeWidth="2" />
        {[740, 790, 836].map((y) => (
          <g key={y}>
            <line x1="1374" y1={y + 14} x2="1470" y2={y + 14} strokeWidth="1.4" />
            <rect x="1406" y={y - 3} width="32" height="6" rx="3" fill={STEEL} strokeWidth="1" />
          </g>
        ))}
        <rect x="1556" y="708" width="16" height="152" fill="#cdd1cf" strokeWidth="1.8" />
        {/* Lampe : socle, bras, tête plate, faisceau froid sur le registre */}
        <path d="M1460 486 L1556 486 L1520 690 L1400 690 Z" fill="#ffffff" opacity="0.28" stroke="none" />
        <ellipse cx="1562" cy="596" rx="22" ry="7" fill="#5c656c" strokeWidth="1.8" />
        <path d="M1562 594 L1574 500 L1520 462" fill="none" stroke="#5c656c" strokeWidth="5" />
        <circle cx="1574" cy="500" r="5" fill="#5c656c" strokeWidth="1.4" />
        <path d="M1530 452 L1464 474 L1468 488 L1534 466 Z" fill="#5c656c" strokeWidth="1.8" />
        <path d="M1468 486 L1532 464" stroke="#ffffff" strokeWidth="3" />
      </g>
      <RegistreReparations />

      <HeleneFigure x={470} y={900} />
    </g>
  )
}
