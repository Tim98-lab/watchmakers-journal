/**
 * Bouton d'action. Une action impossible reste touchable mais paraît atténuée : le
 * moteur la refuse et la raison s'affiche (une infobulle serait invisible au doigt).
 */
export function ActionButton({ label, reason, onClick }: { label: string; reason: string | null; onClick: () => void }) {
  return (
    <button
      type="button"
      className={`viewer__button${reason ? ' is-unavailable' : ''}`}
      aria-disabled={reason !== null}
      onClick={onClick}
    >
      {label}
    </button>
  )
}

