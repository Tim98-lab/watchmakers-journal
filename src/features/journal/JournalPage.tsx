import { SoundSettings } from '../../components/audio/SoundSettings'
import { PageHeader } from '../../components/ui/PageHeader'
import { PaperCard } from '../../components/ui/PaperCard'
import { getModule } from '../../data/modules'
import { useAnswers } from '../../services/progress/answers'
import { useLiveData } from '../../services/storage/useLiveData'
import { formatBytes } from '../../utils/format'
import { BackupSection } from './BackupSection'
import { FavoritesSection } from './FavoritesSection'
import { InterventionsSection } from './InterventionsSection'
import { NotesSection } from './NotesSection'
import { ProgressSection } from './ProgressSection'
import { SNAPSHOT_TOPICS, loadSnapshot } from './snapshot'
import { useStorageStatus } from './useStorageStatus'
import '../../components/editorial/editorial.css'
import './journal.css'

const PERSISTENCE_LABEL = {
  persistent: 'Protégé contre l’effacement automatique',
  'best-effort': 'Non garanti : le navigateur peut effacer les données s’il manque de place',
  unsupported: 'Information non fournie par ce navigateur',
} as const

export function JournalPage() {
  const m = getModule('journal')
  const storage = useStorageStatus()
  const answers = useAnswers()
  const data = useLiveData(loadSnapshot, SNAPSHOT_TOPICS)

  return (
    <article className="page" aria-labelledby="journal-title">
      <PageHeader titleId="journal-title" icon="journal" kicker={`Module ${m.numeral}`} title={m.title} tagline={m.tagline} />

      {data.status === 'loading' && <p className="notice">Lecture du Journal…</p>}
      {data.status === 'error' && (
        <p className="notice">
          Base locale indisponible ({data.error.message}). En navigation privée, le Journal ne peut pas être conservé.
        </p>
      )}
      {data.status === 'ready' && (
        <>
          <ProgressSection snapshot={{ ...data.data, answers }} />
          <InterventionsSection interventions={data.data.interventions} />
          <NotesSection notes={data.data.notes} favorites={data.data.favorites} />
          <FavoritesSection favorites={data.data.favorites} />
        </>
      )}

      <PaperCard title="Stockage sur cet appareil" titleId="stockage-title">
        {storage === null ? (
          <p>Lecture de l’état du stockage…</p>
        ) : (
          <dl className="facts">
            <dt>Base locale</dt>
            <dd>{storage.databaseAvailable ? 'Disponible' : 'Indisponible (navigation privée ?)'}</dd>
            <dt>Conservation</dt>
            <dd>{PERSISTENCE_LABEL[storage.persistence]}</dd>
            {storage.usage !== null && storage.quota !== null && (
              <>
                <dt>Espace utilisé</dt>
                <dd>
                  {formatBytes(storage.usage)} sur {formatBytes(storage.quota)} disponibles (estimation du navigateur)
                </dd>
              </>
            )}
          </dl>
        )}
        <p className="paper-card__note">
          Le Journal ne quitte jamais l’appareil : aucun compte, aucun serveur. Sur iPhone, l’installation sur l’écran
          d’accueil protège mieux les données.
        </p>
      </PaperCard>

      <SoundSettings />

      <section className="section" aria-labelledby="sauvegarde-title">
        <h2 id="sauvegarde-title" className="section-title">
          Sauvegarde
        </h2>
        <BackupSection />
      </section>
    </article>
  )
}
