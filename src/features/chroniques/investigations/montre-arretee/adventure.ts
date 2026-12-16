import { MONTRE_ARRETEE } from '../../../../data/chroniques/montre-arretee'
import { rect } from '../../engine/geometry'
import type { Adventure } from '../../engine/types'

/**
 * « Le mystère de la montre arrêtée » au format aventure, en six chapitres :
 * 1. le comptoir de l'atelier ; 2. le bureau du père, maison Marchal ; 3. l'établi ;
 * 4. la réserve et la salle d'expertise, dans l'ordre choisi ; 5. le laboratoire de mesure ;
 * 6. retour au comptoir (énigme finale). Conception : docs/chroniques/conception-montre-arretee.md.
 *
 * Seule enquête entièrement fictive : l'atelier Fabre, la famille Marchal, l'horlogerie Verdier,
 * la montre et ses documents sont inventés. Le mouvement est le Unitas 6497 de l'Atelier
 * (nomenclature, pas à gauche de la vis de roue de couronne, barillet prélubrifié : CT 6497-1
 * et 6497-2) ; la casse des ressorts-moteurs et le mythe du « surremontage » sont sourcés.
 *
 * Données construites, vérifiées dans montre-arretee.test.ts : relevés en six positions
 * CH +4, CB +6, PH −2, PB +1, PG 0, PD +3 s/j, soit une moyenne de +2 s/j et un écart de 8 s.
 *
 * Coordonnées des zones : repère 1600 × 1000 des décors (./scenes).
 */
