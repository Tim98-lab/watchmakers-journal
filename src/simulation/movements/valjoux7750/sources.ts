import type { Basis, Lubricant, MovementSpec, SourceRef } from '../../types'

/**
 * Sources documentaires du calibre Valjoux 7750 (dossier : docs/calibres/valjoux-7750.md).
 * Les communications techniques ETA portent une réserve de droits : elles sont citées comme
 * sources de faits (nomenclature, ordre, lubrifiants, couples, réglages), jamais reproduites.
 */
export const SOURCES: readonly SourceRef[] = [
  {
    id: 'ct-7750-17',
    title: 'Communication technique 13¼‴ Valjoux 7750 (CT 7750, FDE 465595 17)',
    shortTitle: 'CT 7750 (2022)',
    publisher: 'ETA SA Manufacture Horlogère Suisse',
    date: '24.08.2022',
    url: 'https://www.cousinsuk.com/pdf/products/9880_eta7750_2022.pdf',
    usage:
      'Source principale : caractéristiques, liste des fournitures, ordre d’assemblage en huit étapes, schémas de lubrification, pièces à ne pas laver, nettoyage, réglages du chronographe. Ne donne aucun couple de desserrage. Document non reproductible : seuls les faits sont repris.',
  },
  {
    id: 'ct-7750-05',
    title: 'Communication technique 13¼‴ Valjoux 7750 (CT 7750, FDE 465595 05)',
    shortTitle: 'CT 7750 (2010)',
    publisher: 'ETA SA Manufacture Horlogère Suisse',
    date: '27.04.2010',
    url: 'https://boley.de/downloads/f149b2731c4943df8605c7e18b51021d/VALJOUX-7758.pdf',
    usage: 'Couples minimum de desserrage (ML), absents de l’édition 2022 ; anciens numéros ETA des fournitures.',
  },
  {
    id: 'damasko-7750',
    title: 'Valjoux 7750 (présentation du calibre)',
    shortTitle: 'Damasko',
    publisher: 'Damasko GmbH',
    url: 'https://www.damasko-watches.com/en/Company-Technologies/Movements-Manufacture-caliber/Valjoux-7750/',
    usage: 'Remontage automatique dans un seul sens, que les CT consultées ne précisent pas.',
  },
]

export const CT: Basis = { kind: 'source', sourceId: 'ct-7750-17' }
export const ct = (detail: string): Basis => ({ kind: 'source', sourceId: 'ct-7750-17', detail })
export const CT10: Basis = { kind: 'source', sourceId: 'ct-7750-05' }
export const PRINCIPE: Basis = { kind: 'principe' }

/** Lubrifiants des légendes de la CT 7750 de 2022 (p. 7 à 21). */
export const LUBRICANTS: readonly Lubricant[] = [
  { id: 'huile-fine', label: 'Huile fine', products: ['Moebius 9010'] },
  { id: 'huile-epaisse', label: 'Huile épaisse', products: ['Moebius HP-1300', 'Moebius HP-1300 SC (chronographe, calendrier)'] },
  { id: 'graisse', label: 'Graisse', products: ['Molykote DX', 'Moebius 9504'] },
  { id: 'huile-levees', label: 'Huile spéciale pour levées', products: ['Moebius 9415'] },
]

/** Caractéristiques du calibre Valjoux 7750 (CT 2022, p. 1, sauf mention). */
export const SPECS: readonly MovementSpec[] = [
  { label: 'Calibre', value: '13¼ lignes (Ø 30,00 mm)', basis: CT },
  { label: 'Hauteur', value: '7,90 mm (hors-tout)', basis: CT },
  { label: 'Fréquence', value: '28 800 alternances/heure (4 Hz)', basis: CT },
  { label: 'Réserve de marche', value: '48 heures minimum, 54 heures typique', basis: ct('l’édition 2010 donne 48 h') },
  { label: 'Rubis', value: '25', basis: CT },
  { label: 'Angle de levée du balancier', value: '49°', basis: ct('également CT 2010') },
  { label: 'Remontage', value: 'Automatique, masse oscillante sur roulement à billes ; manuel par la tige', basis: ct('pos. 43, 48') },
  { label: 'Sens de remontage', value: 'Un seul sens de rotation de la masse', basis: { kind: 'source', sourceId: 'damasko-7750' } },
  {
    label: 'Affichage',
    value: 'Heures, minutes, petite seconde ; chronographe : seconde au centre, compteurs 30 minutes et 12 heures ; quantième semi-instantané et jour',
    basis: ct('p. 26'),
  },
  { label: 'Poussoirs', value: 'A : départ et arrêt ; B : remise à zéro', basis: ct('p. 26') },
  { label: 'Commande du chronographe', value: 'Came (pos. 29) et pignon oscillant (pos. 39), sans roue à colonnes', basis: ct('liste des fournitures') },
  { label: 'Pare-chocs', value: 'INCABLOC', basis: ct('pos. 1-2 et 27-6') },
  {
    label: 'Correction rapide',
    value: 'Impossible entre 20 h et 2 h, et lorsque la roue entraîneuse de l’indicateur de quantième est en prise',
    basis: ct('p. 21 et 26'),
  },
]
