import type { Basis, Lubricant, MovementSpec, SourceRef } from '../../types'

/**
 * Sources documentaires du calibre ETA 2824-2 (dossier : docs/calibres/eta-2824-2.md).
 * Les documents ETA portent une réserve de droits : ils sont cités comme sources de faits
 * (nomenclature, ordre, lubrifiants, couples, tolérances), jamais reproduits ni intégrés.
 */
export const SOURCES: readonly SourceRef[] = [
  {
    id: 'ct-2824-25',
    title: 'Communication technique 11½‴ ETA 2824-2 (CT 2824-2, FDE 481688 25)',
    shortTitle: 'CT 2824-2 (2022)',
    publisher: 'ETA SA Manufacture Horlogère Suisse',
    date: '06.10.2022',
    url: 'https://shopb2b.eta.ch/technicaldocuments/index/pdf/id/1883/',
    usage:
      'Source principale : caractéristiques, liste des fournitures, ordre d’assemblage en six étapes, lubrifiants, pièces à ne pas laver. Ne donne aucun couple de desserrage. Document non reproductible : seuls les faits sont repris.',
  },
  {
    id: 'ct-2824-20',
    title: 'Communication technique 11½‴ ETA 2824-2 (CT 2824-2, FDE 481688 20)',
    shortTitle: 'CT 2824-2 (2015)',
    publisher: 'ETA SA Manufacture Horlogère Suisse',
    date: '12.06.2015',
    url: 'https://watchguy.co.uk/tmp/ETA%202824-2.pdf',
    usage: 'Couples minimum de desserrage (ML), absents de l’édition 2022 ; recoupement de l’ordre et de la lubrification.',
  },
  {
    id: 'ct-2824-15',
    title: 'Communication technique 11½‴ ETA 2824-2 (CT 2824-2, FDE 481688 15)',
    shortTitle: 'CT 2824-2 (2013)',
    publisher: 'ETA SA Manufacture Horlogère Suisse',
    date: '17.01.2013',
    url: 'https://www.comptoir-nicois.com/medias/notices/eta_2824-2.pdf',
    usage: 'Correspondance entre positions, anciens numéros ETA et numéros d’article ; désignations détaillées du réglage (raquette en deux pièces, porte-piton ETACHRON).',
  },
  {
    id: 'ct-2824-12',
    title: 'Communication technique 11½‴ ETA 2824-2 (CT 2824-2, FDE 481688 12)',
    shortTitle: 'CT 2824-2 (2011)',
    publisher: 'ETA SA Customer Service',
    date: '07.02.2011',
    url: 'http://watchcollector.free.fr/hebergement/steyr/CT_2824-2_FDE_481688_12.pdf.PDF',
    usage: 'Pièces internes du barillet (tambour, arbre, ressort NM) et tube de centre, listés séparément ; recoupement des couples.',
  },
  {
    id: 'ih-2824',
    title: 'Information habillage 11½‴ ETA 2824-2 (IH 2824-2, FDE 478720 14)',
    shortTitle: 'IH 2824-2',
    publisher: 'ETA SA Manufacture Horlogère Suisse',
    date: '17.10.2016',
    url: 'http://www.files.masteroftime.ch/2824-2%20ETA%20Manufacturing%20information.pdf',
    usage:
      'Fonctions, tige à trois positions, pare-chocs Nivachoc, matériaux ; tableau des quatre exécutions (marche, écarts entre positions, isochronisme, amplitudes, repère maximal) ; outils ETA. Données indicatives de fabrication.',
  },
  {
    id: 'ranfft',
    title: 'ETA 2824 (fiche 4186)',
    shortTitle: 'Ranfft',
    publisher: 'Ranfft Watch Database',
    url: 'https://ranfft.org/caliber/4186-ETA-2824',
    usage: 'Année de lancement du calibre 2824 (1971) et famille 28 800 A/h. Ses valeurs de réserve et d’angle de levée diffèrent d’ETA : on retient ETA.',
  },
  {
    id: 'monochrome',
    title: 'The History of the ETA 2824, the Workhorse Calibre that Shaped the Industry',
    shortTitle: 'Monochrome',
    publisher: 'Monochrome Watches (D. Peshkov)',
    date: '14.06.2024',
    url: 'https://monochrome-watches.com/the-history-of-the-eta-2824-the-mundane-calibre-that-shaped-the-industry/',
    usage: 'Historique : 2824 lancé en 1971, 2824-1 de 1979 à 1982, 2824-2 produit depuis 1982.',
  },
]

