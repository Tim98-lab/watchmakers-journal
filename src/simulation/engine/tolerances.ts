import type { TimingResult } from './timing'
import type { ToleranceGrade } from './types'

export type Verdict = 'conforme' | 'hors-tolerance' | 'non-simule' | 'non-chiffre'

export interface ToleranceCheck {
  criterion: string
  /** Tolérance publiée, formulée. */
  limit: string
  /** Valeur lue au chronocomparateur, s'il y en a une. */
  value?: string
  verdict: Verdict
  /** Pourquoi le critère n'est pas jugé, ou comment il l'est. */
  note?: string
}

const fr = (n: number) => n.toLocaleString('fr-FR')
const signed = (n: number) => (n > 0 ? `+${fr(n)}` : fr(n))

/**
 * Confronte une mesure, prise cadran en haut, aux tolérances d'une exécution.
 *
 * Le modèle du chronocomparateur ne fait varier que l'amplitude avec la position, et ne
 * simule ni l'écoulement de la réserve de marche ni la variation de marche entre positions :
 * les critères qui en dépendent sont signalés « non simulés », jamais déclarés conformes.
 */
export function checkTolerances(ch: TimingResult, grade: ToleranceGrade): ToleranceCheck[] {
  const checks: ToleranceCheck[] = []
  const missing = (criterion: string): ToleranceCheck => ({
    criterion,
    limit: grade.note ?? 'Non chiffré par la source',
    verdict: 'non-chiffre',
  })

  if (grade.meanRate) {
    const { target, spread } = grade.meanRate
    const lo = target - spread
    const hi = target + spread
    checks.push({
      criterion: 'Marche moyenne',
      limit: `${fr(target)} ± ${fr(spread)} s/j (de ${signed(lo)} à ${signed(hi)})`,
      value: `${signed(ch.rate)} s/j`,
      verdict: ch.rate >= lo && ch.rate <= hi ? 'conforme' : 'hors-tolerance',
      note: `Moyenne des positions réglées (${grade.positions}) ; le modèle donne la même marche dans toutes les positions.`,
    })
  } else checks.push(missing('Marche moyenne'))

  checks.push({
    criterion: 'Repère (cadran en haut)',
    limit: `≤ ${fr(grade.maxBeatErrorMs)} ms`,
    value: `${fr(ch.beatError)} ms`,
    verdict: ch.beatError <= grade.maxBeatErrorMs ? 'conforme' : 'hors-tolerance',
  })

  checks.push({
    criterion: 'Amplitude maximale (cadran en haut)',
    limit: `≤ ${fr(grade.maxAmplitude)}°`,
    value: `${fr(ch.amplitude)}°`,
    verdict: ch.amplitude <= grade.maxAmplitude ? 'conforme' : 'hors-tolerance',
    note: 'Amplitude réelle du modèle, indépendante de l’angle de levée saisi.',
  })

  const notSimulated = (criterion: string, limit: string | undefined, why: string): ToleranceCheck =>
    limit === undefined ? missing(criterion) : { criterion, limit, verdict: 'non-simule', note: why }
  checks.push(
    notSimulated(
      'Écart entre positions',
      grade.maxPositionSpread === undefined ? undefined : `≤ ${fr(grade.maxPositionSpread)} s/j`,
      'Le modèle ne fait pas varier la marche selon la position.',
    ),
  )
  checks.push(
    notSimulated(
      'Isochronisme 0 – 24 h (cadran en haut)',
      grade.isochronism === undefined ? undefined : `± ${fr(grade.isochronism)} s/j`,
      'Le modèle ne simule pas la baisse de force du ressort au fil de la réserve de marche.',
    ),
  )
  checks.push(
    notSimulated('Amplitude minimale (6 h en haut, après 24 h)', `≥ ${fr(grade.minAmplitude24h)}°`, 'Le modèle ne simule pas la réserve de marche.'),
  )
  return checks
}
