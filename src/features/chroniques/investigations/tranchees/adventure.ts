import { TRANCHEES } from '../../../../data/chroniques/tranchees'
import { rect } from '../../engine/geometry'
import type { Adventure } from '../../engine/types'

/**
 * « Le temps des tranchées » au format aventure, en cinq chapitres :
 * 1. l'atelier Dufresne, à Amiens ; 2. la gare d'Amiens ; 3. le cantonnement et le poste de
 * secours, près d'Albert, dans l'ordre choisi ; 4. le poste de commandement du bataillon ;
 * 5. retour à l'atelier (énigme finale). Conception : docs/chroniques/conception-tranchees.md.
 *
 * Part de fiction : l'enquêteur, Germaine Dufresne, le sous-lieutenant Hale, le sergent-major
 * Pike, l'infirmière Laing, le caporal Davies, M. Roussel, le bataillon (aucun régiment réel
 * n'est nommé), la répétition du 20 juin et toutes les répliques sont inventés. Les dates des
 * heures d'été, l'heure légale, les montres de tranchée et les faits du 1er juillet 1916 sont
 * sourcés. Les relevés de montres sont des « données construites », signalées dans les énoncés.
 *
 * Données construites, vérifiées entre elles :
 * - A Company réglée le 15 juin à 9 h (heure de la brigade) ; montre de Hale : +24 s/j ;
 * - B Company réglée le 17 juin à 9 h (montre de Pike, mise à l'heure de la gare le 16 au soir) ;
 *   montre du capitaine de B : −20 s/j ;
 * - répétition le 20 juin à 9 h : A part 5 × 24 = 120 s trop tôt (8 h 58), B 3 × 20 = 60 s trop
 *   tard (9 h 01) : 180 s d'écart, ce que confirme le rapport de l'observateur.
 *
 * Coordonnées des zones : repère 1600 × 1000 des décors (./scenes).
 */