export const CT: Basis = { kind: 'source', sourceId: 'ct-2824-25' }
export const ct = (detail: string): Basis => ({ kind: 'source', sourceId: 'ct-2824-25', detail })
export const CT15: Basis = { kind: 'source', sourceId: 'ct-2824-15' }
export const CT12: Basis = { kind: 'source', sourceId: 'ct-2824-12' }
export const ih = (detail: string): Basis => ({ kind: 'source', sourceId: 'ih-2824', detail })
export const PRINCIPE: Basis = { kind: 'principe' }

/** Lubrifiants de la légende de la CT 2824-2 de 2022 (p. 9 à 19). */
export const LUBRICANTS: readonly Lubricant[] = [
  { id: 'huile-fine', label: 'Huile fine', products: ['Moebius 9010'] },
  { id: 'huile-epaisse', label: 'Huile épaisse', products: ['Moebius HP-1300', 'Moebius HP-1300 SC (minuterie et quantième)'] },
  { id: 'graisse', label: 'Graisse', products: ['Moebius 9504'] },
  { id: 'huile-levees', label: 'Huile spéciale pour levées', products: ['Moebius 9415'] },
]

/** Caractéristiques du calibre ETA 2824-2 (CT 2022, p. 1, sauf mention). */
export const SPECS: readonly MovementSpec[] = [
  { label: 'Calibre', value: '11½ lignes (Ø d’emboîtage 25,60 mm ; Ø total 26,00 mm)', basis: ct('Ø 25,60 mm ; Ø total 26,00 mm : IH') },
  { label: 'Hauteur sur mouvement', value: '4,60 mm', basis: CT },
  { label: 'Fréquence', value: '28 800 alternances/heure (4 Hz)', basis: ct('28’800 A/h ; 4 Hz : IH') },
  { label: 'Réserve de marche', value: '38 heures minimum, 42 heures typique', basis: ct('les éditions antérieures à 2022 donnent 38 h') },
  { label: 'Rubis', value: '25', basis: CT },
  { label: 'Angle de levée du balancier', value: '50°', basis: CT },
  { label: 'Remontage', value: 'Automatique, masse oscillante sur roulement à billes ; manuel par la tige', basis: ih('section 5') },
  { label: 'Affichage', value: 'Heures, minutes, seconde au centre ; quantième semi-instantané, guichet à 3 h', basis: ih('sections 3 et 8') },
  { label: 'Tige', value: '3 positions : marche et remontage ; correction rapide de la date ; mise à l’heure', basis: ih('section 4') },
  { label: 'Stop-seconde', value: 'Facultatif (levier stop dans la liste des fournitures)', basis: ih('section 4 ; levier stop : CT, pos. 15') },
  { label: 'Réglage', value: 'Raquette en deux pièces avec correcteur ; porte-piton ETACHRON', basis: { kind: 'source', sourceId: 'ct-2824-15' } },
  { label: 'Pare-chocs', value: 'Nivachoc', basis: ih('section 8') },
  { label: 'Platine et ponts', value: 'Laiton', basis: ih('section 5') },
  {
    label: 'Origine',
    value: 'Calibre 2824 lancé en 1971 ; version 2824-2 produite depuis 1982',
    basis: { kind: 'source', sourceId: 'monochrome', detail: '1971 également chez Ranfft' },
  },
]
