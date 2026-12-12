import type { Investigation } from '../../types/content'

const CC_BY_SA_4 = 'https://creativecommons.org/licenses/by-sa/4.0'

/** Enquête 1 — Le secret de la longitude (faits vérifiés, décembre 2026). */
export const LONGITUDE: Investigation = {
  id: 'longitude',
  number: 1,
  title: 'Le secret de la longitude',
  subtitle: 'John Harrison et la chronométrie marine',
  nature: 'historique',
  period: '1714 – 1773',
  place: 'Angleterre, Atlantique et Antilles',
  subject: 'Les garde-temps marins de John Harrison, et H4',
  question: 'Comment une montre peut-elle permettre de déterminer la longitude en mer ?',
  framing:
    'Vous reprenez le dossier comme un enquêteur : ce rôle est le seul élément de fiction. Les dates, les chiffres et les personnages sont documentés ; lorsque les sources divergent, l’enquête le signale.',
  characters: [
    { name: 'John Harrison', dates: '1693 – 1776', role: 'Charpentier de formation, horloger autodidacte, auteur de H1 à H5.', nature: 'historique' },
    { name: 'William Harrison', role: 'Son fils, qui accompagne H4 lors des épreuves en mer.', nature: 'historique' },
    { name: 'Nevil Maskelyne', role: 'Astronome royal à partir de 1765, défenseur de la méthode des distances lunaires.', nature: 'historique' },
    { name: 'Larcum Kendall', role: 'Horloger, auteur de K1, copie de H4.', nature: 'historique' },
    { name: 'George III', role: 'Roi de Grande-Bretagne, qui fait éprouver H5 à son observatoire de Kew.', nature: 'historique' },
  ],
  documents: [
    {
      id: 'portrait-harrison',
      title: 'Portrait de John Harrison',
      date: 'vers 1767',
      nature: 'archive',
      description: 'Portrait à l’huile par Thomas King, conservé aux Royal Museums Greenwich.',
      image: {
        path: 'images/chroniques/harrison-portrait.jpg',
        caption: 'John Harrison, portrait à l’huile par Thomas King, vers 1767 (Royal Museums Greenwich).',
        author: 'Thomas King',
        license: 'Domaine public',
        sourcePage: 'https://commons.wikimedia.org/wiki/File:John_Harrison_(1693_-_1776)_RMG_RP7416.jpg',
      },
    },
    {
      id: 'gravure-h4',
      title: 'Gravure du mouvement de H4',
      nature: 'archive',
      description:
        'Gravure ancienne du mouvement de H4. Sa provenance est incertaine : Commons l’attribue à un ouvrage de Ferdinand Berthoud de 1802, alors que le nom du fichier renvoie aux Principles of Mr Harrison’s Time-keeper de 1767.',
      image: {
        path: 'images/chroniques/h4-gravure.jpg',
        caption: 'Gravure du mouvement de H4 (provenance discutée : 1767 ou 1802).',
        author: 'Gravure ancienne (attribuée à un ouvrage de Ferdinand Berthoud)',
        license: 'Domaine public',
        sourcePage: 'https://commons.wikimedia.org/wiki/File:Harrison_H4_clock_in_The_principles_of_Mr_Harrison%27s_time-keeper_1767.jpg',
      },
    },
    {
      id: 'mouvement-h4',
      title: 'Le mouvement de H4 aujourd’hui',
      nature: 'photographie',
      description: 'Photographie récente du mouvement de H4 exposé à Greenwich.',
      image: {
        path: 'images/chroniques/h4-mouvement.jpg',
        caption: 'Le mouvement de H4 (photographie de 2015, Observatoire royal de Greenwich).',
        author: 'Mike Peel (www.mikepeel.net)',
        license: 'CC BY-SA 4.0',
        licenseUrl: CC_BY_SA_4,
        sourcePage: 'https://commons.wikimedia.org/wiki/File:Harrison_H4_clockwork_1.jpg',
      },
    },
    {
      id: 'acte-1714',
      title: 'Les primes du Longitude Act de 1714',
      date: '1714',
      nature: 'archive',
      description: 'Résumé des récompenses prévues par la loi, d’après les historiens des mathématiques de l’université de St Andrews.',
      content: [
        {
          kind: 'facts',
          items: [
            { term: '10 000 £', text: 'Méthode exacte à un degré près (soixante milles géographiques).' },
            { term: '15 000 £', text: 'Aux deux tiers de cette distance.' },
            { term: '20 000 £', text: 'À un demi-degré près.' },
            { term: 'Épreuve', text: 'Un voyage vers les Antilles.' },
          ],
        },
      ],
    },
  ],
  steps: [
    {
      id: 'probleme',
      title: 'Le problème du navigateur',
      kind: 'contexte',
      blocks: [
        {
          kind: 'p',
          text: 'Un navigateur trouve sa **latitude** en mesurant la hauteur du Soleil à midi ou celle de l’étoile Polaire. La **longitude**, elle, ne se lit pas dans le ciel : elle dépend de l’heure. La Terre tourne de 360° en 24 heures, soit 15° par heure. Connaître l’heure du port de départ au moment du midi local du navire, c’est connaître l’écart de longitude.',
        },
        {
          kind: 'p',
          text: 'En 1714, le Parlement britannique vote le **Longitude Act**, qui promet jusqu’à 20 000 £ à qui trouvera une méthode pratique. Consultez la pièce « Les primes du Longitude Act ».',
        },
      ],
      documents: ['acte-1714'],
      question: {
        id: 'lon-q1',
        prompt: 'À bord, il est midi solaire. Votre montre, réglée sur Greenwich, indique 15 h 20. Votre longitude ?',
        choices: ['20° Est', '50° Ouest', '50° Est', '80° Ouest'],
        answer: 1,
        explanation:
          'Greenwich est en avance de 3 h 20 : le navire est à l’ouest. 3 h 20 = 3,333 h × 15° = 50°. Longitude 50° Ouest.',
      },
    },
    {
      id: 'exigence',
      title: 'Ce que la loi exige d’une montre',
      kind: 'operation',
      blocks: [
        {
          kind: 'p',
          text: 'Un degré de longitude vaut 4 minutes de temps ; un demi-degré, 2 minutes. Pour la prime maximale, la montre ne doit donc pas accumuler plus de 2 minutes d’erreur sur toute la traversée vers les Antilles.',
        },
        {
          kind: 'note',
          tone: 'principe',
          text: 'Ce qui compte n’est pas que la montre soit exacte, mais que sa marche soit **connue et régulière** : une avance constante se corrige par le calcul.',
        },
      ],
      question: {
        id: 'lon-q2',
        prompt: 'Pour une traversée de six semaines (42 jours), quelle irrégularité moyenne au plus la prime maximale tolère-t-elle ?',
        choices: ['Environ 3 secondes par jour', 'Environ 30 secondes par jour', 'Environ 2 minutes par jour', 'Aucune'],
        answer: 0,
        explanation: '120 secondes / 42 jours ≈ 2,9 s/j, et ce sur une montre secouée, mouillée, soumise aux variations de température.',
      },
    },
    {
      id: 'horloges',
      title: 'Les horloges de marine',
      kind: 'examen',
      blocks: [
        {
          kind: 'p',
          text: 'Harrison construit d’abord de grandes horloges de marine. **H1**, construite à Barrow upon Humber, est apportée à Londres en 1735 et éprouvée en 1736 lors d’un voyage vers Lisbonne, à l’aller sur le HMS Centurion et au retour sur le HMS Orford. Au retour, Harrison identifie correctement le cap Lizard, que les officiers prenaient pour le cap Start.',
        },
        {
          kind: 'p',
          text: '**H3**, commencée en 1740, l’occupe dix-neuf ans. Elle apporte deux inventions durables : le **roulement à rouleaux en cage** et la **lame bimétallique**, qui compense l’effet de la température sur le spiral.',
        },
      ],
      documents: ['portrait-harrison'],
      question: {
        id: 'lon-q3',
        prompt: 'Quel problème la lame bimétallique de H3 résout-elle ?',
        choices: [
          'L’usure des pivots',
          'L’effet de la température sur le spiral',
          'L’humidité dans le boîtier',
          'Le remontage en mer',
        ],
        answer: 1,
        explanation: 'Deux métaux de dilatations différentes se courbent avec la température : Harrison en tire une correction automatique de la marche.',
      },
    },
    {
      id: 'h4',
      title: 'Le choix de la montre : H4',
      kind: 'examen',
      blocks: [
        {
          kind: 'p',
          text: 'Harrison abandonne finalement la grande horloge pour une montre. **H4**, commencée en 1755 et achevée en 1759, mesure environ 13 cm de diamètre et pèse environ 1,45 kg. Son grand balancier bat cinq fois par seconde. Son échappement est une forme très modifiée de l’échappement à roue de rencontre, aux palettes en diamant, et un **remontoir d’égalité** réarmé toutes les 7,5 secondes environ fournit une force constante.',
        },
      ],
      documents: ['gravure-h4', 'mouvement-h4'],
      question: {
        id: 'lon-q4',
        prompt: 'Pourquoi Harrison ajoute-t-il un remontoir d’égalité ?',
        choices: [
          'Pour allonger la réserve de marche',
          'Pour que l’échappement reçoive une force constante, quel que soit l’état du ressort',
          'Pour remonter la montre automatiquement',
          'Pour sonner les heures',
        ],
        answer: 1,
        explanation: 'Un petit ressort réarmé à intervalles réguliers isole l’échappement des variations de couple du ressort principal.',
      },
      links: [{ kind: 'musee', recordId: 'harrison-h4', label: 'Fiche du Musée : H4' }],
    },
    {
      id: 'epreuves',
      title: 'Les épreuves en mer',
      kind: 'operation',
      blocks: [
        {
          kind: 'p',
          text: 'En novembre 1761, William Harrison embarque avec H4 sur le HMS Deptford pour la Jamaïque. À l’arrivée, le 19 janvier 1762, après environ 81 jours de mer, la montre ne retarde que de 5,1 secondes, une fois sa marche déclarée prise en compte.',
        },
        {
          kind: 'p',
          text: 'Une seconde épreuve part de Portsmouth le 28 mars 1764, sur le HMS Tartar, vers la Barbade. L’erreur calculée est d’environ 39 secondes sur environ sept semaines.',
        },
        {
          kind: 'note',
          tone: 'fait',
          title: 'Chiffres discutés',
          text: 'Les 5,1 secondes de la Jamaïque sont contestées, car la longitude de référence de l’île était elle-même incertaine. Pour la Barbade, les sources donnent 39,2 s en 47 jours (National Maritime Museum) ou 38,4 s en sept semaines (R. T. Gould).',
        },
      ],
      question: {
        id: 'lon-q5',
        prompt: 'Une erreur de 5,1 s de temps représente quelle erreur de longitude ? (1 s de temps = 15 secondes d’arc ; à l’équateur, 1 minute d’arc ≈ 1 mille nautique)',
        choices: ['Environ 1,3 mille nautique', 'Environ 13 milles nautiques', 'Environ 76 milles nautiques', 'Environ 0,1 mille nautique'],
        answer: 0,
        explanation: '5,1 × 15″ = 76,5″ d’arc ≈ 1,3′ d’arc, soit environ 1,3 mille nautique à l’équateur (un peu moins à la latitude de la Jamaïque).',
      },
    },
    {
      id: 'recompense',
      title: 'Une récompense disputée',
      kind: 'deduction',
      blocks: [
        {
          kind: 'p',
          text: 'Le Board of Longitude ne paie pas tout. Le Longitude Act du 10 mai 1765 fixe les conditions : 10 000 £, dont une partie déjà versée, après divulgation du principe de la montre, et le solde lorsque d’autres horlogers sauront la reproduire. En août 1765, six experts examinent H4 chez Harrison, qui doit en dévoiler le fonctionnement.',
        },
        {
          kind: 'p',
          text: 'Dans le même temps, Nevil Maskelyne, astronome royal à partir de 1765, défend une méthode concurrente : les **distances lunaires**, qui exigent des tables. Le premier Nautical Almanac, pour l’année 1767, est prêt fin 1766.',
        },
      ],
      question: {
        id: 'lon-q6',
        prompt: 'Pourquoi la reproductibilité de H4 était-elle une exigence légitime ?',
        choices: [
          'Parce que la Marine avait besoin de nombreuses montres, pas d’un prototype unique',
          'Parce que H4 était trop lourde',
          'Parce que Harrison refusait de la vendre',
          'Parce que la loi interdisait les montres',
        ],
        answer: 0,
        explanation: 'Une solution pratique devait pouvoir être fabriquée par d’autres horlogers et équiper des navires : d’où la commande d’une copie.',
      },
    },
  ],
  conclusion: [
    {
      kind: 'p',
      text: 'La copie de H4 par Larcum Kendall, **K1**, commandée en 1766 et achevée en 1769, accompagne James Cook lors de son deuxième voyage (1772-1775, HMS Resolution), puis de son troisième. George III fait éprouver **H5** à son observatoire de Kew, à Richmond, de mai à juillet 1772. En juin 1773, le Parlement accorde 8 750 £ à John et William Harrison.',
    },
    {
      kind: 'p',
      text: 'La méthode des distances lunaires et le chronomètre coexisteront longtemps ; mais Harrison a démontré qu’une montre pouvait garder l’heure en mer avec une régularité suffisante pour résoudre le problème. Ses garde-temps H1 à H4 appartiennent aux collections des Royal Museums Greenwich.',
    },
    {
      kind: 'note',
      tone: 'principe',
      title: 'Ce que retient l’horloger',
      text: 'La qualité d’un garde-temps se juge à la régularité de sa marche, pas à son exactitude ponctuelle : c’est encore le principe des épreuves de chronométrie.',
    },
  ],
  sources: [
    { title: 'English attack on the Longitude Problem', publisher: 'MacTutor History of Mathematics, University of St Andrews', url: 'https://mathshistory.st-andrews.ac.uk/HistTopics/Longitude2/' },
    { title: 'Longitude found – the story of Harrison’s timekeepers', publisher: 'Royal Museums Greenwich', url: 'https://www.rmg.co.uk/stories/time/harrisons-clocks-longitude-problem' },
    { title: 'H4 (ZAA0037)', publisher: 'Royal Museums Greenwich', url: 'https://www.rmg.co.uk/collections/objects/rmgc-object-79142' },
    { title: 'K1 (ZAA0038)', publisher: 'Royal Museums Greenwich', url: 'https://www.rmg.co.uk/collections/objects/rmgc-object-79143' },
    { title: 'How did astronomers including Nevil Maskelyne help solve the longitude problem?', publisher: 'Royal Museums Greenwich', url: 'https://www.rmg.co.uk/stories/time/longitude-found-nevil-maskelyne-lunar-method' },
    { title: 'Harrison, John 1693 – 1776', publisher: 'Science Museum Group', url: 'https://collection.sciencemuseumgroup.org.uk/people/ap21350/harrison-john' },
    { title: 'Marine Timekeeper known as « H5 »', publisher: 'Science Museum Group', url: 'https://collection.sciencemuseumgroup.org.uk/objects/co8448183/marine-timekeeper-known-as-h5-by-john-harrison-and-son-1770' },
    { title: 'Longitude and chronometers of the 18th century (R. T. Gould)', publisher: 'Naval Historical Society of Australia', url: 'https://navyhistory.au/longitude-and-chronometers-of-the-18th-century/4/' },
    { title: 'John Harrison and the Longitude problem (page du National Maritime Museum, 2008, copie archivée)', publisher: 'National Maritime Museum', url: 'https://pro.unibz.it/staff2/fzavatti/corso/harrison.html' },
    { title: 'The principles of Mr. Harrison’s time-keeper (1767)', publisher: 'Internet Archive', url: 'https://archive.org/details/principlesmrhar00unkngoog' },
  ],
}
