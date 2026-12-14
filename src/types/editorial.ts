/**
 * Modèle rédactionnel commun à l'Académie, aux Chroniques et au Musée (phase 5).
 *
 * Les contenus sont des données : ils ne contiennent ni JSX ni mise en forme libre.
 * Le texte accepte deux marques en ligne, rendues par `RichText` :
 * `**gras**` pour un terme défini, `*italique*` pour un titre d'ouvrage ou un mot étranger.
 */

/** Référence bibliographique ou documentaire. */
export interface Reference {
  id: string
  author?: string
  title: string
  publisher?: string
  /** Date de publication, sous la forme donnée par la source. */
  date?: string
  url?: string
  /** Ce que la référence permet d'établir. */
  note?: string
}

/**
 * Nature d'un encadré :
 * - `principe` : principe horloger établi ;
 * - `attention` : précaution d'atelier ;
 * - `pedagogique` : valeur ou simplification choisie pour l'exercice ;
 * - `fait` : fait historique documenté ;
 * - `fiction` : élément inventé pour un scénario.
 */
export type NoteTone = 'principe' | 'attention' | 'pedagogique' | 'fait' | 'fiction'

/** Illustrations et animations disponibles (registre dans features/academie/figures). */
export type FigureId =
  | 'organes'
  | 'rouage'
  | 'couple-barillet'
  | 'echappement-ancre'
  | 'balancier-amplitude'
  | 'trace-chrono'
  | 'balourd-amplitude'
  | 'phase-lune'
  | 'tourbillon'
  | 'diviseur-quartz'
  | 'trotteuses'
  | 'gmt'

export type Block =
  | { kind: 'p'; text: string }
  | { kind: 'h'; text: string }
  | { kind: 'list'; items: readonly string[]; ordered?: boolean }
  /** Fiche signalétique : intitulé et valeur. */
  | { kind: 'facts'; items: readonly { term: string; text: string }[] }
  /** Formule, avec la signification de chaque symbole. */
  | { kind: 'formula'; expr: string; where?: readonly string[] }
  | { kind: 'figure'; figure: FigureId; caption: string }
  | { kind: 'note'; tone: NoteTone; title?: string; text: string }
  /** Citation : `cite` nomme l'auteur et l'œuvre. */
  | { kind: 'quote'; text: string; cite: string }

/** Question à choix unique, avec l'explication de la bonne réponse. */
export interface Question {
  id: string
  prompt: string
  choices: readonly string[]
  /** Indice de la bonne réponse dans `choices`. */
  answer: number
  explanation: string
}
