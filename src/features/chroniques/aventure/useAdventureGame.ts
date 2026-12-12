import { useCallback, useEffect, useRef, useState } from 'react'
import { deleteAdventure, getAdventure, saveAdventure } from '../../../services/storage/repositories'
import { applyAction, createState, reconcileState } from '../engine/reducer'
import { STATE_SCHEMA, type ActionResult, type Adventure, type AdventureAction, type AdventureState } from '../engine/types'

export interface AdventureGame {
  state: AdventureState | null
  /** Applique une action ; renvoie le résultat (événements, répliques, refus). */
  dispatch: (action: AdventureAction) => ActionResult | null
  restart: () => void
  /** La dernière sauvegarde a échoué (stockage indisponible ou plein). */
  saveFailed: boolean
}

/**
 * Relie le moteur pur à l'interface : charge la partie sauvegardée,
 * applique les actions et enregistre l'état après chacune d'elles.
 */
export function useAdventureGame(adv: Adventure): AdventureGame {
  const [state, setState] = useState<AdventureState | null>(null)
  const [saveFailed, setSaveFailed] = useState(false)
  const ref = useRef<AdventureState | null>(null)

  useEffect(() => {
    let alive = true
    getAdventure(adv.id)
      .then((saved) => (saved && saved.schema === STATE_SCHEMA && saved.adventureId === adv.id ? reconcileState(adv, saved) : createState(adv, Date.now())))
      .catch(() => {
        setSaveFailed(true)
        return createState(adv, Date.now())
      })
      .then((s) => {
        if (!alive) return
        ref.current = s
        setState(s)
      })
    return () => {
      alive = false
    }
  }, [adv])

  const persist = useCallback((s: AdventureState) => {
    saveAdventure(s).then(
      () => setSaveFailed(false),
      () => setSaveFailed(true),
    )
  }, [])

  const dispatch = useCallback(
    (action: AdventureAction) => {
      const current = ref.current
      if (!current) return null
      const result = applyAction(adv, current, action, Date.now())
      if (!result.refused && result.state !== current) {
        ref.current = result.state
        setState(result.state)
        persist(result.state)
      }
      return result
    },
    [adv, persist],
  )

  const restart = useCallback(() => {
    const fresh = createState(adv, Date.now())
    ref.current = fresh
    setState(fresh)
    deleteAdventure(adv.id).then(
      () => persist(fresh),
      () => setSaveFailed(true),
    )
  }, [adv, persist])

  return { state, dispatch, restart, saveFailed }
}
