import { Link } from 'react-router'
import { BalanceEmblem } from '../components/emblem/BalanceEmblem'

export function NotFoundPage() {
  return (
    <section className="message-page" aria-labelledby="nf-title">
      <BalanceEmblem size={96} animated={false} />
      <h1 id="nf-title">Page introuvable</h1>
      <p>Cette page ne figure dans aucun registre de l'atelier.</p>
      <Link to="/" className="btn">
        Retour à l'accueil
      </Link>
    </section>
  )
}
