import { PaperGrain } from '../../../scenes/EngravingDefs'
import { INK } from '../../../scenes/ink'

const THAMES =
  'M0 300 C80 290 140 360 230 380 C300 395 330 330 420 320 C500 312 560 318 640 330 C700 340 740 300 790 320 C840 340 830 470 880 480 C930 490 960 400 1000 380'

const label = { fill: INK, stroke: 'none', fontFamily: "'Cormorant Garamond', serif" } as const

/**
 * Plan de Londres et du cours de la Tamise, à la manière des plans du XVIIIe siècle
 * (viewBox 1000 × 700). Tracé simplifié dessiné pour l'application : les positions
 * relatives des quartiers sont respectées, pas les distances exactes.
 */
export function LondonMap() {
  return (
    <svg viewBox="0 0 1000 700" className="map__svg" aria-hidden="true">
      <rect width="1000" height="700" fill="#ebdcbc" />
      <g stroke={INK} opacity="0.18">
        {Array.from({ length: 9 }, (_, i) => (i + 1) * 100).map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="700" strokeWidth="1" />
        ))}
        {Array.from({ length: 6 }, (_, i) => (i + 1) * 100).map((y) => (
          <line key={y} x1="0" y1={y} x2="1000" y2={y} strokeWidth="1" />
        ))}
      </g>
      {/* Bâti de la ville, en tailles */}
      <path d="M250 190 C330 160 520 170 640 215 C690 235 720 280 700 300 L420 300 C330 305 270 330 240 350 C220 300 215 230 250 190 Z" fill="url(#eng-cross)" opacity="0.45" />
      <path d="M300 410 C380 400 520 360 640 360 C660 380 600 420 520 430 C430 440 340 440 300 410 Z" fill="url(#eng-hatch)" opacity="0.35" />
      <path d="M820 520 C850 505 900 505 910 530 C900 560 840 565 820 520 Z" fill="url(#eng-cross)" opacity="0.4" />
      {/* La Tamise */}
      <path d={THAMES} fill="none" stroke={INK} strokeWidth="26" strokeLinecap="round" />
      <path d={THAMES} fill="none" stroke="#a9b5ae" strokeWidth="22" strokeLinecap="round" />
      <path d={THAMES} fill="none" stroke={INK} strokeWidth="0.8" strokeDasharray="10 8" opacity="0.5" />
      {/* Routes principales */}
      <g fill="none" stroke={INK} strokeWidth="1.4" opacity="0.6">
        <path d="M120 230 C220 228 320 236 420 245 C520 250 600 262 700 270" />
        <path d="M400 150 L410 320" />
        <path d="M640 330 C620 260 640 200 680 140" />
      </g>
      {/* Toponymes */}
      <g {...label}>
        <text x="215" y="420" fontSize="20" fontStyle="italic">Westminster</text>
        <text x="455" y="285" fontSize="22" fontWeight="600" letterSpacing="2">LA CITÉ</text>
        <text x="300" y="215" fontSize="18" fontStyle="italic">Holborn</text>
        <text x="535" y="352" fontSize="15" fontStyle="italic">Tour de Londres</text>
        <text x="655" y="290" fontSize="18" fontStyle="italic">Wapping</text>
        <text x="830" y="555" fontSize="18" fontStyle="italic">Greenwich</text>
        <text x="20" y="282" fontSize="16" fontStyle="italic">← Richmond, Kew</text>
        <text x="470" y="470" fontSize="16" fontStyle="italic">Southwark</text>
        <text x="860" y="390" fontSize="17" fontStyle="italic" transform="rotate(-20 860 390)">Tamise</text>
      </g>
      {/* Médaillon : Plymouth, à plusieurs jours de route */}
      <g>
        <ellipse cx="130" cy="590" rx="105" ry="80" fill="#e6d6b4" stroke={INK} strokeWidth="2" />
        <path d="M40 600 C80 560 120 600 150 570 C175 550 200 585 225 575" fill="none" stroke={INK} strokeWidth="1.5" />
        <path d="M40 600 C80 560 120 600 150 570 C175 550 200 585 225 575 L225 670 L40 670 Z" fill="url(#eng-hlines)" opacity="0.5" />
        <text x="130" y="540" textAnchor="middle" fontSize="16" fontStyle="italic" {...label}>
          Plymouth
        </text>
        <text x="130" y="625" textAnchor="middle" fontSize="11" {...label}>
          à plusieurs jours de route
        </text>
      </g>
      {/* Rose des vents */}
      <g transform="translate(910 110)" stroke={INK} fill="none" strokeWidth="1.4">
        <circle r="34" />
        <path d="M0 -46 L8 0 L0 46 L-8 0 Z" fill="#c49a4a" />
        <path d="M-46 0 L0 -8 L46 0 L0 8 Z" />
        <text y="-52" textAnchor="middle" fontSize="16" {...label}>N</text>
      </g>
      <g {...label}>
        <text x="500" y="640" textAnchor="middle" fontSize="24" fontWeight="600" letterSpacing="3">LONDRES · 1772</text>
        <text x="500" y="664" textAnchor="middle" fontSize="13" fontStyle="italic">Plan d’interprétation, dessiné pour l’enquête</text>
      </g>
      <PaperGrain width={1000} height={700} />
    </svg>
  )
}
