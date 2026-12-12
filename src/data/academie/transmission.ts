import type { Parcours } from '../../types/content'

const U = 'unitas-6497'

/** Parcours II — Transmission d'énergie. */
export const TRANSMISSION: Parcours = {
  id: 'transmission',
  numeral: 'II',
  title: 'Transmission d’énergie',
  summary: 'Du ressort de barillet à l’échappement : comment l’énergie circule et se perd.',
  intro:
    'L’énergie stockée dans le ressort ne parvient à l’oscillateur qu’après une longue chaîne d’engrenages et de paliers. Ce parcours quantifie cette transmission : couple du ressort, géométrie des dentures, rapports et frottements. Il suppose connue l’anatomie du mouvement (parcours I).',
  lessons: [
    {
      id: 'ressort-couple',
      kind: 'lecon',
      title: 'Ressort de barillet et couple moteur',
      summary: 'Énergie élastique, développement et réserve de marche.',
      blocks: [
        {
          kind: 'p',
          text: 'Le ressort-moteur travaille en flexion. Armé, il accumule une énergie élastique qu’il restitue sous forme d’un **couple** sur le tambour. Ce couple dépend de la largeur de la lame, et surtout de son épaisseur : il croît comme le cube de l’épaisseur. Un ressort à peine plus épais est donc nettement plus fort, mais aussi plus sollicité et plus court à volume égal.',
        },
        {
          kind: 'p',
          text: 'On appelle **développement** le nombre de tours que fait le tambour entre ressort armé et ressort désarmé. Le ressort ne remplit pas tout le barillet : il faut laisser la place à l’enroulement autour de l’arbre comme au déroulement contre la paroi. Le dimensionnement cherche le meilleur compromis entre épaisseur, longueur et nombre de tours.',
        },
        {
          kind: 'figure',
          figure: 'couple-barillet',
          caption: 'Couple fourni au fil du développement : forte chute au début et à la fin, plateau relatif au milieu (allure qualitative).',
        },
        {
          kind: 'formula',
          expr: 'Réserve (h) = tours utiles du barillet × rapport barillet → roue de centre',
          where: ['La roue de centre faisant un tour par heure, chaque tour de barillet vaut autant d’heures que le rapport entre eux.'],
        },
        {
          kind: 'p',
          text: 'Exemple : un barillet de 96 dents menant un pignon de centre de 12 ailes donne un rapport de 8. Avec 6 tours utiles, la réserve de marche est de 6 × 8 = 48 heures.',
        },
        {
          kind: 'note',
          tone: 'pedagogique',
          text: 'Nombres choisis pour illustrer le calcul. Pour le 6497-1, seule la réserve de marche (46 h) est documentée par ETA.',
        },
        {
          kind: 'note',
          tone: 'principe',
          title: 'Ressort fatigué',
          text: 'Avec le temps, un ressort perd une partie de son élasticité : sa forme libre, hors du barillet, se referme. Il fournit alors un couple plus faible : l’amplitude baisse et la réserve de marche raccourcit.',
        },
      ],
      keyPoints: [
        'Le couple croît comme le cube de l’épaisseur de la lame.',
        'Le développement est le nombre de tours du tambour entre armé et désarmé.',
        'Réserve de marche = tours utiles × rapport barillet/roue de centre.',
        'Un ressort fatigué fait baisser l’amplitude et la réserve de marche.',
      ],
      references: ['reymondin-1998', 'saunier-1887', 'de-carle'],
      links: [
        { kind: 'piece', calibreId: U, componentId: 'ressort-moteur', label: 'Ressort-moteur du 6497' },
        { kind: 'cas', calibreId: U, scenarioId: 'amplitude', label: 'Cas d’atelier : réserve de marche écourtée' },
      ],
      exercise: [
        {
          id: 'couple-1',
          prompt: 'On double l’épaisseur de la lame, toutes choses égales. Le couple est multiplié par :',
          choices: ['2', '4', '8', '16'],
          answer: 2,
          explanation: 'Le couple d’une lame en flexion est proportionnel au cube de son épaisseur : 2³ = 8.',
        },
        {
          id: 'couple-2',
          prompt: 'Rapport barillet/centre de 7, 6,5 tours utiles. Réserve de marche ?',
          choices: ['13 h', '39 h', '45,5 h', '52 h'],
          answer: 2,
          explanation: '6,5 tours × 7 heures par tour = 45,5 heures.',
        },
      ],
    },
    {
      id: 'engrenages',
      kind: 'lecon',
      title: 'Engrenages et profils de denture',
      summary: 'Pourquoi l’horlogerie utilise des dentures particulières.',
      blocks: [
        {
          kind: 'p',
          text: 'En mécanique générale, les engrenages ont des dentures **en développante de cercle**. L’horlogerie emploie traditionnellement des profils **cycloïdaux** : l’ogive des dents de roue suit une épicycloïde, le flanc des ailes de pignon est rectiligne et radial. Ces profils conviennent à des pignons de très petits nombres d’ailes et à une transmission toujours orientée de la roue vers le pignon.',
        },
        {
          kind: 'h',
          text: 'Menée avant et après la ligne des centres',
        },
        {
          kind: 'p',
          text: 'Le contact entre une dent et une aile commence à un endroit et finit à un autre. La **menée** qui a lieu après la **ligne des centres** est favorable : les surfaces s’écartent en glissant. La menée qui commence **avant** la ligne des centres provoque un frottement « rentrant », bien plus dommageable, surtout avec des surfaces sèches ou encrassées. Moins le pignon a d’ailes, plus la menée commence tôt avant la ligne des centres : les pignons de 6 ou 7 ailes ne sont employés que lorsqu’on ne peut faire autrement.',
        },
        {
          kind: 'formula',
          expr: 'm = d / z      a = m · (Z + z) / 2',
          where: [
            'm : module (mm)',
            'd : diamètre primitif (mm)',
            'z, Z : nombres de dents du pignon et de la roue',
            'a : entraxe (mm)',
          ],
        },
        {
          kind: 'p',
          text: 'Deux mobiles qui engrènent ont le même module. L’entraxe, fixé par les trous des pierres de la platine et des ponts, doit correspondre exactement à la somme des rayons primitifs : trop court, l’engrenage talonne ; trop long, il se fait par le bout des dents.',
        },
      ],
      keyPoints: [
        'Profils cycloïdaux : ogive épicycloïdale pour la roue, flanc radial pour le pignon.',
        'La menée avant la ligne des centres est la plus dommageable.',
        'Plus le pignon a peu d’ailes, plus cette menée rentrante est importante.',
        'Entraxe = module × (Z + z) / 2.',
      ],
      references: ['saunier-1887', 'reymondin-1998'],
      exercise: [
        {
          id: 'engr-1',
          prompt: 'Une roue de 80 dents engrène avec un pignon de 10 ailes au module 0,1 mm. Entraxe ?',
          choices: ['4,5 mm', '9 mm', '0,9 mm', '8 mm'],
          answer: 0,
          explanation: 'a = 0,1 × (80 + 10) / 2 = 4,5 mm.',
        },
        {
          id: 'engr-2',
          prompt: 'Pourquoi éviter les pignons de 6 ailes dans le rouage ?',
          choices: [
            'Ils sont trop fragiles à tailler',
            'La menée y commence nettement avant la ligne des centres, d’où un frottement rentrant',
            'Ils ne peuvent pas être empierrés',
            'Ils tournent trop vite',
          ],
          answer: 1,
          explanation: 'Avec peu d’ailes, le contact commence tôt avant la ligne des centres : les pertes et l’usure augmentent.',
        },
      ],
    },
    {
      id: 'rapports',
      kind: 'lecon',
      title: 'Rapports de transmission',
      summary: 'Calculer les vitesses, la fréquence et le couple à l’échappement.',
      blocks: [
        {
          kind: 'p',
          text: 'Le rapport d’un étage est le quotient du nombre de dents de la roue menante par le nombre d’ailes du pignon mené. Le rapport d’un train est le produit des rapports d’étage. Ces relations suffisent à vérifier qu’un rouage affiche bien les secondes, ou à calculer la fréquence d’un mouvement à partir de ses mobiles.',
        },
        {
          kind: 'formula',
          expr: 'f (A/h) = 2 × Z_échappement × tours de roue d’échappement par heure',
          where: ['Chaque dent de la roue d’échappement correspond à une oscillation, soit deux alternances.'],
        },
        {
          kind: 'figure',
          figure: 'rouage',
          caption: 'Rouage d’exemple : calculez la vitesse de chaque mobile.',
        },
        {
          kind: 'h',
          text: 'Couple et rendement',
        },
        {
          kind: 'p',
          text: 'Le couple disponible à la roue d’échappement est le couple du barillet divisé par le rapport total, multiplié par le rendement de chaque étage. Comme chaque rendement est inférieur à 1, les pertes se cumulent : une petite dégradation sur chaque engrenage (huile vieillie, pivot usé) peut faire chuter sensiblement l’énergie qui parvient au balancier, et donc l’amplitude.',
        },
        {
          kind: 'note',
          tone: 'pedagogique',
          text: 'Les nombres de dents utilisés dans les exemples et exercices de cette leçon sont choisis pour le calcul ; ils ne décrivent pas un calibre particulier.',
        },
      ],
      keyPoints: [
        'Rapport d’étage = Z (roue) / z (pignon) ; rapport du train = produit des rapports.',
        'f (A/h) = 2 × dents de la roue d’échappement × tours/heure de cette roue.',
        'Le couple à l’échappement = couple barillet / rapport total × rendements.',
        'Les pertes se multiplient d’un étage à l’autre.',
      ],
      references: ['reymondin-1998', 'saunier-1887'],
      exercise: [
        {
          id: 'rapport-1',
          prompt: 'Une roue d’échappement de 15 dents fait 12 tours par minute. Fréquence ?',
          choices: ['18 000 A/h', '21 600 A/h', '28 800 A/h', '36 000 A/h'],
          answer: 1,
          explanation: '12 × 60 = 720 tours/h ; 720 × 15 × 2 = 21 600 A/h (3 Hz).',
        },
        {
          id: 'rapport-2',
          prompt: 'Trois étages ont chacun un rendement de 0,9. Quelle part du travail parvient au bout du train ?',
          choices: ['90 %', '81 %', 'environ 73 %', '30 %'],
          answer: 2,
          explanation: '0,9 × 0,9 × 0,9 = 0,729 : les rendements se multiplient (valeurs d’exemple).',
        },
      ],
    },
    {
      id: 'pivots-pierres',
      kind: 'lecon',
      title: 'Pivots, pierres et frottements',
      summary: 'Les paliers, leurs pertes et leur lubrification.',
      blocks: [
        {
          kind: 'p',
          text: 'Le couple de frottement d’un pivot dans son palier est proportionnel à la charge, au coefficient de frottement et au **rayon du pivot**. C’est pourquoi les pivots des mobiles rapides sont très fins, et polis par roulage ou brunissage pour réduire le coefficient de frottement.',
        },
        {
          kind: 'p',
          text: 'Le pivot tourne dans une **pierre à trou**. L’olivure (le trou bombé) réduit la surface de contact et forme avec le pivot un ménisque qui retient l’huile par capillarité. Pour le balancier, une **contre-pierre** limite le jeu axial et forme avec la pierre à trou une réserve d’huile.',
        },
        {
          kind: 'p',
          text: 'Les pertes changent selon la position de la montre. À plat, le pivot frotte par son extrémité, de faible surface. Sur chant, l’axe porte sur le côté de ses pivots : le frottement augmente et l’amplitude baisse.',
        },
        {
          kind: 'note',
          tone: 'principe',
          title: 'L’huile reste à sa place',
          text: 'Une huile qui s’étale quitte le palier et entraîne des frottements à sec. On traite les pièces à l’**épilame**, un film qui empêche l’étalement, et l’on dépose la quantité juste : trop d’huile s’étale, pas assez sèche vite.',
        },
        {
          kind: 'facts',
          items: [
            { term: 'Huile fine', text: 'Pivots des mobiles rapides (CT 6497-1 : Moebius 9010)' },
            { term: 'Huile de levées', text: 'Palettes de l’ancre (Moebius 941 ou 9415)' },
            { term: 'Graisse', text: 'Mécanisme de remontoir et de mise à l’heure (Moebius 9501, Jismaa 124)' },
          ],
        },
      ],
      keyPoints: [
        'Frottement d’un pivot ∝ charge × coefficient × rayon : on affine et on polit les pivots.',
        'L’olivure et la contre-pierre retiennent l’huile par capillarité.',
        'Sur chant, le frottement latéral des pivots fait baisser l’amplitude.',
        'Épilame et juste quantité empêchent l’huile de s’étaler.',
      ],
      references: ['reymondin-1998', 'ct-6497-1', 'de-carle'],
      links: [
        { kind: 'piece', calibreId: U, componentId: 'roue-moyenne', label: 'Roue moyenne du 6497' },
        { kind: 'piece', calibreId: U, componentId: 'amortisseur-dessus', label: 'Amortisseur empierré du 6497' },
      ],
      exercise: [
        {
          id: 'pivot-1',
          prompt: 'Pourquoi l’amplitude est-elle plus faible en position verticale ?',
          choices: [
            'Parce que le ressort fournit moins de couple',
            'Parce que les pivots portent sur leur côté, où le frottement est plus grand',
            'Parce que le spiral s’allonge',
            'Parce que l’huile s’écoule',
          ],
          answer: 1,
          explanation: 'À plat, le pivot frotte par son bout ; sur chant, par sa portée cylindrique : le couple de frottement augmente.',
        },
        {
          id: 'pivot-2',
          prompt: 'Quel est le rôle de l’épilame ?',
          choices: ['Durcir les pivots', 'Empêcher l’huile de s’étaler', 'Remplacer l’huile', 'Nettoyer les pierres'],
          answer: 1,
          explanation: 'L’épilame abaisse l’énergie de surface : la goutte d’huile reste en place au lieu de migrer.',
        },
      ],
    },
    {
      id: 'cas-reserve',
      kind: 'cas',
      title: 'Cas pratique : une réserve de marche qui fond',
      summary: 'Remonter de l’amplitude faible jusqu’aux causes probables.',
      blocks: [
        {
          kind: 'p',
          text: 'Une montre révisée il y a longtemps s’arrête après une trentaine d’heures au lieu de deux jours. L’amplitude est faible à plat et plus faible encore sur chant. Le cas d’atelier « Réserve de marche écourtée » permet de vérifier votre raisonnement sur l’établi.',
        },
        {
          kind: 'note',
          tone: 'fiction',
          text: 'Situation inventée pour l’exercice ; les causes possibles sont celles de la nomenclature du 6497.',
        },
      ],
      keyPoints: [
        'Une perte d’énergie peut venir du moteur (ressort fatigué) ou de la transmission (pivot usé, huile dégradée).',
        'L’inspection révèle l’usure d’un pivot propre ; la fatigue du ressort se juge ressort sorti ou par l’amplitude.',
      ],
      references: ['de-carle'],
      links: [{ kind: 'cas', calibreId: U, scenarioId: 'amplitude', label: 'Traiter le cas « Réserve de marche écourtée »' }],
      exercise: [
        {
          id: 'res-1',
          prompt: 'Quelle observation oriente vers une perte dans la transmission plutôt que vers le ressort seul ?',
          choices: [
            'L’amplitude est faible dans toutes les positions',
            'Un pivot présente une usure visible une fois la pièce nettoyée',
            'La montre avance',
            'Le repère est élevé',
          ],
          answer: 1,
          explanation: 'Un pivot usé augmente les frottements dans le rouage ; il se voit à l’inspection, sur une pièce propre.',
        },
        {
          id: 'res-2',
          prompt: 'Après remplacement de la roue usée, l’amplitude reste faible. Que soupçonner ?',
          choices: ['Le spiral magnétisé', 'Le ressort-moteur fatigué', 'Un repère trop élevé', 'La chaussée'],
          answer: 1,
          explanation: 'Si la transmission est saine et bien huilée, une amplitude faible désigne le moteur : le ressort ne fournit plus assez de couple.',
        },
      ],
    },
  ],
  evaluation: [
    {
      level: 1,
      title: 'Reconnaître',
      questions: [
        {
          id: 'eval-trans-1',
          prompt: 'Le développement d’un ressort de barillet est :',
          choices: [
            'sa longueur déroulée',
            'le nombre de tours du tambour entre armé et désarmé',
            'son épaisseur',
            'son couple maximal',
          ],
          answer: 1,
          explanation: 'C’est le nombre de tours dont le barillet peut tourner sous l’action du ressort.',
        },
        {
          id: 'eval-trans-2',
          prompt: 'En horlogerie, le flanc d’une aile de pignon cycloïdal est :',
          choices: ['en développante', 'rectiligne et radial', 'épicycloïdal', 'circulaire'],
          answer: 1,
          explanation: 'Le flanc radial du pignon coopère avec l’ogive épicycloïdale de la roue.',
        },
        {
          id: 'eval-trans-3',
          prompt: 'Qu’est-ce qui retient l’huile dans une pierre à trou ?',
          choices: ['La gravité', 'La capillarité dans l’olivure', 'Un joint', 'La pression du pivot'],
          answer: 1,
          explanation: 'Le ménisque formé entre le pivot et l’olivure retient l’huile par capillarité.',
        },
      ],
    },
    {
      level: 2,
      title: 'Calculer',
      questions: [
        {
          id: 'eval-trans-4',
          prompt: 'Module 0,08 mm, roue de 75 dents, pignon de 10. Entraxe ?',
          choices: ['3,4 mm', '6,8 mm', '3,0 mm', '0,34 mm'],
          answer: 0,
          explanation: 'a = 0,08 × 85 / 2 = 3,4 mm.',
        },
        {
          id: 'eval-trans-5',
          prompt: 'Roue d’échappement de 15 dents, 16 tours par minute. Fréquence ?',
          choices: ['21 600 A/h', '28 800 A/h', '36 000 A/h', '14 400 A/h'],
          answer: 1,
          explanation: '16 × 60 × 15 × 2 = 28 800 A/h (4 Hz).',
        },
        {
          id: 'eval-trans-6',
          prompt: 'On remplace un ressort par un modèle 10 % plus épais (mêmes largeur et longueur). Couple ?',
          choices: ['+10 %', '+21 %', 'environ +33 %', '+100 %'],
          answer: 2,
          explanation: '1,1³ ≈ 1,33 : environ un tiers de couple en plus, au risque de surcharger les pivots et l’échappement.',
        },
      ],
    },
    {
      level: 3,
      title: 'Diagnostiquer',
      questions: [
        {
          id: 'eval-trans-7',
          prompt: 'Une montre perd beaucoup d’amplitude sur chant et peu à plat. Où chercher en priorité ?',
          choices: [
            'Le ressort-moteur',
            'Les pivots et pierres (usure, huile), sollicités latéralement sur chant',
            'La minuterie',
            'Le cadran',
          ],
          answer: 1,
          explanation: 'Un écart anormal entre plat et chant désigne les frottements latéraux des pivots, en particulier ceux du balancier.',
        },
        {
          id: 'eval-trans-8',
          prompt: 'Pourquoi un ressort trop fort est-il une mauvaise idée pour « gagner » de l’amplitude ?',
          choices: [
            'Il ne rentre pas dans le barillet',
            'Il surcharge les pivots et peut provoquer un rebattement de la cheville contre la fourchette',
            'Il réduit la fréquence',
            'Il empêche la mise à l’heure',
          ],
          answer: 1,
          explanation:
            'Une amplitude excessive fait frapper la cheville contre l’extérieur de la fourchette (rebattement), ce qui fait brusquement avancer la montre ; les pivots s’usent plus vite.',
        },
        {
          id: 'eval-trans-9',
          prompt: 'Pourquoi un pivot usé pénalise-t-il plus que sa seule perte locale ?',
          choices: [
            'Parce que le jeu accru fausse aussi l’engrènement et favorise la menée rentrante',
            'Parce qu’il magnétise le spiral',
            'Parce qu’il réduit le développement',
            'Il ne pénalise que localement',
          ],
          answer: 0,
          explanation: 'Un pivot usé prend du jeu : l’entraxe effectif varie, l’engrènement se dégrade et les pertes s’ajoutent à celles du palier.',
        },
      ],
    },
  ],
}
