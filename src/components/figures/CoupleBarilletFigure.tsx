/** Allure qualitative du couple d'un ressort de barillet au fil de son développement. */
export function CoupleBarilletFigure() {
  return (
    <svg viewBox="0 0 320 200" className="plate__svg" role="img" aria-label="Courbe qualitative : le couple chute fortement au début et à la fin du développement, avec une zone centrale plus régulière">
      <rect x="110" y="20" width="130" height="140" className="plate__zone" />
      <text x="175" y="34" textAnchor="middle" className="plate__note">
        zone utilisée
      </text>
      <line x1="40" y1="160" x2="300" y2="160" className="plate__ink" />
      <line x1="40" y1="160" x2="40" y2="14" className="plate__ink" />
      <path d="M42,30 C60,60 85,78 110,84 C150,92 200,100 240,108 C262,114 278,132 296,158" className="plate__curve" />
      <text x="170" y="182" textAnchor="middle" className="plate__label">
        Tours de développement (armé → désarmé)
      </text>
      <text x="22" y="90" textAnchor="middle" className="plate__label" transform="rotate(-90 22 90)">
        Couple
      </text>
      <text x="300" y="196" textAnchor="end" className="plate__note">
        Allure qualitative, sans échelle
      </text>
    </svg>
  )
}
