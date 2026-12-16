import { LONGITUDE } from '../../../../data/chroniques/longitude'
import { rect } from '../../engine/geometry'
import type { Adventure } from '../../engine/types'

/**
 * « Le secret de la longitude » au format aventure, en six chapitres :
 * 1. Wapping ; 2. Red Lion Square et Greenwich ; 3. l'atelier de Larcum Kendall (Holborn) ;
 * 4. l'observatoire du roi à Richmond (Kew) ; 5. Plymouth, à bord du Resolution ;
 * 6. retour à Wapping pour le rapport (énigme finale).
 * Conception : docs/chroniques/conception-longitude.md.
 *
 * Part de fiction : l'enquêteur, Margaret Penrose, Samuel Rook, la *Constance* et son
 * journal de bord sont inventés, comme toutes les répliques et les rencontres du joueur.
 * Les instruments décrits sont ceux en usage dans la marine britannique vers 1770 ;
 * l'Almanach nautique est un fait documenté.
 * Les propos de John et William Harrison, Nevil Maskelyne, Larcum Kendall, Stephen
 * Demainbray et William Wales sont imaginés ; les faits qu'ils rapportent sont sourcés
 * (§6 de la conception et `sources`). Les exercices marqués « données construites »
 * (énigmes 4, 9 et 10) sont de la fiction pédagogique, signalée dans leur énoncé.
 * Les décors correspondants : ./scenes.
 */
