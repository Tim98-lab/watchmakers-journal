/** Étoiles obtenues, sur trois. Décoratif : le libellé accessible est porté par l'élément parent. */
export function Stars({ value }: { value: number }) {
  return (
    <span className="montage__stars" aria-hidden="true">
      {[1, 2, 3].map((n) => (
        <span key={n} className={n <= value ? 'is-on' : ''}>
          ★
        </span>
      ))}
    </span>
  )
}
