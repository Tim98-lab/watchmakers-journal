import type { Parcours } from '../../types/content'

const U = 'unitas-6497'

/** Parcours III — Régulation. */
export const REGULATION: Parcours = {
  id: 'regulation',
  numeral: 'III',
  title: 'Régulation',
  summary: 'L’oscillateur et l’échappement : ce qui donne à la montre sa précision.',
  intro:
    'La précision d’une montre se joue entre le balancier-spiral et l’échappement. Ce parcours étudie l’isochronisme, le fonctionnement fin de l’échappement à ancre, les grandeurs mesurées au chronocomparateur, les dispositifs de réglage et l’influence des positions.',
  lessons: [
    {
      id: 'isochronisme',
      kind: 'lecon',
      title: 'Balancier-spiral et isochronisme',
      summary: 'Pourquoi la période devrait être indépendante de l’amplitude, et pourquoi elle ne l’est pas tout à fait.',
      blocks: [
        {
          kind: 'p',
          text: 'Un oscillateur est **isochrone** si sa période ne dépend pas de son amplitude. Le balancier-spiral idéal l’est : le couple de rappel du spiral est proportionnel à l’angle d’écart, et l’oscillation est harmonique.',
        },
        {
          kind: 'formula',
          expr: 'C = E · b · h³ / (12 · L)',
          where: [
            'C : couple de rappel du spiral par radian',
            'E : module d’élasticité de l’alliage',
            'b, h : hauteur et épaisseur de la lame',
            'L : longueur active du spiral',
          ],
        },
        {
          kind: 'p',
          text: 'Les montres réelles s’écartent de cet idéal pour plusieurs raisons : l’échappement agit sur le balancier pendant une partie de chaque alternance ; le spiral ne se développe pas exactement de façon concentrique ; le centre de gravité du balancier n’est pas parfaitement sur l’axe ; la température change l’élasticité du spiral et l’inertie du balancier ; le magnétisme peut coller les spires.',
        },
        {
          kind: 'h',
          text: 'Le théorème d’Airy',
        },
        {
          kind: 'p',
          text: 'George Biddell Airy a montré qu’une impulsion donnée exactement au **point mort** (position d’équilibre) ne modifie pas la période. Une action qui se produit avant ou après le point mort l’avance ou la retarde, et cet effet est d’autant plus marqué que l’amplitude est faible. D’où l’intérêt d’un échappement dont l’action est brève et centrée sur le point mort.',
        },
        {
          kind: 'p',
          text: 'Pour que le spiral se développe de façon concentrique, Abraham-Louis Breguet a relevé sa dernière spire au-dessus du plan du spiral, selon une **courbe terminale** : c’est le spiral Breguet.',
        },
      ],
      keyPoints: [
        'Isochronisme : période indépendante de l’amplitude.',
        'C = E·b·h³/(12·L) : la raideur du spiral dépend de l’alliage et des dimensions de la lame.',
        'Airy : une action au point mort ne change pas la période ; décentrée, elle l’altère, surtout à faible amplitude.',
        'La courbe terminale Breguet favorise un développement concentrique.',
      ],
      references: ['airy-1830', 'reymondin-1998', 'daniels-1981'],
      exercise: [
        {
          id: 'iso-1',
          prompt: 'Selon Airy, une impulsion donnée exactement au point mort :',
          choices: ['avance la montre', 'retarde la montre', 'ne modifie pas la période', 'arrête la montre'],
          answer: 2,
          explanation: 'Une impulsion symétrique autour de la position d’équilibre change l’amplitude sans changer la période.',
        },
        {
          id: 'iso-2',
          prompt: 'On réduit l’épaisseur de la lame du spiral de 10 %. La raideur C :',
          choices: ['baisse de 10 %', 'baisse d’environ 27 %', 'augmente de 10 %', 'ne change pas'],
          answer: 1,
          explanation: '0,9³ ≈ 0,73 : la raideur baisse d’environ 27 %, la montre retarde fortement.',
        },
      ],
    },
    {
      id: 'ancre-suisse',
      kind: 'lecon',
      title: 'L’échappement à ancre suisse',
      summary: 'Dégagement, impulsion, chute, repos et sécurités.',
      blocks: [
        {
          kind: 'p',
          text: 'L’échappement à ancre, imaginé par Thomas Mudge au XVIIIᵉ siècle et devenu en Suisse la norme de la montre mécanique, fonctionne en un cycle de phases qui se répète à chaque alternance.',
        },
        {
          kind: 'figure',
          figure: 'echappement-ancre',
          caption: 'Parcourez les phases : chaque étape met en évidence les pièces actives (schéma de principe).',
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            '**Dégagement** : revenant de son arc supplémentaire, la cheville entre dans la fourchette et fait pivoter l’ancre ; la palette libère la dent qu’elle retenait. Le balancier fournit ici un peu d’énergie.',
            '**Impulsion** : la dent libérée glisse sur le plan incliné de la palette (et la palette sur l’ogive de la dent) ; l’ancre pivote et la fourchette pousse la cheville : le balancier reçoit son énergie.',
            '**Chute** : la dent quitte la palette ; la roue tourne librement d’un petit angle jusqu’à ce qu’une dent tombe sur l’autre palette.',
            '**Repos et tirage** : la dent repose sur la face de repos de la palette. Cette face est inclinée de sorte que la pression de la dent attire l’ancre contre son limiteur : c’est le **tirage**, qui maintient l’ancre en place.',
            '**Arc supplémentaire** : le balancier poursuit sa course librement, sans contact, puis revient.',
          ],
        },
        {
          kind: 'note',
          tone: 'principe',
          title: 'Les sécurités',
          text: 'Pendant l’arc supplémentaire, un choc pourrait faire basculer l’ancre. Le **dard** vient alors buter contre le **petit plateau** et le tirage ramène l’ancre contre son limiteur : la roue reste verrouillée.',
        },
        {
          kind: 'p',
          text: 'L’**angle de levée** est l’angle parcouru par le balancier pendant que la cheville est en prise dans la fourchette. Il est propre à chaque calibre (44° pour le 6497-1) et sert au chronocomparateur pour calculer l’amplitude.',
        },
      ],
      keyPoints: [
        'Cycle : dégagement, impulsion, chute, repos ; puis arc supplémentaire libre.',
        'Le tirage maintient l’ancre contre son limiteur pendant le repos.',
        'Le dard et le petit plateau empêchent le renversement de l’ancre.',
        'L’angle de levée est une donnée du calibre (44° pour le 6497-1).',
      ],
      references: ['reymondin-1998', 'daniels-1981', 'ct-6497-1'],
      links: [
        { kind: 'piece', calibreId: U, componentId: 'ancre', label: 'Ancre du 6497' },
        { kind: 'piece', calibreId: U, componentId: 'plateau-double', label: 'Plateau double du 6497' },
        { kind: 'musee', recordId: 'mudge-queen-charlotte', label: 'La montre à ancre de Thomas Mudge' },
      ],
      exercise: [
        {
          id: 'ancre-1',
          prompt: 'Pendant quelle phase le balancier reçoit-il de l’énergie ?',
          choices: ['Le dégagement', 'L’impulsion', 'La chute', 'Le repos'],
          answer: 1,
          explanation: 'Pendant l’impulsion, la dent pousse la palette et la fourchette pousse la cheville. Au dégagement, au contraire, le balancier dépense un peu d’énergie.',
        },
        {
          id: 'ancre-2',
          prompt: 'Qu’est-ce que le tirage ?',
          choices: [
            'La traction du spiral sur le balancier',
            'L’effet de l’inclinaison des faces de repos, qui plaque l’ancre contre son limiteur',
            'L’arrachement du pivot',
            'La force du ressort de cliquet',
          ],
          answer: 1,
          explanation: 'Les faces de repos sont inclinées pour que la pression de la dent attire la palette vers l’intérieur : l’ancre reste au repos contre son limiteur.',
        },
      ],
    },
    {
      id: 'amplitude-marche-repere',
      kind: 'lecon',
      title: 'Amplitude, marche et repère',
      summary: 'Les trois grandeurs lues au chronocomparateur.',
      blocks: [
        {
          kind: 'facts',
          items: [
            { term: 'Marche', text: 'Avance ou retard sur 24 heures, en secondes par jour (s/j).' },
            { term: 'Amplitude', text: 'Angle maximal d’écart du balancier par rapport à sa position d’équilibre, en degrés.' },
            { term: 'Repère', text: 'Décalage entre la position de repos du balancier et la ligne de centres de l’échappement, mesuré en millisecondes entre « tic » et « tac ».' },
          ],
        },
        {
          kind: 'p',
          text: 'Le chronocomparateur écoute les bruits de l’échappement. Il compare l’intervalle entre battements à celui de la fréquence théorique : la différence donne la **marche**. Il mesure aussi la durée qui sépare le bruit de dégagement de celui de la chute : connaissant l’**angle de levée**, il en déduit l’**amplitude**. Un angle de levée mal saisi donne donc une amplitude affichée fausse.',
        },
        {
          kind: 'formula',
          expr: 't = (T / π) · arcsin(λ / 2A)',
          where: ['t : durée de la levée', 'T : période', 'λ : angle de levée', 'A : amplitude'],
        },
        {
          kind: 'figure',
          figure: 'trace-chrono',
          caption: 'Lire une trace : choisissez un défaut et observez la pente et l’écartement des deux lignes.',
        },
        {
          kind: 'p',
          text: 'Si le balancier au repos n’est pas centré sur l’échappement, une alternance dure plus que l’autre : le chronocomparateur trace deux lignes distinctes. Un repère important rend la montre sensible à l’arrêt à faible amplitude, car l’impulsion devient dissymétrique.',
        },
      ],
      keyPoints: [
        'Marche en s/j ; amplitude en degrés ; repère en millisecondes.',
        'L’amplitude affichée dépend de l’angle de levée saisi.',
        'Pente de la trace = marche ; écart entre les deux lignes = repère.',
      ],
      references: ['reymondin-1998', 'ct-6497-1'],
      links: [
        { kind: 'cas', calibreId: U, scenarioId: 'revision', label: 'Régler une révision au chronocomparateur' },
      ],
      exercise: [
        {
          id: 'amr-1',
          prompt: 'On saisit un angle de levée de 52° au lieu de 44°. L’amplitude affichée sera :',
          choices: ['trop faible', 'trop forte', 'exacte', 'nulle'],
          answer: 1,
          explanation: 'Pour une même durée de levée mesurée, un angle de levée plus grand conduit à calculer une amplitude plus grande.',
        },
        {
          id: 'amr-2',
          prompt: 'La trace montre deux lignes parallèles bien séparées, horizontales. Diagnostic ?',
          choices: ['Marche nulle, repère important', 'Forte avance', 'Amplitude faible', 'Montre arrêtée'],
          answer: 0,
          explanation: 'Horizontale : pas d’avance ni de retard. Deux lignes séparées : tic et tac n’ont pas la même durée, le repère est décalé.',
        },
      ],
    },
    {
      id: 'dispositifs-reglage',
      kind: 'lecon',
      title: 'Dispositifs de réglage',
      summary: 'Raquette, porte-piton et balancier à inertie variable.',
      blocks: [
        {
          kind: 'p',
          text: 'La **raquette** agit sur la longueur active du spiral grâce à deux goupilles qui encadrent la dernière spire. Elle permet un réglage fin et rapide, mais le jeu de la spire entre les goupilles influe sur l’isochronisme : trop ouvertes, les goupilles laissent la spire « respirer » et la marche varie avec l’amplitude.',
        },
        {
          kind: 'p',
          text: 'Le **porte-piton mobile** fait tourner le point d’attache extérieur du spiral autour de l’axe : il déplace la position de repos du balancier et corrige le **repère** sans démonter le spiral.',
        },
        {
          kind: 'p',
          text: 'Dans un **spiral libre**, sans raquette, la longueur active est fixe ; on règle la marche en modifiant l’inertie du balancier, par des vis ou des masselottes excentriques placées sur la serge.',
        },
        {
          kind: 'note',
          tone: 'pedagogique',
          title: 'Dans l’Atelier',
          text: 'Le simulateur attribue à chaque cran de raquette un effet de 3 s/j et à chaque cran de porte-piton 0,2 ms de repère. Ce sont des valeurs pédagogiques, pas des données du calibre.',
        },
      ],
      keyPoints: [
        'Raquette : longueur active du spiral → marche.',
        'Porte-piton mobile : position de repos du balancier → repère.',
        'Spiral libre : réglage par l’inertie du balancier.',
      ],
      references: ['reymondin-1998', 'ct-6497-1'],
      links: [
        { kind: 'piece', calibreId: U, componentId: 'raquette', label: 'Raquette du 6497' },
        { kind: 'piece', calibreId: U, componentId: 'porte-piton', label: 'Porte-piton du 6497' },
      ],
      exercise: [
        {
          id: 'regl-1',
          prompt: 'Une montre avance de 20 s/j. On déplace la raquette :',
          choices: ['vers le « + » (A)', 'vers le « − » (R), pour allonger la partie active du spiral', 'on agit sur le porte-piton', 'on ne peut rien faire'],
          answer: 1,
          explanation: 'Allonger le spiral actif diminue sa raideur et ralentit la montre.',
        },
        {
          id: 'regl-2',
          prompt: 'Le repère est de 1,6 ms. Quel dispositif utiliser ?',
          choices: ['La raquette', 'Le porte-piton mobile', 'Les vis de balancier', 'La chaussée'],
          answer: 1,
          explanation: 'Le porte-piton déplace la position de repos du balancier pour la ramener sur la ligne de centres.',
        },
      ],
    },
    {
      id: 'positions',
      kind: 'lecon',
      title: 'Influence des positions',
      summary: 'Pourquoi la marche change avec l’orientation de la montre.',
      blocks: [
        {
          kind: 'p',
          text: 'On contrôle une montre dans plusieurs **positions** : cadran haut (CH), cadran bas (CB), et sur chant, couronne en haut, en bas, à gauche ou à droite. À plat, seule l’extrémité des pivots du balancier frotte ; sur chant, c’est leur portée cylindrique : l’amplitude baisse.',
        },
        {
          kind: 'p',
          text: 'Sur chant, un second effet apparaît : le **balourd**. Si le centre de gravité du balancier n’est pas exactement sur son axe, la pesanteur exerce un couple qui avance ou retarde la montre selon la position du balourd. Cet effet dépend de l’amplitude, et change de sens aux alentours de 220° : un même balourd fait avancer la montre à faible amplitude et retarder à forte amplitude, ou l’inverse.',
        },
        {
          kind: 'figure',
          figure: 'balourd-amplitude',
          caption: 'Effet relatif d’un balourd selon l’amplitude : l’effet s’annule vers 220° puis s’inverse (calcul théorique, sans unité).',
        },
        {
          kind: 'p',
          text: 'Les normes de chronométrie imposent des tolérances dans plusieurs positions et à plusieurs températures. Pour les montres-bracelets chronomètres, la norme ISO 3159, appliquée par le COSC, fixe une marche diurne moyenne comprise entre −4 et +6 s/j.',
        },
        {
          kind: 'p',
          text: 'Le **tourbillon** de Breguet répond à ce problème en faisant tourner tout l’échappement : le balourd change sans cesse d’orientation et ses effets se compensent sur un tour de cage.',
        },
      ],
      keyPoints: [
        'Sur chant : frottement accru des pivots et effet du balourd.',
        'L’effet du balourd dépend de l’amplitude et s’inverse vers 220°.',
        'ISO 3159 : marche moyenne entre −4 et +6 s/j pour un chronomètre-bracelet.',
      ],
      references: ['reymondin-1998', 'iso-3159', 'daniels-1981'],
      links: [{ kind: 'chronique', investigationId: 'tourbillon', label: 'Enquête : l’invention du tourbillon' }],
      exercise: [
        {
          id: 'pos-1',
          prompt: 'Une montre marche bien à plat mais varie fortement d’une position verticale à l’autre. Cause probable ?',
          choices: ['Un ressort fatigué', 'Un balourd du balancier', 'Une minuterie grippée', 'Un repère nul'],
          answer: 1,
          explanation: 'Le balourd n’agit que lorsque l’axe du balancier est horizontal : il fait varier la marche entre les positions verticales.',
        },
        {
          id: 'pos-2',
          prompt: 'Pourquoi l’amplitude d’un chronomètre est-elle plus faible en position verticale ?',
          choices: [
            'Le spiral s’affaisse',
            'Les pivots du balancier frottent par leur portée cylindrique',
            'Le ressort travaille moins',
            'L’huile s’évapore',
          ],
          answer: 1,
          explanation: 'Sur chant, le frottement latéral des pivots est plus important qu’à plat, où seuls leurs bouts portent.',
        },
      ],
    },
    {
      id: 'cas-reglage',
      kind: 'cas',
      title: 'Cas pratique : une montre qui avance',
      summary: 'Lire la trace, identifier la cause, régler.',
      blocks: [
        {
          kind: 'p',
          text: 'Un client se plaint d’une forte avance. Au chronocomparateur, la trace monte fortement et l’amplitude est correcte. Le cas d’atelier « Forte avance » vous permet de vérifier votre raisonnement : chercher la cause avant de toucher à la raquette.',
        },
        {
          kind: 'note',
          tone: 'fiction',
          text: 'Situation inventée pour l’exercice ; la cause et ses effets sont décrits par des principes horlogers.',
        },
      ],
      keyPoints: [
        'Une avance de plusieurs minutes par jour ne se corrige pas à la raquette : il faut en trouver la cause.',
        'Un spiral magnétisé colle ses spires, raccourcit sa partie active et fait avancer la montre.',
      ],
      references: ['de-carle', 'reymondin-1998'],
      links: [{ kind: 'cas', calibreId: U, scenarioId: 'avance', label: 'Traiter le cas « Forte avance »' }],
      exercise: [
        {
          id: 'cas-reg-1',
          prompt: 'Quelle cause explique une forte avance avec une amplitude normale ?',
          choices: ['Huile sèche', 'Spiral magnétisé', 'Pivot usé', 'Ressort fatigué'],
          answer: 1,
          explanation: 'Les spires collées raccourcissent la partie active du spiral : la montre avance, sans perte d’énergie notable.',
        },
        {
          id: 'cas-reg-2',
          prompt: 'Que faire avant de régler la marche ?',
          choices: ['Démagnétiser le mouvement', 'Changer le ressort', 'Huiler le spiral', 'Augmenter l’amplitude'],
          answer: 0,
          explanation: 'On supprime d’abord la cause, puis on règle la marche résiduelle à la raquette. On n’huile jamais un spiral.',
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
          id: 'eval-reg-1',
          prompt: 'Le repère se mesure en :',
          choices: ['secondes par jour', 'degrés', 'millisecondes', 'alternances par heure'],
          answer: 2,
          explanation: 'C’est un écart de durée entre les deux alternances.',
        },
        {
          id: 'eval-reg-2',
          prompt: 'Quelle pièce empêche l’ancre de basculer pendant l’arc supplémentaire ?',
          choices: ['La cheville', 'Le dard, contre le petit plateau', 'Le limiteur seul', 'La raquette'],
          answer: 1,
          explanation: 'Le dard bute contre le petit plateau ; le tirage ramène ensuite l’ancre contre son limiteur.',
        },
        {
          id: 'eval-reg-3',
          prompt: 'Un oscillateur isochrone a une période :',
          choices: ['constante quelle que soit l’amplitude', 'proportionnelle à l’amplitude', 'nulle', 'variable avec la position'],
          answer: 0,
          explanation: 'C’est la définition de l’isochronisme.',
        },
      ],
    },
    {
      level: 2,
      title: 'Interpréter',
      questions: [
        {
          id: 'eval-reg-4',
          prompt: 'La trace monte, les deux lignes sont confondues. Diagnostic ?',
          choices: ['Retard, repère élevé', 'Avance, repère nul', 'Avance, repère élevé', 'Marche nulle'],
          answer: 1,
          explanation: 'Une pente montante indique une avance ; une seule ligne, un repère négligeable.',
        },
        {
          id: 'eval-reg-5',
          prompt: 'Pourquoi un repère important favorise-t-il l’arrêt quand l’amplitude baisse ?',
          choices: [
            'Parce que le balancier ne parvient plus à dégager l’ancre d’un côté',
            'Parce que le spiral casse',
            'Parce que la marche devient nulle',
            'Parce que le tirage disparaît',
          ],
          answer: 0,
          explanation: 'Décentré, le balancier a moins de marge d’un côté : à faible amplitude, il n’atteint plus le dégagement de ce côté.',
        },
        {
          id: 'eval-reg-6',
          prompt: 'Un balancier plus léger, à spiral égal, rend la montre :',
          choices: ['plus lente', 'plus rapide', 'identique', 'plus stable en position'],
          answer: 1,
          explanation: 'Inertie plus faible, période plus courte : la montre avance.',
        },
      ],
    },
    {
      level: 3,
      title: 'Raisonner',
      questions: [
        {
          id: 'eval-reg-7',
          prompt: 'Une montre au balancier légèrement balourdé est réglée à 280° d’amplitude. Avec le temps, l’amplitude tombe à 200°. Que se passe-t-il en position verticale ?',
          choices: [
            'Rien : le balourd n’a d’effet qu’à plat',
            'L’effet du balourd change de sens : les écarts entre positions s’inversent',
            'La montre s’arrête',
            'Seul le repère change',
          ],
          answer: 1,
          explanation: 'L’effet du balourd s’annule vers 220° et s’inverse de part et d’autre : en passant de 280° à 200°, les positions qui avançaient se mettent à retarder.',
        },
        {
          id: 'eval-reg-8',
          prompt: 'Pourquoi un échappement dont l’impulsion est centrée sur le point mort est-il préférable ?',
          choices: [
            'Il consomme moins d’huile',
            'D’après Airy, une action au point mort ne modifie pas la période',
            'Il augmente la fréquence',
            'Il supprime le besoin de spiral',
          ],
          answer: 1,
          explanation: 'Une impulsion symétrique autour du point mort agit sur l’amplitude sans perturber la période.',
        },
        {
          id: 'eval-reg-9',
          prompt: 'Un chronomètre-bracelet marche à +7 s/j en moyenne. Respecte-t-il le critère de marche moyenne ISO 3159 ?',
          choices: ['Oui', 'Non, la marche moyenne doit être comprise entre −4 et +6 s/j', 'Oui, la tolérance est de ±10 s/j', 'La norme ne fixe pas de marche'],
          answer: 1,
          explanation: 'La marche diurne moyenne doit rester entre −4 et +6 s/j ; d’autres critères s’ajoutent (variations, écarts de position, température).',
        },
      ],
    },
  ],
}