export const MONTRE_ARRETEE_ADVENTURE: Adventure = {
  id: 'montre-arretee',
  title: 'Le mystère de la montre arrêtée',
  start: 'comptoir',
  intro: [
    {
      kind: 'p',
      text: 'Un matin, à l’atelier d’Odile Fabre. Une cliente pose sur le comptoir la montre de son père, mort l’an dernier. Elle s’est arrêtée net quand son frère l’a remontée ; depuis, la couronne tourne dans le vide. Dans la famille, chacun a déjà son coupable.',
    },
    {
      kind: 'note',
      tone: 'fiction',
      title: 'Une enquête inventée',
      text: 'L’atelier, la famille Marchal, l’horlogerie Verdier, la montre et son histoire sont des inventions. Le mouvement, en revanche, est le Unitas 6497 documenté dans l’Atelier : ses pièces, les gestes demandés et les prescriptions viennent de sa documentation technique.',
    },
  ],
  chapters: [
    { id: 'comptoir', title: 'Chapitre 1 · Au comptoir' },
    { id: 'bureau', title: 'Chapitre 2 · Le bureau du père', startsWhen: { puzzle: 'rochet' } },
    { id: 'etabli', title: 'Chapitre 3 · L’établi', startsWhen: { puzzle: 'julien' } },
    { id: 'pieces', title: 'Chapitre 4 · Pièces et preuves', startsWhen: { all: [{ puzzle: 'desarmer' }, { puzzle: 'pas-gauche' }] } },
    { id: 'mesure', title: 'Chapitre 5 · La mesure', startsWhen: { all: [{ puzzle: 'bonne-piece' }, { puzzle: 'ticket' }] } },
    { id: 'bilan', title: 'Chapitre 6 · Le bilan', startsWhen: { puzzle: 'six-positions' } },
  ],
  locations: [
    {
      id: 'comptoir',
      name: 'Comptoir de l’atelier',
      caption: 'Atelier Fabre, aujourd’hui',
      nature: 'fiction',
      description: 'Le comptoir d’un atelier d’horlogerie indépendant, dans une ville de province : un tapis de comptoir, une loupe, le registre des réparations. L’atelier et sa patronne sont inventés.',
      map: { x: 18, y: 64 },
    },
    {
      id: 'bureau',
      name: 'Bureau de Robert Marchal',
      caption: 'Maison Marchal, à quelques rues',
      nature: 'fiction',
      description: 'Le bureau du père, resté tel qu’il l’a laissé : un secrétaire en bois, des livres, des photographies, une lampe. Tout y est inventé.',
      map: { x: 80, y: 46 },
      unlockedBy: { puzzle: 'rochet' },
      journey: 'Hélène Marchal vous emmène à pied jusqu’à la maison de son père, à quelques rues de l’atelier…',
    },
    {
      id: 'etabli',
      name: 'L’établi',
      caption: 'Atelier Fabre, l’établi',
      nature: 'fiction',
      description: 'Un établi haut, éclairé de lumière froide, avec ses tournevis, ses brucelles et un support de mouvement. C’est ici que la montre va être ouverte pour de bon.',
      map: { x: 18, y: 38 },
      unlockedBy: { puzzle: 'julien' },
      journey: 'Retour à l’atelier. Odile Fabre vous a dégagé une place à l’établi…',
    },
    {
      id: 'reserve',
      name: 'Réserve de pièces',
      caption: 'Atelier Fabre, la réserve',
      nature: 'fiction',
      description: 'Des rangées de tiroirs étiquetés : les fournitures de l’atelier, classées par calibre.',
      map: { x: 36, y: 64 },
      unlockedBy: { all: [{ puzzle: 'desarmer' }, { puzzle: 'pas-gauche' }] },
      journey: 'Le mouvement désarmé repose sous une cloche. Direction la réserve, au fond du couloir…',
    },
    {
      id: 'expertise',
      name: 'Salle d’expertise',
      caption: 'Atelier Fabre, la salle d’expertise',
      nature: 'fiction',
      description: 'Une pièce calme, une loupe binoculaire, les pièces déposées alignées sur un plateau. On y regarde avant de conclure.',
      map: { x: 36, y: 38 },
      unlockedBy: { all: [{ puzzle: 'desarmer' }, { puzzle: 'pas-gauche' }] },
      journey: 'Le plateau des pièces déposées sous le bras, vous passez dans la salle d’expertise…',
    },
    {
      id: 'labo',
      name: 'Laboratoire de mesure',
      caption: 'Atelier Fabre, le laboratoire',
      nature: 'fiction',
      description: 'Le chronocomparateur, son microphone et son support orientable. La montre remontée y est contrôlée position par position.',
      map: { x: 54, y: 51 },
      unlockedBy: { all: [{ puzzle: 'bonne-piece' }, { puzzle: 'ticket' }] },
      journey: 'Barillet neuf, mouvement nettoyé, huilé, remonté : la montre bat de nouveau. Reste à la mesurer…',
    },
  ],
  hotspots: [
    /* ---------- Comptoir ---------- */
    {
      id: 'vitrine-atelier',
      location: 'comptoir',
      label: 'Vitrine de l’atelier',
      nature: 'fiction',
      shape: rect(60, 200, 340, 700),
      examine: [
        { kind: 'p', text: 'Des montres révisées attendent leurs propriétaires, chacune avec son ticket. Une petite affiche : « Diagnostic avant tout devis. »' },
        { kind: 'note', tone: 'fiction', text: 'L’atelier et ses montres sont inventés.' },
      ],
    },
    {
      id: 'montre',
      location: 'comptoir',
      label: 'La montre du père',
      nature: 'fiction',
      shape: rect(600, 580, 760, 690),
      examine: [
        {
          kind: 'p',
          text: 'Une montre-bracelet de grand diamètre, fond vissé. Aucun tic-tac. Couronne tirée, les aiguilles tournent : la **mise à l’heure fonctionne**. Couronne repoussée, vous remontez… et elle tourne, tourne encore, **sans la moindre résistance**.',
        },
      ],
      effects: [{ giveClue: 'sans-resistance' }],
      puzzle: 'couronne',
    },
    {
      id: 'cle-fond',
      location: 'comptoir',
      label: 'Clé à fond et loupe',
      nature: 'reconstitution',
      shape: rect(780, 580, 920, 690),
      requires: { puzzle: 'couronne' },
      examine: [
        {
          kind: 'p',
          text: 'Avec l’accord de la cliente, vous dévissez le fond. Côté ponts, sur le pont de barillet, le grand **rochet** et son **cliquet**. Vous tournez la couronne : le rochet tourne, le cliquet claque dent après dent… mais rien ne se tend.',
        },
        { kind: 'note', tone: 'principe', text: 'Sur le 6497, le rochet et la roue de couronne sont portés par le pont de barillet, visibles fond ouvert.' },
      ],
      puzzle: 'rochet',
    },
    {
      id: 'fiche',
      location: 'comptoir',
      label: 'Fiche de réception',
      nature: 'fiction',
      shape: rect(960, 580, 1120, 690),
      examine: [{ kind: 'p', text: 'La fiche que vous venez de remplir avec Mme Marchal.' }],
      document: 'fiche-reception',
    },
    {
      id: 'pendule',
      location: 'comptoir',
      label: 'Pendule de l’atelier',
      nature: 'fiction',
      shape: rect(1180, 160, 1360, 360),
      examine: [{ kind: 'p', text: 'Une vieille pendule d’atelier, remise à l’heure chaque lundi sur le signal horaire. Odile dit qu’elle lui sert surtout à se rappeler qu’une montre se règle, elle ne se devine pas.' }],
    },
    {
      id: 'registre',
      location: 'comptoir',
      label: 'Registre des réparations',
      nature: 'fiction',
      shape: rect(1380, 560, 1540, 690),
      examine: [
        { kind: 'p', text: 'La dernière ligne, de la main d’Odile : « Marchal. Calibre 6497. Arrêt, remontage dans le vide. Devis après diagnostic. Ne rien promettre. »' },
      ],
    },

    /* ---------- Bureau du père ---------- */
    {
      id: 'livre',
      location: 'bureau',
      label: 'Un manuel d’horlogerie',
      nature: 'fiction',
      shape: rect(60, 200, 340, 700),
      examine: [
        {
          kind: 'p',
          text: 'Sur l’étagère, un vieux manuel d’horlogerie, marque-page au chapitre du ressort-moteur. Robert Marchal y a souligné trois passages.',
        },
        {
          kind: 'list',
          items: [
            'Jusqu’aux années 1960, le ressort cassé est la première cause de réparation : il casse par **fatigue du métal**, et souvent **en fin de remontage**, quand il est le plus serré autour de l’arbre.',
            'Les alliages modernes ont rendu la casse **rare**. À chaque révision, on contrôle pourtant le ressort et on le remplace s’il est fatigué.',
            'Le « **surremontage** » est un mythe : une montre est faite pour être remontée jusqu’au bout.',
          ],
        },
        { kind: 'note', tone: 'fiction', text: 'Le livre est inventé ; les faits soulignés sont documentés (voir les sources).' },
      ],
      effects: [{ giveClue: 'fin-remontage' }],
    },
    {
      id: 'carnet',
      location: 'bureau',
      label: 'Le carnet du père',
      nature: 'fiction',
      shape: rect(600, 580, 760, 690),
      examine: [{ kind: 'p', text: 'Un petit carnet à couverture de toile, où Robert Marchal notait tout ce qui touchait à sa montre.' }],
      document: 'carnet-pere',
      effects: [{ giveClue: 'port-quotidien' }],
    },
    {
      id: 'ticket',
      location: 'bureau',
      label: 'Le ticket Verdier',
      nature: 'fiction',
      shape: rect(800, 580, 940, 690),
      examine: [{ kind: 'p', text: 'Glissé dans le carnet, un ticket jauni de l’horlogerie Verdier, qui a fermé depuis.' }],
      document: 'ticket-verdier',
      effects: [{ giveClue: 'revision-verdier' }],
    },
    {
      id: 'photos',
      location: 'bureau',
      label: 'Photographies',
      nature: 'fiction',
      shape: rect(960, 180, 1140, 380),
      examine: [
        { kind: 'p', text: 'Robert Marchal à toutes les époques : au mariage d’Hélène, au jardin, à la pêche avec Julien. Toujours la même montre au poignet.' },
      ],
    },
    {
      id: 'tiroir',
      location: 'bureau',
      label: 'Tiroir du secrétaire',
      nature: 'fiction',
      shape: rect(380, 600, 540, 700),
      examine: [{ kind: 'p', text: 'Le tiroir où la montre a dormi ses dernières années : une peau de chamois, un écrin vide, un bracelet de rechange jamais monté.' }],
    },

    /* ---------- Établi ---------- */
    {
      id: 'poste-atelier',
      location: 'etabli',
      label: 'Poste d’entraînement',
      nature: 'fiction',
      shape: rect(60, 200, 340, 700),
      examine: [
        {
          kind: 'p',
          text: 'Un écran au bout de l’établi. Le cas d’atelier « **Montre arrêtée** » reproduit cette panne sur le 6497 : dans le module Atelier, vous pouvez refaire l’intervention complète, pièce à pièce, et en obtenir le bilan.',
        },
      ],
    },
    {
      id: 'mouvement',
      location: 'etabli',
      label: 'Le mouvement sur son support',
      nature: 'reconstitution',
      shape: rect(600, 560, 780, 690),
      examine: [
        { kind: 'p', text: 'Le mouvement sorti de sa boîte, posé côté ponts sur un support. Le pont de barillet, le rochet, le cliquet. Rien ne bouge… en apparence.' },
      ],
      puzzle: 'desarmer',
    },
    {
      id: 'roue-couronne',
      location: 'etabli',
      label: 'Roue de couronne et sa vis',
      nature: 'reconstitution',
      shape: rect(820, 580, 960, 690),
      requires: { puzzle: 'desarmer' },
      examine: [{ kind: 'p', text: 'La roue de couronne, à côté du rochet, tenue par une vis centrale. Pour déposer le pont de barillet, il faut d’abord l’ôter.' }],
      puzzle: 'pas-gauche',
    },
    {
      id: 'note',
      location: 'etabli',
      label: 'Note de travail épinglée',
      nature: 'historique',
      shape: rect(300, 180, 560, 420),
      examine: [{ kind: 'p', text: 'Odile épingle au-dessus de chaque établi les prescriptions du fabricant pour le calibre en cours.' }],
      document: 'note-eta',
    },
    {
      id: 'tournevis',
      location: 'etabli',
      label: 'Tournevis',
      nature: 'reconstitution',
      shape: rect(380, 600, 540, 700),
      examine: [{ kind: 'p', text: 'Une rangée de tournevis aux lames rectifiées, une largeur pour chaque fente. Une lame trop étroite abîme la tête de vis.' }],
    },

    /* ---------- Réserve ---------- */
    {
      id: 'tiroirs',
      location: 'reserve',
      label: 'Tiroirs de fournitures',
      nature: 'fiction',
      shape: rect(60, 200, 340, 700),
      examine: [{ kind: 'p', text: 'Des centaines de petits tiroirs, étiquetés par calibre et par numéro de pièce. Celui du 6497 contient ce qu’il faut… et quelques solutions de facilité.' }],
    },
    {
      id: 'barillets',
      location: 'reserve',
      label: 'Trois remplaçants',
      nature: 'fiction',
      shape: rect(600, 580, 760, 690),
      examine: [
        {
          kind: 'list',
          items: [
            'Un **barillet complet d’origine**, sous sachet scellé, livré prélubrifié.',
            'Un ressort « **adaptable** » de dimensions voisines, moins cher.',
            'Le ressort d’une **épave** de 6497, démontée il y a des années.',
          ],
        },
      ],
      puzzle: 'bonne-piece',
    },
    {
      id: 'epave',
      location: 'reserve',
      label: 'L’épave',
      nature: 'fiction',
      shape: rect(800, 580, 940, 690),
      examine: [{ kind: 'p', text: 'Un 6497 rouillé, récupéré dans un lot. Ses pièces ont l’air bonnes ; personne ne sait ce qu’elles ont vécu.' }],
    },
    {
      id: 'bon-commande',
      location: 'reserve',
      label: 'Bon de sortie',
      nature: 'fiction',
      shape: rect(960, 180, 1140, 380),
      examine: [{ kind: 'p', text: 'Toute pièce qui sort de la réserve est notée sur le bon de la réparation : le client saura ce qui a été remplacé, et par quoi.' }],
    },

    /* ---------- Salle d'expertise ---------- */
    {
      id: 'binoculaire',
      location: 'expertise',
      label: 'Loupe binoculaire',
      nature: 'reconstitution',
      shape: rect(600, 480, 800, 690),
      examine: [
        {
          kind: 'p',
          text: 'Sous la loupe, le ressort sorti du barillet. Il s’est rompu tout près de l’**œil** qui l’accroche à l’arbre ; la lame est d’une seule pièce pour le reste. Ni le rochet ni le cliquet ne portent de trace de forçage.',
        },
        { kind: 'note', tone: 'principe', text: 'Un ressort casse le plus souvent à son accroche sur l’arbre, là où les contraintes de flexion sont les plus fortes.' },
      ],
      effects: [{ giveClue: 'cassure-oeil' }],
    },
    {
      id: 'plateau',
      location: 'expertise',
      label: 'Les pièces déposées',
      nature: 'reconstitution',
      shape: rect(820, 580, 1000, 690),
      examine: [
        {
          kind: 'p',
          text: 'Les pièces alignées dans l’ordre de dépose, comparées une à une à la nomenclature du 6497 : formes, dimensions, les 17 rubis. Tout correspond. Seul le ressort-moteur est hors d’usage.',
        },
      ],
      effects: [{ giveClue: 'pieces-conformes' }],
    },
    {
      id: 'dossier',
      location: 'expertise',
      label: 'Le dossier de la montre',
      nature: 'fiction',
      shape: rect(380, 600, 540, 700),
      examine: [{ kind: 'p', text: 'Vous rassemblez ce que vous savez : le ticket Verdier, le carnet du père, vos constats sous la loupe.' }],
      puzzle: 'ticket',
    },
    {
      id: 'huiles',
      location: 'expertise',
      label: 'Armoire des huiles',
      nature: 'reconstitution',
      shape: rect(1300, 300, 1540, 760),
      examine: [{ kind: 'p', text: 'Huiles fines, huiles épaisses, graisses : chaque flacon a sa place et sa date d’ouverture. Le barillet neuf, lui, arrivera déjà lubrifié.' }],
    },

    /* ---------- Laboratoire ---------- */
    {
      id: 'chronocomparateur',
      location: 'labo',
      label: 'Chronocomparateur',
      nature: 'reconstitution',
      shape: rect(560, 480, 800, 690),
      examine: [{ kind: 'p', text: 'L’appareil écoute les battements et trace la marche. Une ligne bien droite : la montre bat régulièrement.' }],
      puzzle: 'six-positions',
    },
    {
      id: 'support',
      location: 'labo',
      label: 'Support orientable',
      nature: 'reconstitution',
      shape: rect(820, 580, 960, 690),
      examine: [
        { kind: 'p', text: 'Le microphone tient la montre dans six positions : cadran en haut (CH), cadran en bas (CB), couronne en haut (PH), en bas (PB), à gauche (PG), à droite (PD).' },
      ],
    },
    {
      id: 'releve',
      location: 'labo',
      label: 'Relevé imprimé',
      nature: 'fiction',
      shape: rect(300, 180, 560, 420),
      examine: [{ kind: 'p', text: 'Le relevé des six positions, sorti de l’imprimante.' }],
      document: 'releve-positions',
    },
    {
      id: 'balancier',
      location: 'labo',
      label: 'Le balancier qui bat',
      nature: 'reconstitution',
      shape: rect(1240, 300, 1500, 700),
      examine: [{ kind: 'p', text: 'Fond ouvert sous la loupe, le balancier va et vient : 18 000 alternances par heure, cinq par seconde. La montre de Robert Marchal est repartie.' }],
    },
  ],
  characters: [
    {
      id: 'helene',
      name: 'Hélène Marchal',
      role: 'Cliente ; elle apporte la montre de son père.',
      nature: 'fiction',
      personality: 'Directe, très attachée à la montre, méfiante envers les horlogers.',
      location: 'comptoir',
      figure: rect(380, 380, 560, 905),
      topics: [
        {
          id: 'montre',
          label: 'La montre de son père',
          lines: [
            { speaker: 'helene', mood: 'contrarie', text: 'C’était la montre de mon père. Elle s’est arrêtée d’un coup, et maintenant la couronne tourne sans fin.' },
            { speaker: 'helene', mood: 'pensif', text: 'Elle a été « révisée » chez Verdier, il y a vingt ans. Je me demande ce qu’ils ont mis dedans.' },
          ],
          effects: [{ giveClue: 'soupcon-verdier' }],
        },
        {
          id: 'julien',
          label: 'Son frère',
          requires: { talked: 'helene:montre' },
          lines: [
            { speaker: 'helene', text: 'C’est Julien qui l’a remontée. Il s’en veut terriblement, il ne dort plus.' },
            { speaker: 'helene', mood: 'pensif', text: 'Il est à la maison de papa, à quelques rues. Tous les papiers de la montre y sont encore.' },
          ],
        },
        {
          id: 'bilan',
          label: 'Le bilan',
          requires: { puzzle: 'six-positions' },
          lines: [
            { speaker: 'helene', mood: 'pensif', text: 'Julien est venu avec moi, il attend dehors. Alors ? Qu’est-ce qui s’est passé, vraiment ?' },
            { speaker: 'helene', text: 'Et dites-moi aussi si vous avez dû toucher à autre chose.' },
          ],
          puzzle: 'bilan',
        },
      ],
      reactions: [
        {
          clue: 'aucune-substitution',
          lines: [{ speaker: 'helene', mood: 'pensif', text: 'Donc Verdier n’a rien fait de mal ?… Bon. J’aurais préféré un coupable, je crois.' }],
        },
        {
          clue: 'usage-normal',
          lines: [{ speaker: 'helene', mood: 'sourire', text: 'Il faudra le lui dire vous-même. Moi, il ne me croira pas.' }],
        },
        {
          clue: 'barillet-origine',
          lines: [{ speaker: 'helene', mood: 'surpris', text: 'Une pièce d’origine ? Tant mieux. Je ne voulais pas d’une montre « à peu près ».' }],
        },
      ],
      noReaction: [{ speaker: 'helene', mood: 'pensif', text: 'Je ne comprends pas ce que vous voulez me montrer.' }],
    },
    {
      id: 'julien',
      name: 'Julien Marchal',
      role: 'Frère d’Hélène ; il a remonté la montre.',
      nature: 'fiction',
      personality: 'Gêné, sincère ; persuadé d’être coupable.',
      location: 'bureau',
      figure: rect(1160, 380, 1340, 905),
      topics: [
        {
          id: 'jour',
          label: 'Ce jour-là',
          lines: [
            { speaker: 'julien', mood: 'contrarie', text: 'Je l’ai remontée comme papa, jusqu’à ce que ça bloque. Et puis un petit **clac**. Depuis, plus rien.' },
            { speaker: 'julien', mood: 'pensif', text: 'Je l’ai cassée, c’est ça ?' },
          ],
          effects: [{ giveClue: 'clac' }],
        },
        {
          id: 'papa',
          label: 'Leur père et sa montre',
          requires: { talked: 'julien:jour' },
          lines: [
            { speaker: 'julien', mood: 'sourire', text: 'Chaque matin, au lever, il la remontait avant même son café. Il disait qu’elle était « réglée comme lui ».' },
            { speaker: 'julien', text: 'Tout est dans son carnet, sur le secrétaire. Il notait tout.' },
          ],
        },
        {
          id: 'coupable',
          label: 'Est-ce sa faute ?',
          requires: { all: [{ talked: 'julien:jour' }, { clue: 'fin-remontage' }, { clue: 'port-quotidien' }] },
          lines: [
            { speaker: 'vous', text: 'Avant de répondre, reprenons ce que vous avez fait, et ce que dit la documentation.' },
            { speaker: 'julien', mood: 'pensif', text: 'Allez-y. Je préfère savoir.' },
          ],
          puzzle: 'julien',
        },
      ],
      reactions: [
        {
          clue: 'fin-remontage',
          lines: [{ speaker: 'julien', mood: 'surpris', text: 'Ça arrive en fin de remontage… à n’importe qui ? Alors ce ne serait pas moi ?' }],
        },
        {
          clue: 'usage-normal',
          lines: [
            { speaker: 'julien', mood: 'surpris', text: 'Le geste normal… J’ai fait exactement ce qu’il faisait tous les matins.' },
            { speaker: 'julien', mood: 'sourire', text: 'Merci. Vraiment.' },
          ],
        },
        {
          clue: 'revision-verdier',
          lines: [{ speaker: 'julien', mood: 'pensif', text: 'Hélène est sûre que Verdier a triché. Papa, lui, était content d’eux.' }],
        },
      ],
      noReaction: [{ speaker: 'julien', mood: 'pensif', text: 'Je ne sais pas… Je n’y connais rien, moi.' }],
    },
    {
      id: 'odile',
      name: 'Odile Fabre',
      role: 'Horlogère, patronne de l’atelier.',
      nature: 'fiction',
      personality: 'Rigoureuse et bienveillante ; ne tolère pas l’approximation.',
      location: 'etabli',
      figure: rect(1160, 380, 1340, 905),
      topics: [
        {
          id: 'methode',
          label: 'La méthode',
          lines: [
            { speaker: 'odile', text: 'On n’ouvre pas une montre pour chercher, on l’ouvre pour vérifier ce qu’on soupçonne.' },
            { speaker: 'odile', mood: 'contrarie', text: 'Et on ne dit jamais à un client qui est coupable avant d’en avoir la preuve. Ni pour lui, ni contre lui.' },
          ],
          effects: [{ giveClue: 'methode' }],
        },
        {
          id: 'pieces',
          label: 'Quelle pièce mettre ?',
          requires: { all: [{ puzzle: 'desarmer' }, { puzzle: 'pas-gauche' }] },
          lines: [
            { speaker: 'odile', mood: 'pensif', text: 'La réserve est au fond. Tu y trouveras plusieurs solutions ; une seule que je signerai.' },
            { speaker: 'odile', text: 'Et passe par la salle d’expertise : avant de rendre la montre, je veux savoir si quelqu’un y a touché.' },
          ],
        },
      ],
      reactions: [
        {
          clue: 'clac',
          lines: [{ speaker: 'odile', mood: 'pensif', text: 'Un clac en fin de remontage… C’est le bruit classique d’un ressort qui cède. Reste à le voir de nos yeux.' }],
        },
        {
          clue: 'soupcon-verdier',
          lines: [{ speaker: 'odile', mood: 'contrarie', text: 'Verdier ? Ils travaillaient proprement. Mais je ne défends personne sans preuve, eux non plus.' }],
        },
        {
          clue: 'pieces-conformes',
          lines: [{ speaker: 'odile', mood: 'sourire', text: 'Tout est conforme ? Alors tu sais ce que tu diras à Mme Marchal.' }],
        },
      ],
      noReaction: [{ speaker: 'odile', mood: 'pensif', text: 'Je ne vois pas ce que cela change au diagnostic.' }],
    },
  ],
  clues: [
    { id: 'sans-resistance', title: 'Un remontage dans le vide', text: 'La couronne tourne sans fin et sans résistance ; la mise à l’heure fonctionne. La montre ne fait aucun tic-tac.', nature: 'fiction', tags: ['symptome'] },
    { id: 'soupcon-verdier', title: 'Le soupçon d’Hélène', text: 'Hélène Marchal soupçonne l’horlogerie Verdier, qui a révisé la montre il y a vingt ans, d’avoir remplacé des pièces d’origine.', nature: 'fiction', tags: ['question'] },
    {
      id: 'organe-moteur',
      title: 'Rien ne se charge',
      text: 'Un remontage sans résistance signifie que rien ne se tend : l’organe moteur, le ressort de barillet, est le premier suspect.',
      nature: 'reconstitution',
      tags: ['localisation'],
    },
    {
      id: 'panne-barillet',
      title: 'La panne est dans le barillet',
      text: 'Le rochet tourne : couronne, tige, roues de remontage et rochet transmettent le mouvement. Après le rochet, il ne reste que l’arbre et le ressort : c’est le ressort qui ne s’arme pas.',
      nature: 'reconstitution',
      tags: ['localisation'],
    },
    { id: 'clac', title: '« Un petit clac »', text: 'Julien a remonté la montre jusqu’à la butée, comme son père, puis a entendu un petit clac. Depuis, plus rien.', nature: 'fiction', tags: ['origine'] },
    {
      id: 'port-quotidien',
      title: 'Vingt ans au poignet',
      text: 'D’après son carnet, Robert Marchal a porté et remonté sa montre chaque matin de 1999 à 2019, puis l’a rangée dans un tiroir.',
      nature: 'fiction',
      tags: ['usage'],
    },
    {
      id: 'revision-verdier',
      title: 'La révision Verdier',
      text: 'Mars 2006 : révision complète chez Verdier (démontage, nettoyage, huilage, réglage). Ressort-moteur contrôlé et conservé. Aucune pièce remplacée.',
      nature: 'fiction',
      tags: ['historique-montre'],
    },
    {
      id: 'fin-remontage',
      title: 'Quand un ressort casse',
      text: 'Un ressort-moteur casse par fatigue du métal, souvent en fin de remontage, quand il est le plus serré autour de l’arbre. Les alliages modernes ont rendu la casse rare, non impossible. Le « surremontage » est un mythe : une montre est faite pour être remontée jusqu’au bout.',
      nature: 'historique',
      tags: ['origine'],
      src: [2],
    },
    {
      id: 'usage-normal',
      title: 'Le geste normal',
      text: 'Remonter une montre à remontage manuel jusqu’à la butée est l’usage prévu. Le ressort, fatigué, a cédé au moment où il était le plus tendu : la rupture révèle une usure, elle n’est pas une faute de Julien.',
      nature: 'reconstitution',
      tags: ['origine'],
      src: [2],
    },
    { id: 'methode', title: 'Observer, supposer, vérifier', text: 'On ouvre une montre pour vérifier ce qu’on soupçonne, et on ne désigne aucun coupable sans preuve.', nature: 'fiction', tags: ['methode'] },
    {
      id: 'desarmer',
      title: 'Désarmer d’abord',
      text: 'Un ressort cassé peut garder de la tension sur la partie encore accrochée. Avant de déposer une pièce du rouage, on désarme en retenant le cliquet.',
      nature: 'reconstitution',
      tags: ['methode'],
    },
    {
      id: 'pas-gauche',
      title: 'Le pas à gauche',
      text: 'La vis de la roue de couronne du 6497 a un pas à gauche : elle se dévisse dans le sens des aiguilles d’une montre.',
      nature: 'historique',
      tags: ['methode'],
      src: [0],
    },
    {
      id: 'barillet-origine',
      title: 'Un barillet d’origine',
      text: 'La documentation du 6497-2 prescrit de ne pas laver le barillet : défectueux, il se remplace par une fourniture d’origine, livrée prélubrifiée.',
      nature: 'historique',
      tags: ['prescription'],
      src: [1],
    },
    {
      id: 'cassure-oeil',
      title: 'Cassé à l’œil',
      text: 'Le ressort s’est rompu près de l’œil qui l’accroche à l’arbre, là où la flexion est la plus forte. Aucune trace de forçage sur le rochet ni sur le cliquet.',
      nature: 'fiction',
      tags: ['origine'],
      src: [2],
    },
    {
      id: 'pieces-conformes',
      title: 'Toutes les pièces conformes',
      text: 'Sous la loupe binoculaire, toutes les pièces correspondent à la nomenclature du 6497. Seul le ressort-moteur est hors d’usage.',
      nature: 'fiction',
      tags: ['origine'],
    },
    {
      id: 'aucune-substitution',
      title: 'Aucune pièce substituée',
      text: 'Pièces conformes, ressort contrôlé et conservé en 2006, treize ans de port quotidien ensuite : rien n’indique de substitution. La panne est celle d’un ressort fatigué.',
      nature: 'fiction',
      tags: ['origine'],
    },
    {
      id: 'six-positions',
      title: 'Contrôlée en six positions',
      text: 'Après intervention : marche moyenne +2 s/j, écart de 8 s entre positions. L’objectif de l’atelier (moyenne entre 0 et +10 s/j, écart d’au plus 10 s) est atteint.',
      nature: 'fiction',
      tags: ['controle'],
    },
  ],
  hypotheses: [
    {
      id: 'panne',
      question: 'Où est la panne ?',
      openedBy: { clue: 'sans-resistance' },
      resolvedBy: { puzzle: 'rochet' },
      answer: 'Dans le barillet : la transmission du remontage fonctionne jusqu’au rochet, c’est le ressort qui ne s’arme plus.',
    },
    {
      id: 'julien',
      question: 'Julien a-t-il cassé la montre ?',
      openedBy: { talked: 'julien:jour' },
      resolvedBy: { puzzle: 'julien' },
      answer: 'Non. Il a fait le geste normal ; un ressort fatigué cède volontiers quand il est le plus tendu, en fin de remontage.',
    },
    {
      id: 'verdier',
      question: 'L’horlogerie Verdier a-t-elle remplacé des pièces ?',
      openedBy: { clue: 'soupcon-verdier' },
      resolvedBy: { puzzle: 'ticket' },
      answer: 'Rien ne l’indique : toutes les pièces sont conformes et le ressort, contrôlé en 2006, a ensuite servi treize ans.',
    },
    {
      id: 'fiable',
      question: 'La montre est-elle de nouveau fiable ?',
      openedBy: { puzzle: 'bonne-piece' },
      resolvedBy: { puzzle: 'six-positions' },
      answer: 'Oui : marche moyenne +2 s/j et écart de 8 s entre positions, dans l’objectif fixé par l’atelier.',
    },
  ],
  puzzles: [
    {
      id: 'couronne',
      number: 1,
      title: 'La couronne folle',
      difficulty: 1,
      category: 'Déduction',
      nature: 'fiction',
      location: 'comptoir',
      context: 'Avant d’ouvrir quoi que ce soit, Odile veut votre premier soupçon.',
      statement: [{ kind: 'p', text: 'La couronne tourne sans fin et sans résistance ; la mise à l’heure fonctionne. Quel organe soupçonner en premier ?' }],
      spec: {
        kind: 'choice',
        choices: ['Le balancier et son spiral, qui règlent la marche', 'Le ressort de barillet, qui fournit l’énergie', 'La minuterie, qui mène les aiguilles', 'L’échappement, qui distribue l’énergie'],
        answer: 1,
        remarks: {
          0: 'Un balancier arrêté n’empêche pas de sentir le ressort se tendre.',
          2: 'La mise à l’heure fonctionne : la minuterie n’est pas en cause.',
          3: 'Un échappement bloqué arrête la montre, mais le remontage résisterait toujours.',
        },
      },
      explanation: [
        { kind: 'p', text: 'Remonter, c’est tendre le ressort, et c’est lui qui oppose une résistance croissante. Si rien ne résiste, **rien ne se charge** : c’est l’organe moteur qu’on soupçonne d’abord.' },
      ],
      hints: ['Que fait normalement le remontage ?', 'Qu’est-ce qui oppose une résistance quand on remonte ?', 'Le ressort s’arme-t-il encore ?'],
      effects: [{ giveClue: 'organe-moteur' }],
    },
    {
      id: 'rochet',
      number: 2,
      title: 'Le rochet',
      difficulty: 1,
      category: 'Diagnostic',
      nature: 'reconstitution',
      location: 'comptoir',
      requires: { puzzle: 'couronne' },
      context: 'Le fond est ouvert. Il s’agit de savoir jusqu’où le remontage arrive.',
      statement: [
        { kind: 'p', text: 'Le chemin du remontage : **couronne → roues de remontage → rochet → ressort**, enfermé dans le barillet.' },
        { kind: 'p', text: 'Vous tournez la couronne : le **rochet tourne**, mais rien ne résiste. Où est la panne ?' },
      ],
      spec: {
        kind: 'choice',
        choices: ['Dans l’échappement, qui est bloqué.', 'Dans le spiral, qui est aimanté.', 'Dans le barillet : le ressort ne s’arme plus.', 'Dans les roues de remontage.'],
        answer: 2,
        remarks: {
          0: 'Le ressort résisterait quand même au remontage.',
          1: 'Un spiral aimanté fait avancer la montre ; il ne change rien au remontage.',
          3: 'Si le rochet tourne, c’est que ces roues font leur travail.',
        },
      },
      explanation: [
        {
          kind: 'p',
          text: 'Le rochet est solidaire de l’arbre de barillet. S’il tourne, la couronne, la tige, les roues de remontage et le rochet font leur travail. Il ne reste que le **ressort**. Un échappement bloqué ou un spiral aimanté arrêteraient la montre, mais le ressort résisterait toujours au remontage.',
        },
      ],
      hints: ['Suivez le chemin, de la couronne au ressort.', 'Jusqu’où le mouvement arrive-t-il ?', 'Après le rochet, il ne reste que le ressort.'],
      effects: [{ giveClue: 'panne-barillet' }],
    },
    {
      id: 'julien',
      number: 3,
      title: 'Julien',
      difficulty: 1,
      category: 'Confrontation',
      nature: 'fiction',
      location: 'bureau',
      requires: { all: [{ talked: 'julien:jour' }, { clue: 'fin-remontage' }, { clue: 'port-quotidien' }] },
      context: 'Julien se croit coupable. Le carnet de son père et le manuel souligné permettent de lui répondre.',
      statement: [
        { kind: 'p', text: 'Julien a remonté la montre **jusqu’à ce que la couronne bloque**, comme son père chaque matin pendant vingt ans. Puis il a entendu un « clac ».' },
        { kind: 'p', text: 'Qu’a-t-il fait ?' },
      ],
      spec: {
        kind: 'choice',
        choices: ['Une erreur : il a trop remonté la montre.', 'Rien : c’est Verdier qui l’avait abîmée.', 'Le geste normal, au moment où un ressort fatigué a cédé.'],
        answer: 2,
        remarks: {
          0: 'Une montre à remontage manuel est faite pour être remontée jusqu’au bout. Relisez le manuel.',
          1: 'Aucune pièce du dossier ne le montre.',
        },
      },
      explanation: [
        {
          kind: 'p',
          text: 'Remonter jusqu’à la butée est le geste prévu : le « surremontage » est un mythe. Un ressort fatigué cède volontiers quand il est **le plus tendu**, c’est-à-dire en fin de remontage. La rupture révèle une usure ; elle n’est pas causée par une faute.',
        },
        { kind: 'note', tone: 'attention', text: 'Forcer la couronne au-delà de la butée reste à proscrire. Julien, lui, s’est arrêté quand ça bloquait.' },
      ],
      hints: ['Que fait-on, normalement, avec une montre à remontage manuel ?', 'Quand un ressort est-il le plus tendu ?', 'Le carnet dit que son père la remontait chaque matin de la même façon.'],
      effects: [{ giveClue: 'usage-normal' }],
      refs: ['clac', 'fin-remontage', 'port-quotidien'],
    },
    {
      id: 'desarmer',
      number: 4,
      title: 'Désarmer d’abord',
      difficulty: 1,
      category: 'Méthode',
      nature: 'reconstitution',
      location: 'etabli',
      requires: { talked: 'odile:methode' },
      context: 'Le mouvement est sur son support. Odile vous regarde, les bras croisés.',
      statement: [{ kind: 'p', text: 'Avant de déposer une pièce du rouage, **même si le ressort semble cassé**, que faut-il faire ?' }],
      spec: {
        kind: 'choice',
        choices: ['Désarmer le ressort en retenant le cliquet, par précaution.', 'Rien : un ressort cassé n’a plus de tension.', 'Huiler le barillet.', 'Démagnétiser le mouvement.'],
        answer: 0,
        remarks: {
          1: 'En êtes-vous sûr ? Un morceau encore accroché peut rester tendu.',
          2: 'On huile au remontage, jamais avant de démonter.',
          3: 'Utile parfois, mais cela ne protège pas du ressort.',
        },
      },
      explanation: [
        { kind: 'p', text: 'Un ressort cassé peut garder de la tension sur la partie encore accrochée à l’arbre. On ne présume pas de son état : on désarme toujours, couronne retenue, en dégageant le cliquet.' },
        { kind: 'note', tone: 'attention', text: 'Dans l’Atelier, déposer le cliquet ressort armé libère brutalement le rochet et abîme le ressort de cliquet.' },
      ],
      hints: ['Un ressort cassé est-il forcément détendu ?', 'Que retient le cliquet ?', 'On ne présume pas : on vérifie.'],
      effects: [{ giveClue: 'desarmer' }],
    },
    {
      id: 'pas-gauche',
      number: 5,
      title: 'Le pas à gauche',
      difficulty: 1,
      category: 'Méthode',
      nature: 'historique',
      location: 'etabli',
      requires: { puzzle: 'desarmer' },
      context: 'Pour déposer le pont de barillet, il faut d’abord ôter la roue de couronne.',
      statement: [
        { kind: 'p', text: 'La note de travail d’Odile dit : « roue de couronne : **pas à gauche** ». C’est l’inverse d’une vis ordinaire.' },
        { kind: 'p', text: 'Dans quel sens faut-il la tourner pour la **dévisser** ?' },
      ],
      spec: {
        kind: 'choice',
        choices: ['Dans le sens inverse des aiguilles d’une montre.', 'Dans le sens des aiguilles d’une montre.'],
        answer: 1,
        remarks: { 0: 'C’est le sens d’une vis ordinaire. Celle-ci est à l’envers.' },
      },
      explanation: [
        { kind: 'p', text: 'Elle a un **pas à gauche** : elle se dévisse dans le sens des aiguilles d’une montre (CT 6497-1). La forcer dans l’autre sens, c’est la serrer davantage et risquer d’arracher sa tête.' },
      ],
      hints: ['Dans quel sens dévisse-t-on une vis ordinaire ?', 'Une vis ordinaire se dévisse dans le sens inverse des aiguilles.', 'Pas à gauche : faites le contraire.'],
      effects: [{ giveClue: 'pas-gauche' }],
    },
    {
      id: 'bonne-piece',
      number: 6,
      title: 'La bonne pièce',
      difficulty: 1,
      category: 'Choix de fourniture',
      nature: 'historique',
      location: 'reserve',
      context: 'Trois remplaçants possibles pour le ressort cassé. Odile n’en signera qu’un.',
      statement: [
        { kind: 'p', text: 'La note de travail cite la documentation du fabricant : **ne pas laver le barillet**.' },
        { kind: 'p', text: 'Que mettre à la place du ressort cassé ?' },
      ],
      spec: {
        kind: 'choice',
        choices: ['Un ressort presque pareil, dans le barillet lavé.', 'Un barillet complet d’origine, déjà lubrifié.', 'Le ressort d’une vieille montre, nettoyé et huilé.'],
        answer: 1,
        remarks: { 0: 'Relisez la note : le barillet ne se lave pas.', 2: 'Un ressort usagé peut être aussi fatigué que celui qui vient de casser.' },
      },
      explanation: [
        { kind: 'p', text: 'La documentation du 6497-2 prescrit de **ne pas laver** le barillet : défectueux, il se remplace par une fourniture d’origine, livrée prélubrifiée. Un ressort adaptable ou d’occasion laisse un doute que le bilan ne pourrait pas lever.' },
        { kind: 'note', tone: 'attention', text: 'Dans l’Atelier, un barillet lavé perd sa lubrification : l’amplitude en souffre.' },
      ],
      hints: ['Que dit la note de travail sur le lavage du barillet ?', 'Que veut dire « fourniture d’origine » ?', 'Prélubrifié : on ne le lave pas.'],
      effects: [{ giveClue: 'barillet-origine' }],
    },
    {
      id: 'ticket',
      number: 7,
      title: 'Le ticket Verdier',
      difficulty: 2,
      category: 'Comparaison de documents',
      nature: 'fiction',
      location: 'expertise',
      requires: { all: [{ clue: 'pieces-conformes' }, { clue: 'cassure-oeil' }, { clue: 'revision-verdier' }] },
      context: 'Hélène accuse Verdier. Vous avez maintenant de quoi lui répondre.',
      statement: [
        {
          kind: 'facts',
          items: [
            { term: 'Ticket Verdier, 2006', text: 'ressort contrôlé et **conservé** ; aucune pièce remplacée' },
            { term: 'Carnet du père', text: 'montre portée et remontée **chaque matin** jusqu’en 2019' },
            { term: 'Votre inspection', text: 'toutes les pièces sont **conformes** ; seul le ressort est cassé' },
          ],
        },
        { kind: 'p', text: 'Verdier a-t-il remplacé des pièces d’origine ?' },
      ],
      spec: {
        kind: 'choice',
        choices: ['Rien ne l’indique : le ressort a cédé par fatigue.', 'Oui : il a posé un ressort de moindre qualité.', 'On ne peut pas savoir : la montre n’a jamais été révisée.'],
        answer: 0,
        remarks: { 1: 'Le ticket dit que le ressort a été conservé, et toutes les pièces sont conformes.', 2: 'Le ticket de 2006 prouve qu’elle l’a été.' },
      },
      explanation: [
        {
          kind: 'p',
          text: 'Les pièces sont conformes ; le ressort conservé en 2006 a ensuite servi treize ans, chaque matin ; il a cédé là où un ressort cède d’ordinaire. **Une accusation demande une preuve** : ici, il n’y en a aucune.',
        },
        { kind: 'note', tone: 'principe', text: 'Contrôler un ressort et le garder s’il n’est pas fatigué est une pratique de révision normale.' },
      ],
      hints: ['Qu’a montré l’inspection ?', 'Combien d’années de port après la révision ?', 'Une accusation demande une preuve.'],
      effects: [{ giveClue: 'aucune-substitution' }],
    },
    {
      id: 'six-positions',
      number: 8,
      title: 'Six positions',
      difficulty: 2,
      category: 'Lecture de données',
      nature: 'fiction',
      location: 'labo',
      context: 'La montre bat de nouveau. Avant de la rendre, l’atelier la contrôle dans six positions. Données construites.',
      statement: [
        { kind: 'p', text: 'Avance de la montre dans six positions, en secondes par jour : **+4, +6, −2, +1, 0, +3**. Le total fait **12**.' },
        {
          kind: 'p',
          text: 'L’atelier s’est fixé deux objectifs (un choix de l’atelier, pas une norme) : une **moyenne** entre 0 et +10, et au plus **10 secondes** entre la plus petite valeur et la plus grande.',
        },
        { kind: 'p', text: 'Que concluez-vous ?' },
      ],
      spec: {
        kind: 'choice',
        choices: ['Moyenne +12 : objectif manqué.', 'Moyenne +2, écart 8 : objectif atteint.', 'Moyenne +2, écart 6 : objectif atteint.', 'Moyenne +2, écart 8 : objectif manqué.'],
        answer: 1,
        remarks: {
          0: '12 est le total. Pour la moyenne, divisez-le par le nombre de positions.',
          2: 'La plus petite valeur n’est pas 0 : il y a un −2.',
          3: 'Le calcul est bon. Comparez-le encore une fois aux deux objectifs.',
        },
      },
      explanation: [
        { kind: 'formula', expr: '(4 + 6 − 2 + 1 + 0 + 3) ÷ 6 = 12 ÷ 6 = +2 s/j', where: ['écart : +6 − (−2) = 8 s'] },
        { kind: 'p', text: 'La somme des six marches n’est pas la marche de la montre : c’est leur **moyenne** qui compte. L’écart se mesure entre la plus petite et la plus grande valeur.' },
        { kind: 'note', tone: 'pedagogique', text: 'Valeurs construites pour l’exercice. Le chronocomparateur de l’Atelier, plus simple, ne fait varier que l’amplitude selon la position.' },
      ],
      hints: ['La moyenne, c’est le total divisé par le nombre de positions : 12 ÷ 6.', 'La plus petite valeur est −2, la plus grande +6.', 'De −2 à +6, il y a 8 secondes.'],
      effects: [{ giveClue: 'six-positions' }],
    },
    {
      id: 'bilan',
      number: 9,
      title: 'Le bilan',
      difficulty: 2,
      category: 'Présentation de preuves',
      nature: 'fiction',
      location: 'comptoir',
      requires: { talked: 'helene:bilan' },
      context: 'Hélène et Julien attendent. Chacun avait son coupable.',
      statement: [{ kind: 'p', text: 'Choisissez votre conclusion, puis **un indice de votre carnet pour répondre à chacune des trois questions**.' }],
      spec: {
        kind: 'evidence',
        recommendations: [
          {
            id: 'juste',
            label: 'Un ressort fatigué a cédé : ni Julien ni Verdier n’y sont pour rien. Le barillet a été remplacé selon la règle du fabricant, et la montre contrôlée.',
            outcome: 'juste',
            explanation: 'C’est ce qu’établissent vos pièces : l’origine de la panne, la règle suivie et le contrôle final, sans accuser personne.',
          },
          {
            id: 'change',
            label: 'Le ressort était cassé ; il a été changé.',
            outcome: 'partielle',
            explanation: 'C’est exact, mais cela ne répond ni à Julien, ni au soupçon contre Verdier, ni à la fiabilité de la montre.',
          },
          {
            id: 'julien',
            label: 'Julien a trop remonté la montre.',
            outcome: 'erronee',
            explanation: 'Remonter jusqu’à la butée est l’usage normal ; le « surremontage » est un mythe.',
          },
          {
            id: 'verdier',
            label: 'Verdier a remplacé le ressort par une pièce de moindre qualité.',
            outcome: 'erronee',
            explanation: 'Le ticket indique un ressort conservé, et toutes les pièces sont conformes : aucune preuve ne soutient cette accusation.',
          },
        ],
        questions: ['D’où vient la panne ?', 'Quelle règle a-t-on suivie pour réparer ?', 'Comment sait-on que la montre est fiable ?'],
        requiredTags: [['origine'], ['prescription'], ['controle']],
        count: 3,
        reference: { recommendation: 'juste', clues: ['usage-normal', 'barillet-origine', 'six-positions'] },
      },
      explanation: [
        {
          kind: 'p',
          text: 'Un bon diagnostic distingue ce qui était déjà là (le ressort fatigué), ce qui relève de l’usure (vingt ans de remontages quotidiens) et ce qui aurait pu être abîmé à l’atelier (rien). Il **ne désigne pas de coupable sans preuve**.',
        },
        { kind: 'note', tone: 'pedagogique', text: 'Plusieurs combinaisons d’indices sont justes : il suffit d’en choisir un sur l’origine, un sur la prescription, un sur le contrôle.' },
      ],
      hints: ['Qui soupçonnait-on, et qu’en reste-t-il ?', 'Qu’a prescrit la documentation ?', 'Comment savez-vous que la montre est de nouveau fiable ?'],
    },
  ],
  documents: [
    ...MONTRE_ARRETEE.documents,
    {
      id: 'carnet-pere',
      title: 'Le carnet de Robert Marchal',
      nature: 'fiction',
      description: 'Notes du père sur sa montre. Document inventé.',
      content: [
        {
          kind: 'facts',
          items: [
            { term: 'Juin 1999', text: '« Achetée pour mes cinquante ans. Je la remonterai chaque matin, au lever. »' },
            { term: 'Mars 2006', text: '« Révision chez Verdier. Rien à changer, m’ont-ils dit. Ticket ci-joint. »' },
            { term: 'Chaque matin', text: '« Remontée jusqu’à ce que ça bloque, comme toujours. »' },
            { term: 'Septembre 2019', text: '« Je ne la porte plus. Rangée dans le tiroir du secrétaire. »' },
          ],
        },
        { kind: 'note', tone: 'fiction', text: 'Document inventé pour l’enquête.' },
      ],
    },
    {
      id: 'ticket-verdier',
      title: 'Ticket de l’horlogerie Verdier',
      nature: 'fiction',
      description: 'Ticket de réparation de mars 2006. Document inventé ; l’horlogerie Verdier n’a jamais existé.',
      content: [
        {
          kind: 'facts',
          items: [
            { term: 'Date', text: 'Mars 2006.' },
            { term: 'Travaux', text: 'Révision complète : démontage, nettoyage, huilage, réglage.' },
            { term: 'Ressort-moteur', text: 'Contrôlé, conservé.' },
            { term: 'Pièces remplacées', text: 'Aucune.' },
          ],
        },
        { kind: 'note', tone: 'fiction', text: 'Document inventé pour l’enquête.' },
      ],
    },
    {
      id: 'releve-positions',
      title: 'Relevé du chronocomparateur',
      nature: 'fiction',
      description: 'Contrôle en six positions après intervention. Données construites.',
      content: [
        {
          kind: 'facts',
          items: [
            { term: 'CH (cadran en haut)', text: '+4 s/j' },
            { term: 'CB (cadran en bas)', text: '+6 s/j' },
            { term: 'PH (couronne en haut)', text: '−2 s/j' },
            { term: 'PB (couronne en bas)', text: '+1 s/j' },
            { term: 'PG (couronne à gauche)', text: '0 s/j' },
            { term: 'PD (couronne à droite)', text: '+3 s/j' },
          ],
        },
        { kind: 'note', tone: 'pedagogique', text: 'Données construites pour l’exercice ; ce ne sont pas des mesures réelles.' },
      ],
    },
  ],
  finale: 'bilan',
  epilogues: [
    {
      outcome: 'juste',
      title: 'Personne n’est coupable',
      blocks: [
        { kind: 'p', text: 'Julien écoute sans rien dire, puis sourit pour la première fois depuis des semaines. Hélène tend la montre à son frère : « Tiens. C’est toi qui la remonteras. »' },
        { kind: 'p', text: 'Odile range le ticket Verdier dans le dossier, avec le vôtre. « Un bon bilan, dit-elle, c’est celui qu’on peut signer deux fois : devant le client, et devant la montre. »' },
        { kind: 'note', tone: 'fiction', text: 'Les personnages et leur histoire sont inventés ; le mouvement et les prescriptions sont ceux du Unitas 6497 documenté dans l’Atelier.' },
      ],
    },
    {
      outcome: 'partielle',
      title: 'Une montre réparée, des questions ouvertes',
      blocks: [
        { kind: 'p', text: 'La montre repart, Hélène paie et remercie. Mais Julien repart persuadé de l’avoir cassée, et Hélène n’a pas changé d’avis sur Verdier.' },
        { kind: 'p', text: 'Il fallait répondre aux soupçons : d’où venait la panne, quelle règle a été suivie, comment la montre a été contrôlée.' },
        { kind: 'note', tone: 'fiction', text: 'Les personnages et leur histoire sont inventés.' },
      ],
    },
    {
      outcome: 'erronee',
      title: 'Un coupable sans preuve',
      blocks: [
        { kind: 'p', text: 'Votre bilan désigne un coupable. Il n’en existait pas : le ressort, fatigué, a cédé au moment où il était le plus tendu.' },
        { kind: 'p', text: 'Odile reprend le dossier sans un mot. Le lendemain, elle rappelle Mme Marchal pour corriger votre explication.' },
        { kind: 'note', tone: 'fiction', text: 'Les personnages et leur histoire sont inventés.' },
      ],
    },
  ],
  history: [
    {
      kind: 'p',
      text: 'Jusqu’aux années 1960, le ressort-moteur cassé était la première cause de réparation des montres. Les alliages apparus après 1945, plus résistants à la fatigue, ont rendu la casse rare ; la vérification du ressort reste une étape de toute révision.',
    },
    {
      kind: 'p',
      text: 'Pour refaire l’intervention pièce à pièce, ouvrez le cas d’atelier « Montre arrêtée » du Unitas 6497, dans le module Atelier.',
    },
  ],
  sources: [
    // 0 et 1 : communications techniques ETA 6497-1 et 6497-2
    ...MONTRE_ARRETEE.sources,
    // 2
    { title: 'Mainspring', publisher: 'Wikipédia (en)', url: 'https://en.wikipedia.org/wiki/Mainspring' },
  ],
}
