import type { Parcours } from '../../types/content'

const U = 'unitas-6497'

/** Parcours VI — Expertise et restauration. */
export const EXPERTISE: Parcours = {
  id: 'expertise',
  numeral: 'VI',
  title: 'Expertise et restauration',
  summary: 'La démarche de l’horloger face à un mouvement à réviser.',
  intro:
    'Réviser une montre, c’est d’abord comprendre son état avant de toucher à quoi que ce soit, puis intervenir dans un ordre qui ne crée pas de nouveaux dommages. Ce parcours suit la démarche de l’atelier, renvoie aux cas à traiter sur l’établi virtuel du 6497, et se termine sur ce qui distingue une révision d’une restauration.',
  lessons: [
    {
      id: 'demontage-methodique',
      kind: 'lecon',
      title: 'Démontage méthodique',
      summary: 'Observer, désarmer, déposer dans l’ordre.',
      blocks: [
        {
          kind: 'p',
          text: 'Avant de démonter, on **observe** : la montre marche-t-elle, à quelle amplitude, le remontage est-il franc, la mise à l’heure fonctionne-t-elle ? Un passage au chronocomparateur avant toute intervention fournit une référence : il permet de distinguer ce que l’on a trouvé de ce que l’on aura causé.',
        },
        {
          kind: 'p',
          text: 'Première opération sur le mouvement : **désarmer le ressort**. On retient la couronne, on écarte le cliquet et on laisse le ressort se détendre lentement. Toute pièce du rouage ou de l’échappement déposée sous tension risque d’être endommagée : le rouage s’emballe dès que rien ne le retient.',
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            'Aiguilles et cadran ; puis désarmage.',
            'Balancier avec son pont, en le soulevant sans accrocher le spiral.',
            'Pont d’ancre et ancre.',
            'Pont de rouage et mobiles du rouage.',
            'Mécanisme de remontage, pont de barillet et barillet.',
            'Côté cadran : minuterie et mécanisme de mise à l’heure.',
          ],
        },
        {
          kind: 'note',
          tone: 'attention',
          title: 'Pas à gauche',
          text: 'Sur le 6497, la vis de roue de couronne a un pas à gauche : elle se dévisse dans le sens horaire (CT 6497-1). Forcée dans le mauvais sens, elle s’abîme.',
        },
        {
          kind: 'p',
          text: 'Les pièces sont rangées dans l’ordre sur un plateau compartimenté, les vis avec leur pont. On travaille aux brucelles adaptées et au tournevis dont la lame correspond exactement à la fente.',
        },
      ],
      keyPoints: [
        'Observer et mesurer avant d’intervenir.',
        'Désarmer le ressort avant de déposer quoi que ce soit du rouage ou de l’échappement.',
        'Ordre : balancier, ancre, rouage, barillet ; puis le côté cadran.',
        'Vis à pas à gauche de la roue de couronne sur le 6497.',
      ],
      references: ['ct-6497-1', 'ct-6497-2', 'de-carle'],
      links: [
        { kind: 'cas', calibreId: U, scenarioId: 'revision', label: 'Cas d’atelier : révision complète' },
        { kind: 'piece', calibreId: U, componentId: 'roue-couronne', label: 'Roue de couronne du 6497' },
      ],
      exercise: [
        {
          id: 'dem-1',
          prompt: 'Pourquoi désarmer le ressort avant de déposer l’ancre ?',
          choices: [
            'Pour gagner du temps',
            'Parce que, sans l’ancre, le rouage sous tension s’emballe et peut abîmer la roue d’échappement',
            'Parce que l’ancre est aimantée',
            'Ce n’est pas nécessaire',
          ],
          answer: 1,
          explanation: 'L’ancre est la dernière pièce qui retient le rouage : retirée sous tension, elle libère toute l’énergie du ressort d’un coup.',
        },
        {
          id: 'dem-2',
          prompt: 'À quoi sert la mesure au chronocomparateur avant intervention ?',
          choices: [
            'À rien, puisque la montre va être démontée',
            'À établir l’état initial, pour distinguer les défauts trouvés des dommages causés',
            'À régler la montre',
            'À nettoyer le mouvement',
          ],
          answer: 1,
          explanation: 'Sans référence initiale, on ne peut plus dire si un défaut était présent ou s’il résulte de l’intervention.',
        },
      ],
    },
    {
      id: 'nettoyage-inspection',
      kind: 'lecon',
      title: 'Nettoyage et inspection',
      summary: 'Rendre les pièces propres, puis les examiner.',
      blocks: [
        {
          kind: 'p',
          text: 'Les pièces passent dans une machine à nettoyer : un bain de **nettoyage**, puis des **rinçages** successifs et un **séchage**. Avant le bain, on dégage au bois de nettoyage les olivures et les pierres encrassées d’huile durcie.',
        },
        {
          kind: 'note',
          tone: 'attention',
          title: 'Pièces à part',
          text: 'Le barillet ne se lave pas : très encrassé, il se remplace par une fourniture d’origine prélubrifiée (CT 6497-2). Le balancier et son spiral demandent une manipulation délicate ; un spiral déformé fausse la marche.',
        },
        {
          kind: 'p',
          text: 'L’**inspection** se fait sur pièces propres, à la loupe : l’usure, masquée par la crasse, n’apparaît qu’après nettoyage. On contrôle les pivots (usure, rayure, déformation), les dentures (dent abîmée, usure), les pierres (fêlure, éclat), le spiral (spires régulières, non collées) et les filetages.',
        },
        {
          kind: 'p',
          text: 'Certains défauts ne se voient pas : un ressort fatigué, barillet fermé, ne se juge que par l’amplitude ou une fois sorti ; un spiral aimanté ne présente pas toujours de spires visiblement collées. Le chronocomparateur et le contrôle à la boussole complètent l’examen.',
        },
      ],
      keyPoints: [
        'Nettoyage, rinçages, séchage ; pré-nettoyage des olivures.',
        'Ne pas laver un barillet prélubrifié (CT 6497-2).',
        'Inspecter sur pièces propres : pivots, dentures, pierres, spiral, filetages.',
        'Certains défauts ne se révèlent qu’à la mesure.',
      ],
      references: ['ct-6497-2', 'de-carle'],
      links: [{ kind: 'cas', calibreId: U, scenarioId: 'amplitude', label: 'Cas d’atelier : réserve de marche écourtée' }],
      exercise: [
        {
          id: 'net-1',
          prompt: 'Pourquoi inspecter après le nettoyage plutôt qu’avant ?',
          choices: [
            'Parce que la loupe est plus efficace',
            'Parce que la crasse et l’huile durcie masquent l’usure',
            'Parce que le nettoyage use les pièces',
            'Par habitude',
          ],
          answer: 1,
          explanation: 'Une portée usée ou une dent abîmée ne se distinguent nettement que sur une pièce propre.',
        },
        {
          id: 'net-2',
          prompt: 'Que prescrit la communication ETA du 6497-2 pour un barillet très encrassé ?',
          choices: ['Le laver deux fois', 'Le remplacer par une fourniture d’origine prélubrifiée', 'L’huiler davantage', 'Changer seulement le ressort'],
          answer: 1,
          explanation: 'Le barillet ne se lave pas ; il se remplace.',
        },
      ],
    },
    {
      id: 'lubrification',
      kind: 'lecon',
      title: 'Lubrification',
      summary: 'Le bon lubrifiant, au bon endroit, en juste quantité.',
      blocks: [
        {
          kind: 'p',
          text: 'Chaque point de lubrification reçoit le produit adapté à sa vitesse et à sa charge. La communication technique du fabricant en donne la liste ; pour le 6497-1, elle distingue quatre familles.',
        },
        {
          kind: 'facts',
          items: [
            { term: 'Huile fine', text: 'Pivots des mobiles rapides : rouage, ancre, balancier (Moebius 9010).' },
            { term: 'Huile épaisse ou graisse', text: 'Points chargés et lents (Moebius HP-1300, D5).' },
            { term: 'Graisse', text: 'Remontoir, mise à l’heure, frictions (Moebius 9501, Jismaa 124).' },
            { term: 'Huile de levées', text: 'Palettes de l’ancre, en très faible quantité (Moebius 941, 9415).' },
          ],
        },
        {
          kind: 'p',
          text: 'Les règles d’atelier sont constantes : on lubrifie des pièces propres ; on n’huile jamais le spiral ; on ne met pas d’huile sur les dents de la roue d’échappement mais sur les palettes, d’où elle se répartit ; on dépose une quantité qui remplit l’olivure sans déborder.',
        },
        {
          kind: 'note',
          tone: 'attention',
          text: 'Une huile déposée sur une pièce encore sale se mélange aux résidus : elle devient abrasive. Un lubrifiant inadapté (trop fluide sur un point chargé, trop épais sur un pivot rapide) réduit l’amplitude.',
        },
      ],
      keyPoints: [
        'Quatre familles de lubrifiants au 6497-1, chacune à sa place.',
        'Pièces propres ; jamais d’huile sur le spiral ; huiler les palettes, pas la roue.',
        'Juste quantité : l’olivure pleine, sans débordement.',
      ],
      references: ['ct-6497-1', 'de-carle'],
      links: [{ kind: 'piece', calibreId: U, componentId: 'ancre', label: 'Ancre du 6497 : points de lubrification' }],
      exercise: [
        {
          id: 'lub-1',
          prompt: 'Où met-on l’huile de levées ?',
          choices: ['Sur les dents de la roue d’échappement', 'Sur les palettes de l’ancre', 'Sur le spiral', 'Sur la chaussée'],
          answer: 1,
          explanation: 'Sur les faces des palettes, en très faible quantité ; la roue la répartit en tournant.',
        },
        {
          id: 'lub-2',
          prompt: 'Pourquoi ne jamais huiler un pivot encore sale ?',
          choices: [
            'L’huile ne tient pas',
            'L’huile se mêle aux résidus et forme une pâte abrasive',
            'L’huile s’évapore',
            'Ce n’est pas grave',
          ],
          answer: 1,
          explanation: 'Le mélange d’huile et de particules use pivots et pierres.',
        },
      ],
    },
    {
      id: 'diagnostic',
      kind: 'lecon',
      title: 'Diagnostic des pannes',
      summary: 'Du symptôme à la cause, et de la cause à son origine.',
      blocks: [
        {
          kind: 'p',
          text: 'Le diagnostic part du symptôme et procède par élimination, de l’organe moteur vers le réglant.',
        },
        {
          kind: 'facts',
          items: [
            { term: 'Montre arrêtée', text: 'Remontage dans le vide : ressort cassé. Remontage normal mais arrêt : rouage bloqué, échappement, balancier.' },
            { term: 'Amplitude faible', text: 'Huiles dégradées, pivots usés, ressort fatigué, mauvais lubrifiant.' },
            { term: 'Forte avance', text: 'Spiral magnétisé ou spires en contact, rebattement à amplitude excessive.' },
            { term: 'Écarts de position', text: 'Balourd du balancier, pivot usé, ébats incorrects.' },
          ],
        },
        {
          kind: 'p',
          text: 'Un contrôle classique isole l’échappement du reste : balancier déposé et ressort légèrement armé, on bascule l’ancre à la brucelle. Elle doit passer franchement d’un limiteur à l’autre ; un passage mou désigne un manque d’énergie en amont.',
        },
        {
          kind: 'h',
          text: 'Quatre origines',
        },
        {
          kind: 'list',
          items: [
            '**Panne préexistante** : présente à l’arrivée (ressort cassé, spiral magnétisé).',
            '**Usure** : dégradation lente (pivot usé, ressort fatigué).',
            '**Dommage pendant l’intervention** : conséquence d’une manipulation (pivot tordu en déposant le rouage sous tension).',
            '**Erreur de manipulation** : choix incorrect sans casse immédiate (mauvais lubrifiant, pièce remontée sale).',
          ],
        },
        {
          kind: 'p',
          text: 'Le bilan de l’Atelier classe chaque problème dans l’une de ces catégories : c’est ce qui permet à l’horloger de répondre honnêtement au client.',
        },
      ],
      keyPoints: [
        'Procéder par élimination, du moteur vers le réglant.',
        'Contrôle de l’ancre sans balancier : passage franc d’un limiteur à l’autre.',
        'Distinguer panne préexistante, usure, dommage d’intervention et erreur de manipulation.',
      ],
      references: ['de-carle', 'daniels-1981'],
      links: [
        { kind: 'cas', calibreId: U, scenarioId: 'arretee', label: 'Cas d’atelier : montre arrêtée' },
        { kind: 'cas', calibreId: U, scenarioId: 'avance', label: 'Cas d’atelier : forte avance' },
      ],
      exercise: [
        {
          id: 'diag-1',
          prompt: 'La couronne tourne indéfiniment sans résistance. Cause probable ?',
          choices: ['Spiral magnétisé', 'Ressort-moteur cassé', 'Chaussée trop libre', 'Repère décalé'],
          answer: 1,
          explanation: 'Un ressort cassé ne se charge plus : le remontage tourne « dans le vide ».',
        },
        {
          id: 'diag-2',
          prompt: 'Un pivot tordu en déposant le pont de rouage sous tension relève :',
          choices: ['d’une panne préexistante', 'de l’usure', 'd’un dommage pendant l’intervention', 'd’une erreur sans conséquence'],
          answer: 2,
          explanation: 'Le défaut n’existait pas à l’arrivée : il est causé par la manipulation.',
        },
      ],
    },
    {
      id: 'controle-chronocomparateur',
      kind: 'lecon',
      title: 'Contrôle au chronocomparateur',
      summary: 'Mesurer, interpréter, régler, contrôler.',
      blocks: [
        {
          kind: 'list',
          ordered: true,
          items: [
            'Saisir la **fréquence** et l’**angle de levée** du calibre (44° pour le 6497-1).',
            'Mesurer **à plat** (cadran haut, cadran bas) puis **sur chant** dans plusieurs positions.',
            'Lire l’**amplitude** : un écart important entre plat et chant désigne les pivots ; une amplitude faible partout, l’énergie (ressort, huiles, rouage).',
            'Corriger le **repère** au porte-piton, puis la **marche** à la raquette.',
            'Contrôler à nouveau dans toutes les positions.',
          ],
        },
        {
          kind: 'figure',
          figure: 'trace-chrono',
          caption: 'Reconnaître une trace : avance, retard, repère.',
        },
        {
          kind: 'note',
          tone: 'pedagogique',
          title: 'Dans l’Atelier',
          text: 'Le chronocomparateur virtuel applique le vrai principe de mesure (durée de la levée, angle de levée), mais ses valeurs viennent d’un modèle pédagogique. Elles ne sont ni des mesures réelles ni des spécifications du fabricant.',
        },
      ],
      keyPoints: [
        'Fréquence et angle de levée d’abord.',
        'Plat puis chant ; l’écart d’amplitude oriente le diagnostic.',
        'Repère avant marche ; contrôle final en positions.',
      ],
      references: ['reymondin-1998', 'ct-6497-1', 'iso-3159'],
      links: [{ kind: 'cas', calibreId: U, scenarioId: 'revision', label: 'Régler une révision complète' }],
      exercise: [
        {
          id: 'ctrl-1',
          prompt: 'Pourquoi corriger le repère avant la marche ?',
          choices: [
            'Parce que le porte-piton modifie aussi l’amplitude',
            'Parce qu’un repère décalé fausse la lecture et que sa correction peut légèrement déplacer la marche',
            'Par convention seulement',
            'Ce n’est pas nécessaire',
          ],
          answer: 1,
          explanation: 'On centre d’abord le balancier, puis on règle la marche sur une base saine.',
        },
        {
          id: 'ctrl-2',
          prompt: 'Amplitude correcte à plat, très faible sur chant. Orientation du diagnostic ?',
          choices: ['Ressort fatigué', 'Pivots du balancier (usure, huile)', 'Spiral magnétisé', 'Minuterie'],
          answer: 1,
          explanation: 'Sur chant, les pivots du balancier frottent par leur portée : c’est là que se perd l’amplitude.',
        },
      ],
    },
    {
      id: 'restauration',
      kind: 'lecon',
      title: 'Restaurer une montre ancienne',
      summary: 'Réviser une montre d’usage n’est pas restaurer un objet de patrimoine.',
      blocks: [
        {
          kind: 'p',
          text: 'Une révision vise le bon fonctionnement : on nettoie, on remplace les pièces usées par des fournitures, on règle. Devant une montre ancienne, la question change : **que faut-il préserver ?** Chaque pièce d’origine, ses marques d’outil, ses réparations anciennes sont des témoins de l’objet. Les remplacer peut améliorer la marche tout en effaçant une partie de son histoire.',
        },
        {
          kind: 'h',
          text: 'Trois niveaux d’intervention',
        },
        {
          kind: 'p',
          text: 'Le comité pour la conservation de l’ICOM a fixé en 2008 une terminologie, aujourd’hui de référence, qui distingue trois familles de mesures :',
        },
        {
          kind: 'list',
          items: [
            '**Conservation préventive** : les mesures qui évitent ou réduisent une détérioration future, sans toucher à l’objet (stockage, manipulation, contrôle du climat).',
            '**Conservation curative** : les actions directes qui arrêtent une détérioration en cours ou renforcent une structure fragilisée.',
            '**Restauration** : les actions directes sur un objet stable, pour en faciliter la compréhension, l’appréciation ou l’usage.',
          ],
        },
        {
          kind: 'p',
          text: 'La même résolution demande que toute mesure respecte la **signification** et les **propriétés physiques** du bien. Les catégories se recouvrent parfois : une même opération peut relever à la fois de la conservation curative et de la restauration.',
        },
        {
          kind: 'h',
          text: 'À l’établi',
        },
        {
          kind: 'list',
          items: [
            '**Documenter avant d’agir** : état à l’arrivée, photographies, pièces présentes, traces de réparations anciennes. Le code de déontologie de l’E.C.C.O. fait de ce dossier une archive à conserver pour référence future.',
            '**Distinguer** l’ancien du nouveau : une pièce refaite doit pouvoir être identifiée comme telle et être mentionnée au dossier.',
            '**Informer le propriétaire** de ce qui a été fait et des soins à prévoir (code E.C.C.O.).',
            '**Préférer ce qui pourra être défait** : un remontage, un nettoyage, plutôt qu’une retouche définitive de la pièce d’origine.',
          ],
        },
        {
          kind: 'note',
          tone: 'principe',
          text: 'Faire marcher une montre ancienne l’use : chaque heure de marche consomme un peu ses pivots et ses dentures d’origine. Pour un objet de collection, la décision de le remettre en marche, et de le laisser marcher, se prend avec le propriétaire, en connaissance de cause.',
        },
      ],
      keyPoints: [
        'Révision = fonctionnement ; restauration = respect de l’objet et de son histoire.',
        'ICOM-CC 2008 : conservation préventive, conservation curative, restauration.',
        'Documenter, distinguer le neuf de l’ancien, informer le propriétaire.',
        'Remettre en marche, c’est aussi user les pièces d’origine.',
      ],
      references: ['icom-cc-2008', 'ecco-2003', 'daniels-1981'],
      links: [{ kind: 'lecon', parcoursId: 'expertise', lessonId: 'diagnostic', label: 'Revoir le diagnostic' }],
      exercise: [
        {
          id: 'rest-1',
          prompt: 'Placer une montre ancienne dans une vitrine à l’humidité contrôlée relève :',
          choices: ['de la conservation préventive', 'de la conservation curative', 'de la restauration', 'de la révision'],
          answer: 0,
          explanation: 'On agit sur l’environnement pour éviter une détérioration future, sans toucher à l’objet.',
        },
        {
          id: 'rest-2',
          prompt: 'Traiter une rouille active sur une vis d’origine pour en arrêter la progression relève :',
          choices: ['de la conservation préventive', 'de la conservation curative', 'de la restauration', 'de l’entretien courant'],
          answer: 1,
          explanation: 'C’est une action directe qui arrête une détérioration en cours.',
        },
        {
          id: 'rest-3',
          prompt: 'Une aiguille d’origine manque ; l’horloger en fabrique une nouvelle pour que le cadran se lise. Que doit-il faire en plus ?',
          choices: [
            'La vieillir pour qu’elle passe pour d’origine',
            'La documenter et faire en sorte qu’elle reste identifiable comme refaite',
            'Remplacer aussi l’autre aiguille pour qu’elles soient assorties',
            'Rien',
          ],
          answer: 1,
          explanation: 'Une restauration ne doit pas tromper : la pièce refaite est signalée au dossier et reste reconnaissable.',
        },
      ],
    },
    {
      id: 'cas-revision',
      kind: 'cas',
      title: 'Cas pratique : la révision complète',
      summary: 'Toute la démarche, de la réception au contrôle final.',
      blocks: [
        {
          kind: 'p',
          text: 'Une montre arrive pour une révision : elle marche, mais avance et son amplitude a baissé. Menez la révision complète sur l’établi : mesure initiale, désarmage, démontage, nettoyage, inspection, remontage, lubrification, réglage, contrôle. Le bilan vous dira, pour chaque problème, s’il était présent à l’arrivée ou s’il a été causé.',
        },
        {
          kind: 'note',
          tone: 'fiction',
          text: 'Cas fictif de l’Atelier ; les prescriptions suivent la documentation ETA du 6497.',
        },
      ],
      keyPoints: [
        'Mesurer avant d’intervenir, désarmer avant de démonter.',
        'Nettoyer avant d’inspecter et d’huiler.',
        'Repère, puis marche ; contrôle final en positions.',
      ],
      references: ['ct-6497-1', 'ct-6497-2'],
      links: [
        { kind: 'cas', calibreId: U, scenarioId: 'revision', label: 'Traiter le cas « Révision complète »' },
        { kind: 'cas', calibreId: U, scenarioId: 'arretee', label: 'Puis le cas « Montre arrêtée »' },
      ],
      exercise: [
        {
          id: 'rev-1',
          prompt: 'Dans quel ordre ?',
          choices: [
            'Huiler, nettoyer, inspecter',
            'Nettoyer, inspecter, remonter en huilant',
            'Inspecter, huiler, nettoyer',
            'Remonter, nettoyer, huiler',
          ],
          answer: 1,
          explanation: 'On inspecte des pièces propres ; on huile au remontage, sur des pièces propres et contrôlées.',
        },
        {
          id: 'rev-2',
          prompt: 'Que doit contenir un bilan honnête au client ?',
          choices: [
            'Seulement le prix',
            'Les défauts trouvés à l’arrivée, l’usure constatée, et tout dommage causé pendant l’intervention',
            'Uniquement les pièces changées',
            'Rien',
          ],
          answer: 1,
          explanation: 'Distinguer les origines des problèmes est au cœur de la déontologie de l’atelier.',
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
          id: 'eval-exp-1',
          prompt: 'Première opération sur le mouvement à démonter :',
          choices: ['Déposer le balancier', 'Désarmer le ressort', 'Huiler', 'Nettoyer'],
          answer: 1,
          explanation: 'Après dépose des aiguilles et du cadran, on désarme avant toute pièce du rouage ou de l’échappement.',
        },
        {
          id: 'eval-exp-2',
          prompt: 'Quel lubrifiant pour les palettes de l’ancre du 6497-1 ?',
          choices: ['Graisse', 'Huile fine', 'Huile spéciale pour levées', 'Aucun'],
          answer: 2,
          explanation: 'Moebius 941 ou 9415, selon le CT 6497-1.',
        },
        {
          id: 'eval-exp-3',
          prompt: 'On n’huile jamais :',
          choices: ['les pivots', 'le spiral', 'les palettes', 'le remontoir'],
          answer: 1,
          explanation: 'De l’huile sur le spiral colle les spires et fausse la marche.',
        },
      ],
    },
    {
      level: 2,
      title: 'Expliquer',
      questions: [
        {
          id: 'eval-exp-4',
          prompt: 'Pourquoi l’usure n’est-elle pas visible sur une pièce sale ?',
          choices: ['Elle n’existe pas', 'La crasse et l’huile durcie la masquent', 'La loupe ne grossit pas assez', 'L’usure n’apparaît qu’à chaud'],
          answer: 1,
          explanation: 'C’est pourquoi l’inspection suit le nettoyage.',
        },
        {
          id: 'eval-exp-5',
          prompt: 'Une huile trop épaisse sur les pivots du rouage provoque :',
          choices: ['une avance', 'une baisse d’amplitude', 'un repère élevé', 'rien'],
          answer: 1,
          explanation: 'La viscosité excessive augmente les pertes : moins d’énergie parvient au balancier.',
        },
        {
          id: 'eval-exp-6',
          prompt: 'Une vis à pas à gauche se dévisse :',
          choices: ['dans le sens antihoraire', 'dans le sens horaire', 'indifféremment', 'en la tirant'],
          answer: 1,
          explanation: 'C’est l’inverse d’une vis ordinaire.',
        },
      ],
    },
    {
      level: 3,
      title: 'Diagnostiquer',
      questions: [
        {
          id: 'eval-exp-7',
          prompt: 'Après révision, la montre avance fortement, amplitude correcte. Le chronocomparateur initial indiquait déjà une forte avance. Origine ?',
          choices: [
            'Dommage d’intervention',
            'Panne préexistante non traitée (par exemple spiral magnétisé)',
            'Usure du ressort',
            'Erreur de lubrifiant',
          ],
          answer: 1,
          explanation: 'Le défaut était présent à l’arrivée : la mesure initiale le prouve. Il fallait en chercher la cause.',
        },
        {
          id: 'eval-exp-8',
          prompt: 'Basculée à la brucelle, balancier déposé, l’ancre passe mollement d’un limiteur à l’autre. Que chercher ?',
          choices: [
            'Un défaut de spiral',
            'Un manque d’énergie en amont : ressort, rouage, huiles',
            'Un défaut de minuterie',
            'Rien, c’est normal',
          ],
          answer: 1,
          explanation: 'L’ancre devrait être renvoyée vivement par la roue d’échappement ; un passage mou trahit une énergie insuffisante.',
        },
        {
          id: 'eval-exp-9',
          prompt: 'Vous avez remonté la roue moyenne sans la nettoyer. Comment le bilan classe-t-il ce problème ?',
          choices: ['Panne préexistante', 'Usure', 'Erreur de manipulation', 'Aucun problème'],
          answer: 2,
          explanation: 'C’est un choix d’intervention incorrect ; il ne casse rien immédiatement mais dégrade l’amplitude.',
        },
      ],
    },
  ],
}
