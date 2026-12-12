import { Link, useParams } from 'react-router'
import { BackLink } from '../../components/ui/BackLink'
import { FavoriteButton } from '../../components/ui/FavoriteButton'
import { PageHeader } from '../../components/ui/PageHeader'
import { PaperCard } from '../../components/ui/PaperCard'
import { getInvestigation } from '../../data/chroniques'
import { NotFoundPage } from '../../pages/NotFoundPage'
import { investigationKey, useAnswers } from '../../services/progress/answers'
import { investigationDone } from '../../services/progress/derive'
import { hasAdventure } from './investigations'
import { NatureBadge } from './NatureBadge'
import './enquete.css'

/**
 * Porte d'entrée d'une enquête : l'aventure à jouer et le dossier en quatre lignes.
 * Le récit historique complet (personnages, documents, sources) est sur la page
 * « L'histoire vraie », pour ne pas encombrer l'accès au jeu.
 */
export function EnquetePage() {
  const { enqueteId = '' } = useParams()
  const answers = useAnswers()
  const enquete = getInvestigation(enqueteId)
  if (!enquete) return <NotFoundPage />

  const game = hasAdventure(enquete.id)
  const answered = enquete.steps.filter((s) => answers[investigationKey(enquete.id, s.id)] !== undefined).length
  const done = investigationDone(enquete, answers)

  return (
    <article className="page" aria-labelledby="enquete-title">
      <BackLink to="/chroniques" label="Chroniques" />
      <PageHeader titleId="enquete-title" kicker={`Enquête ${enquete.number}`} title={enquete.title} tagline={enquete.subtitle}>
        <NatureBadge nature={enquete.nature} />
        <div>
          <FavoriteButton kind="chronique" id={enquete.id} label={enquete.title} path={`/chroniques/${enquete.id}`} />
        </div>
      </PageHeader>

      {game && (
        <PaperCard title="L’aventure" titleId="aventure-title">
          <p>Explorez les lieux, interrogez les personnages et résolvez les énigmes.</p>
          <Link to={`/chroniques/${enquete.id}/aventure`} className="btn btn--play">
            Jouer l’aventure
          </Link>
        </PaperCard>
      )}

      <PaperCard title="Dossier" titleId="dossier-title">
        <dl className="facts">
          <dt>Époque</dt>
          <dd>{enquete.period}</dd>
          <dt>Lieu</dt>
          <dd>{enquete.place}</dd>
          <dt>Objet</dt>
          <dd>{enquete.subject}</dd>
          <dt>Question</dt>
          <dd>{enquete.question}</dd>
        </dl>
      </PaperCard>

      <Link to={`/chroniques/${enquete.id}/histoire`} className="histoire-door">
        <span className="histoire-door__kicker mono">{game ? 'Pour aller plus loin' : 'L’enquête'}</span>
        <span className="histoire-door__title">L’histoire vraie</span>
        <span className="histoire-door__text">
          Les personnages, les documents d’époque et les faits, étape par étape
          {enquete.steps.length > 0 && ` · ${done ? 'terminée' : `${answered}/${enquete.steps.length} questions`}`}
        </span>
        <span className="histoire-door__arrow" aria-hidden="true">
          ›
        </span>
      </Link>
    </article>
  )
}
