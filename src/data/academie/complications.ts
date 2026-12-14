import type { Parcours } from '../../types/content'

/** Parcours IV — Complications. */
export const COMPLICATIONS: Parcours = {
  id: 'complications',
  numeral: 'IV',
  title: 'Complications',
  summary: 'Les mécanismes qui ajoutent des fonctions à l’affichage de l’heure.',
  intro:
    'Une complication est toute fonction qui s’ajoute à l’indication des heures, minutes et secondes. Ce parcours en étudie cinq parmi les plus significatives : la mesure des temps courts, le calendrier, la lune, la sonnerie et la compensation des positions. Il suppose acquis les parcours I à III.',
  lessons: [
    {
      id: 'chronographe',
      kind: 'lecon',
      title: 'Chronographe : roue à colonnes et commande à cames',
      summary: 'Démarrer, arrêter, remettre à zéro : la commande et l’embrayage.',
      blocks: [
        {
          kind: 'p',
          text: 'Un **chronographe** mesure des temps courts sans arrêter l’indication de l’heure. Il se compose d’une **commande**, qui enchaîne marche, arrêt et remise à zéro ; d’un **embrayage**, qui relie ou sépare le chronographe du mouvement ; de **compteurs** ; et d’un mécanisme de **remise à zéro**.',
        },
        {
          kind: 'h',
          text: 'La commande',
        },
        {
          kind: 'p',
          text: 'Dans la construction traditionnelle, une **roue à colonnes** tourne d’un cran à chaque pression sur le poussoir ; ses colonnes et ses creux commandent les leviers (embrayage, frein, marteaux). La **commande à cames** (ou à navette) remplace la roue par une came découpée, plus simple à produire en série : c’est le cas du Valjoux 7750, troisième calibre prévu dans l’Atelier.',
        },
        {
          kind: 'h',
          text: 'L’embrayage',
        },
        {
          kind: 'list',
          items: [
            '**Embrayage horizontal** : une roue d’embrayage portée par une bascule vient engrener avec la roue de chronographe. Simple et visible, mais l’engrènement peut faire sauter l’aiguille au départ.',
            '**Pignon oscillant** : un pignon à axe basculant engrène directement avec la roue de chronographe ; plus compact.',
            '**Embrayage vertical** : deux disques couplés par friction ; départ sans saut d’aiguille, adapté à un fonctionnement prolongé.',
          ],
        },
        {
          kind: 'p',
          text: 'La **remise à zéro** utilise des **cœurs** (cames en forme de cœur) solidaires des aiguilles du chronographe : les **marteaux** pressent sur ces cœurs, qui tournent jusqu’à leur point le plus proche de l’axe du marteau, ramenant chaque aiguille au zéro. Le **retour en vol** (*flyback*) enchaîne remise à zéro et redémarrage d’une seule pression.',
        },
      ],
      keyPoints: [
        'Commande (roue à colonnes ou cames), embrayage, compteurs, remise à zéro.',
        'Embrayage horizontal, pignon oscillant ou vertical : trois réponses au même problème.',
        'Les cœurs ramènent les aiguilles au zéro sous la pression des marteaux.',
      ],
      references: ['reymondin-1998', 'daniels-1981'],
      links: [
        { kind: 'musee', recordId: 'longines-13zn', label: 'Musée : Longines 13ZN' },
        { kind: 'musee', recordId: 'zenith-el-primero', label: 'Musée : Zenith El Primero' },
      ],
      exercise: [
        {
          id: 'chrono-1',
          prompt: 'Quel type d’embrayage évite le saut d’aiguille au départ ?',
          choices: ['Horizontal', 'Vertical', 'À roue à colonnes', 'À cœur'],
          answer: 1,
          explanation: 'L’embrayage vertical couple deux disques par friction : pas d’engrènement de dents au départ.',
        },
        {
          id: 'chrono-2',
          prompt: 'Pourquoi une came en forme de cœur ramène-t-elle toujours l’aiguille au zéro ?',
          choices: [
            'Parce qu’elle est aimantée',
            'Parce que, pressée par le marteau, elle tourne jusqu’à sa position d’équilibre unique, au plus près de l’axe du marteau',
            'Parce qu’un ressort la ramène',
            'Parce que le poussoir la fait tourner d’un tour',
          ],
          answer: 1,
          explanation: 'Le profil du cœur fait que la pression du marteau ne s’équilibre qu’en un point : celui qui correspond au zéro.',
        },
      ],
    },
    {
      id: 'quantiemes',
      kind: 'lecon',
      title: 'Quantièmes simple, annuel et perpétuel',
      summary: 'Comment un calendrier mécanique compte les jours.',
      blocks: [
        {
          kind: 'p',
          text: 'Un **quantième simple** avance la date d’un cran par jour sur un disque de 31. Il doit être corrigé à la fin de chaque mois de moins de 31 jours : cinq fois par an (février, avril, juin, septembre, novembre).',
        },
        {
          kind: 'p',
          text: 'Un **quantième annuel** reconnaît les mois de 30 jours ; seul le passage de février à mars demande une correction, une fois par an.',
        },
        {
          kind: 'p',
          text: 'Un **quantième perpétuel** tient compte de la durée de chaque mois et des années bissextiles. Il lit la longueur du mois sur une **came des mois**, souvent sur un cycle de 48 mois (quatre ans), dont les entailles de profondeurs différentes indiquent 28, 29, 30 ou 31 jours.',
        },
        {
          kind: 'note',
          tone: 'principe',
          title: 'Le calendrier grégorien',
          text: 'Les années séculaires ne sont bissextiles que si elles sont divisibles par 400 : 2000 l’était, 2100 ne le sera pas. Un quantième perpétuel à cycle de quatre ans devra être corrigé le 1ᵉʳ mars 2100 ; seuls les quantièmes dits séculaires intègrent cette règle.',
        },
        {
          kind: 'p',
          text: 'Le saut de date peut être **traînant** (la date change progressivement pendant plusieurs heures), **semi-instantané** ou **instantané** (un ressort armé pendant la journée fait sauter la date à minuit). Une correction rapide de date pendant que le mécanisme de saut est engagé peut l’endommager : la notice indique toujours une plage horaire à éviter.',
        },
      ],
      keyPoints: [
        'Simple : 5 corrections par an ; annuel : 1 correction par an.',
        'Perpétuel : came des mois sur 48 mois ; correction nécessaire en 2100 (non bissextile).',
        'Saut traînant, semi-instantané ou instantané.',
      ],
      references: ['daniels-1981', 'reymondin-1998'],
      exercise: [
        {
          id: 'quant-1',
          prompt: 'Combien de corrections par an un quantième simple demande-t-il ?',
          choices: ['1', '4', '5', '12'],
          answer: 2,
          explanation: 'Une à la fin de chaque mois de moins de 31 jours : février, avril, juin, septembre, novembre.',
        },
        {
          id: 'quant-2',
          prompt: 'Pourquoi un quantième perpétuel à cycle de 4 ans se trompera-t-il en 2100 ?',
          choices: [
            'Parce que 2100 est une année de 366 jours',
            'Parce que 2100 n’est pas bissextile, alors que le cycle de 4 ans la traite comme telle',
            'Parce que la came s’use',
            'Il ne se trompera pas',
          ],
          answer: 1,
          explanation: 'Divisible par 100 mais pas par 400, 2100 n’est pas bissextile : le mécanisme affichera un 29 février qui n’existe pas.',
        },
      ],
    },
    {
      id: 'gmt',
      kind: 'lecon',
      title: 'GMT : lire un second fuseau horaire',
      summary: 'Une aiguille des 24 heures et une lunette tournante.',
      blocks: [
        {
          kind: 'p',
          text: 'Une montre **GMT** (de *Greenwich Mean Time*) affiche, en plus de l’heure locale, l’heure d’un autre fuseau. Elle ajoute une **aiguille des 24 heures**, qui fait un tour par jour, lue sur une graduation de 0 à 24 : sur le cadran, le rehaut, ou une lunette.',
        },
        {
          kind: 'p',
          text: 'Mécaniquement, l’aiguille des 24 heures tourne **deux fois moins vite** que l’aiguille des heures, qui fait un tour en 12 heures. Elle est menée depuis la minuterie par un renvoi de rapport 1/2. Sur 24 heures, elle distingue aussi le jour de la nuit, ce que l’aiguille des heures ne peut pas faire.',
        },
        {
          kind: 'list',
          items: [
            '**Aiguille des 24 heures liée à l’aiguille des heures** : elles avancent ensemble, sans réglage séparé ; le second fuseau se lit en tournant une **lunette graduée sur 24 heures** du décalage horaire voulu.',
            '**Aiguille des 24 heures réglable seule**, par sauts d’une heure : elle indique directement le second fuseau.',
            '**Aiguille des heures locale réglable seule**, par sauts d’une heure, sans arrêter la montre : le voyageur change d’heure locale en gardant l’aiguille des 24 heures sur l’heure de référence.',
          ],
        },
        {
          kind: 'figure',
          figure: 'gmt',
          caption: 'Aiguilles liées et lunette tournante : tourner la lunette du décalage horaire pour lire un autre fuseau.',
        },
        {
          kind: 'note',
          tone: 'fait',
          text: 'La Rolex GMT-Master, référence 6542, a été conçue au milieu des années 1950 pour les équipages de la compagnie Pan Am (1954 ou 1955 selon les sources). Son aiguille des 24 heures était liée à l’aiguille des heures ; une lunette tournante graduée sur 24 heures donnait le second fuseau.',
        },
        {
          kind: 'p',
          text: 'Avec une lunette tournante, la montre affiche même un **troisième fuseau** : l’aiguille des 24 heures, réglée sur une heure de référence, se lit sur le rehaut fixe pour cette heure, puis sur la lunette décalée pour une autre.',
        },
      ],
      keyPoints: [
        'Aiguille des 24 heures : un tour par jour, rapport 1/2 avec l’aiguille des heures.',
        'Trois constructions : aiguilles liées et lunette, aiguille 24 h réglable seule, aiguille des heures locale réglable seule.',
        'Lunette sur 24 heures : un fuseau de plus.',
        'Rolex GMT-Master 6542 : conçue pour Pan Am au milieu des années 1950.',
      ],
      references: ['sothebys-gmt', 'reymondin-1998'],
      exercise: [
        {
          id: 'gmt-1',
          prompt: 'Combien de tours fait l’aiguille des 24 heures pendant que l’aiguille des heures en fait deux ?',
          choices: ['Un demi', 'Un', 'Deux', 'Quatre'],
          answer: 1,
          explanation: 'L’aiguille des heures fait deux tours en 24 heures ; l’aiguille des 24 heures, un seul.',
        },
        {
          id: 'gmt-2',
          prompt:
            'L’aiguille des 24 heures, réglée sur le temps universel, indique 14 sur le rehaut fixe. De combien faut-il tourner une lunette graduée sur 24 heures pour lire l’heure de Tokyo (temps universel + 9 h), et quelle heure lira-t-on ?',
          choices: ['De 9 heures ; 23 h', 'De 9 heures ; 5 h', 'De 3 heures ; 17 h', 'De 12 heures ; 2 h'],
          answer: 0,
          explanation: 'On décale la lunette de 9 graduations pour que l’aiguille lise 14 + 9 = 23 : il est 23 h à Tokyo.',
        },
      ],
    },
    {
      id: 'phases-lune',
      kind: 'lecon',
      title: 'Phases de lune',
      summary: 'Approcher la lunaison avec un rouage.',
      blocks: [
        {
          kind: 'p',
          text: 'La **lunaison** (mois synodique) dure en moyenne 29 jours 12 heures 44 minutes, soit environ 29,5306 jours. Le mécanisme le plus courant utilise un disque de **59 dents** portant deux lunes, avancé d’une dent par jour : une lunaison est représentée par 29,5 jours.',
        },
        {
          kind: 'formula',
          expr: '29,5306 − 29,5 = 0,0306 jour par lunaison  →  1 jour d’écart après ≈ 32,7 lunaisons',
          where: ['32,7 lunaisons ≈ 966 jours, soit environ 2 ans et 7 mois'],
        },
        {
          kind: 'figure',
          figure: 'phase-lune',
          caption: 'Dérive d’un affichage à 59 dents par rapport à la lune réelle, au fil des mois.',
        },
        {
          kind: 'p',
          text: 'Des rouages de rapports plus fins rapprochent la valeur affichée de la lunaison moyenne ; les plus précis n’accumulent un jour d’écart qu’au bout de plusieurs siècles. La précision d’affichage reste limitée par la lunaison réelle, qui varie de plusieurs heures autour de sa moyenne.',
        },
      ],
      keyPoints: [
        'Lunaison moyenne ≈ 29,5306 jours.',
        'Disque de 59 dents à deux lunes : 29,5 jours par lunaison, 1 jour d’écart en ≈ 2 ans 7 mois.',
        'Des rapports plus fins réduisent la dérive à un jour en plusieurs siècles.',
      ],
      references: ['daniels-1981'],
      exercise: [
        {
          id: 'lune-1',
          prompt: 'Pourquoi le disque de lune a-t-il 59 dents et deux lunes ?',
          choices: [
            'Pour afficher deux hémisphères',
            'Parce que 59 / 2 = 29,5 jours, proche de la lunaison',
            'Pour réduire l’usure',
            'Parce que 59 est premier',
          ],
          answer: 1,
          explanation: 'Une demi-rotation, soit 29,5 jours, représente une lunaison complète.',
        },
        {
          id: 'lune-2',
          prompt: 'Après combien de temps un affichage à 59 dents a-t-il un jour d’écart ?',
          choices: ['Environ un an', 'Environ 2 ans et 7 mois', 'Environ 122 ans', 'Jamais'],
          answer: 1,
          explanation: '1 / 0,0306 ≈ 32,7 lunaisons ≈ 966 jours.',
        },
      ],
    },
    {
      id: 'repetition-minutes',
      kind: 'lecon',
      title: 'Répétition minutes',
      summary: 'Faire sonner l’heure à la demande.',
      blocks: [
        {
          kind: 'p',
          text: 'Une **répétition minutes** sonne l’heure à la demande : un **verrou** (ou poussoir) arme un ressort propre à la sonnerie. En se détendant, ce ressort fait passer des **crémaillères** devant des **marteaux** qui frappent des **timbres** (lames d’acier enroulées autour du mouvement).',
        },
        {
          kind: 'list',
          items: [
            'les **heures**, en coups graves ;',
            'les **quarts**, en doubles coups sur les deux timbres ;',
            'les **minutes** écoulées depuis le dernier quart, en coups aigus.',
          ],
        },
        {
          kind: 'p',
          text: 'Le nombre de coups est lu sur des **limaçons**, cames à gradins dont chaque marche correspond à une heure, un quart ou une minute. Le bras de la crémaillère tombe sur le limaçon, et la profondeur de sa chute détermine le nombre de dents qui passeront devant le marteau.',
        },
        {
          kind: 'p',
          text: 'Un **régulateur** (à ancre ou à volant centrifuge) fixe la cadence des coups. Le **tout-ou-rien** empêche la sonnerie de partir si le verrou n’a pas été armé complètement : la montre sonne l’heure entière ou rien du tout.',
        },
        {
          kind: 'note',
          tone: 'principe',
          title: 'Exemple',
          text: 'À 10 h 49, la montre sonne 10 coups graves, 3 doubles coups (trois quarts = 45 min), puis 4 coups aigus.',
        },
      ],
      keyPoints: [
        'Heures en grave, quarts en double coup, minutes en aigu.',
        'Les limaçons programment le nombre de coups, lu par les crémaillères.',
        'Le régulateur fixe la cadence ; le tout-ou-rien évite une sonnerie fausse.',
      ],
      references: ['daniels-1981', 'saunier-1887'],
      links: [{ kind: 'musee', recordId: 'patek-graves-supercomplication', label: 'Musée : la Supercomplication Graves' }],
      exercise: [
        {
          id: 'rep-1',
          prompt: 'Qu’entendez-vous à 7 h 38 ?',
          choices: [
            '7 graves, 2 doubles, 8 aigus',
            '7 graves, 38 aigus',
            '7 graves, 3 doubles, 8 aigus',
            '38 aigus, 7 graves',
          ],
          answer: 0,
          explanation: '38 min = 2 quarts (30 min) + 8 minutes : 7 coups graves, 2 doubles coups, 8 coups aigus.',
        },
        {
          id: 'rep-2',
          prompt: 'À quoi sert le tout-ou-rien ?',
          choices: [
            'À régler le volume',
            'À empêcher la sonnerie si le verrou n’a pas été armé jusqu’au bout',
            'À sonner toutes les heures',
            'À arrêter la montre pendant la sonnerie',
          ],
          answer: 1,
          explanation: 'Une course incomplète du verrou donnerait un nombre de coups faux : le tout-ou-rien bloque alors la sonnerie.',
        },
      ],
    },
    {
      id: 'tourbillon',
      kind: 'lecon',
      title: 'Tourbillon',
      summary: 'Faire tourner l’échappement pour moyenner les erreurs de position.',
      blocks: [
        {
          kind: 'p',
          text: 'Abraham-Louis Breguet obtient en 1801 un brevet pour son **régulateur à tourbillon**. L’échappement et le balancier-spiral sont montés dans une **cage** qui tourne sur elle-même. Le brevet décrit une rotation par minute, mais une bonne partie des tourbillons vendus par Breguet tournaient en quatre ou six minutes. Le pignon d’échappement roule sur une **roue fixe** : la cage est entraînée par la roue de seconde, et la roue d’échappement tourne parce que la cage l’entraîne autour de la roue fixe.',
        },
        {
          kind: 'figure',
          figure: 'tourbillon',
          caption: 'La cage tourne : le balourd du balancier prend successivement toutes les orientations (animation de principe).',
        },
        {
          kind: 'p',
          text: 'Dans une montre de poche portée verticalement, un balourd du balancier produit une erreur qui dépend de son orientation. En faisant tourner l’ensemble, le tourbillon fait passer ce balourd par toutes les orientations : les avances et les retards se compensent sur un tour de cage.',
        },
        {
          kind: 'note',
          tone: 'principe',
          title: 'Limites',
          text: 'Le tourbillon n’a aucun effet à plat, puisque le balourd n’y agit pas. Sa cage ajoute de l’inertie et consomme de l’énergie. Dans une montre-bracelet, qui change sans cesse de position, son intérêt chronométrique est discuté ; il reste une démonstration de savoir-faire.',
        },
        {
          kind: 'p',
          text: 'Le **karrusel**, breveté par Bahne Bonniksen à la fin du XIXᵉ siècle, poursuit le même but avec une cage entraînée différemment et tournant beaucoup plus lentement.',
        },
      ],
      keyPoints: [
        'Brevet de Breguet en 1801 : échappement et balancier dans une cage tournante.',
        'La rotation moyenne les erreurs du balourd en positions verticales.',
        'Aucun effet à plat ; inertie et consommation d’énergie supplémentaires.',
      ],
      references: ['daniels-1981', 'reymondin-1998'],
      links: [{ kind: 'chronique', investigationId: 'tourbillon', label: 'Enquête : l’invention du tourbillon' }],
      exercise: [
        {
          id: 'tourb-1',
          prompt: 'Dans quelle position le tourbillon n’apporte-t-il rien ?',
          choices: ['Couronne en haut', 'Cadran haut (à plat)', 'Couronne à gauche', 'Couronne en bas'],
          answer: 1,
          explanation: 'À plat, l’axe du balancier est vertical : le balourd n’exerce aucun couple, il n’y a rien à compenser.',
        },
        {
          id: 'tourb-2',
          prompt: 'Comment la roue d’échappement d’un tourbillon est-elle entraînée ?',
          choices: [
            'Directement par le barillet',
            'Son pignon roule sur une roue fixe pendant que la cage tourne',
            'Par un ressort séparé',
            'Par le balancier',
          ],
          answer: 1,
          explanation: 'La cage, menée par le rouage, emporte la roue d’échappement dont le pignon engrène avec une roue fixe.',
        },
      ],
    },
    {
      id: 'cas-sonnerie',
      kind: 'cas',
      title: 'Cas pratique : écouter et lire',
      summary: 'Décoder une sonnerie et évaluer la dérive d’une lune.',
      blocks: [
        {
          kind: 'p',
          text: 'Une répétition minutes et une phase de lune à 59 dents arrivent à l’atelier. La première sonne de façon incohérente ; la seconde n’a pas été réglée depuis plusieurs années. Raisonnez sur chacune à partir du fonctionnement des mécanismes.',
        },
        {
          kind: 'note',
          tone: 'fiction',
          text: 'Situations inventées pour l’exercice.',
        },
      ],
      keyPoints: [
        'Le nombre de coups vient des limaçons : une erreur constante désigne un limaçon ou sa crémaillère.',
        'La lune à 59 dents dérive d’un jour en environ 2 ans et 7 mois.',
      ],
      references: ['daniels-1981'],
      exercise: [
        {
          id: 'cas-son-1',
          prompt: 'La montre sonne toujours un quart de moins que l’heure réelle, quelle que soit l’heure. Pièce suspecte ?',
          choices: ['Le limaçon ou la crémaillère des quarts', 'Le régulateur', 'Le timbre aigu', 'Le ressort-moteur'],
          answer: 0,
          explanation: 'Une erreur constante sur les quarts désigne la lecture des quarts : leur limaçon, mal positionné, ou leur crémaillère.',
        },
        {
          id: 'cas-son-2',
          prompt: 'La sonnerie est correcte mais anormalement rapide. Organe en cause ?',
          choices: ['Le régulateur de sonnerie', 'Le limaçon des heures', 'Le tout-ou-rien', 'Le verrou'],
          answer: 0,
          explanation: 'C’est le régulateur qui freine le déroulement et fixe la cadence des coups.',
        },
        {
          id: 'cas-son-3',
          prompt: 'La lune (59 dents) a été réglée il y a 5 ans et 3 mois, sans correction. Écart ?',
          choices: ['Environ un demi-jour', 'Environ deux jours', 'Environ cinq jours', 'Aucun'],
          answer: 1,
          explanation: '5 ans 3 mois ≈ 1 917 jours ≈ 65 lunaisons ; 65 × 0,0306 ≈ 2 jours.',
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
          id: 'eval-comp-1',
          prompt: 'Quelle pièce commande les fonctions d’un chronographe traditionnel ?',
          choices: ['La roue à colonnes', 'Le limaçon', 'La came des mois', 'La cage'],
          answer: 0,
          explanation: 'La roue à colonnes, avancée d’un cran à chaque pression, commande les leviers.',
        },
        {
          id: 'eval-comp-2',
          prompt: 'Les minutes d’une répétition minutes sonnent :',
          choices: ['en grave', 'en double coup', 'en aigu', 'en silence'],
          answer: 2,
          explanation: 'Heures graves, quarts doubles, minutes aiguës.',
        },
        {
          id: 'eval-comp-3',
          prompt: 'En quelle année Breguet obtient-il son brevet du tourbillon ?',
          choices: ['1761', '1801', '1844', '1892'],
          answer: 1,
          explanation: 'Le brevet du régulateur à tourbillon date de l’an IX, soit 1801.',
        },
      ],
    },
    {
      level: 2,
      title: 'Expliquer',
      questions: [
        {
          id: 'eval-comp-4',
          prompt: 'Quel quantième ne demande qu’une correction par an ?',
          choices: ['Simple', 'Annuel', 'Perpétuel', 'Séculaire'],
          answer: 1,
          explanation: 'L’annuel connaît les mois de 30 et 31 jours ; seul février demande une correction.',
        },
        {
          id: 'eval-comp-5',
          prompt: 'Pourquoi le retour en vol est-il utile ?',
          choices: [
            'Il remet à zéro et relance le chronographe en une seule pression',
            'Il arrête la montre',
            'Il double la réserve de marche',
            'Il corrige la date',
          ],
          answer: 0,
          explanation: 'Conçu pour l’aviation, il permet d’enchaîner des mesures sans arrêt, remise à zéro et départ séparés.',
        },
        {
          id: 'eval-comp-6',
          prompt: 'Pourquoi l’intérêt chronométrique du tourbillon est-il discuté dans une montre-bracelet ?',
          choices: [
            'Parce qu’une montre-bracelet change constamment de position et passe du temps à plat',
            'Parce que le tourbillon y est interdit',
            'Parce qu’il n’y a pas de balourd dans une montre-bracelet',
            'Parce qu’il fait reculer la montre',
          ],
          answer: 0,
          explanation: 'Le tourbillon compense les erreurs d’une position verticale prolongée, situation typique d’une montre de poche.',
        },
      ],
    },
    {
      level: 3,
      title: 'Raisonner',
      questions: [
        {
          id: 'eval-comp-7',
          prompt: 'Qu’entendez-vous à 12 h 14 ?',
          choices: ['12 graves, 14 aigus', '12 graves, 1 double, 14 aigus', '12 graves, 0 double, 14 aigus — soit 12 graves et 14 aigus', '1 grave, 14 aigus'],
          answer: 2,
          explanation: '14 minutes ne font aucun quart complet : 12 coups graves, pas de double coup, 14 coups aigus.',
        },
        {
          id: 'eval-comp-8',
          prompt: 'Un client veut corriger la date de son quantième instantané à 23 h 30. Que lui conseiller ?',
          choices: [
            'C’est le meilleur moment',
            'Éviter : le mécanisme de saut est armé autour de minuit, une correction peut l’endommager',
            'Retirer la pile',
            'Corriger à l’envers',
          ],
          answer: 1,
          explanation: 'Les notices indiquent une plage interdite autour de minuit, quand le mécanisme de saut est engagé.',
        },
        {
          id: 'eval-comp-9',
          prompt: 'Un affichage de lune donne 29,53 jours par lunaison. Combien de temps pour un jour d’écart ?',
          choices: ['Environ 2,6 ans', 'Environ 26 ans', 'Environ 135 ans', 'Environ 1 000 ans'],
          answer: 2,
          explanation: 'Écart : 29,5306 − 29,53 = 0,0006 j/lunaison ; 1/0,0006 ≈ 1 667 lunaisons ≈ 135 ans.',
        },
      ],
    },
  ],
}
