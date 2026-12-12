import type { Parcours } from '../../types/content'

const U = 'unitas-6497'

/** Parcours V — Technologies horlogères. */
export const TECHNOLOGIES: Parcours = {
  id: 'technologies',
  numeral: 'V',
  title: 'Technologies horlogères',
  summary: 'Les innovations qui ont transformé la montre au fil des siècles.',
  intro:
    'Certaines innovations ont changé la montre en profondeur : se remonter seule, résister aux chocs, ne plus craindre la température ni le magnétisme, puis abandonner l’oscillateur mécanique. Ce parcours en explique les principes physiques et les compromis.',
  lessons: [
    {
      id: 'remontage-automatique',
      kind: 'lecon',
      title: 'Remontage automatique',
      summary: 'Utiliser les mouvements du poignet pour armer le ressort.',
      blocks: [
        {
          kind: 'p',
          text: 'Une **masse oscillante**, excentrée et libre de pivoter, est mise en mouvement par les gestes du porteur. Un rouage de réduction transforme ses oscillations rapides et de faible couple en une lente rotation de l’arbre de barillet.',
        },
        {
          kind: 'list',
          items: [
            '**Masse à butées** : la masse oscille sur un secteur limité et rebondit sur des ressorts de butée. C’est le principe de la montre-bracelet automatique de John Harwood, brevetée en Suisse en 1924.',
            '**Rotor à 360°** : la masse tourne librement sur un tour complet, sans butée.',
            '**Remontage unidirectionnel** : la masse ne remonte que dans un sens, l’autre sens étant débrayé.',
            '**Remontage bidirectionnel** : des **roues d’inversion** (ou un système à cliquets) redressent les deux sens de rotation pour remonter dans les deux cas.',
          ],
        },
        {
          kind: 'p',
          text: 'Le ressort d’une montre automatique ne peut pas être accroché à la paroi du barillet : il serait surarmé ou casserait. Il se termine par une **bride glissante** qui frotte contre la paroi et glisse lorsque le ressort est entièrement armé.',
        },
        {
          kind: 'note',
          tone: 'principe',
          text: 'Le remontage automatique est l’objet du second calibre prévu dans l’Atelier, l’ETA 2824-2, qui ne sera ouvert qu’après validation du 6497.',
        },
      ],
      keyPoints: [
        'Une masse oscillante arme le ressort par un rouage de réduction.',
        'Masse à butées, puis rotor à 360° ; remontage uni- ou bidirectionnel.',
        'La bride glissante évite le surarmage du ressort.',
      ],
      references: ['reymondin-1998', 'daniels-1981'],
      links: [{ kind: 'musee', recordId: 'harwood-automatique', label: 'Musée : la montre automatique de Harwood' }],
      exercise: [
        {
          id: 'auto-1',
          prompt: 'Pourquoi le ressort d’une montre automatique se termine-t-il par une bride glissante ?',
          choices: [
            'Pour être plus fort',
            'Pour glisser contre la paroi lorsque le ressort est entièrement armé, au lieu de forcer',
            'Pour faciliter le démontage',
            'Pour remonter dans les deux sens',
          ],
          answer: 1,
          explanation: 'La masse continue à tourner une fois le ressort armé : la bride glisse et limite le couple.',
        },
        {
          id: 'auto-2',
          prompt: 'À quoi servent les roues d’inversion ?',
          choices: [
            'À inverser le sens de la montre',
            'À transformer les deux sens de rotation de la masse en un seul sens de remontage',
            'À mettre à l’heure',
            'À changer la fréquence',
          ],
          answer: 1,
          explanation: 'Elles redressent le mouvement : quel que soit le sens de la masse, le rochet tourne dans le sens du remontage.',
        },
      ],
    },
    {
      id: 'antichocs',
      kind: 'lecon',
      title: 'Systèmes antichocs',
      summary: 'Protéger les pivots du balancier.',
      blocks: [
        {
          kind: 'p',
          text: 'Les pivots de l’axe de balancier sont les plus fins du mouvement, et ils portent le mobile le plus lourd du réglant. Lors d’un choc, l’inertie du balancier concentre l’effort sur ces pivots, qui peuvent se tordre ou se rompre.',
        },
        {
          kind: 'p',
          text: 'Un **antichoc** monte la pierre et la contre-pierre dans un chaton mobile, maintenu par un ressort. Lors d’un choc, le chaton cède : l’axe se déplace jusqu’à ce que ses **portées**, plus robustes, viennent en appui sur la platine ou le pont. Le ressort recentre ensuite l’ensemble.',
        },
        {
          kind: 'p',
          text: 'Le 6497-1 possède des amortisseurs empierrés, dessus et dessous. À l’intervention, ils se nettoient et se huilent démontés ; on veille à ne pas perdre leur ressort.',
        },
      ],
      keyPoints: [
        'Les pivots de balancier sont les plus fins et les plus exposés aux chocs.',
        'Le chaton cède, les portées de l’axe prennent l’effort, le ressort recentre.',
        'Le 6497-1 a des amortisseurs dessus et dessous.',
      ],
      references: ['reymondin-1998', 'ct-6497-1'],
      links: [{ kind: 'piece', calibreId: U, componentId: 'amortisseur-dessus', label: 'Amortisseur dessus du 6497' }],
      exercise: [
        {
          id: 'choc-1',
          prompt: 'Lors d’un choc, quelle partie de l’axe de balancier doit prendre l’effort ?',
          choices: ['Les pivots', 'Les portées', 'La virole', 'La cheville'],
          answer: 1,
          explanation: 'Le chaton cède pour que les portées, bien plus robustes que les pivots, viennent en butée.',
        },
        {
          id: 'choc-2',
          prompt: 'Un balancier « boite » après une chute, la montre marche mal. Que contrôler ?',
          choices: ['Les pivots de l’axe de balancier', 'Le ressort-moteur', 'La minuterie', 'La roue de couronne'],
          answer: 0,
          explanation: 'Un pivot tordu ou cassé donne un balancier qui frotte ou bat de travers.',
        },
      ],
    },
    {
      id: 'spiraux',
      kind: 'lecon',
      title: 'Matériaux des spiraux',
      summary: 'Température, magnétisme et alliages.',
      blocks: [
        {
          kind: 'p',
          text: 'Lorsque la température monte, l’acier d’un spiral perd de son élasticité et le balancier se dilate : la montre retarde. Les horlogers du XVIIIᵉ siècle ont compensé ce défaut par des **balanciers bimétalliques** coupés, dont la serge se referme à la chaleur pour réduire l’inertie.',
        },
        {
          kind: 'p',
          text: 'Charles-Édouard Guillaume, prix Nobel de physique en 1920 pour sa découverte des anomalies des aciers au nickel, met au point l’**élinvar**, un alliage dont l’élasticité varie très peu avec la température. Les spiraux autocompensateurs qui en dérivent permettent d’utiliser un balancier monométallique non coupé.',
        },
        {
          kind: 'p',
          text: 'Le **magnétisme** est un autre ennemi : un spiral en alliage ferromagnétique aimanté voit ses spires s’attirer et se coller, ce qui raccourcit sa partie active. Les alliages modernes sont peu sensibles au magnétisme, sans y être insensibles.',
        },
        {
          kind: 'p',
          text: 'Depuis les années 2000, des spiraux en **silicium** sont gravés comme des composants électroniques. Le silicium est amagnétique, léger et se grave avec précision ; on l’oxyde en surface, car la couche de silice compense la variation d’élasticité du silicium avec la température.',
        },
      ],
      keyPoints: [
        'Chaleur : perte d’élasticité du spiral et dilatation du balancier → retard.',
        'Balancier bimétallique coupé, puis spiraux autocompensateurs (élinvar, Guillaume).',
        'Magnétisme : spires collées → avance.',
        'Silicium : amagnétique ; oxydé pour être thermocompensé.',
      ],
      references: ['reymondin-1998', 'daniels-1981'],
      exercise: [
        {
          id: 'spir-1',
          prompt: 'Pourquoi un spiral en acier non compensé fait-il retarder la montre à la chaleur ?',
          choices: [
            'L’huile devient plus épaisse',
            'Son élasticité diminue et le balancier se dilate',
            'Le ressort-moteur faiblit',
            'L’ancre se dilate',
          ],
          answer: 1,
          explanation: 'Moins de couple de rappel et plus d’inertie : les deux effets allongent la période.',
        },
        {
          id: 'spir-2',
          prompt: 'Pourquoi oxyde-t-on un spiral en silicium ?',
          choices: [
            'Pour le colorer',
            'Pour compenser la variation de son élasticité avec la température',
            'Pour le rendre magnétique',
            'Pour le lubrifier',
          ],
          answer: 1,
          explanation: 'La silice varie en sens inverse du silicium : l’épaisseur d’oxyde est choisie pour compenser.',
        },
      ],
    },
    {
      id: 'quartz',
      kind: 'lecon',
      title: 'Montres électroniques et quartz',
      summary: 'Du balancier électrique au résonateur à quartz.',
      blocks: [
        {
          kind: 'p',
          text: 'Les premières montres électriques gardent un balancier, entretenu par une bobine et une pile au lieu d’un ressort et d’un échappement. La montre à **diapason** fait un pas de plus : l’oscillateur est un diapason métallique dont la fréquence élevée améliore la précision.',
        },
        {
          kind: 'p',
          text: 'Le **quartz** est piézoélectrique : soumis à une tension, il se déforme, et sa déformation produit une tension. Taillé en petit diapason et entretenu par un circuit, il vibre à une fréquence très stable. Dans la plupart des montres, cette fréquence est de **32 768 Hz**, soit 2¹⁵.',
        },
        {
          kind: 'figure',
          figure: 'diviseur-quartz',
          caption: 'Quinze divisions par deux ramènent 32 768 Hz à une impulsion par seconde.',
        },
        {
          kind: 'p',
          text: 'Un circuit diviseur ramène la fréquence à une impulsion par seconde, qui commande un **moteur pas à pas** (de type Lavet) : un aimant permanent tourne d’un demi-tour à chaque impulsion, et un rouage mène les aiguilles.',
        },
      ],
      keyPoints: [
        'Montre électrique : balancier entretenu électriquement ; diapason : oscillateur métallique à haute fréquence.',
        'Quartz : résonateur piézoélectrique, 32 768 Hz = 2¹⁵.',
        'Diviseur par 2¹⁵ → 1 Hz → moteur pas à pas.',
      ],
      references: ['reymondin-1998'],
      links: [
        { kind: 'chronique', investigationId: 'quartz', label: 'Enquête : la révolution du quartz' },
        { kind: 'musee', recordId: 'seiko-astron', label: 'Musée : Seiko Quartz Astron' },
      ],
      exercise: [
        {
          id: 'qz-1',
          prompt: 'Pourquoi 32 768 Hz ?',
          choices: [
            'C’est la fréquence naturelle de tout quartz',
            'C’est 2¹⁵ : quinze divisions par deux donnent exactement 1 Hz',
            'C’est la fréquence du secteur',
            'C’est la limite de l’oreille humaine',
          ],
          answer: 1,
          explanation: 'Une puissance de deux se divise par une simple chaîne de bascules jusqu’à une seconde.',
        },
        {
          id: 'qz-2',
          prompt: 'Quelle propriété du quartz est exploitée ?',
          choices: ['Sa dureté', 'La piézoélectricité', 'Sa transparence', 'Son magnétisme'],
          answer: 1,
          explanation: 'Le couplage entre déformation et tension permet d’entretenir et de mesurer la vibration électriquement.',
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
          id: 'eval-tech-1',
          prompt: 'Quelle pièce arme le ressort d’une montre automatique ?',
          choices: ['La masse oscillante', 'Le balancier', 'La chaussée', 'Le cliquet'],
          answer: 0,
          explanation: 'Mise en mouvement par le poignet, elle entraîne un rouage de réduction jusqu’au barillet.',
        },
        {
          id: 'eval-tech-2',
          prompt: 'Quel matériau de spiral est amagnétique ?',
          choices: ['L’acier', 'Le silicium', 'Le laiton', 'Le fer doux'],
          answer: 1,
          explanation: 'Le silicium n’est pas ferromagnétique.',
        },
        {
          id: 'eval-tech-3',
          prompt: 'La fréquence la plus courante d’un quartz de montre est :',
          choices: ['360 Hz', '8 192 Hz', '32 768 Hz', '4 Hz'],
          answer: 2,
          explanation: '32 768 Hz = 2¹⁵ : quinze divisions successives par deux donnent exactement l’impulsion d’une seconde.',
        },
      ],
    },
    {
      level: 2,
      title: 'Expliquer',
      questions: [
        {
          id: 'eval-tech-4',
          prompt: 'Que fait le chaton d’un antichoc lors d’un choc ?',
          choices: ['Il se casse', 'Il cède puis se recentre sous l’action de son ressort', 'Il arrête le balancier', 'Il reste immobile'],
          answer: 1,
          explanation: 'Le chaton mobile laisse l’axe se déplacer jusqu’aux portées, puis se recentre.',
        },
        {
          id: 'eval-tech-5',
          prompt: 'Pourquoi un balancier bimétallique est-il coupé ?',
          choices: [
            'Pour être plus léger',
            'Pour que la serge puisse se refermer à la chaleur et réduire l’inertie',
            'Pour faciliter le réglage',
            'Par tradition',
          ],
          answer: 1,
          explanation: 'Non coupée, la serge ne pourrait pas se déformer : la compensation n’agirait pas.',
        },
        {
          id: 'eval-tech-6',
          prompt: 'Un ressort accroché à la paroi du barillet dans une montre automatique :',
          choices: ['améliorerait la réserve', 'risquerait d’être surarmé', 'n’aurait aucun effet', 'empêcherait le remontage'],
          answer: 1,
          explanation: 'Sans bride glissante, la masse continuerait de forcer le ressort armé à bloc.',
        },
      ],
    },
    {
      level: 3,
      title: 'Raisonner',
      questions: [
        {
          id: 'eval-tech-7',
          prompt: 'Combien de divisions par deux faut-il pour ramener 32 768 Hz à 1 Hz ?',
          choices: ['12', '15', '16', '32'],
          answer: 1,
          explanation: '32 768 = 2¹⁵ : chaque bascule divise par deux, il en faut donc quinze.',
        },
        {
          id: 'eval-tech-8',
          prompt: 'Après un passage près d’un haut-parleur, une montre avance de plusieurs minutes par jour. Son spiral est probablement :',
          choices: ['en silicium', 'en alliage ferromagnétique, aimanté', 'trop long', 'trop huilé'],
          answer: 1,
          explanation: 'Un spiral aimanté colle ses spires et raccourcit sa partie active ; un spiral en silicium y échapperait.',
        },
        {
          id: 'eval-tech-9',
          prompt: 'Pourquoi un spiral autocompensateur permet-il un balancier non coupé ?',
          choices: [
            'Parce que la compensation thermique est assurée par l’alliage du spiral lui-même',
            'Parce que le balancier ne se dilate pas',
            'Parce que la montre est étanche',
            'Parce que la fréquence est plus élevée',
          ],
          answer: 0,
          explanation: 'L’alliage est conçu pour que sa variation d’élasticité compense la dilatation du balancier.',
        },
      ],
    },
  ],
}
