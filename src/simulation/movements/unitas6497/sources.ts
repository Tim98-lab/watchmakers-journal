import type { Basis, Lubricant, MovementSpec, SourceRef } from '../../types'

/**
 * Sources documentaires du calibre Unitas / ETA 6497.
 * Les communications techniques ETA portent une réserve de droits : elles sont citées
 * comme sources de faits (nomenclature, ordre, lubrifiants), jamais reproduites ni intégrées.
 */
export const SOURCES: readonly SourceRef[] = [
  {
    id: 'ct-6497-1',
    title: 'Communication technique 16½‴ ETA 6497-1 (CT 6497-1, FDE 482160 03)',
    shortTitle: 'CT 6497-1',
    publisher: 'ETA SA Manufacture Horlogère Suisse',
    date: '01.07.2009',
    url: 'https://www.boley.de/downloads/628303c3419e481b99ed9004f85a0304/UNITAS-6497-1.pdf',
    usage:
      'Source principale : caractéristiques, liste des fournitures, ordre d’assemblage, lubrification, couples de desserrage. Document non reproductible : seuls les faits sont repris.',
  },
  {
    id: 'ct-6497-2',
    title: 'Communication technique 16½‴ ETA 6497-2 (CT 6497-2, FDE 482448 13)',
    shortTitle: 'CT 6497-2',
    publisher: 'ETA SA Manufacture Horlogère Suisse',
    date: '31.05.2017',
    url: 'https://patrimoine.bourgognefranchecomte.fr/documents/ETA_6497-2.pdf',
    usage:
      'Source de recoupement (variante 21 600 A/h) : ordre d’assemblage par étapes, lubrifiants par étape, procédure d’extraction de la tige.',
  },
  {
    id: 'ranfft',
    title: 'Unitas 6497 (fiche 10348)',
    shortTitle: 'Ranfft',
    publisher: 'Ranfft Watch Database',
    url: 'https://ranfft.org/caliber/10348-Unitas-6497',
    usage: 'Année de lancement (1950) et famille de variantes (6497, 6497-1, 6497-2, 6498).',
  },
  {
    id: 'monochrome',
    title: 'The History of the ETA Unitas 6497 and 6498',
    shortTitle: 'Monochrome',
    publisher: 'Monochrome Watches (D. Peshkov)',
    date: '20.09.2024',
    url: 'https://monochrome-watches.com/history-eta-unitas-6497-and-6498-hand-wound-lepine-savonette-movements-technical-guide',
    usage:
      'Historique (désignation ETA 6497-1 en 1967), disposition Lépine (petite seconde à 9 h), absence de stop-seconde.',
  },
]

export const CT1: Basis = { kind: 'source', sourceId: 'ct-6497-1' }
export const CT2: Basis = { kind: 'source', sourceId: 'ct-6497-2' }
export const PRINCIPE: Basis = { kind: 'principe' }
export const ct1 = (detail: string): Basis => ({ kind: 'source', sourceId: 'ct-6497-1', detail })

/** Lubrifiants de la légende du CT 6497-1 (p. 5-6). */
export const LUBRICANTS: readonly Lubricant[] = [
  { id: 'huile-fine', label: 'Huile fine', products: ['Moebius 9010'] },
  { id: 'huile-epaisse', label: 'Huile épaisse ou graisse', products: ['Moebius HP-1300', 'Moebius D5'] },
  { id: 'graisse', label: 'Graisse', products: ['Moebius 9501', 'Jismaa 124'] },
  { id: 'huile-levees', label: 'Huile spéciale pour levées', products: ['Moebius 941', 'Moebius 9415'] },
]

/** Caractéristiques du calibre ETA 6497-1 (CT 6497-1, p. 1, sauf mention). */
export const SPECS: readonly MovementSpec[] = [
  { label: 'Calibre', value: '16½ lignes (Ø 36,60 mm)', basis: CT1 },
  { label: 'Hauteur sur mouvement', value: '4,50 mm', basis: CT1 },
  { label: 'Fréquence', value: '18 000 alternances/heure (2,5 Hz)', basis: ct1('18’000 A/h ; 2,5 Hz par calcul') },
  { label: 'Réserve de marche', value: '46 heures', basis: CT1 },
  { label: 'Rubis', value: '17', basis: CT1 },
  { label: 'Angle de levée du balancier', value: '44°', basis: CT1 },
  { label: 'Remontage', value: 'Manuel', basis: CT1 },
  { label: 'Affichage', value: 'Heures, minutes, petite seconde à 9 h (disposition Lépine)', basis: { kind: 'source', sourceId: 'monochrome' } },
  { label: 'Stop-seconde', value: 'Non', basis: { kind: 'source', sourceId: 'monochrome' } },
  { label: 'Réglage', value: 'Raquette ETACHRON avec correcteur', basis: CT1 },
  { label: 'Pare-chocs', value: 'Amortisseurs empierrés, dessus et dessous', basis: CT1 },
  { label: 'Origine', value: 'Unitas, lancé en 1950 ; désigné ETA 6497-1 à partir de 1967', basis: { kind: 'source', sourceId: 'ranfft', detail: 'lancement 1950 ; désignation 1967 : Monochrome' } },
]
