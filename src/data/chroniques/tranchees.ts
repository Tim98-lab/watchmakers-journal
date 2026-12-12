import type { Investigation } from '../../types/content'

/** Enquête 3 — Le temps des tranchées (faits vérifiés, décembre 2026). */
export const TRANCHEES: Investigation = {
  id: 'tranchees',
  number: 3,
  title: 'Le temps des tranchées',
  subtitle: 'L’évolution de la montre-bracelet',
  nature: 'historique',
  period: '1810 – 1930',
  place: 'Europe, campagnes coloniales, front occidental',
  subject: 'Les montres de campagne et les montres de tranchée',
  question: 'Pourquoi la montre a-t-elle quitté la poche pour le poignet ?',
  framing:
    'Vous rassemblez les pièces d’un dossier sur la naissance de la montre-bracelet masculine : ce rôle d’enquêteur est la seule fiction. Les documents sont d’époque ; plusieurs idées reçues y sont confrontées aux sources.',
  characters: [
    { name: 'Caroline Murat', role: 'Reine de Naples, sœur de Napoléon, cliente de Breguet.', nature: 'historique' },
    { name: 'Alberto Santos-Dumont', role: 'Aviateur brésilien établi à Paris.', nature: 'historique' },
    { name: 'Louis Cartier', role: 'Joaillier parisien, ami de Santos-Dumont.', nature: 'historique' },
    { name: 'Les officiers britanniques', role: 'Acheteurs de leurs propres montres, faute de montre réglementaire.', nature: 'historique' },
  ],
  documents: [
    {
      id: 'campaign-1915',
      title: 'Publicité « Campaign Watch »',
      date: '1915',
      nature: 'archive',
      description: 'Publicité britannique pour une montre-bracelet de campagne : la plus ancienne publicité de ce type retrouvée et datée de façon sûre.',
      image: {
        path: 'images/chroniques/campaign-watch-1915.jpg',
        caption: 'Publicité britannique pour une « Campaign Watch », 1915.',
        author: 'Mappin & Webb (publicité)',
        license: 'Domaine public',
        sourcePage: 'https://commons.wikimedia.org/wiki/File:Campaign_Watch_1915.jpg',
      },
    },
    {
      id: 'tranchee-1916',
      title: 'Une montre de tranchée',
      date: '1916',
      nature: 'photographie',
      description: 'Photographie récente d’une montre de tranchée en or de 1916 : boîtier de petite montre de poche muni d’anses en fil.',
      image: {
        path: 'images/chroniques/trench-watch-1916.jpg',
        caption: 'Montre de tranchée en or de 1916.',
        author: 'Sergei Gutnikov',
        license: 'Domaine public',
        sourcePage: 'https://commons.wikimedia.org/wiki/File:Trench_watch_1916_gold.jpg',
      },
    },
    {
      id: 'signalling-1918',
      title: 'Frontispice du manuel « Signalling »',
      date: '1918',
      nature: 'archive',
      description: 'Publicité pour une montre-bracelet en tête d’un manuel militaire de transmissions publié à Londres.',
      image: {
        path: 'images/chroniques/signalling-1918.jpg',
        caption: 'Publicité pour une montre-bracelet, manuel Signalling (Londres, 1918).',
        author: 'Auteur inconnu (numérisation : Andy Dingley)',
        license: 'Domaine public',
        sourcePage: 'https://commons.wikimedia.org/wiki/File:Frontispiece,_watch_advertisement_(Signalling,_1918).jpg',
      },
    },
  ],
  steps: [
    {
      id: 'bijou',
      title: 'Un bijou de dame',
      kind: 'contexte',
      blocks: [
        {
          kind: 'p',
          text: 'Au XIXᵉ siècle, l’homme porte sa montre dans la poche. Le poignet est d’abord le domaine du bijou : le 8 juin 1810, Caroline Murat, reine de Naples, commande à Breguet une « répétition de forme oblongue pour bracelet », la n° 2639, achevée le 21 décembre 1812. C’est l’une des plus anciennes montres-bracelets documentées ; elle est aujourd’hui introuvable.',
        },
      ],
      links: [{ kind: 'musee', recordId: 'breguet-2639', label: 'Fiche du Musée : Breguet n° 2639' }],
      question: {
        id: 'tr-q1',
        prompt: 'Que sait-on de l’aspect de la montre de Caroline Murat ?',
        choices: [
          'Elle est exposée chez Breguet',
          'Rien de visuel : l’objet est perdu, seules les archives la décrivent',
          'Des photographies de 1855 la montrent',
          'Elle a été retrouvée en 2012',
        ],
        answer: 1,
        explanation: 'La dernière trace est une réparation en 1855 ; toute image serait une reconstitution.',
      },
    },
    {
      id: 'campagnes',
      title: 'La montre de campagne',
      kind: 'examen',
      blocks: [
        {
          kind: 'p',
          text: 'Pendant les campagnes coloniales de la fin du XIXᵉ siècle et la seconde guerre des Boers (1899-1902), des officiers britanniques portent leur montre au poignet : le plus souvent une petite montre de poche glissée dans un bracelet de cuir, le **wristlet**. Selon la presse horlogère, Mappin & Webb fournit une montre de campagne lors de la bataille d’Omdurman (1898).',
        },
      ],
      documents: ['campaign-1915'],
      question: {
        id: 'tr-q2',
        prompt: 'Pourquoi le poignet convient-il mieux que la poche à un officier en campagne ?',
        choices: [
          'La montre y est plus précise',
          'Il peut lire l’heure d’un coup d’œil sans lâcher ce qu’il tient (rênes, arme, jumelles)',
          'C’est imposé par le règlement',
          'La montre y est mieux protégée de l’eau',
        ],
        answer: 1,
        explanation: 'C’est l’argument constant des publicités et des récits d’époque : l’heure disponible sans les mains.',
      },
    },
    {
      id: 'tranchee',
      title: 'Anatomie d’une montre de tranchée',
      kind: 'examen',
      blocks: [
        {
          kind: 'p',
          text: 'Les « montres de tranchée » de 1914-1918 sont souvent de petits boîtiers de montre de poche, généralement en argent, auxquels on soude des **anses en fil** pour passer un bracelet de cuir. Leur trait distinctif est le **cadran luminescent**, aux chiffres et aiguilles peints au radium. Les officiers ne recevaient pas de montre réglementaire : ils l’achetaient sur leur indemnité d’équipement.',
        },
      ],
      documents: ['tranchee-1916', 'signalling-1918'],
      question: {
        id: 'tr-q3',
        prompt: 'Quelle caractéristique distingue le plus nettement une montre de tranchée d’une montre de poche ordinaire ?',
        choices: ['Un mouvement plus grand', 'Le cadran luminescent et les anses en fil', 'Le remontage automatique', 'Le boîtier en acier inoxydable'],
        answer: 1,
        explanation: 'Lisibilité de nuit et port au poignet : les deux adaptations qui caractérisent ces montres.',
      },
    },
    {
      id: 'grille',
      title: 'Une idée reçue : la grille « anti-éclats »',
      kind: 'deduction',
      blocks: [
        {
          kind: 'p',
          text: 'Certaines montres de tranchée portent une grille ajourée devant le verre, que les collectionneurs appellent « shrapnel guard ». Ce nom date sans doute de l’après-guerre : à l’époque, on parlait de « mesh guard » ou de « watch protector ».',
        },
      ],
      question: {
        id: 'tr-q4',
        prompt: 'Que protégeait réellement cette grille ?',
        choices: [
          'Le porteur contre les éclats d’obus',
          'Le verre contre les chocs du quotidien',
          'Le cadran contre la lumière',
          'Le mouvement contre la boue',
        ],
        answer: 1,
        explanation: 'Une grille légère ne pouvait arrêter un éclat d’obus ; elle protégeait le verre, fragile, des chocs ordinaires.',
      },
    },
    {
      id: 'precision',
      title: 'La précision au poignet',
      kind: 'operation',
      blocks: [
        {
          kind: 'p',
          text: 'Restait à prouver qu’une montre-bracelet pouvait être précise. En 1904, Louis Cartier conçoit pour Santos-Dumont une montre-bracelet d’aviateur, commercialisée à partir de 1911. Selon Rolex, une de ses montres-bracelets obtient en 1910 un certificat de chronomètre du bureau officiel de Bienne, et en 1914 un certificat de classe « A » de l’observatoire de Kew, jusque-là réservé aux chronomètres de marine.',
        },
        {
          kind: 'note',
          tone: 'fait',
          text: 'Les distinctions de 1910 et 1914 sont rapportées par Rolex ; elles n’ont pas été recoupées par une source indépendante.',
        },
        { kind: 'h', text: 'Opération : contrôler la marche en positions' },
        {
          kind: 'p',
          text: 'Au chronocomparateur, on relève la marche montre couchée (cadran en haut, cadran en bas), puis debout dans plusieurs positions verticales. Une montre de poche passe l’essentiel de son temps debout dans le gousset ; une montre-bracelet passe par toutes les positions au fil de la journée. Les écarts entre positions, dus notamment au **balourd** du balancier et aux frottements différents des pivots, deviennent donc déterminants.',
        },
        {
          kind: 'figure',
          figure: 'trace-chrono',
          caption: 'Lire la trace : la pente donne la marche dans la position mesurée ; on compare ensuite les positions entre elles.',
        },
      ],
      links: [
        { kind: 'musee', recordId: 'cartier-santos', label: 'Fiche du Musée : Cartier Santos' },
        { kind: 'lecon', parcoursId: 'regulation', lessonId: 'positions', label: 'Leçon : le réglage en positions' },
      ],
      question: {
        id: 'tr-q5',
        prompt: 'Pourquoi une montre-bracelet est-elle plus difficile à régler qu’une montre de poche ?',
        choices: [
          'Elle change sans cesse de position et subit davantage de chocs et d’écarts de température',
          'Elle a moins de rubis',
          'Elle ne peut pas avoir de spiral',
          'Elle n’a pas de raquette',
        ],
        answer: 0,
        explanation: 'Au poignet, la montre passe par toutes les positions, subit les chocs du bras et la chaleur du corps : la régularité est plus difficile à obtenir.',
      },
    },
  ],
  conclusion: [
    {
      kind: 'p',
      text: 'Après la guerre, les soldats démobilisés gardent leur montre-bracelet et la mode masculine change. Selon le chercheur David Boettcher, les ventes de montres-bracelets dépassent celles des montres de poche au Royaume-Uni vers 1930 ; le musée Seiko situe dans les années 1930 le moment où la production de montres-bracelets dépasse celle des montres de poche.',
    },
    {
      kind: 'p',
      text: 'La montre-bracelet doit alors résoudre ses propres problèmes : la poussière et l’eau (boîtier Oyster, 1926), et le remontage quotidien (montre automatique de Harwood).',
    },
  ],
  sources: [
    { title: 'Trench Watches', publisher: 'VintageWatchStraps (David Boettcher)', url: 'https://vintagewatchstraps.com/trenchwatches.php' },
    { title: 'Trench watches: how the rigours of trench warfare in World War I shaped the anatomy of the wristwatch', publisher: 'The Jewellery Editor', url: 'https://www.thejewelleryeditor.com/watches/article/trench-watches-how-the-rigours-of-trench-warfare-in-world-war-i-shaped-the-anatomy-of-the-wristwatch/' },
    { title: 'Mappin & Webb military watches: Rule Britannia', publisher: 'The Jewellery Editor', url: 'https://thejewelleryeditor.com/watches/article/mappin-webb-military-watches-rule-britannia' },
    { title: 'Relation between watches and society 10', publisher: 'The Seiko Museum Ginza', url: 'https://museum.seiko.co.jp/en/knowledge/relation_10/' },
    { title: 'First purchase: Caroline Murat, Queen of Naples', publisher: 'Breguet', url: 'https://breguet.com/en/breguet-house/1801-1823/first-purchase-caroline-murat-queen-naples' },
    { title: 'Santos de Cartier, the Flight Line of an Icon', publisher: 'WorldTempus', url: 'https://en.worldtempus.com/article/watch-knowledge/santos-de-cartier-flight-line-icon-cartier-81721.html' },
    { title: 'Rolex History – 1905-1919', publisher: 'Rolex', url: 'https://www.rolex.com/about-rolex/history/1905-1919' },
  ],
}
