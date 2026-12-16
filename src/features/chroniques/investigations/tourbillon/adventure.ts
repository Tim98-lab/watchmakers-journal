import { TOURBILLON } from '../../../../data/chroniques/tourbillon'
import { rect } from '../../engine/geometry'
import type { Adventure } from '../../engine/types'

/**
 * « L'invention du tourbillon » au format aventure, en cinq chapitres :
 * 1. le cabinet de Théodore Lemaire, rue du Mail ; 2. la boutique de Jacob Siffert au
 * Palais-Royal ; 3. l'atelier Breguet, quai de l'Horloge ; 4. le bureau des brevets et le
 * cabinet de Ferdinand Berthoud, dans l'ordre choisi ; 5. retour chez Lemaire (énigme finale).
 * Conception : docs/chroniques/conception-tourbillon.md.
 *
 * Part de fiction : l'enquêteur, Théodore Lemaire, Baptiste, Jacob Siffert, le commis des
 * brevets, la montre de Lemaire et son carnet sont inventés, comme toutes les répliques.
 * Les propos d'Abraham-Louis Breguet, d'Antoine-Louis Breguet et de Ferdinand Berthoud sont
 * imaginés ; les faits qu'ils rapportent sont sourcés. Les énigmes 1, 2 et 4 reposent sur des
 * « données construites », signalées dans leur énoncé.
 *
 * Coordonnées des zones : repère 1600 × 1000 des décors (./scenes).
 */
