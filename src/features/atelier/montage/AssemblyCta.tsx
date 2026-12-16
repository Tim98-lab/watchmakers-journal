import { Link } from 'react-router'
import { getAssembly } from '../../../services/storage/repositories'
import { useLiveData } from '../../../services/storage/useLiveData'
import { stageDone, type AssemblyStage } from '../../../simulation/assembly/engine'

/** Invitation au jeu de montage, proposée avant les interventions. */
export function AssemblyCta({ calibreId, stages }: { calibreId: string; stages: readonly AssemblyStage[] }) {
  const data = useLiveData(() => getAssembly(calibreId), ['assemblies'], [calibreId])
  const record = data.status === 'ready' ? data.data : undefined
  const done = record ? stages.filter((s) => stageDone(record.results, s.id)).length : 0
  const started = done > 0 || !!record?.run

  return (
    <div className="calibre__cta">
      <p>
        <strong>Pour commencer : le jeu de montage.</strong> Assemblez le calibre pièce par pièce, en {stages.length} étapes.{' '}
        {done === stages.length ? 'Montage terminé : vous êtes prêt pour les interventions.' : started ? `${done} sur ${stages.length} étapes réussies.` : ''}
      </p>
      <Link to={`/atelier/calibres/${calibreId}/montage`} className="calibre__cta-link">
        {done === stages.length ? 'Rejouer le montage' : started ? 'Poursuivre le montage' : 'Monter ce calibre'}
      </Link>
    </div>
  )
}
