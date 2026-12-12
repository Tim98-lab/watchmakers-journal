/** Filet ornemental de séparation, façon typographie de traité ancien. */
export function Ornament() {
  return (
    <div className="ornament" role="presentation">
      <svg width="220" height="16" viewBox="0 0 220 16" aria-hidden="true" focusable="false">
        <path d="M0 8h92M128 8h92" stroke="currentColor" strokeWidth="0.8" />
        <path d="M110 2 116 8 110 14 104 8Z" fill="none" stroke="currentColor" strokeWidth="1" />
        <circle cx="96" cy="8" r="1.4" fill="currentColor" />
        <circle cx="124" cy="8" r="1.4" fill="currentColor" />
      </svg>
    </div>
  )
}