export const TRANCHEES_ADVENTURE: Adventure = {
  id: 'tranchees',
  title: 'Le temps des tranchées',
  start: 'atelier',
  intro: [
    {
      kind: 'p',
      text: 'Amiens, 21 juin 1916. Toute l’armée britannique se prépare à une grande offensive sur la Somme. Dans un petit atelier d’horlogerie de la ville, un jeune officier attend : la veille, à l’exercice, deux compagnies de son bataillon sont parties à trois minutes d’écart.',
    },
    {
      kind: 'note',
      tone: 'fiction',
      title: 'Ce qui est inventé',
      text: 'Votre rôle, Germaine Dufresne, le sous-lieutenant Hale et son bataillon, le sergent-major Pike, l’infirmière Laing, le caporal Davies, M. Roussel et la répétition du 20 juin sont des inventions. Les dates des heures d’été, l’heure légale, les montres de tranchée et les faits du 1er juillet 1916 sont documentés ; le carnet distingue toujours le fait de la fiction.',
    },
  ],
  chapters: [
    { id: 'trois-minutes', title: 'Chapitre 1 · Trois minutes' },
    { id: 'gare', title: 'Chapitre 2 · L’heure de la gare', startsWhen: { all: [{ puzzle: 'grille' }, { puzzle: 'poignet' }] } },
    { id: 'compagnies', title: 'Chapitre 3 · Deux compagnies', startsWhen: { puzzle: 'heure-ete' } },
    { id: 'brigade', title: 'Chapitre 4 · L’heure de la brigade', startsWhen: { all: [{ puzzle: 'observateur' }, { puzzle: 'marche-hale' }, { clue: 'ref-b' }] } },
    { id: 'rapport', title: 'Chapitre 5 · Le rapport', startsWhen: { all: [{ puzzle: 'trois-minutes' }, { puzzle: 'heure-h' }] } },
  ],
  locations: [
    {
      id: 'atelier',
      name: 'Atelier Dufresne, Amiens',
      caption: 'Amiens, juin 1916',
      nature: 'fiction',
      description: 'Un petit atelier d’horlogerie en ville, où les officiers britanniques défilent. Amiens est alors une grande ville de l’arrière ; l’atelier et sa patronne sont inventés.',
      map: { x: 18, y: 62 },
    },
    {
      id: 'gare',
      name: 'Gare d’Amiens',
      caption: 'Gare d’Amiens, 22 juin 1916',
      nature: 'reconstitution',
      description: 'Le hall de la gare, sous sa verrière, encombré de soldats en kaki et en bleu horizon. Le lieu est réel ; l’intérieur et le chef de gare sont une reconstitution.',
      map: { x: 26, y: 54 },
      unlockedBy: { all: [{ puzzle: 'grille' }, { puzzle: 'poignet' }] },
      journey: 'À pied, par les rues d’Amiens où passent les convois, jusqu’à la gare…',
    },
    {
      id: 'cantonnement',
      name: 'Cantonnement près d’Albert',
      caption: 'Près d’Albert, 23 juin 1916',
      nature: 'reconstitution',
      description:
        'Un cantonnement de l’arrière, avec ses tentes et son terrain d’exercice. Albert est sur la route et la voie ferrée directes d’Amiens, juste derrière le front. Le cantonnement et ses occupants sont une reconstitution.',
      map: { x: 70, y: 38 },
      unlockedBy: { puzzle: 'heure-ete' },
      journey: 'En train jusqu’à Albert, dans un wagon de troupes, puis à pied sur une route bordée de peupliers…',
    },
    {
      id: 'poste-secours',
      name: 'Poste de secours de l’arrière',
      caption: 'Près d’Albert, 23 juin 1916',
      nature: 'reconstitution',
      description: 'Quelques tentes marquées de la croix rouge, tenues avec une propreté sévère. Le poste et son infirmière sont une reconstitution.',
      map: { x: 63, y: 50 },
      unlockedBy: { puzzle: 'heure-ete' },
      journey: 'À pied, à travers le cantonnement, jusqu’aux tentes du poste de secours…',
    },
    {
      id: 'commandement',
      name: 'Poste de commandement du bataillon',
      caption: 'Près d’Albert, fin juin 1916',
      nature: 'reconstitution',
      description: 'Un abri étayé de madriers, avec un téléphone de campagne, des cartes et une lampe tempête. Le bataillon est inventé ; ce type de poste est une reconstitution.',
      map: { x: 80, y: 28 },
      unlockedBy: { all: [{ puzzle: 'observateur' }, { puzzle: 'marche-hale' }, { clue: 'ref-b' }] },
      journey: 'Dans un camion de ravitaillement, puis à pied le long des abris, jusqu’au poste du bataillon…',
    },
  ],
  hotspots: [
    /* ---------- Atelier Dufresne ---------- */
    {
      id: 'montre-hale',
      location: 'atelier',
      label: 'La montre du lieutenant',
      nature: 'fiction',
      shape: rect(900, 560, 1040, 670),
      examine: [
        {
          kind: 'p',
          text: 'Une petite montre d’argent dans un bracelet de cuir, aux anses soudées. Chiffres et aiguilles sont peints d’une matière luminescente. Devant le verre, une **grille** de métal ajourée, fixée à charnière.',
        },
        { kind: 'note', tone: 'fiction', text: 'Cette montre est inventée ; elle est du type des montres de tranchée documentées.' },
      ],
      puzzle: 'grille',
    },
    {
      id: 'etabli',
      location: 'atelier',
      label: 'Établi : montres à transformer',
      nature: 'reconstitution',
      shape: rect(560, 560, 880, 670),
      examine: [
        {
          kind: 'p',
          text: 'Sur l’établi, de petites montres de poche en attente, des fils de métal coupés à longueur, un fer à souder, un flacon de peinture luminescente et une grille encore brillante. Germaine Dufresne fait des montres de poche des montres de poignet.',
        },
      ],
      puzzle: 'poignet',
    },
    {
      id: 'vitrine',
      location: 'atelier',
      label: 'Vitrine',
      nature: 'reconstitution',
      shape: rect(60, 120, 300, 700),
      examine: [
        {
          kind: 'p',
          text: 'Des montres de poche d’occasion, quelques chaînes, et au centre une montre de tranchée en or, aux anses de fil, qui attend son acheteur.',
        },
      ],
      document: 'tranchee-1916',
    },
    {
      id: 'publicite',
      location: 'atelier',
      label: 'Publicité « Campaign Watch »',
      nature: 'historique',
      shape: rect(420, 170, 620, 400),
      examine: [
        {
          kind: 'p',
          text: 'Une réclame découpée dans un journal anglais et épinglée au mur : une montre-bracelet « de campagne », vendue aux officiers. Germaine l’a gardée pour montrer à ses clients ce qu’ils viennent chercher.',
        },
      ],
      document: 'campaign-1915',
    },
    {
      id: 'lettre',
      location: 'atelier',
      label: 'Lettre du front',
      nature: 'fiction',
      shape: rect(1360, 560, 1540, 680),
      examine: [
        {
          kind: 'p',
          text: 'Une lettre de quatre lignes, pliée sur le guéridon, signée « Ton Lucien ». Il va bien, il a froid aux pieds, il demande si l’atelier tient. Germaine la relit chaque soir.',
        },
        { kind: 'note', tone: 'fiction', text: 'Lucien Dufresne et sa lettre sont inventés.' },
      ],
    },

    /* ---------- Gare d’Amiens ---------- */
    {
      id: 'affiche',
      location: 'gare',
      label: 'Affiche : l’heure d’été',
      nature: 'historique',
      shape: rect(260, 260, 460, 520),
      examine: [
        {
          kind: 'p',
          text: 'Un avis officiel collé près des guichets : le 14 juin à 23 h, toutes les horloges ont été avancées d’une heure. Plus bas, une feuille militaire en anglais annonce la même chose pour les armées britanniques en France.',
        },
      ],
      document: 'avis-heure-ete',
      effects: [{ giveClue: 'ete-dates' }],
      puzzle: 'heure-ete',
    },
    {
      id: 'horloge-gare',
      location: 'gare',
      label: 'Horloge du hall',
      nature: 'reconstitution',
      shape: rect(700, 90, 1000, 330),
      examine: [
        {
          kind: 'p',
          text: 'Une grande horloge à cadran blanc, au-dessus des voies. Les trains partent sur elle, et les soldats viennent y régler leur montre avant de monter.',
        },
        {
          kind: 'note',
          tone: 'fait',
          text: 'Depuis la loi du 9 mars 1911, l’heure légale française est le temps moyen de Paris retardé de 9 min 21 s : c’est l’heure de Greenwich.',
        },
      ],
    },
    {
      id: 'horaire',
      location: 'gare',
      label: 'Horaire militaire',
      nature: 'reconstitution',
      shape: rect(1060, 260, 1240, 520),
      examine: [
        {
          kind: 'p',
          text: 'Un tableau de marche couvert de colonnes : trains de troupes, de munitions, de ravitaillement. Tout est compté à la minute, et la ligne d’Albert y revient sans cesse.',
        },
      ],
    },
    {
      id: 'train',
      location: 'gare',
      label: 'Train de troupes',
      nature: 'reconstitution',
      shape: rect(1300, 200, 1560, 800),
      examine: [
        {
          kind: 'p',
          text: 'Des wagons de marchandises marqués à la craie, portes ouvertes. Des soldats chargés de leur paquetage attendent le départ vers le front, assis sur leurs sacs.',
        },
      ],
    },

    /* ---------- Cantonnement ---------- */
    {
      id: 'rapport-observateur',
      location: 'cantonnement',
      label: 'Rapport de l’observateur',
      nature: 'fiction',
      shape: rect(700, 600, 880, 700),
      examine: [
        {
          kind: 'p',
          text: 'Sur une table de campagne, une copie du rapport d’un officier d’état-major qui a suivi la répétition du 20 juin, montre en main. Quelques lignes au crayon, une heure pour chaque compagnie.',
        },
      ],
      document: 'rapport-observateur',
      puzzle: 'observateur',
    },
    {
      id: 'carnet-pike',
      location: 'cantonnement',
      label: 'Carnet du sergent-major',
      nature: 'fiction',
      shape: rect(1180, 600, 1340, 700),
      examine: [
        {
          kind: 'p',
          text: 'Un carnet noir posé sur une caisse de munitions vide. Pike y note tout : les rations, les corvées, et chaque matin l’écart entre la montre du capitaine de B Company et la sienne.',
        },
      ],
      document: 'carnet-pike',
      effects: [{ giveClue: 'marche-b' }],
    },
    {
      id: 'tranchees-exercice',
      location: 'cantonnement',
      label: 'Tranchées d’exercice',
      nature: 'historique',
      shape: rect(60, 600, 520, 800),
      examine: [
        {
          kind: 'p',
          text: 'Derrière le cantonnement, un réseau de tranchées d’exercice creusé pour répéter l’attaque. C’est là que les deux compagnies sont parties, le 20 juin, au coup de sifflet.',
        },
        {
          kind: 'note',
          tone: 'fait',
          text: 'Des tranchées d’exercice ont été creusées pour entraîner les troupes avant leur départ pour le front, et parfois pour répéter une opération précise. La répétition du 20 juin est inventée.',
        },
      ],
    },
    {
      id: 'tentes',
      location: 'cantonnement',
      label: 'Tentes',
      nature: 'reconstitution',
      shape: rect(80, 160, 520, 520),
      examine: [
        {
          kind: 'p',
          text: 'Des tentes coniques alignées au cordeau. Devant l’une d’elles, des hommes graissent leurs fusils ; d’autres écrivent, un carnet sur les genoux.',
        },
      ],
    },
    {
      id: 'clocher-albert',
      location: 'cantonnement',
      label: 'Le clocher d’Albert',
      nature: 'historique',
      shape: rect(1360, 120, 1560, 520),
      examine: [
        {
          kind: 'p',
          text: 'Au loin, au sommet du clocher de la basilique d’Albert, la statue dorée de la Vierge, frappée par un obus en 1915, penche au-dessus de la ville. Les soldats britanniques en ont fait une légende.',
        },
      ],
    },

    /* ---------- Poste de secours ---------- */
    {
      id: 'cahier-laing',
      location: 'poste-secours',
      label: 'Cahier de visites',
      nature: 'fiction',
      shape: rect(560, 600, 760, 700),
      examine: [
        {
          kind: 'p',
          text: 'Un cahier d’écolier tenu d’une écriture nette : date, heure, nom, soins donnés. En marge de deux visites du lieutenant Hale, une remarque sur sa montre.',
        },
      ],
      document: 'cahier-laing',
      effects: [{ giveClue: 'releves-hale' }],
      puzzle: 'marche-hale',
    },
    {
      id: 'pendule-poste',
      location: 'poste-secours',
      label: 'Pendule du poste',
      nature: 'fiction',
      shape: rect(700, 150, 880, 330),
      examine: [
        {
          kind: 'p',
          text: 'Une pendule de bureau accrochée au mât de la tente. Le médecin la remet chaque matin à l’heure que la brigade passe au téléphone : c’est la référence du poste.',
        },
      ],
    },
    {
      id: 'tentes-croix',
      location: 'poste-secours',
      label: 'Tentes du poste',
      nature: 'reconstitution',
      shape: rect(60, 140, 420, 700),
      examine: [
        {
          kind: 'p',
          text: 'Des tentes de toile marquées d’une croix rouge, lits de camp alignés, draps tirés. Tout est prêt, et l’on préfère ne pas penser à quoi.',
        },
      ],
    },
    {
      id: 'armoire',
      location: 'poste-secours',
      label: 'Caisse à pansements',
      nature: 'reconstitution',
      shape: rect(1300, 300, 1540, 800),
      examine: [
        {
          kind: 'p',
          text: 'Des caisses de bois ouvertes : rouleaux de pansements, attelles, flacons étiquetés. Sur le couvercle, l’inventaire, tenu à jour au crayon.',
        },
      ],
    },

    /* ---------- Poste de commandement ---------- */
    {
      id: 'telephone',
      location: 'commandement',
      label: 'Téléphone de campagne',
      nature: 'reconstitution',
      shape: rect(560, 560, 720, 680),
      examine: [
        {
          kind: 'p',
          text: 'Un téléphone de campagne dans sa boîte de bois, relié par un fil qui court le long de l’abri. C’est par lui que les ordres arrivent, et l’heure.',
        },
      ],
    },
    {
      id: 'cahier-messages',
      location: 'commandement',
      label: 'Cahier des messages',
      nature: 'fiction',
      shape: rect(740, 580, 920, 680),
      examine: [
        {
          kind: 'p',
          text: 'Le cahier où Davies consigne chaque message reçu, à la minute. Une ligne du 15 juin est soulignée : l’heure passée par la brigade, et la liste des officiers venus la prendre.',
        },
      ],
      document: 'cahier-davies',
    },
    {
      id: 'fiche-synchro',
      location: 'commandement',
      label: 'Fiche de synchronisation',
      nature: 'fiction',
      shape: rect(940, 580, 1100, 680),
      requires: { puzzle: 'trois-minutes' },
      examine: [
        {
          kind: 'p',
          text: 'Une feuille vierge à l’en-tête du bataillon, que le commandant a fait préparer : « Procédure de mise à l’heure ». Il reste à l’écrire.',
        },
      ],
      puzzle: 'heure-h',
    },
    {
      id: 'carte-ancre',
      location: 'commandement',
      label: 'Carte de l’Ancre',
      nature: 'reconstitution',
      shape: rect(260, 180, 560, 420),
      examine: [
        {
          kind: 'p',
          text: 'Une carte d’état-major de la vallée de l’Ancre, punaisée à la paroi de l’abri. Albert, les villages, la rivière ; la ligne de front tracée au crayon gras.',
        },
      ],
    },
    {
      id: 'lampe',
      location: 'commandement',
      label: 'Lampe tempête',
      nature: 'reconstitution',
      shape: rect(1300, 140, 1440, 320),
      examine: [
        {
          kind: 'p',
          text: 'Une lampe tempête suspendue à une poutre. Dans l’abri, il fait nuit à midi ; les cadrans luminescents se lisent mieux que les cartes.',
        },
      ],
    },
  ],
  characters: [
    {
      id: 'germaine',
      name: 'Germaine Dufresne',
      role: 'Horlogère, patronne de l’atelier ; son mari est au front.',
      nature: 'fiction',
      personality: 'Ferme et méthodique ; elle ne croit que ce qu’elle a mesuré.',
      location: 'atelier',
      figure: rect(1120, 360, 1300, 905),
      topics: [
        {
          id: 'atelier',
          label: 'L’atelier',
          lines: [
            { speaker: 'germaine', text: 'Depuis que Lucien est parti, je tiens l’atelier seule. Les officiers anglais m’apportent leurs montres de poche.' },
            { speaker: 'germaine', mood: 'pensif', text: 'Ils les veulent au poignet, lisibles la nuit. Ils appellent ça des montres de tranchée.' },
          ],
          puzzle: 'poignet',
        },
        {
          id: 'heure',
          label: 'Une piste',
          requires: { talked: 'hale:montre' },
          lines: [
            { speaker: 'germaine', mood: 'pensif', text: 'Réglée à Londres le 10 juin, dites-vous ? Les Anglais ont avancé leurs horloges en mai. Nous, seulement le 14 juin.' },
            { speaker: 'germaine', text: 'Voilà peut-être vos trois minutes. Allez voir M. Roussel, à la gare : personne ne connaît l’heure mieux que lui.' },
          ],
        },
      ],
      reactions: [
        {
          clue: 'grille-verre',
          lines: [{ speaker: 'germaine', mood: 'sourire', text: 'C’est ce que je répète à mes clients. Un peu de laiton n’arrête pas un éclat d’obus.' }],
        },
        {
          clue: 'marche-hale',
          lines: [{ speaker: 'germaine', mood: 'contrarie', text: 'Vingt-quatre secondes par jour ! Je la lui réglerai, s’il m’en laisse le temps.' }],
        },
        {
          clue: 'ete-hors-cause',
          lines: [{ speaker: 'germaine', mood: 'pensif', text: 'Une heure, pas trois minutes. J’aurais dû compter avant de parler.' }],
        },
      ],
      noReaction: [{ speaker: 'germaine', mood: 'pensif', text: 'Je ne vois pas. Demandez-moi plutôt une anse ou un ressort.' }],
    },
    {
      id: 'hale',
      name: 'Edward Hale',
      role: 'Sous-lieutenant de A Company, votre commanditaire.',
      nature: 'fiction',
      personality: 'Consciencieux et nerveux, vingt ans ; il parle un français appliqué et croit sa montre infaillible.',
      location: 'atelier',
      figure: rect(330, 380, 510, 905),
      topics: [
        {
          id: 'repetition',
          label: 'La répétition',
          lines: [
            { speaker: 'hale', text: 'Madame Dufresne dit que vous savez faire parler les montres. J’en ai besoin.' },
            { speaker: 'hale', mood: 'contrarie', text: 'Hier, à l’exercice, A Company est partie à neuf heures. B Company aussi, d’après B Company. Il y avait trois minutes entre les deux.' },
            { speaker: 'vous', text: 'Trois minutes, est-ce beaucoup ?' },
            { speaker: 'hale', mood: 'pensif', text: 'Derrière un barrage d’artillerie, c’est la différence entre le suivre et le recevoir. Le commandant veut savoir quelle montre ment. Avant le grand jour.' },
          ],
          effects: [{ giveClue: 'trois-minutes' }],
        },
        {
          id: 'montre',
          label: 'Sa montre',
          requires: { talked: 'hale:repetition' },
          lines: [
            { speaker: 'hale', mood: 'sourire', text: 'La mienne ne ment pas. Achetée à Londres, mise à l’heure chez le bijoutier le 10 juin.' },
            { speaker: 'hale', text: 'Depuis, je ne l’ai remise à l’heure qu’une fois : le 15 au matin, au poste du bataillon, quand la brigade a passé l’heure au téléphone.' },
            { speaker: 'hale', mood: 'sourire', text: 'Et voyez cette grille : elle arrête les éclats, à ce qu’on dit.' },
          ],
          effects: [{ giveClue: 'montre-londres' }],
        },
        {
          id: 'rapport',
          label: 'Votre conclusion',
          requires: { all: [{ puzzle: 'trois-minutes' }, { puzzle: 'heure-h' }] },
          lines: [
            { speaker: 'hale', mood: 'pensif', text: 'Nous remontons en ligne. Le commandant attend un mot de moi ce soir.' },
            { speaker: 'hale', text: 'Quelle montre mentait ? Une conclusion, et trois preuves de votre carnet. Il n’écoutera rien d’autre.' },
          ],
          puzzle: 'rapport',
        },
      ],
      reactions: [
        {
          clue: 'grille-verre',
          lines: [{ speaker: 'hale', mood: 'sourire', text: 'Du verre, alors. Tant pis pour la légende : je n’en dirai rien à ma mère.' }],
        },
        {
          clue: 'ete-hors-cause',
          lines: [
            { speaker: 'hale', mood: 'surpris', text: 'Le 13, j’avais donc une heure d’avance sur toute la ville ? J’ai cru que la gare retardait.' },
            { speaker: 'hale', mood: 'pensif', text: 'Mais depuis le 15, nous sommes d’accord. Ce n’est pas cela.' },
          ],
        },
        {
          clue: 'depart-observe',
          lines: [{ speaker: 'hale', mood: 'contrarie', text: 'A Company partie avant l’heure ? Ma compagnie ? C’était donc ma montre…' }],
        },
        {
          clue: 'marche-hale',
          lines: [{ speaker: 'hale', mood: 'contrarie', text: 'Vingt-quatre secondes par jour. Miss Laing me l’avait dit, et j’ai ri.' }],
        },
      ],
      noReaction: [{ speaker: 'hale', mood: 'pensif', text: 'Pardon… je ne vois pas le rapport, monsieur.' }],
    },
    {
      id: 'roussel',
      name: 'M. Roussel',
      role: 'Chef de gare à Amiens.',
      nature: 'fiction',
      personality: 'Formaliste, fier de ses horloges ; il a une mémoire d’horaire.',
      location: 'gare',
      figure: rect(760, 380, 940, 905),
      topics: [
        {
          id: 'heure',
          label: 'L’heure de la gare',
          lines: [
            { speaker: 'roussel', mood: 'sourire', text: 'Mon horloge donne l’heure légale, monsieur. Les trains ne partent pas à peu près.' },
            { speaker: 'roussel', text: 'Depuis 1911, c’est l’heure de Greenwich. Les Anglais n’ont qu’à lever les yeux.' },
          ],
        },
        {
          id: 'ete',
          label: 'L’heure d’été',
          requires: { talked: 'roussel:heure' },
          lines: [
            { speaker: 'roussel', text: 'Le 14 juin à vingt-trois heures, nous avons avancé toutes les horloges d’une heure : onze heures du soir sont devenues minuit.' },
            { speaker: 'roussel', mood: 'pensif', text: 'Les Anglais l’avaient fait chez eux le 21 mai. Leurs armées, ici, ont changé le même soir que nous. Tout est sur l’affiche.' },
          ],
        },
        {
          id: 'soldats',
          label: 'Les soldats à l’horloge',
          requires: { talked: 'roussel:heure' },
          lines: [
            { speaker: 'roussel', text: 'Ils viennent tous régler leur montre sous mon horloge. Le 16 au soir, un sergent-major anglais est resté dix minutes, montre de poche à la main, à attendre la seconde exacte.' },
            { speaker: 'roussel', mood: 'sourire', text: 'Un homme sérieux. Il m’a dit qu’il donnerait cette heure-là à toute une compagnie.' },
          ],
          effects: [{ giveClue: 'visite-pike' }],
        },
      ],
      reactions: [
        {
          clue: 'montre-londres',
          lines: [{ speaker: 'roussel', mood: 'pensif', text: 'Réglée à Londres ? Lisez l’affiche, monsieur, et comptez. Tout y est.' }],
        },
        {
          clue: 'trois-minutes',
          lines: [{ speaker: 'roussel', mood: 'contrarie', text: 'Trois minutes ? Chez moi, un train qui part avec trois minutes d’écart, c’est un rapport au chef de district.' }],
        },
      ],
      noReaction: [{ speaker: 'roussel', mood: 'contrarie', text: 'Cela ne figure pas à l’horaire, monsieur.' }],
    },
    {
      id: 'pike',
      name: 'Albert Pike',
      role: 'Sergent-major de B Company, vétéran.',
      nature: 'fiction',
      personality: 'Bourru et fier ; il tient à sa montre de poche comme à son grade, et n’aime pas avouer d’où il tient son heure.',
      location: 'cantonnement',
      figure: rect(900, 360, 1080, 905),
      topics: [
        {
          id: 'montre',
          label: 'Sa montre',
          lines: [
            { speaker: 'pike', mood: 'contrarie', text: 'Trente ans qu’elle me suit, celle-là. Pas une fois en retard.' },
            { speaker: 'pike', text: 'Ces bracelets de dame, ça se dérègle au premier coup de pelle.' },
          ],
        },
        {
          id: 'b-company',
          label: 'B Company',
          requires: { talked: 'pike:montre' },
          lines: [
            { speaker: 'pike', text: 'B Company est partie à neuf heures, à la montre du capitaine. Comme il faut.' },
            { speaker: 'vous', text: 'Et le capitaine, d’où tenait-il son heure ?' },
            { speaker: 'pike', mood: 'contrarie', text: 'De moi, pardi. Et la mienne est juste. Le reste ne vous regarde pas.' },
          ],
        },
      ],
      reactions: [
        {
          clue: 'visite-pike',
          lines: [
            { speaker: 'vous', text: 'M. Roussel se souvient d’un sergent-major sous l’horloge de la gare, le 16 au soir.' },
            { speaker: 'pike', mood: 'surpris', text: '… Oui. J’étais à Amiens pour le ravitaillement. J’ai mis ma montre à l’horloge de la gare.' },
            { speaker: 'pike', mood: 'pensif', text: 'Le 17 au matin, à neuf heures, j’ai donné l’heure au capitaine de B, et il l’a donnée à ses officiers. Une horloge de gare, ça ne se trompe pas, si ?' },
          ],
          effects: [{ giveClue: 'ref-b' }],
        },
        {
          clue: 'depart-observe',
          lines: [{ speaker: 'pike', mood: 'contrarie', text: 'B en retard d’une minute ? Pas à ma montre. À celle du capitaine, peut-être : regardez mon carnet.' }],
        },
        {
          clue: 'marche-hale',
          lines: [{ speaker: 'pike', mood: 'sourire', text: 'Vingt-quatre secondes par jour ! Qu’est-ce que je vous disais : des bracelets de dame.' }],
        },
      ],
      noReaction: [{ speaker: 'pike', mood: 'contrarie', text: 'Pas mon affaire, monsieur.' }],
    },
    {
      id: 'laing',
      name: 'Margaret Laing',
      role: 'Infirmière au poste de secours.',
      nature: 'fiction',
      personality: 'Calme et observatrice ; elle note tout, et ne s’en vante pas.',
      location: 'poste-secours',
      figure: rect(1000, 380, 1180, 905),
      topics: [
        {
          id: 'montre',
          label: 'Sa montre',
          lines: [
            { speaker: 'laing', text: 'Je la porte au poignet. Les deux mains prises, c’est la seule façon de compter un pouls.' },
            { speaker: 'laing', mood: 'sourire', text: 'Chaque matin, je la compare à la pendule du poste. Le médecin la remet à l’heure de la brigade.' },
          ],
          effects: [{ giveClue: 'poignet-pouls' }],
        },
        {
          id: 'hale',
          label: 'Le lieutenant Hale',
          requires: { talked: 'laing:montre' },
          lines: [
            { speaker: 'laing', mood: 'pensif', text: 'Il est passé le 17 et le 19, à neuf heures, pour une main écorchée qui ne guérissait pas. Chaque fois, j’ai comparé sa montre à la pendule.' },
            { speaker: 'laing', text: 'Près d’une minute d’avance la première fois, plus d’une minute et demie la seconde. Je le lui ai dit. Il a ri.' },
            { speaker: 'laing', mood: 'sourire', text: 'Tout est dans mon cahier.' },
          ],
        },
      ],
      reactions: [
        {
          clue: 'trois-minutes',
          lines: [{ speaker: 'laing', mood: 'pensif', text: 'Trois minutes… Et votre lieutenant qui riait.' }],
        },
      ],
      noReaction: [{ speaker: 'laing', mood: 'pensif', text: 'Je n’en sais rien, monsieur. Je soigne ; je ne fais pas d’enquête.' }],
    },
    {
      id: 'davies',
      name: 'Owen Davies',
      role: 'Caporal transmetteur, au téléphone du bataillon.',
      nature: 'fiction',
      personality: 'Précis et discret ; il ne dit que ce qu’il a noté.',
      location: 'commandement',
      figure: rect(1160, 380, 1340, 905),
      topics: [
        {
          id: 'brigade',
          label: 'L’heure de la brigade',
          lines: [
            { speaker: 'davies', text: 'La brigade nous passe l’heure au téléphone. Je règle la montre du bataillon, et les officiers de compagnie viennent la prendre, montre en main.' },
            { speaker: 'davies', mood: 'pensif', text: 'Le 15, à neuf heures, A Company était là. B Company n’est pas venue : elle était de corvée. C’est noté dans mon cahier.' },
          ],
          effects: [{ giveClue: 'ref-a' }],
        },
        {
          id: 'procedure',
          label: 'Pour le grand jour',
          requires: { puzzle: 'trois-minutes' },
          lines: [
            { speaker: 'davies', mood: 'pensif', text: 'Le commandant veut qu’on refasse tout, et qu’on l’écrive. Il m’a laissé la feuille.' },
            { speaker: 'davies', text: 'Dites-moi dans quel ordre, monsieur. Je n’ai qu’un téléphone et une montre.' },
          ],
        },
      ],
      reactions: [
        {
          clue: 'ref-b',
          lines: [{ speaker: 'davies', mood: 'surpris', text: 'La gare ? Elle est juste, je n’en doute pas. Mais B a pris l’heure deux jours après A, et par un autre chemin.' }],
        },
        {
          clue: 'marche-hale',
          lines: [{ speaker: 'davies', mood: 'pensif', text: 'Vingt-quatre secondes par jour, du 15 au 20… Cela fait deux minutes.' }],
        },
      ],
      noReaction: [{ speaker: 'davies', mood: 'pensif', text: 'Je ne peux rien en dire, monsieur. Ce n’est pas dans mon cahier.' }],
    },
  ],
  clues: [
    { id: 'trois-minutes', title: 'Trois minutes d’écart', text: 'À la répétition du 20 juin, A Company et B Company sont parties à trois minutes d’écart, chacune croyant partir à 9 h.', nature: 'fiction', tags: ['symptome'] },
    {
      id: 'montre-londres',
      title: 'Réglée à Londres',
      text: 'Hale a mis sa montre à l’heure à Londres le 10 juin, puis l’a remise à l’heure une seule fois, le 15 au matin, sur l’heure de la brigade.',
      nature: 'fiction',
      tags: ['fausse-piste'],
    },
    {
      id: 'grille-verre',
      title: 'La grille protège le verre',
      text: 'La grille ajourée des montres de tranchée protégeait le verre des chocs ordinaires ; le nom de « shrapnel guard » date sans doute de l’après-guerre.',
      nature: 'historique',
      tags: ['poignet'],
      src: [0],
    },
    {
      id: 'anatomie',
      title: 'Une montre de tranchée',
      text: 'Une petite montre de poche, des anses en fil soudées pour le bracelet, un cadran et des aiguilles luminescents, parfois une grille devant le verre.',
      nature: 'historique',
      tags: ['poignet'],
      src: [0, 1],
    },
    {
      id: 'poignet-pouls',
      title: 'L’heure sans les mains',
      text: 'Au poignet, on lit l’heure sans lâcher ce qu’on tient : un pouls, des rênes, des jumelles.',
      nature: 'reconstitution',
      tags: ['poignet'],
    },
    {
      id: 'ete-dates',
      title: 'Deux heures d’été',
      text: 'Le Royaume-Uni a avancé ses horloges d’une heure le 21 mai 1916 ; la France et les armées britanniques en France, le 14 juin 1916 à 23 h.',
      nature: 'historique',
      tags: ['fausse-piste'],
      src: [7],
    },
    {
      id: 'ete-hors-cause',
      title: 'L’heure d’été hors de cause',
      text: 'Du 21 mai au 14 juin, Londres avait une heure d’avance sur Amiens ; depuis, les deux concordent. Une heure d’été ne fait pas trois minutes.',
      nature: 'reconstitution',
      tags: ['fausse-piste'],
      src: [7, 8],
    },
    {
      id: 'visite-pike',
      title: 'Un sergent-major à l’horloge',
      text: 'Selon M. Roussel, un sergent-major anglais a réglé sa montre de poche sur l’horloge de la gare le 16 au soir, pour en donner l’heure à toute une compagnie.',
      nature: 'fiction',
      tags: ['temoignage'],
    },
    {
      id: 'ref-b',
      title: 'B Company : l’heure de la gare',
      text: 'Pike a mis sa montre à l’horloge de la gare d’Amiens le 16 au soir, et l’a donnée au capitaine de B le 17 à 9 h.',
      nature: 'fiction',
      tags: ['reference'],
    },
    {
      id: 'marche-b',
      title: 'La montre du capitaine de B',
      text: 'Réglée le 17 à 9 h sur la montre de Pike, elle retarde de 20 s le 18 et de 40 s le 19 : elle perd 20 s par jour.',
      nature: 'fiction',
      tags: ['marche'],
    },
    {
      id: 'depart-observe',
      title: 'A trop tôt, B trop tard',
      text: 'D’après l’observateur, A Company est partie à 8 h 58 et B Company à 9 h 01 : les montres de A avançaient de 2 min, celles de B retardaient de 1 min.',
      nature: 'fiction',
      tags: ['symptome'],
    },
    {
      id: 'releves-hale',
      title: 'Le cahier de l’infirmière',
      text: 'Le 17 juin à 9 h, la montre de Hale avance de 48 s sur la pendule du poste ; le 19 juin à 9 h, de 96 s.',
      nature: 'fiction',
      tags: ['temoignage'],
    },
    { id: 'marche-hale', title: '+24 s par jour', text: 'La montre de Hale gagne 24 s par jour.', nature: 'fiction', tags: ['marche'] },
    {
      id: 'ref-a',
      title: 'A Company : l’heure de la brigade',
      text: 'Le 15 juin à 9 h, les officiers de A Company ont pris l’heure de la brigade au poste du bataillon. B Company n’y était pas.',
      nature: 'fiction',
      tags: ['reference'],
    },
    {
      id: 'deux-references',
      title: 'Deux chemins, deux jours',
      text: 'A a été réglée le 15 sur l’heure de la brigade ; B le 17, sur la gare, par la montre de Pike. Personne n’a mis tout le bataillon à l’heure ensemble.',
      nature: 'fiction',
      tags: ['reference'],
    },
    {
      id: 'ecart-explique',
      title: '120 s + 60 s',
      text: 'Le 20 à 9 h, la montre de A avance de 5 × 24 = 120 s ; celle de B retarde de 3 × 20 = 60 s. Écart : 180 s, trois minutes.',
      nature: 'fiction',
      tags: ['marche'],
    },
    {
      id: 'une-reference',
      title: 'Une seule heure, au dernier moment',
      text: 'Une seule référence, distribuée à tous les officiers en même temps, et renouvelée au plus près de l’heure H : la marche des montres n’a plus le temps de creuser l’écart.',
      nature: 'reconstitution',
      tags: ['procedure'],
    },
  ],
  hypotheses: [
    {
      id: 'pourquoi',
      question: 'Pourquoi les deux compagnies sont-elles parties à trois minutes d’écart ?',
      openedBy: { clue: 'trois-minutes' },
      resolvedBy: { puzzle: 'trois-minutes' },
      answer: 'Les compagnies ont été réglées à des jours différents, par deux chemins différents, et leurs montres n’ont pas la même marche : A avançait de 2 min, B retardait de 1 min.',
    },
    {
      id: 'ete',
      question: 'L’heure d’été y est-elle pour quelque chose ?',
      openedBy: { clue: 'montre-londres' },
      resolvedBy: { puzzle: 'heure-ete' },
      answer: 'Non. Elle a créé une heure d’écart entre Londres et Amiens jusqu’au 14 juin, plus rien ensuite ; et trois minutes ne sont pas une heure.',
    },
    {
      id: 'quelle-montre',
      question: 'Quelle montre croire ?',
      openedBy: { puzzle: 'observateur' },
      resolvedBy: { all: [{ puzzle: 'marche-hale' }, { clue: 'marche-b' }] },
      answer: 'Aucune sans la connaître : celle de Hale gagne 24 s par jour, celle du capitaine de B en perd 20. Une montre juste le jour où on la règle ne l’est plus quelques jours plus tard.',
    },
    {
      id: 'comment',
      question: 'Comment mettre tout un bataillon à la même heure ?',
      openedBy: { puzzle: 'references' },
      resolvedBy: { puzzle: 'heure-h' },
      answer: 'Une seule référence, distribuée à tous en même temps, et une dernière mise à l’heure au plus près de l’heure H.',
    },
  ],
  puzzles: [
    {
      id: 'grille',
      number: 1,
      title: 'La grille',
      difficulty: 1,
      category: 'Déduction',
      nature: 'historique',
      location: 'atelier',
      context: 'Hale est persuadé que la grille de sa montre arrête les éclats. Germaine Dufresne hausse les épaules.',
      statement: [{ kind: 'p', text: 'Une montre de tranchée porte une grille ajourée de métal léger devant le verre. Que protège-t-elle réellement ?' }],
      spec: {
        kind: 'choice',
        choices: ['Le porteur, contre les éclats d’obus', 'Le verre, contre les chocs ordinaires', 'Le cadran, pour cacher sa lueur la nuit', 'Le mouvement, contre la boue'],
        answer: 1,
        remarks: {
          0: 'Quelques grammes de métal ajouré n’arrêtent pas un éclat d’obus.',
          2: 'La grille est ajourée : elle laisse passer la lumière.',
          3: 'La boue passerait par les trous de la grille.',
        },
      },
      explanation: [
        { kind: 'p', text: 'Une grille de quelques grammes ne peut arrêter un éclat d’obus. Elle protégeait le **verre**, la pièce la plus fragile, des chocs du quotidien.' },
        { kind: 'note', tone: 'fait', text: 'Le nom de « shrapnel guard » date sans doute de l’après-guerre ; à l’époque, on parlait de « mesh guard » ou de « watch protector ».' },
      ],
      hints: ['Pesez la grille dans votre main.', 'Qu’est-ce qui casse le plus souvent sur une montre ?', 'On l’appelait alors « watch protector ».'],
      effects: [{ giveClue: 'grille-verre' }],
    },
    {
      id: 'poignet',
      number: 2,
      title: 'Une montre pour le poignet',
      difficulty: 1,
      category: 'Observation',
      nature: 'historique',
      location: 'atelier',
      requires: { talked: 'germaine:atelier' },
      context: 'Germaine Dufresne vous montre son établi : des montres de poche en attente de transformation.',
      statement: [{ kind: 'p', text: 'Désignez les **trois** transformations qui font d’une petite montre de poche une montre de tranchée, en 1916.' }],
      spec: {
        kind: 'selection',
        options: [
          { id: 'anses', label: 'Souder des anses en fil pour passer un bracelet' },
          { id: 'automatique', label: 'Ajouter un remontage automatique' },
          { id: 'radium', label: 'Peindre les chiffres et les aiguilles d’une matière luminescente' },
          { id: 'oyster', label: 'Rendre le boîtier étanche, à vis' },
          { id: 'grille', label: 'Monter une grille devant le verre' },
        ],
        answer: ['anses', 'radium', 'grille'],
      },
      explanation: [
        { kind: 'p', text: 'Des **anses en fil** pour le bracelet, un **cadran luminescent** pour lire l’heure la nuit, une **grille** pour protéger le verre.' },
        { kind: 'note', tone: 'fait', text: 'Le boîtier étanche Oyster date de 1926 ; la montre-bracelet automatique de Harwood, des années 1920. Ni l’un ni l’autre n’existe en 1916.' },
      ],
      hints: ['Comment l’attacher au poignet ?', 'Comment la lire la nuit ?', 'Comment protéger le verre ?'],
      effects: [{ giveClue: 'anatomie' }],
    },
    {
      id: 'heure-ete',
      number: 3,
      title: 'Une heure d’écart',
      difficulty: 1,
      category: 'Déduction',
      nature: 'historique',
      location: 'gare',
      requires: { all: [{ clue: 'ete-dates' }, { clue: 'montre-londres' }] },
      context: 'Germaine Dufresne soupçonne l’heure d’été. L’affiche de la gare permet de vérifier.',
      statement: [
        {
          kind: 'facts',
          items: [
            { term: '21 mai 1916', text: 'Le Royaume-Uni avance ses horloges d’une heure.' },
            { term: '14 juin 1916', text: 'La France fait de même : les deux pays ont de nouveau la même heure.' },
            { term: '20 juin 1916', text: 'Les deux compagnies partent à **trois minutes** d’écart.' },
          ],
        },
        { kind: 'p', text: 'L’heure d’été explique-t-elle ces trois minutes ?' },
      ],
      spec: {
        kind: 'choice',
        choices: [
          'Oui : une compagnie a gardé l’ancienne heure.',
          'Non : elle décale d’une heure entière, et le 20 juin les deux pays concordaient.',
          'Oui : il restait trois minutes d’écart entre Londres et Amiens.',
        ],
        answer: 1,
        remarks: {
          0: 'L’écart serait alors d’une heure, pas de trois minutes.',
          2: 'L’heure d’été décale d’une heure juste : elle ne laisse pas de minutes derrière elle.',
        },
      },
      explanation: [
        { kind: 'p', text: 'Une erreur d’heure d’été ferait **une heure**, pas trois minutes. Et depuis le 14 juin à 23 h, la France et les armées britanniques en France avaient avancé leurs horloges à leur tour.' },
        { kind: 'p', text: 'Hale, arrivé de Londres le 13 juin, a bien vu une heure d’écart : 15 h à sa montre, 14 h à la gare. Mais il a remis sa montre à l’heure le 15.' },
      ],
      hints: ['De combien l’heure d’été décale-t-elle une horloge ?', 'Le 20 juin, la France avait-elle déjà changé d’heure ?', 'Trois minutes, est-ce une heure ?'],
      effects: [{ giveClue: 'ete-hors-cause' }],
      refs: ['ete-dates', 'montre-londres'],
    },
    {
      id: 'observateur',
      number: 4,
      title: 'Le rapport de l’observateur',
      difficulty: 1,
      category: 'Déduction',
      nature: 'fiction',
      location: 'cantonnement',
      context: 'Un officier d’état-major suivait la répétition du 20 juin, une montre réglée le matin même sur l’heure de la brigade. Données construites pour l’exercice.',
      statement: [
        { kind: 'p', text: 'Chaque compagnie devait partir à **9 h**, et chacune est partie quand **ses propres montres** marquaient 9 h.' },
        {
          kind: 'facts',
          items: [
            { term: 'A Company', text: 'partie à 8 h 58, heure exacte' },
            { term: 'B Company', text: 'partie à 9 h 01, heure exacte' },
          ],
        },
        { kind: 'p', text: 'Que faut-il en déduire sur leurs montres ?' },
      ],
      spec: {
        kind: 'choice',
        choices: [
          'Celles de A avançaient de 2 min, celles de B retardaient de 1 min.',
          'Celles de A retardaient de 2 min, celles de B avançaient de 1 min.',
          'Celles de A étaient justes, celles de B retardaient de 3 min.',
        ],
        answer: 0,
        remarks: {
          1: 'C’est l’inverse : une montre qui marque déjà 9 h quand il est 8 h 58 est-elle en avance ou en retard ?',
          2: 'Si les montres de A étaient justes, A serait partie à 9 h exactement.',
        },
      },
      explanation: [
        { kind: 'p', text: 'A Company est partie quand ses montres marquaient 9 h 00, alors qu’il n’était que 8 h 58 : elles **avançaient de 2 min**. B est partie à 9 h 01 en croyant partir à 9 h 00 : ses montres **retardaient de 1 min**.' },
        { kind: 'p', text: 'Aucune des deux n’était juste : il ne suffit pas de trouver « la » montre fausse.' },
      ],
      hints: ['À 8 h 58, que marquaient les montres de A ?', 'Une montre qui marque 9 h quand il est 8 h 58 avance-t-elle ou retarde-t-elle ?', 'Faites de même pour B.'],
      effects: [{ giveClue: 'depart-observe' }],
    },
    {
      id: 'marche-hale',
      number: 5,
      title: 'La montre du lieutenant',
      difficulty: 1,
      category: 'Calcul',
      nature: 'fiction',
      location: 'poste-secours',
      requires: { clue: 'releves-hale' },
      context: 'Le cahier de Margaret Laing. Données construites pour l’exercice.',
      statement: [
        {
          kind: 'facts',
          items: [
            { term: '17 juin, 9 h', text: 'La montre de Hale avance de **48 s**.' },
            { term: '19 juin, 9 h', text: 'Elle avance de **96 s**.' },
          ],
        },
        { kind: 'p', text: 'Combien de secondes gagne-t-elle **par jour** ?' },
      ],
      spec: {
        kind: 'numeric',
        answer: 24,
        tolerance: 0.5,
        unit: 's par jour',
        traps: [
          { value: 48, text: 'C’est ce qu’elle a gagné en deux jours.' },
          { value: 96, text: 'C’est son avance totale. Combien a-t-elle gagné entre les deux relevés ?' },
        ],
      },
      explanation: [
        { kind: 'formula', expr: '(96 − 48) ÷ 2 = 24 s par jour' },
        { kind: 'p', text: 'La montre de Hale **gagne 24 s par jour**. Remise à l’heure le 15 à 9 h, elle avançait déjà de 48 s deux jours plus tard : les relevés concordent.' },
      ],
      hints: ['Combien a-t-elle gagné entre les deux relevés ?', 'De 48 à 96, elle a gagné 48 s. En combien de jours ?', 'Divisez 48 par 2.'],
      effects: [{ giveClue: 'marche-hale' }],
    },
    {
      id: 'references',
      number: 6,
      title: 'Qui a donné l’heure ?',
      difficulty: 1,
      category: 'Confrontation de témoignages',
      nature: 'fiction',
      location: 'commandement',
      requires: { all: [{ clue: 'ref-a' }, { clue: 'ref-b' }] },
      context: 'Le cahier de Davies est ouvert sur la table. Pike, lui, a fini par parler.',
      statement: [{ kind: 'p', text: 'A et B n’ont pas été mises à l’heure ensemble. Choisissez les **deux** pièces qui le prouvent : une pour chaque compagnie.' }],
      spec: {
        kind: 'selection',
        options: [
          { id: 'pike-juste', label: 'La montre de Pike est juste à la seconde.' },
          { id: 'davies', label: 'Le cahier de Davies : A réglée le 15, sur l’heure de la brigade.' },
          { id: 'affiche', label: 'L’affiche de l’heure d’été.' },
          { id: 'pike', label: 'L’aveu de Pike : B réglée le 17, sur l’heure de la gare.' },
          { id: 'publicite', label: 'La publicité « Campaign Watch ».' },
        ],
        answer: ['davies', 'pike'],
      },
      explanation: [
        { kind: 'p', text: 'A a pris l’heure de la **brigade** le **15** ; B, celle de la **gare** par la montre de Pike, le **17**. Deux chemins, deux jours.' },
        { kind: 'p', text: 'Que la montre de Pike soit juste ne change rien : entre le réglage et le départ, chaque montre suit sa propre marche.' },
      ],
      hints: ['D’où venait l’heure de A ?', 'D’où venait l’heure de B ?', 'Même jour, même source ?'],
      effects: [{ giveClue: 'deux-references' }],
      refs: ['ref-a', 'ref-b'],
    },
    {
      id: 'trois-minutes',
      number: 7,
      title: 'Trois minutes',
      difficulty: 2,
      category: 'Calcul',
      nature: 'fiction',
      location: 'commandement',
      requires: { all: [{ puzzle: 'references' }, { clue: 'marche-hale' }, { clue: 'marche-b' }] },
      context: 'Le commandant veut un chiffre. Données construites pour l’exercice, modèle simplifié.',
      statement: [
        { kind: 'p', text: 'On retient une montre par compagnie. Le départ a lieu le **20 juin**.' },
        {
          kind: 'facts',
          items: [
            { term: 'A Company', text: 'réglée 5 jours plus tôt ; **gagne 24 s** par jour. Son avance : 5 × 24 = 120 s.' },
            { term: 'B Company', text: 'réglée 3 jours plus tôt ; **perd 20 s** par jour. Son retard : à vous de le calculer.' },
          ],
        },
        { kind: 'p', text: 'A part donc trop tôt, et B trop tard. Combien de **secondes** séparent les deux départs ?' },
      ],
      spec: {
        kind: 'numeric',
        answer: 180,
        tolerance: 0.5,
        unit: 's',
        traps: [
          { value: 60, text: 'C’est le retard de B. Ajoutez-y l’avance de A : si l’une part trop tôt et l’autre trop tard, l’écart grandit.' },
          { value: 3, text: 'En minutes, vous avez raison ! Donnez la réponse en secondes.' },
          { value: 140, text: 'B perd 20 s chaque jour, pendant trois jours.' },
          { value: 120, text: 'C’est l’avance de A. Il reste à compter le retard de B.' },
        ],
      },
      explanation: [
        { kind: 'formula', expr: 'A : 5 × 24 = 120 s d’avance · B : 3 × 20 = 60 s de retard · 120 + 60 = 180 s', where: ['Du 15 au 20 : 5 jours ; du 17 au 20 : 3 jours.'] },
        { kind: 'p', text: '**180 s, soit trois minutes** : exactement ce qu’a vu l’observateur (8 h 58 et 9 h 01). Une avance et un retard s’additionnent.' },
        { kind: 'note', tone: 'pedagogique', text: 'Le modèle suppose des marches constantes ; une vraie montre varie aussi avec la position, la température et l’état du ressort.' },
      ],
      hints: ['Calculez d’abord le retard de B.', 'B perd 20 s par jour pendant 3 jours : 60 s.', 'Une avance et un retard s’additionnent : 120 + 60.'],
      effects: [{ giveClue: 'ecart-explique' }],
    },
    {
      id: 'heure-h',
      number: 8,
      title: 'L’heure H',
      difficulty: 2,
      category: 'Ordonnancement',
      nature: 'reconstitution',
      location: 'commandement',
      requires: { talked: 'davies:procedure' },
      context: 'Davies tient la feuille du commandant. Il faut écrire la procédure qui supprime les deux causes.',
      statement: [
        { kind: 'p', text: 'Remettez dans l’ordre la procédure qui met tout le bataillon à la même heure.' },
        { kind: 'p', text: 'L’idée : l’heure arrive d’abord **au poste**, puis on la donne **à tous en même temps**.' },
      ],
      spec: {
        kind: 'ordering',
        items: [
          { id: 'reunir', label: 'Réunir les officiers de toutes les compagnies, montre en main' },
          { id: 'renouveler', label: 'Recommencer le plus près possible de l’heure H' },
          { id: 'telephone', label: 'Recevoir l’heure de la brigade au téléphone' },
          { id: 'signal', label: 'Les régler tous ensemble, au même signal' },
          { id: 'reference', label: 'Régler la montre de référence du bataillon' },
        ],
        answer: ['telephone', 'reference', 'reunir', 'signal', 'renouveler'],
      },
      explanation: [
        { kind: 'p', text: 'Une **seule référence**, transmise à tous **en même temps** : plus de chemins différents. Puis une dernière mise à l’heure **au plus près de l’heure H** : la marche des montres n’a plus le temps de creuser l’écart.' },
        { kind: 'note', tone: 'pedagogique', text: 'Procédure reconstituée à partir du principe établi dans l’enquête ; elle ne reproduit pas un ordre réel de 1916.' },
      ],
      hints: ['Tout commence par l’heure de la brigade, reçue au téléphone.', 'On règle la montre du poste avant de réunir les officiers.', 'On recommence en dernier, juste avant l’heure H.'],
      effects: [{ giveClue: 'une-reference' }],
    },
    {
      id: 'rapport',
      number: 9,
      title: 'Le rapport',
      difficulty: 2,
      category: 'Présentation de preuves',
      nature: 'fiction',
      location: 'atelier',
      requires: { talked: 'hale:rapport' },
      context: 'Hale attend votre conclusion pour le commandant.',
      statement: [{ kind: 'p', text: 'Choisissez votre conclusion, puis **un indice de votre carnet pour répondre à chacune des trois questions**.' }],
      spec: {
        kind: 'evidence',
        recommendations: [
          {
            id: 'deux-causes',
            label: 'Les compagnies n’ont pas été réglées ensemble, et chaque montre dérive à sa façon. Il faut une seule heure, donnée à tous au dernier moment.',
            outcome: 'juste',
            explanation: 'C’est ce qu’établissent vos pièces : deux références, deux marches, et une procédure qui supprime les deux causes.',
          },
          {
            id: 'changer',
            label: 'La montre de Hale avance : qu’il en change.',
            outcome: 'partielle',
            explanation: 'Elle avance bien de 24 s par jour, mais celle de B retarde aussi, et la cause première est l’absence d’une mise à l’heure commune. Changer une montre ne règle rien.',
          },
          {
            id: 'ete',
            label: 'L’heure d’été a décalé B Company.',
            outcome: 'erronee',
            explanation: 'Depuis le 14 juin au soir, Londres et Amiens concordent ; et l’heure d’été fait une heure, pas trois minutes.',
          },
          {
            id: 'pike',
            label: 'La montre de Pike est fausse : B a été mal réglée.',
            outcome: 'erronee',
            explanation: 'La montre de Pike est juste ; c’est le réglage à des jours différents, et la marche des montres ensuite, qui créent l’écart.',
          },
        ],
        questions: ['D’où venait l’heure des compagnies ?', 'Que font les montres entre deux réglages ?', 'Quelle procédure supprime le problème ?'],
        requiredTags: [['reference'], ['marche'], ['procedure']],
        count: 3,
        reference: { recommendation: 'deux-causes', clues: ['deux-references', 'ecart-explique', 'une-reference'] },
      },
      explanation: [
        {
          kind: 'p',
          text: 'Une heure commune ne se décrète pas : elle se **distribue**, à partir d’une seule référence, au plus près de l’instant où elle sert. Et chaque montre a une **marche**, qu’il faut connaître ou neutraliser.',
        },
        { kind: 'note', tone: 'pedagogique', text: 'Plusieurs combinaisons d’indices sont justes : il suffit d’en choisir un sur la référence, un sur la marche, un sur la procédure.' },
      ],
      hints: ['Combien de références différentes ?', 'Que font les montres entre deux réglages ?', 'Quelle procédure supprime les deux causes ?'],
    },
  ],
  documents: [
    ...TRANCHEES.documents.filter((d) => ['campaign-1915', 'tranchee-1916'].includes(d.id)),
    {
      id: 'avis-heure-ete',
      title: 'L’heure d’été de 1916',
      nature: 'archive',
      description: 'Ce que disent les textes, résumé pour l’enquête. Ce n’est pas une reproduction de l’affiche.',
      content: [
        {
          kind: 'facts',
          items: [
            { term: 'Royaume-Uni', text: 'Loi votée le 17 mai 1916 ; horloges avancées d’une heure le dimanche 21 mai.' },
            { term: 'France', text: 'Horloges avancées d’une heure le 14 juin 1916 à 23 h.' },
            { term: 'Armées britanniques en France', text: '« At 11:00 p.m. on the 14 June 1916, the time will be advanced sixty minutes, and 11:00 will become 12 midnight » (ordre G.R.O. 2334 du 14 juin 1916).' },
            { term: 'Heure légale française', text: 'Depuis la loi du 9 mars 1911 : temps moyen de Paris retardé de 9 min 21 s, soit l’heure de Greenwich.' },
          ],
        },
        { kind: 'note', tone: 'fait', text: 'Dates et citation : Western Front Association, « Spring Forward, Fall Back ». Le texte exact de l’affiche française n’est pas reproduit.' },
      ],
    },
    {
      id: 'rapport-observateur',
      title: 'Rapport de l’observateur, 20 juin',
      nature: 'fiction',
      description: 'Copie du rapport d’un officier d’état-major sur la répétition. Document inventé, données construites.',
      content: [
        {
          kind: 'facts',
          items: [
            { term: 'Montre de l’observateur', text: 'Réglée le 20 juin au matin sur l’heure de la brigade.' },
            { term: 'Ordre', text: 'Départ des deux compagnies à 9 h 00.' },
            { term: 'A Company', text: 'Départ constaté : 8 h 58.' },
            { term: 'B Company', text: 'Départ constaté : 9 h 01.' },
          ],
        },
        { kind: 'note', tone: 'fiction', text: 'Document inventé pour l’enquête ; les heures sont des données construites.' },
      ],
    },
    {
      id: 'carnet-pike',
      title: 'Le carnet du sergent-major Pike',
      nature: 'fiction',
      description: 'Comparaisons de la montre du capitaine de B Company avec celle de Pike. Document inventé, données construites.',
      content: [
        {
          kind: 'facts',
          items: [
            { term: '17 juin, 9 h', text: 'Montre du capitaine mise à l’heure sur la mienne.' },
            { term: '18 juin, 9 h', text: 'Retard de 20 s.' },
            { term: '19 juin, 9 h', text: 'Retard de 40 s. « Le capitaine ne veut pas qu’on y touche. »' },
          ],
        },
        { kind: 'note', tone: 'fiction', text: 'Document inventé pour l’enquête ; les écarts sont des données construites.' },
      ],
    },
    {
      id: 'cahier-laing',
      title: 'Le cahier de visites de Margaret Laing',
      nature: 'fiction',
      description: 'Deux visites du lieutenant Hale, avec une remarque sur sa montre. Document inventé, données construites.',
      content: [
        {
          kind: 'facts',
          items: [
            { term: '17 juin, 9 h', text: 'Lt Hale, main droite écorchée, pansement. Sa montre avance de 48 s sur la pendule du poste.' },
            { term: '19 juin, 9 h', text: 'Lt Hale, pansement refait. Sa montre avance de 96 s. Prévenu ; il a ri.' },
          ],
        },
        { kind: 'note', tone: 'fiction', text: 'Document inventé pour l’enquête ; les écarts sont des données construites.' },
      ],
    },
    {
      id: 'cahier-davies',
      title: 'Le cahier des messages du caporal Davies',
      nature: 'fiction',
      description: 'La ligne du 15 juin : l’heure passée par la brigade. Document inventé.',
      content: [
        {
          kind: 'facts',
          items: [
            { term: '15 juin, 9 h 00', text: 'Heure reçue de la brigade par téléphone. Montre du bataillon réglée.' },
            { term: 'Présents', text: 'Officiers de A Company (dont Lt Hale). B Company absente, de corvée.' },
          ],
        },
        { kind: 'note', tone: 'fiction', text: 'Document inventé pour l’enquête.' },
      ],
    },
  ],
  finale: 'rapport',
  epilogues: [
    {
      outcome: 'juste',
      title: 'Une seule heure',
      blocks: [
        {
          kind: 'p',
          text: 'Le commandant lit votre rapport et fait recopier la procédure. Désormais, Davies reçoit l’heure de la brigade, et les officiers de toutes les compagnies la prennent ensemble, montre en main ; on recommencera la veille de l’attaque, puis le matin même.',
        },
        { kind: 'p', text: 'Avant de partir, Hale laisse sa montre à Germaine Dufresne : « Réglez-la, madame. Je la reprendrai en revenant. »' },
        { kind: 'note', tone: 'fiction', text: 'Hale, son bataillon et la suite de leur histoire sont inventés ; l’enquête ne dit rien de leur sort.' },
      ],
    },
    {
      outcome: 'partielle',
      title: 'Une montre de rechange',
      blocks: [
        { kind: 'p', text: 'Hale achète une montre neuve. Elle est meilleure que l’autre, mais personne ne remet le bataillon à l’heure ensemble, et la montre du capitaine de B continue de perdre ses vingt secondes par jour.' },
        { kind: 'p', text: 'Le problème n’était pas une montre : c’était l’absence d’une heure commune, distribuée à tous au dernier moment.' },
        { kind: 'note', tone: 'fiction', text: 'Hale, son bataillon et la suite de leur histoire sont inventés ; l’enquête ne dit rien de leur sort.' },
      ],
    },
    {
      outcome: 'erronee',
      title: 'La mauvaise cause',
      blocks: [
        { kind: 'p', text: 'Le commandant suit votre explication, et rien ne change : les compagnies continuent de prendre l’heure chacune de son côté.' },
        { kind: 'p', text: 'La cause était double : deux références prises à des jours différents, et des montres qui n’ont pas la même marche.' },
        { kind: 'note', tone: 'fiction', text: 'Hale, son bataillon et la suite de leur histoire sont inventés ; l’enquête ne dit rien de leur sort.' },
      ],
    },
  ],
  history: [
    {
      kind: 'p',
      text: 'Le 1er juillet 1916, à 7 h 30, heure d’été, l’infanterie britannique sort de ses tranchées sur la Somme. Dix minutes plus tôt, à 7 h 20, une mine a sauté sous la redoute de Hawthorn Ridge ; à 7 h 28, celle de Lochnagar, près de La Boisselle.',
    },
    {
      kind: 'p',
      text: 'Ce premier jour coûte à l’armée britannique 57 470 hommes, dont 19 240 tués : le jour le plus meurtrier de son histoire.',
    },
    {
      kind: 'list',
      items: [
        '**Après la guerre.** Les soldats démobilisés gardent leur montre-bracelet, et la mode masculine change.',
        '**Vers 1930.** Selon David Boettcher, les ventes de montres-bracelets dépassent celles des montres de poche au Royaume-Uni ; le musée Seiko situe ce basculement de la production dans les années 1930.',
      ],
    },
  ],
  sources: [
    // 0 à 6
    ...TRANCHEES.sources,
    // 7
    {
      title: 'Spring Forward, Fall Back. The changing of the clocks and the First World War',
      publisher: 'Western Front Association (David Tattersfield)',
      url: 'https://www.westernfrontassociation.com/world-war-i-articles/2020/october/spring-forward-fall-back-the-changing-of-the-clocks-and-the-first-world-war/',
      date: '2020',
    },
    // 8
    { title: '9 mars 1911 : la France adopte le méridien de Greenwich', publisher: 'Hérodote', url: 'https://www.herodote.net/9_mars_1911-evenement-19110309.php' },
    // 9
    { title: 'First World War: Trench Warfare (practice trenches)', publisher: 'Historic England', url: 'https://historicengland.org.uk/whats-new/first-world-war-home-front/what-we-already-know/land/practice-trenches/' },
    // 10
    { title: 'First day on the Somme', publisher: 'Wikipédia (en)', url: 'https://en.wikipedia.org/wiki/First_day_on_the_Somme' },
    // 11
    { title: 'Lochnagar mine', publisher: 'Wikipédia (en)', url: 'https://en.wikipedia.org/wiki/Lochnagar_mine' },
    // 12
    { title: 'Hawthorn Ridge Redoubt', publisher: 'Wikipédia (en)', url: 'https://en.wikipedia.org/wiki/Hawthorn_Ridge_Redoubt' },
    // 13
    { title: 'Wrist watch: Staff Nurse A L Hunter, 3 Australian Auxiliary Hospital, AIF', publisher: 'Australian War Memorial', url: 'https://www.awm.gov.au/collection/C1190463' },
  ],
}
