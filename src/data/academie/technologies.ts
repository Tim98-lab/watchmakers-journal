import type { Parcours } from '../../types/content'

const U = 'unitas-6497'

/** Parcours V — Technologies horlogères. */
export const TECHNOLOGIES: Parcours = {
  id: 'technologies',
  numeral: 'V',
  title: 'Technologies horlogères',
  summary: 'Les innovations qui ont transformé la montre au fil des siècles.',
  intro:
    'Certaines innovations ont changé la montre en profondeur : se remonter seule, résister aux chocs, ne plus craindre la température ni le magnétisme, puis abandonner l’oscillateur mécanique : diapason, quartz, Spring Drive, énergie solaire. Ce parcours en explique les principes physiques et les compromis, et apprend à reconnaître chaque famille à l’observation.',
  lessons: [
    {
      id: 'remontage-automatique',
      kind: 'lecon',
      title: 'Remontage automatique',
      summary: 'Utiliser les mouvements du poignet pour armer le ressort.',
      blocks: [
        {
          kind: 'p',
          text: 'Une **masse oscillante**, excentrée et libre de pivoter, est mise en mouvement par les gestes du porteur. Un rouage de réduction transforme ses oscillations rapides et de faible couple en une lente rotation de l’arbre de barillet.',
        },
        {
          kind: 'list',
          items: [
            '**Masse à butées** : la masse oscille sur un secteur limité et rebondit sur des ressorts de butée. C’est le principe de la montre-bracelet automatique de John Harwood, brevetée en Suisse en 1924.',
            '**Rotor à 360°** : la masse tourne librement sur un tour complet, sans butée.',
            '**Remontage unidirectionnel** : la masse ne remonte que dans un sens, l’autre sens étant débrayé.',
            '**Remontage bidirectionnel** : des **roues d’inversion** (ou un système à cliquets) redressent les deux sens de rotation pour remonter dans les deux cas.',
          ],
        },
        {
          kind: 'p',
          text: 'Le ressort d’une montre automatique ne peut pas être accroché à la paroi du barillet : il serait surarmé ou casserait. Il se termine par une **bride glissante** qui frotte contre la paroi et glisse lorsque le ressort est entièrement armé.',
        },
        {
          kind: 'note',
          tone: 'principe',
          text: 'Le remontage automatique s’étudie dans l’Atelier sur l’ETA 2824-2 : masse, roues d’inversion, et une règle de la communication technique ETA, ne pas laver les inverseurs.',
        },
      ],
      keyPoints: [
        'Une masse oscillante arme le ressort par un rouage de réduction.',
        'Masse à butées, puis rotor à 360° ; remontage uni- ou bidirectionnel.',
        'La bride glissante évite le surarmage du ressort.',
      ],
      references: ['reymondin-1998', 'daniels-1981'],
      links: [
        { kind: 'musee', recordId: 'harwood-automatique', label: 'Musée : la montre automatique de Harwood' },
        { kind: 'piece', calibreId: 'eta-2824-2', componentId: 'masse', label: 'Masse oscillante du 2824-2' },
      ],
      exercise: [
        {
          id: 'auto-1',
          prompt: 'Pourquoi le ressort d’une montre automatique se termine-t-il par une bride glissante ?',
          choices: [
            'Pour être plus fort',
            'Pour glisser contre la paroi lorsque le ressort est entièrement armé, au lieu de forcer',
            'Pour faciliter le démontage',
            'Pour remonter dans les deux sens',
          ],
          answer: 1,
          explanation: 'La masse continue à tourner une fois le ressort armé : la bride glisse et limite le couple.',
        },
        {
          id: 'auto-2',
          prompt: 'À quoi servent les roues d’inversion ?',
          choices: [
            'À inverser le sens de la montre',
            'À transformer les deux sens de rotation de la masse en un seul sens de remontage',
            'À mettre à l’heure',
            'À changer la fréquence',
          ],
          answer: 1,
          explanation: 'Elles redressent le mouvement : quel que soit le sens de la masse, le rochet tourne dans le sens du remontage.',
        },
      ],
    },
    {
      id: 'antichocs',
      kind: 'lecon',
      title: 'Systèmes antichocs',
      summary: 'Protéger les pivots du balancier.',
      blocks: [
        {
          kind: 'p',
          text: 'Les pivots de l’axe de balancier sont les plus fins du mouvement, et ils portent le mobile le plus lourd du réglant. Lors d’un choc, l’inertie du balancier concentre l’effort sur ces pivots, qui peuvent se tordre ou se rompre.',
        },
        {
          kind: 'p',
          text: 'Un **antichoc** monte la pierre et la contre-pierre dans un chaton mobile, maintenu par un ressort. Lors d’un choc, le chaton cède : l’axe se déplace jusqu’à ce que ses **portées**, plus robustes, viennent en appui sur la platine ou le pont. Le ressort recentre ensuite l’ensemble.',
        },
        {
          kind: 'p',
          text: 'Le 6497-1 possède des amortisseurs empierrés, dessus et dessous. À l’intervention, ils se nettoient et se huilent démontés ; on veille à ne pas perdre leur ressort.',
        },
      ],
      keyPoints: [
        'Les pivots de balancier sont les plus fins et les plus exposés aux chocs.',
        'Le chaton cède, les portées de l’axe prennent l’effort, le ressort recentre.',
        'Le 6497-1 a des amortisseurs dessus et dessous.',
      ],
      references: ['reymondin-1998', 'ct-6497-1'],
      links: [{ kind: 'piece', calibreId: U, componentId: 'amortisseur-dessus', label: 'Amortisseur dessus du 6497' }],
      exercise: [
        {
          id: 'choc-1',
          prompt: 'Lors d’un choc, quelle partie de l’axe de balancier doit prendre l’effort ?',
          choices: ['Les pivots', 'Les portées', 'La virole', 'La cheville'],
          answer: 1,
          explanation: 'Le chaton cède pour que les portées, bien plus robustes que les pivots, viennent en butée.',
        },
        {
          id: 'choc-2',
          prompt: 'Un balancier « boite » après une chute, la montre marche mal. Que contrôler ?',
          choices: ['Les pivots de l’axe de balancier', 'Le ressort-moteur', 'La minuterie', 'La roue de couronne'],
          answer: 0,
          explanation: 'Un pivot tordu ou cassé donne un balancier qui frotte ou bat de travers.',
        },
      ],
    },
    {
      id: 'spiraux',
      kind: 'lecon',
      title: 'Matériaux des spiraux',
      summary: 'Température, magnétisme et alliages.',
      blocks: [
        {
          kind: 'p',
          text: 'Lorsque la température monte, l’acier d’un spiral perd de son élasticité et le balancier se dilate : la montre retarde. Les horlogers du XVIIIᵉ siècle ont compensé ce défaut par des **balanciers bimétalliques** coupés, dont la serge se referme à la chaleur pour réduire l’inertie.',
        },
        {
          kind: 'p',
          text: 'Charles-Édouard Guillaume, prix Nobel de physique en 1920 pour sa découverte des anomalies des aciers au nickel, met au point l’**élinvar**, un alliage dont l’élasticité varie très peu avec la température. Les spiraux autocompensateurs qui en dérivent permettent d’utiliser un balancier monométallique non coupé.',
        },
        {
          kind: 'p',
          text: 'Le **magnétisme** est un autre ennemi : un spiral en alliage ferromagnétique aimanté voit ses spires s’attirer et se coller, ce qui raccourcit sa partie active. Les alliages modernes sont peu sensibles au magnétisme, sans y être insensibles.',
        },
        {
          kind: 'p',
          text: 'Depuis les années 2000, des spiraux en **silicium** sont gravés comme des composants électroniques. Le silicium est amagnétique, léger et se grave avec précision ; on l’oxyde en surface, car la couche de silice compense la variation d’élasticité du silicium avec la température.',
        },
      ],
      keyPoints: [
        'Chaleur : perte d’élasticité du spiral et dilatation du balancier → retard.',
        'Balancier bimétallique coupé, puis spiraux autocompensateurs (élinvar, Guillaume).',
        'Magnétisme : spires collées → avance.',
        'Silicium : amagnétique ; oxydé pour être thermocompensé.',
      ],
      references: ['reymondin-1998', 'daniels-1981'],
      exercise: [
        {
          id: 'spir-1',
          prompt: 'Pourquoi un spiral en acier non compensé fait-il retarder la montre à la chaleur ?',
          choices: [
            'L’huile devient plus épaisse',
            'Son élasticité diminue et le balancier se dilate',
            'Le ressort-moteur faiblit',
            'L’ancre se dilate',
          ],
          answer: 1,
          explanation: 'Moins de couple de rappel et plus d’inertie : les deux effets allongent la période.',
        },
        {
          id: 'spir-2',
          prompt: 'Pourquoi oxyde-t-on un spiral en silicium ?',
          choices: [
            'Pour le colorer',
            'Pour compenser la variation de son élasticité avec la température',
            'Pour le rendre magnétique',
            'Pour le lubrifier',
          ],
          answer: 1,
          explanation: 'La silice varie en sens inverse du silicium : l’épaisseur d’oxyde est choisie pour compenser.',
        },
      ],
    },
    {
      id: 'quartz',
      kind: 'lecon',
      title: 'Montres électroniques et quartz',
      summary: 'Du balancier électrique au résonateur à quartz.',
      blocks: [
        {
          kind: 'p',
          text: 'Les premières montres électriques gardent un balancier, entretenu par une bobine et une pile au lieu d’un ressort et d’un échappement. La montre à **diapason** fait un pas de plus : l’oscillateur est un diapason métallique dont la fréquence élevée améliore la précision.',
        },
        {
          kind: 'p',
          text: 'Dans la **Bulova Accutron**, lancée en 1960 sur un projet de l’ingénieur suisse Max Hetzel, deux bobines commandées par un circuit à un transistor entretiennent la vibration d’un diapason à **360 Hz** (calibre Bulova 214). C’est la vibration du diapason qui fait avancer les aiguilles ; la montre bourdonne au lieu de faire tic-tac. Bulova annonçait deux secondes par jour, soit une minute par mois.',
        },
        {
          kind: 'p',
          text: 'Le **quartz** est piézoélectrique : soumis à une tension, il se déforme, et sa déformation produit une tension. Taillé en petit diapason et entretenu par un circuit, il vibre à une fréquence très stable. Dans la plupart des montres, cette fréquence est de **32 768 Hz**, soit 2¹⁵.',
        },
        {
          kind: 'figure',
          figure: 'diviseur-quartz',
          caption: 'Quinze divisions par deux ramènent 32 768 Hz à une impulsion par seconde.',
        },
        {
          kind: 'p',
          text: 'Un circuit diviseur ramène la fréquence à une impulsion par seconde, qui commande un **moteur pas à pas** (de type Lavet) : un aimant permanent tourne d’un demi-tour à chaque impulsion, et un rouage mène les aiguilles.',
        },
      ],
      keyPoints: [
        'Montre électrique : balancier entretenu électriquement ; diapason : oscillateur métallique à haute fréquence.',
        'Quartz : résonateur piézoélectrique, 32 768 Hz = 2¹⁵.',
        'Diviseur par 2¹⁵ → 1 Hz → moteur pas à pas.',
      ],
      references: ['reymondin-1998'],
      links: [
        { kind: 'chronique', investigationId: 'quartz', label: 'Enquête : la révolution du quartz' },
        { kind: 'musee', recordId: 'seiko-astron', label: 'Musée : Seiko Quartz Astron' },
        { kind: 'musee', recordId: 'bulova-accutron', label: 'Musée : Bulova Accutron' },
      ],
      exercise: [
        {
          id: 'qz-1',
          prompt: 'Pourquoi 32 768 Hz ?',
          choices: [
            'C’est la fréquence naturelle de tout quartz',
            'C’est 2¹⁵ : quinze divisions par deux donnent exactement 1 Hz',
            'C’est la fréquence du secteur',
            'C’est la limite de l’oreille humaine',
          ],
          answer: 1,
          explanation: 'Une puissance de deux se divise par une simple chaîne de bascules jusqu’à une seconde.',
        },
        {
          id: 'qz-2',
          prompt: 'Quelle propriété du quartz est exploitée ?',
          choices: ['Sa dureté', 'La piézoélectricité', 'Sa transparence', 'Son magnétisme'],
          answer: 1,
          explanation: 'Le couplage entre déformation et tension permet d’entretenir et de mesurer la vibration électriquement.',
        },
      ],
    },
    {
      id: 'spring-drive',
      kind: 'lecon',
      title: 'Spring Drive : un ressort réglé par un quartz',
      summary: 'Garder le ressort-moteur, remplacer l’échappement.',
      blocks: [
        {
          kind: 'p',
          text: 'Le Spring Drive de Seiko part d’une question simple : garder l’énergie d’un ressort-moteur, mais confier la régulation à un quartz. Il n’y a ni balancier, ni spiral, ni échappement. Le **ressort-moteur est la seule source d’énergie** : il n’y a ni pile ni accumulateur.',
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            'Le ressort, armé à la main ou par une masse, entraîne le rouage jusqu’à un rotor, la **roue glissante** (*glide wheel*).',
            'En tournant, ce rotor produit un faible courant, qui alimente un circuit intégré et un **quartz à 32 768 Hz**.',
            'Le circuit compare la vitesse du rotor à la référence tirée du quartz.',
            'Un **frein électromagnétique** retient le rotor pour maintenir sa vitesse constante. Seiko appelle l’ensemble régulateur **Tri-synchro**.',
          ],
        },
        {
          kind: 'p',
          text: 'Le rotor n’est jamais arrêté puis relâché : il est freiné en continu. La trotteuse avance donc **sans à-coup**, d’un mouvement glissant, alors que celle d’une montre mécanique avance par petits sauts à chaque alternance et celle d’une montre à quartz, en général, une fois par seconde.',
        },
        {
          kind: 'facts',
          items: [
            { term: 'Développement', text: 'à partir de 1982, après plusieurs projets interrompus (musée Seiko)' },
            { term: 'Première commercialisation', text: 'calibre 7R68, le 11 décembre 1999' },
            { term: 'Précision annoncée', text: '1 s par jour (Seiko) ; écart mensuel inférieur à ±15 s (musée Seiko)' },
          ],
        },
        {
          kind: 'note',
          tone: 'principe',
          text: 'Pour l’horloger, un Spring Drive est une montre mécanique par son énergie et son rouage, et une montre électronique par sa régulation. Une raquette n’y aurait aucun sens : la marche dépend du quartz, pas d’un oscillateur mécanique.',
        },
      ],
      keyPoints: [
        'Ressort-moteur comme seule énergie ; ni pile, ni accumulateur.',
        'Roue glissante → courant → circuit et quartz 32 768 Hz → frein électromagnétique.',
        'Pas d’échappement : trotteuse glissante.',
        'Calibre 7R68, 1999 ; 1 s par jour annoncée par Seiko.',
      ],
      references: ['seiko-musee-spring-drive', 'seiko-spring-drive'],
      exercise: [
        {
          id: 'sd-1',
          prompt: 'D’où vient l’énergie électrique du quartz dans un Spring Drive ?',
          choices: ['D’une pile', 'D’un accumulateur chargé par la lumière', 'Du rotor entraîné par le ressort-moteur', 'D’un condensateur chargé en usine'],
          answer: 2,
          explanation: 'La roue glissante, entraînée par le ressort, produit le courant qui alimente le circuit et le quartz.',
        },
        {
          id: 'sd-2',
          prompt: 'Qu’est-ce qui remplace l’échappement à ancre ?',
          choices: [
            'Un frein électromagnétique qui retient la roue glissante',
            'Un moteur pas à pas',
            'Un diapason',
            'Un tourbillon',
          ],
          answer: 0,
          explanation: 'Le circuit compare la vitesse du rotor au quartz et la règle en le freinant, sans l’arrêter.',
        },
      ],
    },
    {
      id: 'solaire',
      kind: 'lecon',
      title: 'Montres solaires',
      summary: 'Une montre à quartz qui tire son énergie de la lumière.',
      blocks: [
        {
          kind: 'p',
          text: 'Une montre « solaire » n’invente pas un nouvel oscillateur : c’est, dans le cas général, une **montre à quartz** dont la pile est remplacée par une source d’énergie rechargeable. Des **cellules photovoltaïques** convertissent la lumière en électricité ; un élément de stockage garde cette énergie pour que la montre marche dans l’obscurité.',
        },
        {
          kind: 'p',
          text: 'Citizen présente sa **Crystron Solar Cell** de 1976 comme la première montre-bracelet analogique à quartz alimentée par la lumière ; ses cellules étaient visibles sur le cadran. La marque en fait l’origine de ses montres Eco-Drive. Les montres solaires ultérieures cachent généralement les cellules sous un cadran qui laisse passer une partie de la lumière.',
        },
        {
          kind: 'note',
          tone: 'principe',
          text: 'La précision d’une montre solaire est celle de son quartz : l’énergie et la régulation sont deux questions séparées. Une montre solaire arrêtée après un long séjour dans l’obscurité n’est pas en panne de régulation : son stockage d’énergie est vide.',
        },
        {
          kind: 'note',
          tone: 'attention',
          text: 'Les durées d’autonomie dans l’obscurité varient beaucoup d’un modèle et d’une époque à l’autre, et les sources ne s’accordent pas sur celle de la Crystron : aucun chiffre n’est retenu ici.',
        },
      ],
      keyPoints: [
        'Montre solaire = en général une montre à quartz rechargée par la lumière.',
        'Cellules photovoltaïques + stockage de l’énergie.',
        'Citizen Crystron Solar Cell, 1976 : première analogique à quartz solaire selon Citizen.',
        'L’énergie ne change pas la régulation : la précision reste celle du quartz.',
      ],
      references: ['citizen-crystron'],
      exercise: [
        {
          id: 'sol-1',
          prompt: 'Une montre solaire laissée des mois dans un tiroir s’est arrêtée. Le plus probable ?',
          choices: ['Le quartz est cassé', 'Son stockage d’énergie est vide', 'Le spiral est aimanté', 'Le ressort est fatigué'],
          answer: 1,
          explanation: 'Sans lumière, l’énergie stockée s’épuise ; la remettre à la lumière la recharge.',
        },
        {
          id: 'sol-2',
          prompt: 'Qu’est-ce qui détermine la précision d’une montre solaire à quartz ?',
          choices: ['La quantité de lumière reçue', 'Son quartz', 'La taille des cellules', 'La couleur du cadran'],
          answer: 1,
          explanation: 'La lumière fournit l’énergie ; la mesure du temps reste confiée au résonateur à quartz.',
        },
      ],
    },
    {
      id: 'cas-reconnaitre-technologie',
      kind: 'cas',
      title: 'Cas pratique : reconnaître la technologie',
      summary: 'Six montres, six principes : les identifier par l’observation.',
      blocks: [
        {
          kind: 'p',
          text: 'Un client dépose six montres sans boîte ni papiers. Avant d’ouvrir quoi que ce soit, l’horloger observe la trotteuse, écoute, et cherche d’où vient l’énergie. Le tableau rassemble ce qui distingue les six familles.',
        },
        {
          kind: 'facts',
          items: [
            { term: 'Mécanique', text: 'ressort armé par la couronne ; balancier-spiral et échappement ; tic-tac, trotteuse par petits sauts (8 par seconde à 28 800 A/h)' },
            { term: 'Automatique', text: 'même régulation que la mécanique ; ressort armé aussi par une masse oscillante' },
            { term: 'Diapason', text: 'pile ; diapason entretenu électroniquement (360 Hz dans l’Accutron) ; bourdonnement' },
            { term: 'Quartz', text: 'pile ; résonateur à 32 768 Hz, moteur pas à pas ; trotteuse sautant en général chaque seconde' },
            { term: 'Spring Drive', text: 'ressort-moteur, sans pile ; régulation par quartz et frein électromagnétique ; trotteuse glissante' },
            { term: 'Solaire', text: 'quartz alimenté par des cellules photovoltaïques et un stockage d’énergie' },
          ],
        },
        {
          kind: 'figure',
          figure: 'trotteuses',
          caption: 'La trotteuse en temps réel : sauts à chaque alternance, saut d’une seconde, ou glissement continu.',
        },
        {
          kind: 'note',
          tone: 'pedagogique',
          text: 'Ce sont des indices, pas des preuves : une montre à quartz peut avoir une trotteuse continue, et seule l’ouverture du fond confirme le diagnostic.',
        },
      ],
      keyPoints: [
        'Observer la trotteuse : sauts rapides, sauts d’une seconde, ou glissement.',
        'Écouter : tic-tac ou bourdonnement.',
        'Chercher l’énergie : couronne, masse, pile, lumière.',
      ],
      references: ['reymondin-1998', 'seiko-spring-drive', 'citizen-crystron'],
      links: [{ kind: 'lecon', parcoursId: 'technologies', lessonId: 'spring-drive', label: 'Revoir le Spring Drive' }],
      exercise: [
        {
          id: 'reco-1',
          prompt: 'Montre A : la trotteuse avance par petits sauts rapides, on entend un tic-tac ; elle s’arrête si on ne la porte ni ne la remonte pendant deux jours. Que conclure ?',
          choices: ['Quartz', 'Mécanique (manuelle ou automatique)', 'Diapason', 'Spring Drive'],
          answer: 1,
          explanation: 'Sauts rapides et tic-tac signent un échappement ; l’arrêt sans remontage montre un ressort détendu.',
        },
        {
          id: 'reco-2',
          prompt: 'Montre B : la trotteuse glisse, on n’entend rien ; le fond transparent montre un barillet et un rouage, mais ni balancier ni pile.',
          choices: ['Diapason', 'Solaire', 'Spring Drive', 'Mécanique'],
          answer: 2,
          explanation: 'Un ressort sans balancier ni pile, et une trotteuse continue : la régulation est faite par quartz et frein électromagnétique.',
        },
        {
          id: 'reco-3',
          prompt: 'Montre C : la trotteuse glisse et la montre émet un léger bourdonnement ; un compartiment de pile est visible.',
          choices: ['Diapason', 'Spring Drive', 'Mécanique', 'Solaire'],
          answer: 0,
          explanation: 'Le bourdonnement est celui du diapason vibrant ; la pile en entretient la vibration.',
        },
        {
          id: 'reco-4',
          prompt: 'Montre D : la trotteuse saute une fois par seconde ; il n’y a pas de trappe de pile, et le cadran est légèrement translucide.',
          choices: ['Mécanique', 'Solaire', 'Spring Drive', 'Diapason'],
          answer: 1,
          explanation: 'Un quartz (saut d’une seconde) sans pile à changer, avec un cadran qui laisse passer la lumière vers des cellules.',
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
          id: 'eval-tech-1',
          prompt: 'Quelle pièce arme le ressort d’une montre automatique ?',
          choices: ['La masse oscillante', 'Le balancier', 'La chaussée', 'Le cliquet'],
          answer: 0,
          explanation: 'Mise en mouvement par le poignet, elle entraîne un rouage de réduction jusqu’au barillet.',
        },
        {
          id: 'eval-tech-2',
          prompt: 'Quel matériau de spiral est amagnétique ?',
          choices: ['L’acier', 'Le silicium', 'Le laiton', 'Le fer doux'],
          answer: 1,
          explanation: 'Le silicium n’est pas ferromagnétique.',
        },
        {
          id: 'eval-tech-3',
          prompt: 'La fréquence la plus courante d’un quartz de montre est :',
          choices: ['360 Hz', '8 192 Hz', '32 768 Hz', '4 Hz'],
          answer: 2,
          explanation: '32 768 Hz = 2¹⁵ : quinze divisions successives par deux donnent exactement l’impulsion d’une seconde.',
        },
      ],
    },
    {
      level: 2,
      title: 'Expliquer',
      questions: [
        {
          id: 'eval-tech-4',
          prompt: 'Que fait le chaton d’un antichoc lors d’un choc ?',
          choices: ['Il se casse', 'Il cède puis se recentre sous l’action de son ressort', 'Il arrête le balancier', 'Il reste immobile'],
          answer: 1,
          explanation: 'Le chaton mobile laisse l’axe se déplacer jusqu’aux portées, puis se recentre.',
        },
        {
          id: 'eval-tech-5',
          prompt: 'Pourquoi un balancier bimétallique est-il coupé ?',
          choices: [
            'Pour être plus léger',
            'Pour que la serge puisse se refermer à la chaleur et réduire l’inertie',
            'Pour faciliter le réglage',
            'Par tradition',
          ],
          answer: 1,
          explanation: 'Non coupée, la serge ne pourrait pas se déformer : la compensation n’agirait pas.',
        },
        {
          id: 'eval-tech-6',
          prompt: 'Un ressort accroché à la paroi du barillet dans une montre automatique :',
          choices: ['améliorerait la réserve', 'risquerait d’être surarmé', 'n’aurait aucun effet', 'empêcherait le remontage'],
          answer: 1,
          explanation: 'Sans bride glissante, la masse continuerait de forcer le ressort armé à bloc.',
        },
      ],
    },
    {
      level: 3,
      title: 'Raisonner',
      questions: [
        {
          id: 'eval-tech-7',
          prompt: 'Combien de divisions par deux faut-il pour ramener 32 768 Hz à 1 Hz ?',
          choices: ['12', '15', '16', '32'],
          answer: 1,
          explanation: '32 768 = 2¹⁵ : chaque bascule divise par deux, il en faut donc quinze.',
        },
        {
          id: 'eval-tech-8',
          prompt: 'Après un passage près d’un haut-parleur, une montre avance de plusieurs minutes par jour. Son spiral est probablement :',
          choices: ['en silicium', 'en alliage ferromagnétique, aimanté', 'trop long', 'trop huilé'],
          answer: 1,
          explanation: 'Un spiral aimanté colle ses spires et raccourcit sa partie active ; un spiral en silicium y échapperait.',
        },
        {
          id: 'eval-tech-9',
          prompt: 'Pourquoi un spiral autocompensateur permet-il un balancier non coupé ?',
          choices: [
            'Parce que la compensation thermique est assurée par l’alliage du spiral lui-même',
            'Parce que le balancier ne se dilate pas',
            'Parce que la montre est étanche',
            'Parce que la fréquence est plus élevée',
          ],
          answer: 0,
          explanation: 'L’alliage est conçu pour que sa variation d’élasticité compense la dilatation du balancier.',
        },
      ],
    },
  ],
}
