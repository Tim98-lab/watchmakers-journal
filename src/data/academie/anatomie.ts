import type { Parcours } from '../../types/content'

const U = 'unitas-6497'

/** Parcours I — Anatomie horlogère. */
export const ANATOMIE: Parcours = {
  id: 'anatomie',
  numeral: 'I',
  title: 'Anatomie horlogère',
  summary: 'Les organes d’un mouvement mécanique, leur rôle et leur agencement.',
  intro:
    'Un mouvement mécanique se lit comme une chaîne : une réserve d’énergie, une transmission, un distributeur et un oscillateur, plus les mécanismes qui permettent de remonter la montre et d’afficher l’heure. Ce parcours décrit chaque organe et sa place dans le bâti, en s’appuyant sur le Unitas 6497 étudié dans l’Atelier.',
  lessons: [
    {
      id: 'bati',
      kind: 'lecon',
      title: 'Platine, ponts et coqs',
      summary: 'Le bâti qui porte et positionne tous les mobiles.',
      blocks: [
        {
          kind: 'p',
          text: 'La **platine** est la pièce de base du mouvement. Elle porte, d’un côté, le cadran et la minuterie (**côté cadran**) et, de l’autre, les **ponts** qui maintiennent les mobiles (**côté ponts**). Chaque mobile tourne entre deux paliers : l’un dans la platine, l’autre dans un pont.',
        },
        {
          kind: 'p',
          text: 'Un pont est fixé par au moins deux vis et positionné par des **pieds** chassés qui garantissent l’entraxe des mobiles au remontage. Un **coq** n’est tenu que d’un côté, par une seule vis : c’est la forme traditionnelle du support de balancier, dégagée pour laisser voir l’oscillateur.',
        },
        {
          kind: 'h',
          text: 'Le calibre et sa mesure',
        },
        {
          kind: 'p',
          text: 'Le diamètre d’un mouvement s’exprime encore en **lignes** (‴), ancienne unité française valant environ 2,256 mm. Le 6497 est un calibre de 16½ lignes, soit 36,60 mm selon la communication technique ETA.',
        },
        {
          kind: 'h',
          text: 'Les pierres',
        },
        {
          kind: 'p',
          text: 'Les paliers des mobiles rapides sont des **pierres** : des rubis synthétiques (corindon) percés, dont la dureté et le poli réduisent le frottement et l’usure des pivots. On distingue les pierres à trou, souvent **olivées** pour retenir l’huile, et les **contre-pivots** qui limitent le jeu axial du balancier. Le 6497 compte 17 rubis.',
        },
        {
          kind: 'note',
          tone: 'principe',
          title: 'Lépine et savonnette',
          text: 'Un même calibre peut exister en deux dispositions : **Lépine**, petite seconde à 90° de la tige de remontoir, pour les boîtes ouvertes ; **savonnette**, petite seconde à l’opposé de la tige, pour les boîtes à couvercle. Le 6497 est la version Lépine (petite seconde à 9 h), le 6498 la version savonnette.',
        },
        {
          kind: 'facts',
          items: [
            { term: 'Unitas 6497-1', text: '16½‴ (Ø 36,60 mm), hauteur 4,50 mm, 17 rubis' },
            { term: 'Ponts', text: 'Barillet, rouage, ancre, balancier' },
          ],
        },
      ],
      keyPoints: [
        'La platine porte les paliers côté cadran ; les ponts portent les paliers côté ponts.',
        'Un pont est positionné par des pieds : l’entraxe des engrenages en dépend.',
        'Les pierres réduisent frottement et usure ; les olivures retiennent l’huile.',
        'Lépine et savonnette diffèrent par la position de la petite seconde par rapport à la tige.',
      ],
      references: ['ct-6497-1', 'saunier-1887', 'reymondin-1998'],
      links: [
        { kind: 'piece', calibreId: U, componentId: 'platine', label: 'Platine du 6497' },
        { kind: 'piece', calibreId: U, componentId: 'pont-rouage', label: 'Pont de rouage du 6497' },
      ],
      exercise: [
        {
          id: 'bati-1',
          prompt: 'Quelle pièce garantit qu’un pont reprend exactement sa position au remontage ?',
          choices: ['Les vis de pont', 'Les pieds chassés dans le pont ou la platine', 'Les pierres', 'Le contre-pivot'],
          answer: 1,
          explanation:
            'Les vis serrent le pont, mais ce sont les pieds qui le positionnent : un pont mal positionné fausse l’entraxe et donc l’engrènement.',
        },
        {
          id: 'bati-2',
          prompt: 'Un calibre de 16½ lignes mesure environ :',
          choices: ['16,5 mm', '26,4 mm', '36,6 mm', '42,0 mm'],
          answer: 2,
          explanation: '16,5 × 2,256 mm ≈ 37,2 mm ; la cote exacte donnée par ETA pour le 6497-1 est 36,60 mm, la ligne servant de désignation.',
        },
      ],
    },
    {
      id: 'organe-moteur',
      kind: 'lecon',
      title: 'Organe moteur : barillet et ressort',
      summary: 'Où l’énergie est stockée, et comment elle est restituée.',
      blocks: [
        {
          kind: 'p',
          text: 'L’énergie de la montre est stockée dans le **ressort-moteur**, une lame spirale enroulée dans le **barillet**. Son extrémité intérieure s’accroche à l’**arbre de barillet**, son extrémité extérieure à la paroi du tambour. Remonter la montre, c’est faire tourner l’arbre pour enrouler le ressort autour de lui.',
        },
        {
          kind: 'p',
          text: 'Dans un **barillet tournant**, le tambour est denté : en se détendant, le ressort fait tourner le tambour, qui entraîne le pignon de la roue de centre. Pendant ce temps, l’arbre reste immobile, retenu par le **rochet** et le **cliquet** qui empêchent le ressort de se dérouler à l’envers.',
        },
        {
          kind: 'figure',
          figure: 'couple-barillet',
          caption: 'Allure du couple fourni par un ressort au fil de son développement (courbe qualitative, sans valeurs).',
        },
        {
          kind: 'p',
          text: 'Le couple du ressort n’est pas constant : il est maximal ressort armé et décroît à mesure qu’il se détend. On n’utilise donc que la partie centrale de la courbe. Les montres anciennes et les chronomètres de marine égalisaient ce couple par une **fusée** (poulie conique reliée au barillet par une chaîne) ; les montres modernes comptent sur des ressorts en alliage dont le couple varie moins.',
        },
        {
          kind: 'p',
          text: 'La **réserve de marche** dépend du nombre de tours utiles du ressort et du rapport entre le barillet et la roue de centre. Elle est de 46 heures pour le 6497-1.',
        },
        {
          kind: 'note',
          tone: 'attention',
          title: 'Au démontage',
          text: 'Toujours désarmer le ressort, en retenant le cliquet, avant de déposer une pièce du rouage. La communication technique ETA du 6497-2 précise en outre que le barillet ne se lave pas : très encrassé, il se remplace par une fourniture d’origine prélubrifiée.',
        },
      ],
      keyPoints: [
        'Le ressort est armé par l’arbre et restitue son énergie par le tambour denté.',
        'Le rochet et le cliquet retiennent l’arbre pendant que le tambour tourne.',
        'Le couple décroît au fil du développement : seule la zone centrale est exploitée.',
        'Désarmer avant tout démontage ; ne pas laver un barillet prélubrifié.',
      ],
      references: ['ct-6497-1', 'ct-6497-2', 'saunier-1887'],
      links: [
        { kind: 'piece', calibreId: U, componentId: 'barillet', label: 'Barillet complet du 6497' },
        { kind: 'piece', calibreId: U, componentId: 'cliquet', label: 'Cliquet du 6497' },
      ],
      exercise: [
        {
          id: 'moteur-1',
          prompt: 'Pendant la marche d’une montre à barillet tournant, quelle pièce reste immobile ?',
          choices: ['Le tambour de barillet', 'L’arbre de barillet', 'La roue de centre', 'Le ressort'],
          answer: 1,
          explanation:
            'L’arbre est retenu par le rochet et le cliquet ; c’est le tambour, entraîné par l’extrémité extérieure du ressort, qui tourne et mène le rouage.',
        },
        {
          id: 'moteur-2',
          prompt: 'Quel est le rôle historique de la fusée ?',
          choices: [
            'Augmenter la réserve de marche',
            'Égaliser le couple transmis au rouage',
            'Empêcher le ressort de casser',
            'Permettre le remontage dans les deux sens',
          ],
          answer: 1,
          explanation:
            'Le rayon variable de la fusée compense la décroissance du couple du ressort : la chaîne agit sur un petit rayon quand le ressort est armé, sur un grand rayon quand il est détendu.',
        },
      ],
    },
    {
      id: 'rouage',
      kind: 'lecon',
      title: 'Rouage de finissage',
      summary: 'La transmission du barillet à l’échappement.',
      blocks: [
        {
          kind: 'p',
          text: 'Le **rouage de finissage** relie le barillet à l’échappement. Chaque **mobile** associe une roue et un pignon sur le même axe : la roue d’un mobile mène le pignon du suivant. À chaque étage, la vitesse est multipliée et le couple divisé dans le même rapport, aux pertes près.',
        },
        {
          kind: 'p',
          text: 'Dans le 6497, l’ordre est : barillet, **roue de centre**, **roue moyenne**, **roue de seconde**, **roue d’échappement**. La roue de centre fait un tour par heure ; la roue de seconde, un tour par minute, et porte l’aiguille de la petite seconde.',
        },
        {
          kind: 'figure',
          figure: 'rouage',
          caption: 'Schéma d’un rouage de finissage et calcul des rapports (nombres de dents choisis pour l’exemple).',
        },
        {
          kind: 'formula',
          expr: 'i = Z / z',
          where: ['i : rapport de l’étage', 'Z : dents de la roue menante', 'z : ailes du pignon mené'],
        },
        {
          kind: 'p',
          text: 'Le rapport total est le produit des rapports de chaque étage. Exemple : avec une roue de centre de 80 dents menant un pignon de 10, puis une roue moyenne de 75 dents menant un pignon de 10, la roue de seconde tourne 8 × 7,5 = 60 fois plus vite que la roue de centre : un tour par minute.',
        },
        {
          kind: 'note',
          tone: 'pedagogique',
          text: 'Les nombres de dents de cette leçon illustrent la méthode ; ce ne sont pas ceux d’un calibre particulier.',
        },
      ],
      keyPoints: [
        'Un mobile = une roue et un pignon solidaires ; la roue mène le pignon suivant.',
        'Chaque étage multiplie la vitesse et divise le couple par le même rapport.',
        'Rapport total = produit des rapports d’étage.',
        'Roue de centre : 1 tour/heure ; roue de seconde : 1 tour/minute.',
      ],
      references: ['saunier-1887', 'reymondin-1998', 'ct-6497-1'],
      links: [
        { kind: 'piece', calibreId: U, componentId: 'roue-centre', label: 'Roue de centre du 6497' },
        { kind: 'piece', calibreId: U, componentId: 'roue-seconde', label: 'Roue de seconde du 6497' },
      ],
      exercise: [
        {
          id: 'rouage-1',
          prompt: 'Une roue de 72 dents mène un pignon de 8 ailes. Le pignon tourne :',
          choices: ['8 fois plus vite', '9 fois plus vite', '9 fois moins vite', 'À la même vitesse'],
          answer: 1,
          explanation: '72 / 8 = 9 : le pignon fait neuf tours pour un tour de la roue, avec un couple neuf fois plus faible (aux pertes près).',
        },
        {
          id: 'rouage-2',
          prompt: 'Pourquoi le couple disponible à l’échappement est-il très faible ?',
          choices: [
            'Parce que le ressort est faible',
            'Parce que le rapport total du rouage divise le couple du barillet',
            'Parce que les pierres freinent le rouage',
            'Parce que l’échappement est éloigné du barillet',
          ],
          answer: 1,
          explanation:
            'Le rouage multiplie la vitesse par un rapport de plusieurs milliers entre barillet et échappement : le couple est divisé d’autant, et réduit encore par les pertes de chaque engrenage.',
        },
      ],
    },
    {
      id: 'echappement',
      kind: 'lecon',
      title: 'L’échappement',
      summary: 'Le distributeur qui entretient l’oscillateur et compte ses alternances.',
      blocks: [
        {
          kind: 'p',
          text: 'L’**échappement** remplit deux fonctions. Il **entretient** l’oscillateur en lui restituant, à chaque alternance, l’énergie perdue par frottement ; et il **compte** les alternances en libérant le rouage d’un pas à la fois. Sans lui, le rouage se déroulerait d’un trait.',
        },
        {
          kind: 'p',
          text: 'Les échappements se classent selon leur rapport à l’oscillateur : **à recul** (échappement à verge, où la roue recule à chaque oscillation), **à repos frottant** (cylindre, où une pièce frotte contre l’axe pendant le repos) et **libres**, où l’oscillateur n’est en contact avec l’échappement que pendant une petite partie de son arc. L’**échappement à ancre suisse** est un échappement libre.',
        },
        {
          kind: 'h',
          text: 'Les pièces de l’ancre suisse',
        },
        {
          kind: 'list',
          items: [
            '**Roue d’échappement**, généralement de 15 dents, à dents « en massue » qui portent une partie du plan d’impulsion.',
            '**Ancre**, avec ses deux **palettes** en rubis (entrée et sortie), sa **fourchette** et son **dard**.',
            '**Plateau double**, sur l’axe de balancier : le grand plateau porte la **cheville** (ellipse) qui entre dans la fourchette, le petit plateau coopère avec le dard pour la sécurité.',
            '**Limiteurs** (goupilles ou butées) qui bornent la course de l’ancre.',
          ],
        },
        {
          kind: 'figure',
          figure: 'echappement-ancre',
          caption: 'Les phases de l’échappement à ancre (schéma de principe, proportions non respectées).',
        },
        {
          kind: 'p',
          text: 'Le fonctionnement détaillé (dégagement, impulsion, chute, repos, tirage) est l’objet du parcours Régulation.',
        },
      ],
      keyPoints: [
        'Deux fonctions : entretenir l’oscillateur et compter ses alternances.',
        'L’ancre suisse est un échappement libre : le balancier oscille librement la plus grande partie de son arc.',
        'Roue d’échappement, ancre (palettes, fourchette, dard), plateau double (cheville, petit plateau).',
      ],
      references: ['saunier-1887', 'reymondin-1998', 'daniels-1981'],
      links: [
        { kind: 'piece', calibreId: U, componentId: 'roue-echappement', label: 'Roue d’échappement du 6497' },
        { kind: 'piece', calibreId: U, componentId: 'ancre', label: 'Ancre du 6497' },
        { kind: 'piece', calibreId: U, componentId: 'plateau-double', label: 'Plateau double du 6497' },
      ],
      exercise: [
        {
          id: 'echap-1',
          prompt: 'Qu’est-ce qui caractérise un échappement libre ?',
          choices: [
            'Il n’a pas besoin de lubrification',
            'L’oscillateur n’est en contact avec l’échappement que sur une petite partie de son arc',
            'La roue d’échappement tourne en continu',
            'Il ne comporte pas de roue d’échappement',
          ],
          answer: 1,
          explanation:
            'Hors de l’arc de levée, le balancier oscille sans contact : c’est ce qui rend l’échappement libre moins perturbateur pour l’isochronisme.',
        },
        {
          id: 'echap-2',
          prompt: 'Quelle pièce transmet l’impulsion de l’ancre au balancier ?',
          choices: ['Le dard', 'Le petit plateau', 'La cheville du grand plateau', 'Le limiteur'],
          answer: 2,
          explanation: 'La fourchette de l’ancre pousse la cheville (ellipse) fixée sur le grand plateau. Le dard et le petit plateau assurent la sécurité.',
        },
      ],
    },
    {
      id: 'organe-reglant',
      kind: 'lecon',
      title: 'Organe réglant : le balancier-spiral',
      summary: 'L’oscillateur qui donne à la montre sa base de temps.',
      blocks: [
        {
          kind: 'p',
          text: 'Le **balancier** est un volant d’inertie ; le **spiral**, un ressort plat dont l’extrémité intérieure est fixée à l’axe par une **virole** et l’extrémité extérieure au **piton**. Écarté de sa position d’équilibre, le balancier y est ramené par le spiral, la dépasse, et oscille.',
        },
        {
          kind: 'formula',
          expr: 'T = 2π · √(I / C)',
          where: ['T : période d’oscillation (s)', 'I : moment d’inertie du balancier (kg·m²)', 'C : couple de rappel du spiral par radian (N·m/rad)'],
        },
        {
          kind: 'p',
          text: 'La période ne dépend que de l’inertie du balancier et de la raideur du spiral. Un balancier plus lourd ou plus grand ralentit la montre ; un spiral plus raide l’accélère. La fréquence se donne en **alternances par heure** (A/h) : une alternance est une demi-oscillation. Le 6497-1 bat à 18 000 A/h, soit 2,5 Hz : une période de 0,4 s.',
        },
        {
          kind: 'figure',
          figure: 'balancier-amplitude',
          caption: 'Oscillation du balancier : amplitude et arc de levée (animation de principe).',
        },
        {
          kind: 'p',
          text: 'La **raquette** règle la marche : ses goupilles encadrent la dernière spire et en modifient la longueur active. Rapprochée du piton, elle allonge la partie active du spiral, qui devient plus souple : la montre retarde. Le **porte-piton** mobile, lui, déplace le point d’attache pour corriger le **repère**.',
        },
      ],
      keyPoints: [
        'T = 2π√(I/C) : la période dépend de l’inertie du balancier et de la raideur du spiral.',
        'Une alternance est une demi-oscillation ; 18 000 A/h = 2,5 Hz.',
        'La raquette agit sur la marche, le porte-piton sur le repère.',
      ],
      references: ['reymondin-1998', 'ct-6497-1', 'saunier-1887'],
      links: [
        { kind: 'piece', calibreId: U, componentId: 'balancier', label: 'Balancier du 6497' },
        { kind: 'piece', calibreId: U, componentId: 'raquette', label: 'Raquette du 6497' },
        { kind: 'piece', calibreId: U, componentId: 'porte-piton', label: 'Porte-piton du 6497' },
      ],
      exercise: [
        {
          id: 'reglant-1',
          prompt: 'Une montre bat à 28 800 A/h. Sa fréquence est de :',
          choices: ['2,5 Hz', '3 Hz', '4 Hz', '8 Hz'],
          answer: 2,
          explanation: '28 800 alternances par heure = 8 alternances par seconde = 4 oscillations complètes par seconde, soit 4 Hz.',
        },
        {
          id: 'reglant-2',
          prompt: 'On allonge la partie active du spiral en déplaçant la raquette. La montre :',
          choices: ['avance', 'retarde', 'ne change pas de marche', 'change de repère seulement'],
          answer: 1,
          explanation: 'Un spiral plus long est plus souple : le couple de rappel C diminue, la période augmente, la montre retarde.',
        },
      ],
    },
    {
      id: 'remontoir-minuterie',
      kind: 'lecon',
      title: 'Minuterie, remontoir et mise à l’heure',
      summary: 'Les mécanismes de commande par la tige et l’affichage des heures.',
      blocks: [
        {
          kind: 'p',
          text: 'Tige poussée, la couronne remonte la montre : la **tige de remontoir** entraîne le **pignon coulant**, qui mène le **pignon de remontoir**, puis la **roue de couronne** et le **rochet** fixé sur l’arbre de barillet. Les dentures frontales du pignon coulant et du pignon de remontoir sont inclinées (**denture Breguet**) : dans le mauvais sens, elles glissent l’une sur l’autre au lieu d’entraîner.',
        },
        {
          kind: 'p',
          text: 'Tige tirée, la **tirette** pivote, retenue par son **sautoir**, et fait basculer la **bascule** qui pousse le pignon coulant vers le **renvoi**. La couronne entraîne alors la minuterie et les aiguilles.',
        },
        {
          kind: 'h',
          text: 'La minuterie',
        },
        {
          kind: 'p',
          text: 'La **chaussée**, emmanchée à friction sur l’axe de la roue de centre, porte l’aiguille des minutes. Elle mène la **roue de minuterie**, dont le pignon mène la **roue des heures** : le rapport total est de 12. La friction de la chaussée permet de tourner les aiguilles sans entraîner le rouage.',
        },
        {
          kind: 'formula',
          expr: '(30 / 10) × (32 / 8) = 3 × 4 = 12',
          where: ['Exemple de minuterie : chaussée de 10, roue de minuterie de 30, pignon de minuterie de 8, roue des heures de 32'],
        },
        {
          kind: 'note',
          tone: 'attention',
          text: 'Sur le 6497, la vis de la roue de couronne a un pas à gauche : elle se dévisse dans le sens horaire (CT 6497-1).',
        },
      ],
      keyPoints: [
        'Remontage : tige, pignon coulant, pignon de remontoir, roue de couronne, rochet.',
        'La denture Breguet rend le remontage unidirectionnel.',
        'Mise à l’heure : la tirette fait basculer le pignon coulant vers le renvoi.',
        'Minuterie : rapport 12 entre la chaussée et la roue des heures ; friction de la chaussée.',
      ],
      references: ['ct-6497-1', 'saunier-1887'],
      links: [
        { kind: 'piece', calibreId: U, componentId: 'pignon-coulant', label: 'Pignon coulant du 6497' },
        { kind: 'piece', calibreId: U, componentId: 'tirette', label: 'Tirette du 6497' },
        { kind: 'piece', calibreId: U, componentId: 'chaussee', label: 'Chaussée entraîneuse du 6497' },
      ],
      exercise: [
        {
          id: 'remontoir-1',
          prompt: 'Pourquoi peut-on tourner les aiguilles sans faire tourner le rouage ?',
          choices: [
            'Parce que le rouage est bloqué par le cliquet',
            'Parce que la chaussée est montée à friction sur l’axe de la roue de centre',
            'Parce que le renvoi débraye le barillet',
            'Parce que la roue des heures est folle',
          ],
          answer: 1,
          explanation: 'La chaussée glisse sur l’axe de la roue de centre lors de la mise à l’heure, tout en l’entraînant normalement en marche.',
        },
        {
          id: 'remontoir-2',
          prompt: 'Quel rapport doit avoir la minuterie entre l’aiguille des minutes et celle des heures ?',
          choices: ['6', '10', '12', '60'],
          answer: 2,
          explanation: 'L’aiguille des heures fait un tour en 12 heures, celle des minutes un tour par heure : le rapport est 12.',
        },
      ],
    },
    {
      id: 'cas-lire-mouvement',
      kind: 'cas',
      title: 'Cas pratique : lire un mouvement',
      summary: 'Reconnaître les organes du 6497 et suivre le chemin de l’énergie.',
      blocks: [
        {
          kind: 'p',
          text: 'Ouvrez le Unitas 6497 dans l’Atelier, vue 3D. Sélectionnez les pièces une à une et rattachez chacune à son organe : moteur, rouage, échappement, réglant, remontoir, mise à l’heure ou minuterie.',
        },
        {
          kind: 'figure',
          figure: 'organes',
          caption: 'Chemin de l’énergie dans un mouvement à remontage manuel.',
        },
        {
          kind: 'p',
          text: 'Suivez ensuite l’énergie depuis la couronne jusqu’au balancier, puis répondez aux questions.',
        },
      ],
      keyPoints: [
        'Remontage → barillet → rouage → échappement → balancier-spiral.',
        'La minuterie est menée par la roue de centre, hors du chemin principal de l’énergie.',
      ],
      references: ['ct-6497-1'],
      links: [{ kind: 'piece', calibreId: U, componentId: 'barillet', label: 'Ouvrir le 6497 dans l’Atelier' }],
      exercise: [
        {
          id: 'lire-1',
          prompt: 'À quel organe appartient le renvoi ?',
          choices: ['Au rouage de finissage', 'À la mise à l’heure', 'À l’échappement', 'À l’organe moteur'],
          answer: 1,
          explanation: 'Le renvoi relie le pignon coulant à la minuterie lorsque la tige est tirée : c’est une pièce de mise à l’heure.',
        },
        {
          id: 'lire-2',
          prompt: 'Quel mobile, entre le barillet et l’échappement, porte la petite seconde du 6497 ?',
          choices: ['La roue de centre', 'La roue moyenne', 'La roue de seconde', 'La roue d’échappement'],
          answer: 2,
          explanation: 'La roue de seconde fait un tour par minute ; son long pivot côté cadran porte l’aiguille de la petite seconde.',
        },
        {
          id: 'lire-3',
          prompt: 'Que se passe-t-il si l’on remonte la montre alors que le balancier est retiré ?',
          choices: [
            'Le rouage se déroule d’un trait jusqu’à ce que le ressort soit détendu',
            'Le rouage reste arrêté : une palette de l’ancre bloque la roue d’échappement',
            'Le ressort casse',
            'La minuterie tourne seule',
          ],
          answer: 1,
          explanation:
            'Sans balancier, l’ancre reste plaquée contre un limiteur et une palette arrête la roue d’échappement. Basculer l’ancre à la brucelle libère une dent et la renvoie vivement contre l’autre limiteur : c’est un contrôle classique de l’échappement.',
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
          id: 'eval-anat-1',
          prompt: 'Le côté ponts d’un mouvement est :',
          choices: ['le côté du cadran', 'le côté opposé au cadran', 'la tranche du mouvement', 'le côté de la tige'],
          answer: 1,
          explanation: 'Les ponts sont vissés sur la face de la platine opposée au cadran.',
        },
        {
          id: 'eval-anat-2',
          prompt: 'Quelle pièce empêche le ressort de se dérouler par l’arbre ?',
          choices: ['Le sautoir', 'Le cliquet', 'La bascule', 'Le piton'],
          answer: 1,
          explanation: 'Le cliquet, poussé par son ressort, retient le rochet solidaire de l’arbre de barillet.',
        },
        {
          id: 'eval-anat-3',
          prompt: 'Une alternance est :',
          choices: ['une oscillation complète', 'une demi-oscillation', 'un tour de roue d’échappement', 'une seconde'],
          answer: 1,
          explanation: 'Un aller (ou un retour) du balancier : deux alternances forment une oscillation.',
        },
      ],
    },
    {
      level: 2,
      title: 'Expliquer',
      questions: [
        {
          id: 'eval-anat-4',
          prompt: 'Pourquoi le rouage multiplie-t-il la vitesse du barillet jusqu’à l’échappement ?',
          choices: [
            'Pour augmenter le couple à l’échappement',
            'Pour que l’énergie d’un ressort qui tourne lentement soit distribuée en milliers de petites impulsions',
            'Pour réduire le nombre de pierres',
            'Pour que la montre avance',
          ],
          answer: 1,
          explanation:
            'Le barillet fait quelques tours par jour ; l’échappement libère une dent à chaque oscillation. Le rouage adapte ces vitesses, au prix d’une division du couple.',
        },
        {
          id: 'eval-anat-5',
          prompt: 'Un balancier de même spiral mais d’inertie plus grande donne une montre qui :',
          choices: ['avance', 'retarde', 'garde la même marche', 's’arrête'],
          answer: 1,
          explanation: 'T = 2π√(I/C) : la période croît avec l’inertie, la montre retarde.',
        },
        {
          id: 'eval-anat-6',
          prompt: 'Dans quel cas la denture Breguet glisse-t-elle ?',
          choices: [
            'Quand on tourne la couronne dans le sens du dévissage',
            'Quand la tige est en position de mise à l’heure',
            'Quand le ressort est entièrement armé',
            'Quand le cliquet est déposé',
          ],
          answer: 0,
          explanation: 'Dans le sens qui ne remonte pas, les dents inclinées du pignon coulant glissent sur celles du pignon de remontoir.',
        },
      ],
    },
    {
      level: 3,
      title: 'Raisonner',
      questions: [
        {
          id: 'eval-anat-7',
          prompt:
            'Un rouage d’exemple : roue de seconde de 80 dents, pignon d’échappement de 8, roue d’échappement de 15 dents. Combien d’alternances par heure ?',
          choices: ['9 000', '18 000', '21 600', '36 000'],
          answer: 1,
          explanation:
            'La roue d’échappement fait 80/8 = 10 tours/min, soit 600 tours/h. Chaque dent correspond à deux alternances : 600 × 15 × 2 = 18 000 A/h.',
        },
        {
          id: 'eval-anat-8',
          prompt: 'Une montre remontée marche, mais les aiguilles ne bougent pas. Quelle pièce suspecter d’abord ?',
          choices: ['Le ressort-moteur', 'La chaussée (friction insuffisante)', 'Le spiral', 'Le cliquet'],
          answer: 1,
          explanation:
            'Si le rouage tourne mais que l’aiguille des minutes reste fixe, la chaussée ne transmet plus : sa friction sur l’axe de la roue de centre est insuffisante.',
        },
        {
          id: 'eval-anat-9',
          prompt: 'Pourquoi un coq ne convient-il pas aux mobiles du rouage ?',
          choices: [
            'Parce qu’il ne peut pas porter de pierre',
            'Parce que, tenu d’un seul côté, il est moins rigide qu’un pont sous les efforts d’engrènement',
            'Parce qu’il est réservé aux montres de poche',
            'Parce qu’il ne peut pas être démonté',
          ],
          answer: 1,
          explanation:
            'Les mobiles du rouage transmettent un couple ; un pont fixé de part et d’autre garantit mieux l’entraxe. Le balancier, lui, ne transmet pas d’effort d’engrènement.',
        },
      ],
    },
  ],
}
