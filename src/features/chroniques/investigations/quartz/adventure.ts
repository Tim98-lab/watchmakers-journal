import { QUARTZ } from '../../../../data/chroniques/quartz'
import { rect } from '../../engine/geometry'
import type { Adventure } from '../../engine/types'

/**
 * « La révolution du quartz » au format aventure, en cinq chapitres :
 * 1. la boutique de Fumiko Arai à Ginza, le soir du 25 décembre 1969 ; 2. le laboratoire et
 * l'atelier d'assemblage de Suwa, dans l'ordre choisi ; 3. retour à la boutique (la vitrine) ;
 * 4. la foire de Bâle, avril 1970 ; 5. la rédaction de la revue (énigme finale).
 * Conception : docs/chroniques/conception-quartz.md.
 *
 * Part de fiction : l'enquêteur, Fumiko et Shōta Arai, Hiroshi Tanabe, Keiko Mori,
 * Pierre-Alain Jaquet, le rédacteur en chef, la revue, l'exemplaire de la vitrine et son
 * retard, toutes les répliques. L'Astron, ses caractéristiques, l'Accutron, le concours de
 * Neuchâtel de 1967 et le Beta 21 sont sourcés. Les relevés sont des « données construites ».
 *
 * Données construites, vérifiées entre elles : démonstrations de disques 10 h 00–10 h 20 et
 * 14 h 00–14 h 27 enceinte contre la vitrine (20 + 27 = 47 min), 17 h 00–17 h 30 enceinte au
 * fond de la boutique (aucun retard) : seul l'aimant proche explique les 47 minutes.
 *
 * Coordonnées des zones : repère 1600 × 1000 des décors (./scenes).
 */
