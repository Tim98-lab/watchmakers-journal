import type { ToolId } from './tools'

/**
 * Outils de l'établi dessinés au trait (laiton et acier), sur une grille de 40 unités.
 * Purement décoratifs : le nom de l'outil est toujours donné en texte à côté.
 */
const DRAWINGS: Record<ToolId, React.JSX.Element> = {
  main: (
    <>
      <path d="M17 31 L12 22 Q11 19.5 13.5 19.5 L17 23 L17 9 Q17 6.5 19.5 6.5 Q22 6.5 22 9 L22 17 L28 18.5 Q31 19.3 30.5 22.5 L29 31 Z" className="ti-steel" />
      <path d="M8 9 Q10 4 15 4" className="ti-line ti-thin" />
    </>
  ),
  cle: (
    <>
      <rect x="9" y="8" width="22" height="13" rx="4" className="ti-brass" />
      <path d="M13 8 V21 M17 8 V21 M21 8 V21 M25 8 V21 M29 9.5 V19.5" className="ti-line ti-thin" />
      <rect x="18" y="21" width="4" height="13" rx="1" className="ti-steel" />
      <path d="M12 30 A9 9 0 0 1 12 24" className="ti-line ti-arrow" />
    </>
  ),
  tournevis: (
    <>
      <rect x="22" y="2" width="8" height="17" rx="2" transform="rotate(35 26 10)" className="ti-brass" />
      <path d="M21.5 7 L23.5 8.5 M20 9.5 L22 11" className="ti-line ti-thin" transform="rotate(35 26 10)" />
      <path d="M20.5 16.5 L9 33" className="ti-line ti-shaft" />
      <path d="M7.5 33.5 L10.5 35.5" className="ti-line" />
    </>
  ),
  brucelles: (
    <>
      <path d="M17 3 L19 36 M23 3 L21 36" className="ti-line ti-shaft" />
      <path d="M17 3 L23 3" className="ti-line" />
      <path d="M17.6 13 L22.4 13 M17.9 18 L22.1 18" className="ti-line ti-thin" />
    </>
  ),
  loupe: (
    <>
      <path d="M10 10 L30 10 L27 30 L13 30 Z" className="ti-dark" />
      <ellipse cx="20" cy="10" rx="10" ry="3" className="ti-glass" />
      <ellipse cx="20" cy="30" rx="7" ry="2.2" className="ti-brass" />
      <path d="M15 15 L14 25" className="ti-line ti-thin ti-shine" />
    </>
  ),
  lavage: (
    <>
      <path d="M9 12 L31 12 L29 35 L11 35 Z" className="ti-glass" />
      <path d="M8 12 L32 12" className="ti-line" />
      <path d="M13 20 L27 20 L26 31 L14 31 Z" className="ti-mesh" />
      <path d="M16 20 V31 M20 20 V31 M24 20 V31 M13.5 25.5 H26.5" className="ti-line ti-thin" />
      <circle cx="16" cy="8" r="1.6" className="ti-bubble" />
      <circle cx="21" cy="5" r="2" className="ti-bubble" />
      <circle cx="25" cy="8.5" r="1.2" className="ti-bubble" />
    </>
  ),
  huilier: (
    <>
      <path d="M11 24 Q11 34 20 34 Q29 34 29 24 Z" className="ti-glass" />
      <path d="M10 24 L30 24" className="ti-line" />
      <path d="M26 3 L16 21" className="ti-line ti-shaft" />
      <circle cx="15.5" cy="22" r="1.8" className="ti-oil" />
      <path d="M15 28 Q15 31 17 31" className="ti-line ti-thin ti-shine" />
    </>
  ),
  demagnetiseur: (
    <>
      <path d="M11 6 L11 20 A9 9 0 0 0 29 20 L29 6 L23 6 L23 20 A3 3 0 0 1 17 20 L17 6 Z" className="ti-brass" />
      <path d="M11 6 H17 V10 H11 Z M23 6 H29 V10 H23 Z" className="ti-steel" />
      <path d="M5 31 Q9 27 13 31 T21 31 T29 31 T37 31" className="ti-line ti-thin ti-wave" />
    </>
  ),
  fourniture: (
    <>
      <path d="M7 14 L20 8 L33 14 L20 20 Z" className="ti-paper" />
      <path d="M7 14 L7 29 L20 35 L20 20 Z" className="ti-brass" />
      <path d="M33 14 L33 29 L20 35 L20 20 Z" className="ti-dark" />
      <circle cx="27" cy="24" r="3" className="ti-steel" />
      <circle cx="27" cy="24" r="1" className="ti-dark" />
    </>
  ),
}

export function ToolIcon({ tool, className }: { tool: ToolId; className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={`tool-icon tool-icon--${tool}${className ? ` ${className}` : ''}`} aria-hidden="true" focusable="false">
      {DRAWINGS[tool]}
    </svg>
  )
}
