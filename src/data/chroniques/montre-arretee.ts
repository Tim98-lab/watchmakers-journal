import type { Investigation } from '../../types/content'

const U = 'unitas-6497'

/**
 * Enquête 5 — Le mystère de la montre arrêtée : fiction pédagogique.
 * Les personnages et la situation sont inventés ; le calibre, ses pièces, ses défauts
 * possibles et les prescriptions de travail viennent de la nomenclature documentée du 6497.
 */
export const MONTRE_ARRETEE: Investigation = {
  id: 'montre-arretee',
  number: 5,
  title: 'Le mystère de la montre arrêtée',
  subtitle: 'Enquête technique contemporaine',
  nature: 'fiction',
  period: 'Époque contemporaine',
  place: 'Un atelier d’horlogerie',
  subject: 'Une montre à mouvement Unitas 6497',
  question: 'Pourquoi cette montre s’est-elle arrêtée, et comment la remettre en marche ?',
  framing:
    'Cette enquête est une fiction : la cliente, la montre et son histoire sont inventées. Le mouvement, en revanche, est le Unitas 6497 documenté dans l’Atelier ; les observations et les gestes demandés suivent ses caractéristiques et la documentation technique ETA.',
  characters: [
    { name: 'Hélène Marchal', role: 'Cliente, qui apporte la montre de son père.', nature: 'fiction' },
    { name: 'Vous', role: 'Horloger de l’atelier.', nature: 'fiction' },
  ],
  documents: [
    {
      id: 'fiche-reception',
      title: 'Fiche de réception',
      nature: 'fiction',
      description: 'Fiche remplie au comptoir de l’atelier (document inventé pour l’exercice).',
      content: [
        {
          kind: 'facts',
          items: [
            { term: 'Montre', text: 'Montre-bracelet de grand diamètre, fond vissé, mouvement Unitas 6497.' },
            { term: 'Plainte', text: '« Elle s’est arrêtée d’un coup. Quand je tourne la couronne, ça tourne sans fin. »' },
            { term: 'Constat au comptoir', text: 'Aucun tic-tac. Le remontage n’offre aucune résistance, même après de nombreux tours. La mise à l’heure fonctionne.' },
            { term: 'Historique', text: 'Révisée il y a de nombreuses années, puis rangée.' },
          ],
        },
      ],
    },
    {
      id: 'note-eta',
      title: 'Note de travail : le barillet du 6497',
      nature: 'archive',
      description: 'Rappel des prescriptions de la documentation technique ETA, consignées par l’atelier.',
      content: [
        {
          kind: 'list',
          items: [
            'Le barillet ne se lave pas ; très encrassé ou défectueux, il se remplace par une fourniture d’origine prélubrifiée (CT 6497-2).',
            'La vis de la roue de couronne a un pas à gauche : elle se dévisse dans le sens horaire (CT 6497-1).',
          ],
        },
      ],
    },
  ],
  steps: [
    {
      id: 'reception',
      title: 'Au comptoir',
      kind: 'contexte',
      blocks: [
        {
          kind: 'p',
          text: 'Hélène Marchal pose sur le comptoir la montre de son père. Elle y tient beaucoup. Lisez la fiche de réception avant de toucher au mouvement.',
        },
      ],
      documents: ['fiche-reception'],
      question: {
        id: 'ma-q1',
        prompt: 'La couronne tourne sans fin et sans résistance. Quel organe soupçonner en premier ?',
        choices: ['L’organe réglant (balancier-spiral)', 'L’organe moteur (ressort de barillet)', 'La minuterie', 'L’échappement'],
        answer: 1,
        explanation: 'Un remontage sans résistance signifie que rien ne se charge : le ressort ne s’arme plus.',
      },
    },
    {
      id: 'hypotheses',
      title: 'Les hypothèses',
      kind: 'deduction',
      blocks: [
        {
          kind: 'p',
          text: 'Un remontage « dans le vide » peut venir d’un ressort-moteur cassé, mais aussi d’une transmission du remontage qui ne se fait plus. La mise à l’heure fonctionne : la tige, le pignon coulant et la tirette assurent au moins cette fonction.',
        },
        {
          kind: 'note',
          tone: 'principe',
          text: 'Un ressort cassé peut garder de la tension sur la partie encore accrochée à l’arbre. La précaution de désarmage reste nécessaire.',
        },
      ],
      question: {
        id: 'ma-q2',
        prompt: 'Avant de déposer une pièce du rouage, même si le ressort semble cassé, que faut-il faire ?',
        choices: [
          'Rien : un ressort cassé n’a plus de tension',
          'Désarmer en retenant le cliquet, par précaution',
          'Huiler le barillet',
          'Démagnétiser',
        ],
        answer: 1,
        explanation: 'On ne présume pas de l’état du ressort : on désarme toujours avant de démonter le rouage ou l’échappement.',
      },
      links: [{ kind: 'lecon', parcoursId: 'expertise', lessonId: 'diagnostic', label: 'Académie : diagnostic des pannes' }],
    },
    {
      id: 'etabli',
      title: 'Sur l’établi',
      kind: 'operation',
      blocks: [
        {
          kind: 'p',
          text: 'Passez sur l’établi : le cas d’atelier « Montre arrêtée » reproduit cette montre. Démontez, inspectez, remplacez ce qui doit l’être, remontez et contrôlez au chronocomparateur. Revenez ensuite conclure l’enquête.',
        },
      ],
      documents: ['note-eta'],
      links: [{ kind: 'cas', calibreId: U, scenarioId: 'arretee', label: 'Ouvrir le cas « Montre arrêtée » dans l’Atelier' }],
      question: {
        id: 'ma-q3',
        prompt: 'Le ressort-moteur est cassé. Que prescrit la documentation ETA du 6497-2 pour le barillet ?',
        choices: [
          'Le laver puis changer le ressort',
          'Le remplacer par une fourniture d’origine prélubrifiée',
          'Le souder',
          'L’huiler abondamment',
        ],
        answer: 1,
        explanation: 'Le barillet ne se lave pas : il se remplace par une fourniture d’origine, livrée prélubrifiée.',
      },
    },
    {
      id: 'bilan',
      title: 'Le bilan pour la cliente',
      kind: 'deduction',
      blocks: [
        {
          kind: 'p',
          text: 'Mme Marchal demande ce qui s’est passé, et si quelque chose a été abîmé pendant la réparation. Le bilan de l’établi classe chaque problème selon son origine.',
        },
      ],
      question: {
        id: 'ma-q4',
        prompt: 'Comment qualifier le ressort cassé dans le bilan ?',
        choices: ['Dommage causé pendant l’intervention', 'Panne préexistante', 'Erreur de manipulation', 'Usure normale du spiral'],
        answer: 1,
        explanation: 'Le ressort était cassé à l’arrivée : c’est la panne pour laquelle la montre a été apportée. Le bilan doit le distinguer de tout dommage causé à l’atelier.',
      },
    },
  ],
  conclusion: [
    {
      kind: 'p',
      text: 'La montre repart. Vous expliquez à Mme Marchal que le ressort-moteur, pièce qui fatigue et peut casser avec le temps, a été remplacé avec son barillet, conformément à la documentation du fabricant ; le reste du mouvement a été nettoyé, contrôlé et huilé.',
    },
    {
      kind: 'note',
      tone: 'fiction',
      text: 'Scénario inventé. Les causes, les gestes et les prescriptions sont ceux du Unitas 6497 documenté dans l’Atelier.',
    },
  ],
  sources: [
    { title: 'Communication technique 16½‴ ETA 6497-1 (CT 6497-1)', publisher: 'ETA SA Manufacture Horlogère Suisse', url: 'https://www.boley.de/downloads/628303c3419e481b99ed9004f85a0304/UNITAS-6497-1.pdf' },
    { title: 'Communication technique 16½‴ ETA 6497-2 (CT 6497-2)', publisher: 'ETA SA Manufacture Horlogère Suisse', url: 'https://patrimoine.bourgognefranchecomte.fr/documents/ETA_6497-2.pdf' },
  ],
}
