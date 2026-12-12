import { PageHeader } from '../../components/ui/PageHeader'
import { PaperCard } from '../../components/ui/PaperCard'
import { StepList } from '../../components/ui/StepList'
import { JOURNAL_SECTIONS } from '../../data/journal'
import { getModule } from '../../data/modules'
import { formatBytes } from '../../utils/format'
import { useStorageStatus } from './useStorageStatus'

const PERSISTENCE_LABEL = {
  persistent: 'Protégé contre l’effacement automatique',
  'best-effort': 'Non garanti : le navigateur peut effacer les données s’il manque de place',
  unsupported: 'Information non fournie par ce navigateur',
} as const

export function JournalPage() {
  const m = getModule('journal')
  const storage = useStorageStatus()

  return (
    <article className="page" aria-labelledby="journal-title">
      <PageHeader titleId="journal-title" icon="journal" kicker={`Module ${m.numeral}`} title={m.title} tagline={m.tagline} />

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

      <section className="section" aria-labelledby="rubriques-title">
        <h2 id="rubriques-title" className="section-title">
          Rubriques
        </h2>
        <StepList items={JOURNAL_SECTIONS} />
      </section>
    </article>
  )
}