export const LONGITUDE_ADVENTURE: Adventure = {
  id: 'longitude',
  title: 'Le secret de la longitude',
  start: 'wapping',
  intro: [
    {
      kind: 'p',
      text: 'Londres, fin juin 1772. Une armatrice de Wapping vous fait appeler : l’un de ses navires a manqué son atterrissage, et elle doit décider comment équiper sa flotte.',
    },
    {
      kind: 'note',
      tone: 'fiction',
      title: 'Ce qui est inventé',
      text: 'Votre rôle, Mrs Penrose, Samuel Rook, la *Constance* et son journal de bord sont des inventions. Les instruments, les méthodes et les personnages historiques que vous rencontrerez sont documentés ; le carnet distingue toujours le fait de la fiction.',
    },
  ],
  chapters: [
    { id: 'constance', title: 'Chapitre 1 · La Constance' },
    { id: 'deux-methodes', title: 'Chapitre 2 · Deux méthodes', startsWhen: { clue: 'deux-remedes' } },
    { id: 'la-copie', title: 'Chapitre 3 · La copie', startsWhen: { clue: 'copie-kendall' } },
    { id: 'epreuve-du-roi', title: 'Chapitre 4 · L’épreuve du roi', startsWhen: { clue: 'invitation-kew' } },
    { id: 'depart-k1', title: 'Chapitre 5 · Le départ de K1', startsWhen: { puzzle: 'kew' } },
    { id: 'rapport', title: 'Chapitre 6 · Le rapport', startsWhen: { puzzle: 'lune-montre' } },
  ],
  locations: [
    {
      id: 'wapping',
      name: 'Comptoir Penrose, Wapping',
      caption: 'Wapping, fin juin 1772',
      nature: 'reconstitution',
      description:
        'Le comptoir d’une armatrice, au-dessus des quais de Wapping, sur la rive nord de la Tamise. Le quartier est réel ; la maison Penrose est inventée.',
      map: { x: 63, y: 44 },
    },
    {
      id: 'red-lion',
      name: 'Maison de John Harrison, Red Lion Square',
      caption: 'Red Lion Square, Holborn, juin 1772',
      nature: 'reconstitution',
      description:
        'La maison où John Harrison vit et travaille, à Red Lion Square, dans le quartier de Holborn. Le lieu est historique ; l’intérieur est une reconstitution.',
      map: { x: 31, y: 25 },
      unlockedBy: { clue: 'deux-remedes' },
      journey: 'En fiacre, de Wapping à Holborn, à travers les rues de la Cité…',
    },
    {
      id: 'greenwich',
      name: 'Observatoire royal, Greenwich',
      caption: 'Greenwich, juin 1772, à la nuit tombée',
      nature: 'reconstitution',
      description:
        'L’Observatoire royal, au sommet de la colline de Greenwich, où l’astronome royal Nevil Maskelyne observe et calcule. Le lieu est historique ; l’intérieur est une reconstitution.',
      map: { x: 86, y: 73 },
      unlockedBy: { clue: 'deux-remedes' },
      journey: 'En barque sur la Tamise, de Wapping à Greenwich, au fil de la marée…',
    },
    {
      id: 'kendall',
      name: 'Atelier de Larcum Kendall, Furnival’s Inn Court',
      caption: 'Furnival’s Inn Court, Holborn, début juillet 1772',
      nature: 'reconstitution',
      description:
        'L’atelier de l’horloger Larcum Kendall, à Furnival’s Inn Court, près des barres de Holborn. L’adresse est historique ; l’intérieur est une reconstitution.',
      map: { x: 37, y: 31 },
      unlockedBy: { all: [{ puzzle: 'reste' }, { puzzle: 'registre' }, { clue: 'copie-kendall' }] },
      journey: 'Jusqu’à Holborn, puis à pied sous le porche de Furnival’s Inn, dans une cour où l’on entend limer…',
    },
    {
      id: 'kew',
      name: 'Observatoire du roi, Richmond (Kew)',
      caption: 'Observatoire du roi, Richmond, juillet 1772',
      nature: 'reconstitution',
      description:
        'L’observatoire que George III a fait bâtir dans le vieux parc royal de Richmond, près de Kew. Le lieu est historique ; l’aménagement de la salle est une reconstitution.',
      map: { x: 4, y: 35 },
      unlockedBy: { clue: 'invitation-kew' },
      journey: 'En voiture, vers l’ouest, jusqu’aux pelouses du vieux parc royal de Richmond, au bord de la Tamise…',
    },
    {
      id: 'plymouth',
      name: 'Rade de Plymouth, à bord du Resolution',
      caption: 'Rade de Plymouth, 12 juillet 1772',
      nature: 'reconstitution',
      description:
        'Le pont du HMS Resolution, au mouillage dans la rade de Plymouth, à la veille du départ du second voyage de James Cook. Le navire et la date sont historiques ; la scène est une reconstitution.',
      map: { x: 13, y: 83 },
      unlockedBy: { puzzle: 'kew' },
      journey: 'Plusieurs jours de diligence par la route de l’ouest, puis une chaloupe à travers la rade, sous un ciel d’ardoise…',
    },
  ],
  hotspots: [
    {
      id: 'journal-bord',
      location: 'wapping',
      label: 'Journal de bord de la Constance',
      nature: 'fiction',
      shape: rect(420, 535, 645, 640),
      examine: [
        {
          kind: 'p',
          text: 'Un registre relié de toile, tenu par le second. Chaque jour : le cap, la vitesse filée au loch, les vents ; à midi, la latitude observée et l’heure lue à la montre du capitaine.',
        },
        { kind: 'quote', text: 'Midi vrai à bord. Montre du capitaine : 2 h 36 de l’après-midi, heure de Londres.', cite: 'Journal de la *Constance*, 12 juin 1772 (document inventé)' },
      ],
      effects: [{ giveClue: 'journal-midi' }],
      puzzle: 'midi-a-bord',
    },
    {
      id: 'montre-capitaine',
      location: 'wapping',
      label: 'Montre du capitaine',
      nature: 'reconstitution',
      shape: rect(650, 530, 765, 640),
      examine: [
        {
          kind: 'p',
          text: 'Une montre de poche anglaise ordinaire, à échappement à roue de rencontre, en boîtier d’argent. Rien n’y compense les écarts de température ni les secousses du navire.',
        },
        {
          kind: 'p',
          text: 'Elle suffit à la vie à terre. Rien n’indique qu’elle puisse garder l’heure de Londres pendant des semaines de mer.',
        },
      ],
    },
    {
      id: 'compas',
      location: 'wapping',
      label: 'Compas de route',
      nature: 'reconstitution',
      shape: rect(770, 530, 885, 640),
      examine: [
        {
          kind: 'p',
          text: 'Un compas magnétique dans sa boîte de bois, monté sur une suspension à la cardan pour rester horizontal malgré le roulis. Il donne le **cap** suivi par le navire.',
        },
      ],
    },
    {
      id: 'loch',
      location: 'wapping',
      label: 'Loch et ligne',
      nature: 'reconstitution',
      shape: rect(95, 735, 245, 925),
      examine: [
        {
          kind: 'p',
          text: 'Une planchette lestée, le bateau de loch, au bout d’une ligne à nœuds régulièrement espacés, enroulée sur un touret. On la jette par l’arrière et l’on compte les nœuds filés pendant l’écoulement d’une petite ampoulette : on obtient la **vitesse** du navire.',
        },
      ],
    },
    {
      id: 'ampoulettes',
      location: 'wapping',
      label: 'Ampoulettes',
      nature: 'reconstitution',
      shape: rect(740, 195, 885, 320),
      examine: [
        {
          kind: 'p',
          text: 'Des sabliers de bord : un grand pour compter les demi-heures du quart, un petit pour la mesure du loch. Ils mesurent le **temps écoulé**, pas l’heure qu’il est.',
        },
      ],
    },
    {
      id: 'octant',
      location: 'wapping',
      label: 'Octant',
      nature: 'reconstitution',
      shape: rect(475, 95, 665, 225),
      examine: [
        {
          kind: 'p',
          text: 'Un octant à réflexion, en bois et laiton. Ses miroirs amènent l’image d’un astre sur l’horizon pour en mesurer la hauteur : c’est l’instrument de la **latitude**. Entre des mains exercées, il sert aussi à mesurer la distance de la Lune aux étoiles.',
        },
      ],
    },
    {
      id: 'almanach',
      location: 'wapping',
      label: 'Almanach nautique',
      nature: 'historique',
      shape: rect(605, 220, 735, 320),
      examine: [
        {
          kind: 'p',
          text: '*The Nautical Almanac and Astronomical Ephemeris* pour l’année 1772. Publié depuis l’année 1767 à l’initiative de Nevil Maskelyne, astronome royal, il donne les **distances de la Lune** au Soleil et à certaines étoiles, calculées à l’avance pour l’heure de Greenwich.',
        },
        { kind: 'note', tone: 'fiction', text: 'Mrs Penrose l’a acheté sur le conseil d’un capitaine, sans que personne à bord sache s’en servir.' },
      ],
      effects: [{ giveClue: 'almanach' }],
    },
    {
      id: 'sonde',
      location: 'wapping',
      label: 'Plomb de sonde',
      nature: 'reconstitution',
      shape: rect(1175, 815, 1330, 945),
      examine: [
        {
          kind: 'p',
          text: 'Un plomb de sonde et sa ligne. On mesure la **profondeur** ; le suif garni au creux du plomb rapporte un peu du fond, sable, coquilles ou gravier, qui aide à reconnaître les approches d’une côte.',
        },
      ],
    },
    {
      id: 'horloge-parquet',
      location: 'wapping',
      label: 'Horloge de parquet',
      nature: 'reconstitution',
      shape: rect(1465, 350, 1592, 905),
      examine: [
        {
          kind: 'p',
          text: 'Une horloge de parquet à long balancier. Son pendule d’environ un mètre bat la **seconde** ; posée sur un sol immobile, elle garde l’heure de Londres à quelques secondes près d’un jour à l’autre.',
        },
        {
          kind: 'note',
          tone: 'principe',
          text: 'La régularité d’un pendule tient à la pesanteur seule. À bord, le roulis et le tangage s’y ajoutent et le dérèglent : les horloges à pendule essayées en mer au XVIIe siècle, notamment celles de Huygens, n’ont pas donné de résultat sûr. Une horloge de marine doit se passer de pendule.',
        },
      ],
    },
    {
      id: 'chat',
      location: 'wapping',
      label: 'Le chat du comptoir',
      nature: 'fiction',
      shape: rect(1030, 830, 1172, 935),
      examine: [
        {
          kind: 'p',
          text: 'Le chat du comptoir dort dans le rai de soleil. La nuit, il chasse les rats qui montent des entrepôts ; le jour, il ne se dérange pour personne, pas même pour Mrs Penrose.',
        },
      ],
    },
    {
      id: 'carte',
      location: 'wapping',
      label: 'Carte de l’Atlantique',
      nature: 'reconstitution',
      shape: rect(80, 115, 435, 395),
      examine: [
        {
          kind: 'p',
          text: 'Une carte marine de l’Atlantique Nord. La route de la *Constance* y est tracée au crayon, point après point. Les latitudes, observées chaque midi, sont sûres. Les longitudes, elles, sont celles de la montre du capitaine.',
        },
      ],
    },
    {
      id: 'fenetre',
      location: 'wapping',
      label: 'Fenêtre sur la Tamise',
      nature: 'reconstitution',
      shape: rect(1015, 110, 1440, 600),
      examine: [
        {
          kind: 'p',
          text: 'Les quais de Wapping, sur la rive nord de la Tamise, en aval de la Tour de Londres : entrepôts, cordiers, avitailleurs, et une forêt de mâts. Les navires mouillés dans le fleuve déchargent sur des allèges.',
        },
      ],
    },
    {
      id: 'gazette',
      location: 'wapping',
      label: 'Gazette encadrée',
      nature: 'reconstitution',
      shape: rect(1455, 175, 1595, 345),
      examine: [
        {
          kind: 'p',
          text: 'Une vieille gazette encadrée par feu Mr Penrose : elle rappelle les récompenses promises en 1714 par le Parlement à qui trouverait la longitude en mer.',
        },
      ],
      document: 'acte-1714',
      effects: [{ giveClue: 'longitude-act' }],
    },

    /* ---------- Red Lion Square ---------- */
    {
      id: 'regulateur',
      location: 'red-lion',
      label: 'Pendule à grille',
      nature: 'reconstitution',
      shape: rect(55, 115, 235, 905),
      examine: [
        {
          kind: 'p',
          text: 'Une pendule de précision à long balancier, dans sa caisse d’acajou. Par la vitre, on voit que la verge n’est pas une simple tige : des barreaux de **laiton** et d’**acier** alternent, reliés en haut et en bas.',
        },
        {
          kind: 'note',
          tone: 'fait',
          text: 'Harrison a mis au point ce pendule « à grille » dans les années 1720, avant ses horloges de marine. La pendule dessinée ici est une reconstitution.',
        },
      ],
      puzzle: 'grille',
    },
    {
      id: 'fenetre-square',
      location: 'red-lion',
      label: 'Fenêtre sur Red Lion Square',
      nature: 'reconstitution',
      shape: rect(300, 105, 560, 525),
      examine: [
        {
          kind: 'p',
          text: 'Red Lion Square, au nord de High Holborn : une place bordée de maisons de brique, un jardin clos de grilles au centre. Le jour baisse ; on allume les lanternes.',
        },
        { kind: 'note', tone: 'fait', text: 'Harrison habite la place ; il y mourra le 24 mars 1776. Une plaque commémorative y rappelle aujourd’hui son souvenir.' },
      ],
    },
    {
      id: 'principles',
      location: 'red-lion',
      label: 'Les « Principles » de 1767',
      nature: 'historique',
      shape: rect(630, 245, 870, 365),
      examine: [
        {
          kind: 'p',
          text: '*The Principles of Mr Harrison’s Time-keeper*, publié en 1767 par ordre du Board of Longitude : la description de H4, que Harrison a dû dévoiler devant des experts en août 1765, avec des planches gravées.',
        },
      ],
      document: 'gravure-h4',
    },
    {
      id: 'remarks',
      location: 'red-lion',
      label: 'Le pamphlet de Harrison',
      nature: 'historique',
      shape: rect(585, 515, 725, 632),
      examine: [
        {
          kind: 'p',
          text: 'Une liasse de *Remarks on a Pamphlet lately published by the Rev. Mr. Maskelyne*. Harrison y répond en 1767 au compte rendu de l’astronome royal sur l’épreuve de H4 à Greenwich. La seconde édition est datée de Red Lion Square, le 23 juin 1767.',
        },
      ],
      document: 'remarks-1767',
    },
    {
      id: 'coffret-h5',
      location: 'red-lion',
      label: 'Un coffret vide',
      nature: 'reconstitution',
      shape: rect(805, 515, 965, 632),
      examine: [
        {
          kind: 'p',
          text: 'Un coffret garni de velours, vide, et l’empreinte ronde d’une montre dans le capiton. La cinquième montre de Harrison, **H5**, achevée vers 1770, n’est pas ici.',
        },
      ],
      effects: [{ giveClue: 'h5-kew' }],
    },
    {
      id: 'etabli',
      location: 'red-lion',
      label: 'L’établi',
      nature: 'reconstitution',
      shape: rect(560, 640, 985, 885),
      examine: [
        {
          kind: 'p',
          text: 'Limes, brucelles, tour à pivoter, un étau à main, des rognures de laiton. Une montre ordinaire attend, ouverte : on y reconnaît la roue de rencontre et ses palettes, l’échappement que Harrison a profondément transformé dans H4.',
        },
      ],
    },
    {
      id: 'portrait',
      location: 'red-lion',
      label: 'Portrait de John Harrison',
      nature: 'historique',
      shape: rect(1135, 105, 1325, 322),
      examine: [
        {
          kind: 'p',
          text: 'Le portrait du maître de maison, peint par Thomas King vers 1767.',
        },
        { kind: 'note', tone: 'fiction', text: 'Le tableau existe et se trouve aujourd’hui à Greenwich ; on ignore où il était accroché en 1772.' },
      ],
      document: 'portrait-harrison',
    },

    /* ---------- Greenwich ---------- */
    {
      id: 'lunette',
      location: 'greenwich',
      label: 'Lunette pointée vers la Lune',
      nature: 'reconstitution',
      shape: rect(75, 115, 425, 885),
      examine: [
        {
          kind: 'p',
          text: 'Une lunette sur son pied, tournée vers la Lune qui monte au-dessus de la Tamise. Jour après jour, la Lune se déplace parmi les étoiles d’environ **13 degrés** : c’est l’aiguille de l’horloge céleste dont parle Mr Maskelyne.',
        },
      ],
      puzzle: 'lune',
    },
    {
      id: 'pendule-transit',
      location: 'greenwich',
      label: 'La pendule de l’Observatoire',
      nature: 'reconstitution',
      shape: rect(440, 195, 585, 885),
      examine: [
        {
          kind: 'p',
          text: 'La pendule de l’Observatoire, corrigée chaque jour d’après le passage des étoiles au méridien. C’est à elle que H4 fut comparée, jour après jour, en 1766 et 1767.',
        },
      ],
    },
    {
      id: 'instrument-passages',
      location: 'greenwich',
      label: 'L’instrument des passages',
      nature: 'reconstitution',
      shape: rect(595, 95, 765, 545),
      examine: [
        {
          kind: 'p',
          text: 'Une lunette montée sur un axe est-ouest, entre deux piliers de pierre : elle ne peut pivoter que dans le plan du **méridien**. On note l’instant exact où une étoile franchit les fils tendus dans l’oculaire.',
        },
        { kind: 'note', tone: 'principe', text: 'La Terre tourne régulièrement : chaque étoile repasse au méridien à intervalle fixe. Les étoiles servent ainsi d’horloge de référence, et la pendule de l’Observatoire se corrige d’après elles.' },
      ],
    },
    {
      id: 'registre',
      location: 'greenwich',
      label: 'Le compte rendu de 1767',
      nature: 'historique',
      shape: rect(775, 520, 965, 655),
      examine: [
        {
          kind: 'p',
          text: 'Un exemplaire du compte rendu que Maskelyne publia en 1767, par ordre des commissaires de la longitude, sur la marche de la montre de Harrison à l’Observatoire, du 6 mai 1766 au 4 mars 1767, avec les observations.',
        },
      ],
      document: 'account-1767',
    },
    {
      id: 'almanachs',
      location: 'greenwich',
      label: 'Les almanachs',
      nature: 'historique',
      shape: rect(975, 515, 1105, 655),
      examine: [
        {
          kind: 'p',
          text: 'Les volumes du *Nautical Almanac*, depuis le premier, pour l’année 1767. Chaque page donne, de trois heures en trois heures de Greenwich, la distance de la Lune au Soleil ou à quelques étoiles brillantes.',
        },
      ],
      effects: [{ giveClue: 'almanach' }],
    },
    {
      id: 'boite-h4',
      location: 'greenwich',
      label: 'La boîte vitrée',
      nature: 'reconstitution',
      shape: rect(1330, 540, 1495, 665),
      examine: [
        {
          kind: 'p',
          text: 'Une boîte vitrée, sur le modèle de celle où H4 fut gardée pendant l’épreuve : une vitre au couvercle, une autre sur le côté, et des serrures dont les officiers de l’hôpital de Greenwich avaient la clé.',
        },
        {
          kind: 'note',
          tone: 'fait',
          text: 'D’après Harrison, la boîte fut posée dans l’embrasure d’une fenêtre exposée au sud-est, tandis que le thermomètre restait dans une partie ombragée de la pièce. C’est sa version, publiée en 1767.',
        },
      ],
    },
    {
      id: 'vue-greenwich',
      location: 'greenwich',
      label: 'Fenêtre sur la Tamise',
      nature: 'reconstitution',
      shape: rect(1330, 105, 1595, 525),
      examine: [
        {
          kind: 'p',
          text: 'Du haut de la colline, la Tamise fait une boucle sous la Lune. En contrebas, les bâtiments de l’hôpital royal des marins ; au loin, les feux des navires au mouillage.',
        },
      ],
    },

    /* ---------- Atelier Kendall ---------- */
    {
      id: 'fenetre-furnival',
      location: 'kendall',
      label: 'La fenêtre d’établi',
      nature: 'reconstitution',
      shape: rect(60, 100, 620, 470),
      examine: [
        {
          kind: 'p',
          text: 'Une large fenêtre à petits carreaux, au-dessus de l’établi : l’horloger travaille à la lumière du jour, qui rase les pièces et en fait voir chaque trait de lime. Dehors, la cour de Furnival’s Inn, ses briques et ses fenêtres d’études de juristes.',
        },
        { kind: 'note', tone: 'fait', text: 'En 1765, Kendall demeure au n° 6 de Furnival’s Inn Court, près des barres de Holborn ; il mourra à Furnival’s Inn Court en 1790.' },
      ],
    },
    {
      id: 'pieces-k1',
      location: 'kendall',
      label: 'Pièces sous la loupe',
      nature: 'reconstitution',
      shape: rect(290, 500, 490, 610),
      examine: [
        {
          kind: 'p',
          text: 'Sur un papier de soie : une roue d’échappement en acier trempé, une petite fusée, un spiral bleui, et deux palettes minuscules qui jettent des éclats sous la loupe. Ce sont des **diamants**, taillés pour résister à l’usure du frottement.',
        },
        {
          kind: 'note',
          tone: 'fait',
          text: 'Dans K1 comme dans H4, l’échappement à roue de rencontre transformé par Harrison a des palettes de diamant et une roue d’échappement en acier trempé ; le balancier porte un spiral d’acier bleui et un compensateur bimétallique.',
        },
        {
          kind: 'note',
          tone: 'fiction',
          text: 'On ignore ce que Kendall avait sur l’établi en juillet 1772. Le document joint est une photographie de H4 telle qu’on la voit aujourd’hui à Greenwich : un anachronisme assumé, pour comparer.',
        },
      ],
      document: 'mouvement-h4',
    },
    {
      id: 'tour-kendall',
      location: 'kendall',
      label: 'Le tour d’horloger',
      nature: 'reconstitution',
      shape: rect(515, 480, 700, 610),
      examine: [
        {
          kind: 'p',
          text: 'Un petit tour d’horloger mû par un archet : d’une main on fait tourner la pièce, de l’autre on tient le burin. On y façonne les axes et les pivots des roues.',
        },
        { kind: 'p', text: 'Une montre de marine, c’est des centaines d’heures de ce travail, par un seul homme qui sait exactement ce qu’il fait.' },
      ],
    },
    {
      id: 'registre-kendall',
      location: 'kendall',
      label: 'Le livre de comptes',
      nature: 'fiction',
      shape: rect(770, 500, 950, 610),
      examine: [
        {
          kind: 'p',
          text: 'Le livre de comptes de l’atelier est ouvert. Une ligne retient l’œil :',
        },
        { kind: 'quote', text: 'Board of Longitude. Copie de la montre de Mr Harrison : 450 £. Pour le réglage, neuf mois : 50 £.', cite: 'Livre de comptes de l’atelier (document inventé)' },
        { kind: 'note', tone: 'fiction', text: 'Le livre est inventé ; les sommes sont celles que donnent les Royal Museums Greenwich pour K1.' },
      ],
      effects: [{ giveClue: 'k1-cout' }],
      puzzle: 'flotte',
    },
    {
      id: 'gravure-atelier',
      location: 'kendall',
      label: 'La planche de H4',
      nature: 'reconstitution',
      shape: rect(670, 140, 910, 390),
      examine: [
        {
          kind: 'p',
          text: 'Une planche gravée du mouvement de H4, épinglée au mur, couverte de cotes au crayon. Kendall a dû refaire chaque pièce d’après l’original : la copie devait être fidèle, pièce pour pièce.',
        },
        { kind: 'note', tone: 'fiction', text: 'On ignore quelles planches ou quels dessins Kendall avait sous les yeux.' },
      ],
      document: 'gravure-h4',
    },
    {
      id: 'fournitures',
      location: 'kendall',
      label: 'L’étagère des fournitures',
      nature: 'reconstitution',
      shape: rect(1290, 120, 1570, 470),
      examine: [
        {
          kind: 'p',
          text: 'Des boîtes étiquetées à la plume : ressorts, fusées, spiraux, pierres, laiton en feuilles. Les montres ordinaires se font à Londres par une chaîne d’artisans ; une montre de marine, elle, demande un maître qui reprenne et ajuste chaque pièce.',
        },
      ],
    },

    /* ---------- Observatoire du roi, Richmond ---------- */
    {
      id: 'pendule-shelton',
      location: 'kew',
      label: 'La pendule de l’observatoire',
      nature: 'reconstitution',
      shape: rect(60, 130, 240, 905),
      examine: [
        { kind: 'p', text: 'Une pendule astronomique dont le balancier bat la seconde. C’est l’horloge de référence de l’observatoire : on la corrige d’après les étoiles, et l’on compare à elle toute autre montre.' },
        { kind: 'note', tone: 'fait', text: 'Pour le passage de Vénus de 1769, l’heure exacte fut prise à l’observatoire sur une pendule de John Shelton, réglée au préalable par des observations astronomiques.' },
      ],
    },
    {
      id: 'fenetre-parc',
      location: 'kew',
      label: 'Fenêtre sur le parc',
      nature: 'reconstitution',
      shape: rect(290, 90, 630, 560),
      examine: [
        {
          kind: 'p',
          text: 'Le vieux parc royal de Richmond, l’Old Deer Park : des pelouses, des bouquets d’arbres, la Tamise au loin. L’observatoire se dresse seul au milieu de l’herbe, loin des fumées de Londres.',
        },
      ],
    },
    {
      id: 'passage-venus',
      location: 'kew',
      label: 'Le passage de Vénus',
      nature: 'reconstitution',
      shape: rect(670, 140, 890, 340),
      examine: [
        { kind: 'p', text: 'Un dessin encadré : le disque du Soleil et, sur son bord, la petite tache noire de Vénus.' },
        {
          kind: 'note',
          tone: 'fait',
          text: 'L’observatoire, dessiné par l’architecte William Chambers, fut achevé en 1769 pour que George III y observe le passage de Vénus devant le Soleil, le 3 juin de cette année-là. Le dessin, lui, est imaginé.',
        },
      ],
      effects: [{ giveClue: 'kew-observatoire' }],
    },
    {
      id: 'cahier-comparaisons',
      location: 'kew',
      label: 'Le cahier des comparaisons',
      nature: 'fiction',
      shape: rect(690, 520, 890, 630),
      examine: [
        {
          kind: 'p',
          text: 'Un cahier tenu jour après jour : la date, l’heure de la pendule, l’heure lue à la montre, l’écart. Mr Demainbray y a recopié, à votre intention, un exercice sur deux montres.',
        },
        { kind: 'note', tone: 'fiction', text: 'Les chiffres de l’exercice sont construits pour la leçon. Les relevés réels de l’épreuve de H5 ne sont pas reproduits ici.' },
      ],
      puzzle: 'kew',
    },
    {
      id: 'armoire-h5',
      location: 'kew',
      label: 'L’armoire fermée',
      nature: 'reconstitution',
      shape: rect(945, 290, 1115, 725),
      examine: [
        {
          kind: 'p',
          text: 'Une armoire d’acajou, fermée à clé. Derrière la vitre, sur un coussin, une grosse montre d’argent : **H5**, la cinquième de Harrison, celle dont le coffret de Red Lion Square garde l’empreinte.',
        },
        {
          kind: 'note',
          tone: 'fait',
          text: 'H5, achevée vers 1770, ressemble beaucoup à H4 : remontoir de 7,5 secondes sur la quatrième roue, échappement à palettes de diamant, longue lame bimétallique de compensation.',
        },
      ],
    },
    {
      id: 'lunette-meridienne',
      location: 'kew',
      label: 'La lunette méridienne',
      nature: 'reconstitution',
      shape: rect(1360, 110, 1585, 770),
      examine: [
        {
          kind: 'p',
          text: 'Sous une trappe ouverte dans le toit, une lunette montée entre deux piliers, sur un axe est-ouest : elle ne pivote que dans le plan du méridien. L’instant où une étoile y passe donne l’heure, et la pendule se corrige d’après elle.',
        },
      ],
    },

    /* ---------- Plymouth, HMS Resolution ---------- */
    {
      id: 'coffre-k1',
      location: 'plymouth',
      label: 'Le coffre de K1',
      nature: 'reconstitution',
      shape: rect(550, 640, 790, 800),
      examine: [
        { kind: 'p', text: 'Un coffre de bois sombre, bordé de laiton. Dedans, suspendue, la copie de Mr Kendall : **K1**. On ne l’ouvre que pour la remonter et la comparer aux autres montres.' },
        {
          kind: 'note',
          tone: 'fait',
          text: 'Selon le Board of Longitude, le commandant, le premier lieutenant et l’astronome de chaque navire ont chacun une clé des coffres des montres, et doivent être présents à leur remontage et à leur comparaison.',
        },
      ],
      effects: [{ giveClue: 'k1-cles' }],
    },
    {
      id: 'registre-remontage',
      location: 'plymouth',
      label: 'Le registre des montres',
      nature: 'reconstitution',
      shape: rect(800, 660, 940, 800),
      examine: [
        {
          kind: 'p',
          text: 'Un registre neuf, aux colonnes tracées à la règle : jour, heure du remontage, comparaison des montres entre elles, puis avec les observations astronomiques.',
        },
        { kind: 'note', tone: 'fait', text: 'Ce cahier est dessiné pour le jeu ; des registres d’observation de ce voyage sont conservés dans les papiers du Board of Longitude, à la bibliothèque de l’université de Cambridge.' },
      ],
    },
    {
      id: 'octant-wales',
      location: 'plymouth',
      label: 'L’octant de Mr Wales',
      nature: 'reconstitution',
      shape: rect(955, 610, 1100, 790),
      examine: [
        {
          kind: 'p',
          text: 'Un octant à réflexion posé sur l’habitacle du compas. Il sert à la hauteur des astres, donc à la latitude, et à la mesure des distances lunaires, qui donnent l’heure de Greenwich sans montre.',
        },
      ],
    },
    {
      id: 'drake-island',
      location: 'plymouth',
      label: 'L’île de Drake',
      nature: 'historique',
      shape: rect(240, 330, 520, 460),
      examine: [
        {
          kind: 'p',
          text: 'Une île rocheuse au milieu de la rade. On distingue une tente et un pavillon : c’est là que les astronomes du voyage ont installé une pendule et un quart de cercle.',
        },
        {
          kind: 'note',
          tone: 'fait',
          text: 'Du 29 juin au 9 juillet 1772, des hauteurs égales du Soleil y sont observées, et les montres du voyage comparées à la pendule astronomique, pour connaître leur marche avant le départ.',
        },
      ],
      effects: [{ giveClue: 'marche-plymouth' }],
    },
    {
      id: 'adventure',
      location: 'plymouth',
      label: 'L’Adventure',
      nature: 'historique',
      shape: rect(690, 190, 910, 470),
      examine: [
        {
          kind: 'p',
          text: 'Le second navire de l’expédition, l’*Adventure*, commandé par Tobias Furneaux, attend lui aussi le vent. À son bord, l’astronome William Bayly garde deux montres de John Arnold.',
        },
      ],
    },
    {
      id: 'ville-plymouth',
      location: 'plymouth',
      label: 'Plymouth et sa citadelle',
      nature: 'reconstitution',
      shape: rect(1330, 250, 1590, 460),
      examine: [
        {
          kind: 'p',
          text: 'Les toits de Plymouth, la citadelle sur sa hauteur, les pelouses du Hoe qui descendent vers la mer. Un port de guerre : on y arme et l’on y ravitaille les vaisseaux qui partent vers l’Atlantique.',
        },
      ],
    },
  ],
  characters: [
    {
      id: 'penrose',
      name: 'Margaret Penrose',
      role: 'Armatrice à Wapping, votre commanditaire.',
      nature: 'fiction',
      personality: 'Pragmatique et pressée : elle raisonne en livres sterling et en jours de mer.',
      location: 'wapping',
      figure: rect(892, 352, 1022, 905),
      topics: [
        {
          id: 'constance',
          label: 'La Constance',
          lines: [
            { speaker: 'penrose', text: 'Asseyez-vous. La *Constance* rentre de la Jamaïque. Elle devait reconnaître le cap Lizard : elle a vu les îles Scilly trois jours plus tôt que prévu. De jour, Dieu merci.' },
            { speaker: 'penrose', mood: 'contrarie', text: 'Mon capitaine jure par sa montre, mon maître d’équipage par son loch. L’un des deux se trompe, et je veux savoir lequel avant de renvoyer mes navires en mer.' },
            { speaker: 'vous', text: 'Puis-je consulter le journal de bord ?' },
            { speaker: 'penrose', text: 'Il est sur le bureau. Mr Rook vous dira le reste.' },
          ],
          effects: [{ giveClue: 'atterrissage' }],
        },
        {
          id: 'montre',
          label: 'La montre du capitaine',
          requires: { talked: 'penrose:constance' },
          lines: [
            { speaker: 'penrose', text: 'Une bonne montre de Londres, qui m’a coûté plus cher qu’une voile de misaine. Le capitaine ne s’en sépare jamais.' },
            { speaker: 'penrose', mood: 'pensif', text: 'Si elle est fausse, à quoi bon payer davantage pour une autre ?' },
          ],
        },
        {
          id: 'remedes',
          label: 'Les remèdes proposés',
          requires: { puzzle: 'estime' },
          lines: [
            { speaker: 'penrose', text: 'On me propose deux remèdes. À Holborn, Mr Harrison et son fils assurent qu’une montre peut garder l’heure de Londres en mer. À Greenwich, l’astronome royal publie un almanach qui la tire de la Lune.' },
            { speaker: 'penrose', mood: 'pensif', text: 'Une montre de cette qualité coûte une fortune, et un officier capable de calculer les distances lunaires ne se trouve pas sur chaque quai. Allez voir les uns et les autres.' },
            { speaker: 'penrose', text: 'Voici deux lettres de recommandation : l’une pour Red Lion Square, l’autre pour l’Observatoire. Prenez une barque pour Greenwich, un fiacre pour Holborn.' },
          ],
          effects: [{ giveClue: 'deux-remedes' }],
        },
        {
          id: 'rapport',
          label: 'Votre rapport',
          requires: { puzzle: 'lune-montre' },
          lines: [
            { speaker: 'penrose', text: 'Vous voilà enfin, et hâlé comme un gabier. Mes navires repartent à l’automne : que dois-je acheter, et à qui dois-je me fier ?' },
            { speaker: 'penrose', mood: 'pensif', text: 'Pas de beaux discours. Une recommandation, et trois pièces de votre carnet pour l’appuyer. Je paierai sur preuves, comme le Board.' },
          ],
          puzzle: 'rapport',
        },
      ],
      reactions: [
        {
          clue: 'k1-cout',
          lines: [{ speaker: 'penrose', mood: 'surpris', text: 'Cinq cents livres pour une seule montre ! C’est le prix d’un petit navire. Et j’en ai six.' }],
        },
        {
          clue: 'k2-simplifiee',
          lines: [{ speaker: 'penrose', mood: 'pensif', text: 'Deux cents livres, voilà qui me parle davantage. Mais une montre qui n’a pas fait ses preuves, je l’ai déjà : elle est dans la poche de mon capitaine.' }],
        },
        {
          clue: 'controle-lunaires',
          lines: [{ speaker: 'penrose', mood: 'pensif', text: 'Ainsi la Lune surveille la montre. Il me faudra donc des officiers instruits, montre ou pas.' }],
        },
        {
          clue: 'longitude-montre',
          lines: [{ speaker: 'penrose', mood: 'contrarie', text: 'Trente-neuf degrés ouest. Je ne sais pas lire ces chiffres ; je sais lire un retard de trois jours.' }],
        },
        {
          clue: 'montre-avance',
          lines: [
            { speaker: 'penrose', mood: 'surpris', text: 'Une montre qui avance, et personne à bord pour s’en apercevoir. Alors à quoi sert-elle ?' },
            { speaker: 'vous', text: 'À rien, tant qu’on ne connaît pas sa marche. C’est peut-être tout le secret.' },
          ],
        },
      ],
      noReaction: [{ speaker: 'penrose', mood: 'pensif', text: 'Je ne vois pas ce que cela change à mes affaires.' }],
    },
    {
      id: 'rook',
      name: 'Samuel Rook',
      role: 'Maître d’équipage de la Constance.',
      nature: 'fiction',
      personality: 'Marin bourru, fidèle à son capitaine, méfiant envers les savants.',
      location: 'wapping',
      figure: rect(228, 428, 412, 905),
      topics: [
        {
          id: 'montre',
          label: 'La montre du capitaine',
          lines: [
            { speaker: 'rook', mood: 'sourire', text: 'Réglée à Londres le jour du départ, et jamais elle n’a bronché ! Le capitaine la remontait chaque matin, comme on dit sa prière.' },
            { speaker: 'vous', text: 'Et depuis, l’a-t-on comparée à une autre heure ?' },
            { speaker: 'rook', mood: 'contrarie', text: 'Comparée à quoi ? En mer, il n’y a pas d’horloge de paroisse.' },
          ],
          effects: [{ giveClue: 'montre-londres' }],
        },
        {
          id: 'estime',
          label: 'La route du navire',
          requires: { clue: 'montre-avance' },
          lines: [
            { speaker: 'rook', text: 'Le second tenait l’estime, comme sur tout navire honnête, et je filais le loch moi-même.' },
            { speaker: 'rook', mood: 'pensif', text: 'Seulement, l’estime ne voit pas les courants. Après six semaines, on ne la croit plus qu’à moitié.' },
            { speaker: 'vous', text: 'Et la montre, vous la croyiez tout à fait.' },
            { speaker: 'rook', mood: 'contrarie', text: '… Oui. Montrez-moi donc ce qu’il faut pour tenir l’estime, puisque vous êtes si savant.' },
          ],
        },
      ],
      reactions: [
        {
          clue: 'longitude-montre',
          requires: { clue: 'atterrissage' },
          lines: [
            { speaker: 'rook', text: 'Trente-neuf ouest : c’est bien ce que le capitaine a porté au journal ce jour-là.' },
            { speaker: 'rook', mood: 'surpris', text: 'Mais si nous avons vu les Scilly trois jours plus tôt qu’il ne le croyait, c’est que nous étions plus à l’est…' },
            { speaker: 'vous', text: 'Alors la montre donnait une heure de Londres trop tardive. Elle avançait, et vous plaçait trop à l’ouest.' },
            { speaker: 'rook', mood: 'pensif', text: 'Une montre de Londres qui avance… Le capitaine ne voudra jamais l’entendre.' },
          ],
          effects: [{ giveClue: 'montre-avance' }],
        },
        {
          clue: 'atterrissage',
          lines: [{ speaker: 'rook', mood: 'surpris', text: 'Trois jours ! Le capitaine a cru à un mirage. Moi, j’ai cru le loch.' }],
        },
        {
          clue: 'k1-cles',
          lines: [{ speaker: 'rook', mood: 'sourire', text: 'Trois clés pour une montre ! Celle de notre capitaine n’en avait qu’une, et elle restait dans sa poche.' }],
        },
        {
          clue: 'controle-lunaires',
          lines: [{ speaker: 'rook', mood: 'contrarie', text: 'Des lunaires ! Notre second sait à peine ouvrir l’Almanach. Faudra-t-il l’envoyer à l’école, à son âge ?' }],
        },
      ],
      noReaction: [{ speaker: 'rook', mood: 'pensif', text: 'Ça, je n’y entends rien.' }],
    },
    {
      id: 'harrison',
      name: 'John Harrison',
      dates: '1693 – 1776',
      role: 'Horloger, auteur des garde-temps H1 à H5.',
      nature: 'historique',
      personality: 'Fier et méfiant, l’accent du Nord ; quarante ans de travail et autant de griefs envers le Board.',
      location: 'red-lion',
      figure: rect(990, 380, 1190, 905),
      topics: [
        {
          id: 'regulateur',
          label: 'La pendule à grille',
          lines: [
            { speaker: 'harrison', mood: 'sourire', text: 'Celle-là ? J’ai mis cette grille au point quand j’étais encore menuisier dans le Lincolnshire. Elle ne s’écarte pas d’une seconde en un mois, et je défie qu’on me prouve le contraire.' },
            { speaker: 'harrison', text: 'La chaleur allonge la verge d’un pendule, et un pendule plus long bat plus lentement. Alors j’ai mis le laiton contre l’acier.' },
            { speaker: 'vous', text: 'L’un allonge le pendule, l’autre le raccourcit ?' },
            { speaker: 'harrison', mood: 'pensif', text: 'Encore faut-il savoir lequel doit être le plus long. Dites-le-moi, puisque vous êtes venu pour comprendre.' },
          ],
          puzzle: 'grille',
        },
        {
          id: 'board',
          label: 'Le Board of Longitude',
          requires: { puzzle: 'grille' },
          lines: [
            { speaker: 'harrison', mood: 'contrarie', text: 'Le Board ! En 1765, il a fallu démonter ma montre devant six messieurs, pièce par pièce, et tout leur expliquer.' },
            { speaker: 'harrison', mood: 'contrarie', text: 'Puis ils l’ont gardée, l’ont fait copier, l’ont fait éprouver chez leur astronome. Et l’on me paie en promesses.' },
            { speaker: 'vous', text: 'Que vous reproche-t-on, au juste ?' },
            { speaker: 'harrison', mood: 'pensif', text: 'De ne pas avoir prouvé assez. Toujours assez. Demandez à mon fils, il garde son calme mieux que moi.' },
          ],
        },
      ],
      reactions: [
        {
          clue: 'epreuve-greenwich',
          lines: [
            { speaker: 'harrison', mood: 'contrarie', text: 'Vingt secondes par jour ! Et dans quelles positions, je vous prie ? Debout, couchée, dans des postures où jamais le mouvement d’un navire ne la mettrait.' },
            { speaker: 'harrison', mood: 'contrarie', text: 'Et sa boîte posée dans une fenêtre, au soleil du sud-est, pendant que le thermomètre restait bien à l’ombre. Je l’ai écrit noir sur blanc.' },
            { speaker: 'vous', text: 'Vous dites donc que l’épreuve ne ressemblait pas à la mer.' },
            { speaker: 'harrison', text: 'Je dis qu’on a jugé ma montre sur ce qu’elle n’aura jamais à faire.' },
          ],
          effects: [{ giveClue: 'positions-impropres' }],
        },
        {
          clue: 'jamaique',
          lines: [{ speaker: 'harrison', mood: 'sourire', text: 'Cinq secondes en quatre-vingt-un jours. Montrez-moi un astronome qui en fasse autant avec sa Lune.' }],
        },
        {
          clue: 'lune-demi-degre',
          lines: [{ speaker: 'harrison', mood: 'contrarie', text: 'Une minute d’erreur sur la Lune, et voilà un demi-degré sur la carte. Et ils appellent cela une méthode !' }],
        },
        {
          clue: 'jamaique-incertaine',
          lines: [
            { speaker: 'harrison', mood: 'contrarie', text: 'Toujours la même chanson. Si la longitude de la Jamaïque était fausse, à qui la faute ? Pas à ma montre.' },
          ],
        },
        {
          clue: 'k1-cout',
          lines: [{ speaker: 'harrison', mood: 'contrarie', text: 'Cinq cents livres à Kendall pour recopier ce que j’ai mis quarante ans à trouver. Et à moi, on compte chaque shilling.' }],
        },
        {
          clue: 'k2-simplifiee',
          lines: [{ speaker: 'harrison', mood: 'contrarie', text: 'Sans remontoir ? Alors ce n’est plus ma montre, et qu’on ne vienne pas me dire qu’elle va mal.' }],
        },
      ],
      noReaction: [{ speaker: 'harrison', mood: 'pensif', text: 'Hm. Montrez cela à mon fils : il a plus de patience que moi.' }],
    },
    {
      id: 'william',
      name: 'William Harrison',
      dates: '1728 – 1815',
      role: 'Fils de John Harrison ; il a accompagné H4 lors de ses épreuves en mer.',
      nature: 'historique',
      personality: 'Diplomate et précis, protecteur envers son père.',
      location: 'red-lion',
      figure: rect(1240, 330, 1410, 905),
      topics: [
        {
          id: 'marche',
          label: 'La marche déclarée',
          lines: [
            { speaker: 'william', text: 'Mon père n’a jamais prétendu que la montre était juste à la seconde. Avant chaque départ, nous déclarions ce qu’elle gagnait par jour.' },
            { speaker: 'william', text: 'Ce qu’on a déclaré d’avance se corrige par le calcul. L’erreur, c’est seulement ce qui reste.' },
            { speaker: 'vous', text: 'Et comment savoir ce qui reste ?' },
            { speaker: 'william', mood: 'sourire', text: 'Par l’arithmétique, monsieur. Voici un exemple ; vous me direz ce que vous en tirez.' },
          ],
          effects: [{ giveClue: 'marche-declaree' }],
          puzzle: 'reste',
        },
        {
          id: 'voyages',
          label: 'Les voyages de H4',
          requires: { puzzle: 'reste' },
          lines: [
            { speaker: 'william', text: 'En novembre 1761, j’ai embarqué avec elle sur le *Deptford*, pour la Jamaïque. À l’arrivée, le 19 janvier, une fois sa marche déclarée comptée, elle ne retardait que de cinq secondes.' },
            { speaker: 'william', text: 'En 1764, sur le *Tartar*, vers la Barbade : une quarantaine de secondes en sept semaines environ. Les chiffres varient un peu selon qui les calcule.' },
            { speaker: 'william', mood: 'pensif', text: 'Ce n’était pas assez pour le Board. Il en faut toujours davantage.' },
          ],
          effects: [{ giveClue: 'jamaique' }, { giveClue: 'barbade' }],
        },
        {
          id: 'h5',
          label: 'Le coffret vide',
          requires: { examined: 'coffret-h5' },
          lines: [
            { speaker: 'william', text: 'La cinquième montre est chez le roi, à son observatoire de Kew, depuis le mois de mai. Sa Majesté s’intéresse elle-même à l’épreuve.' },
            { speaker: 'william', mood: 'pensif', text: 'Si le Board ne veut pas nous entendre, peut-être le roi le fera-t-il.' },
          ],
        },
        {
          id: 'kendall',
          label: 'La copie de Mr Kendall',
          requires: { puzzle: 'registre' },
          lines: [
            { speaker: 'william', text: 'Le Board ne demande plus seulement si la montre va bien : il veut savoir si un autre que mon père saurait la refaire.' },
            { speaker: 'william', text: 'Mr Larcum Kendall s’en est chargé. Il travaille à Furnival’s Inn Court, à deux pas d’ici, sur Holborn. Allez le voir : il vous dira ce que coûte une copie.' },
          ],
          effects: [{ giveClue: 'copie-kendall' }],
        },
        {
          id: 'invitation',
          label: 'Une épreuve chez le roi',
          requires: { puzzle: 'flotte' },
          lines: [
            { speaker: 'william', text: 'Vous voulez une épreuve que personne ne puisse contester ? Elle se fait en ce moment, chez le roi.' },
            { speaker: 'william', text: 'Depuis le mois de mai, la cinquième montre est observée chaque jour à l’observatoire de Richmond. J’ai obtenu qu’on vous y reçoive : remettez cette lettre à Mr Demainbray.' },
            { speaker: 'william', mood: 'sourire', text: 'Vous verrez ce qu’est une montre qu’on juge honnêtement.' },
          ],
          effects: [{ giveClue: 'invitation-kew' }],
        },
      ],
      reactions: [
        {
          clue: 'epreuve-greenwich',
          lines: [
            { speaker: 'william', mood: 'pensif', text: 'Mr Maskelyne a tenu ses registres avec soin, je ne le nie pas. Mais une marche relevée dans des conditions que la mer n’impose pas dit peu de chose de la mer.' },
            { speaker: 'william', text: 'Montrez donc ce chiffre à mon père. Je vous préviens : il n’en parle pas calmement.' },
          ],
        },
        {
          clue: 'jamaique-incertaine',
          lines: [
            { speaker: 'william', mood: 'pensif', text: 'C’est vrai, et nous le savions. C’est pourquoi, pour la Barbade, l’astronome a été envoyé sur place mesurer la longitude de l’île avant notre arrivée.' },
          ],
        },
        {
          clue: 'montre-avance',
          lines: [{ speaker: 'william', text: 'Une montre ordinaire qui avance, et personne pour connaître sa marche. Ce n’est pas la montre qui a perdu ce navire, c’est l’ignorance de sa marche.' }],
        },
        {
          clue: 'k1-examen',
          lines: [
            { speaker: 'william', mood: 'sourire', text: 'Je l’ai dit en 1770 et je le maintiens : la copie de Mr Kendall est mieux finie que l’original.' },
            { speaker: 'william', mood: 'pensif', text: 'Mon père n’aime pas qu’on le répète. Mais si un autre sait la refaire, c’est bien une méthode, et non un prodige.' },
          ],
        },
      ],
      noReaction: [{ speaker: 'william', text: 'Je ne vois pas le rapport avec la montre, je le crains.' }],
    },
    {
      id: 'maskelyne',
      name: 'Nevil Maskelyne',
      dates: '1732 – 1811',
      role: 'Astronome royal depuis 1765, membre du Board of Longitude.',
      nature: 'historique',
      personality: 'Méthodique et courtois, inflexible sur la preuve.',
      location: 'greenwich',
      figure: rect(1120, 330, 1300, 905),
      topics: [
        {
          id: 'lunaires',
          label: 'Les distances lunaires',
          lines: [
            { speaker: 'maskelyne', text: 'La Lune avance parmi les étoiles comme une aiguille sur un cadran. L’Almanach donne à l’avance, pour l’heure de Greenwich, sa distance à quelques étoiles choisies.' },
            { speaker: 'maskelyne', text: 'Mesurez cette distance en mer avec un bon octant, cherchez-la dans les tables : vous lisez l’heure de Greenwich dans le ciel, sans montre.' },
            { speaker: 'vous', text: 'Et si la mesure est un peu fausse ?' },
            { speaker: 'maskelyne', mood: 'pensif', text: 'C’est toute la question. Jugez-en vous-même, je vous en prie.' },
          ],
          puzzle: 'lune',
        },
        {
          id: 'almanach',
          label: 'L’Almanach nautique',
          lines: [
            { speaker: 'maskelyne', mood: 'sourire', text: 'Le premier volume, pour l’année 1767, était prêt à la fin de 1766. Des calculateurs le préparent chez eux ; chaque calcul est fait deux fois, par deux hommes différents, et l’on compare.' },
            { speaker: 'maskelyne', text: 'Un officier instruit n’a plus qu’à mesurer et à lire. Il lui faut un bon instrument, de la patience et un ciel dégagé.' },
          ],
          effects: [{ giveClue: 'almanach' }],
        },
        {
          id: 'epreuve',
          label: 'L’épreuve de H4',
          lines: [
            { speaker: 'maskelyne', text: 'Le Board m’a confié la montre au début de mai 1766. Pendant dix mois, on l’a remontée et comparée chaque jour à la pendule de l’Observatoire, en présence d’un officier de l’hôpital de Greenwich.' },
            { speaker: 'maskelyne', mood: 'pensif', text: 'Dès le début, elle gagnait près de vingt secondes par jour, et pas toujours autant. J’en ai conclu qu’on ne pouvait compter sur elle pour garder la longitude à un degré près pendant un voyage de six semaines aux Antilles.' },
            { speaker: 'vous', text: 'Mr Harrison conteste vos conclusions.' },
            { speaker: 'maskelyne', text: 'Il les a contestées par écrit, et c’est son droit. Les observations sont publiées ; chacun peut les refaire.' },
          ],
          effects: [{ giveClue: 'epreuve-greenwich' }],
        },
        {
          id: 'copie',
          label: 'Une copie de la montre',
          requires: { puzzle: 'registre' },
          lines: [
            { speaker: 'maskelyne', text: 'Le Board n’a jamais douté qu’une montre puisse bien aller une fois. Il veut savoir si l’on peut en faire d’autres, et qui saura les faire.' },
            { speaker: 'maskelyne', mood: 'pensif', text: 'Il en a fait faire une copie par Mr Larcum Kendall, de Furnival’s Inn Court. Elle partira bientôt en mer, la vraie épreuve. Allez donc voir l’horloger.' },
          ],
          effects: [{ giveClue: 'copie-kendall' }],
        },
      ],
      reactions: [
        {
          clue: 'k2-simplifiee',
          lines: [{ speaker: 'maskelyne', text: 'La montre à deux cents livres ? Elle est ici, à l’essai. Nous la jugerons à sa marche, comme les autres.' }],
        },
        {
          clue: 'jamaique',
          lines: [
            { speaker: 'maskelyne', text: 'Un beau chiffre, je ne le conteste pas. Mais comparé à quoi ? La longitude de la Jamaïque elle-même n’était pas connue avec cette exactitude.' },
            { speaker: 'maskelyne', mood: 'pensif', text: 'Une épreuve ne prouve rien si la référence est plus incertaine que l’instrument éprouvé.' },
          ],
          effects: [{ giveClue: 'jamaique-incertaine' }],
        },
        {
          clue: 'positions-impropres',
          lines: [
            { speaker: 'maskelyne', mood: 'pensif', text: 'Sur un point, Mr Harrison cite exactement ce que j’ai écrit : les essais en position verticale n’étaient pas destinés à montrer comment la montre irait en mer.' },
            { speaker: 'maskelyne', text: 'Mais une montre qui change de marche quand on la tourne doit être bien connue avant qu’on lui confie un navire.' },
          ],
        },
        {
          clue: 'marche-declaree',
          lines: [{ speaker: 'maskelyne', text: 'Une marche déclarée, soit. Encore faut-il qu’elle ne change pas en route.' }],
        },
        {
          clue: 'montre-avance',
          lines: [{ speaker: 'maskelyne', mood: 'pensif', text: 'Voilà ce que je crains d’une montre seule : personne à bord pour savoir qu’elle s’égare. La Lune, elle, ne s’égare pas.' }],
        },
      ],
      noReaction: [{ speaker: 'maskelyne', text: 'Je ne vois pas ce que l’astronomie peut en dire.' }],
    },
    {
      id: 'kendall',
      name: 'Larcum Kendall',
      dates: '1719 – 1790',
      role: 'Horloger de Londres, auteur de K1, la copie de H4 commandée par le Board of Longitude.',
      nature: 'historique',
      personality: 'Artisan scrupuleux et peu bavard, qui croit à l’ouvrage plus qu’aux discours.',
      location: 'kendall',
      figure: rect(1030, 330, 1240, 905),
      topics: [
        {
          id: 'copie',
          label: 'La copie de H4',
          lines: [
            { speaker: 'kendall', text: 'On m’a demandé une copie, monsieur. Pas une montre semblable : une copie. Chaque pièce, chaque roue, chaque rapport de denture.' },
            { speaker: 'kendall', mood: 'pensif', text: 'J’étais l’un des six qui ont vu Mr Harrison démonter sa montre, en août 1765. Je savais donc à quoi je m’engageais… et je n’avais pas grande foi dans son dessin, je l’avoue.' },
            { speaker: 'vous', text: 'Combien de temps vous a-t-il fallu ?' },
            { speaker: 'kendall', text: 'Commandée en 1766, achevée en 1769. Quatre cent cinquante livres, et cinquante de plus pour neuf mois de réglage. Comptez combien de navires compte la Marine.' },
          ],
          effects: [{ giveClue: 'k1-cout' }],
        },
        {
          id: 'mecanisme',
          label: 'Le chemin de la force',
          requires: { talked: 'kendall:copie' },
          lines: [
            { speaker: 'kendall', text: 'Tout tient dans une idée : que le balancier reçoive toujours la même poussée, que le ressort soit bien tendu ou presque à bout.' },
            { speaker: 'kendall', mood: 'sourire', text: 'Le ressort tire la fusée, la fusée mène le rouage… et là, Mr Harrison a glissé un petit ressort que le rouage réarme sans cesse. Remettez les pièces dans l’ordre, et vous saurez ce que j’ai copié.' },
          ],
          puzzle: 'chemin-force',
        },
        {
          id: 'examen',
          label: 'L’examen de 1770',
          requires: { puzzle: 'chemin-force' },
          lines: [
            { speaker: 'kendall', text: 'En 1770, les mêmes experts ont examiné ma copie. Mr William Harrison était du nombre.' },
            { speaker: 'kendall', mood: 'sourire', text: 'Il a déclaré qu’elle était mieux faite que l’original de son père. Venant de lui, je l’ai pris pour un compliment.' },
          ],
          effects: [{ giveClue: 'k1-examen' }],
        },
        {
          id: 'k2',
          label: 'Une montre moins chère',
          requires: { puzzle: 'chemin-force' },
          lines: [
            { speaker: 'kendall', text: 'En mai 1770, le Board m’a prié d’en faire une version moins coûteuse. Je l’ai remise en mars dernier : deux cents livres.' },
            { speaker: 'kendall', mood: 'pensif', text: 'Pour gagner sur le prix, j’ai simplifié le mouvement et ôté le remontoir. Elle est à l’essai à l’Observatoire ; nous verrons ce qu’elle vaut.' },
            { speaker: 'vous', text: 'Et pour une armatrice qui voudrait équiper ses navires cette année ?' },
            { speaker: 'kendall', text: 'Mon livre de comptes est sur l’établi. Faites le compte vous-même.' },
          ],
          effects: [{ giveClue: 'k2-simplifiee' }],
          puzzle: 'flotte',
        },
      ],
      reactions: [
        {
          clue: 'grille',
          lines: [{ speaker: 'kendall', text: 'Le pendule à grille ? Admirable, sur un mur. Sur un pont qui roule, un pendule ne vaut rien : c’est pourquoi H4 a un balancier.' }],
        },
        {
          clue: 'epreuve-greenwich',
          lines: [{ speaker: 'kendall', mood: 'pensif', text: 'Vingt secondes par jour, si elles sont toujours vingt, cela se retranche. Ce qui perd une montre, ce n’est pas l’avance : c’est le changement.' }],
        },
        {
          clue: 'conditions-epreuve',
          lines: [{ speaker: 'kendall', text: 'Mon ouvrage ne vaudra que ce qu’en dira la mer. On parle de l’envoyer très loin, vers le sud, avec Mr Cook.' }],
        },
      ],
      noReaction: [{ speaker: 'kendall', text: 'Je fais des montres, monsieur, pas des plaidoiries.' }],
    },
    {
      id: 'demainbray',
      name: 'Stephen Demainbray',
      dates: '1710 – 1782',
      role: 'Surintendant de l’observatoire du roi à Richmond depuis 1768 ; il a donné des cours de sciences à la famille royale.',
      nature: 'historique',
      personality: 'Savant de cour, prudent et cérémonieux, attaché à ses registres.',
      location: 'kew',
      figure: rect(1140, 330, 1325, 905),
      topics: [
        {
          id: 'observatoire',
          label: 'L’observatoire du roi',
          lines: [
            { speaker: 'demainbray', mood: 'sourire', text: 'Sa Majesté a fait bâtir cet observatoire pour le passage de Vénus devant le Soleil, le 3 juin 1769. Nous l’avons suivi d’ici, avec le roi.' },
            { speaker: 'demainbray', text: 'Depuis, nous tenons l’heure exacte : la lunette méridienne corrige la pendule, et la pendule sert à juger tout le reste.' },
          ],
          effects: [{ giveClue: 'kew-observatoire' }],
        },
        {
          id: 'epreuve',
          label: 'L’épreuve de H5',
          lines: [
            { speaker: 'demainbray', text: 'La montre de Mr Harrison est ici depuis le mois de mai. Chaque jour, on la remonte et l’on relève son écart avec l’heure de l’observatoire.' },
            { speaker: 'demainbray', mood: 'pensif', text: 'Sa Majesté ne demande pas si la montre est à l’heure, mais si elle gagne chaque jour la même chose.' },
            { speaker: 'demainbray', text: 'Tenez : voici un exercice que je donne aux jeunes gens. Deux montres, sept jours. Laquelle confieriez-vous à un navire ?' },
          ],
          effects: [{ giveClue: 'h5-epreuve' }],
          puzzle: 'kew',
        },
        {
          id: 'plymouth',
          label: 'Et maintenant ?',
          requires: { puzzle: 'kew' },
          lines: [
            { speaker: 'demainbray', text: 'Une épreuve à terre, si soignée soit-elle, n’est pas la mer. La copie de Mr Kendall, elle, va partir avec Mr Cook.' },
            { speaker: 'demainbray', mood: 'sourire', text: 'Le *Resolution* est en rade de Plymouth. Si vous voulez voir une montre de marine s’embarquer pour de bon, ne tardez pas : on n’attend plus que le vent.' },
          ],
        },
      ],
      reactions: [
        {
          clue: 'epreuve-greenwich',
          lines: [{ speaker: 'demainbray', mood: 'pensif', text: 'Mr Maskelyne a fait son épreuve, nous faisons la nôtre. Les registres jugeront ; je ne fais que les tenir.' }],
        },
        {
          clue: 'marche-declaree',
          lines: [{ speaker: 'demainbray', text: 'Une marche déclarée n’est une promesse que si elle se vérifie jour après jour. C’est tout l’objet de nos registres.' }],
        },
      ],
      noReaction: [{ speaker: 'demainbray', text: 'Je ne m’occupe que de ce que mesurent nos instruments, monsieur.' }],
    },
    {
      id: 'wales',
      name: 'William Wales',
      dates: 'vers 1734 – 1798',
      role: 'Astronome nommé par le Board of Longitude pour le second voyage de James Cook, à bord du Resolution.',
      nature: 'historique',
      personality: 'Rigoureux et curieux, de l’humour sous la rigueur ; il a observé le passage de Vénus de 1769 depuis la baie d’Hudson.',
      location: 'plymouth',
      figure: rect(1130, 330, 1310, 905),
      topics: [
        {
          id: 'montres',
          label: 'Les montres du voyage',
          lines: [
            { speaker: 'wales', text: 'Quatre montres partent avec nous : la copie de Mr Kendall et trois de Mr Arnold. J’ai la garde de K1 et de l’Arnold n° 1 ; Mr Bayly emporte les deux autres sur l’*Adventure*.' },
            { speaker: 'wales', mood: 'pensif', text: 'Ce matin, Mr Bayly a trouvé l’une des siennes arrêtée. Une montre qui s’arrête au port, que fera-t-elle dans les mers du Sud ?' },
          ],
          effects: [{ giveClue: 'quatre-montres' }],
        },
        {
          id: 'drake',
          label: 'La marche au départ',
          requires: { talked: 'wales:montres' },
          lines: [
            { speaker: 'wales', text: 'Avant de partir, il faut connaître la marche de chaque montre. Sur l’île de Drake, là-bas, nous avons dressé une pendule et un quart de cercle.' },
            { speaker: 'wales', text: 'On prend la hauteur du Soleil le matin, puis l’instant où il retrouve la même hauteur l’après-midi : le midi tombe exactement au milieu. Jour après jour, on compare les montres à ce midi-là.' },
          ],
          effects: [{ giveClue: 'marche-plymouth' }],
        },
        {
          id: 'lune',
          label: 'La montre et la Lune',
          requires: { talked: 'wales:drake' },
          lines: [
            { speaker: 'wales', text: 'En mer, la montre me donnera une longitude chaque midi. Les distances lunaires, quand le ciel le permet, me diront si elle s’égare.' },
            { speaker: 'wales', mood: 'pensif', text: 'Une lunaire isolée est grossière : dix minutes d’arc d’erreur, sans peine. Mais quand elles s’écartent toutes du même côté, semaine après semaine… Tenez, voici le cas que je redoute.' },
          ],
          puzzle: 'lune-montre',
        },
        {
          id: 'retour',
          label: 'Avant le départ',
          requires: { puzzle: 'lune-montre' },
          lines: [
            { speaker: 'wales', mood: 'sourire', text: 'Vous avez compris ce que ce voyage va éprouver. L’une sans l’autre, la montre ou la Lune, je n’y engagerais pas un navire.' },
            { speaker: 'wales', text: 'Rentrez à Londres faire votre rapport. Nous lèverons l’ancre dès que le vent le permettra.' },
          ],
        },
      ],
      reactions: [
        {
          clue: 'montre-avance',
          lines: [{ speaker: 'wales', text: 'Une montre jamais contrôlée ? Alors personne à bord ne pouvait savoir qu’elle avançait. C’est précisément ce que les lunaires empêchent.' }],
        },
        {
          clue: 'lune-demi-degre',
          lines: [{ speaker: 'wales', mood: 'sourire', text: 'Un demi-degré pour une minute d’arc, oui. C’est pourquoi je n’en prends jamais une seule : une série, puis la moyenne.' }],
        },
        {
          clue: 'k2-simplifiee',
          lines: [{ speaker: 'wales', text: 'Sans remontoir ? Je préfère emporter la copie fidèle, merci.' }],
        },
      ],
      noReaction: [{ speaker: 'wales', mood: 'pensif', text: 'Intéressant. Mais cela ne changera rien à la marée.' }],
    },
  ],
  clues: [
    {
      id: 'atterrissage',
      title: 'Un atterrissage trop précoce',
      text: 'La *Constance* a aperçu les îles Scilly trois jours plus tôt que ne le prévoyait son capitaine : le navire était plus près de l’Angleterre qu’il ne le croyait.',
      nature: 'fiction',
      tags: ['enquete'],
    },
    {
      id: 'journal-midi',
      title: 'Midi à bord, le 12 juin',
      text: 'Au midi vrai du bord, la montre du capitaine, réglée sur Londres, marquait 2 h 36 de l’après-midi.',
      nature: 'fiction',
      tags: ['calcul'],
    },
    {
      id: 'longitude-montre',
      title: '39° ouest selon la montre',
      text: 'D’après la montre du capitaine, la *Constance* se trouvait le 12 juin par 39° de longitude ouest.',
      nature: 'fiction',
      tags: ['calcul'],
    },
    {
      id: 'montre-londres',
      title: 'Une montre jamais contrôlée',
      text: 'La montre a été réglée à Londres au départ et n’a plus jamais été comparée à une heure de référence.',
      nature: 'fiction',
      tags: ['fiabilite'],
    },
    {
      id: 'montre-avance',
      title: 'La montre avançait',
      text: 'Le navire était plus à l’est que ne l’indiquait la montre : elle donnait une heure de Londres trop tardive. Une montre qui avance fait surestimer la longitude ouest ; une montre qui retarde, la sous-estimer.',
      nature: 'fiction',
      tags: ['fiabilite'],
    },
    {
      id: 'estime',
      title: 'L’estime',
      text: 'L’estime reconstitue la route à partir du cap (compas), de la vitesse (loch) et du temps écoulé (ampoulette). Courants et dérive y ajoutent des erreurs qui s’accumulent de jour en jour.',
      nature: 'historique',
      tags: ['alternative'],
    },
    {
      id: 'almanach',
      title: 'L’Almanach nautique',
      text: 'Publié depuis l’année 1767 à l’initiative de Nevil Maskelyne, il donne à l’avance les distances de la Lune au Soleil et à certaines étoiles pour l’heure de Greenwich.',
      nature: 'historique',
      tags: ['alternative'],
      src: [4],
    },
    {
      id: 'longitude-act',
      title: 'Le Longitude Act de 1714',
      text: 'Le Parlement promet jusqu’à 20 000 £ à qui trouvera une méthode pratique pour déterminer la longitude en mer, à un demi-degré près.',
      nature: 'historique',
      tags: ['enjeu'],
      src: [0],
    },
    {
      id: 'deux-remedes',
      title: 'Deux remèdes',
      text: 'Une montre « à la manière de Mr Harrison », ou la méthode des distances lunaires de l’Almanach. Mrs Penrose doit choisir.',
      nature: 'fiction',
      tags: ['enquete'],
    },
    {
      id: 'grille',
      title: 'La grille compensatrice',
      text: 'Dans le pendule à grille de Harrison, les barreaux d’acier allongent le pendule quand il fait chaud, ceux de laiton le raccourcissent. Le laiton se dilatant davantage, il faut environ 1,6 fois plus de longueur d’acier que de laiton pour que les effets s’annulent.',
      nature: 'historique',
      tags: ['technique'],
      src: [1],
    },
    {
      id: 'marche-declaree',
      title: 'La marche déclarée',
      text: 'Avant chaque épreuve, les Harrison déclaraient ce que la montre gagnait par jour. Une avance connue d’avance se corrige par le calcul.',
      nature: 'historique',
      tags: ['fiabilite'],
    },
    {
      id: 'ce-qui-reste',
      title: 'Seul compte ce qui reste',
      text: 'L’erreur d’une montre de marine n’est pas son avance, mais l’écart entre son avance réelle et celle que sa marche déclarée laissait prévoir. Neuf secondes de temps valent 2′15″ de longitude.',
      nature: 'historique',
      tags: ['fiabilite'],
    },
    {
      id: 'jamaique',
      title: 'La Jamaïque, 1762 : 5,1 secondes',
      text: 'Partie avec William Harrison sur le HMS Deptford en novembre 1761, H4 arrive à la Jamaïque le 19 janvier 1762, après environ 81 jours de mer, avec un retard de 5,1 secondes une fois sa marche déclarée prise en compte.',
      nature: 'historique',
      tags: ['fiabilite'],
      src: [1, 8],
    },
    {
      id: 'barbade',
      title: 'La Barbade, 1764 : environ 39 secondes',
      text: 'Sur le HMS Tartar, de Portsmouth à la Barbade en 1764, l’erreur calculée est d’environ 39 secondes en sept semaines. Les sources divergent légèrement : 39,2 s en 47 jours, ou 38,4 s en sept semaines.',
      nature: 'historique',
      tags: ['fiabilite'],
      src: [7, 8],
    },
    {
      id: 'jamaique-incertaine',
      title: 'Une référence incertaine',
      text: 'Le résultat de la Jamaïque est contesté : la longitude de l’île, qui servait de référence, n’était pas elle-même connue avec l’exactitude de la montre. Pour la Barbade, Maskelyne fut envoyé sur place mesurer la longitude de l’île.',
      nature: 'historique',
      tags: ['doute'],
      src: [4],
    },
    {
      id: 'h5-kew',
      title: 'H5 chez le roi',
      text: 'La cinquième montre de Harrison, H5, est éprouvée depuis mai 1772 à l’observatoire de George III, à Kew.',
      nature: 'historique',
      tags: ['enquete'],
      src: [6],
    },
    {
      id: 'lune-demi-degre',
      title: 'Une minute d’arc, un demi-degré',
      text: 'La Lune parcourt en moyenne environ 33′ d’arc par heure parmi les étoiles. Une erreur de 1′ sur sa distance fausse l’heure de Greenwich d’environ 1,8 minute, soit environ 27′ de longitude : près d’un demi-degré.',
      nature: 'historique',
      tags: ['alternative'],
    },
    {
      id: 'epreuve-greenwich',
      title: 'L’épreuve de Greenwich, 1766-1767',
      text: 'Du 6 mai 1766 au 4 mars 1767, H4 est comparée chaque jour à la pendule de l’Observatoire. Selon Maskelyne, elle gagne dès le début près de 20 secondes par jour, et l’on ne peut compter sur elle pour garder la longitude à un degré près pendant un voyage de six semaines aux Antilles.',
      nature: 'historique',
      tags: ['doute'],
      src: [10, 11],
    },
    {
      id: 'positions-impropres',
      title: 'Les objections de Harrison',
      text: 'Harrison répond en 1767 que la montre a été éprouvée dans des positions où le mouvement d’un navire ne la mettrait jamais, et gardée dans une boîte vitrée au soleil d’une fenêtre, loin du thermomètre. Maskelyne avait lui-même écrit que les essais en position verticale ne visaient pas à montrer comment elle irait en mer.',
      nature: 'historique',
      tags: ['doute'],
      src: [10],
    },
    {
      id: 'conditions-epreuve',
      title: 'Ce que vaut une épreuve',
      text: 'Une épreuve vaut ce que valent sa référence et ses conditions. Ni la Jamaïque ni Greenwich ne tranchent : il faut éprouver la montre dans des conditions comparables à la mer, contre une référence sûre, et juger la régularité de sa marche.',
      nature: 'historique',
      tags: ['fiabilite', 'doute'],
    },
    {
      id: 'copie-kendall',
      title: 'La copie de Mr Kendall',
      text: 'Pour savoir si la montre de Harrison peut être reproduite, le Board of Longitude en a commandé une copie à l’horloger Larcum Kendall, de Furnival’s Inn Court, à Holborn. Kendall était l’un des six experts devant qui Harrison avait expliqué H4 en août 1765.',
      nature: 'historique',
      tags: ['enquete'],
      src: [3, 16],
    },
    {
      id: 'k1-cout',
      title: 'K1 : trois ans et 500 £',
      text: 'K1, la copie de H4 par Kendall, est commandée en 1766 et achevée en 1769. Elle coûte 450 £, plus 50 £ pour neuf mois de réglage : 500 £ et trois ans de travail d’un maître horloger pour une seule montre.',
      nature: 'historique',
      tags: ['cout'],
      src: [3],
    },
    {
      id: 'chemin-force',
      title: 'Le chemin de la force',
      text: 'Dans H4 et dans sa copie K1, la force va du ressort moteur à la fusée, puis au rouage. Un remontoir, réarmé toutes les 7,5 secondes environ, pousse seul la roue d’échappement ; celle-ci agit sur les palettes de diamant, qui entretiennent le balancier et son spiral. L’échappement reçoit ainsi une force constante.',
      nature: 'historique',
      tags: ['technique'],
      src: [3, 6],
    },
    {
      id: 'k1-examen',
      title: 'Une copie mieux faite que l’original',
      text: 'En 1770, les experts du Board examinent K1. William Harrison lui-même la juge mieux faite que l’original de son père : la montre de Harrison peut être reproduite par un autre horloger.',
      nature: 'historique',
      tags: ['fiabilite'],
      src: [3],
    },
    {
      id: 'k2-simplifiee',
      title: 'K2 : une version à 200 £',
      text: 'En mai 1770, le Board demande à Kendall une version moins chère. K2, présentée en mars 1772, coûte 200 £ ; son mouvement est simplifié et n’a pas de remontoir. Elle est à l’essai à l’Observatoire royal : sa valeur en mer reste à prouver.',
      nature: 'historique',
      tags: ['cout', 'doute'],
      src: [13],
    },
    {
      id: 'reproductible',
      title: 'Reproductible, pas encore disponible',
      text: 'La montre de Harrison peut être reproduite, mais pas encore en nombre ni à un prix abordable : une copie fidèle a demandé trois ans et 500 £, et la version simplifiée à 200 £ n’a pas fait ses preuves.',
      nature: 'historique',
      tags: ['cout'],
      src: [3, 13],
    },
    {
      id: 'invitation-kew',
      title: 'Une lettre pour Richmond',
      text: 'William Harrison vous fait recevoir à l’observatoire du roi, à Richmond, où sa cinquième montre est à l’épreuve.',
      nature: 'fiction',
      tags: ['enquete'],
    },
    {
      id: 'kew-observatoire',
      title: 'L’observatoire du roi',
      text: 'Dessiné par William Chambers, l’observatoire du roi a été achevé en 1769 pour que George III y observe le passage de Vénus du 3 juin. Stephen Demainbray en est le surintendant depuis 1768. En 1769, l’heure exacte y était prise sur une pendule de John Shelton, réglée par des observations astronomiques.',
      nature: 'historique',
      tags: ['enquete'],
      src: [14, 15],
    },
    {
      id: 'h5-epreuve',
      title: 'H5 chez le roi',
      text: 'De mai à juillet 1772, pendant dix semaines, H5 est observée chaque jour à l’observatoire du roi, à la demande de George III. C’est une épreuve privée, non une épreuve officielle du Board.',
      nature: 'historique',
      tags: ['fiabilite'],
      src: [6, 7, 21],
    },
    {
      id: 'regularite',
      title: 'Régularité plutôt qu’exactitude',
      text: 'Une montre de marine se juge à la régularité de sa marche, non à son exactitude d’un jour : une avance constante se prévoit et se retranche ; une marche capricieuse, jamais.',
      nature: 'historique',
      tags: ['fiabilite'],
    },
    {
      id: 'quatre-montres',
      title: 'Quatre montres pour le voyage de Cook',
      text: 'Le second voyage de Cook emporte quatre montres : K1 et l’Arnold n° 1, confiées à l’astronome William Wales sur le Resolution, et deux montres de John Arnold, confiées à William Bayly sur l’Adventure. Le 12 juillet 1772, à Plymouth, Bayly trouve l’une des siennes arrêtée.',
      nature: 'historique',
      tags: ['fiabilite', 'doute'],
      src: [17, 18, 19],
    },
    {
      id: 'k1-cles',
      title: 'Trois clés',
      text: 'Les coffres des montres ont trois clés, détenues par le commandant, le premier lieutenant et l’astronome, qui doivent tous être présents au remontage et à la comparaison des montres.',
      nature: 'historique',
      tags: ['controle'],
      src: [20],
    },
    {
      id: 'marche-plymouth',
      title: 'La marche, établie au départ',
      text: 'Du 29 juin au 9 juillet 1772, sur l’île de Drake, dans la rade de Plymouth, on observe des hauteurs égales du Soleil et l’on compare les montres à une pendule astronomique : leur marche est établie avant le départ.',
      nature: 'historique',
      tags: ['controle'],
      src: [18, 19],
    },
    {
      id: 'controle-lunaires',
      title: 'La Lune contrôle la montre',
      text: 'En mer, la montre donne la longitude chaque jour ; les distances lunaires, peu précises une à une, révèlent par leur tendance une dérive de la montre. Une montre qui gagne fait surestimer la longitude ouest. Chaque méthode corrige la faiblesse de l’autre.',
      nature: 'historique',
      tags: ['controle', 'alternative'],
    },
  ],
  hypotheses: [
    {
      id: 'constance',
      question: 'Pourquoi la Constance a-t-elle manqué son atterrissage ?',
      openedBy: { talked: 'penrose:constance' },
      resolvedBy: { clue: 'montre-avance' },
      answer: 'La montre du capitaine, jamais contrôlée depuis Londres, avançait : elle plaçait le navire trop à l’ouest.',
    },
    {
      id: 'fiable',
      question: 'La montre de Harrison est-elle fiable ?',
      openedBy: { clue: 'deux-remedes' },
      resolvedBy: { puzzle: 'registre' },
      answer: 'Les épreuves ne tranchent pas : la référence de la Jamaïque était incertaine, et les conditions de Greenwich ne ressemblaient pas à la mer. Il faut une épreuve incontestable, et juger la régularité de la marche.',
    },
    {
      id: 'board',
      question: 'Pourquoi le Board refuse-t-il de payer ?',
      openedBy: { talked: 'harrison:board' },
      resolvedBy: { clue: 'jamaique-incertaine' },
      answer: 'Le Board exige des preuves incontestables : le chiffre de la Jamaïque reposait sur une longitude de référence incertaine. La loi de 1765 demande en outre que d’autres horlogers sachent reproduire la montre.',
    },
    {
      id: 'copies',
      question: 'Peut-on fabriquer d’autres montres semblables ?',
      openedBy: { clue: 'copie-kendall' },
      resolvedBy: { puzzle: 'flotte' },
      answer: 'Oui : Kendall a copié H4 pièce pour pièce. Mais une copie fidèle demande trois ans et 500 £, et la version à 200 £, sans remontoir, n’a pas fait ses preuves. Il n’y en aura pas pour toute une flotte avant longtemps.',
    },
    {
      id: 'controle',
      question: 'Comment savoir, en mer, qu’une montre s’égare ?',
      openedBy: { visited: 'plymouth' },
      resolvedBy: { puzzle: 'lune-montre' },
      answer: 'En la comparant aux distances lunaires : une observation isolée est grossière, mais une série qui s’écarte toujours du même côté révèle la dérive de la montre.',
    },
    {
      id: 'recommandation',
      question: 'Que recommander à Mrs Penrose ?',
      openedBy: { puzzle: 'kew' },
      resolvedBy: { puzzle: 'rapport' },
      answer: 'Former dès maintenant les officiers aux distances lunaires ; acquérir une montre marine quand des copies éprouvées seront disponibles et abordables ; et toujours contrôler l’une par l’autre.',
    },
  ],
  puzzles: [
    {
      id: 'midi-a-bord',
      number: 1,
      title: 'Midi à bord',
      difficulty: 1,
      category: 'Calcul',
      nature: 'fiction',
      location: 'wapping',
      requires: { clue: 'journal-midi' },
      context: 'Le journal de bord note, pour le 12 juin, l’heure lue à la montre au moment du midi solaire.',
      statement: [
        { kind: 'p', text: 'À bord, le Soleil est au plus haut : il est **midi**. Au même instant, la montre du capitaine, réglée sur Londres, marque **2 h 36 de l’après-midi**.' },
        { kind: 'p', text: 'Rappel : une heure d’écart vaut **15°** de longitude, et quatre minutes valent **1°**.' },
        { kind: 'p', text: 'À combien de degrés à l’ouest de Londres le capitaine se croit-il ?' },
      ],
      spec: {
        kind: 'numeric',
        answer: 39,
        tolerance: 0.5,
        unit: '° ouest',
        traps: [
          { value: 30, text: 'C’est le compte des deux heures. Il reste les 36 minutes.' },
          { value: 9, text: 'C’est le compte des 36 minutes. Il reste les deux heures.' },
          { value: 35.4, text: 'Attention : 2 h 36 ne font pas 2,36 heures. Comptez les heures et les minutes à part.' },
        ],
      },
      explanation: [
        { kind: 'formula', expr: '2 h × 15° = 30° ; 36 min ÷ 4 = 9° ; 30° + 9° = 39°', where: ['La Terre tourne de 360° en 24 h, soit 15° par heure, ou 1° en 4 minutes.'] },
        { kind: 'p', text: 'À Londres, il est déjà l’après-midi quand il est midi à bord : le navire est à l’**ouest**.' },
        { kind: 'p', text: 'Le calcul est juste. Il ne vaut que ce que vaut la montre.' },
      ],
      hints: ['Comptez les deux heures d’un côté, les 36 minutes de l’autre.', 'Deux heures valent 2 × 15 = 30°.', '36 minutes valent 36 ÷ 4 = 9°. Ajoutez-les aux 30°.'],
      effects: [{ giveClue: 'longitude-montre' }],
    },
    {
      id: 'estime',
      number: 2,
      title: 'Ce que sait un marin',
      difficulty: 1,
      category: 'Observation',
      nature: 'reconstitution',
      location: 'wapping',
      requires: { talked: 'rook:estime' },
      context: 'Mr Rook vous met au défi : sans la montre, comment le second suivait-il la route du navire ?',
      statement: [
        { kind: 'p', text: 'Pour suivre sa route sans montre, le second note la **direction**, la **vitesse** et le **temps écoulé**. C’est l’**estime**.' },
        { kind: 'p', text: 'Désignez les **trois** instruments qui donnent ces mesures.' },
      ],
      spec: {
        kind: 'selection',
        options: [
          { id: 'compas', label: 'Compas de route' },
          { id: 'octant', label: 'Octant (hauteur des astres)' },
          { id: 'loch', label: 'Loch (ligne à nœuds jetée à la mer)' },
          { id: 'almanach', label: 'Almanach (positions de la Lune)' },
          { id: 'ampoulette', label: 'Ampoulette (petit sablier)' },
          { id: 'sonde', label: 'Plomb de sonde (profondeur)' },
        ],
        answer: ['compas', 'loch', 'ampoulette'],
      },
      explanation: [
        { kind: 'p', text: 'Le **compas** donne le cap, le **loch** la vitesse, l’**ampoulette** le temps écoulé : direction, vitesse et durée suffisent à porter un point sur la carte.' },
        {
          kind: 'p',
          text: 'L’octant mesure la hauteur des astres (la latitude) et, avec l’Almanach, les distances lunaires ; la sonde renseigne sur le fond près des côtes. Aucun de ces instruments ne tient l’estime.',
        },
        { kind: 'note', tone: 'principe', text: 'L’estime ignore les courants et la dérive : ses erreurs s’additionnent jour après jour. D’où l’intérêt d’une méthode indépendante pour la longitude.' },
      ],
      hints: ['Un instrument pour chaque mesure : direction, vitesse, temps.', 'La vitesse se compte en nœuds, sur une ligne jetée à la mer.', 'Le temps de la mesure est donné par un sablier ; la direction, par une aiguille aimantée.'],
      effects: [{ giveClue: 'estime' }],
    },
    {
      id: 'grille',
      number: 3,
      title: 'La grille du charpentier',
      difficulty: 1,
      category: 'Mécanique',
      nature: 'historique',
      location: 'red-lion',
      requires: { talked: 'harrison:regulateur' },
      context: 'Mr Harrison vous défie de retrouver le principe de sa pendule à grille.',
      statement: [
        { kind: 'p', text: 'Quand il fait chaud, un pendule s’allonge et la pendule retarde. Dans la grille de Harrison, les barreaux d’**acier** allongent le pendule ; ceux de **laiton**, montés en sens inverse, le raccourcissent.' },
        { kind: 'p', text: 'À longueur égale, le **laiton se dilate plus que l’acier**. Comment faire pour que les deux effets s’annulent ?' },
      ],
      spec: {
        kind: 'choice',
        choices: [
          'Mettre autant d’acier que de laiton.',
          'Mettre plus de longueur d’acier que de laiton.',
          'Mettre plus de longueur de laiton que d’acier.',
          'N’utiliser que de l’acier.',
        ],
        answer: 1,
        remarks: {
          0: 'À longueurs égales, le laiton se dilate davantage : il l’emporterait.',
          2: 'Le laiton se dilate déjà plus que l’acier : en ajouter aggraverait l’écart.',
          3: 'Sans laiton, rien ne raccourcirait le pendule quand il fait chaud.',
        },
      },
      explanation: [
        { kind: 'p', text: 'Le métal qui se dilate **le moins** doit être **le plus long** : c’est ainsi que les deux allongements deviennent égaux, et que le pendule garde sa longueur.' },
        { kind: 'formula', expr: 'L(acier) / L(laiton) = 19 / 11,5 ≈ 1,65', where: ['19 et 11,5 millionièmes par degré : coefficients de dilatation usuels du laiton et de l’acier (valeurs d’aujourd’hui).'] },
        { kind: 'note', tone: 'principe', text: 'Un pendule ne vaut rien sur un navire qui roule : en mer, Harrison compensera la température autrement, avec la lame bimétallique de H3 puis de H4.' },
      ],
      hints: ['Les deux allongements doivent être égaux.', 'Un métal qui se dilate peu doit être long pour s’allonger autant que l’autre.', 'C’est l’acier qui se dilate le moins.'],
      effects: [{ giveClue: 'grille' }],
    },
    {
      id: 'reste',
      number: 4,
      title: 'Ce qui reste',
      difficulty: 1,
      category: 'Calcul',
      nature: 'reconstitution',
      location: 'red-lion',
      requires: { talked: 'william:marche' },
      context: 'William Harrison vous soumet un exemple, pour vous faire comprendre ce qu’est l’erreur d’une montre de marine.',
      statement: [
        { kind: 'p', text: 'Au départ, on déclare qu’une montre gagne **3 secondes par jour**. Après **40 jours** de mer, elle avance en réalité de **129 secondes**.' },
        { kind: 'p', text: 'L’avance déclarée se corrige par le calcul. Combien de secondes d’erreur **imprévue** reste-t-il ?' },
        { kind: 'note', tone: 'fiction', text: 'Données construites pour l’exercice.' },
      ],
      spec: {
        kind: 'numeric',
        answer: 9,
        tolerance: 0.5,
        unit: 's',
        traps: [
          { value: 120, text: 'C’est l’avance prévue. Comparez-la à l’avance réelle.' },
          { value: 129, text: 'C’est l’avance totale. Une partie était prévue : retranchez-la.' },
          { value: 126, text: 'La montre gagne 3 secondes chaque jour, et pas une seule fois.' },
        ],
      },
      explanation: [
        { kind: 'formula', expr: '40 j × 3 s = 120 s prévues ; 129 s − 120 s = 9 s' },
        { kind: 'p', text: 'Les 120 secondes prévues se retranchent : seules comptent les **9 secondes** que personne n’attendait. Elles faussent la longitude de 2′15″, un peu plus de deux milles à l’équateur.' },
      ],
      hints: ['L’avance déclarée n’est pas une erreur : on la connaît d’avance.', 'Calculez l’avance prévue : 3 secondes par jour pendant 40 jours.', 'L’avance prévue est de 120 s. Retranchez-la de 129 s.'],
      effects: [{ giveClue: 'ce-qui-reste' }],
    },
    {
      id: 'lune',
      number: 5,
      title: 'La Lune pour aiguille',
      difficulty: 2,
      category: 'Calcul',
      nature: 'historique',
      location: 'greenwich',
      requires: { talked: 'maskelyne:lunaires' },
      context: 'Mr Maskelyne vous invite à juger vous-même de l’exigence de sa méthode.',
      statement: [
        { kind: 'p', text: 'La Lune sert d’aiguille, mais elle est très lente : il lui faut environ **2 minutes** pour avancer d’**une minute d’arc** (1′) parmi les étoiles.' },
        { kind: 'p', text: 'Un marin se trompe de 1′ en la visant : son heure de Greenwich est donc fausse de 2 minutes. Or **une minute de temps vaut 15′ de longitude**.' },
        { kind: 'p', text: 'De combien de minutes d’arc sa longitude est-elle fausse ?' },
      ],
      spec: {
        kind: 'numeric',
        answer: 30,
        tolerance: 3,
        unit: '′ de longitude',
        traps: [
          { value: 2, text: 'C’est l’erreur sur l’heure, en minutes de temps. Convertissez-la en longitude.' },
          { value: 15, text: 'C’est la valeur d’une seule minute de temps. Le marin se trompe de deux.' },
        ],
      },
      explanation: [
        { kind: 'formula', expr: '2 min × 15′ = 30′, soit un demi-degré' },
        { kind: 'p', text: 'Une toute petite erreur de visée fausse la longitude de près d’un **demi-degré**. La méthode exige donc un bon instrument, un observateur exercé et les tables de l’Almanach.' },
        { kind: 'note', tone: 'principe', text: 'Le compte exact : la Lune fait le tour du ciel en 27,3 jours, soit 33′ par heure en moyenne ; 1′ lui prend 1,8 minute, ce qui donne 27′ de longitude.' },
      ],
      hints: ['L’heure est fausse de 2 minutes de temps.', 'Chaque minute de temps vaut 15′ de longitude.', 'Multipliez 2 par 15.'],
      effects: [{ giveClue: 'lune-demi-degre' }],
    },
    {
      id: 'registre',
      number: 6,
      title: 'Le registre de Greenwich',
      difficulty: 2,
      category: 'Comparaison de documents',
      nature: 'historique',
      location: 'greenwich',
      requires: { all: [{ clue: 'epreuve-greenwich' }, { clue: 'positions-impropres' }, { clue: 'jamaique-incertaine' }] },
      context: 'Vous avez entendu l’astronome, l’horloger et son fils. Il est temps de confronter leurs témoignages.',
      statement: [
        {
          kind: 'facts',
          items: [
            { term: 'La Jamaïque', text: 'H4 n’a que 5,1 s de retard à l’arrivée. Mais la longitude de l’île, qui servait de référence, était mal connue.' },
            { term: 'Greenwich', text: 'H4 gagne près de 20 s par jour. Mais on l’a éprouvée debout et au soleil, pas comme en mer.' },
          ],
        },
        { kind: 'p', text: 'Que peut-on conclure de ces deux épreuves ?' },
      ],
      spec: {
        kind: 'choice',
        choices: [
          'H4 est inutilisable en mer.',
          'Maskelyne a triché.',
          'Aucune des deux ne tranche : il faut une référence sûre et des conditions proches de la mer.',
          'H4 est exacte : la Jamaïque le prouve.',
        ],
        answer: 2,
        remarks: {
          0: 'Une avance constante se corrige. Et l’épreuve de Greenwich ne ressemblait pas à la mer.',
          1: 'Rien ne l’indique : ses observations sont publiées, et chacun peut les refaire.',
          3: 'Comparée à quoi ? La longitude de l’île n’était pas sûre.',
        },
      },
      explanation: [
        {
          kind: 'p',
          text: 'Une avance de 20 s par jour n’est pas en soi un défaut : si elle est **constante**, elle se déclare et se corrige. Ce qui importe, c’est qu’elle ne change pas, et c’est précisément ce que les conditions de Greenwich, positions et chaleur, rendaient difficile à juger.',
        },
        {
          kind: 'p',
          text: 'Rien ne permet d’accuser Maskelyne : ses observations sont publiées et Harrison les discute point par point. Quant à la Jamaïque, un résultat ne vaut que ce que vaut sa référence.',
        },
        { kind: 'note', tone: 'fait', text: 'Les deux versions viennent du pamphlet de Harrison (1767), qui cite le compte rendu de Maskelyne. Chacun y défend sa cause : le carnet les présente comme telles.' },
      ],
      hints: ['Chaque épreuve a un « mais ». Lisez-les l’un après l’autre.', 'La première manque d’une référence sûre ; la seconde, de bonnes conditions.', 'Ne cherchez pas un coupable : cherchez ce qui manque aux deux épreuves.'],
      effects: [{ giveClue: 'conditions-epreuve' }],
      refs: ['jamaique-incertaine', 'epreuve-greenwich', 'positions-impropres'],
    },
    {
      id: 'chemin-force',
      number: 7,
      title: 'Le chemin de la force',
      difficulty: 2,
      category: 'Mécanique',
      nature: 'historique',
      location: 'kendall',
      requires: { talked: 'kendall:mecanisme' },
      context: 'Mr Kendall vous met au défi de retrouver l’ordre des organes qu’il a copiés, pièce pour pièce, d’après H4.',
      statement: [
        { kind: 'p', text: 'Remettez dans l’ordre le trajet de la force dans H4, depuis sa source jusqu’à l’échappement, qui entretient le balancier.' },
        {
          kind: 'list',
          items: [
            'La **fusée** égalise la traction du ressort : il la tire directement.',
            'Le **remontoir** est un petit ressort, réarmé par le rouage, qui pousse seul l’échappement.',
          ],
        },
      ],
      spec: {
        kind: 'ordering',
        items: [
          { id: 'rouage', label: 'Rouage' },
          { id: 'echappement', label: 'Échappement (roue et palettes)' },
          { id: 'ressort', label: 'Ressort moteur' },
          { id: 'remontoir', label: 'Remontoir' },
          { id: 'fusee', label: 'Fusée' },
        ],
        answer: ['ressort', 'fusee', 'rouage', 'remontoir', 'echappement'],
      },
      explanation: [
        {
          kind: 'p',
          text: 'Le **ressort moteur** tire la **fusée**, dont le profil conique compense la perte de force du ressort qui se détend. La fusée entraîne le **rouage**.',
        },
        {
          kind: 'p',
          text: 'Au niveau de la quatrième roue, le **remontoir** s’interpose : le rouage le réarme toutes les 7,5 secondes environ, et c’est lui seul qui pousse la **roue d’échappement**. Celle-ci agit sur les **palettes de diamant**, qui entretiennent les oscillations du **balancier** et de son spiral.',
        },
        {
          kind: 'note',
          tone: 'principe',
          text: 'Fusée et remontoir visent le même but : que le balancier reçoive une poussée aussi constante que possible, car un balancier poussé plus ou moins fort ne bat pas tout à fait au même rythme. C’est l’isochronisme, cœur de la régularité.',
        },
      ],
      hints: ['La force part toujours du ressort moteur.', 'Le ressort tire la fusée, et la fusée mène le rouage.', 'Le remontoir est réarmé par le rouage et pousse l’échappement : il est donc entre les deux.'],
      effects: [{ giveClue: 'chemin-force' }],
    },
    {
      id: 'flotte',
      number: 8,
      title: 'Une copie ou une flotte',
      difficulty: 1,
      category: 'Déduction',
      nature: 'historique',
      location: 'kendall',
      requires: { all: [{ clue: 'k1-cout' }, { clue: 'k2-simplifiee' }] },
      context: 'Mrs Penrose a six navires à équiper avant l’automne (une donnée inventée pour l’intrigue). Que tirer de ce que vous a appris Mr Kendall ?',
      statement: [
        {
          kind: 'facts',
          items: [
            { term: 'K1, copie fidèle', text: 'Trois ans de travail, 500 £.' },
            { term: 'K2, version simplifiée', text: 'Presque deux ans de travail, 200 £, encore à l’essai.' },
          ],
        },
        { kind: 'p', text: 'Que dire à Mrs Penrose ?' },
      ],
      spec: {
        kind: 'choice',
        choices: [
          'Elle peut équiper ses six navires avant l’automne.',
          'La montre se copie, mais elle est encore trop rare et trop chère pour une flotte.',
          'Personne d’autre que Harrison ne peut faire cette montre.',
          'La version à 200 £ suffira.',
        ],
        answer: 1,
        remarks: {
          0: 'Une seule copie fidèle a demandé trois ans.',
          2: 'Kendall l’a copiée, et William Harrison a jugé la copie mieux faite que l’original.',
          3: 'Elle est encore à l’essai : moins chère ne veut pas dire aussi bonne.',
        },
      },
      explanation: [
        { kind: 'p', text: 'K1 prouve que la montre se **reproduit** : un autre horloger l’a copiée, et William Harrison l’a jugée mieux faite que l’original. Mais il a fallu trois ans et 500 £ pour une seule pièce.' },
        { kind: 'formula', expr: '6 navires × 500 £ = 3 000 £, et au rythme de K1, des années de travail' },
        {
          kind: 'p',
          text: 'K2 coûte moins cher parce qu’elle est simplifiée : sans remontoir, elle n’est plus la même montre, et son essai n’est pas terminé. Moins cher ne veut pas dire aussi bon. Reproductible n’est pas disponible.',
        },
      ],
      hints: ['Combien de temps a demandé une seule copie ?', 'Combien coûteraient six copies à 500 £ ?', 'La montre se copie, mais peut-on en avoir six cette année ?'],
      effects: [{ giveClue: 'reproductible' }],
      refs: ['k1-cout', 'k2-simplifiee'],
    },
    {
      id: 'kew',
      number: 9,
      title: 'Sept jours à Kew',
      difficulty: 1,
      category: 'Lecture de données',
      nature: 'fiction',
      location: 'kew',
      requires: { talked: 'demainbray:epreuve' },
      context: 'Mr Demainbray vous soumet l’exercice qu’il donne aux jeunes gens, recopié dans le cahier des comparaisons.',
      statement: [
        { kind: 'p', text: 'Deux montres sont comparées chaque jour à la pendule de l’observatoire. Voici leur avance, en secondes, du premier au septième jour :' },
        {
          kind: 'facts',
          items: [
            { term: 'Montre A', text: '0 ; 2 ; 4 ; 6 ; 8 ; 10 ; 12' },
            { term: 'Montre B', text: '0 ; 1 ; −1 ; 2 ; 0 ; 1 ; 0' },
          ],
        },
        { kind: 'p', text: 'Laquelle confieriez-vous à un navire ?' },
        { kind: 'note', tone: 'fiction', text: 'Données construites pour l’exercice : ce ne sont pas les relevés de H5.' },
      ],
      spec: {
        kind: 'choice',
        choices: [
          'La montre B : le septième jour, elle est à l’heure.',
          'La montre B : elle ne s’écarte jamais de plus de 2 secondes.',
          'La montre A : elle gagne toujours 2 secondes par jour, et cela se corrige.',
          'Aucune : une montre qui avance est fausse.',
        ],
        answer: 2,
        remarks: {
          0: 'C’est un hasard : la veille, elle avançait encore.',
          1: 'Sur sept jours, oui. Mais personne ne peut prévoir ce qu’elle fera ensuite.',
          3: 'Une avance connue d’avance se retranche : souvenez-vous de la marche déclarée.',
        },
      },
      explanation: [
        { kind: 'p', text: 'A gagne **2 s chaque jour**, sans exception. Après six semaines, on sait qu’elle aura 42 × 2 = 84 s d’avance : il suffit de les retrancher.' },
        { kind: 'p', text: 'B passe de +1 à −1, puis à +2, sans règle. Qu’elle soit « à l’heure » le septième jour est un hasard ; en mer, personne ne pourrait prévoir son erreur.' },
        { kind: 'note', tone: 'principe', text: 'C’est le principe de toute épreuve de chronométrie : on juge la régularité de la marche, pas l’exactitude d’un instant. Une vraie montre n’est jamais aussi régulière que A.' },
      ],
      hints: ['Regardez de combien chaque montre change d’un jour à l’autre.', 'L’une des deux change toujours de la même quantité.', 'Une avance régulière se prévoit, donc se corrige.'],
      effects: [{ giveClue: 'regularite' }],
      refs: ['marche-declaree', 'ce-qui-reste'],
    },
    {
      id: 'lune-montre',
      number: 10,
      title: 'La montre et la Lune',
      difficulty: 2,
      category: 'Déduction',
      nature: 'fiction',
      location: 'plymouth',
      requires: { talked: 'wales:lune' },
      context: 'Mr Wales vous expose le cas qu’il redoute pour le voyage : une montre qui s’égare sans bruit.',
      statement: [
        { kind: 'p', text: 'Chaque semaine, Wales compare la longitude de la montre à celle que donne la Lune. La montre place le navire **trop à l’ouest**, et de plus en plus :' },
        {
          kind: 'facts',
          items: [
            { term: 'Semaine 1', text: '0′ d’écart' },
            { term: 'Semaine 2', text: '15′' },
            { term: 'Semaine 3', text: '30′' },
            { term: 'Semaine 4', text: '45′' },
          ],
        },
        { kind: 'p', text: 'Une mesure de la Lune peut se tromper de 10′, tantôt d’un côté, tantôt de l’autre. Que se passe-t-il ?' },
        { kind: 'note', tone: 'fiction', text: 'Données construites pour l’exercice.' },
      ],
      spec: {
        kind: 'choice',
        choices: [
          'Rien : les mesures de la Lune sont trop imprécises.',
          'La montre prend du retard, un peu plus chaque semaine.',
          'La montre prend de l’avance, un peu plus chaque semaine.',
          'La Lune se trompe un peu plus chaque semaine.',
        ],
        answer: 2,
        remarks: {
          0: 'Une erreur de hasard irait dans les deux sens. Ici, l’écart grandit toujours du même côté.',
          1: 'L’écart vient bien de la montre. Mais de quel côté place-t-elle le navire ? Pensez à la Constance.',
          3: 'Chaque mesure de la Lune est indépendante : ses erreurs ne s’accumulent pas.',
        },
      },
      explanation: [
        { kind: 'p', text: 'Une mesure isolée peut se tromper de 10′, mais l’écart grandit **régulièrement**, toujours du même côté : ce n’est plus le hasard, c’est la montre qui dérive.' },
        { kind: 'p', text: 'Elle place le navire **trop à l’ouest** : elle donne donc une heure de Greenwich trop tardive. Elle **avance**, comme la montre de la *Constance*.' },
        { kind: 'formula', expr: '15′ de longitude = 60 s de temps par semaine, soit environ 8,6 s par jour' },
        { kind: 'note', tone: 'principe', text: 'La montre donne une position chaque jour ; la Lune, plus lente à exploiter, la surveille. C’est l’usage combiné que pratiqueront les navigateurs pendant des décennies.' },
      ],
      hints: ['Le hasard ferait varier l’écart dans les deux sens.', 'Ce qui s’accumule semaine après semaine, c’est la dérive de la montre.', 'La montre de la Constance aussi plaçait le navire trop à l’ouest : avançait-elle ou retardait-elle ?'],
      effects: [{ giveClue: 'controle-lunaires' }],
      refs: ['montre-avance'],
    },
    {
      id: 'rapport',
      number: 11,
      title: 'Le rapport',
      difficulty: 2,
      category: 'Présentation de preuves',
      nature: 'historique',
      location: 'wapping',
      requires: { talked: 'penrose:rapport' },
      context: 'Mrs Penrose attend votre recommandation. Elle ne paiera que sur preuves.',
      statement: [{ kind: 'p', text: 'Choisissez votre conclusion, puis **un indice de votre carnet pour répondre à chacune des trois questions**.' }],
      spec: {
        kind: 'evidence',
        recommendations: [
          {
            id: 'les-deux',
            label: 'Former les officiers à la méthode de la Lune dès maintenant ; acheter des montres quand elles seront abordables ; contrôler l’une par l’autre.',
            outcome: 'juste',
            explanation:
              'C’est la conclusion que soutiennent toutes vos pièces : la montre est sûre si sa marche est régulière et contrôlée, mais elle est rare et chère ; les lunaires sont disponibles tout de suite et servent de contrôle.',
          },
          {
            id: 'montre-seule',
            label: 'Acheter dès cette année une montre de Harrison pour chaque navire, et s’y fier entièrement.',
            outcome: 'partielle',
            explanation:
              'La montre est la bonne méthode d’avenir, mais il n’y en a pas pour six navires cette année, à 500 £ pièce. Et une montre jamais contrôlée, c’est exactement ce qui a perdu la Constance.',
          },
          {
            id: 'lune-seule',
            label: 'S’en tenir à la Lune : les montres resteront des curiosités de savants.',
            outcome: 'partielle',
            explanation:
              'Les lunaires sont disponibles et sûres en moyenne, mais elles exigent un ciel dégagé, un instrument précis et de longs calculs. K1 montre déjà que la montre est reproductible : l’écarter, c’est se priver de l’avenir.',
          },
          {
            id: 'montre-ordinaire',
            label: 'Garder la montre du capitaine, mieux réglée à Londres avant chaque départ.',
            outcome: 'erronee',
            explanation:
              'Une montre ordinaire, sans compensation et dont la marche n’est ni connue ni contrôlée, est précisément la cause de l’erreur de la Constance.',
          },
        ],
        questions: ['La montre est-elle fiable, ou comment la contrôler ?', 'Que coûte-t-elle ?', 'Quelle autre méthode existe ?'],
        requiredTags: [['fiabilite', 'controle'], ['cout'], ['alternative']],
        count: 3,
        reference: { recommendation: 'les-deux', clues: ['controle-lunaires', 'k1-cout', 'almanach'] },
      },
      explanation: [
        {
          kind: 'p',
          text: 'Le secret de la longitude n’est pas une montre exacte : c’est une montre dont la **marche est régulière et connue**, et que l’on sait **contrôler**. C’est le principe de la chronométrie.',
        },
        {
          kind: 'p',
          text: 'En 1772, une telle montre existe et se reproduit, mais elle coûte 500 £ et demande des années de travail. Les distances lunaires, elles, sont disponibles dès maintenant avec l’Almanach, et serviront à contrôler la montre quand elle viendra.',
        },
        { kind: 'note', tone: 'pedagogique', text: 'Plusieurs combinaisons d’indices sont justes : il suffit d’en choisir un sur la fiabilité ou le contrôle, un sur le coût, un sur l’autre méthode.' },
      ],
      hints: [
        'Relisez les hypothèses du carnet : la montre est-elle fiable, peut-on en fabriquer d’autres, comment la contrôler ?',
        'Chaque méthode a sa faiblesse : l’une est chère et rare, l’autre exigeante et lente.',
        'Et si l’une contrôlait l’autre ? Un indice sur le contrôle ou la fiabilité, un sur le coût, un sur l’autre méthode.',
      ],
    },
  ],
  documents: [
    ...LONGITUDE.documents.filter((d) => ['acte-1714', 'gravure-h4', 'portrait-harrison', 'mouvement-h4'].includes(d.id)),
    {
      id: 'remarks-1767',
      title: 'Les « Remarks » de Harrison',
      date: '1767',
      nature: 'archive',
      description:
        'Extraits traduits de « Remarks on a Pamphlet lately published by the Rev. Mr. Maskelyne, under the Authority of the Board of Longitude », seconde édition, Londres, W. Sandby, 1767 (transcription du Project Gutenberg). Harrison y cite le compte rendu de Maskelyne pour le réfuter.',
      content: [
        { kind: 'quote', text: 'La montre gagnait, dès le tout début, près de 20 secondes par jour.', cite: 'Maskelyne, cité par Harrison (traduction)' },
        {
          kind: 'quote',
          text: 'Ces derniers essais de la montre en position verticale ne pouvaient être destinés à montrer de combien elle irait juste en mer.',
          cite: 'Maskelyne, cité par Harrison (traduction)',
        },
        {
          kind: 'quote',
          text: 'Elle n’irait pas à la même marche dans des positions si différentes, où le mouvement d’un navire ne pourrait jamais la mettre.',
          cite: 'Harrison (traduction)',
        },
        {
          kind: 'quote',
          text: 'Placée dans une boîte avec une vitre au couvercle et une autre sur le côté, dans l’embrasure d’une fenêtre exposée au sud-est, tandis que le thermomètre était placé dans une partie ombragée de la pièce.',
          cite: 'Harrison (traduction)',
        },
        { kind: 'note', tone: 'fait', text: 'Texte polémique : il présente la version de Harrison. Le compte rendu de Maskelyne n’est connu ici que par ces citations et par son titre.' },
      ],
    },
    {
      id: 'account-1767',
      title: 'Le compte rendu de Maskelyne',
      date: '1767',
      nature: 'archive',
      description:
        '« An Account of the Going of Mr. John Harrison’s Watch, at the Royal Observatory, from May 6th, 1766, to March 4th, 1767 », publié par ordre des commissaires de la longitude, avec les observations originales.',
      content: [
        {
          kind: 'facts',
          items: [
            { term: 'Épreuve', text: 'Du 6 mai 1766 au 4 mars 1767, à l’Observatoire royal.' },
            { term: 'Méthode', text: 'Remontage et comparaison quotidienne avec la pendule de l’Observatoire, attestés par un officier de l’hôpital de Greenwich.' },
            { term: 'Conclusion', text: 'La montre ne peut garder la longitude à un degré près pendant un voyage de six semaines aux Antilles, ni à un demi-degré plus d’une quinzaine de jours.' },
          ],
        },
        { kind: 'note', tone: 'fait', text: 'Le texte original n’a pas été consulté : ces éléments viennent du catalogue des Royal Museums Greenwich et des citations qu’en fait Harrison.' },
      ],
    },
  ],
  finale: 'rapport',
  epilogues: [
    {
      outcome: 'juste',
      title: 'Le secret de la longitude',
      blocks: [
        {
          kind: 'p',
          text: 'Mrs Penrose relit votre rapport deux fois, puis le plie. À l’automne, deux de ses officiers apprennent les distances lunaires ; elle met de côté, chaque année, de quoi acheter une montre marine le jour où l’on en vendra d’éprouvées.',
        },
        {
          kind: 'p',
          text: 'Vous avez trouvé le secret : une montre n’a pas à être exacte. Il faut que sa marche soit **régulière et connue**, et que l’on sache la **contrôler**.',
        },
        { kind: 'note', tone: 'fiction', text: 'La décision de Mrs Penrose et le sort de ses navires sont inventés.' },
      ],
    },
    {
      outcome: 'partielle',
      title: 'Une demi-réponse',
      blocks: [
        {
          kind: 'p',
          text: 'Mrs Penrose suit votre avis, mais une méthode seule laisse ses capitaines sans recours : la montre, rare et chère, sans rien pour la contrôler ; ou la Lune, que les nuages cachent des semaines durant.',
        },
        {
          kind: 'p',
          text: 'Le secret tenait dans l’alliance des deux : une montre dont la marche est régulière et connue, contrôlée par les distances lunaires.',
        },
        { kind: 'note', tone: 'fiction', text: 'La décision de Mrs Penrose et le sort de ses navires sont inventés.' },
      ],
    },
    {
      outcome: 'erronee',
      title: 'La même erreur',
      blocks: [
        {
          kind: 'p',
          text: 'La montre du capitaine repart, mieux réglée, mais toujours sans compensation ni contrôle. Rien n’empêchera la *Constance* de se perdre à nouveau.',
        },
        {
          kind: 'p',
          text: 'Le secret était ailleurs : une montre de marine dont la marche est régulière et connue, contrôlée par les distances lunaires.',
        },
        { kind: 'note', tone: 'fiction', text: 'La décision de Mrs Penrose et le sort de ses navires sont inventés.' },
      ],
    },
  ],
  history: [
    {
      kind: 'p',
      text: 'En 1714, le Longitude Act promet jusqu’à 20 000 £ à qui trouvera une méthode pratique pour déterminer la longitude en mer. En 1772, deux méthodes rivalisent : le garde-temps, dont John Harrison a démontré la possibilité avec H4, et les distances lunaires, rendues praticables par l’Almanach nautique de Nevil Maskelyne.',
    },
    {
      kind: 'list',
      items: [
        '**Juillet 1772.** Le *Resolution* et l’*Adventure* quittent Plymouth le 13 juillet. Au terme de dix semaines d’observations chez le roi, H5 n’aurait accumulé qu’environ 4½ secondes d’erreur (chiffre rapporté par R. T. Gould ; l’épreuve n’était pas officielle).',
        '**Juin 1773.** Le Parlement accorde 8 750 £ à John et William Harrison. Le prix du Longitude Act, lui, ne sera jamais décerné à personne.',
        '**1775.** Au retour du voyage, seule la montre de Kendall a donné satisfaction. Cook l’appelle « notre fidèle amie la montre » et « notre guide qui ne nous a jamais fait défaut » ; K1 repartira avec lui pour son troisième voyage.',
        '**24 mars 1776.** John Harrison meurt à Red Lion Square.',
        '**Ensuite.** Les montres marines deviennent peu à peu moins chères, mais les distances lunaires resteront longtemps en usage à côté d’elles.',
      ],
    },
  ],
  sources: [
    ...LONGITUDE.sources,
    // 10
    { title: 'Remarks on a Pamphlet lately published by the Rev. Mr. Maskelyne (J. Harrison, 1767, 2ᵉ édition)', publisher: 'Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/37321' },
    // 11
    { title: 'An Account of the Going of Mr. John Harrison’s Watch (N. Maskelyne, 1767), notice', publisher: 'Royal Museums Greenwich, bibliothèque', url: 'https://www.rmg.co.uk/collections/library/rmgl-501' },
    // 12
    { title: 'John Harrison, Red Lion Square', publisher: 'English Heritage, Blue Plaques', url: 'https://www.english-heritage.org.uk/visit/blue-plaques/john-harrison' },
    // 13
    { title: 'K2, Larcum Kendall', publisher: 'Royal Museums Greenwich', url: 'https://www.rmg.co.uk/collections/objects/rmgc-object-79183' },
    // 14
    { title: 'King’s Observatory (Kew Observatory)', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Kew_Observatory' },
    // 15
    { title: 'Stephen Demainbray', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Stephen_Demainbray' },
    // 16
    { title: 'Larcum Kendall', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Larcum_Kendall' },
    // 17
    { title: 'William Wales (astronomer)', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/William_Wales_(astronomer)' },
    // 18
    { title: 'Observations taken on Drakes Isle on Plymouth Sound, 1772-06-29 – 1772-07-09 (papiers du Board of Longitude, notice)', publisher: 'Cambridge University Library', url: 'https://archivesearch.lib.cam.ac.uk/repositories/2/archival_objects/161084' },
    // 19
    { title: 'Rediscovering Drake’s Island', publisher: 'Royal Museums Greenwich, blog', url: 'https://www.rmg.co.uk/stories/blog/rediscovering-drakes-island' },
    // 20
    { title: 'Prior to Cook’s second voyage: the timekeepers (transcription d’instructions du Board of Longitude)', publisher: 'xnatmap.org', url: 'https://www.xnatmap.org/adnm/docs/1genmap/timekeepers.htm' },
    // 21
    { title: 'John Harrison', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/John_Harrison' },
  ],
}
