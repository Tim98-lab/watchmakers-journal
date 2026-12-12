import type { Basis, SourceRef } from '../../../simulation/types'

/**
 * Indique d'où vient une information : source technique, principe horloger général ou
 * déduction (CLAUDE.md : distinguer le documenté du déduit). Le texte reste visible, sans
 * infobulle, pour être lisible au doigt sur iPhone.
 */
export function BasisTag({ basis, sources }: { basis: Basis; sources: readonly SourceRef[] }) {
  if (basis.kind === 'source') {
    const label = sources.find((s) => s.id === basis.sourceId)?.shortTitle ?? basis.sourceId
    return (
      <span className="basis-tag basis-tag--source mono">
        {label}
        {basis.detail ? ` · ${basis.detail}` : ''}
      </span>
    )
  }
  if (basis.kind === 'principe') {
    return <span className="basis-tag basis-tag--principe mono">Principe horloger</span>
  }
  return (
    <span className="basis-tag basis-tag--deduction">
      <span className="mono">Déduction :</span> {basis.note}
    </span>
  )
}
