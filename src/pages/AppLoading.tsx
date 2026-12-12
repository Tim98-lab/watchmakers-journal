import { BalanceEmblem } from '../components/emblem/BalanceEmblem'

/** Écran affiché pendant le tout premier chargement d'une page de module. */
export function AppLoading() {
  return (
    <div className="message-page" role="status">
      <BalanceEmblem size={96} />
      <p className="mono">Chargement…</p>
    </div>
  )
}
