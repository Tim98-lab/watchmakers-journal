/** Chemin de l'énergie dans un mouvement à remontage manuel (schéma fonctionnel). */
export function OrganesFigure() {
  const boxes = [
    { y: 10, title: 'Remontoir', note: 'couronne, tige, rochet' },
    { y: 78, title: 'Organe moteur', note: 'barillet et ressort' },
    { y: 146, title: 'Rouage de finissage', note: 'centre, moyenne, seconde' },
    { y: 214, title: 'Échappement', note: 'roue, ancre, plateau' },
    { y: 282, title: 'Organe réglant', note: 'balancier-spiral' },
  ]
  return (
    <svg viewBox="0 0 320 350" className="plate__svg" role="img" aria-label="Schéma : remontoir, organe moteur, rouage, échappement, organe réglant ; la minuterie est menée par le rouage">
      <defs>
        <marker id="org-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" className="plate__ink-fill" />
        </marker>
      </defs>
      {boxes.map((b, i) => (
        <g key={b.title}>
          <rect x="20" y={b.y} width="180" height="52" rx="3" className="plate__box" />
          <text x="110" y={b.y + 22} textAnchor="middle" className="plate__label">
            {b.title}
          </text>
          <text x="110" y={b.y + 40} textAnchor="middle" className="plate__note">
            {b.note}
          </text>
          {i < boxes.length - 1 && (
            <line x1="110" y1={b.y + 52} x2="110" y2={b.y + 66} className="plate__ink" markerEnd="url(#org-arrow)" />
          )}
        </g>
      ))}
      {/* Retour de l'oscillateur vers l'échappement : l'échappement compte les alternances. */}
      <path d="M200,308 C235,308 235,240 200,240" className="plate__ink plate__ink--dashed" markerEnd="url(#org-arrow)" />
      <text x="240" y="278" className="plate__note">
        compte
      </text>
      <rect x="220" y="146" width="90" height="52" rx="3" className="plate__box plate__box--side" />
      <text x="265" y="168" textAnchor="middle" className="plate__label">
        Minuterie
      </text>
      <text x="265" y="186" textAnchor="middle" className="plate__note">
        aiguilles
      </text>
      <line x1="200" y1="172" x2="218" y2="172" className="plate__ink" markerEnd="url(#org-arrow)" />
      <text x="110" y="346" textAnchor="middle" className="plate__note">
        Énergie : du haut vers le bas
      </text>
    </svg>
  )
}