export const TOURBILLON_ADVENTURE: Adventure = {
  id: 'tourbillon',
  title: 'L’invention du tourbillon',
  start: 'lemaire',
  intro: [
    {
      kind: 'p',
      text: 'Paris, messidor an IX : fin juin 1801. Un négociant de la rue du Mail vous fait appeler. Sa montre avance, et il est certain que quelqu’un y touche.',
    },
    {
      kind: 'note',
      tone: 'fiction',
      title: 'Ce qui est inventé',
      text: 'Votre rôle, Théodore Lemaire, son valet Baptiste, l’horloger Jacob Siffert, le commis des brevets, la montre et son carnet sont des inventions. Breguet, son fils, Ferdinand Berthoud, le brevet et le principe du tourbillon sont documentés ; le carnet distingue toujours le fait de la fiction.',
    },
  ],
  chapters: [
    { id: 'jour-nuit', title: 'Chapitre 1 · La montre qui avançait le jour' },
    { id: 'palais-royal', title: 'Chapitre 2 · Le Palais-Royal', startsWhen: { all: [{ puzzle: 'jour-nuit' }, { puzzle: 'dimanche' }] } },
    { id: 'quai-horloge', title: 'Chapitre 3 · Quai de l’Horloge', startsWhen: { clue: 'reglee-a-plat' } },
    { id: 'deux-avis', title: 'Chapitre 4 · Deux avis', startsWhen: { all: [{ puzzle: 'cage' }, { puzzle: 'six-minutes' }] } },
    { id: 'coupable', title: 'Chapitre 5 · Le coupable', startsWhen: { all: [{ puzzle: 'messidor' }, { puzzle: 'suspension' }] } },
  ],
  locations: [
    {
      id: 'lemaire',
      name: 'Cabinet de Théodore Lemaire, rue du Mail',
      caption: 'Rue du Mail, messidor an IX (fin juin 1801)',
      nature: 'fiction',
      description: 'Le cabinet d’un négociant, au premier étage d’une maison de la rue du Mail. La rue est réelle ; la maison et son occupant sont inventés.',
      map: { x: 52, y: 22 },
    },
    {
      id: 'palais-royal',
      name: 'Boutique de Jacob Siffert, galeries du Palais-Royal',
      caption: 'Galeries du Palais-Royal, fin juin 1801',
      nature: 'reconstitution',
      description:
        'Une boutique étroite sous les arcades du Palais-Royal, où se pressent marchands, cafés et promeneurs. Les galeries marchandes sont historiques ; la boutique et son horloger sont inventés.',
      map: { x: 41, y: 36 },
      unlockedBy: { all: [{ puzzle: 'jour-nuit' }, { puzzle: 'dimanche' }] },
      journey: 'À pied, par la rue Croix-des-Petits-Champs, jusqu’aux arcades du Palais-Royal…',
    },
    {
      id: 'breguet',
      name: 'Atelier Breguet, quai de l’Horloge',
      caption: 'Quai de l’Horloge, île de la Cité, fin juin 1801',
      nature: 'reconstitution',
      description:
        'L’atelier d’Abraham-Louis Breguet, sur le quai de l’Horloge, au nord de l’île de la Cité. Le lieu est historique ; l’intérieur est une reconstitution.',
      map: { x: 55, y: 62 },
      unlockedBy: { clue: 'reglee-a-plat' },
      journey: 'En fiacre jusqu’au Pont-Neuf, puis à pied le long du quai, sous les tours de la Conciergerie…',
    },
    {
      id: 'brevets',
      name: 'Bureau des brevets d’invention',
      caption: 'Paris, début juillet 1801',
      nature: 'reconstitution',
      description:
        'Le bureau où l’on consulte les dossiers de brevets. Breguet a déposé sa demande sous pli cacheté au secrétariat de la préfecture de la Seine, avec une lettre au ministre de l’Intérieur : ces faits sont historiques. Le bureau, son emplacement et son commis sont une reconstitution.',
      map: { x: 30, y: 70 },
      unlockedBy: { all: [{ puzzle: 'cage' }, { puzzle: 'six-minutes' }] },
      journey: 'En fiacre, à travers Paris, jusqu’aux bureaux de l’administration…',
    },
    {
      id: 'berthoud',
      name: 'Cabinet de Ferdinand Berthoud',
      caption: 'Début juillet 1801',
      nature: 'reconstitution',
      description:
        'Le cabinet de travail de Ferdinand Berthoud, horloger mécanicien de la Marine et membre de l’Institut. Le personnage est historique ; le cabinet est une reconstitution, et l’endroit où il vivait en 1801 n’est pas établi.',
      map: { x: 76, y: 30 },
      unlockedBy: { all: [{ puzzle: 'cage' }, { puzzle: 'six-minutes' }] },
      journey: 'En voiture, jusqu’au cabinet du vieil horloger de la Marine…',
    },
  ],
  hotspots: [
    /* ---------- Cabinet Lemaire ---------- */
    {
      id: 'carnet-marche',
      location: 'lemaire',
      label: 'Carnet de marche',
      nature: 'fiction',
      shape: rect(540, 515, 740, 615),
      examine: [
        {
          kind: 'p',
          text: 'Un petit carnet relié de maroquin. Chaque matin à 9 h et chaque soir à 21 h, Lemaire y note l’écart de sa montre avec le régulateur du cabinet, d’une écriture de comptable.',
        },
      ],
      document: 'carnet-lemaire',
      effects: [{ giveClue: 'releves' }],
      puzzle: 'jour-nuit',
    },
    {
      id: 'tiroir',
      location: 'lemaire',
      label: 'Tiroir du secrétaire',
      nature: 'fiction',
      shape: rect(540, 640, 740, 745),
      examine: [
        {
          kind: 'p',
          text: 'Le tiroir du secrétaire, garni de feutre vert. Une empreinte ronde marque l’endroit où la montre repose quand Monsieur ne sort pas : couchée, cadran en haut.',
        },
      ],
    },
    {
      id: 'montre-lemaire',
      location: 'lemaire',
      label: 'La montre de Lemaire',
      nature: 'fiction',
      shape: rect(1180, 560, 1330, 670),
      examine: [
        {
          kind: 'p',
          text: 'Une montre de poche en or, à boîtier lisse, posée à plat sur un guéridon. Le mouvement est signé « Siffert, Palais-Royal ». Rien n’est forcé, ni la boîte, ni les vis : personne ne l’a ouverte sans précaution.',
        },
        { kind: 'note', tone: 'fiction', text: 'La montre, son horloger et son histoire sont inventés.' },
      ],
    },
    {
      id: 'gilet',
      location: 'lemaire',
      label: 'Gilet et gousset',
      nature: 'reconstitution',
      shape: rect(790, 470, 940, 720),
      examine: [
        {
          kind: 'p',
          text: 'Un gilet de piqué jeté sur le dossier d’une chaise. Son gousset est étroit : la montre y tient **debout**, la couronne en haut, toute la journée.',
        },
      ],
    },
    {
      id: 'regulateur-cabinet',
      location: 'lemaire',
      label: 'Régulateur du cabinet',
      nature: 'reconstitution',
      shape: rect(1400, 230, 1560, 900),
      examine: [
        {
          kind: 'p',
          text: 'Une pendule à long balancier dans une gaine d’acajou. Lemaire la fait vérifier chaque mois ; c’est sur elle qu’il règle sa vie, et sa montre.',
        },
        {
          kind: 'note',
          tone: 'principe',
          text: 'Une pendule immobile, réglée et entretenue, sert de référence pour mesurer la marche d’une montre : on compare les deux à heures fixes, et l’on note l’écart.',
        },
      ],
    },
    {
      id: 'calendrier',
      location: 'lemaire',
      label: 'Almanach de l’an IX',
      nature: 'reconstitution',
      shape: rect(320, 180, 460, 330),
      examine: [
        {
          kind: 'p',
          text: 'Un almanach suspendu au mur, au calendrier républicain : douze mois de trente jours, puis cinq jours complémentaires. Lemaire y a coché messidor d’une encre rageuse.',
        },
      ],
    },
    {
      id: 'fenetre-mail',
      location: 'lemaire',
      label: 'Fenêtre sur la rue du Mail',
      nature: 'reconstitution',
      shape: rect(60, 110, 300, 560),
      examine: [
        {
          kind: 'p',
          text: 'En bas, les commis du quartier des Petits-Pères pressent le pas, chacun sa montre en main. À Paris, on vit à l’heure.',
        },
      ],
    },

    /* ---------- Boutique de Siffert ---------- */
    {
      id: 'etabli-siffert',
      location: 'palais-royal',
      label: 'L’établi de Siffert',
      nature: 'fiction',
      shape: rect(560, 560, 880, 670),
      examine: [
        {
          kind: 'p',
          text: 'Sur l’établi, une demi-douzaine de montres en cours de réglage, toutes **couchées** sur de petits coussins de velours. Pas une n’est debout.',
        },
      ],
      puzzle: 'plat',
    },
    {
      id: 'carte-reglage',
      location: 'palais-royal',
      label: 'Carte de réglage',
      nature: 'fiction',
      shape: rect(890, 560, 1010, 670),
      examine: [
        {
          kind: 'p',
          text: 'Une carte épinglée à l’établi : « Montre or, M. Lemaire, rue du Mail. Réglée. » Une seule colonne de chiffres, une seule position : **« cadran en haut »**.',
        },
      ],
      effects: [{ giveClue: 'carte-reglage' }],
    },
    {
      id: 'vitrine-siffert',
      location: 'palais-royal',
      label: 'Vitrine',
      nature: 'reconstitution',
      shape: rect(90, 260, 440, 700),
      examine: [
        {
          kind: 'p',
          text: 'Des montres de poche en or et en argent, des chaînes, des clés de remontoir. Les étiquettes promettent « réglage parfait ». Aucune ne dit dans quelle position.',
        },
      ],
    },
    {
      id: 'pendule-boutique',
      location: 'palais-royal',
      label: 'Pendule de la boutique',
      nature: 'reconstitution',
      shape: rect(470, 150, 640, 330),
      examine: [
        {
          kind: 'p',
          text: 'Une pendule de cheminée en bronze doré, au goût du jour. Siffert la remet à l’heure chaque midi, au signal que donne le soleil.',
        },
      ],
    },
    {
      id: 'arcades',
      location: 'palais-royal',
      label: 'Les arcades',
      nature: 'historique',
      shape: rect(1260, 140, 1560, 760),
      examine: [
        {
          kind: 'p',
          text: 'Sous les arcades du Palais-Royal se succèdent boutiques, cafés et marchands. C’est l’un des lieux les plus animés de Paris, où l’on vient voir et être vu.',
        },
      ],
    },

    /* ---------- Atelier Breguet ---------- */
    {
      id: 'balancier-etude',
      location: 'breguet',
      label: 'Balancier d’étude',
      nature: 'reconstitution',
      shape: rect(640, 570, 820, 680),
      examine: [
        {
          kind: 'p',
          text: 'Un balancier monté dans un petit bâti d’essai. Une boulette de cire est collée sur sa serge : un **balourd** volontaire, pour la démonstration.',
        },
        {
          kind: 'note',
          tone: 'principe',
          text: 'Un balancier dont le centre de gravité n’est pas exactement sur son axe a un balourd. Quand l’axe est horizontal, la pesanteur agit sur ce balourd et modifie la durée des oscillations ; le sens et la grandeur de l’effet dépendent de l’orientation.',
        },
      ],
    },
    {
      id: 'dessin-mur',
      location: 'breguet',
      label: 'Dessin du régulateur',
      nature: 'historique',
      shape: rect(300, 170, 520, 380),
      examine: [
        {
          kind: 'p',
          text: 'Un dessin aquarellé épinglé au-dessus de l’établi : l’échappement et le balancier montés ensemble dans une **cage** qui tourne sur elle-même. C’est le dessin joint à la demande de brevet.',
        },
      ],
      document: 'dessin-brevet',
      effects: [{ giveClue: 'dessin' }],
    },
    {
      id: 'souscription',
      location: 'breguet',
      label: 'Montre de souscription',
      nature: 'reconstitution',
      shape: rect(850, 580, 990, 680),
      examine: [
        {
          kind: 'p',
          text: 'Une montre simple, à une seule aiguille, de grand diamètre. Breguet vend ce type de montre robuste par souscription : l’acheteur verse une partie du prix à la commande.',
        },
      ],
    },
    {
      id: 'registre',
      location: 'breguet',
      label: 'Registre de l’atelier',
      nature: 'reconstitution',
      shape: rect(1010, 580, 1170, 680),
      examine: [
        {
          kind: 'p',
          text: 'Le registre où chaque montre reçoit un numéro, un acheteur et une description. Les montres à tourbillon y sont rares.',
        },
        {
          kind: 'note',
          tone: 'fait',
          text: 'Le premier tourbillon connu de Breguet, le n° 282, a été commencé en 1796 et achevé vers 1800, avant le brevet. Il restera dans la maison jusqu’en 1832.',
        },
      ],
    },
    {
      id: 'fenetres-seine',
      location: 'breguet',
      label: 'Fenêtres sur la Seine',
      nature: 'reconstitution',
      shape: rect(60, 110, 280, 560),
      examine: [
        {
          kind: 'p',
          text: 'Le quai de l’Horloge borde le nord de l’île de la Cité : les fenêtres donnent sur le grand bras de la Seine et, au-delà, sur la rive droite. La lumière du nord, égale toute la journée, est celle que recherchent les horlogers.',
        },
      ],
    },

    /* ---------- Bureau des brevets ---------- */
    {
      id: 'dossier-brevet',
      location: 'brevets',
      label: 'Dossier Breguet',
      nature: 'historique',
      shape: rect(700, 560, 940, 665),
      examine: [
        {
          kind: 'p',
          text: 'Une chemise cartonnée : la demande, la lettre au ministre, le dessin, et l’acte de délivrance. Les dates sont portées au calendrier républicain.',
        },
      ],
      document: 'dossier-brevet',
      effects: [{ giveClue: 'dates-republicaines' }],
      puzzle: 'messidor',
    },
    {
      id: 'calendrier-mural',
      location: 'brevets',
      label: 'Calendrier républicain',
      nature: 'reconstitution',
      shape: rect(1060, 170, 1260, 420),
      examine: [
        {
          kind: 'p',
          text: 'Le tableau des mois de l’an IX : vendémiaire, brumaire, frimaire, **nivôse, pluviôse, ventôse, germinal, floréal, prairial, messidor**, thermidor, fructidor. Tous ont trente jours.',
        },
        { kind: 'note', tone: 'fait', text: 'L’an IX de la République a commencé le 23 septembre 1800.' },
      ],
    },
    {
      id: 'loi-brevets',
      location: 'brevets',
      label: 'Recueil des lois',
      nature: 'historique',
      shape: rect(360, 560, 560, 665),
      examine: [
        {
          kind: 'p',
          text: 'La loi du 7 janvier 1791 sur les découvertes utiles et les moyens d’en assurer la propriété à leurs auteurs. Elle protège l’inventeur pour une durée limitée.',
        },
      ],
    },
    {
      id: 'cartons',
      location: 'brevets',
      label: 'Cartons verts',
      nature: 'reconstitution',
      shape: rect(60, 140, 320, 800),
      examine: [
        {
          kind: 'p',
          text: 'Des rayonnages de cartons verts, chacun étiqueté d’un nom et d’une date. Des pompes, des métiers à tisser, des lampes, et, sous la lettre B, un horloger.',
        },
      ],
    },

    /* ---------- Cabinet Berthoud ---------- */
    {
      id: 'horloge-marine',
      location: 'berthoud',
      label: 'Horloge marine suspendue',
      nature: 'reconstitution',
      shape: rect(620, 470, 860, 760),
      examine: [
        {
          kind: 'p',
          text: 'Une horloge marine dans sa boîte, montée sur deux anneaux pivotants croisés : une **suspension à la Cardan**. Inclinez la boîte : le mouvement, lui, reste à l’horizontale.',
        },
      ],
      effects: [{ giveClue: 'cardan' }],
    },
    {
      id: 'traites',
      location: 'berthoud',
      label: 'Traités de Berthoud',
      nature: 'historique',
      shape: rect(60, 140, 320, 760),
      examine: [
        {
          kind: 'p',
          text: 'Les ouvrages de Ferdinand Berthoud, reliés de veau : l’*Essai sur l’horlogerie* de 1763, et ses traités sur les horloges marines. Une vie de travail sur deux rayons.',
        },
      ],
    },
    {
      id: 'carte-marine',
      location: 'berthoud',
      label: 'Carte marine',
      nature: 'reconstitution',
      shape: rect(400, 150, 640, 380),
      examine: [
        {
          kind: 'p',
          text: 'Une carte de l’Atlantique annotée de longitudes. Pour un navire, l’heure exacte est une question de position, donc de survie.',
        },
      ],
    },
    {
      id: 'pendule-astronomique',
      location: 'berthoud',
      label: 'Pendule astronomique',
      nature: 'reconstitution',
      shape: rect(1360, 240, 1540, 880),
      examine: [
        {
          kind: 'p',
          text: 'Une pendule de précision, à seconde morte, qui sert de référence pour éprouver les horloges marines avant leur départ.',
        },
      ],
    },
  ],
  characters: [
    {
      id: 'lemaire',
      name: 'Théodore Lemaire',
      role: 'Négociant rue du Mail, votre commanditaire.',
      nature: 'fiction',
      personality: 'Soupçonneux et ponctuel jusqu’à la manie : il cherche un coupable plutôt qu’une cause.',
      location: 'lemaire',
      figure: rect(980, 360, 1160, 905),
      topics: [
        {
          id: 'montre',
          label: 'Sa montre',
          lines: [
            { speaker: 'lemaire', mood: 'contrarie', text: 'Dix secondes, monsieur ! Chaque jour que Dieu fait, et seulement le jour. La nuit, elle est sage comme une image.' },
            { speaker: 'lemaire', text: 'On y touche, j’en suis certain. Mon valet la remonte, Siffert la règle. Trouvez lequel des deux.' },
            { speaker: 'vous', text: 'Notez-vous ses écarts ?' },
            { speaker: 'lemaire', mood: 'sourire', text: 'Matin et soir, sur mon carnet. Il est sur le secrétaire.' },
          ],
          effects: [{ giveClue: 'avance-jour' }],
        },
        {
          id: 'soupcons',
          label: 'Ses soupçons',
          requires: { talked: 'lemaire:montre' },
          lines: [
            { speaker: 'lemaire', mood: 'pensif', text: 'Baptiste a la montre entre les mains chaque matin. Qui d’autre ?' },
            { speaker: 'lemaire', mood: 'contrarie', text: 'Quant à Siffert, il voudrait me la faire réviser pour trois louis. Une montre qu’il m’a vendue l’an dernier !' },
          ],
        },
        {
          id: 'siffert',
          label: 'L’horloger Siffert',
          requires: { all: [{ puzzle: 'jour-nuit' }, { puzzle: 'dimanche' }] },
          lines: [
            { speaker: 'lemaire', mood: 'surpris', text: 'Baptiste innocent ? Soit. Alors c’est Siffert.' },
            { speaker: 'lemaire', text: 'Sa boutique est sous les arcades du Palais-Royal. Allez-y, et ne vous laissez pas embobiner : il parle mieux qu’il ne lime.' },
          ],
        },
        {
          id: 'retour',
          label: 'Votre retour',
          requires: { all: [{ puzzle: 'messidor' }, { puzzle: 'suspension' }] },
          lines: [
            { speaker: 'lemaire', text: 'Siffert m’a fait porter un billet ce matin. Écoutez : « Si Monsieur veut une montre parfaite, qu’il achète un tourbillon. Breguet lui-même en jure. »' },
            { speaker: 'lemaire', mood: 'pensif', text: 'Une montre parfaite. Est-ce vrai ?' },
          ],
          puzzle: 'limites',
        },
        {
          id: 'rapport',
          label: 'Votre conclusion',
          requires: { puzzle: 'limites' },
          lines: [
            { speaker: 'lemaire', mood: 'contrarie', text: 'Assez de théories. Qui a déréglé ma montre ?' },
            { speaker: 'lemaire', text: 'Une conclusion, et trois preuves de votre carnet. Je suis négociant : je ne paie que sur pièces.' },
          ],
          puzzle: 'coupable',
        },
      ],
      reactions: [
        {
          clue: 'baptiste-innocent',
          lines: [
            { speaker: 'lemaire', mood: 'surpris', text: 'Le dimanche… Il est vrai que la montre dort dans le tiroir, et qu’elle ne gagne rien.' },
            { speaker: 'lemaire', mood: 'pensif', text: 'J’ai soupçonné ce pauvre garçon pour rien. Ne lui dites pas.' },
          ],
        },
        {
          clue: 'reglee-a-plat',
          lines: [{ speaker: 'lemaire', mood: 'contrarie', text: 'Réglée couchée, et portée debout ! Il me l’a vendue « réglée », le gredin. Il n’a pas menti : il n’a pas tout dit.' }],
        },
        {
          clue: 'tourbillon-rare',
          lines: [{ speaker: 'lemaire', mood: 'surpris', text: 'Le prix d’une maison pour une montre ? Je préfère encore avancer de dix secondes.' }],
        },
      ],
      noReaction: [{ speaker: 'lemaire', mood: 'pensif', text: 'Je ne vois pas ce que cela change à mes dix secondes.' }],
    },
    {
      id: 'baptiste',
      name: 'Baptiste',
      role: 'Valet de M. Lemaire.',
      nature: 'fiction',
      personality: 'Inquiet et scrupuleux : il sait qu’on le soupçonne.',
      location: 'lemaire',
      figure: rect(320, 400, 500, 905),
      topics: [
        {
          id: 'remontage',
          label: 'Le remontage',
          lines: [
            { speaker: 'baptiste', mood: 'pensif', text: 'Chaque matin à sept heures, monsieur, je la remonte : toujours le même nombre de tours de clé, jusqu’à la butée, doucement.' },
            { speaker: 'baptiste', text: 'Même le dimanche. Le dimanche, Monsieur ne sort pas : elle reste dans le tiroir du secrétaire.' },
            { speaker: 'vous', text: 'Et le dimanche, avance-t-elle ?' },
            { speaker: 'baptiste', mood: 'surpris', text: 'Je l’ignore, monsieur. C’est Monsieur qui tient le carnet.' },
          ],
          effects: [{ giveClue: 'dimanche-tiroir' }],
        },
        {
          id: 'reglage',
          label: 'Le réglage',
          requires: { talked: 'baptiste:remontage' },
          lines: [
            { speaker: 'baptiste', mood: 'contrarie', text: 'Toucher à la raquette ? Je n’ouvrirais pas une montre de cinquante louis, monsieur. Je ne saurais même pas où elle est.' },
          ],
        },
      ],
      reactions: [
        {
          clue: 'baptiste-innocent',
          lines: [{ speaker: 'baptiste', mood: 'sourire', text: 'Merci, monsieur. J’en aurais perdu le sommeil, et ma place.' }],
        },
        {
          clue: 'avance-jour',
          lines: [{ speaker: 'baptiste', mood: 'pensif', text: 'Seulement le jour ? Pourtant je la remonte le matin, pas le soir. Si c’était le remontage, ce serait pareil jour et nuit.' }],
        },
      ],
      noReaction: [{ speaker: 'baptiste', mood: 'pensif', text: 'Je ne saurais dire, monsieur.' }],
    },
    {
      id: 'siffert',
      name: 'Jacob Siffert',
      role: 'Horloger au Palais-Royal ; il a vendu et réglé la montre de Lemaire.',
      nature: 'fiction',
      personality: 'Beau parleur, jaloux de Breguet ; il règle vite et le cache.',
      location: 'palais-royal',
      figure: rect(1040, 360, 1220, 905),
      topics: [
        {
          id: 'reglage',
          label: 'La montre de Lemaire',
          lines: [
            { speaker: 'siffert', mood: 'sourire', text: 'Monsieur Lemaire ! Un excellent client, et un peu inquiet. La montre est réglée, monsieur, réglée à la perfection : je l’ai suivie huit jours sur cet établi.' },
            { speaker: 'siffert', mood: 'contrarie', text: 'S’il y a un écart, c’est qu’on la malmène. Les valets, voyez-vous…' },
          ],
        },
        {
          id: 'tourbillon',
          label: 'Breguet et son tourbillon',
          requires: { talked: 'siffert:reglage' },
          lines: [
            { speaker: 'siffert', mood: 'contrarie', text: 'Breguet ? Il vient de se faire délivrer un brevet pour une cage qui fait tourner l’échappement. Un tour de bateleur !' },
            { speaker: 'siffert', mood: 'pensif', text: 'Remarquez, on dit que cela rend une montre parfaite. Si c’est vrai, nous voilà tous ruinés.' },
          ],
          effects: [{ giveClue: 'rumeur-tourbillon' }],
        },
      ],
      reactions: [
        {
          clue: 'carte-reglage',
          requires: { puzzle: 'plat' },
          lines: [
            { speaker: 'vous', text: 'Votre carte ne porte qu’une position : cadran en haut. Or la montre de M. Lemaire passe ses journées debout, dans son gousset.' },
            { speaker: 'siffert', mood: 'contrarie', text: 'Bon… Sur l’établi, une montre couchée se règle en une matinée. Debout, il en faudrait trois.' },
            { speaker: 'siffert', mood: 'pensif', text: 'Qui porte sa montre debout toute la nuit ? Personne. Le jour, c’est une autre affaire, je vous l’accorde.' },
            { speaker: 'siffert', mood: 'contrarie', text: 'Allez donc demander à Breguet, quai de l’Horloge, puisqu’il a réponse à tout.' },
          ],
          effects: [{ giveClue: 'reglee-a-plat' }],
        },
        {
          clue: 'avance-jour',
          lines: [{ speaker: 'siffert', mood: 'surpris', text: 'Seulement le jour ? Voilà qui est singulier. Un valet maladroit, sans doute.' }],
        },
        {
          clue: 'baptiste-innocent',
          lines: [{ speaker: 'siffert', mood: 'contrarie', text: 'Innocent ? Hum. Alors c’est la montre qui est capricieuse, pas mon réglage.' }],
        },
      ],
      noReaction: [{ speaker: 'siffert', mood: 'sourire', text: 'Tout est en ordre, monsieur, comme vous voyez. Et j’ai des clients.' }],
    },
    {
      id: 'breguet',
      name: 'Abraham-Louis Breguet',
      dates: '1747 – 1823',
      role: 'Horloger, inventeur du régulateur à tourbillon.',
      nature: 'historique',
      personality: 'Calme et précis ; il ne promet que ce qu’il a éprouvé.',
      location: 'breguet',
      figure: rect(1200, 360, 1380, 905),
      topics: [
        {
          id: 'brevet',
          label: 'Le régulateur à tourbillon',
          lines: [
            { speaker: 'breguet', text: 'Un balancier n’est jamais parfaitement équilibré. Dans le gousset, ce petit défaut tire toujours du même côté.' },
            { speaker: 'breguet', mood: 'sourire', text: 'Faites tourner tout l’échappement avec lui, et ce qui tirait d’un côté tirera bientôt de l’autre. Le brevet vient de m’en être délivré.' },
            { speaker: 'vous', text: 'Une montre parfaite, donc ?' },
            { speaker: 'breguet', mood: 'pensif', text: 'Je n’ai pas dit cela. J’ai dit : compenser les anomalies dues aux positions. C’est déjà beaucoup.' },
          ],
          effects: [{ giveClue: 'principe-brevet' }],
        },
        {
          id: 'prix',
          label: 'Le prix',
          requires: { talked: 'breguet:brevet' },
          lines: [
            { speaker: 'breguet', mood: 'pensif', text: 'Une cage qui tourne, c’est un échappement entier à faire léger, juste et solide. Il y faut les meilleurs ouvriers, et des mois.' },
            { speaker: 'breguet', text: 'Je n’en ferai jamais beaucoup. Ce n’est pas une montre pour tout le monde.' },
          ],
          effects: [{ giveClue: 'tourbillon-rare' }],
        },
      ],
      reactions: [
        {
          clue: 'reglee-a-plat',
          lines: [
            { speaker: 'breguet', mood: 'pensif', text: 'Réglée à plat, et portée debout. Voilà votre affaire, monsieur : vous n’aviez pas besoin de moi pour la résoudre.' },
            { speaker: 'breguet', mood: 'sourire', text: 'Mais mon fils vous montrera pourquoi, cela vaut le détour.' },
          ],
        },
        {
          clue: 'rumeur-tourbillon',
          lines: [{ speaker: 'breguet', mood: 'sourire', text: 'Parfaite ? Mes confrères me prêtent plus que je n’ai jamais promis.' }],
        },
      ],
      noReaction: [{ speaker: 'breguet', mood: 'pensif', text: 'Je ne vois pas le rapport, monsieur.' }],
    },
    {
      id: 'antoine',
      name: 'Antoine-Louis Breguet',
      dates: '1776 – 1858',
      role: 'Fils d’Abraham-Louis Breguet, horloger dans l’atelier de son père.',
      nature: 'historique',
      personality: 'Vif et pédagogue ; il aime faire voir plutôt que dire.',
      location: 'breguet',
      figure: rect(400, 400, 580, 905),
      topics: [
        {
          id: 'balourd',
          label: 'Le balourd',
          lines: [
            { speaker: 'antoine', mood: 'sourire', text: 'Regardez ce balancier : j’ai collé un peu de cire sur la serge. À plat, il bat comme avant.' },
            { speaker: 'antoine', mood: 'surpris', text: 'Debout, écoutez : il a changé d’allure. Et si je tourne le bâti d’un quart de tour, l’effet change encore.' },
          ],
          effects: [{ giveClue: 'balourd-debout' }],
          puzzle: 'cage',
        },
        {
          id: 'cage',
          label: 'La vitesse de la cage',
          requires: { puzzle: 'cage' },
          lines: [
            { speaker: 'antoine', mood: 'pensif', text: 'Mon père décrit une cage qui fait un tour par minute. Certains clients préféreraient une cage plus lente, moins délicate à faire.' },
          ],
          puzzle: 'six-minutes',
        },
        {
          id: 'remede',
          label: 'Et la montre de Lemaire ?',
          requires: { puzzle: 'cage' },
          lines: [
            { speaker: 'antoine', text: 'Pour la montre de votre négociant, nul besoin d’une cage. Qu’on équilibre bien son balancier, et qu’on la règle debout, puisqu’elle vit debout.' },
            { speaker: 'antoine', mood: 'sourire', text: 'C’est moins brillant qu’un brevet, mais c’est ce que ferait tout bon régleur.' },
          ],
          effects: [{ giveClue: 'equilibrer' }],
        },
      ],
      reactions: [
        {
          clue: 'carte-reglage',
          lines: [{ speaker: 'antoine', mood: 'sourire', text: 'Une seule position ! Celle où le balourd ne se voit pas. Votre horloger a choisi la plus commode.' }],
        },
      ],
      noReaction: [{ speaker: 'antoine', mood: 'pensif', text: 'Je ne saurais vous aider sur ce point.' }],
    },
    {
      id: 'commis',
      name: 'Le commis des brevets',
      role: 'Gardien des dossiers de brevets d’invention.',
      nature: 'fiction',
      personality: 'Tatillon, fier de son calendrier républicain.',
      location: 'brevets',
      figure: rect(1000, 400, 1180, 905),
      topics: [
        {
          id: 'dossier',
          label: 'Le dossier Breguet',
          lines: [
            { speaker: 'commis', mood: 'contrarie', text: 'Le dossier du citoyen Breguet ? Il est sur la table, citoyen, et il n’en bouge pas.' },
            { speaker: 'commis', mood: 'sourire', text: 'Déposé en nivôse, délivré en messidor. Tout en ordre, et tout en jours républicains : je ne compte pas en vieux style.' },
          ],
        },
        {
          id: 'examen',
          label: 'L’examen des inventions',
          requires: { talked: 'commis:dossier' },
          lines: [
            { speaker: 'commis', mood: 'pensif', text: 'Examiner ? Nous n’examinons rien, citoyen. Nous enregistrons. Si l’invention ne vaut rien, c’est l’inventeur qui en supporte le risque.' },
          ],
          effects: [{ giveClue: 'sans-examen' }],
        },
      ],
      noReaction: [{ speaker: 'commis', mood: 'contrarie', text: 'Ce n’est pas une pièce du dossier, citoyen.' }],
    },
    {
      id: 'berthoud',
      name: 'Ferdinand Berthoud',
      dates: '1727 – 1807',
      role: 'Horloger mécanicien de la Marine, membre de l’Institut, auteur de traités d’horlogerie.',
      nature: 'historique',
      personality: 'Grave et savant ; il tient à ses propres méthodes.',
      location: 'berthoud',
      figure: rect(1000, 360, 1180, 905),
      topics: [
        {
          id: 'marine',
          label: 'Les horloges marines',
          lines: [
            { speaker: 'berthoud', text: 'Une horloge marine voyage dans sa suspension : quoi que fasse le navire, elle reste couchée.' },
            { speaker: 'berthoud', mood: 'pensif', text: 'Votre problème est celui des montres de poche, monsieur, pas celui de la Marine.' },
          ],
          puzzle: 'suspension',
        },
        {
          id: 'breguet',
          label: 'Le tourbillon de Breguet',
          requires: { talked: 'berthoud:marine' },
          lines: [
            { speaker: 'berthoud', mood: 'pensif', text: 'Breguet est ingénieux, nul n’en doute. Une cage qui tourne règle une montre qu’on porte debout. Une horloge qui ne se lève jamais n’en a pas l’usage.' },
          ],
        },
      ],
      reactions: [
        {
          clue: 'reglee-a-plat',
          lines: [{ speaker: 'berthoud', mood: 'pensif', text: 'Régler à plat une montre qu’on porte debout ! On règle une pièce dans les positions où elle servira. C’est le métier.' }],
        },
      ],
      noReaction: [{ speaker: 'berthoud', mood: 'pensif', text: 'Je ne vois pas où vous voulez en venir.' }],
    },
  ],
  clues: [
    { id: 'avance-jour', title: 'Dix secondes, le jour', text: 'Selon Lemaire, sa montre avance chaque jour, et seulement pendant la journée.', nature: 'fiction', tags: ['symptome'] },
    {
      id: 'releves',
      title: 'Le carnet de marche',
      text: 'Relevés de Lemaire : de 9 h à 21 h, la montre gagne 10 s ; de 21 h à 9 h, rien. Le jour, elle est debout dans le gousset ; la nuit, couchée sur le guéridon.',
      nature: 'fiction',
      tags: ['symptome'],
    },
    { id: 'marche-debout', title: '+20 s par jour, debout', text: 'Debout vingt-quatre heures sur vingt-quatre, la montre gagnerait 20 s par jour ; à plat, rien.', nature: 'fiction', tags: ['symptome', 'cause'] },
    {
      id: 'dimanche-tiroir',
      title: 'Le dimanche, au tiroir',
      text: 'Baptiste remonte la montre chaque matin, dimanche compris. Le dimanche, Monsieur ne sort pas : la montre reste couchée dans le tiroir du secrétaire.',
      nature: 'fiction',
      tags: ['temoignage'],
    },
    {
      id: 'baptiste-innocent',
      title: 'Baptiste innocenté',
      text: 'Le remontage est le même tous les jours ; or le dimanche, couchée au tiroir, la montre ne gagne rien. Ce n’est pas le remontage qui la fait avancer, mais la façon dont elle est tenue.',
      nature: 'fiction',
      tags: ['innocence'],
    },
    {
      id: 'carte-reglage',
      title: 'Une seule position',
      text: 'La carte de réglage de Siffert ne porte qu’une position : cadran en haut.',
      nature: 'fiction',
      tags: ['cause'],
    },
    {
      id: 'plat-sans-effet',
      title: 'À plat, le balourd ne compte pas',
      text: 'Montre à plat, l’axe du balancier est vertical : la pesanteur n’exerce aucun couple sur un balourd. L’effet n’apparaît que dans les positions debout.',
      nature: 'historique',
      tags: ['cause'],
      src: [1],
    },
    {
      id: 'reglee-a-plat',
      title: 'Réglée à plat',
      text: 'Siffert l’avoue : il n’a réglé la montre que couchée, cadran en haut. Il n’a rien saboté, mais il n’a pas réglé la montre dans la position où elle sert.',
      nature: 'fiction',
      tags: ['cause', 'innocence'],
    },
    { id: 'rumeur-tourbillon', title: 'Une montre parfaite ?', text: 'Siffert répète qu’on dit le tourbillon de Breguet capable de rendre une montre parfaite.', nature: 'fiction', tags: ['rumeur'] },
    {
      id: 'balourd-debout',
      title: 'Le balourd, debout',
      text: 'Un balancier alourdi d’un côté bat comme avant à plat, mais change d’allure debout, différemment selon l’orientation.',
      nature: 'historique',
      tags: ['cause'],
      src: [1],
    },
    {
      id: 'principe-brevet',
      title: 'Le principe du brevet',
      text: 'Breguet décrit son régulateur comme un moyen de compenser les anomalies dues aux positions du centre de gravité du balancier (paraphrase de sa lettre au ministre).',
      nature: 'historique',
      tags: ['remede'],
      src: [0],
    },
    { id: 'dessin', title: 'Le dessin du brevet', text: 'Le dessin joint à la demande montre l’échappement et le balancier portés ensemble par une cage tournante.', nature: 'historique', tags: ['remede'], src: [0] },
    {
      id: 'cage-tourne',
      title: 'La cage fait tourner le balourd',
      text: 'En tournant, la cage fait passer le balourd par toutes les orientations debout : l’avance d’une orientation compense le retard de l’orientation opposée.',
      nature: 'historique',
      tags: ['remede'],
      src: [0, 1],
    },
    { id: 'cage-lente', title: 'Une cage lente compense aussi', text: 'La compensation se fait sur chaque tour complet de cage, qu’il dure une minute ou six.', nature: 'historique', tags: ['remede'], src: [1] },
    {
      id: 'equilibrer',
      title: 'Équilibrer et régler debout',
      text: 'Pour la montre de Lemaire, un balancier bien équilibré et un réglage dans les positions debout répondent au même défaut que le tourbillon, sans cage.',
      nature: 'reconstitution',
      tags: ['remede'],
    },
    {
      id: 'tourbillon-rare',
      title: 'Peu de tourbillons, et chers',
      text: 'Un échappement monté dans une cage tournante est long et délicat à faire. Breguet n’en produira qu’un petit nombre.',
      nature: 'historique',
      tags: ['cout'],
      src: [1],
    },
    {
      id: 'dates-republicaines',
      title: 'Nivôse et messidor',
      text: 'Le dossier porte un dépôt le 5 nivôse an IX et une délivrance le 7 messidor an IX.',
      nature: 'historique',
      tags: ['histoire'],
      src: [0],
    },
    {
      id: 'brevet-dates',
      title: 'Brevet : 26 décembre 1800 – 26 juin 1801',
      text: 'Cent quatre-vingt-deux jours séparent le dépôt de la demande (26 décembre 1800) de la délivrance du brevet (26 juin 1801), pour dix ans.',
      nature: 'historique',
      tags: ['histoire'],
      src: [0],
    },
    { id: 'sans-examen', title: 'Un brevet sans examen', text: 'Sous la loi de 1791, le brevet est délivré sans examen de l’invention : il protège l’inventeur, il ne garantit pas que l’invention fonctionne.', nature: 'historique', tags: ['histoire'] },
    { id: 'cardan', title: 'La suspension à la Cardan', text: 'Deux anneaux pivotants croisés gardent le mouvement d’une horloge marine à l’horizontale, quels que soient le roulis et le tangage.', nature: 'historique', tags: ['limite'] },
    {
      id: 'horloge-plat',
      title: 'L’horloge marine reste à plat',
      text: 'Suspendue à la Cardan, l’horloge marine reste couchée : le balourd n’y a pas d’effet, et le tourbillon n’y servirait à rien.',
      nature: 'historique',
      tags: ['limite'],
    },
    {
      id: 'limites-cage',
      title: 'Ce que la cage ne corrige pas',
      text: 'La cage ne tourne que dans le plan du mouvement : elle ne corrige ni l’écart entre la marche à plat et la marche debout, ni l’effet de la température, ni l’arrêt faute de remontage.',
      nature: 'historique',
      tags: ['limite'],
      src: [1],
    },
  ],
  hypotheses: [
    {
      id: 'qui',
      question: 'Qui dérègle la montre de Lemaire ?',
      openedBy: { talked: 'lemaire:montre' },
      resolvedBy: { clue: 'reglee-a-plat' },
      answer: 'Personne n’y touche. Baptiste la remonte comme il faut ; Siffert l’a seulement réglée à plat, alors qu’elle est portée debout.',
    },
    {
      id: 'jour',
      question: 'Pourquoi seulement le jour ?',
      openedBy: { clue: 'releves' },
      resolvedBy: { all: [{ clue: 'plat-sans-effet' }, { clue: 'balourd-debout' }] },
      answer: 'Le jour, la montre est debout dans le gousset : le balourd de son balancier la fait avancer. La nuit, couchée, ce balourd est sans effet.',
    },
    {
      id: 'tourbillon',
      question: 'Que fait le tourbillon de Breguet ?',
      openedBy: { clue: 'rumeur-tourbillon' },
      resolvedBy: { puzzle: 'cage' },
      answer: 'Il fait tourner l’échappement et le balancier dans une cage : le balourd passe par toutes les orientations debout, et leurs effets se compensent.',
    },
    {
      id: 'sans-tourbillon',
      question: 'Une montre peut-elle s’en passer ?',
      openedBy: { puzzle: 'cage' },
      resolvedBy: { puzzle: 'limites' },
      answer: 'Oui : à plat, comme l’horloge marine, le balourd ne compte pas ; et pour une montre de poche, un bon équilibrage et un réglage debout répondent au même défaut. Le tourbillon, lui, ne corrige pas tout.',
    },
  ],
  puzzles: [
    {
      id: 'jour-nuit',
      number: 1,
      title: 'Jour et nuit',
      difficulty: 1,
      category: 'Lecture de données',
      nature: 'fiction',
      location: 'lemaire',
      requires: { clue: 'releves' },
      context: 'Le carnet de Lemaire, tenu comme un livre de comptes. Données construites pour l’exercice.',
      statement: [
        {
          kind: 'facts',
          items: [
            { term: 'De 9 h à 21 h', text: 'Montre debout, dans le gousset : elle gagne **10 s**.' },
            { term: 'De 21 h à 9 h', text: 'Montre couchée, sur le guéridon : elle ne gagne rien.' },
          ],
        },
        { kind: 'p', text: 'Combien de secondes gagnerait-elle en un jour entier, si elle restait **toujours debout** ?' },
      ],
      spec: { kind: 'numeric', answer: 20, tolerance: 0.5, unit: 's par jour', traps: [{ value: 10, text: 'C’est le gain de douze heures debout. Un jour entier en compte vingt-quatre.' }] },
      explanation: [
        { kind: 'formula', expr: '10 s en 12 h ⇒ 20 s en 24 h' },
        { kind: 'p', text: 'Debout, la montre gagne **+20 s par jour** ; couchée, elle ne gagne rien. Ce n’est pas la montre qui est fausse : c’est sa marche qui dépend de sa **position**.' },
      ],
      hints: ['Isolez les heures où la montre est debout.', 'De 9 h à 21 h, il y a 12 heures : la moitié d’un jour.', 'Doublez le gain de la journée.'],
      effects: [{ giveClue: 'marche-debout' }],
    },
    {
      id: 'dimanche',
      number: 2,
      title: 'Le dimanche de Baptiste',
      difficulty: 1,
      category: 'Déduction',
      nature: 'fiction',
      location: 'lemaire',
      requires: { all: [{ clue: 'releves' }, { clue: 'dimanche-tiroir' }] },
      context: 'Lemaire accuse son valet. Le carnet et le témoignage de Baptiste suffisent à trancher. Données construites pour l’exercice.',
      statement: [
        {
          kind: 'facts',
          items: [
            { term: 'Baptiste', text: 'Il remonte la montre **tous les matins**, dimanche compris.' },
            { term: 'En semaine', text: 'Lemaire la porte : elle gagne 10 s.' },
            { term: 'Le dimanche', text: 'Elle reste couchée dans le tiroir : elle ne gagne rien.' },
          ],
        },
        { kind: 'p', text: 'Qu’en concluez-vous ?' },
      ],
      spec: {
        kind: 'choice',
        choices: [
          'Baptiste la dérègle en la remontant.',
          'Le remontage n’y est pour rien : elle n’avance que lorsqu’elle est portée.',
          'Elle avance parce que Baptiste oublie de la remonter le dimanche.',
        ],
        answer: 1,
        remarks: {
          0: 'Alors elle avancerait aussi le dimanche, puisqu’il la remonte ce jour-là.',
          2: 'Relisez son témoignage : il la remonte aussi le dimanche.',
        },
      },
      explanation: [
        {
          kind: 'p',
          text: 'Le remontage est **le même tous les jours**, dimanche compris. Seule change la façon dont la montre est tenue : portée debout, elle gagne ; couchée au tiroir, elle ne gagne rien.',
        },
        { kind: 'p', text: 'Si Baptiste déréglait la montre en la remontant, elle avancerait aussi le dimanche. Il est innocent.' },
      ],
      hints: ['Que fait Baptiste le dimanche ?', 'Qu’est-ce qui change le dimanche, et qu’est-ce qui ne change pas ?', 'Le remontage est le même tous les jours ; le port de la montre, non.'],
      effects: [{ giveClue: 'baptiste-innocent' }],
      refs: ['releves', 'dimanche-tiroir'],
    },
    {
      id: 'plat',
      number: 3,
      title: 'Couronne en haut',
      difficulty: 1,
      category: 'Mécanique',
      nature: 'historique',
      location: 'palais-royal',
      context: 'Sur l’établi de Siffert, toutes les montres sont couchées. Une question vous vient.',
      statement: [
        { kind: 'p', text: 'Un **balourd**, c’est un balancier un peu plus lourd d’un côté. Son poids tire toujours vers le bas.' },
        { kind: 'p', text: 'Dans quelle position ce défaut n’a-t-il **aucun effet** sur la marche ?' },
      ],
      spec: {
        kind: 'choice',
        choices: ['Debout, couronne en haut', 'À plat, cadran en haut ou en bas', 'Debout, couronne à gauche', 'Dans toutes les positions debout'],
        answer: 1,
        remarks: {
          0: 'C’est ainsi que Lemaire porte sa montre, et elle avance.',
          2: 'Debout, le côté lourd tire toujours le balancier d’un côté.',
          3: 'C’est justement debout que la montre de Lemaire avance.',
        },
      },
      explanation: [
        { kind: 'p', text: 'À plat, l’axe du balancier est **vertical** : le poids du balourd est parallèle à l’axe et n’exerce aucun couple qui accélère ou freine les oscillations.' },
        { kind: 'p', text: 'Debout, l’axe est horizontal : le balourd tire tantôt dans le sens de l’oscillation, tantôt contre, et la marche change selon l’orientation.' },
        { kind: 'note', tone: 'principe', text: 'Une montre réglée seulement à plat peut donc paraître parfaite sur l’établi, et avancer ou retarder dans le gousset.' },
      ],
      hints: ['Où repose la montre la nuit, quand elle ne gagne rien ?', 'Le poids d’un balourd tire toujours vers le bas.', 'Que devient ce poids quand l’axe du balancier est lui-même vertical ?'],
      effects: [{ giveClue: 'plat-sans-effet' }],
      refs: ['releves', 'marche-debout'],
    },
    {
      id: 'cage',
      number: 4,
      title: 'La cage qui tourne',
      difficulty: 1,
      category: 'Calcul',
      nature: 'reconstitution',
      location: 'breguet',
      requires: { talked: 'antoine:balourd' },
      context: 'Antoine-Louis Breguet mesure son balancier alourdi dans les quatre positions debout. Données construites, modèle simplifié.',
      statement: [
        { kind: 'p', text: 'Effet du balourd, en secondes par jour, selon la position de la montre debout :' },
        {
          kind: 'facts',
          items: [
            { term: 'Couronne en haut', text: '+8' },
            { term: 'Couronne à droite', text: '+2' },
            { term: 'Couronne en bas', text: '−8' },
            { term: 'Couronne à gauche', text: '−2' },
          ],
        },
        { kind: 'p', text: 'Une cage fait passer le balancier par ces quatre positions, aussi longtemps dans chacune. Quel est l’effet moyen ?' },
      ],
      spec: {
        kind: 'numeric',
        answer: 0,
        tolerance: 0.5,
        unit: 's/j',
        traps: [
          { value: 5, text: 'N’oubliez pas les signes : un retard compense une avance.' },
          { value: 20, text: 'N’oubliez pas les signes : un retard compense une avance.' },
        ],
      },
      explanation: [
        { kind: 'formula', expr: '(8 + 2 − 8 − 2) ÷ 4 = 0 s/j' },
        { kind: 'p', text: 'L’avance d’une orientation est compensée par le retard de l’**orientation opposée** : c’est le principe du régulateur à tourbillon.' },
        { kind: 'figure', figure: 'tourbillon', caption: 'Le balourd fait le tour de l’axe avec la cage.' },
        { kind: 'note', tone: 'pedagogique', text: 'Le modèle ignore volontairement toutes les autres causes de variation : il ne retient que l’effet du balourd.' },
      ],
      hints: ['Comparez les positions opposées deux à deux.', 'Couronne en haut et couronne en bas : +8 et −8.', 'Chaque avance est annulée par un retard égal.'],
      effects: [{ giveClue: 'cage-tourne' }],
    },
    {
      id: 'six-minutes',
      number: 5,
      title: 'Six minutes',
      difficulty: 1,
      category: 'Déduction',
      nature: 'historique',
      location: 'breguet',
      requires: { talked: 'antoine:cage' },
      context: 'Antoine-Louis Breguet évoque des cages plus lentes que celle du brevet.',
      statement: [{ kind: 'p', text: 'La cage du brevet fait un tour en **une minute**. Une cage plus lente, qui fait son tour en **six minutes**, compense-t-elle aussi le balourd ?' }],
      spec: {
        kind: 'choice',
        choices: ['Non : il faut un tour par minute.', 'Oui : ce qui compte, c’est de faire le tour complet.', 'Non : elle double l’erreur.', 'Oui, mais seulement si la montre est à plat.'],
        answer: 1,
        remarks: {
          0: 'Dans l’énigme précédente, la durée du tour intervenait-elle dans le calcul ?',
          2: 'Rien ne s’ajoute : la cage passe toujours par les mêmes positions.',
          3: 'À plat, il n’y a rien à compenser : le balourd est sans effet.',
        },
      },
      explanation: [
        { kind: 'p', text: 'La compensation se fait sur **un tour complet** de cage. Une cage plus lente fait la moyenne sur six minutes au lieu d’une : pour une montre qui garde la même position, l’effet reste compensé.' },
        { kind: 'note', tone: 'fait', text: 'Breguet vendra d’ailleurs plusieurs tourbillons à cage de quatre ou de six minutes.' },
      ],
      hints: ['Sur quoi se fait la moyenne ?', 'Un tour reste un tour, qu’il soit lent ou rapide.', 'Que change la durée du tour, tant que la montre ne bouge pas ?'],
      effects: [{ giveClue: 'cage-lente' }],
      refs: ['cage-tourne'],
    },
    {
      id: 'messidor',
      number: 6,
      title: 'Messidor an IX',
      difficulty: 2,
      category: 'Calcul de calendrier',
      nature: 'historique',
      location: 'brevets',
      requires: { clue: 'dates-republicaines' },
      context: 'Le commis ne compte qu’en jours républicains. À vous de faire le calcul.',
      statement: [
        { kind: 'p', text: 'Dépôt de la demande : **5 nivôse**. Délivrance du brevet : **7 messidor**, la même année.' },
        { kind: 'p', text: 'Les mois républicains ont tous **30 jours**. Entre nivôse et messidor, il y a **cinq mois entiers** : pluviôse, ventôse, germinal, floréal et prairial.' },
        { kind: 'p', text: 'Combien de jours le brevet a-t-il attendu ?' },
      ],
      spec: {
        kind: 'numeric',
        answer: 182,
        tolerance: 1,
        unit: 'jours',
        traps: [
          { value: 150, text: 'C’est le compte des cinq mois entiers. Ajoutez la fin de nivôse et le début de messidor.' },
          { value: 157, text: 'Il manque les jours de nivôse, après le 5.' },
          { value: 175, text: 'Il manque les jours de messidor, jusqu’au 7.' },
        ],
      },
      explanation: [
        { kind: 'formula', expr: '(30 − 5) + 5 × 30 + 7 = 25 + 150 + 7 = 182 jours', where: ['25 jours pour finir nivôse, cinq mois entiers de pluviôse à prairial, 7 jours de messidor.'] },
        {
          kind: 'p',
          text: 'Vérification dans l’ancien style : le 5 nivôse an IX est le 26 décembre 1800, le 7 messidor an IX le 26 juin 1801. Du 26 décembre au 26 juin : 5 + 31 + 28 + 31 + 30 + 31 + 26 = 182 jours.',
        },
        {
          kind: 'note',
          tone: 'fait',
          text: 'La date de dépôt du 26 décembre 1800 est celle que donne la maison Breguet ; une autre source indique le 24 décembre (3 nivôse). La date de délivrance, elle, est établie.',
        },
      ],
      hints: ['Trois morceaux à ajouter : la fin de nivôse, les mois entiers, le début de messidor.', 'Du 5 au 30 nivôse, il reste 25 jours. Cinq mois entiers font 150 jours.', '25 + 150, plus les 7 jours de messidor.'],
      effects: [{ giveClue: 'brevet-dates' }],
    },
    {
      id: 'suspension',
      number: 7,
      title: 'La suspension',
      difficulty: 1,
      category: 'Déduction',
      nature: 'historique',
      location: 'berthoud',
      requires: { talked: 'berthoud:marine' },
      context: 'Ferdinand Berthoud vous montre son horloge marine.',
      statement: [
        { kind: 'p', text: 'L’horloge marine est posée dans une suspension à deux anneaux : quand le navire roule, elle **reste couchée**.' },
        { kind: 'p', text: 'Pourquoi n’a-t-elle pas besoin d’un tourbillon ?' },
      ],
      spec: {
        kind: 'choice',
        choices: [
          'Son balancier est trop lourd pour avoir un balourd.',
          'Le roulis de la mer compense le balourd.',
          'Elle reste à plat, et à plat le balourd est sans effet.',
          'On la remonte plus souvent qu’une montre.',
        ],
        answer: 2,
        remarks: {
          0: 'Un balancier lourd peut être mal équilibré, lui aussi.',
          1: 'Au contraire : la suspension est là pour que l’horloge ne sente pas le roulis.',
          3: 'Le remontage ne change rien au balourd.',
        },
      },
      explanation: [
        { kind: 'p', text: 'Suspendue à la Cardan, l’horloge reste à l’horizontale quels que soient les mouvements du navire. Son balancier garde un axe vertical : le balourd n’a pas d’effet, comme sur l’établi de Siffert.' },
        { kind: 'p', text: 'Le tourbillon répond à un problème précis : celui de la montre de poche, **portée debout**.' },
      ],
      hints: ['Comment l’horloge est-elle posée dans le navire ?', 'Que fait la suspension quand le navire roule ?', 'Souvenez-vous de la position où le balourd ne compte pas.'],
      effects: [{ giveClue: 'horloge-plat' }],
      refs: ['plat-sans-effet', 'cardan'],
    },
    {
      id: 'limites',
      number: 8,
      title: 'Ce que la cage ne corrige pas',
      difficulty: 2,
      category: 'Déduction',
      nature: 'historique',
      location: 'lemaire',
      requires: { talked: 'lemaire:retour' },
      context: 'Siffert assure que le tourbillon rend une montre parfaite. Lemaire veut savoir si c’est vrai.',
      statement: [
        { kind: 'p', text: 'La cage ne sait faire qu’une chose : **faire tourner le balancier quand la montre est debout**.' },
        { kind: 'p', text: 'Désignez les **trois** problèmes qu’elle ne peut pas régler.' },
      ],
      spec: {
        kind: 'selection',
        options: [
          { id: 'balourd', label: 'Un balancier plus lourd d’un côté, montre debout' },
          { id: 'plat-debout', label: 'Une montre qui ne marche pas pareil couchée et debout' },
          { id: 'temperature', label: 'Le spiral qui réagit à la chaleur' },
          { id: 'orientation', label: 'Une montre qui avance couronne en haut et retarde couronne en bas' },
          { id: 'remontage', label: 'Une montre qu’on oublie de remonter' },
        ],
        answer: ['plat-debout', 'temperature', 'remontage'],
      },
      explanation: [
        { kind: 'p', text: 'La cage tourne **dans le plan du mouvement** : elle fait la moyenne des orientations debout, celles où le balourd tire d’un côté puis de l’autre.' },
        {
          kind: 'p',
          text: 'Elle ne change rien à la différence entre une montre couchée et une montre debout, ni à la température, ni à un ressort désarmé. Le tourbillon traite un problème précis ; il ne rend pas une montre parfaite.',
        },
      ],
      hints: ['Pour chaque problème, demandez-vous : faire tourner le balancier y change-t-il quelque chose ?', 'Tourner ne refroidit pas un spiral et ne remonte pas un ressort.', 'La cage compense entre elles les positions debout ; elle ne change rien entre couché et debout.'],
      effects: [{ giveClue: 'limites-cage' }],
      refs: ['cage-tourne', 'plat-sans-effet'],
    },
    {
      id: 'coupable',
      number: 9,
      title: 'Le coupable',
      difficulty: 2,
      category: 'Présentation de preuves',
      nature: 'fiction',
      location: 'lemaire',
      requires: { talked: 'lemaire:rapport' },
      context: 'Lemaire attend votre conclusion. Il ne paie que sur pièces.',
      statement: [{ kind: 'p', text: 'Choisissez votre conclusion, puis **un indice de votre carnet pour répondre à chacune des trois questions**.' }],
      spec: {
        kind: 'evidence',
        recommendations: [
          {
            id: 'personne',
            label: 'Personne n’est coupable : debout, le balourd du balancier fait avancer la montre. Il faut l’équilibrer et la régler debout.',
            outcome: 'juste',
            explanation: 'C’est ce qu’établissent vos pièces : le remontage est hors de cause, la position explique tout, et un remède simple existe.',
          },
          {
            id: 'tourbillon',
            label: 'Achetez un tourbillon de Breguet : il rendra la montre parfaite.',
            outcome: 'partielle',
            explanation: 'Le tourbillon traite bien ce défaut-là, mais il ne rend pas une montre parfaite, et il coûte une fortune quand un bon réglage suffit. Surtout, cette réponse n’établit pas la cause.',
          },
          {
            id: 'siffert',
            label: 'Siffert a saboté la montre pour la faire réviser.',
            outcome: 'erronee',
            explanation: 'Siffert a été négligent, pas malhonnête : sa carte montre qu’il a réglé la montre à plat, pas qu’il l’a déréglée.',
          },
          {
            id: 'baptiste',
            label: 'Baptiste dérègle la montre en la remontant.',
            outcome: 'erronee',
            explanation: 'Le dimanche, Baptiste la remonte comme les autres jours, et elle ne gagne rien : le remontage est hors de cause.',
          },
        ],
        questions: ['Qui avez-vous innocenté ?', 'Pourquoi la montre avance-t-elle ?', 'Quel remède proposez-vous ?'],
        requiredTags: [['innocence'], ['cause'], ['remede']],
        count: 3,
        reference: { recommendation: 'personne', clues: ['baptiste-innocent', 'balourd-debout', 'equilibrer'] },
      },
      explanation: [
        {
          kind: 'p',
          text: 'Le coupable, c’est la **pesanteur**. Debout, le balourd du balancier fait avancer la montre ; à plat, il est sans effet. Réglée seulement à plat, elle ne pouvait que surprendre son propriétaire.',
        },
        {
          kind: 'p',
          text: 'Le tourbillon de Breguet répond à ce problème en faisant tourner le balourd ; pour une seule montre, un bon équilibrage et un réglage debout y répondent aussi, pour bien moins cher.',
        },
        { kind: 'note', tone: 'pedagogique', text: 'Plusieurs combinaisons d’indices sont justes : il suffit d’en choisir un sur l’innocence, un sur la cause, un sur le remède.' },
      ],
      hints: ['Qui avez-vous innocenté, et comment ?', 'Pourquoi la montre n’avance-t-elle que le jour ?', 'Quel remède simple répond au même défaut que le tourbillon ?'],
    },
  ],
  documents: [
    ...TOURBILLON.documents.filter((d) => ['dessin-brevet', 'dossier-brevet'].includes(d.id)),
    {
      id: 'carnet-lemaire',
      title: 'Le carnet de marche de Lemaire',
      nature: 'archive',
      description: 'Quatre jours de relevés, comparés au régulateur du cabinet. Document inventé, données construites.',
      content: [
        {
          kind: 'facts',
          items: [
            { term: 'Jour (9 h → 21 h)', text: '+10 s chaque jour. Montre portée au gousset.' },
            { term: 'Nuit (21 h → 9 h)', text: '0 s. Montre couchée sur le guéridon.' },
            { term: 'Dimanche', text: '0 s de toute la journée. Montre au tiroir.' },
            { term: 'Remontage', text: 'Chaque matin à 7 h, par Baptiste.' },
          ],
        },
        { kind: 'note', tone: 'fiction', text: 'Document inventé pour l’enquête ; les chiffres sont des données construites.' },
      ],
    },
  ],
  finale: 'coupable',
  epilogues: [
    {
      outcome: 'juste',
      title: 'Le coupable était la pesanteur',
      blocks: [
        {
          kind: 'p',
          text: 'Lemaire relit votre rapport, rougit en pensant à Baptiste, puis fait porter sa montre chez un régleur qui l’équilibre et la règle debout. Elle ne gagne plus que deux secondes par jour, et Lemaire en est presque déçu.',
        },
        {
          kind: 'p',
          text: 'Vous avez compris ce que Breguet a breveté : une montre de poche vit debout, et la pesanteur la dérègle dans cette position. Le tourbillon y répond en faisant tourner le défaut ; il ne rend pas une montre parfaite.',
        },
        { kind: 'note', tone: 'fiction', text: 'Lemaire, sa montre et la suite de l’histoire sont inventés.' },
      ],
    },
    {
      outcome: 'partielle',
      title: 'Un remède sans diagnostic',
      blocks: [
        {
          kind: 'p',
          text: 'Lemaire commande un tourbillon. Il attendra des mois, paiera une fortune, et ne saura jamais pourquoi sa première montre avançait.',
        },
        { kind: 'p', text: 'La cause était simple : une montre réglée à plat et portée debout. Un bon équilibrage et un réglage debout y suffisaient.' },
        { kind: 'note', tone: 'fiction', text: 'Lemaire, sa montre et la suite de l’histoire sont inventés.' },
      ],
    },
    {
      outcome: 'erronee',
      title: 'Un innocent accusé',
      blocks: [
        { kind: 'p', text: 'Lemaire suit votre accusation. La montre, elle, continue d’avancer de dix secondes chaque jour, et personne ne la touche.' },
        { kind: 'p', text: 'Le coupable n’était personne : la pesanteur agit sur le balourd du balancier quand la montre est debout, et Siffert ne l’avait réglée qu’à plat.' },
        { kind: 'note', tone: 'fiction', text: 'Lemaire, sa montre et la suite de l’histoire sont inventés.' },
      ],
    },
  ],
  history: [
    {
      kind: 'p',
      text: 'Abraham-Louis Breguet dépose sa demande le 26 décembre 1800 ; le brevet du « régulateur à tourbillon » lui est délivré le 7 messidor an IX, soit le 26 juin 1801, pour dix ans.',
    },
    {
      kind: 'list',
      items: [
        '**1805 – 1823.** Selon la maison Breguet, 35 tourbillons seulement sont vendus ; le registre en compte 40 produits de 1796 à 1829. Plus de la moitié des tourbillons vendus du vivant de Breguet ont une cage de quatre ou de six minutes.',
        '**1808.** Breguet offre au fils de John Arnold le chronomètre Arnold n° 11, auquel il a adapté un tourbillon, « à la mémoire révérée d’Arnold » (British Museum).',
        '**1809.** La Breguet n° 1176, tourbillon à cage de quatre minutes, est vendue au comte Potocki.',
        '**1892.** Bahne Bonniksen, à Coventry, fait breveter le karrusel, qui poursuit le même but avec une cage beaucoup plus lente.',
        '**Aujourd’hui.** Dans une montre-bracelet, qui change sans cesse de position et passe du temps à plat, l’intérêt chronométrique du tourbillon est discuté.',
      ],
    },
  ],
  sources: [
    // 0 à 5
    ...TOURBILLON.sources,
  ],
}
