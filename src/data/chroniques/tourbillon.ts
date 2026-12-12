import type { Investigation } from '../../types/content'

/** Enquête 2 — L'invention du tourbillon (faits vérifiés, décembre 2026). */
export const TOURBILLON: Investigation = {
  id: 'tourbillon',
  number: 2,
  title: 'L’invention du tourbillon',
  subtitle: 'Abraham-Louis Breguet',
  nature: 'historique',
  period: '1795 – 1829',
  place: 'Paris et Londres',
  subject: 'Le régulateur à tourbillon de Breguet, et le chronomètre Arnold n° 11',
  question: 'Comment atténuer l’effet de la pesanteur sur l’organe réglant d’une montre de poche ?',
  framing:
    'Vous reprenez le dossier du brevet comme un enquêteur : ce rôle est le seul élément de fiction. Les faits viennent des archives de la maison Breguet, du British Museum et des brevets ; les points discutés sont signalés.',
  characters: [
    { name: 'Abraham-Louis Breguet', dates: '1747 – 1823', role: 'Horloger né à Neuchâtel, établi à Paris, inventeur du régulateur à tourbillon.', nature: 'historique' },
    { name: 'John Arnold', role: 'Horloger anglais, pionnier du chronomètre de marine, ami de Breguet.', nature: 'historique' },
    { name: 'John Roger Arnold', role: 'Fils de John Arnold, qui reçoit en 1808 le chronomètre n° 11 transformé par Breguet.', nature: 'historique' },
    { name: 'Le comte Potocki', role: 'Acheteur en 1809 de la Breguet n° 1176, tourbillon à cage de quatre minutes.', nature: 'historique' },
    { name: 'Bahne Bonniksen', dates: '1859 – 1936', role: 'Horloger établi à Coventry, inventeur du karrusel (1892).', nature: 'historique' },
  ],
  documents: [
    {
      id: 'portrait-breguet',
      title: 'Portrait d’Abraham-Louis Breguet',
      date: 'vers 1810',
      nature: 'archive',
      description: 'Portrait peint d’auteur inconnu.',
      image: {
        path: 'images/chroniques/breguet-portrait.jpg',
        caption: 'Abraham-Louis Breguet vers 1810, portrait d’auteur inconnu.',
        author: 'Auteur inconnu',
        license: 'Domaine public',
        sourcePage: 'https://commons.wikimedia.org/wiki/File:Abraham-Louis_Breguet_(around_1810)_painted_portrait.jpg',
      },
    },
    {
      id: 'dessin-brevet',
      title: 'Le dessin joint à la demande de brevet',
      date: '1801',
      nature: 'archive',
      description: 'Dessin aquarellé du régulateur à tourbillon, conservé dans le dossier de brevet aux archives de l’INPI.',
      image: {
        path: 'images/chroniques/breguet-dessin-brevet.jpg',
        caption: 'Dessin original du régulateur à tourbillon, joint à la demande de brevet de 1801 (archives de l’INPI).',
        author: 'Abraham-Louis Breguet',
        license: 'Domaine public',
        sourcePage: 'https://commons.wikimedia.org/wiki/File:Tourbillon,_original_drawing,_Abraham-Louis_Breguet.jpg',
      },
    },
    {
      id: 'dossier-brevet',
      title: 'Le dossier du brevet',
      date: '1800 – 1801',
      nature: 'archive',
      description: 'Les étapes administratives du brevet, d’après les archives publiées par la maison Breguet.',
      content: [
        {
          kind: 'facts',
          items: [
            { term: 'Dépôt', text: '26 décembre 1800, sous pli cacheté.' },
            { term: 'Délivrance', text: '7 messidor an IX (26 juin 1801), pour dix ans.' },
            { term: 'Objet', text: 'Un « régulateur à tourbillon ».' },
          ],
        },
        {
          kind: 'note',
          tone: 'fait',
          title: 'La lettre au ministre',
          text: 'Dans la lettre qui accompagne sa demande, adressée au ministre de l’Intérieur, Breguet explique avoir compensé les anomalies dues aux différentes positions des centres de gravité du régulateur. Le texte original n’a pas été retrouvé : c’est une paraphrase de la citation publiée par la maison Breguet, non une citation directe.',
        },
      ],
    },
    {
      id: 'inscription-arnold',
      title: 'L’inscription du chronomètre Arnold n° 11',
      date: '1808',
      nature: 'archive',
      description: 'Inscription portée par la pièce conservée au British Museum (n° 1958,1201.1848).',
      content: [
        {
          kind: 'quote',
          text: '1er régulateur à tourbillon de Breguet réuni à un des premiers ouvrages d’Arnold. Hommage de Breguet, à la mémoire révérée d’Arnold, offert à son fils an 1808.',
          cite: 'Inscription du chronomètre Arnold n° 11, British Museum',
        },
      ],
    },
  ],
  steps: [
    {
      id: 'poche',
      title: 'Une montre qui vit debout',
      kind: 'contexte',
      blocks: [
        {
          kind: 'p',
          text: 'À l’époque de Breguet, la montre se porte dans une poche de gilet : elle passe la journée en position verticale, la couronne en haut. Or, en position verticale, le moindre **balourd** du balancier (centre de gravité hors de l’axe) fait avancer ou retarder la montre selon son orientation.',
        },
      ],
      documents: ['portrait-breguet'],
      links: [{ kind: 'lecon', parcoursId: 'regulation', lessonId: 'positions', label: 'Académie : influence des positions' }],
      question: {
        id: 'tour-q1',
        prompt: 'Dans quelle position un balourd du balancier n’a-t-il aucun effet ?',
        choices: ['Couronne en haut', 'À plat (cadran en haut ou en bas)', 'Couronne à gauche', 'Dans toutes les positions verticales'],
        answer: 1,
        explanation: 'À plat, l’axe du balancier est vertical : la pesanteur n’exerce aucun couple sur un centre de gravité décentré.',
      },
    },
    {
      id: 'brevet',
      title: 'Le dossier du brevet',
      kind: 'examen',
      blocks: [
        {
          kind: 'p',
          text: 'Examinez le dossier : dates de dépôt et de délivrance, objet, lettre au ministre. Observez le dessin : l’échappement et le balancier sont portés par une cage tournante.',
        },
      ],
      documents: ['dossier-brevet', 'dessin-brevet'],
      question: {
        id: 'tour-q2',
        prompt: 'Le brevet est daté du « 7 messidor an IX ». De quel calendrier s’agit-il ?',
        choices: ['Le calendrier julien', 'Le calendrier républicain', 'Le calendrier grégorien', 'Le calendrier hébraïque'],
        answer: 1,
        explanation: 'Le calendrier républicain, en usage en France de 1793 à 1805 : l’an IX court de septembre 1800 à septembre 1801.',
      },
    },
    {
      id: 'principe',
      title: 'Le principe de compensation',
      kind: 'operation',
      blocks: [
        {
          kind: 'p',
          text: 'La cage fait tourner l’ensemble balancier-échappement. Le balourd prend successivement toutes les orientations : l’avance qu’il produit dans une orientation est compensée par le retard dans l’orientation opposée.',
        },
        {
          kind: 'figure',
          figure: 'tourbillon',
          caption: 'Principe du tourbillon : le balourd fait le tour de l’axe avec la cage.',
        },
      ],
      question: {
        id: 'tour-q3',
        prompt: 'Le brevet décrit une cage qui tourne en une minute. Une cage de six minutes compense-t-elle aussi le balourd ?',
        choices: [
          'Non, seule une rotation d’une minute fonctionne',
          'Oui : sur chaque tour complet, les effets se compensent quelle que soit la durée du tour',
          'Non, elle double l’erreur',
          'Seulement à plat',
        ],
        answer: 1,
        explanation:
          'La compensation se fait sur un tour de cage. Une rotation plus lente moyenne sur six minutes au lieu d’une : l’effet reste compensé pour une montre qui garde la même position.',
      },
    },
    {
      id: 'arnold',
      title: 'Le chronomètre Arnold n° 11',
      kind: 'examen',
      blocks: [
        {
          kind: 'p',
          text: 'Le British Museum conserve le chronomètre de poche n° 11 de John Arnold, signé « John Arnold London Invt et Fecit No 11 », que Breguet a transformé en y adaptant un tourbillon. Lisez l’inscription.',
        },
      ],
      documents: ['inscription-arnold'],
      question: {
        id: 'tour-q4',
        prompt: 'On attribue souvent à cette pièce le numéro Breguet 1176. Est-ce exact ?',
        choices: [
          'Oui, c’est son numéro Breguet',
          'Non : le n° 1176 est une autre montre, un tourbillon de quatre minutes vendu au comte Potocki en 1809',
          'Non : c’est une montre de John Roger Arnold',
          'La question est sans objet',
        ],
        answer: 1,
        explanation: 'La confusion est fréquente. La pièce du British Museum est l’Arnold n° 11 ; la Breguet n° 1176 est un autre tourbillon.',
      },
      links: [{ kind: 'musee', recordId: 'breguet-arnold-tourbillon', label: 'Fiche du Musée : le chronomètre Arnold n° 11' }],
    },
    {
      id: 'production',
      title: 'Combien de tourbillons ?',
      kind: 'deduction',
      blocks: [
        {
          kind: 'p',
          text: 'Selon la maison Breguet, 35 tourbillons seulement sont vendus entre 1805 et 1823. Le registre compte 40 tourbillons produits entre 1796 et 1829, au-delà de la mort de Breguet. Plus de la moitié des tourbillons vendus de son vivant ont une cage de quatre ou six minutes.',
        },
      ],
      question: {
        id: 'tour-q5',
        prompt: 'Pourquoi les deux chiffres (35 et 40) ne se contredisent-ils pas ?',
        choices: [
          'Ils comptent des choses différentes : les ventes de 1805 à 1823, et la production de 1796 à 1829',
          'L’un des deux est faux',
          'Le second inclut des montres sans tourbillon',
          'Ils comptent des montres de poche et des pendules',
        ],
        answer: 0,
        explanation: 'Vendus du vivant de Breguet d’une part, produits sur une période plus longue, après sa mort comprise, d’autre part.',
      },
    },
  ],
  conclusion: [
    {
      kind: 'p',
      text: 'Le tourbillon reste rare et coûteux. En 1892, Bahne Bonniksen, à Coventry, fait breveter le **karrusel** (brevet anglais n° 21 421), qui poursuit le même but avec une cage entraînée différemment et beaucoup plus lente.',
    },
    {
      kind: 'p',
      text: 'Le tourbillon répond à un problème précis : la montre de poche portée verticalement. Dans une montre-bracelet, qui change sans cesse de position et passe du temps à plat, son intérêt chronométrique est discuté.',
    },
  ],
  sources: [
    { title: 'Patent granted for a completely new type of regulator called the « Tourbillon »', publisher: 'Breguet', url: 'https://www.breguet.com/en/breguet-house/1801-1823/patent-granted-completely-new-type-regulator-called-tourbillon' },
    { title: 'The tourbillons of the inventor (Quai de l’Horloge)', publisher: 'Breguet', url: 'https://www.breguet.com/en/magazine-quai-de-l-horloge/272465/tourbillons-inventor' },
    { title: 'Breguet, Abraham-Louis (E.-A. Klauser)', publisher: 'Dictionnaire historique de la Suisse', url: 'https://hls-dhs-dss.ch/fr/articles/028587' },
    { title: 'Silver-cased chronometer with tourbillon and spring detent escapement', publisher: 'British Museum, via Google Arts & Culture', url: 'https://artsandculture.google.com/asset/silver-cased-chronometer-with-tourbillon-and-spring-detent-escapement/xAEVIks2eSJ1sg' },
    { title: 'US 549 287 – Watch (B. Bonniksen)', publisher: 'Google Patents', url: 'https://patents.google.com/patent/US549287' },
    { title: 'Bahne Bonniksen (E. Stanway)', publisher: 'University of Warwick', url: 'https://warwick.ac.uk/fac/sci/physics/research/astro/people/stanway/astrohistory/bonniksen' },
  ],
}
