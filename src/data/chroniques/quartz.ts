import type { Investigation } from '../../types/content'

/** Enquête 4 — La révolution du quartz (faits vérifiés, décembre 2026). */
export const QUARTZ: Investigation = {
  id: 'quartz',
  number: 4,
  title: 'La révolution du quartz',
  subtitle: 'Seiko Astron et la crise horlogère',
  nature: 'historique',
  period: '1927 – 1985',
  place: 'États-Unis, Japon et Suisse',
  subject: 'Seiko Quartz Astron, Beta 21 et la crise de l’horlogerie suisse',
  question: 'Comment le quartz a-t-il bouleversé l’industrie horlogère mécanique ?',
  framing:
    'Vous retracez une révolution technique et industrielle comme un enquêteur : ce rôle est la seule fiction. Les chiffres viennent de sources publiées ; quand elles divergent, l’enquête donne une fourchette.',
  characters: [
    { name: 'Warren Marrison et J. W. Horton', role: 'Ingénieurs des Bell Telephone Laboratories, auteurs de la première horloge à quartz (1927).', nature: 'historique' },
    { name: 'Max Hetzel', role: 'Ingénieur suisse, concepteur de l’Accutron chez Bulova.', nature: 'historique' },
    { name: 'Nicolas G. Hayek', role: 'Consultant puis dirigeant du groupe issu de la fusion ASUAG-SSIH.', nature: 'historique' },
  ],
  documents: [
    {
      id: 'astron',
      title: 'La Seiko Quartz Astron',
      date: '1969',
      nature: 'photographie',
      description: 'Exemplaire de 1969 conservé au Deutsches Uhrenmuseum de Furtwangen.',
      image: {
        path: 'images/musee/seiko-astron.jpg',
        caption: 'Seiko Quartz Astron de 1969, Deutsches Uhrenmuseum (inv. 2012-047).',
        author: 'Deutsches Uhrenmuseum',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
        sourcePage: 'https://commons.wikimedia.org/wiki/File:Seiko_Astron.jpg',
      },
    },
    {
      id: 'beta-21',
      title: 'Le mouvement Beta 21',
      date: '1970',
      nature: 'photographie',
      description: 'Mouvement à quartz suisse présenté à Bâle en 1970, côté cadran.',
      image: {
        path: 'images/chroniques/beta-21.jpg',
        caption: 'Mouvement à quartz suisse Beta 21, côté cadran.',
        author: 'Omega-collector',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
        sourcePage: 'https://commons.wikimedia.org/wiki/File:Beta_21_movement_dial-side.jpg',
      },
    },
    {
      id: 'chiffres',
      title: 'Relevé : effectifs de l’horlogerie suisse',
      nature: 'archive',
      description: 'Ordres de grandeur publiés par le Dictionnaire historique de la Suisse et swissinfo.',
      content: [
        {
          kind: 'facts',
          items: [
            { term: 'Milieu des années 1960', text: 'Environ 70 000 personnes (DHS).' },
            { term: 'Fin des années 1960', text: 'Près de 90 000 (swissinfo).' },
            { term: 'Années 1980', text: '30 000 à 35 000 (DHS, swissinfo).' },
          ],
        },
      ],
    },
  ],
  steps: [
    {
      id: 'horloge-quartz',
      title: 'Un cristal qui bat',
      kind: 'contexte',
      blocks: [
        {
          kind: 'p',
          text: 'En 1927, Warren Marrison et J. W. Horton, des Bell Telephone Laboratories, construisent la première horloge pilotée par un oscillateur à quartz. Le quartz est **piézoélectrique** : une tension le déforme, et sa déformation produit une tension. Entretenu par un circuit, il vibre à une fréquence très stable.',
        },
        {
          kind: 'p',
          text: 'Il faudra quarante ans pour faire tenir l’ensemble dans une montre. Entre-temps, l’électricité entre au poignet : Hamilton Electric (1957), puis la Bulova **Accutron**, présentée le 10 octobre 1960, dont l’oscillateur est un diapason vibrant à 360 Hz.',
        },
      ],
      links: [
        { kind: 'musee', recordId: 'hamilton-electric-500', label: 'Fiche du Musée : Hamilton Electric 500' },
        { kind: 'musee', recordId: 'bulova-accutron', label: 'Fiche du Musée : Bulova Accutron' },
      ],
      question: {
        id: 'qz-q1',
        prompt: 'Un balancier à 18 000 A/h oscille à 2,5 Hz. Combien de fois plus vite vibre le diapason de l’Accutron ?',
        choices: ['14 fois', '144 fois', '360 fois', '1 440 fois'],
        answer: 1,
        explanation: '360 / 2,5 = 144. Une fréquence plus élevée rend l’oscillateur moins sensible aux perturbations de position et de chocs.',
      },
    },
    {
      id: 'neuchatel',
      title: 'Neuchâtel, 1967',
      kind: 'examen',
      blocks: [
        {
          kind: 'p',
          text: 'En 1967, des prototypes de montres à quartz du **Centre électronique horloger** de Neuchâtel (Beta 1 et Beta 2) sont éprouvés au concours chronométrique de l’Observatoire de Neuchâtel, aux côtés de prototypes à quartz de Seiko. Les montres à quartz dominent les résultats.',
        },
        {
          kind: 'note',
          tone: 'fait',
          text: 'Le classement exact des prototypes suisses n’a pas pu être vérifié : l’enquête s’en tient au constat, documenté, de la domination du quartz.',
        },
      ],
      question: {
        id: 'qz-q2',
        prompt: 'Que révèle ce concours ?',
        choices: [
          'Que la Suisse et le Japon maîtrisent tous deux la montre à quartz dès 1967',
          'Que le quartz est moins précis que le balancier',
          'Que seule la Suisse travaille sur le quartz',
          'Que le quartz est interdit aux concours',
        ],
        answer: 0,
        explanation: 'Les deux pays présentent des prototypes : la course est technique, mais aussi industrielle.',
      },
    },
    {
      id: 'astron',
      title: 'Tokyo, Noël 1969',
      kind: 'operation',
      blocks: [
        {
          kind: 'p',
          text: 'Le 25 décembre 1969, Seiko met en vente à Tokyo la **Quartz Astron 35SQ**, au prix de 450 000 yens. Son quartz oscille à 8 192 Hz ; Seiko annonce une précision de ±5 secondes par mois. En avril 1970, la Suisse présente à la foire de Bâle le **Beta 21**, lui aussi à 8 192 Hz ; environ 6 000 mouvements équiperont les montres d’une dizaine de marques.',
        },
      ],
      documents: ['astron', 'beta-21'],
      links: [{ kind: 'musee', recordId: 'seiko-astron', label: 'Fiche du Musée : Seiko Quartz Astron' }],
      question: {
        id: 'qz-q3',
        prompt: '±5 s par mois, c’est environ combien par jour ? Comparez au critère ISO 3159 des chronomètres mécaniques (marche moyenne entre −4 et +6 s/j).',
        choices: [
          'Environ ±0,17 s/j : bien plus régulier que le critère des chronomètres mécaniques',
          'Environ ±5 s/j : équivalent',
          'Environ ±1 s/j : à peine meilleur',
          'Environ ±15 s/j : moins bon',
        ],
        answer: 0,
        explanation: '5 / 30 ≈ 0,17 s/j : une régularité qui dépasse très largement le critère des chronomètres mécaniques.',
      },
    },
    {
      id: 'diviseur',
      title: 'De 8 192 Hz à la seconde',
      kind: 'operation',
      blocks: [
        {
          kind: 'p',
          text: 'Un circuit divise la fréquence du quartz par deux, étage après étage, jusqu’à une impulsion par seconde qui fait avancer l’aiguille.',
        },
        {
          kind: 'figure',
          figure: 'diviseur-quartz',
          caption: 'Chaque étage divise la fréquence par deux.',
        },
      ],
      question: {
        id: 'qz-q4',
        prompt: 'Combien de divisions par deux ramènent 8 192 Hz à 1 Hz ?',
        choices: ['8', '13', '15', '16'],
        answer: 1,
        explanation: '8 192 = 2¹³. Les montres ultérieures adopteront 32 768 Hz = 2¹⁵.',
      },
    },
    {
      id: 'crise',
      title: 'La crise',
      kind: 'deduction',
      blocks: [
        {
          kind: 'p',
          text: 'Avec la révolution électronique, l’horlogerie suisse traverse une crise structurelle. Consultez le relevé des effectifs.',
        },
      ],
      documents: ['chiffres'],
      question: {
        id: 'qz-q5',
        prompt: 'D’après le relevé, quelle part des emplois de la fin des années 1960 disparaît-elle au cours des années 1980 ?',
        choices: ['Environ un dixième', 'Environ un tiers', 'Environ deux tiers', 'La totalité'],
        answer: 2,
        explanation: 'De près de 90 000 à 30 000–35 000 : environ deux emplois sur trois disparaissent (un peu plus de la moitié si l’on part des 70 000 du milieu des années 1960).',
      },
    },
  ],
  conclusion: [
    {
      kind: 'p',
      text: 'En 1983, l’ASUAG et la SSIH fusionnent, à la suite d’un audit demandé par les banques et confié à Hayek Engineering. Le 1ᵉʳ mars 1983 est lancée la **Swatch**, montre à quartz en plastique de seulement 51 composants. En 1985, Nicolas G. Hayek et un groupe d’investisseurs prennent 51 % du groupe, renommé SMH, qui deviendra The Swatch Group en 1998.',
    },
    {
      kind: 'p',
      text: 'La montre mécanique ne disparaît pas : elle change de statut. Elle n’est plus l’instrument le plus précis, mais un objet de savoir-faire, celui que cette application vous propose de comprendre.',
    },
  ],
  sources: [
    { title: 'First quartz clock', publisher: 'Guinness World Records', url: 'https://www.guinnessworldrecords.com/world-records/754830-first-quartz-clock' },
    { title: 'Warren Marrison', publisher: 'National Inventors Hall of Fame', url: 'https://www.invent.org/inductees/warren-marrison' },
    { title: 'Bulova « Accutron » tuning-fork wristwatch', publisher: 'Royal Museums Greenwich', url: 'https://www.rmg.co.uk/collections/objects/rmgc-object-267375' },
    { title: 'Quartz Astron 50th anniversary story', publisher: 'Seiko Watch Corporation', url: 'https://www.seikowatches.com/sg-en/products/astron/special/story_qa50th_1' },
    { title: 'Longines: the forgotten « first commercial quartz crystal watch » (S. Foskett)', publisher: 'Europa Star', url: 'http://www.europastar.com/the-watch-files/archives-heritage/1004092126-longines-the-forgotten-first-commercial-quartz.html' },
    { title: 'Beta 21', publisher: 'Watch-Wiki', url: 'https://www.watch-wiki.net/doku.php?id=Beta_21' },
    { title: 'Horlogerie (E. Fallet, B. Veyrassat)', publisher: 'Dictionnaire historique de la Suisse', url: 'https://hls-dhs-dss.ch/fr/articles/013976/2020-08-11/' },
    { title: 'ASUAG (H. Pasquier)', publisher: 'Dictionnaire historique de la Suisse', url: 'https://hls-dhs-dss.ch/fr/articles/041990/2018-01-23/' },
    { title: 'Swatch clocks up a quarter of a century', publisher: 'swissinfo.ch', url: 'https://www.swissinfo.ch/eng/swatch-clocks-up-a-quarter-of-a-century/6474224' },
    { title: 'Swatch Group History', publisher: 'The Swatch Group', url: 'https://www.swatchgroup.com/en/swatch-group/swatch-group-history' },
  ],
}