export const QUARTZ_ADVENTURE: Adventure = {
  id: 'quartz',
  title: 'La révolution du quartz',
  start: 'boutique',
  intro: [
    {
      kind: 'p',
      text: 'Tokyo, 25 décembre 1969. Seiko met en vente la première montre-bracelet à quartz. Votre revue horlogère suisse vous a envoyé voir de près cette curiosité : votre rédacteur en chef parie qu’on l’aura oubliée dans un an.',
    },
    {
      kind: 'note',
      tone: 'fiction',
      title: 'Ce qui est inventé',
      text: 'Votre rôle, votre revue, Fumiko et Shōta Arai, l’ingénieur Tanabe, la monteuse Keiko Mori, le régleur Jaquet et le rédacteur en chef sont des inventions, comme l’exemplaire de la vitrine et son retard. L’Astron, l’Accutron, le concours de Neuchâtel et le Beta 21 sont documentés ; le carnet distingue toujours le fait de la fiction.',
    },
  ],
  chapters: [
    { id: 'ginza', title: 'Chapitre 1 · Noël à Ginza' },
    { id: 'suwa', title: 'Chapitre 2 · Le cristal', startsWhen: { all: [{ puzzle: 'accutron' }, { puzzle: 'aimants' }] } },
    { id: 'vitrine', title: 'Chapitre 3 · La vitrine', startsWhen: { all: [{ puzzle: 'compteur' }, { puzzle: 'cinq-secondes' }, { puzzle: 'chaine' }] } },
    { id: 'bale', title: 'Chapitre 4 · Bâle', startsWhen: { puzzle: 'quarante-sept' } },
    { id: 'article', title: 'Chapitre 5 · L’article', startsWhen: { all: [{ puzzle: 'bale' }, { puzzle: 'trente-six' }] } },
  ],
  locations: [
    {
      id: 'boutique',
      name: 'Boutique Arai, Ginza',
      caption: 'Ginza, Tokyo, fin décembre 1969',
      nature: 'fiction',
      description:
        'Une petite boutique d’horlogerie-bijouterie dans une rue de Ginza, le quartier commerçant de Tokyo. Le quartier est réel ; la boutique, ses propriétaires et l’exemplaire d’Astron de la vitrine sont inventés.',
      map: { x: 30, y: 52 },
    },
    {
      id: 'labo',
      name: 'Laboratoire, Suwa',
      caption: 'Suwa, préfecture de Nagano, fin décembre 1969',
      nature: 'reconstitution',
      description:
        'Un laboratoire d’électronique horlogère au bord du lac Suwa, dans les montagnes de Nagano. L’Astron a été mise au point par Suwa Seikosha, l’actuelle Seiko Epson ; le laboratoire et l’ingénieur sont une reconstitution.',
      map: { x: 21, y: 44 },
      unlockedBy: { all: [{ puzzle: 'accutron' }, { puzzle: 'aimants' }] },
      journey: 'En train depuis Tokyo, vers l’ouest, à travers les montagnes enneigées de Nagano…',
    },
    {
      id: 'assemblage',
      name: 'Atelier d’assemblage, Suwa',
      caption: 'Suwa, fin décembre 1969',
      nature: 'reconstitution',
      description: 'Des rangées de postes de montage, lampes articulées et plateaux de mouvements. L’atelier et sa monteuse sont une reconstitution.',
      map: { x: 17, y: 52 },
      unlockedBy: { all: [{ puzzle: 'accutron' }, { puzzle: 'aimants' }] },
      journey: 'Quelques pas à travers l’usine, d’un bâtiment à l’autre…',
    },
    {
      id: 'bale',
      name: 'Foire de Bâle',
      caption: 'Bâle, avril 1970',
      nature: 'reconstitution',
      description:
        'La foire suisse de l’horlogerie, avec ses stands modernistes. En avril 1970, la Suisse y présente le Beta 21, son mouvement à quartz. La foire est historique ; le stand et le régleur sont une reconstitution.',
      map: { x: 74, y: 50 },
      unlockedBy: { puzzle: 'quarante-sept' },
      journey: 'Quatre mois plus tard. Un long vol vers l’Europe, puis le train jusqu’à Bâle, au bord du Rhin…',
    },
    {
      id: 'redaction',
      name: 'Rédaction de la revue, Bienne',
      caption: 'Bienne, avril 1970',
      nature: 'fiction',
      description: 'La rédaction de votre revue, au cœur de la région horlogère suisse. La ville est réelle ; la revue et sa rédaction sont inventées.',
      map: { x: 70, y: 58 },
      unlockedBy: { all: [{ puzzle: 'bale' }, { puzzle: 'trente-six' }] },
      journey: 'En train, de Bâle à Bienne, à travers le Jura…',
    },
  ],
  hotspots: [
    /* ---------- Boutique Arai ---------- */
    {
      id: 'vitrine-astron',
      location: 'boutique',
      label: 'Vitrine de l’Astron',
      nature: 'historique',
      shape: rect(60, 200, 340, 700),
      examine: [
        {
          kind: 'p',
          text: 'Sur un coussin de velours, une montre en or au cadran sobre : la Seiko Quartz Astron. Son aiguille des secondes ne glisse pas, elle **saute**, une fois par seconde.',
        },
        { kind: 'note', tone: 'fiction', text: 'La montre est historique ; cet exemplaire et sa vitrine sont inventés.' },
      ],
      document: 'astron',
    },
    {
      id: 'etiquette',
      location: 'boutique',
      label: 'Étiquette de prix',
      nature: 'historique',
      shape: rect(110, 705, 310, 810),
      examine: [
        { kind: 'p', text: 'Une petite carte calligraphiée : « Seiko Quartz Astron 35SQ · or 18 carats · 450 000 yens ». Les passants la lisent deux fois.' },
      ],
      effects: [{ giveClue: 'prix-astron' }],
    },
    {
      id: 'coffret',
      location: 'boutique',
      label: 'Coffret à bijoux',
      nature: 'reconstitution',
      shape: rect(600, 580, 760, 690),
      examine: [
        { kind: 'p', text: 'Un coffret laqué pour les colliers, posé sur le comptoir. Son couvercle se referme tout seul, avec un petit claquement : un **fermoir aimanté**.' },
      ],
    },
    {
      id: 'accutron',
      location: 'boutique',
      label: 'La montre d’un client',
      nature: 'historique',
      shape: rect(780, 580, 920, 690),
      examine: [
        {
          kind: 'p',
          text: 'Une Bulova Accutron qu’un client a rapportée de New York et confiée pour une pile. Approchez-la de l’oreille : elle ne fait pas tic-tac, elle **bourdonne**. C’est son diapason qui vibre.',
        },
        { kind: 'note', tone: 'fait', text: 'L’Accutron, présentée en 1960, a pour oscillateur un diapason qui vibre à 360 Hz.' },
      ],
      puzzle: 'accutron',
    },
    {
      id: 'telegramme',
      location: 'boutique',
      label: 'Télégramme de la rédaction',
      nature: 'fiction',
      shape: rect(960, 180, 1120, 360),
      examine: [
        { kind: 'p', text: 'Un télégramme arrivé de Suisse ce matin, que vous avez épinglé au mur : « CURIOSITE DE LABORATOIRE OU REVOLUTION ? REPONSE AVANT FOIRE DE BALE. LE REDACTEUR »' },
      ],
      effects: [{ giveClue: 'pari' }],
    },
    {
      id: 'enceinte',
      location: 'boutique',
      label: 'Grande enceinte',
      nature: 'reconstitution',
      shape: rect(1380, 300, 1560, 820),
      examine: [
        {
          kind: 'p',
          text: 'Une enceinte en teck haute comme un enfant, à côté du tourne-disque où Shōta fait écouter les nouveautés. Derrière la toile, un haut-parleur, et dans le haut-parleur un gros **aimant permanent**.',
        },
      ],
      puzzle: 'aimants',
    },
    {
      id: 'registre-disques',
      location: 'boutique',
      label: 'Registre des démonstrations',
      nature: 'fiction',
      shape: rect(960, 580, 1120, 690),
      requires: { clue: 'enceinte-vitrine' },
      examine: [
        { kind: 'p', text: 'Le cahier où Shōta note chaque démonstration de disques : l’heure, la durée, et l’endroit où il a mis l’enceinte.' },
      ],
      document: 'registre-disques',
      effects: [{ giveClue: 'registre' }],
      puzzle: 'quarante-sept',
    },

    /* ---------- Laboratoire ---------- */
    {
      id: 'oscilloscope',
      location: 'labo',
      label: 'Oscilloscope',
      nature: 'reconstitution',
      shape: rect(560, 520, 780, 680),
      examine: [
        { kind: 'p', text: 'Sur l’écran, une trace verte ondule, régulière comme une respiration : la vibration d’un quartz, entretenue par son circuit, des milliers de fois par seconde.' },
      ],
    },
    {
      id: 'resonateur',
      location: 'labo',
      label: 'Résonateur sous la loupe',
      nature: 'historique',
      shape: rect(820, 580, 960, 690),
      examine: [
        { kind: 'p', text: 'Sous la loupe, un éclat de cristal taillé, à peine plus grand qu’un grain de riz, monté dans une petite capsule. C’est lui qui remplace le balancier.' },
      ],
    },
    {
      id: 'schema-diviseur',
      location: 'labo',
      label: 'Schéma du diviseur',
      nature: 'reconstitution',
      shape: rect(300, 180, 560, 420),
      examine: [
        { kind: 'p', text: 'Un schéma punaisé au mur : une longue chaîne de petites cases identiques, chacune marquée « ÷ 2 ». À gauche, 8 192 Hz ; à droite, une impulsion par seconde.' },
      ],
    },
    {
      id: 'fenetre-suwa',
      location: 'labo',
      label: 'Fenêtre sur le lac',
      nature: 'reconstitution',
      shape: rect(1240, 140, 1540, 520),
      examine: [
        { kind: 'p', text: 'Au-delà de la vitre, le lac Suwa et les montagnes enneigées de Nagano. L’air y est pur et sec : une région de mécanique de précision.' },
      ],
    },

    /* ---------- Atelier d’assemblage ---------- */
    {
      id: 'plateau',
      location: 'assemblage',
      label: 'Plateau de mouvements',
      nature: 'reconstitution',
      shape: rect(560, 580, 760, 690),
      examine: [
        { kind: 'p', text: 'Un plateau de mouvements en cours de montage, chacun dans son alvéole : la pile, le circuit, le petit cristal dans sa capsule, le moteur, le rouage, les aiguilles.' },
      ],
      puzzle: 'chaine',
    },
    {
      id: 'moteur',
      location: 'assemblage',
      label: 'Moteur pas à pas',
      nature: 'historique',
      shape: rect(800, 580, 940, 690),
      examine: [
        { kind: 'p', text: 'Un minuscule moteur, avec sa bobine de fil de cuivre et son rotor aimanté. À chaque impulsion électrique, il tourne d’un cran.' },
      ],
    },
    {
      id: 'brucelles',
      location: 'assemblage',
      label: 'Brucelles amagnétiques',
      nature: 'reconstitution',
      shape: rect(380, 600, 520, 700),
      examine: [
        { kind: 'p', text: 'Des brucelles en alliage non magnétique. Ici, pas un outil d’acier aimanté ne s’approche des mouvements.' },
      ],
    },
    {
      id: 'postes',
      location: 'assemblage',
      label: 'Rangée de postes',
      nature: 'reconstitution',
      shape: rect(60, 200, 340, 700),
      examine: [
        { kind: 'p', text: 'Une rangée de postes de montage, chacun avec sa lampe articulée, sa loupe et son plateau. Le silence n’est troublé que par le cliquetis des brucelles.' },
      ],
    },

    /* ---------- Foire de Bâle ---------- */
    {
      id: 'stand-beta',
      location: 'bale',
      label: 'Stand du Beta 21',
      nature: 'historique',
      shape: rect(400, 200, 760, 700),
      examine: [
        {
          kind: 'p',
          text: 'Sur un stand blanc au graphisme suisse, une vitrine présente des montres de plusieurs marques suisses, toutes animées par le même mouvement à quartz : le **Beta 21**, mis au point en commun.',
        },
        { kind: 'note', tone: 'fait', text: 'Le Beta 21 est présenté à la foire de Bâle en avril 1970 ; son quartz oscille, comme celui de l’Astron, à 8 192 Hz.' },
      ],
      document: 'beta-21',
      effects: [{ giveClue: 'beta21' }],
      puzzle: 'bale',
    },
    {
      id: 'neuchatel',
      location: 'bale',
      label: 'Compte rendu de Neuchâtel',
      nature: 'historique',
      shape: rect(60, 180, 300, 520),
      examine: [
        {
          kind: 'p',
          text: 'Un tirage du compte rendu du concours chronométrique de l’Observatoire de Neuchâtel, 1967, affiché à la vue de tous : les prototypes à quartz suisses et japonais y ont dominé.',
        },
        { kind: 'note', tone: 'fait', text: 'Le classement exact des prototypes n’a pas été vérifié ; l’enquête s’en tient au constat documenté de la domination du quartz.' },
      ],
    },
    {
      id: 'bulletin',
      location: 'bale',
      label: 'Bulletin de marche',
      nature: 'fiction',
      shape: rect(820, 580, 980, 690),
      examine: [
        { kind: 'p', text: 'Le bulletin d’un chronomètre mécanique réglé par Jaquet, posé sur son comptoir comme un diplôme : la plus grande marche relevée y est de **+6 s par jour**.' },
        { kind: 'note', tone: 'fiction', text: 'Bulletin inventé ; donnée construite.' },
      ],
    },
    {
      id: 'vitrine-mecanique',
      location: 'bale',
      label: 'Chronomètres mécaniques',
      nature: 'reconstitution',
      shape: rect(1300, 300, 1540, 760),
      examine: [
        { kind: 'p', text: 'Une vitrine de chronomètres mécaniques, mouvements apparents, balanciers qui battent. Les visiteurs s’y arrêtent moins longtemps qu’au stand d’à côté.' },
      ],
    },

    /* ---------- Rédaction ---------- */
    {
      id: 'machine',
      location: 'redaction',
      label: 'Machine à écrire',
      nature: 'reconstitution',
      shape: rect(560, 580, 760, 690),
      examine: [
        { kind: 'p', text: 'Votre machine à écrire, une feuille engagée : le titre est tapé, le reste est blanc. « Le quartz : curiosité ou révolution ? »' },
      ],
    },
    {
      id: 'telex',
      location: 'redaction',
      label: 'Télex',
      nature: 'reconstitution',
      shape: rect(60, 300, 300, 760),
      examine: [
        { kind: 'p', text: 'Le télex crépite et déroule les dépêches : commandes, salons, cours des devises. Un ruban de papier s’entasse à ses pieds.' },
      ],
    },
    {
      id: 'maquette',
      location: 'redaction',
      label: 'Maquette de la page',
      nature: 'fiction',
      shape: rect(820, 580, 1000, 690),
      examine: [
        { kind: 'p', text: 'La maquette du prochain numéro : deux colonnes vous sont réservées, et une photographie du Beta 21 attend sa légende.' },
      ],
    },
    {
      id: 'pendule-redaction',
      location: 'redaction',
      label: 'Pendule de la rédaction',
      nature: 'reconstitution',
      shape: rect(1300, 160, 1480, 360),
      examine: [
        { kind: 'p', text: 'Une pendule murale à balancier, cadeau d’une manufacture voisine. Elle avance d’une minute par semaine ; personne ne s’en est jamais plaint.' },
      ],
    },
  ],
  characters: [
    {
      id: 'fumiko',
      name: 'Fumiko Arai',
      role: 'Horlogère-bijoutière à Ginza.',
      nature: 'fiction',
      personality: 'Exigeante, fière de son métier de mécanicienne ; elle doute elle-même du quartz.',
      location: 'boutique',
      figure: rect(380, 380, 560, 905),
      topics: [
        {
          id: 'astron',
          label: 'La montre du siècle',
          lines: [
            { speaker: 'fumiko', mood: 'contrarie', text: 'Quatre cent cinquante mille yens. Le prix d’une voiture, me dit-on. Et ce soir, elle retarde de quarante-sept minutes.' },
            { speaker: 'fumiko', mood: 'pensif', text: 'Mes clients ont bien ri : la montre électronique ne vaut pas mieux qu’une autre. Un balancier, je sais l’écouter. Ce cristal, je ne sais même pas où il est.' },
          ],
          effects: [{ giveClue: 'retard-47' }],
        },
        {
          id: 'accutron',
          label: 'La montre qui bourdonne',
          requires: { talked: 'fumiko:astron' },
          lines: [
            { speaker: 'fumiko', text: 'Cette Accutron, un client l’a rapportée d’Amérique. Pas de balancier : un diapason. Il paraît qu’il vibre bien plus vite.' },
            { speaker: 'fumiko', mood: 'pensif', text: 'Plus vite, plus juste ? Je voudrais bien savoir de combien.' },
          ],
        },
        {
          id: 'retour',
          label: 'Votre retour de Suwa',
          requires: { all: [{ puzzle: 'compteur' }, { puzzle: 'cinq-secondes' }, { puzzle: 'chaine' }] },
          lines: [
            { speaker: 'fumiko', mood: 'pensif', text: 'Alors, ce cristal ? Depuis Noël, je l’ai remise à l’heure. Elle n’a plus bougé d’une seconde.' },
            { speaker: 'fumiko', mood: 'contrarie', text: 'Cela ne m’explique pas mes quarante-sept minutes. Demandez à Shōta : c’est lui qui était là toute la journée.' },
          ],
        },
      ],
      reactions: [
        {
          clue: 'deux-aimants',
          lines: [{ speaker: 'fumiko', mood: 'surpris', text: 'Des aimants près d’une montre, dans ma boutique ! Je le sais pourtant : un spiral aimanté, c’est une montre folle.' }],
        },
        {
          clue: 'cause-aimant',
          lines: [
            { speaker: 'fumiko', mood: 'sourire', text: 'Le cristal n’y était pour rien. C’est mon neveu, et son enceinte.' },
            { speaker: 'fumiko', mood: 'pensif', text: 'Une montre que j’ai mal protégée, pas une mauvaise montre. Je mettrai cela sur l’étiquette.' },
          ],
        },
        {
          clue: 'precision-017',
          lines: [{ speaker: 'fumiko', mood: 'surpris', text: 'Moins d’une seconde par jour… Mes meilleures mécaniques en font plusieurs. Je n’aime pas ce que j’entends.' }],
        },
      ],
      noReaction: [{ speaker: 'fumiko', mood: 'pensif', text: 'Je ne vois pas le rapport avec ma vitrine.' }],
    },
    {
      id: 'shota',
      name: 'Shōta Arai',
      role: 'Neveu de Fumiko, 19 ans ; il vend les disques de la boutique.',
      nature: 'fiction',
      personality: 'Enthousiaste et distrait ; il aime que la musique s’entende jusque dans la rue.',
      location: 'boutique',
      figure: rect(1160, 380, 1340, 905),
      topics: [
        {
          id: 'disques',
          label: 'Les démonstrations',
          lines: [
            { speaker: 'shota', mood: 'sourire', text: 'Les disques, c’est moi ! Les clients écoutent les nouveautés avant d’acheter. Aujourd’hui, il y avait foule.' },
            { speaker: 'shota', text: 'Je note tout dans mon registre : la tante y tient. L’heure, la durée, tout.' },
          ],
        },
        {
          id: 'montre',
          label: 'La montre électronique',
          requires: { talked: 'shota:disques' },
          lines: [
            { speaker: 'shota', mood: 'sourire', text: 'Une montre à transistors ! C’est comme une chaîne haute-fidélité au poignet. La tante ne veut pas l’admettre, mais c’est l’avenir.' },
          ],
        },
      ],
      reactions: [
        {
          clue: 'moteur-aimant',
          lines: [
            { speaker: 'vous', text: 'Un aimant puissant peut bloquer le moteur d’une montre à quartz. Votre enceinte en contient un.' },
            { speaker: 'shota', mood: 'surpris', text: 'L’enceinte ? Je la pousse contre la vitrine pour qu’on l’entende de la rue… puis je la remets au fond, sinon la tante crie.' },
            { speaker: 'shota', mood: 'pensif', text: 'Le registre dit où elle était à chaque fois. Il est sur le comptoir.' },
          ],
          effects: [{ giveClue: 'enceinte-vitrine' }],
        },
        {
          clue: 'retard-47',
          lines: [{ speaker: 'shota', mood: 'pensif', text: 'Quarante-sept minutes ? Elle était à l’heure ce matin, je l’ai vue.' }],
        },
      ],
      noReaction: [{ speaker: 'shota', mood: 'pensif', text: 'Je ne sais pas, moi. Demandez-moi plutôt un disque.' }],
    },
    {
      id: 'tanabe',
      name: 'Hiroshi Tanabe',
      role: 'Ingénieur en électronique horlogère, à Suwa.',
      nature: 'fiction',
      personality: 'Patient et précis, un peu fatigué après des mois de mise au point.',
      location: 'labo',
      figure: rect(1000, 380, 1180, 905),
      topics: [
        {
          id: 'cristal',
          label: 'Le cristal',
          lines: [
            { speaker: 'tanabe', text: 'Pressez un quartz, il donne une tension ; donnez-lui une tension, il se déforme. Entretenu par un circuit, il vibre toujours à la même fréquence.' },
            { speaker: 'tanabe', mood: 'sourire', text: 'Le nôtre bat huit mille cent quatre-vingt-douze fois par seconde. Le reste n’est que de l’arithmétique.' },
          ],
          effects: [{ giveClue: 'piezo' }],
        },
        {
          id: 'compter',
          label: 'Compter les vibrations',
          requires: { talked: 'tanabe:cristal' },
          lines: [
            { speaker: 'tanabe', text: 'Une aiguille ne peut pas avancer huit mille fois par seconde. Alors le circuit divise : par deux, encore par deux, jusqu’à une impulsion par seconde.' },
          ],
          puzzle: 'compteur',
        },
        {
          id: 'precision',
          label: 'La précision',
          requires: { talked: 'tanabe:compter' },
          lines: [
            { speaker: 'tanabe', mood: 'pensif', text: 'Nous annonçons cinq secondes par mois. Pas par jour : par mois.' },
            { speaker: 'tanabe', text: 'La température la fait varier un peu, et la pile s’use. Mais pas de position, pas de spiral : elle ne sait pas si elle est debout ou couchée.' },
          ],
          puzzle: 'cinq-secondes',
        },
      ],
      reactions: [
        {
          clue: 'retard-47',
          lines: [
            { speaker: 'tanabe', mood: 'pensif', text: 'Quarante-sept minutes ? Le quartz ne fait pas cela, même dans un four. Il dérive de fractions de seconde.' },
            { speaker: 'tanabe', text: 'Mais si les aiguilles ne peuvent pas avancer, les impulsions se perdent, et la montre ne rattrape rien. Allez voir l’atelier : on vous parlera du moteur.' },
          ],
        },
        {
          clue: 'accutron-144',
          lines: [{ speaker: 'tanabe', mood: 'sourire', text: 'Le diapason de Bulova bat cent quarante-quatre fois plus vite qu’un balancier. Notre quartz, encore près de vingt-trois fois plus vite que le diapason.' }],
        },
      ],
      noReaction: [{ speaker: 'tanabe', mood: 'pensif', text: 'Je ne vois pas ce que l’électronique peut en dire.' }],
    },
    {
      id: 'mori',
      name: 'Keiko Mori',
      role: 'Monteuse à l’atelier d’assemblage de Suwa.',
      nature: 'fiction',
      personality: 'Méticuleuse et directe ; elle a monté plus de mouvements que quiconque ici.',
      location: 'assemblage',
      figure: rect(1160, 380, 1340, 905),
      topics: [
        {
          id: 'moteur',
          label: 'Le moteur',
          lines: [
            { speaker: 'mori', text: 'Le circuit envoie une impulsion par seconde. Le moteur tourne d’un cran, soixante degrés à chaque fois, et le rouage mène les aiguilles.' },
            { speaker: 'mori', mood: 'sourire', text: 'C’est pour cela que la trotteuse saute, au lieu de glisser comme sur une montre mécanique.' },
          ],
          effects: [{ giveClue: 'moteur-pas' }],
        },
        {
          id: 'precautions',
          label: 'Les précautions',
          requires: { talked: 'mori:moteur' },
          lines: [
            { speaker: 'mori', mood: 'contrarie', text: 'Pas d’aimant sur l’établi. Jamais. Le rotor du moteur est lui-même aimanté : un aimant puissant tout près, et il ne tourne plus.' },
            { speaker: 'mori', text: 'Éloignez l’aimant, il repart, sans dommage. Mais tout le temps où il est resté bloqué est perdu : il faut remettre la montre à l’heure.' },
          ],
          effects: [{ giveClue: 'moteur-aimant' }],
        },
      ],
      reactions: [
        {
          clue: 'retard-47',
          lines: [{ speaker: 'mori', mood: 'pensif', text: 'Quarante-sept minutes de retard, et elle marche encore ? Alors elle s’est arrêtée, puis elle est repartie. Cherchez ce qui l’a arrêtée.' }],
        },
        {
          clue: 'deux-aimants',
          lines: [{ speaker: 'mori', mood: 'surpris', text: 'Une grande enceinte près d’une vitrine de montres ? Chez nous, on la jetterait dehors.' }],
        },
      ],
      noReaction: [{ speaker: 'mori', mood: 'pensif', text: 'Je monte des mouvements, monsieur. Je ne sais rien d’autre.' }],
    },
    {
      id: 'jaquet',
      name: 'Pierre-Alain Jaquet',
      role: 'Régleur de chronomètres mécaniques, à Bienne.',
      nature: 'fiction',
      personality: 'Courtois et sceptique ; il s’inquiète plus qu’il ne le dit.',
      location: 'bale',
      figure: rect(1040, 380, 1220, 905),
      topics: [
        {
          id: 'neuchatel',
          label: 'Neuchâtel, 1967',
          lines: [
            { speaker: 'jaquet', mood: 'pensif', text: 'En 1967, à l’Observatoire de Neuchâtel, les montres à quartz ont tout dominé. Suisses et japonaises. On a fait semblant de ne pas voir.' },
            { speaker: 'jaquet', text: 'Et aujourd’hui, voilà le Beta 21 au stand d’à côté. Ma propre maison en a commandé, figurez-vous.' },
          ],
          effects: [{ giveClue: 'neuchatel-1967' }],
        },
        {
          id: 'chronometre',
          label: 'Son chronomètre',
          requires: { talked: 'jaquet:neuchatel' },
          lines: [
            { speaker: 'jaquet', mood: 'contrarie', text: 'Mon meilleur chronomètre gagne au plus six secondes par jour. Trente ans de métier pour cela.' },
            { speaker: 'jaquet', mood: 'pensif', text: 'Le leur, cinq secondes par mois. Que voulez-vous que je réponde ?' },
          ],
          puzzle: 'trente-six',
        },
      ],
      reactions: [
        {
          clue: 'cause-aimant',
          lines: [
            { speaker: 'jaquet', mood: 'sourire', text: 'Un aimant ! Mes chronomètres le craignent aussi : un spiral aimanté, et la marche s’affole.' },
            { speaker: 'jaquet', mood: 'pensif', text: 'Chacun ses faiblesses. Les leurs ne sont pas les nôtres, voilà tout.' },
          ],
        },
        {
          clue: 'precision-017',
          lines: [{ speaker: 'jaquet', mood: 'contrarie', text: 'Zéro virgule dix-sept seconde par jour. Je connais le chiffre. Je préfère ne pas l’entendre.' }],
        },
      ],
      noReaction: [{ speaker: 'jaquet', mood: 'pensif', text: 'Je ne vois pas, monsieur. Parlons plutôt réglage.' }],
    },
    {
      id: 'redacteur',
      name: 'Le rédacteur en chef',
      role: 'Rédacteur en chef de votre revue.',
      nature: 'fiction',
      personality: 'Pressé et conservateur ; il a parié sur la curiosité de laboratoire.',
      location: 'redaction',
      figure: rect(1040, 380, 1220, 905),
      topics: [
        {
          id: 'article',
          label: 'Votre article',
          lines: [
            { speaker: 'redacteur', mood: 'sourire', text: 'Alors, cette montre japonaise ? Une curiosité de laboratoire, j’en suis sûr. Une de plus.' },
            { speaker: 'redacteur', text: 'Deux colonnes, une conclusion, trois preuves. Nos lecteurs sont des horlogers : ils ne croient que ce qui se démontre.' },
          ],
          puzzle: 'article',
        },
      ],
      reactions: [
        {
          clue: 'retard-47',
          lines: [{ speaker: 'redacteur', mood: 'sourire', text: 'Quarante-sept minutes de retard ! Voilà mon titre : « La montre électronique s’arrête à Noël. »' }],
        },
        {
          clue: 'beta21',
          lines: [{ speaker: 'redacteur', mood: 'pensif', text: 'Le Beta 21… Si nos propres manufactures s’y mettent, ce n’est plus une curiosité japonaise.' }],
        },
      ],
      noReaction: [{ speaker: 'redacteur', mood: 'pensif', text: 'Cela ne fera pas un titre.' }],
    },
  ],
  clues: [
    { id: 'retard-47', title: 'Quarante-sept minutes', text: 'Le soir du 25 décembre, l’Astron de la vitrine retarde de 47 minutes. Elle était à l’heure le matin.', nature: 'fiction', tags: ['fausse-panne'] },
    { id: 'pari', title: 'Le pari du rédacteur', text: 'Votre rédacteur en chef parie que la montre à quartz n’est qu’une curiosité de laboratoire.', nature: 'fiction', tags: ['question'] },
    { id: 'prix-astron', title: '450 000 yens', text: 'La Seiko Quartz Astron 35SQ, boîtier en or 18 carats, est vendue 450 000 yens.', nature: 'historique', tags: ['histoire'], src: [3] },
    {
      id: 'accutron-144',
      title: '144 fois plus vite',
      text: 'Le diapason de l’Accutron vibre à 360 Hz, 144 fois plus vite qu’un balancier à 18 000 alternances par heure (2,5 Hz).',
      nature: 'historique',
      tags: ['principe'],
      src: [2],
    },
    {
      id: 'deux-aimants',
      title: 'Deux aimants dans la boutique',
      text: 'La grande enceinte (l’aimant de son haut-parleur) et le fermoir aimanté du coffret n’ont rien à faire près d’une montre.',
      nature: 'reconstitution',
      tags: ['faiblesse'],
    },
    {
      id: 'piezo',
      title: 'Un cristal qui vibre',
      text: 'Le quartz est piézoélectrique : une tension le déforme, sa déformation produit une tension. Entretenu par un circuit, il vibre à une fréquence très stable : 8 192 Hz dans l’Astron.',
      nature: 'historique',
      tags: ['principe'],
      src: [0, 3],
    },
    { id: 'division-13', title: '8 192 = 2¹³', text: 'Treize divisions par deux ramènent les 8 192 Hz du quartz à une impulsion par seconde.', nature: 'historique', tags: ['principe'], src: [3] },
    {
      id: 'precision-017',
      title: '±0,17 s par jour',
      text: 'Seiko annonce ±5 s par mois pour l’Astron, soit environ ±0,17 s par jour, quand un chronomètre mécanique se juge en secondes par jour.',
      nature: 'historique',
      tags: ['precision'],
      src: [3],
    },
    {
      id: 'moteur-pas',
      title: 'Un moteur qui saute',
      text: 'Un moteur pas à pas à six pôles tourne de 60° à chaque impulsion, une fois par seconde, et mène les aiguilles par un rouage. La pile fournit 1,5 V.',
      nature: 'historique',
      tags: ['principe'],
      src: [3],
    },
    {
      id: 'moteur-aimant',
      title: 'Le moteur et l’aimant',
      text: 'Le rotor du moteur est aimanté : un champ magnétique fort peut le bloquer. Éloigné de l’aimant, il repart sans dommage, mais le temps perdu n’est pas rattrapé.',
      nature: 'reconstitution',
      tags: ['faiblesse'],
      src: [11],
    },
    {
      id: 'chaine-temps',
      title: 'Le chemin du temps',
      text: 'Pile → quartz et son circuit → diviseur → moteur → rouage → aiguilles. Le quartz tient la place du balancier, le diviseur celle de l’échappement qui compte les battements.',
      nature: 'historique',
      tags: ['principe'],
      src: [3],
    },
    {
      id: 'enceinte-vitrine',
      title: 'L’enceinte contre la vitrine',
      text: 'Shōta pousse la grande enceinte contre la vitrine pendant certaines démonstrations, pour qu’on l’entende de la rue, puis la remet au fond.',
      nature: 'fiction',
      tags: ['temoignage'],
    },
    {
      id: 'registre',
      title: 'Le registre de Shōta',
      text: '10 h 00–10 h 20 et 14 h 00–14 h 27 : enceinte contre la vitrine. 17 h 00–17 h 30 : enceinte au fond de la boutique.',
      nature: 'fiction',
      tags: ['temoignage'],
    },
    {
      id: 'cause-aimant',
      title: 'Bloquée par l’aimant',
      text: 'L’aimant du haut-parleur, contre la vitrine, a bloqué le moteur pendant 20 + 27 = 47 minutes. Le quartz n’y est pour rien.',
      nature: 'fiction',
      tags: ['faiblesse'],
    },
    { id: 'beta21', title: 'La Suisse a son quartz', text: 'En avril 1970, la Suisse présente à Bâle le Beta 21, mouvement à quartz commun à plusieurs marques, lui aussi à 8 192 Hz.', nature: 'historique', tags: ['industrie'], src: [5] },
    {
      id: 'neuchatel-1967',
      title: 'Neuchâtel, 1967',
      text: 'Au concours chronométrique de l’Observatoire de Neuchâtel, en 1967, des prototypes à quartz suisses et japonais dominent les résultats.',
      nature: 'historique',
      tags: ['precision', 'industrie'],
    },
    {
      id: 'course',
      title: 'Une course à deux',
      text: 'Le Japon a vendu la première montre à quartz ; la Suisse présente la sienne quatre mois plus tard. Les deux pays maîtrisent le quartz depuis 1967.',
      nature: 'historique',
      tags: ['industrie'],
      src: [3, 5],
    },
    {
      id: 'trente-six-fois',
      title: 'Trente-six fois',
      text: 'Un chronomètre mécanique qui gagne au plus 6 s par jour est environ trente-six fois moins régulier que les 0,17 s par jour annoncées pour l’Astron.',
      nature: 'reconstitution',
      tags: ['precision'],
    },
  ],
  hypotheses: [
    {
      id: 'retard',
      question: 'Pourquoi l’Astron de la vitrine retarde-t-elle ?',
      openedBy: { clue: 'retard-47' },
      resolvedBy: { puzzle: 'quarante-sept' },
      answer: 'Son moteur a été bloqué par l’aimant de la grande enceinte, poussée contre la vitrine pendant 47 minutes de démonstrations. Le quartz n’y est pour rien.',
    },
    {
      id: 'balancier',
      question: 'Qu’est-ce qui remplace le balancier ?',
      openedBy: { talked: 'tanabe:cristal' },
      resolvedBy: { puzzle: 'chaine' },
      answer: 'Un cristal de quartz qui vibre à 8 192 Hz, entretenu par un circuit ; un diviseur compte ses vibrations, un moteur pas à pas fait avancer les aiguilles.',
    },
    {
      id: 'gadget',
      question: 'Le quartz est-il une curiosité de laboratoire ?',
      openedBy: { clue: 'pari' },
      resolvedBy: { puzzle: 'trente-six' },
      answer: 'Non : sa régularité annoncée dépasse de plusieurs dizaines de fois celle des meilleurs chronomètres mécaniques.',
    },
    {
      id: 'suisse',
      question: 'Que fera l’horlogerie suisse ?',
      openedBy: { talked: 'jaquet:neuchatel' },
      resolvedBy: { puzzle: 'bale' },
      answer: 'Elle maîtrise le quartz, elle aussi, et présente le Beta 21 dès avril 1970. Toute l’industrie devra s’adapter.',
    },
  ],
  puzzles: [
    {
      id: 'accutron',
      number: 1,
      title: 'Combien de fois plus vite',
      difficulty: 1,
      category: 'Ordre de grandeur',
      nature: 'historique',
      location: 'boutique',
      requires: { talked: 'fumiko:accutron' },
      context: 'Fumiko Arai voudrait savoir de combien le diapason de l’Accutron bat plus vite qu’un balancier.',
      statement: [
        {
          kind: 'facts',
          items: [
            { term: 'Balancier', text: '**2,5** oscillations par seconde (18 000 alternances par heure)' },
            { term: 'Diapason de l’Accutron', text: '**360** oscillations par seconde' },
          ],
        },
        { kind: 'p', text: 'Le diapason va combien de fois plus vite ?' },
      ],
      spec: {
        kind: 'choice',
        choices: ['14 fois', '144 fois', '1 440 fois'],
        answer: 1,
        remarks: { 0: 'Dix fois 2,5 ne font que 25 : on est loin de 360.', 2: 'Mille fois 2,5 feraient déjà 2 500 : c’est trop.' },
      },
      explanation: [
        { kind: 'formula', expr: '360 ÷ 2,5 = 144' },
        { kind: 'p', text: 'Plus un oscillateur bat vite, moins une perturbation passagère (un choc, un changement de position) pèse sur chacune de ses oscillations. Le quartz de l’Astron ira encore bien plus loin.' },
      ],
      hints: ['Essayez : 10 fois 2,5, puis 100 fois 2,5.', '100 fois 2,5 font 250 : il faut un peu plus.', '360 ÷ 2,5.'],
      effects: [{ giveClue: 'accutron-144' }],
    },
    {
      id: 'aimants',
      number: 2,
      title: 'Ce que la vitrine ne dit pas',
      difficulty: 1,
      category: 'Observation',
      nature: 'reconstitution',
      location: 'boutique',
      requires: { talked: 'fumiko:astron' },
      context: 'Une horlogère sait ce qui dérange une montre. Regardez la boutique avec ses yeux.',
      statement: [
        { kind: 'p', text: 'Ce qu’une montre craint le plus dans une boutique, c’est le **magnétisme**.' },
        { kind: 'p', text: 'Désignez les **deux** objets qui contiennent un aimant.' },
      ],
      spec: {
        kind: 'selection',
        options: [
          { id: 'loupe', label: 'La loupe de Fumiko' },
          { id: 'enceinte', label: 'La grande enceinte du rayon disques' },
          { id: 'lampe', label: 'La lampe de la vitrine' },
          { id: 'coffret', label: 'Le coffret à bijoux à fermoir aimanté' },
          { id: 'ecrin', label: 'L’écrin de l’Astron' },
        ],
        answer: ['enceinte', 'coffret'],
      },
      explanation: [
        { kind: 'p', text: 'Deux **aimants permanents** : celui du haut-parleur, dans l’enceinte, et le petit fermoir du coffret. Un aimant aimante le spiral d’une montre mécanique ; nous verrons ce qu’il fait à une montre à quartz.' },
        { kind: 'p', text: 'La lampe chauffe un peu la vitrine, mais la chaleur ne décale un quartz que de fractions de seconde.' },
      ],
      hints: ['Qu’est-ce qui se ferme tout seul, avec un petit « clic » ?', 'Comment une enceinte produit-elle du son ?', 'Un haut-parleur contient un gros aimant.'],
      effects: [{ giveClue: 'deux-aimants' }],
    },
    {
      id: 'compteur',
      number: 3,
      title: 'Le compteur',
      difficulty: 1,
      category: 'Calcul',
      nature: 'historique',
      location: 'labo',
      requires: { talked: 'tanabe:compter' },
      context: 'Tanabe vous montre le schéma du diviseur, une chaîne de cases « ÷ 2 ».',
      statement: [
        { kind: 'p', text: 'Le quartz vibre **8 192 fois par seconde**. Le circuit divise ce nombre par deux, encore et encore, jusqu’à **1 impulsion par seconde**.' },
        { kind: 'p', text: 'Après **dix** divisions, il ne reste que **8** impulsions par seconde. Combien de divisions faut-il **en tout** ?' },
      ],
      spec: {
        kind: 'numeric',
        answer: 13,
        tolerance: 0,
        unit: 'divisions',
        traps: [
          { value: 3, text: 'C’est ce qu’il faut pour aller de 8 à 1. Ajoutez les dix premières.' },
          { value: 10, text: 'Après dix divisions, on en est à 8 : il faut continuer jusqu’à 1.' },
          { value: 14, text: 'Une de trop : 8, puis 4, puis 2, puis 1.' },
        ],
      },
      explanation: [
        { kind: 'formula', expr: '8 192 = 2¹³ ⇒ 13 divisions par deux' },
        { kind: 'p', text: 'Le circuit **compte** les vibrations au lieu de les laisser s’échapper : c’est le travail que fait l’échappement d’une montre mécanique.' },
        { kind: 'note', tone: 'fait', text: 'Les montres à quartz ultérieures adopteront 32 768 Hz, soit 2¹⁵.' },
      ],
      hints: ['Partez de 8, et divisez par deux jusqu’à 1.', '8 → 4 → 2 → 1 : comptez les flèches.', 'Trois divisions de plus, après les dix premières.'],
      effects: [{ giveClue: 'division-13' }],
    },
    {
      id: 'cinq-secondes',
      number: 4,
      title: 'Cinq secondes par mois',
      difficulty: 1,
      category: 'Ordre de grandeur',
      nature: 'historique',
      location: 'labo',
      requires: { talked: 'tanabe:precision' },
      context: 'Tanabe insiste : par mois, pas par jour.',
      statement: [{ kind: 'p', text: 'Seiko annonce un écart d’au plus **5 secondes par mois**. Cela fait combien **par jour**, environ ?' }],
      spec: {
        kind: 'choice',
        choices: ['Environ 5 s par jour', 'Environ 1,7 s par jour', 'Environ 0,17 s par jour'],
        answer: 2,
        remarks: { 0: 'Cinq secondes, c’est pour tout un mois.', 1: 'À 1,7 s par jour, on dépasserait 50 s en un mois.' },
      },
      explanation: [
        { kind: 'formula', expr: '5 ÷ 30 ≈ 0,17 s par jour' },
        { kind: 'p', text: 'Un bon chronomètre mécanique se juge en **secondes** par jour. L’Astron se juge en **dixièmes** de seconde.' },
        { kind: 'note', tone: 'fait', text: 'Plus tard, la norme ISO 3159 (1976) fixera pour les chronomètres mécaniques une marche moyenne comprise entre −4 et +6 s par jour.' },
      ],
      hints: ['Un mois compte environ 30 jours.', 'Cinq secondes à partager entre 30 jours : bien moins d’une seconde chacun.', '5 ÷ 30 = 0,166…'],
      effects: [{ giveClue: 'precision-017' }],
    },
    {
      id: 'chaine',
      number: 5,
      title: 'Le chemin du temps',
      difficulty: 2,
      category: 'Ordonnancement',
      nature: 'historique',
      location: 'assemblage',
      requires: { talked: 'mori:moteur' },
      context: 'Keiko Mori vous tend un plateau de pièces détachées : remettez-les dans l’ordre où le temps les traverse.',
      statement: [
        { kind: 'p', text: 'Remettez dans l’ordre le chemin du temps dans l’Astron, de la source d’énergie jusqu’à l’affichage.' },
        { kind: 'p', text: 'Le quartz **vibre**, le diviseur **compte** ses vibrations, le moteur **avance** à chaque impulsion.' },
      ],
      spec: {
        kind: 'ordering',
        items: [
          { id: 'moteur', label: 'Le moteur pas à pas' },
          { id: 'pile', label: 'La pile' },
          { id: 'aiguilles', label: 'Le rouage et les aiguilles' },
          { id: 'quartz', label: 'Le quartz et son circuit' },
          { id: 'diviseur', label: 'Le diviseur' },
        ],
        answer: ['pile', 'quartz', 'diviseur', 'moteur', 'aiguilles'],
      },
      explanation: [
        { kind: 'p', text: 'Pile → quartz et circuit → diviseur → moteur → rouage et aiguilles.' },
        {
          kind: 'list',
          items: [
            '**Énergie :** la pile tient la place du ressort de barillet.',
            '**Oscillateur :** le quartz tient celle du balancier-spiral.',
            '**Comptage :** le diviseur fait le travail de l’échappement, qui compte les battements.',
            '**Affichage :** le moteur et le rouage mènent les aiguilles, comme le rouage d’une montre mécanique.',
          ],
        },
      ],
      hints: ['D’où vient l’énergie ?', 'Qu’est-ce qui bat, et qu’est-ce qui compte les battements ?', 'Le moteur vient après le diviseur, les aiguilles en dernier.'],
      effects: [{ giveClue: 'chaine-temps' }],
    },
    {
      id: 'quarante-sept',
      number: 6,
      title: 'Quarante-sept minutes',
      difficulty: 2,
      category: 'Déduction',
      nature: 'fiction',
      location: 'boutique',
      requires: { all: [{ clue: 'registre' }, { clue: 'moteur-aimant' }] },
      context: 'Le registre de Shōta est ouvert sur le comptoir. Données construites pour l’exercice.',
      statement: [
        { kind: 'p', text: 'Le soir, l’Astron retarde de **47 minutes**. Le registre des démonstrations de musique :' },
        {
          kind: 'facts',
          items: [
            { term: '10 h 00 – 10 h 20', text: 'enceinte **contre la vitrine** (20 min)' },
            { term: '14 h 00 – 14 h 27', text: 'enceinte **contre la vitrine** (27 min)' },
            { term: '17 h 00 – 17 h 30', text: 'enceinte au fond de la boutique (30 min)' },
          ],
        },
        { kind: 'p', text: 'Quelle cause explique le retard ?' },
      ],
      spec: {
        kind: 'choice',
        choices: [
          'La chaleur de la lampe, qui a ralenti le quartz',
          'Le son de la musique, qui a troublé le quartz',
          'L’aimant de l’enceinte, qui a bloqué le moteur',
          'Une pile trop faible',
        ],
        answer: 2,
        remarks: {
          0: 'La lampe éclaire toute la journée, et la chaleur ne décale un quartz que de fractions de seconde.',
          1: 'À 17 h, la musique jouait aussi : pourtant, ces 30 minutes ne comptent pas dans le retard.',
          3: 'Une pile faible ne s’arrêterait pas 47 minutes pour repartir ensuite.',
        },
      },
      explanation: [
        { kind: 'formula', expr: '20 min + 27 min = 47 min' },
        {
          kind: 'p',
          text: 'Le retard égale exactement le temps passé par l’enceinte **contre la vitrine**. De 17 h à 17 h 30, la musique jouait aussi, mais l’enceinte était loin : aucun retard. Ce n’est donc pas le son, mais la **proximité de l’aimant**.',
        },
        { kind: 'p', text: 'La lampe et la pile agissaient toute la journée, et une dérive thermique du quartz se compte en fractions de seconde. Seul l’aimant explique un arrêt, puis une reprise.' },
      ],
      hints: ['Additionnez les durées du registre.', 'Comparez la démonstration de 17 h aux deux autres.', 'Qu’est-ce qui change selon la place de l’enceinte ?'],
      effects: [{ giveClue: 'cause-aimant' }],
      refs: ['registre', 'moteur-aimant'],
    },
    {
      id: 'bale',
      number: 7,
      title: 'Bâle, avril 1970',
      difficulty: 2,
      category: 'Comparaison de documents',
      nature: 'historique',
      location: 'bale',
      requires: { all: [{ clue: 'beta21' }, { talked: 'jaquet:neuchatel' }] },
      context: 'Votre carnet de Tokyo, le stand du Beta 21 et le compte rendu de Neuchâtel sont sous vos yeux.',
      statement: [{ kind: 'p', text: 'Le quartz est-il une affaire japonaise ? Choisissez les **trois** affirmations exactes.' }],
      spec: {
        kind: 'selection',
        options: [
          { id: 'avant', label: 'L’Astron a été vendue avant la présentation du Beta 21.' },
          { id: 'millions', label: 'Le Beta 21 est déjà produit par millions.' },
          { id: 'frequence', label: 'L’Astron et le Beta 21 vibrent à la même fréquence.' },
          { id: 'moins', label: 'Le quartz est moins régulier que le balancier.' },
          { id: 'neuchatel', label: 'La Suisse et le Japon avaient tous deux des prototypes dès 1967.' },
        ],
        answer: ['avant', 'frequence', 'neuchatel'],
      },
      explanation: [
        { kind: 'p', text: 'Décembre 1969 pour l’Astron, avril 1970 pour le Beta 21 ; 8 192 Hz pour les deux ; et dès 1967, à Neuchâtel, les deux pays présentaient des prototypes. La course est technique, mais aussi industrielle.' },
        { kind: 'note', tone: 'fait', text: 'Environ 6 000 mouvements Beta 21 seront produits : loin des millions.' },
      ],
      hints: ['Comparez les dates.', 'Comparez les fréquences.', 'Relisez le compte rendu de Neuchâtel.'],
      effects: [{ giveClue: 'course' }],
      refs: ['beta21', 'piezo', 'neuchatel-1967'],
    },
    {
      id: 'trente-six',
      number: 8,
      title: 'Trente-six fois',
      difficulty: 1,
      category: 'Calcul',
      nature: 'fiction',
      location: 'bale',
      requires: { all: [{ talked: 'jaquet:chronometre' }, { clue: 'precision-017' }] },
      context: 'Jaquet compare son meilleur chronomètre à l’Astron. Donnée construite pour son chronomètre.',
      statement: [
        {
          kind: 'facts',
          items: [
            { term: 'Chronomètre de Jaquet', text: 'jusqu’à 6 s par jour, soit **180 s par mois**' },
            { term: 'Astron', text: 'au plus **5 s par mois**' },
          ],
        },
        { kind: 'p', text: 'L’écart du chronomètre est combien de fois plus grand ?' },
      ],
      spec: {
        kind: 'numeric',
        answer: 36,
        tolerance: 1,
        unit: 'fois',
        traps: [
          { value: 1.2, text: 'Vous comparez des secondes par jour à des secondes par mois.' },
          { value: 175, text: 'C’est la différence. On demande combien de fois plus grand : divisez.' },
        ],
      },
      explanation: [
        { kind: 'formula', expr: '180 ÷ 5 = 36' },
        { kind: 'p', text: 'Le quartz ne fait pas « un peu mieux » : il change d’ordre de grandeur. Ce n’est pas une curiosité de laboratoire.' },
      ],
      hints: ['Comparez les deux écarts par mois.', 'Combien de fois 5 tient-il dans 180 ?', '180 ÷ 5.'],
      effects: [{ giveClue: 'trente-six-fois' }],
    },
    {
      id: 'article',
      number: 9,
      title: 'L’article',
      difficulty: 2,
      category: 'Présentation de preuves',
      nature: 'fiction',
      location: 'redaction',
      requires: { talked: 'redacteur:article' },
      context: 'Votre rédacteur en chef attend votre conclusion. Il a parié sur la curiosité de laboratoire.',
      statement: [{ kind: 'p', text: 'Choisissez votre conclusion, puis **un indice de votre carnet pour répondre à chacune des trois questions**.' }],
      spec: {
        kind: 'evidence',
        recommendations: [
          {
            id: 'revolution',
            label: 'Le quartz n’est pas une curiosité : c’est un autre principe, bien plus précis, et toute l’industrie devra s’y adapter.',
            outcome: 'juste',
            explanation: 'C’est ce qu’établissent vos pièces : un autre principe, un autre ordre de précision, et une industrie qui s’y met déjà.',
          },
          {
            id: 'precise',
            label: 'La montre à quartz est plus précise que la montre mécanique.',
            outcome: 'partielle',
            explanation: 'C’est exact, mais l’article ne dit ni pourquoi, ni ce que cela change pour l’horlogerie.',
          },
          {
            id: 'fiable',
            label: 'La montre de Ginza a prouvé que le quartz n’est pas fiable.',
            outcome: 'erronee',
            explanation: 'La montre de Ginza a été bloquée par un aimant ; le quartz n’y était pour rien, et un chronomètre mécanique aimanté aurait souffert lui aussi.',
          },
          {
            id: 'japonais',
            label: 'Le quartz est une affaire japonaise : la Suisse n’en a pas besoin.',
            outcome: 'erronee',
            explanation: 'La Suisse a éprouvé ses propres prototypes à Neuchâtel dès 1967 et présente le Beta 21 à Bâle en avril 1970.',
          },
        ],
        questions: ['Comment fonctionne la montre à quartz ?', 'Que vaut sa précision ?', 'Que fait l’industrie ?'],
        requiredTags: [['principe'], ['precision'], ['industrie']],
        count: 3,
        reference: { recommendation: 'revolution', clues: ['chaine-temps', 'trente-six-fois', 'course'] },
      },
      explanation: [
        {
          kind: 'p',
          text: 'Une montre à quartz n’est pas une montre mécanique plus précise : c’est un **autre principe**. Un cristal vibre des milliers de fois plus vite qu’un balancier, un circuit compte au lieu d’un échappement, une pile remplace le ressort. Ses faiblesses ne sont pas celles du balancier.',
        },
        { kind: 'note', tone: 'pedagogique', text: 'Plusieurs combinaisons d’indices sont justes : il suffit d’en choisir un sur le principe, un sur la précision, un sur l’industrie.' },
      ],
      hints: ['Qu’avez-vous appris à Suwa ?', 'Qu’a prouvé la vitrine, réellement ?', 'Que disent Neuchâtel et Bâle ?'],
    },
  ],
  documents: [
    ...QUARTZ.documents.filter((d) => ['astron', 'beta-21'].includes(d.id)),
    {
      id: 'registre-disques',
      title: 'Le registre des démonstrations de Shōta',
      nature: 'fiction',
      description: 'Les démonstrations de disques du 25 décembre 1969. Document inventé, données construites.',
      content: [
        {
          kind: 'facts',
          items: [
            { term: '10 h 00 – 10 h 20', text: 'Nouveautés de la semaine. Enceinte contre la vitrine.' },
            { term: '14 h 00 – 14 h 27', text: 'Disques de Noël. Enceinte contre la vitrine.' },
            { term: '17 h 00 – 17 h 30', text: 'Musique classique. Enceinte au fond (la tante l’a demandé).' },
            { term: 'Fermeture', text: '« L’Astron retarde de 47 min. La tante est furieuse. »' },
          ],
        },
        { kind: 'note', tone: 'fiction', text: 'Document inventé pour l’enquête ; les heures sont des données construites.' },
      ],
    },
  ],
  finale: 'article',
  epilogues: [
    {
      outcome: 'juste',
      title: 'Une révolution',
      blocks: [
        {
          kind: 'p',
          text: 'Votre rédacteur en chef relit l’article deux fois, retire son titre sur la « montre qui s’arrête à Noël », et le remplace par le vôtre. Il perd son pari, et le reconnaît de mauvaise grâce.',
        },
        { kind: 'p', text: 'À Ginza, Fumiko Arai a déplacé l’enceinte de Shōta à l’autre bout de la boutique. Sur l’étiquette de l’Astron, elle a ajouté une ligne : « Craint les aimants, comme toutes les montres. »' },
        { kind: 'note', tone: 'fiction', text: 'Les personnages, la revue et la suite de leur histoire sont inventés.' },
      ],
    },
    {
      outcome: 'partielle',
      title: 'Un article sans enjeu',
      blocks: [
        { kind: 'p', text: 'L’article paraît : la montre à quartz est plus précise. Les lecteurs hochent la tête et tournent la page.' },
        { kind: 'p', text: 'Il fallait dire pourquoi, un autre principe, et ce que cela annonçait pour toute l’industrie.' },
        { kind: 'note', tone: 'fiction', text: 'Les personnages, la revue et la suite de leur histoire sont inventés.' },
      ],
    },
    {
      outcome: 'erronee',
      title: 'La mauvaise leçon',
      blocks: [
        { kind: 'p', text: 'Votre rédacteur en chef est ravi : l’article conforte son pari. L’histoire ne lui donnera pas raison.' },
        { kind: 'p', text: 'La montre de Ginza avait été bloquée par un aimant, pas trahie par son quartz ; et la Suisse elle-même présentait déjà son mouvement à quartz.' },
        { kind: 'note', tone: 'fiction', text: 'Les personnages, la revue et la suite de leur histoire sont inventés.' },
      ],
    },
  ],
  history: [
    {
      kind: 'p',
      text: 'Environ 6 000 mouvements Beta 21 équiperont les montres d’une dizaine de marques suisses. Avec la révolution électronique, l’horlogerie suisse traverse une crise profonde : près de 90 000 emplois à la fin des années 1960, 30 000 à 35 000 dans les années 1980.',
    },
    {
      kind: 'list',
      items: [
        '**1983.** Fusion de l’ASUAG et de la SSIH ; le 1ᵉʳ mars, lancement de la Swatch, montre à quartz en plastique de 51 composants.',
        '**1985.** Nicolas G. Hayek et un groupe d’investisseurs prennent 51 % du groupe, renommé SMH ; il deviendra The Swatch Group en 1998.',
        '**Aujourd’hui.** La montre mécanique n’a pas disparu : elle n’est plus l’instrument le plus précis, mais un objet de savoir-faire.',
      ],
    },
  ],
  sources: [
    // 0 à 9
    ...QUARTZ.sources,
    // 10
    { title: 'Seiko Quartz Astron 35SQ', publisher: 'Seiko Epson', url: 'https://corporate-origin.epson.biz/en/about/history/milestone-products/1969-12-35sq.html' },
    // 11
    { title: 'Effect of Magnetism', publisher: 'Orient Watch (Seiko Epson)', url: 'https://watch-dl1.epson.biz/orient-watch/maintenance/en/ma-ch0300-0001.html' },
    // 12
    { title: 'Astron (wristwatch)', publisher: 'Wikipédia (en)', url: 'https://en.wikipedia.org/wiki/Astron_(wristwatch)' },
  ],
}
