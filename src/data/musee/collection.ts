import type { MuseumRecord } from '../../types/content'

/**
 * Collection du Musée : 30 montres (CLAUDE.md §5.4).
 *
 * Chaque valeur renvoie, par `src`, aux sources de sa fiche. Les recherches ont été
 * menées en décembre 2026 sur des pages effectivement consultées ; une valeur non
 * établie est absente, jamais estimée. Les désaccords entre sources sont exposés dans `notes`.
 * Photographies : Wikimedia Commons, licences libres vérifiées (domaine public, CC0, CC BY, CC BY-SA).
 */
export const COLLECTION: readonly MuseumRecord[] = [
  {
    "id": "mudge-queen-charlotte",
    "category": "poche",
    "name": "Montre à échappement à ancre de la reine Charlotte (Thomas Mudge)",
    "year": "vers 1770",
    "manufacture": {
      "value": "Thomas Mudge, Londres",
      "src": [
        0,
        1
      ]
    },
    "date": {
      "value": "1770 (boîte poinçonnée à Londres 1769–1770)",
      "src": [
        0
      ],
      "kind": "achèvement"
    },
    "movementType": {
      "value": "mécanique, échappement à ancre (première application connue), avec dispositif de compensation thermique",
      "src": [
        0
      ]
    },
    "location": {
      "value": "Royal Collection, Royaume-Uni",
      "src": [
        0
      ]
    },
    "innovations": [
      {
        "text": "Plus ancien exemple connu de l'échappement à ancre, inventé par Mudge en 1754 ; cette montre de 1770 semble être la première à l'incorporer.",
        "src": [
          0
        ]
      },
      {
        "text": "Première montre de poche dotée d'un dispositif automatique compensant les variations de température.",
        "src": [
          0
        ]
      }
    ],
    "context": [
      {
        "text": "Thomas Mudge conçoit l'échappement à ancre en 1754, mais il faut attendre cette montre pour en trouver la première application connue. La pièce fut probablement acquise par George III pour la reine Charlotte en 1770 ; elle est conservée dans la Royal Collection.",
        "src": [
          0,
          1
        ]
      }
    ],
    "anecdotes": [
      {
        "text": "Dans sa correspondance avec son protecteur le comte von Brühl, ambassadeur de Saxe, Mudge appelle cette pièce « la montre de la Reine » ; au début des années 1770 elle revint dans son atelier de Plymouth pour des retouches et réglages.",
        "src": [
          0
        ]
      },
      {
        "text": "Le socle en écaille et bronze doré n'a peut-être pas été conçu à l'origine pour la montre : sa première mention date de 1825, lorsque B. L. Vulliamy le révisa pour George IV.",
        "src": [
          0
        ]
      },
      {
        "text": "La boîte en or porte le poinçon de maître « PM », probablement celui de Philip Mounier ; la platine est signée « Tho Mudge / London ».",
        "src": [
          0
        ]
      }
    ],
    "sources": [
      {
        "title": "Queen Charlotte's lever watch and pedestal",
        "publisher": "Royal Collection Trust, via Google Arts & Culture",
        "url": "https://artsandculture.google.com/asset/queen-charlotte-s-lever-watch-and-pedestal/4gHGjem90uOq9w"
      },
      {
        "title": "Thomas Mudge (horologist)",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Thomas_Mudge_(horologist)"
      }
    ],
    "image": {
      "path": "images/musee/mudge-queen-charlotte.jpg",
      "caption": "Portrait de Thomas Mudge (1715-1794), auteur de la montre. Aucune photographie libre de la montre de la reine Charlotte (Royal Collection) n’est disponible : l’image montre l’horloger, pas l’objet.",
      "author": "Auteur inconnu",
      "license": "Domaine public",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:Thomas_Mudge_-_Uhrmacher.jpg"
    },
    "notes": [
      "La Royal Collection qualifie de « probable » l’achat par George III pour la reine Charlotte en 1770.",
      "Certaines notices datent la montre de 1769 ; la Royal Collection retient 1770."
    ]
  },
  {
    "id": "harrison-h4",
    "category": "poche",
    "name": "H4, garde-temps de marine de John Harrison",
    "year": "1759",
    "manufacture": {
      "value": "John Harrison",
      "src": [
        0
      ]
    },
    "model": {
      "value": "H4",
      "src": [
        0
      ]
    },
    "date": {
      "value": "1759 (achèvement ; travaux commencés en 1755)",
      "src": [
        0
      ],
      "kind": "achèvement"
    },
    "movementType": {
      "value": "mécanique, échappement dérivé du verge à palettes en « D » en diamant, avec remontoir d'égalité",
      "src": [
        1
      ]
    },
    "frequency": {
      "value": "18 000 alternances/heure (2,5 Hz, « cinq battements par seconde »)",
      "src": [
        1,
        2
      ]
    },
    "powerReserve": {
      "value": "env. 30 heures (dispositif de maintien de marche : env. 11 minutes pendant le remontage)",
      "src": [
        1
      ]
    },
    "location": {
      "value": "Royal Museums Greenwich, Londres (inv. ZAA0037)",
      "src": [
        0
      ]
    },
    "innovations": [
      {
        "text": "Balancier de grand diamètre (env. 2,2 pouces) oscillant vite et avec une grande amplitude, que le musée qualifie de « très stable » : c'est ce choix qui a montré qu'une montre pouvait résoudre le problème de la longitude.",
        "src": [
          0,
          1,
          2
        ]
      },
      {
        "text": "Palettes d'échappement en diamant, en forme de « D », d'environ 2 × 1 × 0,4 mm.",
        "src": [
          1
        ]
      },
      {
        "text": "Remontoir d'égalité armé huit fois par minute pour délivrer une force constante à l'échappement.",
        "src": [
          1
        ]
      }
    ],
    "context": [
      {
        "text": "Harrison mit au point H4 en parallèle de son grand garde-temps H3, après qu'une montre de poche réalisée d'après ses plans par John Jefferys lui eut montré que la solution passait par une petite montre. H4 fut achevée en 1759.",
        "src": [
          0,
          2
        ]
      },
      {
        "text": "William Harrison emporta H4 vers la Jamaïque en 1761, puis vers la Barbade en 1764. En février 1765, le Board of Longitude reconnut qu'elle avait respecté les limites les plus strictes de l'Acte de 1714, mais ne recommanda que 10 000 £ ; le reste fut subordonné à d'autres conditions (Longitude Act du 10 mai 1765).",
        "src": [
          2
        ]
      }
    ],
    "anecdotes": [
      {
        "text": "Selon SJX, H4 ne perdit que cinq secondes environ sur les 81 jours du voyage aller-retour vers les Antilles.",
        "src": [
          1
        ]
      },
      {
        "text": "Pendant le voyage de 1761, William Harrison annonça l'arrivée à Madère plus tôt que ne le pensait l'équipage, et le capitaine voulut acheter le garde-temps suivant.",
        "src": [
          2
        ]
      },
      {
        "text": "Remise à Maskelyne à l'Observatoire royal en 1766, H4 y fut éprouvée dix mois et, selon le musée, « ne donna pas de bons résultats ».",
        "src": [
          2
        ]
      }
    ],
    "sources": [
      {
        "title": "H4 (ZAA0037)",
        "publisher": "Royal Museums Greenwich",
        "url": "https://www.rmg.co.uk/collections/objects/rmgc-object-79142"
      },
      {
        "title": "In-Depth: The Microscopic Magic of H4, Harrison's First Sea Watch",
        "publisher": "Watches By SJX",
        "url": "https://watchesbysjx.com/2019/09/john-harrison-marine-chronometer-h4-diamond-pallets.html",
        "date": "2019-09"
      },
      {
        "title": "Harrison's clocks and the longitude problem",
        "publisher": "Royal Museums Greenwich",
        "url": "https://www.rmg.co.uk/stories/topics/harrisons-clocks-longitude-problem"
      }
    ],
    "image": {
      "path": "images/musee/harrison-h4.jpg",
      "caption": "H4 de John Harrison, exposée à l’Observatoire royal de Greenwich.",
      "author": "Tatters ❀ (Brisbane, Australie)",
      "license": "CC BY-SA 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:Clock_that_changed_the_world_(H4,_1759)_-_Flickr_-_Tatters_%E2%9D%80.jpg"
    },
    "notes": [
      "La fréquence et la réserve de marche viennent d’une publication horlogère (SJX) ; la notice du musée indique seulement « cinq battements par seconde ».",
      "La perte d’environ cinq secondes sur le voyage vers la Jamaïque est le chiffre traditionnel ; il est discuté, car la longitude de référence de la Jamaïque était elle-même incertaine.",
      "L’échappement de H4 est une forme très modifiée de l’échappement à verge, et non une verge classique."
    ]
  },
  {
    "id": "breguet-arnold-tourbillon",
    "category": "poche",
    "name": "Chronomètre Arnold n° 11 à tourbillon de Breguet (hommage à John Arnold)",
    "year": "1808",
    "manufacture": {
      "value": "John Arnold (chronomètre, Londres) ; Abraham-Louis Breguet (transformation à tourbillon, Paris) ; boîte Tavernier, cadran Michaud",
      "src": [
        0
      ]
    },
    "reference": {
      "value": "Breguet n° 169 ; chronomètre de poche Arnold n° 11 ; British Museum 1958,1201.1848",
      "src": [
        0,
        1,
        2
      ]
    },
    "date": {
      "value": "1808 (présenté au fils d'Arnold ; chronomètre d'Arnold d'origine daté de 1774)",
      "src": [
        0,
        1
      ],
      "kind": "présentation"
    },
    "movementType": {
      "value": "chronomètre de poche à échappement à détente ressort, régulateur à tourbillon",
      "src": [
        0
      ]
    },
    "location": {
      "value": "British Museum, Londres (1958,1201.1848 ; ancienne collection Courtenay Adrian Ilbert)",
      "src": [
        0
      ]
    },
    "innovations": [
      {
        "text": "Premier régulateur à tourbillon de Breguet monté dans un des premiers ouvrages d'Arnold, selon l'inscription de la platine : la cage tournante compense les erreurs de marche liées à la position.",
        "src": [
          0
        ]
      },
      {
        "text": "Cage du tourbillon d'une minute, comme sur les premiers tourbillons de Breguet. Les tourbillons de quatre minutes vinrent plus tard sur le même principe.",
        "src": [
          1
        ]
      }
    ],
    "context": [
      {
        "text": "Breguet rencontre John Arnold à Londres dans les années 1780 ; Arnold envoie son fils John Roger travailler chez Breguet à Paris de 1792 à 1794. Après la mort d'Arnold, Breguet transforme le chronomètre de poche n° 11 en y ajoutant un tourbillon et l'offre à John Roger Arnold.",
        "src": [
          0,
          2
        ]
      }
    ],
    "anecdotes": [
      {
        "text": "La platine porte l'inscription : « 1ER REGULATEUR A TOURBILLON DE BREGUET RÉUNI A UN DES PREMIERS OUVRAGES D'ARNOLD. HOMMAGE DE BREGUET, A LA MÉMOIRE RÉVÉRÉE D'ARNOLD, OFFERT A SON FILS AN 1808. »",
        "src": [
          0
        ]
      },
      {
        "text": "Sotheby's indique que Breguet remit la montre n° 169 à John Roger Arnold le 30 avril 1809, alors que l'inscription porte 1808.",
        "src": [
          1
        ]
      }
    ],
    "sources": [
      {
        "title": "Silver cased chronometer with tourbillon and spring-detent escapement",
        "publisher": "British Museum, via Google Arts & Culture",
        "url": "https://artsandculture.google.com/asset/silver-cased-chronometer-with-tourbillon-and-spring-detent-escapement/xAEVIks2eSJ1sg"
      },
      {
        "title": "A Masterpiece Fit for a King: George III's Breguet Pocketwatch",
        "publisher": "Sotheby's",
        "url": "https://www.sothebys.com/en/articles/a-masterpiece-fit-for-a-king-george-iiis-breguet-pocketwatch"
      },
      {
        "title": "A tourbillon masterpiece recreating Arnold & Son's \"Proof of Friendship\"",
        "publisher": "WebChronos",
        "url": "https://en.webchronos.net/features/136598/"
      }
    ],
    "image": {
      "path": "images/musee/breguet-arnold-tourbillon.jpg",
      "caption": "Dessin original de Breguet joint à sa demande de brevet du tourbillon (1801), Institut national de la propriété industrielle, Paris. Ce n’est pas la montre Arnold n° 11, dont aucune photographie libre n’est disponible.",
      "author": "Abraham-Louis Breguet",
      "license": "Domaine public",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:Tourbillon,_original_drawing,_Abraham-Louis_Breguet.jpg"
    },
    "notes": [
      "Date de remise : 1808 selon l’inscription de la platine, 30 avril 1809 selon Sotheby’s.",
      "Le numéro Breguet 169 est donné par des publications horlogères ; la notice du British Museum consultée ne le mentionne pas.",
      "Cette pièce est souvent confondue avec la Breguet n° 1176, autre tourbillon vendu au comte Potocki en 1809."
    ]
  },
  {
    "id": "hamilton-992b",
    "category": "poche",
    "name": "Hamilton 992B « Railway Special »",
    "year": "1940",
    "manufacture": {
      "value": "Hamilton Watch Company, Lancaster (Pennsylvanie, États-Unis)",
      "src": [
        0
      ]
    },
    "model": {
      "value": "Railway Special (montre de poche de chemin de fer, taille 16)",
      "src": [
        0,
        1
      ]
    },
    "date": {
      "value": "1940 (premières pièces produites en novembre 1940 ; production jusqu'en 1969)",
      "src": [
        0,
        1
      ],
      "kind": "commercialisation"
    },
    "calibre": {
      "value": "Hamilton 992B (taille 16, 21 rubis)",
      "src": [
        0
      ]
    },
    "movementType": {
      "value": "mécanique à remontage manuel, mise à l'heure par levier (lever-set), spiral Elinvar Extra",
      "src": [
        0,
        1
      ]
    },
    "innovations": [
      {
        "text": "Spiral Elinvar Extra, alliage alors nouveau.",
        "src": [
          1
        ]
      },
      {
        "text": "Dernière montre de poche de chemin de fer fabriquée aux États-Unis : la dernière fut vendue en 1969.",
        "src": [
          0,
          1
        ]
      }
    ],
    "context": [
      {
        "text": "Le 992B remplace en 1940 le calibre 992, produit depuis 1903 et considéré comme la montre de chemin de fer américaine la plus répandue. Plus de 525 000 exemplaires sont produits jusqu’en 1969.",
        "src": [
          0,
          1
        ]
      }
    ],
    "anecdotes": [
      {
        "text": "Le 992 d'origine avait reçu un spiral Elinvar en 1931 ; le 992B passe à l'Elinvar Extra.",
        "src": [
          0,
          1
        ]
      }
    ],
    "sources": [
      {
        "title": "Hamilton Watch Company, Lancaster, PA",
        "publisher": "RailsWest (site d'amateurs de chemin de fer)",
        "url": "https://mobile.railswest.com/time/hamilton.html"
      },
      {
        "title": "When was Hamilton 992B made?",
        "publisher": "1stDibs (plateforme de vente)",
        "url": "https://www.1stdibs.com/answers/when-was-hamilton-992b-made"
      }
    ],
    "image": {
      "path": "images/musee/hamilton-992b.jpg",
      "caption": "Hamilton « Railway Special » exposée au KC Rail Experience (Union Station, Kansas City). Le calibre de cet exemplaire n’est pas indiqué par le musée.",
      "author": "Daderot",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:Hamilton_Railway_Special_-_Railroad_watch_-_KC_Rail_Experience_-_Kansas_City,_MO_-_DSC07850.jpg"
    },
    "notes": [
      "Fiche établie sur des sources secondaires (site d’amateurs ferroviaires, plateforme de vente) : aucune notice muséale ni patrimoniale n’a pu être consultée.",
      "La fréquence et la réserve de marche ne sont pas données par les sources retenues ; elles ne sont donc pas indiquées."
    ]
  },
  {
    "id": "breguet-2639",
    "imageNote": "Aucune image n’est connue de cette montre, aujourd’hui perdue : seules les archives la décrivent.",
    "category": "premiers-bracelets",
    "name": "Breguet n° 2639, montre-bracelet de Caroline Murat, reine de Naples",
    "year": "1810 – 1812",
    "manufacture": {
      "value": "Breguet (Paris)",
      "src": [
        0,
        1
      ]
    },
    "model": {
      "value": "« Répétition oblongue pour bracelet » (désignation des registres Breguet)",
      "src": [
        1
      ]
    },
    "reference": {
      "value": "N° 2639",
      "src": [
        1
      ]
    },
    "date": {
      "value": "Commande le 8 juin 1810 ; fabrication commencée le 11 août 1810 ; achèvement le 21 décembre 1812",
      "src": [
        0,
        1
      ],
      "kind": "commande"
    },
    "movementType": {
      "value": "Mécanique, échappement à ancre, répétition des quarts, avec thermomètre",
      "src": [
        1
      ]
    },
    "functions": {
      "value": "Indication de l'heure, répétition des quarts, thermomètre",
      "src": [
        0,
        1
      ]
    },
    "location": {
      "value": "Perdue : absente de tout inventaire public ou privé connu ; dernière mention dans les archives Breguet en 1855",
      "src": [
        1
      ]
    },
    "innovations": [
      {
        "text": "Montre à répétition de forme oblongue, très plate selon Breguet, montée sur un bracelet de cheveux tressés de fils d'or : l'une des premières montres-bracelets documentées par des archives d'atelier.",
        "src": [
          0,
          1
        ]
      },
      {
        "text": "Les registres Breguet nomment dix-sept artisans ayant travaillé sur la pièce pendant environ deux ans et demi.",
        "src": [
          1
        ]
      }
    ],
    "context": [
      {
        "text": "Caroline Murat, sœur de Napoléon et reine de Naples, était cliente d'Abraham-Louis Breguet. Le 8 juin 1810, elle commanda deux garde-temps, dont une répétition oblongue destinée à être portée au poignet, devisée 5 000 francs.",
        "src": [
          1
        ]
      },
      {
        "text": "Une facture de 4 800 francs, soit 200 francs de moins que le devis, fut établie le 5 décembre 1811 ; la montre fut terminée le 21 décembre 1812. Le site de Breguet résume : commande en 1810, paiement en 1811, livraison en 1812.",
        "src": [
          0,
          1
        ]
      }
    ],
    "anecdotes": [
      {
        "text": "Le 8 mars 1849, la comtesse Rasponi (Louise Murat, fille de Caroline) envoya la montre en réparation ; elle lui fut rendue le 27 mars 1849 contre 80 francs.",
        "src": [
          1
        ]
      },
      {
        "text": "En 1855, la montre revint à l'atelier pour une nouvelle réparation : c'est la dernière trace qu'en conservent les archives Breguet.",
        "src": [
          1
        ]
      }
    ],
    "sources": [
      {
        "title": "First purchase by Caroline Murat, Queen of Naples",
        "publisher": "Breguet (site officiel, rubrique histoire de la maison)",
        "url": "https://breguet.com/en/breguet-house/1801-1823/first-purchase-caroline-murat-queen-naples"
      },
      {
        "title": "The first Wristwatch",
        "publisher": "WorldTempus (article signé Emmanuel Breguet, historien de la maison)",
        "url": "https://en.worldtempus.com/article/watches/trends-and-style/breguet-the-first-wristwatch-22869.html",
        "date": "2016-11-15"
      }
    ],
    "notes": [
      "L’objet est perdu : aucune photographie ni aucun dessin de son aspect ne sont connus. Toute représentation serait une reconstitution.",
      "Le détail des dates et des prix vient d’un article d’Emmanuel Breguet, historien de la maison, fondé sur les archives.",
      "« Première montre-bracelet » est une revendication de la maison ; il est plus juste de parler de l’une des premières montres-bracelets documentées."
    ]
  },
  {
    "id": "cartier-santos",
    "category": "premiers-bracelets",
    "name": "Cartier Santos (Santos-Dumont)",
    "year": "1904 – 1911",
    "manufacture": {
      "value": "Cartier (Paris)",
      "src": [
        0,
        1,
        2
      ]
    },
    "model": {
      "value": "Santos-Dumont : montre-bracelet à boîtier carré créée par Louis Cartier pour l'aviateur Alberto Santos-Dumont (version d'origine de 1904, puis versions commerciales à partir de 1911)",
      "src": [
        1,
        2
      ]
    },
    "date": {
      "value": "1911 (création de la pièce unique pour Santos-Dumont en 1904)",
      "src": [
        0,
        1,
        2
      ],
      "kind": "commercialisation"
    },
    "innovations": [
      {
        "text": "Montre conçue pour être portée au poignet par un aviateur, qui pouvait lire l'heure sans lâcher les commandes. WorldTempus la décrit comme « la première montre moderne conçue pour le poignet ».",
        "src": [
          1,
          2
        ]
      },
      {
        "text": "Boîtier carré, choix peu courant dans un monde de montres rondes.",
        "src": [
          2
        ]
      }
    ],
    "context": [
      {
        "text": "Vers 1904, Alberto Santos-Dumont, pionnier brésilien de l'aviation installé à Paris, demanda à son ami Louis Cartier une montre qui lui laisse les mains libres en vol. Jusqu'en 1911, il fut le seul à porter ce modèle.",
        "src": [
          1
        ]
      },
      {
        "text": "En 1911, Cartier commercialisa le modèle dans sa boutique parisienne, en plusieurs variantes en platine ou en or jaune, avec un boîtier d'environ 24,8 × 34,8 mm. Le mouvement provenait d'un partenaire extérieur, Jaeger selon les sources consultées.",
        "src": [
          0,
          1
        ]
      }
    ],
    "anecdotes": [
      {
        "text": "Le fonds de la Collection Cartier conserve une montre-bracelet Santos-Dumont de Cartier Paris datée de 1912.",
        "src": [
          2
        ]
      },
      {
        "text": "En 1978, la Santos de Cartier fut relancée avec vis apparentes et bracelet intégré, et associa pour la première fois l'or et l'acier.",
        "src": [
          2
        ]
      }
    ],
    "sources": [
      {
        "title": "History of the Pilot Watch – Part I – Cartier Santos 1904",
        "publisher": "Monochrome Watches (Max E. Reddick)",
        "url": "https://monochrome-watches.com/history-of-the-pilot-watch-part-i-cartier-santos-1904/",
        "date": "2012-10-23"
      },
      {
        "title": "The World's First Pilot's Watch: Cartier Santos-Dumont 1904 To 2018",
        "publisher": "Quill & Pad (George Cramer)",
        "url": "https://quillandpad.com/2024/01/17/the-worlds-first-pilots-watch-cartier-santos-dumont-1904-to-2018-reprise-2/",
        "date": "2018-12-06 (republié le 2024-01-17)"
      },
      {
        "title": "Santos de Cartier, the Flight Line of an Icon",
        "publisher": "WorldTempus (Marine Ulrich)",
        "url": "https://en.worldtempus.com/article/watch-knowledge/santos-de-cartier-flight-line-icon-cartier-81721.html",
        "date": "2026-01-10"
      }
    ],
    "image": {
      "path": "images/musee/cartier-santos.jpg",
      "caption": "Santos de Cartier Galbée exposée au Design Museum de Londres sous la mention « dessinée par Louis Cartier, 1904 ». C’est une version moderne (mouvement automatique, guichet de date), pas un exemplaire de 1904.",
      "author": "Daderot",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:Santos_de_Cartier_Galbee,_designed_by_Louis_Cartier,_1904_-_Design_Museum,_Kensington_-_London_-_DSC01585.jpg"
    },
    "notes": [
      "La montre de 1904 offerte à Santos-Dumont n’est pas localisée.",
      "Les sources ne s’accordent pas sur le fournisseur du mouvement (Edmond Jaeger, ou une formulation plus tardive) ; aucun calibre n’est documenté.",
      "Le titre de « première montre d’aviateur » est une revendication courante, non comparée ici aux montres-bracelets militaires antérieures."
    ]
  },
  {
    "id": "rolex-oyster",
    "category": "premiers-bracelets",
    "name": "Rolex Oyster (1926)",
    "year": "1926",
    "manufacture": {
      "value": "Rolex (Hans Wilsdorf), mouvements et boîtiers produits avec la fabrique Aegler",
      "src": [
        0
      ]
    },
    "model": {
      "value": "Oyster : premier boîtier étanche de Rolex, présenté en 1926. Le premier modèle cité ici est l'exemplaire « Companion Oyster » de Mercedes Gleitze, boîtier octogonal en or 9 carats",
      "src": [
        0,
        1
      ]
    },
    "reference": {
      "value": "Réf. 34075 (exemplaire « Companion Oyster » de Mercedes Gleitze, catalogué par Sotheby's)",
      "src": [
        1
      ]
    },
    "date": {
      "value": "Dépôt du nom « Oyster » le 29 juillet 1926 ; demande de brevet suisse pour le boîtier le 21 septembre 1926, accordée sous le n° CH 120851 le 16 juin 1927",
      "src": [
        0
      ],
      "kind": "brevet"
    },
    "calibre": {
      "value": "Exemplaire Gleitze : mouvement 9 ¾ lignes de type savonnette, porté au cal. 600, 17 rubis, « patented super balance » (description Sotheby's)",
      "src": [
        1
      ]
    },
    "innovations": [
      {
        "text": "Boîtier hermétique, étanche à l'eau et à la poussière, protégeant le mouvement. Rolex le baptisa « Oyster » (huître).",
        "src": [
          0,
          3
        ]
      },
      {
        "text": "La couronne de remontoir vissée, point faible de l'étanchéité, fut mise au point pour Wilsdorf par les techniciens d'Aegler.",
        "src": [
          0
        ]
      }
    ],
    "context": [
      {
        "text": "Dans les années 1920, la poussière et l'humidité qui entraient par la couronne et les joints de boîte étaient l'un des grands problèmes de la montre-bracelet. Hans Wilsdorf déposa le nom « Oyster » en juillet 1926 et fit breveter un boîtier étanche, demandé en septembre 1926 et accordé en juin 1927.",
        "src": [
          0
        ]
      },
      {
        "text": "Le 7 octobre 1927, Mercedes Gleitze devint la première Britannique à traverser la Manche à la nage, à sa huitième tentative. Rolex saisit l'occasion de mettre à l'épreuve sa nouvelle montre étanche.",
        "src": [
          2
        ]
      }
    ],
    "anecdotes": [
      {
        "text": "Une autre nageuse ayant revendiqué une traversée qui s'avéra frauduleuse, Mercedes Gleitze tenta une « nage de justification » le 21 octobre 1927 dans une eau beaucoup plus froide. Elle ne put l'achever, mais l'Oyster, attachée autour de son cou, résista.",
        "src": [
          1,
          2
        ]
      },
      {
        "text": "Le fond de l'exemplaire Sotheby's porte l'inscription « Miss M. Gleitze The Companion \"Oyster\". Vindication Channel Swim. October 21st. 1927 ». La mention « Patent Pending » estampée à l'intérieur du fond indique une fabrication en 1926, avant l'obtention du brevet. Les poinçons d'importation de Glasgow datent de 1926/1927.",
        "src": [
          1
        ]
      },
      {
        "text": "Cet exemplaire (or 9 carats, boîtier octogonal à anses fil, 31 × 27 mm) a été mis en vente par Sotheby’s à Genève en 2025.",
        "src": [
          1
        ]
      }
    ],
    "sources": [
      {
        "title": "Blog: Rolex Oyster",
        "publisher": "VintageWatchstraps (David Boettcher)",
        "url": "https://vintagewatchstraps.com/blogoyster.php"
      },
      {
        "title": "'The Companion Oyster' Mercedes Gleitze Rolex Oyster (lot 134)",
        "publisher": "Sotheby's, Important Watches Part I, Genève",
        "url": "https://www.sothebys.com/en/buy/auction/2025/important-watches-part-i-ge2504/the-companion-oyster-mercedes-gleitze-rolex-oyster",
        "date": "2025"
      },
      {
        "title": "Mercedes Gleitze",
        "publisher": "Wikipedia (en)",
        "url": "https://en.wikipedia.org/wiki/Mercedes_Gleitze"
      },
      {
        "title": "Rolex Oyster",
        "publisher": "Wikipedia (en)",
        "url": "https://en.wikipedia.org/wiki/Rolex_Oyster"
      }
    ],
    "image": {
      "path": "images/musee/rolex-oyster.jpg",
      "caption": "Rolex Oyster Perpetual « bubbleback » réf. 2940, années 1940 : boîtier Oyster d’une génération postérieure. Ce n’est ni le modèle de 1926 ni la montre de Mercedes Gleitze.",
      "author": "EMore98",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:Rolex_bubbleback_ref._2940_anni_Quaranta.jpg"
    },
    "notes": [
      "Aucune page officielle Rolex n’a pu être consultée ; les dates de dépôt et de brevet viennent d’un chercheur (D. Boettcher).",
      "La référence et le calibre indiqués sont ceux de l’exemplaire de Mercedes Gleitze, catalogué comme prototype de présérie ; ils ne valent pas pour toute la production.",
      "Un brevet de couronne racheté par Wilsdorf en 1926 est souvent associé à l’Oyster ; selon Boettcher, il ne fut pas utilisé dans le boîtier."
    ]
  },
  {
    "id": "harwood-automatique",
    "category": "premiers-bracelets",
    "name": "Montre-bracelet automatique Harwood",
    "year": "1924 – 1926",
    "manufacture": {
      "value": "Fortis (Granges/Grenchen) avec A. Schild, pour la Harwood Self-Winding Watch Co. ; Blancpain sous licence à partir de 1928 pour le marché français",
      "src": [
        0,
        1,
        2
      ]
    },
    "model": {
      "value": "Harwood Automatic",
      "src": [
        0
      ]
    },
    "date": {
      "value": "Brevet suisse n° 106583 publié le 1er septembre 1924 ; présentation à la Foire de Bâle en 1926 ; premières livraisons Fortis le 13 juillet 1926",
      "src": [
        0,
        1,
        2
      ],
      "kind": "brevet"
    },
    "calibre": {
      "value": "Exemplaire Antiquorum (années 1930) : 10 ½ lignes, signé Blancpain, 15 rubis, échappement à ancre, balancier bimétallique coupé",
      "src": [
        1
      ]
    },
    "movementType": {
      "value": "Mécanique à remontage automatique par masse oscillante à course limitée, frappant des butoirs à ressort à chaque extrémité (système dit « à butoirs », bumper)",
      "src": [
        0,
        1
      ]
    },
    "functions": {
      "value": "Heures, minutes ; mise à l'heure par rotation de la lunette (aucune couronne)",
      "src": [
        0,
        1,
        2
      ]
    },
    "innovations": [
      {
        "text": "Considérée comme la première montre-bracelet automatique produite en série.",
        "src": [
          0
        ]
      },
      {
        "text": "Le boîtier n'a pas de couronne : la mise à l'heure se fait en tournant la lunette, ce qui supprime le tube de remontoir, principal point d'entrée de l'eau et de la poussière.",
        "src": [
          0,
          1,
          2
        ]
      }
    ],
    "context": [
      {
        "text": "John Harwood, horloger-rhabilleur britannique, constata que la plupart des pannes de montres-bracelets venaient de la poussière et de l'humidité entrées par la couronne. Avec son associé financier Harry Cutts, il mit au point une montre-bracelet à remontage automatique et obtint un brevet suisse, publié le 1er septembre 1924.",
        "src": [
          0,
          1
        ]
      },
      {
        "text": "Walter Vogt, de Fortis à Granges, accepta de la produire avec A. Schild. Les premières montres quittèrent la manufacture le 13 juillet 1926, après une présentation à la Foire de Bâle la même année.",
        "src": [
          0,
          1,
          2
        ]
      }
    ],
    "anecdotes": [
      {
        "text": "Environ 30 000 montres automatiques Harwood furent produites à la fin des années 1920.",
        "src": [
          0
        ]
      },
      {
        "text": "Fondée en 1928, la Harwood Self-Winding Watch Company fit faillite en septembre 1931, en pleine crise économique. Les montres étaient difficiles à produire en grande série et délicates à l'usage.",
        "src": [
          2
        ]
      },
      {
        "text": "En 1956, Rolex publia une rectification dans le Sunday Express de Londres, reconnaissant publiquement le rôle de Harwood.",
        "src": [
          0
        ]
      }
    ],
    "sources": [
      {
        "title": "The First Automatic Wristwatch",
        "publisher": "Fortis (site officiel de la manufacture)",
        "url": "https://www.fortis-swiss.com/pages/the-first-automatic-wristwatch"
      },
      {
        "title": "Harwood, 1930's. Fine and rare, tonneau-shaped, self-winding, silver gentleman's wristwatch with power reserve indication (lot 258)",
        "publisher": "Antiquorum, Important Jewelry, Watches and Wristwatches, Hong Kong",
        "url": "https://catalog.antiquorum.swiss/en/lots/lot-82-258?page=0",
        "date": "1999-06-07"
      },
      {
        "title": "John Harwood (watchmaker)",
        "publisher": "Wikipedia (en)",
        "url": "https://en.wikipedia.org/wiki/John_Harwood_(watchmaker)"
      },
      {
        "title": "File:Automatic Watch.jpg (Deutsches Uhrenmuseum, inv. 47-3543)",
        "publisher": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Automatic_Watch.jpg",
        "date": "2011-10-04"
      }
    ],
    "image": {
      "path": "images/musee/harwood-automatique.jpg",
      "caption": "Montre-bracelet automatique Harwood, exemplaire du Deutsches Uhrenmuseum (même modèle).",
      "author": "Museumsfoto, Deutsches Uhrenmuseum",
      "license": "CC BY 3.0 de",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0/de/deed.en",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:Automatic_Watch.jpg"
    },
    "notes": [
      "Premières livraisons en 1926 selon Fortis ; 1928 correspond à la création de la Harwood Self-Winding Watch Co. et à la licence Blancpain.",
      "Le calibre indiqué est celui d’un exemplaire des années 1930 signé Blancpain, pas celui des premières Fortis.",
      "Des montres de poche à remontage automatique existaient dès le XVIIIᵉ siècle : la primauté porte sur la montre-bracelet produite en série."
    ]
  },
  {
    "id": "longines-lindbergh",
    "category": "militaires",
    "name": "Longines Lindbergh Hour Angle Watch",
    "year": "1931",
    "manufacture": {
      "value": "Longines (Saint-Imier), distribuée aux États-Unis par Longines-Wittnauer",
      "src": [
        0,
        1,
        4
      ]
    },
    "model": {
      "value": "Lindbergh Hour Angle Watch, montre de navigation aérienne conçue sur les indications de Charles Lindbergh",
      "src": [
        0,
        1
      ]
    },
    "date": {
      "value": "1931 (première production) ; dessins de Lindbergh envoyés fin 1930",
      "src": [
        0,
        1
      ],
      "kind": "commercialisation"
    },
    "calibre": {
      "value": "18.69N (exemplaire de 1931 vendu par Phillips ; également sur un exemplaire de 1936, 15 rubis). Un exemplaire de 1944 utilise le cal. 37.9 (17 rubis)",
      "src": [
        1,
        2,
        3
      ]
    },
    "movementType": {
      "value": "Mécanique à remontage manuel",
      "src": [
        1,
        2,
        3
      ]
    },
    "functions": {
      "value": "Heures, minutes, secondes ; lunette tournante graduée pour mesurer l'angle horaire, cadran central rotatif pour synchroniser la montre sur un signal horaire",
      "src": [
        0,
        3
      ]
    },
    "innovations": [
      {
        "text": "Instrument de navigation aérienne : avec un sextant et un almanach nautique, la lunette tournante et le cadran central rotatif permettaient de calculer l'angle horaire du Soleil, donc la longitude et la position géographique.",
        "src": [
          0,
          3
        ]
      },
      {
        "text": "Perfectionnement du système plus simple de réglage des secondes de Weems, qui servait à synchroniser une montre sur un signal radio.",
        "src": [
          3
        ]
      }
    ],
    "context": [
      {
        "text": "Après sa traversée de l'Atlantique en 1927, Charles Lindbergh étudia la navigation astronomique, notamment auprès de Philip Van Horn Weems. Fin 1930, il envoya ses dessins à John Heinmüller, président de la Fédération aéronautique internationale et directeur de Longines-Wittnauer aux États-Unis.",
        "src": [
          0,
          1
        ]
      },
      {
        "text": "Un premier prototype fut prêt en cinq mois environ. La montre, produite à partir de 1931, devint un outil de référence pour une génération de pilotes et de navigateurs.",
        "src": [
          0,
          1,
          2
        ]
      }
    ],
    "anecdotes": [
      {
        "text": "Un exemplaire en argent de 47 mm, à calibre 18.69N, fabriqué la première année de production, a été vendu par Phillips à Genève en mai 2015 avec un extrait d'archives : il avait été vendu le 22 décembre 1931 à Perusset, agent de la marque pour la France.",
        "src": [
          1
        ]
      },
      {
        "text": "Le Smithsonian National Air and Space Museum conserve une Hour Angle Longines-Wittnauer (n° d'acquisition 2012-0026), photographiée pour l'exposition « Time and Navigation ».",
        "src": [
          4
        ]
      }
    ],
    "sources": [
      {
        "title": "Charles Lindbergh (Pioneer spirits)",
        "publisher": "Longines (magazine officiel)",
        "url": "https://www.longines.com/en-gb/magazine/pioneer-spirits/charles-lindbergh"
      },
      {
        "title": "Longines « Lindbergh Hour Angle », 1931 (lot 86)",
        "publisher": "Phillips, The Watch Auction: One, Genève",
        "url": "https://phillips.com/detail/longines/CH080215/86",
        "date": "2015-05"
      },
      {
        "title": "Longines « Lindbergh Hour Angle », 1936 (lot 223)",
        "publisher": "Phillips",
        "url": "https://www.phillips.com/detail/longines/96499"
      },
      {
        "title": "Longines « Lindbergh Hour Angle », 1944 (lot 61)",
        "publisher": "Phillips",
        "url": "https://www.phillips.com/detail/longines/179843"
      },
      {
        "title": "File:Wristwatch, Hour Angle, Lindbergh, King Collection - DPLA - 48cd2a784bc2d3d4768d0a357ac04d32.jpg",
        "publisher": "Wikimedia Commons / Smithsonian National Air and Space Museum (via DPLA)",
        "url": "https://commons.wikimedia.org/wiki/File:Wristwatch,_Hour_Angle,_Lindbergh,_King_Collection_-_DPLA_-_48cd2a784bc2d3d4768d0a357ac04d32.jpg",
        "date": "2013-01-04 (photographie)"
      }
    ],
    "image": {
      "path": "images/musee/longines-lindbergh.jpg",
      "caption": "Montre Hour Angle « Lindbergh » de Longines-Wittnauer conservée dans la collection nationale du National Air and Space Museum (Smithsonian), parmi les objets consacrés à Lindbergh.",
      "author": "National Air and Space Museum, Smithsonian Institution",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:Wristwatch,_Hour_Angle,_Lindbergh,_King_Collection_-_DPLA_-_48cd2a784bc2d3d4768d0a357ac04d32.jpg"
    },
    "notes": [
      "Le calibre est relevé par Phillips sur des exemplaires vendus aux enchères ; Longines ne le précise pas.",
      "Le début de production est daté de 1931 par Longines ; certains documents évoquent la fin 1930.",
      "Montre de navigation aérienne, utilisée par des aviateurs civils et militaires ; elle est classée ici parmi les instruments militaires et aéronautiques."
    ]
  },
  {
    "id": "iwc-grande-aviateur",
    "category": "militaires",
    "name": "IWC Grande Montre d'Aviateur (Big Pilot's Watch, 1940)",
    "year": "1940",
    "manufacture": {
      "value": "IWC Schaffhausen (International Watch Co.)",
      "src": [
        0,
        1
      ]
    },
    "model": {
      "value": "Grande Montre d'Aviateur (Big Pilot's Watch / « Grosse Fliegeruhr »), montre d'observation pour l'aviation allemande",
      "src": [
        0,
        1
      ]
    },
    "reference": {
      "value": "IW431 (réf. 431)",
      "src": [
        0,
        1
      ]
    },
    "date": {
      "value": "1940, livraison à la Luftwaffe",
      "src": [
        0
      ],
      "kind": "commercialisation"
    },
    "calibre": {
      "value": "52 T.S.C. (« H/52 T.S.C. » selon IWC ; « 52T 19‴ H6 SC » selon Monochrome)",
      "src": [
        0,
        1
      ]
    },
    "movementType": {
      "value": "Mécanique, mouvement de montre de poche de la famille du calibre 52 (19 lignes), adapté de la petite seconde à une seconde centrale à entraînement indirect",
      "src": [
        1
      ]
    },
    "functions": {
      "value": "Heures, minutes, secondes centrales",
      "src": [
        1
      ]
    },
    "innovations": [
      {
        "text": "Boîtier de 55 mm de diamètre, 16,5 mm d'épaisseur et 183 g : la plus grande montre-bracelet de l'histoire d'IWC.",
        "src": [
          0,
          1
        ]
      },
      {
        "text": "Calibre de montre de poche modifié pour une seconde centrale indirecte. Grosse couronne conique manœuvrable avec des gants, cadran noir à chiffres arabes et aiguilles luminescents.",
        "src": [
          1
        ]
      }
    ],
    "context": [
      {
        "text": "La montre répondait au cahier des charges de l'aviation militaire allemande pour une montre d'observation (Beobachtungsuhr, « B-Uhr »). IWC était l'un des cinq fournisseurs officiels de ce type de montre.",
        "src": [
          1
        ]
      },
      {
        "text": "Le calibre 52 descendait d'une lignée de mouvements de poche introduite à Schaffhouse à la fin du XIXe siècle. Un dernier lot de 1 200 calibres 52 T.S.C. fut produit en 1940, pour la réf. 431 et pour des montres de pont de la Royal Navy.",
        "src": [
          1
        ]
      }
    ],
    "anecdotes": [
      {
        "text": "La réf. 431 fut produite à 1 000 exemplaires. Une même série de mouvements équipa donc des montres livrées aux deux camps de la guerre.",
        "src": [
          0,
          1
        ]
      },
      {
        "text": "Selon Monochrome, le cadran reprenait la disposition « Baumuster A » et s'inspirait des tableaux de bord du Junkers Ju 52.",
        "src": [
          1
        ]
      }
    ],
    "sources": [
      {
        "title": "Pilot's Watches – Historical References",
        "publisher": "IWC Schaffhausen (dossier de presse SIHH 2019)",
        "url": "https://press.iwc.com/iwc-sihh2019-historicalreferences-en/",
        "date": "2019"
      },
      {
        "title": "Complete History of the IWC Big Pilot Collection (Evergreen, In-Depth)",
        "publisher": "Monochrome Watches (Denis Peshkov)",
        "url": "https://monochrome-watches.com/complete-history-of-the-iwc-big-pilot-collection-evergreen-in-depth/",
        "date": "2025-07-18"
      }
    ],
    "image": {
      "path": "images/musee/iwc-grande-aviateur.jpg",
      "caption": "IWC Big Pilot actuelle, édition limitée « Antoine de Saint-Exupéry ». Héritière du modèle de 1940, ce n’est pas une montre d’époque.",
      "author": "Ferengi (photographie), Pittigrilli et NearEMPTiness (recadrage et retouche)",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:IWC_Big_Pilot_St_Exupery_Edition_(cropped).jpg"
    },
    "notes": [
      "La fréquence et la réserve de marche du calibre 52 T.S.C. ne sont pas publiées ; les valeurs qui circulent concernent la réédition de 2016.",
      "La dénomination du calibre varie selon les sources (« H/52 T.S.C. », « 52T 19‴ H6 SC »)."
    ]
  },
  {
    "id": "www-dirty-dozen",
    "category": "militaires",
    "name": "Montres W.W.W. de l'armée britannique, dites « Dirty Dozen »",
    "year": "1945",
    "manufacture": {
      "value": "Douze maisons suisses : Buren, Cyma, Eterna, Grana, IWC, Jaeger-LeCoultre, Lemania, Longines, Omega, Record, Timor, Vertex",
      "src": [
        0,
        1
      ]
    },
    "model": {
      "value": "W.W.W. (« Watch, Wristlet, Waterproof »), selon la spécification du War Office R.S./Prov/4373A",
      "src": [
        0
      ]
    },
    "date": {
      "value": "1945 (spécification formellement approuvée et commande du ministère britannique)",
      "src": [
        0,
        1
      ],
      "kind": "commande"
    },
    "calibre": {
      "value": "Selon le fabricant : Buren 462, Cyma 234, Eterna 520, Grana KF320, Jaeger-LeCoultre 479, Lemania 27A, Longines 12.68Z, IWC 83, Omega 30T2, Record 022K, Timor 6060, Vertex 59",
      "src": [
        0
      ]
    },
    "movementType": {
      "value": "Mécanique, 15 rubis",
      "src": [
        0
      ]
    },
    "functions": {
      "value": "Heures, minutes, petite seconde",
      "src": [
        0
      ]
    },
    "innovations": [
      {
        "text": "Spécification militaire commune à douze fabricants : cadran noir mat, chiffres arabes, aiguilles et index luminescents, piste des minutes de type « chemin de fer », petite seconde, verre en plexiglas résistant aux chocs, boîtier étanche et antichoc.",
        "src": [
          0,
          1
        ]
      },
      {
        "text": "Marquage militaire : flèche britannique (broad arrow) sur le cadran et le fond, et mention W.W.W.",
        "src": [
          0
        ]
      }
    ],
    "context": [
      {
        "text": "À la fin de la Seconde Guerre mondiale, le ministère britannique chargé de l'armée chercha des montres-bracelets étanches, résistantes aux chocs et précises pour ses troupes. Treize fabricants suisses furent sollicités ; douze livrèrent.",
        "src": [
          0,
          1
        ]
      },
      {
        "text": "Selon Fratello, environ 150 000 montres furent produites au total, de 1 000-1 500 pièces pour Grana à environ 25 000 pour Omega et pour Record.",
        "src": [
          1
        ]
      }
    ],
    "anecdotes": [
      {
        "text": "Enicar fut le treizième fabricant sollicité mais ne livra pas ; le groupe compte donc exactement douze maisons, d'où le surnom de « Dirty Dozen ».",
        "src": [
          1
        ]
      },
      {
        "text": "Grana est la plus rare de la série, avec une production estimée entre 1 000 et 5 000 pièces selon Wikipedia.",
        "src": [
          0
        ]
      }
    ],
    "sources": [
      {
        "title": "Waterproof wristlet watch",
        "publisher": "Wikipedia (en), qui cite notamment K. Knirim, British Military Timepieces (2009), et Z. M. Wesolowski, Concise Guide to Military Timepieces (1999)",
        "url": "https://en.wikipedia.org/wiki/Waterproof_wristlet_watch"
      },
      {
        "title": "A Brief History Of The Dirty Dozen Military Wristwatches",
        "publisher": "Fratello Watches (Thomas Van Straaten)",
        "url": "https://www.fratellowatches.com/a-brief-history-of-the-dirty-dozen-military-wristwatches/",
        "date": "2023-04-08"
      }
    ],
    "image": {
      "path": "images/musee/www-dirty-dozen.jpg",
      "caption": "Cadran d’une montre Eterna marquée de la flèche (« broad arrow ») des biens militaires britanniques, décrite par l’auteur de la photographie comme une « Waterproof wristlet ». Eterna fut l’une des douze maisons de la commande W.W.W.",
      "author": "Stephenjh",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:Eterna_(2)_edited.jpg"
    },
    "notes": [
      "Le sens de « W.W.W. » diffère selon les sources (« Watch, Wristlet, Waterproof » ou « Wrist Watch Waterproof »).",
      "Les quantités par fabricant sont des estimations de collectionneurs.",
      "Fiche établie sur des sources secondaires ; aucune archive du ministère n’a été consultée."
    ]
  },
  {
    "id": "panerai-radiomir",
    "category": "plongee",
    "name": "Panerai Radiomir (prototype de 1936 pour la Regia Marina)",
    "year": "1936",
    "manufacture": {
      "value": "Officine Panerai (Florence) ; mouvements fournis et signés par Rolex",
      "src": [
        3,
        4,
        1
      ]
    },
    "model": {
      "value": "Radiomir",
      "src": [
        0,
        1,
        3
      ]
    },
    "reference": {
      "value": "2533 (premier prototype du Radiomir)",
      "src": [
        0,
        1,
        3
      ]
    },
    "date": {
      "value": "1936 (prototype livré à la Marine royale italienne, mars 1936 selon la Marine) ; mise en service en 1938",
      "src": [
        2,
        3,
        0
      ],
      "kind": "présentation"
    },
    "movementType": {
      "value": "mécanique à remontage manuel (mouvement fourni et signé par Rolex)",
      "src": [
        4
      ]
    },
    "location": {
      "value": "Collection patrimoniale de Panerai (pièce de présentation réf. 2533)",
      "src": [
        3
      ]
    },
    "innovations": [
      {
        "text": "Cadran rendu lumineux par le « Radiomir », une poudre à base de radium que Panerai employait déjà pour les cadrans des instruments de visée de la marine.",
        "src": [
          0,
          1
        ]
      },
      {
        "text": "La matière lumineuse Radiomir avait été brevetée en France en 1916 ; elle a donné son nom à la montre.",
        "src": [
          4
        ]
      },
      {
        "text": "Boîtier coussin de 47 mm conçu pour rester lisible et étanche dans des conditions de plongée extrêmes.",
        "src": [
          4,
          0
        ]
      }
    ],
    "context": [
      {
        "text": "En 1935, le groupe des sous-mariniers de la Marine italienne chercha une montre de plongée lumineuse ; aucun modèle existant ne convenant, la commission reçut en mars 1936 une montre-bracelet Radiomir des Officine Panerai de Florence.",
        "src": [
          2
        ]
      },
      {
        "text": "Vers 1936, la Regia Marina demanda à Panerai, déjà fournisseur d'instruments lumineux, une montre résistant aux conditions sous-marines extrêmes tout en gardant l'heure exacte. Rolex fournit à Panerai ses mouvements de 1936 à 1956.",
        "src": [
          0,
          1,
          3
        ]
      }
    ],
    "anecdotes": [
      {
        "text": "Selon la Marine, ces événements datent de 1936, mais des experts et collectionneurs estiment que les premières montres de ce type n'apparurent qu'en 1938.",
        "src": [
          2
        ]
      },
      {
        "text": "L'authentification de la date de 1936 repose sur une pièce de présentation unique, la réf. 2533, conservée par Panerai.",
        "src": [
          3
        ]
      },
      {
        "text": "Après la guerre, le boîtier fut agrandi jusqu'à 60 mm pour une commande de la marine égyptienne.",
        "src": [
          4
        ]
      }
    ],
    "sources": [
      {
        "title": "Panerai Ref. 3646 Type D, lot 152 (notice du catalogue)",
        "publisher": "Phillips – Geneva Watch Auction: FOUR",
        "url": "https://www.phillips.com/detail/panerai/102237",
        "date": "11 novembre 2016 (date de vente indiquée dans le titre de la page Phillips)"
      },
      {
        "title": "Panerai Ref. 3646 « California dial », lot 122 (notice du catalogue)",
        "publisher": "Phillips – The Geneva Watch Auction: THREE",
        "url": "https://www.phillips.com/detail/panerai/97925"
      },
      {
        "title": "So-called « Rolex Panerai », Ref. 3646 First Generation, lot 469",
        "publisher": "Antiquorum – Important Collectors' Wristwatches, Pocket Watches & Clocks",
        "url": "https://catalog.antiquorum.swiss/en/lots/officine-panerai-lot-235-469?page=5",
        "date": "8 mai 2010"
      },
      {
        "title": "Radiomir: 80 years of history in seven anecdotes",
        "publisher": "WorldTempus (Olivier Müller)",
        "url": "https://en.worldtempus.com/article/industry-news/brands/panerai-radiomir-80-years-of-history-in-seven-anecdotes-21564.html",
        "date": "27 avril 2016"
      },
      {
        "title": "The Long, Formerly Radioactive History of the Panerai Radiomir",
        "publisher": "GQ (Isaac Wingold), republié par Yahoo News",
        "url": "https://www.yahoo.com/news/long-formerly-radioactive-history-panerai-170957110.html",
        "date": "19 novembre 2019"
      }
    ],
    "image": {
      "path": "images/musee/panerai-radiomir.jpg",
      "caption": "Radiomir de série à cadran « California » (années 1930-1940) : ce n’est pas le prototype 2533.",
      "author": "Piero7",
      "license": "Public domain",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:Radiomircalifornia.jpg"
    },
    "notes": [
      "Datation discutée : 1935 (demande), mars 1936 (livraison selon la Marine), 1938 (premières montres selon des experts).",
      "Le calibre Rolex 618 est documenté pour la référence 3646 qui suit, pas pour le prototype 2533.",
      "Nombre d’exemplaires de la 2533 incertain : « très petit nombre » ou pièce de présentation unique."
    ]
  },
  {
    "id": "blancpain-fifty-fathoms",
    "category": "plongee",
    "name": "Blancpain Fifty Fathoms (1953)",
    "year": "1953",
    "manufacture": {
      "value": "Blancpain",
      "src": [
        0,
        1,
        2
      ]
    },
    "model": {
      "value": "Fifty Fathoms",
      "src": [
        0,
        1,
        2
      ]
    },
    "date": {
      "value": "1953",
      "src": [
        0,
        1,
        2
      ],
      "kind": "présentation"
    },
    "movementType": {
      "value": "mécanique à remontage automatique",
      "src": [
        0,
        1
      ]
    },
    "functions": {
      "value": "heures, minutes, secondes au centre ; lunette tournante de plongée",
      "src": [
        2,
        0
      ]
    },
    "innovations": [
      {
        "text": "Lunette tournante unidirectionnelle, pour éviter qu'une rotation accidentelle ne fausse le temps de plongée mesuré.",
        "src": [
          0,
          2
        ]
      },
      {
        "text": "Mouvement à remontage automatique, afin de limiter les manipulations de la couronne, point faible de l'étanchéité.",
        "src": [
          0,
          1
        ]
      },
      {
        "text": "Couronne à double joint et fond vissé pour l'étanchéité.",
        "src": [
          1,
          0
        ]
      },
      {
        "text": "Cage intérieure en fer doux protégeant le mouvement des champs magnétiques, indispensable pour un usage militaire.",
        "src": [
          1,
          0
        ]
      }
    ],
    "context": [
      {
        "text": "Jean-Jacques Fiechter, directeur de Blancpain de 1950 à 1980 et lui-même plongeur, définit les critères d'une véritable montre de plongée.",
        "src": [
          0,
          1
        ]
      },
      {
        "text": "Le capitaine Robert « Bob » Maloubier et le lieutenant Claude Riffaud, chargés par l'Amirauté et le ministère de la Défense de créer une unité de nageurs de combat, constataient que les montres existantes étaient trop petites, illisibles sous l'eau et prenaient l'eau.",
        "src": [
          1,
          0
        ]
      },
      {
        "text": "Après des essais concluants, la Fifty Fathoms fut adoptée comme équipement de plongée officiel par les nageurs de combat français.",
        "src": [
          1,
          2
        ]
      }
    ],
    "anecdotes": [
      {
        "text": "En 1955, le lieutenant Riffaud, de la Marine nationale, écrivit au distributeur de Blancpain que sa montre avait parfaitement fonctionné à 100 mètres de profondeur et restait suffisamment lisible.",
        "src": [
          1
        ]
      },
      {
        "text": "Blancpain fournit aussi des Fifty Fathoms à l'US Navy par l'intermédiaire de Tornek, un bijoutier new-yorkais.",
        "src": [
          1
        ]
      }
    ],
    "sources": [
      {
        "title": "The Origins of… the Fifty Fathoms by Blancpain",
        "publisher": "WorldTempus",
        "url": "https://en.worldtempus.com/article/watch-reviews/origins-ofthe-fifty-fathoms-blancpain-blancpain-80017.html",
        "date": "21 mars 2025"
      },
      {
        "title": "The Very First Modern Dive Watch Was A Blancpain Fifty Fathoms",
        "publisher": "Fratello (Robert-Jan Broer)",
        "url": "https://www.fratellowatches.com/the-very-first-modern-dive-watch-was-a-blancpain-fifty-fathoms",
        "date": "25 novembre 2022"
      },
      {
        "title": "Blancpain Fifty Fathoms, lot 139 (notice du catalogue)",
        "publisher": "Phillips – The Watch Auction: One",
        "url": "https://phillips.com/detail/blancpain/CH080215/139"
      }
    ],
    "image": {
      "path": "images/musee/blancpain-fifty-fathoms.jpg",
      "caption": "Calibre A. Schild 1361 N dans une Fifty Fathoms ancienne (exemplaire non daté).",
      "author": "EMore98",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:Calibro_automatico_Adolf_Schild_1361_N_montato_su_un_Blancpain_Fifty_Fathoms_vintage.jpg"
    },
    "notes": [
      "Le calibre d’origine n’est pas établi : un A. Schild 1361 N est attesté sur un exemplaire de 1958.",
      "L’unité de nageurs de combat est rattachée à l’armée ou à la Marine selon les sources.",
      "Rolex développe le Submariner la même année, d’où des revendications d’antériorité contradictoires."
    ]
  },
  {
    "id": "rolex-submariner",
    "category": "plongee",
    "name": "Rolex Submariner, premières références (6204 / 6205)",
    "year": "1953 – 1954",
    "manufacture": {
      "value": "Rolex",
      "src": [
        0,
        1
      ]
    },
    "model": {
      "value": "Submariner",
      "src": [
        0,
        1
      ]
    },
    "reference": {
      "value": "6204 (première référence, 1953), remplacée dès début 1954 par la 6205",
      "src": [
        0,
        1
      ]
    },
    "date": {
      "value": "1953 (premiers modèles de série achevés) ; présentée au public à la foire de Bâle en 1954",
      "src": [
        0,
        1
      ],
      "kind": "achèvement"
    },
    "calibre": {
      "value": "Rolex A260 (A.260)",
      "src": [
        0,
        1
      ]
    },
    "movementType": {
      "value": "mécanique à remontage automatique",
      "src": [
        0,
        1
      ]
    },
    "innovations": [
      {
        "text": "Rolex présenta le Submariner comme la première montre-bracelet étanche à 100 mètres.",
        "src": [
          0
        ]
      },
      {
        "text": "La seconde série de la réf. 6205 introduisit les aiguilles « Mercedes » devenues caractéristiques des montres de plongée Rolex.",
        "src": [
          0
        ]
      }
    ],
    "context": [
      {
        "text": "L'idée d'une montre sportive mais élégante, étanche et portable au quotidien est attribuée à René-Paul Jeanneret, de Rolex.",
        "src": [
          0,
          1
        ]
      },
      {
        "text": "Rolex considère 1953 comme l'année de naissance du Submariner, quand les premiers modèles de série furent achevés ; ils furent officiellement présentés à la foire de Bâle en 1954, où le public découvrit trois modèles.",
        "src": [
          0,
          1
        ]
      }
    ],
    "anecdotes": [
      {
        "text": "Le boîtier de la 6204 mesure 37 mm et reste mince comparé aux modèles ultérieurs ; la 6205 reçut un boîtier plus épais et une couronne portée à 6 mm.",
        "src": [
          0
        ]
      },
      {
        "text": "Fratello note que Blancpain détenait depuis 1952 un brevet sur la lunette unidirectionnelle de la Fifty Fathoms.",
        "src": [
          1
        ]
      }
    ],
    "sources": [
      {
        "title": "History of the Rolex Submariner – Part 1, The Early References",
        "publisher": "Monochrome Watches (Tom Mulraney)",
        "url": "https://monochrome-watches.com/rolex-submariner-history-part-1-the-early-references/",
        "date": "18 août 2020"
      },
      {
        "title": "The History of the Rolex Submariner",
        "publisher": "Fratello (Robert-Jan Broer)",
        "url": "https://www.fratellowatches.com/the-history-of-the-rolex-submariner/",
        "date": "12 octobre 2020"
      }
    ],
    "image": {
      "path": "images/musee/rolex-submariner.jpg",
      "caption": "Rolex Submariner référence 6204 (identification de l’auteur de la photographie).",
      "author": "Clyde94",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:Il_primo_Rolex_Submariner_del_1953.jpg"
    },
    "notes": [
      "L’ordre des premières références (6204, 6205, 6200) et l’attribution du calibre A260 diffèrent selon les sources.",
      "Étanchéité de la 6204 : 100 m ; des valeurs plus élevées sont citées pour des versions ultérieures."
    ]
  },
  {
    "id": "rolex-deep-sea-special",
    "category": "plongee",
    "name": "Rolex Deep Sea Special (bathyscaphe Trieste, 1960)",
    "year": "1960",
    "manufacture": {
      "value": "Rolex",
      "src": [
        0,
        1
      ]
    },
    "model": {
      "value": "Deep Sea Special (montre expérimentale)",
      "src": [
        0,
        2
      ]
    },
    "reference": {
      "value": "Exemplaire n° 3 (gravure du fond : « ROLEX OYSTER / NO. 3 / DEEP SEA SPECIAL ») ; pas de référence commerciale",
      "src": [
        2,
        0
      ]
    },
    "date": {
      "value": "23 janvier 1960 (plongée du Trieste au fond de la fosse Challenger, fosse des Mariannes)",
      "src": [
        3,
        0
      ],
      "kind": "mission"
    },
    "location": {
      "value": "Smithsonian Institution, Washington (National Museum of American History) — exemplaire n° 3",
      "src": [
        0,
        1,
        2
      ]
    },
    "innovations": [
      {
        "text": "Boîtier spécial et verre bombé très épais conçus pour résister aux pressions extrêmes des grandes profondeurs.",
        "src": [
          0,
          1
        ]
      },
      {
        "text": "Dès 1953, Rolex testa un premier prototype fixé à l'extérieur du bathyscaphe Trieste, à 1 080 m puis 3 150 m.",
        "src": [
          0,
          1
        ]
      }
    ],
    "context": [
      {
        "text": "Le 23 janvier 1960, l'océanographe suisse Jacques Piccard et le lieutenant de l'US Navy Don Walsh atteignirent à bord du Trieste le fond de la fosse Challenger, à 10 916 m sous la surface du Pacifique.",
        "src": [
          3
        ]
      },
      {
        "text": "Une montre Rolex expérimentale, le Deep Sea Special, était fixée à l'extérieur du bathyscaphe pendant cette plongée.",
        "src": [
          0,
          1
        ]
      }
    ],
    "anecdotes": [
      {
        "text": "Rolex produisit ensuite une série commémorative de Deep Sea Special ; l'exemplaire n° 35, achevé en 1966 et équipé du calibre 1570, porte gravées les mentions « 35789 feet / 10908 meters ».",
        "src": [
          1
        ]
      },
      {
        "text": "Le conservateur d'histoire maritime de la Smithsonian a confirmé la gravure du fond de l'exemplaire n° 3, qui se distingue par un cadran blanc.",
        "src": [
          2
        ]
      }
    ],
    "sources": [
      {
        "title": "Conquering The Deep With Rolex",
        "publisher": "Phillips (Alex Ballmer)",
        "url": "https://www.phillips.com/article/85026065/conquering-the-deep-with-rolex",
        "date": "12 octobre 2021"
      },
      {
        "title": "Rolex Deep Sea Special n° 35, lot 248 (notice du catalogue)",
        "publisher": "Phillips – The Geneva Watch Auction: XIV",
        "url": "https://phillips.com/detail/rolex/CH080221/248",
        "date": "2021"
      },
      {
        "title": "The Rolex Deep Sea Special Story of Piccard & Walsh",
        "publisher": "Rolex Passion Report (Philipp)",
        "url": "https://rolexpassionreport.com/?p=5950",
        "date": "1er août 2017"
      },
      {
        "title": "Benchmarks: January 23, 1960: Humans reach the deepest point on Earth",
        "publisher": "EARTH Magazine (Meg Marquardt)",
        "url": "https://www.earthmagazine.org/article/benchmarks-january-23-1960-humans-reach-deepest-point-earth/",
        "date": "20 juin 2016"
      }
    ],
    "image": {
      "path": "images/musee/rolex-deep-sea-special.jpg",
      "caption": "Un Deep Sea Special de 1960 (numéro d’exemplaire non indiqué).",
      "author": "Clyde94",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:Rolex_Deep_Sea_Special_del_1960,_con_cassa_di_dimensioni_maggiorate_e_vetro_spessissimo_per_resistere_alle_elevatissime_pressioni_nei_fondali_oceanici.jpg"
    },
    "notes": [
      "L’exemplaire n° 3 de la Smithsonian est « considéré comme » celui fixé au Trieste (Phillips).",
      "Profondeur : 10 916 m selon EARTH Magazine ; les exemplaires commémoratifs portent 10 908 m.",
      "Le calibre de l’exemplaire n° 3 n’est pas documenté."
    ]
  },
  {
    "id": "breitling-cosmonaute",
    "category": "spatiales",
    "name": "Breitling Navitimer « Cosmonaute » de Scott Carpenter (Aurora 7, 1962)",
    "year": "1962",
    "manufacture": {
      "value": "Breitling",
      "src": [
        0,
        2,
        3,
        4
      ]
    },
    "model": {
      "value": "Navitimer à cadran 24 heures, dit « Cosmonaute »",
      "src": [
        0,
        3,
        4
      ]
    },
    "reference": {
      "value": "809 (référence de série du Cosmonaute)",
      "src": [
        0,
        1
      ]
    },
    "date": {
      "value": "24 mai 1962 (vol orbital Mercury-Atlas 7 « Aurora 7 »)",
      "src": [
        4
      ],
      "kind": "mission"
    },
    "calibre": {
      "value": "cal. 178, 17 rubis (relevé sur une réf. 809 de série de 1967-1968)",
      "src": [
        0
      ]
    },
    "movementType": {
      "value": "chronographe mécanique à remontage manuel",
      "src": [
        0
      ]
    },
    "functions": {
      "value": "heures, minutes sur cadran 24 heures ; chronographe ; règle à calcul circulaire par lunette tournante intérieure",
      "src": [
        0
      ]
    },
    "location": {
      "value": "Archives de la famille Breitling (montre originale, non restaurée)",
      "src": [
        2,
        3,
        4
      ]
    },
    "innovations": [
      {
        "text": "Cadran de 24 heures demandé par Carpenter : en orbite, le jour et la nuit ne permettent plus de distinguer le matin de l'après-midi, et l'affichage devait doubler l'horloge de bord.",
        "src": [
          2,
          3
        ]
      },
      {
        "text": "Lunette élargie, maniable avec des gants, et bracelet métallique extensible pour passer par-dessus la combinaison pressurisée.",
        "src": [
          4,
          2
        ]
      },
      {
        "text": "Présentée comme la première montre de fabrication suisse à avoir volé dans l'espace.",
        "src": [
          4
        ]
      }
    ],
    "context": [
      {
        "text": "Scott Carpenter, sélectionné en 1959 pour le programme Mercury, demanda à Breitling une version 24 heures du Navitimer. Breitling commercialisa en 1961 un premier Navitimer à cadran 24 heures, encore sous la référence 806, puis déposa le nom « Cosmonaute » au second semestre 1961 et lança la production sous la référence 809.",
        "src": [
          0
        ]
      },
      {
        "text": "Le 24 mai 1962, Carpenter devint le deuxième Américain placé en orbite, avec ce chronographe au poignet.",
        "src": [
          4,
          1
        ]
      }
    ],
    "anecdotes": [
      {
        "text": "Après l'amerrissage, la montre, exposée longuement à l'eau de mer, se corroda fortement (cadran et mouvement) ; Carpenter la renvoya à Breitling, qui lui en offrit une neuve.",
        "src": [
          3,
          2,
          4
        ]
      },
      {
        "text": "L'original, resté non restauré et largement oublié dans les archives de la famille Breitling, ne fut révélé qu'en 2022.",
        "src": [
          3,
          4
        ]
      }
    ],
    "sources": [
      {
        "title": "Breitling Ref. 809 Cosmonaute, lot 106 (notice du catalogue)",
        "publisher": "Phillips – Intersect: Online Auction",
        "url": "https://phillips.com/detail/breitling/HK090320/106"
      },
      {
        "title": "Introducing The Breitling Navitimer Cosmonaute 50th Anniversary",
        "publisher": "Watches by SJX",
        "url": "https://watchesbysjx.com/2012/05/introducing-the-breitling-navitimer-cosmonaute-50th-anniversary.html",
        "date": "25 mai 2012"
      },
      {
        "title": "Stories of Breitling: Cosmonaute",
        "publisher": "Breitling",
        "url": "https://www.breitling.com/au-en/140-years/stories-of-breitling/cosmonaute/"
      },
      {
        "title": "Hands-On: New Breitling Navitimer Cosmonaute & The Incredible Story Behind It",
        "publisher": "aBlogtoWatch (David Bredan)",
        "url": "https://ablogtowatch.com/hands-on-new-breitling-navitimer-cosmonaut-incredible-story",
        "date": "24 mai 2022"
      },
      {
        "title": "Breitling Navitimer Cosmonaute Scott Carpenter Centenary (article)",
        "publisher": "collectSPACE",
        "url": "http://www.collectspace.com//news/news-052725a-breitling-navitimer-cosmonaute-carpenter-centenary.html",
        "date": "27 mai 2025"
      }
    ],
    "image": {
      "path": "images/musee/breitling-cosmonaute.jpg",
      "caption": "Breitling Navitimer Cosmonaute moderne (édition commémorative « 1962 »), photographiée à Vienne en 2013. Elle montre le cadran de 24 heures du modèle, mais ce n’est ni la montre de Scott Carpenter ni un exemplaire de 1962.",
      "author": "Ralf Roletschek",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:Breitling_Navitimer_Cosmonaute_chronograph_watch.jpg"
    },
    "notes": [
      "La référence exacte de la montre de Carpenter n’est pas confirmée : 809 est la référence de série du Cosmonaute, mais le premier Navitimer 24 heures de 1961 portait encore la référence 806.",
      "Le calibre indiqué est relevé sur une 809 de série de 1967-1968, pas sur l’exemplaire de Carpenter."
    ]
  },
  {
    "id": "omega-speedmaster-apollo-11",
    "category": "spatiales",
    "name": "Omega Speedmaster Professional d'Apollo 11",
    "year": "1969",
    "manufacture": {
      "value": "Omega",
      "src": [
        0,
        3
      ]
    },
    "model": {
      "value": "Speedmaster Professional",
      "src": [
        1,
        5
      ]
    },
    "reference": {
      "value": "ST 105.012 (montres d'Armstrong et d'Aldrin) ; la réf. 105.003 est celle qualifiée par la NASA en 1965",
      "src": [
        0,
        1,
        2
      ]
    },
    "date": {
      "value": "juillet 1969 (mission Apollo 11) ; qualification NASA à l'issue des essais achevés le 1er mars 1965",
      "src": [
        3,
        0,
        5
      ],
      "kind": "mission"
    },
    "calibre": {
      "value": "Omega 321",
      "src": [
        0,
        4
      ]
    },
    "movementType": {
      "value": "chronographe mécanique à remontage manuel, commande par roue à colonnes",
      "src": [
        4
      ]
    },
    "frequency": {
      "value": "18 000 alternances/heure (2,5 Hz)",
      "src": [
        4
      ]
    },
    "powerReserve": {
      "value": "env. 44 heures",
      "src": [
        4
      ]
    },
    "functions": {
      "value": "heures, minutes, chronographe",
      "src": [
        4,
        5
      ]
    },
    "location": {
      "value": "National Air and Space Museum (Smithsonian), Washington — chronographe d'Armstrong, inv. A19731247000, exposition « Destination Moon » ; celui d'Aldrin est perdu",
      "src": [
        3,
        2
      ]
    },
    "innovations": [
      {
        "text": "Seule montre à passer la batterie d'essais de la NASA (onze épreuves : températures, vide, humidité, corrosion, chocs, accélération, pression, vibrations, bruit) ; la Rolex réf. 6238 échoua au test d'humidité et la Longines-Wittnauer 235T échoua également.",
        "src": [
          1
        ]
      },
      {
        "text": "Exigences de la NASA : remontage manuel, étanchéité, résistance aux chocs, antimagnétisme, tenue entre 0 et 200 °F et accélérations jusqu'à 12 g.",
        "src": [
          3
        ]
      },
      {
        "text": "Le calibre 321, issu du projet CH27 C12 (Lemania 2310), à roue à colonnes et 17 rubis, équipa le Speedmaster dès 1957 jusqu'à son remplacement par le calibre 861 en 1968.",
        "src": [
          4
        ]
      }
    ],
    "context": [
      {
        "text": "Les essais de la NASA se déroulèrent du 21 octobre 1964 au 1er mars 1965 ; le Speedmaster fut alors déclaré apte au vol pour toutes les missions habitées.",
        "src": [
          0,
          5,
          1
        ]
      },
      {
        "text": "La NASA retint d'abord le Speedmaster pour le programme Gemini, puis en acheta d'autres pour Apollo et Skylab/ASTP ; en juillet 1969, Armstrong et Aldrin reçurent un Speedmaster Professional réf. 105.012.",
        "src": [
          3,
          1,
          0
        ]
      }
    ],
    "anecdotes": [
      {
        "text": "Neil Armstrong laissa sa montre dans le module lunaire Eagle comme chronomètre de secours, l'instrument électronique de bord fonctionnant mal ; c'est donc Buzz Aldrin qui fut le premier à porter une montre sur la Lune.",
        "src": [
          5
        ]
      },
      {
        "text": "Le Speedmaster 105.012 d'Aldrin fut perdu lors de son transfert de la NASA au musée national de l'Air et de l'Espace, et n'a jamais été retrouvé.",
        "src": [
          2,
          0
        ]
      },
      {
        "text": "Le Speedmaster d'Armstrong porte le numéro de série 24002981 ; la NASA l'a transféré au musée en 1973.",
        "src": [
          0,
          3
        ]
      }
    ],
    "sources": [
      {
        "title": "Exclusive: The truth about the real Armstrong and Aldrin Speedmaster references",
        "publisher": "Monochrome Watches (Brice Goulard)",
        "url": "https://monochrome-watches.com/exclusive-truth-real-armstrong-aldrin-speedmaster-references-how-omega-speedmaster-became-moonwatch/",
        "date": "25 septembre 2014"
      },
      {
        "title": "How The Omega Speedmaster Became The Moonwatch In 1969",
        "publisher": "Fratello (Robert-Jan Broer)",
        "url": "https://www.fratellowatches.com/speedmaster-became-moonwatch/",
        "date": "date affichée : 21 juillet 2026 (probablement mise à jour)"
      },
      {
        "title": "Here's What Happened To The NASA-Issued Speedmasters!",
        "publisher": "Fratello (Philip Corneille)",
        "url": "https://www.fratellowatches.com/heres-what-happened-to-the-nasa-issued-speedmasters/",
        "date": "12 mai 2026"
      },
      {
        "title": "Chronograph, Armstrong, Apollo 11 (A19731247000)",
        "publisher": "Smithsonian National Air and Space Museum",
        "url": "https://airandspace.si.edu/collection-objects/chronograph-armstrong-apollo-11/nasm_A19731247000"
      },
      {
        "title": "Exceptional Movements In History: Omega Caliber 321",
        "publisher": "Quill & Pad (Ashton Tracy)",
        "url": "https://quillandpad.com/2018/07/17/exceptional-movements-in-history-omega-caliber-321/",
        "date": "17 juillet 2018"
      },
      {
        "title": "The first and only watch worn on the Moon",
        "publisher": "swissinfo.ch (Robert Brookes)",
        "url": "https://www.swissinfo.ch/eng/the-first-and-only-watch-worn-on-the-moon/125674",
        "date": "20 juillet 2009"
      }
    ],
    "image": {
      "path": "images/musee/omega-speedmaster-apollo-11.jpg",
      "caption": "Omega Speedmaster Professional réf. 145.012-67 (calibre 321), présentée par l’auteur de la photographie comme portée sur la Lune par des astronautes d’Apollo. Les montres d’Armstrong et d’Aldrin étaient des réf. 105.012 : ce n’est pas l’une d’elles.",
      "author": "Shane Lin",
      "license": "CC BY-SA 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:Vintage_Omega_Speedmaster_%22Pre-moon%22.jpg"
    },
    "notes": [
      "La date de qualification varie selon les sources : fin des essais le 1ᵉʳ mars 1965, qualification au 1ᵉʳ juin selon un autre auteur.",
      "L’épisode de la montre laissée dans le module lunaire repose sur le récit de Buzz Aldrin."
    ]
  },
  {
    "id": "seiko-6139-pogue",
    "category": "spatiales",
    "name": "Seiko 6139 « Pogue » (Skylab 4, 1973-1974)",
    "year": "1973 – 1974",
    "manufacture": {
      "value": "Seiko",
      "src": [
        0,
        3
      ]
    },
    "model": {
      "value": "Chronographe automatique calibre 6139, dit « Pogue »",
      "src": [
        0,
        4
      ]
    },
    "reference": {
      "value": "6139-6002",
      "src": [
        0
      ]
    },
    "date": {
      "value": "16 novembre 1973 – 8 février 1974 (mission Skylab 4)",
      "src": [
        2
      ],
      "kind": "mission"
    },
    "calibre": {
      "value": "Seiko 6139",
      "src": [
        0,
        3
      ]
    },
    "movementType": {
      "value": "chronographe mécanique à remontage automatique, intégré, à roue à colonnes et embrayage vertical",
      "src": [
        0,
        3
      ]
    },
    "frequency": {
      "value": "21 600 alternances/heure (3 Hz)",
      "src": [
        0
      ]
    },
    "functions": {
      "value": "heures, minutes ; chronographe (trotteuse centrale, compteur 30 minutes) ; jour et date ; lunette tournante",
      "src": [
        1,
        4
      ]
    },
    "innovations": [
      {
        "text": "Lancé en 1969, le calibre 6139 compte parmi les tout premiers chronographes automatiques et associe une roue à colonnes à un embrayage vertical, gage d'une mesure des temps courts plus précise et d'un départ sans saut de l'aiguille.",
        "src": [
          3,
          0,
          4
        ]
      },
      {
        "text": "Considéré comme le premier chronographe automatique porté dans l'espace.",
        "src": [
          1
        ]
      }
    ],
    "context": [
      {
        "text": "Skylab 4, dernier équipage de la station Skylab (Gerald Carr, Edward Gibson et William Pogue), resta 84 jours en orbite, un record pour le programme.",
        "src": [
          2,
          0
        ]
      },
      {
        "text": "Pogue s'était entraîné avec cette montre pour chronométrer les allumages du moteur principal du module de service Apollo ; la lunette facilitait ces mesures. Il la portait à un poignet, réglée sur l'heure du Centre, avec l'Omega fourni par la NASA, réglé sur GMT, à l'autre.",
        "src": [
          1
        ]
      }
    ],
    "anecdotes": [
      {
        "text": "Pogue reconnut que cette montre n'était ni officiellement approuvée ni autorisée ; il la mit au poignet peu après l'arrivée en orbite.",
        "src": [
          1
        ]
      },
      {
        "text": "La montre fut vendue aux enchères pour 5 975 dollars au profit de l'Astronaut Scholarship Foundation.",
        "src": [
          1
        ]
      },
      {
        "text": "Pogue l'avait achetée au magasin (PX) de la base aérienne d'Ellington, au Texas.",
        "src": [
          4
        ]
      }
    ],
    "sources": [
      {
        "title": "The Story of Seiko's Innovative Chronographs",
        "publisher": "Revolution (Felix Scholz)",
        "url": "https://revolutionwatch.com/the-story-of-seikos-innovative-chronographs/",
        "date": "24 mars 2021"
      },
      {
        "title": "Seiko pays colorful tribute to Skylab-flown 'Pogue' with new watch",
        "publisher": "collectSPACE",
        "url": "https://www.collectspace.com/news/news-071524a-seiko-prospex-speedtimer-ssc947-pogue.html",
        "date": "15 juillet 2024"
      },
      {
        "title": "Skylab 4",
        "publisher": "NASA",
        "url": "https://www.nasa.gov/mission/skylab-4/"
      },
      {
        "title": "Seiko 5 Sports / Prospex Speedtimer : anniversaire du calibre 6139 (communiqué)",
        "publisher": "Seiko Watch Corporation",
        "url": "https://www.seikowatches.com/my-en/news/20190930-55202988052",
        "date": "30 septembre 2019"
      },
      {
        "title": "Ahead of Its Time: The Seiko 6139",
        "publisher": "Analog/Shift (Oren Hartov) — marchand de montres anciennes",
        "url": "https://www.analogshift.com/blogs/transmissions/seiko-6139-watch-history",
        "date": "21 septembre 2026"
      }
    ],
    "image": {
      "path": "images/musee/seiko-6139-pogue.jpg",
      "caption": "Seiko 6139 à cadran jaune, du même modèle que celle de William Pogue.",
      "author": "Dnalor 01 (photographie originale), Pittigrilli (œuvre dérivée)",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:Seiko_automatic_chronograph_6139_%22Pogue-Seiko%22.jpg"
    },
    "notes": [
      "Référence discutée : 6139-6002 selon la plupart des sources, 6139-6005 selon d’autres.",
      "Seiko présente le 6139 comme « l’un des premiers » chronographes automatiques : la priorité de 1969 est disputée entre Seiko, Zenith et le consortium du calibre 11."
    ]
  },
  {
    "id": "moinet-compteur-tierces",
    "category": "chronographes",
    "name": "Compteur de tierces de Louis Moinet",
    "year": "1816",
    "manufacture": {
      "value": "Louis Moinet (1768-1853), Paris",
      "src": [
        0,
        1,
        2
      ]
    },
    "model": {
      "value": "Compteur de tierces (pièce unique)",
      "src": [
        1,
        2
      ]
    },
    "date": {
      "value": "Commencé en 1815, achevé en 1816 (d'après les poinçons du cache-poussière)",
      "src": [
        0,
        1,
        2
      ],
      "kind": "achèvement"
    },
    "movementType": {
      "value": "Mécanique, barillet et fusée à chaîne, échappement à cylindre (cylindre en rubis et acier), 13 rubis",
      "src": [
        0,
        3
      ]
    },
    "frequency": {
      "value": "216 000 alternances/heure (30 Hz, soit 60 alternances par seconde)",
      "src": [
        0,
        1,
        2,
        4
      ]
    },
    "powerReserve": {
      "value": "env. 30 heures (indicateur de réserve de marche)",
      "src": [
        0,
        2,
        3
      ]
    },
    "functions": {
      "value": "Aiguille centrale au 1/60e de seconde avec mise en marche, arrêt et remise à zéro par deux poussoirs ; compteurs de secondes, de minutes et de 24 heures ; indicateur de réserve de marche",
      "src": [
        0,
        2,
        3
      ]
    },
    "location": {
      "value": "Acquis en 2012 (Christie's, Genève) par Jean-Marie Schaller, fondateur des Ateliers Louis Moinet ; le lieu de conservation actuel n'est pas précisé par les sources consultées",
      "src": [
        3,
        5
      ]
    },
    "innovations": [
      {
        "text": "Mesure au soixantième de seconde grâce à une fréquence de 216 000 alternances/heure, très supérieure à celle des montres de l'époque (et des montres mécaniques actuelles, 18 000 à 36 000 A/h).",
        "src": [
          0,
          1,
          2
        ]
      },
      {
        "text": "Remise à zéro de l'aiguille centrale par poussoir, environ un demi-siècle avant le brevet du cœur de remise à zéro attribué à Adolphe Nicole (1844, perfectionné en 1862).",
        "src": [
          0,
          1,
          3
        ]
      }
    ],
    "context": [
      {
        "text": "Louis Moinet conçoit cet instrument pour l'astronomie : chronométrer le passage des astres et régler l'écartement des fils du réticule d'une lunette méridienne adaptée à l'usage terrestre. Il devait fonctionner au moins 24 heures. Moinet écrit en 1823 être venu à Paris en 1815 « dans le seul but d'imaginer et d'exécuter un compteur de tierces ».",
        "src": [
          1,
          2
        ]
      },
      {
        "text": "Jusqu'à sa redécouverte, l'histoire du chronographe retenait Nicolas Rieussec (instrument présenté vers 1821-1822) et le brevet d'Adolphe Nicole (1844). La pièce de Moinet, révélée au public le 21 mars 2013, a fait remonter cette chronologie de plusieurs années.",
        "src": [
          0,
          3,
          5
        ]
      }
    ],
    "anecdotes": [
      {
        "text": "La pièce, restée intouchée pendant environ 150 ans dans la collection d'une famille noble d'Europe du Nord, est passée en vente chez Christie's en mai 2012. Jean-Marie Schaller, fondateur des Ateliers Louis Moinet, l'a acquise après l'avoir recherchée pendant des années à partir de la description donnée par Moinet dans son Traité d'horlogerie.",
        "src": [
          3,
          5
        ]
      },
      {
        "text": "En 2013, une lettre du Musée international d'horlogerie de La Chaux-de-Fonds, signée par Jean-Michel Piguet et Ludwig Oechslin, considère l'instrument comme un chronographe.",
        "src": [
          4
        ]
      },
      {
        "text": "Guinness World Records lui a attribué les titres de « premier chronographe » (3 juin 2016) et de « premier chronomètre à haute fréquence » (4 octobre 2019).",
        "src": [
          1
        ]
      }
    ],
    "sources": [
      {
        "title": "Louis Moinet unveils the world's first chronograph, dating back to 1816",
        "publisher": "Monochrome Watches (Frank Geelen)",
        "url": "https://monochrome-watches.com/louis-moinet-unveils-the-worlds-first-chronograph-dating-back-to-1816/",
        "date": "2013-03-21"
      },
      {
        "title": "Inventor of the Chronograph",
        "publisher": "Ateliers Louis Moinet (site de la marque)",
        "url": "https://louismoinet.com/ateliers/louis-moinet/inventor-of-the-chronograph/"
      },
      {
        "title": "Louis Moinet, the chronograph's inventor",
        "publisher": "WorldTempus (communiqué)",
        "url": "https://en.worldtempus.com/article/watches/auctions-and-vintage/louis-moinet-the-chronographs-inventor-14550.html",
        "date": "2013-03-27"
      },
      {
        "title": "Ahead of its time: Louis Moinet's Compteur de Tierces from 1816 is now earliest known chronograph",
        "publisher": "Revolution",
        "url": "https://revolutionwatch.com/ahead-of-its-time-louis-moinets-compteur-de-tierces-from-1816-is-now-earliest-known-chronograph/",
        "date": "2013-04-07"
      },
      {
        "title": "Louis Moinet Compteur de Tierces: back to the future",
        "publisher": "Watchonista (Angus Davies)",
        "url": "https://www.watchonista.com/articles/louis-moinet-compteur-de-tierces-back-future",
        "date": "2014-08-18"
      },
      {
        "title": "Louis Moinet: the pursuit of rare timepieces",
        "publisher": "Ateliers Louis Moinet (site de la marque)",
        "url": "https://louismoinet.com/discover/louis-moinet-the-pursuit-of-rare-timepieces/"
      }
    ],
    "image": {
      "path": "images/musee/moinet-compteur-tierces.jpg",
      "caption": "Le compteur de tierces de Louis Moinet (1816).",
      "author": "LouisMoinet",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:Louis_Moinet%27s_%22Compteur_de_Tierces%22.jpg"
    },
    "notes": [
      "La qualification de « premier chronographe » provient surtout de la marque qui possède l’objet et de la presse qui la relaie ; le Musée international d’horlogerie l’a reconnu comme un chronographe en 2013.",
      "La réserve de marche est une donnée de la marque, non vérifiée de façon indépendante."
    ]
  },
  {
    "id": "longines-13zn",
    "category": "chronographes",
    "name": "Longines chronographe flyback réf. 3770 (calibre 13ZN)",
    "year": "1936",
    "manufacture": {
      "value": "Longines, Saint-Imier",
      "src": [
        0
      ]
    },
    "model": {
      "value": "Chronographe flyback",
      "src": [
        0
      ]
    },
    "reference": {
      "value": "3770",
      "src": [
        0
      ]
    },
    "date": {
      "value": "1935 (modèle) ; équipé du calibre 13ZN à partir de 1936",
      "src": [
        0
      ],
      "kind": "commercialisation"
    },
    "calibre": {
      "value": "Longines 13ZN",
      "src": [
        0,
        1
      ]
    },
    "movementType": {
      "value": "Mécanique à remontage manuel, chronographe à roue à colonnes",
      "src": [
        0
      ]
    },
    "functions": {
      "value": "Chronographe avec fonction retour en vol (flyback), compteur 30 minutes, petite seconde ; échelles télémètre et tachymètre",
      "src": [
        0
      ]
    },
    "innovations": [
      {
        "text": "Longines présente la réf. 3770 comme le premier chronographe breveté doté d'une fonction flyback : le brevet suisse a été déposé le 12 juin 1935 et délivré le 31 mars 1936 (brevet n° 183262).",
        "src": [
          0,
          1
        ]
      },
      {
        "text": "Le 13ZN reprend et commercialise la fonction retour en vol expérimentée sur son prédécesseur, le calibre 13.33Z.",
        "src": [
          1
        ]
      }
    ],
    "context": [
      {
        "text": "Dans les années 1930, l'aviation et la navigation demandent des chronométrages successifs rapides. Le retour en vol permet de remettre à zéro et de relancer le chronographe d'une seule pression, sans arrêt préalable. Longines associe ce mécanisme à ses montres de pilote, comme le chronographe monopoussoir réf. 3811 de 1937, également équipé du 13ZN à roue à colonnes.",
        "src": [
          0
        ]
      }
    ],
    "anecdotes": [
      {
        "text": "La réf. 3770 se présente en boîtier trois pièces en or 18 carats de 39,5 mm, avec un cadran sectoriel argenté bicolore, une échelle télémétrique rouge et une échelle tachymétrique concentrique.",
        "src": [
          0
        ]
      },
      {
        "text": "Le département patrimoine de Longines a confirmé à SJX qu'un chronographe 13.33Z sorti d'usine en 1929 était le plus ancien chronographe flyback ou à deux poussoirs qu'il ait rencontré ; un exemplaire flyback de 1930 figure au musée Longines.",
        "src": [
          1
        ]
      }
    ],
    "sources": [
      {
        "title": "Longines milestones supporting pioneers and pilots",
        "publisher": "Longines (site de la marque)",
        "url": "https://www.longines.com/en-us/magazine/pioneer-spirits/milestones-supporting-pioneers-pilots"
      },
      {
        "title": "Rewriting History – Discovering the Earliest Flyback Chronograph Wristwatch",
        "publisher": "SJX Watches (Dr Christian Müller)",
        "url": "https://watchesbysjx.com/2020/09/longines-13-33z-first-flyback-chronograph.html",
        "date": "2020-09-30"
      }
    ],
    "image": {
      "path": "images/musee/longines-13zn.jpg",
      "caption": "Un calibre Longines 13ZN (pas nécessairement d’une référence 3770).",
      "author": "EMore98",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:Calibro_cronografico_Longines_13ZN.jpg"
    },
    "notes": [
      "Un chronographe Longines 13.33Z à retour en vol de 1929 est antérieur : le 13ZN est plus justement le premier calibre à retour en vol breveté et produit en série par Longines.",
      "Les exemplaires de la référence 3770 datés de 1935 utilisaient un autre calibre."
    ]
  },
  {
    "id": "zenith-el-primero",
    "category": "chronographes",
    "name": "Zenith El Primero (A386 / A384)",
    "year": "1969",
    "manufacture": {
      "value": "Zenith, Le Locle",
      "src": [
        0,
        1
      ]
    },
    "model": {
      "value": "El Primero",
      "src": [
        0,
        1,
        2
      ]
    },
    "reference": {
      "value": "A386 et A384 (avec A385, trio de lancement de 1969)",
      "src": [
        0,
        3
      ]
    },
    "date": {
      "value": "10 janvier 1969 (conférence de presse annonçant le mouvement)",
      "src": [
        0,
        1
      ],
      "kind": "présentation"
    },
    "calibre": {
      "value": "Zenith 3019 PHC",
      "src": [
        0,
        1,
        2
      ]
    },
    "movementType": {
      "value": "Mécanique à remontage automatique (rotor central), chronographe intégré à roue à colonnes et embrayage horizontal",
      "src": [
        1,
        2
      ]
    },
    "frequency": {
      "value": "36 000 alternances/heure (5 Hz)",
      "src": [
        0,
        2,
        4
      ]
    },
    "powerReserve": {
      "value": "env. 50 heures",
      "src": [
        2,
        4
      ]
    },
    "functions": {
      "value": "Heures, minutes, petite seconde, date ; chronographe avec compteurs de minutes et d'heures",
      "src": [
        2
      ]
    },
    "innovations": [
      {
        "text": "Chronographe automatique à haute fréquence : à 36 000 alternances/heure, il mesure le dixième de seconde, contre 19 800 A/h pour le Chronomatic (calibre 11) et 21 600 A/h pour le Seiko 6139 contemporains.",
        "src": [
          0
        ]
      },
      {
        "text": "Chronographe entièrement intégré (et non modulaire), décliné dès l'origine avec date (3019 PHC) et en version calendrier complet avec phases de lune (3019 PHF).",
        "src": [
          1
        ]
      }
    ],
    "context": [
      {
        "text": "En 1969, trois projets rivalisent pour créer le premier chronographe automatique : Zenith (El Primero), le consortium Heuer-Breitling-Büren-Dubois-Dépraz (Chronomatic) et Seiko. Zenith annonce son mouvement lors d'une conférence de presse le 10 janvier 1969 ; il est commercialisé aussi par Movado sous le nom Datron HS 36.",
        "src": [
          0,
          1
        ]
      },
      {
        "text": "Quelques années plus tard, la crise du quartz conduit la direction à abandonner la production des mouvements mécaniques.",
        "src": [
          1
        ]
      }
    ],
    "anecdotes": [
      {
        "text": "Lorsque la direction décide d'arrêter la production mécanique, l'horloger Charles Vermot, désobéissant aux ordres, cache secrètement l'outillage et les plans nécessaires à la fabrication du chronographe, ce qui permettra la relance ultérieure du calibre.",
        "src": [
          1
        ]
      },
      {
        "text": "La A384 (boîtier coussin de 37 mm, cadran « panda ») est la première montre El Primero parue dans une publicité Zenith (mars 1969), mais les numéros de série les plus bas se trouvent sur des A386, que Zenith considère comme la première fabriquée.",
        "src": [
          0,
          3
        ]
      }
    ],
    "sources": [
      {
        "title": "The history of the Zenith El Primero",
        "publisher": "Time and Watches (Alessandro Mazzardo)",
        "url": "https://www.timeandwatches.com/p/the-history-of-zenith-el-primero.html",
        "date": "2019-08-06 (révisé 2024-12-01)"
      },
      {
        "title": "The Zenith El Primero – Revisiting one of the most iconic movements ever",
        "publisher": "Monochrome Watches (Xavier Markl)",
        "url": "https://monochrome-watches.com/the-zenith-el-primero-revisiting-one-of-the-most-iconic-movements-ever/",
        "date": "2018-07-06"
      },
      {
        "title": "Zenith 3019PHC El Primero",
        "publisher": "Ranfft – Watch movement archive",
        "url": "https://ranfft.org/caliber/10841-Zenith-3019PHC-El-Primero"
      },
      {
        "title": "Zenith Introduces the El Primero A384 Revival",
        "publisher": "SJX Watches",
        "url": "https://watchesbysjx.com/2019/06/zenith-el-primero-a384-revival.html",
        "date": "2019-06-14"
      },
      {
        "title": "Hands-On with the Zenith El Primero A386 Revival",
        "publisher": "SJX Watches (Sean Mossadeg)",
        "url": "https://watchesbysjx.com/2019/04/zenith-el-primero-a386-revival.html",
        "date": "2019-04-02"
      }
    ],
    "image": {
      "path": "images/musee/zenith-el-primero.jpg",
      "caption": "Zenith El Primero A385, troisième référence du lancement de 1969 (début des années 1970).",
      "author": "EMore98",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:Zenith_El_Primero_A_385_vintage,_risalente_ai_primi_anni_Settanta.jpg"
    },
    "notes": [
      "Antériorité disputée avec le calibre 11 (présenté le 3 mars 1969) et Seiko ; le 10 janvier 1969 est une annonce, pas une mise en vente.",
      "La A384 est la première montrée publiquement, la A386 porte les numéros de série les plus bas."
    ]
  },
  {
    "id": "heuer-monaco",
    "category": "chronographes",
    "name": "Heuer Monaco réf. 1133 (Chronomatic calibre 11)",
    "year": "1969",
    "manufacture": {
      "value": "Heuer-Leonidas SA",
      "src": [
        0,
        1
      ]
    },
    "model": {
      "value": "Monaco",
      "src": [
        0,
        2
      ]
    },
    "reference": {
      "value": "1133",
      "src": [
        2
      ]
    },
    "date": {
      "value": "3 mars 1969 (présentation simultanée à Genève et New York)",
      "src": [
        0,
        1
      ],
      "kind": "présentation"
    },
    "calibre": {
      "value": "Calibre 11 « Chronomatic » (base Büren à micro-rotor + module chronographe Dubois-Dépraz)",
      "src": [
        0,
        1,
        2
      ]
    },
    "movementType": {
      "value": "Mécanique à remontage automatique par micro-rotor, chronographe modulaire à navette (module Dépraz monté côté fond)",
      "src": [
        0
      ]
    },
    "frequency": {
      "value": "19 800 alternances/heure",
      "src": [
        0
      ]
    },
    "powerReserve": {
      "value": "env. 42 heures",
      "src": [
        0
      ]
    },
    "functions": {
      "value": "Chronographe à remontage automatique",
      "src": [
        2
      ]
    },
    "innovations": [
      {
        "text": "L'un des premiers chronographes-bracelets à remontage automatique, fruit du « Projet 99 » mené par Heuer, Breitling, Büren (racheté par Hamilton pendant le développement) et Dubois-Dépraz.",
        "src": [
          0,
          1,
          2
        ]
      },
      {
        "text": "Couronne placée à 9 heures, à l'opposé des poussoirs, pour signifier que la montre n'a pas besoin d'être remontée chaque jour.",
        "src": [
          0,
          1
        ]
      },
      {
        "text": "Premier boîtier de chronographe carré étanche, solution trouvée par le fournisseur Piquerez, dont Heuer obtient l'exclusivité pour les chronographes.",
        "src": [
          1
        ]
      }
    ],
    "context": [
      {
        "text": "La convention du consortium est signée le 2 février 1966 entre Dépraz & Cie, Heuer-Leonidas SA et Léon Breitling SA. Le calibre 11 est présenté le 3 mars 1969 et, un mois plus tard à la Foire de Bâle, Heuer (Carrera, Monaco, Autavia), Breitling (Chrono-Matic) et Hamilton (Fontainebleau) dévoilent leurs premiers modèles. Il s'agissait de répondre au projet concurrent de Zenith/Movado (El Primero).",
        "src": [
          0,
          1
        ]
      }
    ],
    "anecdotes": [
      {
        "text": "Jack Heuer expliquait la couronne à gauche par un message : « ce chronographe n'a pas besoin d'être remonté tous les jours, car il est automatique ».",
        "src": [
          1
        ]
      },
      {
        "text": "Dès 1971, le calibre 12 lui succède, avec un ressort de barillet plus puissant et une fréquence portée à 21 600 alternances/heure.",
        "src": [
          0
        ]
      }
    ],
    "sources": [
      {
        "title": "The History of the Iconic Calibre 11 (and its Evolution)",
        "publisher": "Monochrome Watches (Xavier Markl)",
        "url": "https://monochrome-watches.com/calibre-11-history-iconic-movement-and-its-evolution-in-depth/",
        "date": "2019-11-14"
      },
      {
        "title": "Savoir-faire: The History of the Calibre 11 and the TAG Heuer Monaco Chronomatic",
        "publisher": "TAG Heuer Magazine (site de la marque)",
        "url": "https://magazine.tagheuer.com/?p=21823",
        "date": "2024-12-09"
      },
      {
        "title": "Heuer Monaco ref. 1133 – The Watch Auction: One, lot 195",
        "publisher": "Phillips",
        "url": "https://phillips.com/detail/heuer/CH080215/195"
      }
    ],
    "image": {
      "path": "images/musee/heuer-monaco.jpg",
      "caption": "Réédition TAG Heuer Monaco du 40e anniversaire (2009), avec calibre 11, présentée à Athènes en 2009. Ce n’est pas une réf. 1133 de 1969.",
      "author": "Ferengi",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:TAG_Heuer_Monaco_40th_Anniversary_re-edition_(cropped).JPG"
    },
    "notes": [
      "Antériorité disputée avec le Zenith El Primero, annoncé le 10 janvier 1969."
    ]
  },
  {
    "id": "hamilton-electric-500",
    "category": "electroniques",
    "name": "Hamilton Electric 500 (Ventura)",
    "year": "1957",
    "manufacture": {
      "value": "Hamilton Watch Company, Lancaster (Pennsylvanie, États-Unis)",
      "src": [
        0,
        1
      ]
    },
    "model": {
      "value": "Ventura (lancé avec le modèle rond Van Horn)",
      "src": [
        2,
        4
      ]
    },
    "date": {
      "value": "3 janvier 1957 (conférence de presse au Savoy Plaza, New York)",
      "src": [
        1,
        2
      ],
      "kind": "présentation"
    },
    "calibre": {
      "value": "Hamilton 500 (puis 500A en 1959, 505 en 1961)",
      "src": [
        1,
        3,
        4
      ]
    },
    "movementType": {
      "value": "Électromécanique à pile : balancier à bobine entretenu par impulsions électriques via des contacts, deux aimants permanents dans la platine ; aucun transistor",
      "src": [
        1
      ]
    },
    "powerReserve": {
      "value": "Autonomie de la pile : env. un an",
      "src": [
        2
      ]
    },
    "innovations": [
      {
        "text": "Première montre-bracelet alimentée par une pile commercialisée : la pile remplace le ressort moteur, mais l'organe réglant reste un balancier-spiral.",
        "src": [
          1,
          4
        ]
      },
      {
        "text": "Le balancier sert lui-même d'interrupteur : à chaque passage, un contact alimente la bobine qu'il porte, et la répulsion avec les aimants entretient l'oscillation.",
        "src": [
          1
        ]
      }
    ],
    "context": [
      {
        "text": "Hamilton, Elgin et Bulova se livrent dans les années 1950 une course à la première montre électrique. Hamilton l'emporte en janvier 1957 ; Elgin, qui avait annoncé sa montre en 1952, ne la sort qu'en 1961, et Bulova lance l'Accutron en 1960.",
        "src": [
          1
        ]
      },
      {
        "text": "Le boîtier asymétrique de la Ventura est dessiné par Richard Arbib, designer industriel venu de l'automobile (General Motors).",
        "src": [
          1,
          2,
          5
        ]
      }
    ],
    "anecdotes": [
      {
        "text": "Le système de contacts du calibre 500 était si délicat que de nombreuses montres revinrent à l'usine pour réglage et que les horlogers boudèrent la technologie ; le 500A (1959) puis le 505 (1961) corrigèrent ces défauts.",
        "src": [
          3,
          4
        ]
      },
      {
        "text": "Elvis Presley porta sa propre Ventura sur le tournage du film Blue Hawaii (1961).",
        "src": [
          5
        ]
      }
    ],
    "sources": [
      {
        "title": "Hamilton Electric Wrist-Watch, 1957 (objet 1958-248)",
        "publisher": "Science Museum Group Collection",
        "url": "https://collection.sciencemuseumgroup.org.uk/objects/co829/hamilton-electric-wrist-watch-1957-wristwatch"
      },
      {
        "title": "Hamilton Electric: the Race to Create the World's First Battery-Powered Watch",
        "publisher": "Worn & Wound (Jarett Harkness)",
        "url": "https://wornandwound.com/hamilton-electric-the-race-to-create-the-worlds-first-battery-powered-watch/",
        "date": "2018-05-31"
      },
      {
        "title": "Hamilton Ventura: electrical evolution (part 1)",
        "publisher": "Watchonista (Rémy Solnon)",
        "url": "https://www.watchonista.com/articles/history/hamilton-ventura-electrical-evolution-part-1",
        "date": "2015-09-11"
      },
      {
        "title": "Hamilton – Electric Watches",
        "publisher": "electric-watches.co.uk (site de collectionneur, auteur non nommé)",
        "url": "https://electric-watches.co.uk/makers/hamilton/"
      },
      {
        "title": "Hamilton Ventura: the electric revolution (part 2)",
        "publisher": "Watchonista (Rémy Solnon)",
        "url": "https://www.watchonista.com/editorial/history/hamilton-ventura-the-electric-revolution-part-2/",
        "date": "2015-09-18"
      },
      {
        "title": "Watches You Should Know: Hamilton Ventura Electric",
        "publisher": "Gear Patrol (Zen Love)",
        "url": "https://www.gearpatrol.com/watches/a629284/watches-you-should-know-hamilton-ventura-electric/",
        "date": "2019-10-09"
      }
    ],
    "image": {
      "path": "images/musee/hamilton-electric-500.jpg",
      "caption": "Hamilton Ventura de 1957.",
      "author": "Hamiltonwatches",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:Ventura_1957.jpg"
    },
    "notes": [
      "Montre électromécanique : la pile remplace le ressort, mais le balancier-spiral reste l’organe réglant ; elle ne comporte aucun composant électronique.",
      "L’autonomie d’un an est l’objectif de conception rapporté par une seule source."
    ]
  },
  {
    "id": "bulova-accutron",
    "category": "electroniques",
    "name": "Bulova Accutron (Spaceview)",
    "year": "1960",
    "manufacture": {
      "value": "Bulova Watch Company, New York",
      "src": [
        2
      ]
    },
    "model": {
      "value": "Accutron ; version Spaceview sans cadran",
      "src": [
        0,
        1
      ]
    },
    "date": {
      "value": "10 octobre 1960",
      "src": [
        0
      ],
      "kind": "commercialisation"
    },
    "calibre": {
      "value": "Bulova 214",
      "src": [
        0
      ]
    },
    "movementType": {
      "value": "Électronique à diapason, entretenu par un circuit à transistor, alimenté par pile",
      "src": [
        0,
        1
      ]
    },
    "frequency": {
      "value": "360 Hz (diapason)",
      "src": [
        0,
        1
      ]
    },
    "powerReserve": {
      "value": "Autonomie de la pile : env. un an",
      "src": [
        1
      ]
    },
    "innovations": [
      {
        "text": "Premier mouvement à diapason : l'organe réglant n'est plus un balancier mais un diapason vibrant 360 fois par seconde, entretenu électroniquement.",
        "src": [
          0,
          1
        ]
      },
      {
        "text": "Précision annoncée de deux secondes par jour, soit une minute par mois.",
        "src": [
          0
        ]
      }
    ],
    "context": [
      {
        "text": "Bulova confie le projet Accutron à Max Hetzel, ingénieur suisse recruté à Bienne en 1950 ; un brevet est enregistré le 19 juin 1953 et le premier prototype fonctionne en 1954. L'Américain William O. Bennett met au point en 1959 le calibre 214 de série.",
        "src": [
          0
        ]
      },
      {
        "text": "L'Accutron s'impose dans le programme spatial américain : des horloges Accutron équipent les tableaux de bord de dizaines de missions, dont Apollo.",
        "src": [
          0
        ]
      }
    ],
    "anecdotes": [
      {
        "text": "La Spaceview, sans cadran pour exhiber le diapason, était d'abord un outil de démonstration pour les détaillants, avant que Bulova ne la commercialise devant la demande.",
        "src": [
          0,
          1
        ]
      },
      {
        "text": "En 1964, une Accutron fut sélectionnée pour la capsule temporelle de 5 000 ans de l'Exposition universelle de New York.",
        "src": [
          1
        ]
      },
      {
        "text": "En 1963, l'astronaute Gordon Cooper utilisa la fonction chronomètre de son Accutron Astronaut pour minuter un rallumage moteur lors de la mission Faith 7.",
        "src": [
          0
        ]
      }
    ],
    "sources": [
      {
        "title": "Bulova Accutron, the tuning fork revolution",
        "publisher": "Watchonista (Rémy Solnon)",
        "url": "https://www.watchonista.com/editorial/in-depth/bulova-accutron-the-tuning-fork-revolution/",
        "date": "2015-05-29"
      },
      {
        "title": "Bulova 'Accutron' tuning-fork wristwatch (ZBA4265)",
        "publisher": "Royal Museums Greenwich",
        "url": "https://rmg.co.uk/collections/objects/rmgc-object-267375"
      },
      {
        "title": "Bulova 'Accutron' electronic wristwatch, c. 1963 (objet 1963-306)",
        "publisher": "Science Museum Group Collection",
        "url": "https://collection.sciencemuseumgroup.org.uk/objects/co865"
      }
    ],
    "image": {
      "path": "images/musee/bulova-accutron.jpg",
      "caption": "Bulova Accutron Spaceview de 1963.",
      "author": "名古屋太郎",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:Bulova_accutron_sv_1963.jpg"
    },
    "notes": [
      "Le 10 octobre 1960 est la date de lancement de l’Accutron ; la Spaceview n’est vendue au détail qu’à partir de 1961.",
      "Le Royal Museums Greenwich la qualifie de première montre électronique ; elle n’est pas la première montre électrique (Hamilton, 1957)."
    ]
  },
  {
    "id": "seiko-astron",
    "category": "electroniques",
    "name": "Seiko Quartz Astron 35SQ",
    "year": "1969",
    "manufacture": {
      "value": "Seiko (développement Suwa Seikosha)",
      "src": [
        0,
        1
      ]
    },
    "model": {
      "value": "Quartz Astron",
      "src": [
        0,
        1,
        2
      ]
    },
    "reference": {
      "value": "35SQ",
      "src": [
        0,
        1,
        2
      ]
    },
    "date": {
      "value": "25 décembre 1969",
      "src": [
        0,
        1,
        2
      ],
      "kind": "commercialisation"
    },
    "calibre": {
      "value": "35SQ (désigné « Cal. 35A » par le Deutsches Uhrenmuseum)",
      "src": [
        0,
        4
      ]
    },
    "movementType": {
      "value": "Électronique à quartz : oscillateur à quartz, circuit intégré hybride diviseur de fréquence, moteur pas à pas à six pôles",
      "src": [
        0,
        1
      ]
    },
    "frequency": {
      "value": "8 192 Hz",
      "src": [
        0,
        1,
        2
      ]
    },
    "powerReserve": {
      "value": "Autonomie de la pile : plus d'un an",
      "src": [
        1,
        2
      ]
    },
    "functions": {
      "value": "Heures, minutes, secondes (aiguille des secondes à saut d'une seconde)",
      "src": [
        0
      ]
    },
    "innovations": [
      {
        "text": "Première montre-bracelet à quartz commercialisée, précise à ±5 secondes par mois (environ une minute par an), soit environ cent fois plus que les montres mécaniques courantes de l'époque.",
        "src": [
          0,
          1
        ]
      },
      {
        "text": "Moteur pas à pas à six pôles tournant de 60° à chaque impulsion d'une seconde, pour une consommation totale de seulement 18 µA.",
        "src": [
          0
        ]
      },
      {
        "text": "Reconnue IEEE Milestone (plaque dédiée le 25 novembre 2004) comme avancée majeure de l'ingénierie électrique.",
        "src": [
          1
        ]
      }
    ],
    "context": [
      {
        "text": "Le « projet 59A » de Suwa Seikosha démarre en 1959 ; en 1964, Seiko domine la catégorie des chronomètres de bord à quartz au concours de l'Observatoire de Neuchâtel. L'Astron sort le 25 décembre 1969 à Tokyo et ouvre l'ère qui, en quelques années, bouleverse l'industrie horlogère suisse.",
        "src": [
          0,
          1
        ]
      }
    ],
    "anecdotes": [
      {
        "text": "Vendue 450 000 yens, en boîtier or jaune 18 carats de 36 mm, soit alors le prix d'une voiture moyenne.",
        "src": [
          0,
          2
        ]
      },
      {
        "text": "L'équipe n'était parvenue à fabriquer que 20 montres en décembre 1969 ; environ 100 auraient été vendues dès la fin de l'année.",
        "src": [
          0,
          2
        ]
      }
    ],
    "sources": [
      {
        "title": "Quartz Astron 50th anniversary – Story 1",
        "publisher": "Seiko (site de la marque)",
        "url": "https://www.seikowatches.com/uk-en/products/astron/special/story_qa50th_1"
      },
      {
        "title": "Milestones: Electronic Quartz Wristwatch, 1969",
        "publisher": "IEEE / Engineering and Technology History Wiki",
        "url": "https://ethw.org/Milestones:Electronic_Quartz_Wristwatch,_1969",
        "date": "2004-11-25 (dédicace)"
      },
      {
        "title": "Astron (wristwatch)",
        "publisher": "Wikipedia (citant Seiko Epson)",
        "url": "https://en.wikipedia.org/wiki/Astron_(wristwatch)"
      },
      {
        "title": "The mystery of the 16kHz Astron",
        "publisher": "The Grand Seiko Guy (Substack, Gerald D.)",
        "url": "https://thegrandseikoguy.substack.com/p/the-mystery-of-the-16khz-astron",
        "date": "2020-09-27"
      },
      {
        "title": "File:Seiko Astron.jpg (notice du Deutsches Uhrenmuseum, inv. 2012-047)",
        "publisher": "Wikimedia Commons / Deutsches Uhrenmuseum Furtwangen",
        "url": "https://commons.wikimedia.org/wiki/File:Seiko_Astron.jpg"
      }
    ],
    "image": {
      "path": "images/musee/seiko-astron.jpg",
      "caption": "Seiko Quartz Astron de 1969, Deutsches Uhrenmuseum (inv. 2012-047).",
      "author": "Deutsches Uhrenmuseum",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:Seiko_Astron.jpg"
    },
    "notes": [
      "Le calibre est désigné 35SQ par Seiko et 35A par le Deutsches Uhrenmuseum.",
      "Les versions en acier de 1971 seraient passées à 16 384 Hz, selon un collectionneur citant des publications internes Seiko."
    ]
  },
  {
    "id": "hamilton-pulsar",
    "category": "electroniques",
    "name": "Hamilton Pulsar P1 « Time Computer »",
    "year": "1972",
    "manufacture": {
      "value": "Hamilton Watch Company (avec Electro-Data Inc., Garland, Texas)",
      "src": [
        0,
        1
      ]
    },
    "model": {
      "value": "Pulsar Time Computer P1",
      "src": [
        1,
        2
      ]
    },
    "date": {
      "value": "4 avril 1972",
      "src": [
        1,
        2
      ],
      "kind": "commercialisation"
    },
    "movementType": {
      "value": "Électronique à quartz, affichage numérique à diodes électroluminescentes (LED), aucune pièce mobile",
      "src": [
        0,
        2
      ]
    },
    "functions": {
      "value": "Heures et minutes affichées en chiffres LED rouges sur pression d'un bouton, l'affichage s'éteignant après quelques secondes pour économiser les piles",
      "src": [
        0,
        2,
        3
      ]
    },
    "innovations": [
      {
        "text": "Première montre-bracelet numérique à affichage LED, et première montre sans aucune pièce mobile selon le Science Museum.",
        "src": [
          0,
          1
        ]
      },
      {
        "text": "Affichage à la demande : les chiffres rouges n'apparaissent que sur pression du bouton, derrière une glace en rubis synthétique, pour ménager les deux piles bouton.",
        "src": [
          0,
          2
        ]
      }
    ],
    "context": [
      {
        "text": "Hamilton présente un prototype le 6 mai 1970 ; le P1, édition limitée en or jaune 18 carats, arrive sur le marché en 1972. Les montres LED connaissent une vogue brève avant d'être supplantées par l'affichage à cristaux liquides (LCD).",
        "src": [
          0,
          3
        ]
      }
    ],
    "anecdotes": [
      {
        "text": "Le P1 coûtait 2 100 dollars, le prix d'une voiture familiale.",
        "src": [
          1,
          2,
          3
        ]
      },
      {
        "text": "Environ 400 exemplaires auraient été produits ; un exemplaire subsistant est conservé dans les collections de la Smithsonian Institution à Washington.",
        "src": [
          2
        ]
      }
    ],
    "sources": [
      {
        "title": "'Pulsar' digital quartz wristwatch with light emitting diode display (objet 1984-35)",
        "publisher": "Science Museum Group Collection",
        "url": "https://collection.sciencemuseumgroup.org.uk/objects/co1086"
      },
      {
        "title": "LED Watches",
        "publisher": "Collectors Weekly",
        "url": "https://collectorsweekly.com/wristwatches/led-watches"
      },
      {
        "title": "Finger on the Pulsar",
        "publisher": "Revolution (Alan Seymour)",
        "url": "https://revolutionwatch.com/finger-on-the-pulsar",
        "date": "2018-10-24"
      },
      {
        "title": "Hamilton PSR",
        "publisher": "Swatch Group (archives de presse)",
        "url": "https://www.swatchgroup.com/en/services/archive/2020/hamilton-psr",
        "date": "2020"
      }
    ],
    "image": {
      "path": "images/musee/hamilton-pulsar.jpg",
      "caption": "Pulsar en or achetée en 1972 chez Marshall Field & Co. à Chicago pour 2 100 dollars, selon son propriétaire, auteur de la photographie.",
      "author": "NeilGale",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:1972_Pulsar_Neil_Gale.jpg"
    },
    "notes": [
      "Un prototype est présenté le 6 mai 1970 ; la commercialisation date de 1972.",
      "Production : environ 400 exemplaires selon Revolution, une cinquantaine connue selon Collectors Weekly."
    ]
  },
  {
    "id": "breguet-160",
    "category": "grandes-complications",
    "name": "Breguet n° 160 dite « Marie-Antoinette »",
    "year": "1783 – 1827",
    "manufacture": {
      "value": "Breguet, Paris (Abraham-Louis Breguet, puis son fils Antoine-Louis)",
      "src": [
        0,
        1
      ]
    },
    "model": {
      "value": "Montre perpétuelle à grande complication",
      "src": [
        0
      ]
    },
    "reference": {
      "value": "n° 160 (« Montre d'Or » au registre de 1783)",
      "src": [
        0,
        1
      ]
    },
    "date": {
      "value": "1783 (commande) – 1827 (achèvement)",
      "src": [
        0,
        1,
        2
      ],
      "kind": "achèvement"
    },
    "movementType": {
      "value": "mécanique à remontage automatique (« perpétuelle ») à masse oscillante en platine, échappement à ancre (à levées égales) avec pare-chute",
      "src": [
        0,
        1
      ]
    },
    "powerReserve": {
      "value": "indicateur de réserve de marche ; le Science Museum parle d'une réserve de 48 heures",
      "src": [
        0,
        2
      ]
    },
    "functions": {
      "value": "heures, minutes, secondes indépendantes et petite seconde ; répétition minutes ; calendrier perpétuel (quantième, jour, mois) ; équation du temps ; indicateur de réserve de marche ; thermomètre métallique",
      "src": [
        0,
        1,
        2
      ]
    },
    "location": {
      "value": "Musée L. A. Mayer d’art islamique, Jérusalem",
      "src": [
        0,
        2
      ]
    },
    "innovations": [
      {
        "text": "Réunit toutes les complications connues à l'époque de la commande, notamment le calendrier perpétuel, l'équation du temps et la répétition minutes, avec un remontage automatique de type « perpétuelle ».",
        "src": [
          0
        ]
      },
      {
        "text": "Tous les points de frottement, trous et rouleaux sont garnis de saphir, et la montre est équipée du pare-chute (protection contre les chocs) de Breguet ainsi que d'un spiral Breguet en or.",
        "src": [
          0
        ]
      },
      {
        "text": "Calendrier perpétuel commandé par une came de programme de 48 mois ; équation du temps par came annuelle.",
        "src": [
          1
        ]
      }
    ],
    "context": [
      {
        "text": "Commandée en 1783 par un client non identifié, présenté par Breguet comme un officier de la garde de la reine, la montre devait réunir toutes les complications possibles. Le chantier fut interrompu plusieurs fois, notamment par la Révolution, et ne s'acheva qu'en 1827, quatre ans après la mort d'Abraham-Louis Breguet.",
        "src": [
          0,
          2
        ]
      }
    ],
    "anecdotes": [
      {
        "text": "Le coût de fabrication documenté est de 17 000 francs or selon Breguet (17 070 francs selon SJX).",
        "src": [
          0,
          1
        ]
      },
      {
        "text": "Achetée en 1887 par Sir Spencer Brunton, elle passa à Sir David Lionel Salomons, puis à sa fille Vera Bryce Salomons, qui la légua au musée L. A. Mayer de Jérusalem, ouvert en 1974.",
        "src": [
          0,
          2
        ]
      },
      {
        "text": "Volée au musée en avril 1983 avec une centaine d'autres montres, elle resta introuvable plus de vingt ans ; sa récupération fut rendue publique le 14 novembre 2007.",
        "src": [
          0,
          2
        ]
      },
      {
        "text": "Nicolas G. Hayek fit réaliser en 2005 une réplique, le n° 1160, présentée en 2008.",
        "src": [
          0
        ]
      }
    ],
    "sources": [
      {
        "title": "The \"Marie-Antoinette\" watch No. 160",
        "publisher": "Breguet (magazine Quai de l'Horloge n° 10)",
        "url": "https://www.breguet.com/en/magazine-quai-de-l-horloge/edition-no-10/marie-antoinette-watch-no-160"
      },
      {
        "title": "In Depth: Breguet No. 160 Montre d'Or",
        "publisher": "Watches By SJX",
        "url": "https://watchesbysjx.com/2026/03/breguet-no-160.html",
        "date": "2026-03"
      },
      {
        "title": "Fit for a queen: famous Marie Antoinette Breguet watch will travel to London for new exhibition",
        "publisher": "Science Museum (blog)",
        "url": "https://blog.sciencemuseum.org.uk/fit-for-a-queen-famous-marie-antoinette-breguet-watch-will-travel-to-london-for-new-exhibition/"
      }
    ],
    "image": {
      "path": "images/musee/breguet-160.jpg",
      "caption": "La Breguet n° 160 au musée L. A. Mayer de Jérusalem (2018).",
      "author": "Michael Vainshtein",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:MarieAntoinetteWatch.jpg"
    },
    "notes": [
      "Le registre de 1783 n’indique que « No. 160, Montre d’Or », sans nom de client : le lien avec Marie-Antoinette n’est pas établi par les archives. Breguet évoque un officier de la garde de la reine.",
      "La réserve de marche de 48 heures n’est donnée que par le Science Museum.",
      "Les sources décrivent différemment l’échappement : à ancre selon Breguet, à ancre à levées égales selon SJX, en remplacement d’un échappement à cylindre posé en 1787."
    ]
  },
  {
    "id": "patek-graves-supercomplication",
    "imageNote": "Aucune photographie libre sûre : celle que Wikimedia Commons présente comme la montre de Graves porte le n° 174961 au cadran, alors que le mouvement de la Supercomplication est le n° 198.385. Il s’agit sans doute d’une autre montre.",
    "category": "grandes-complications",
    "name": "Patek Philippe « Henry Graves Jr. Supercomplication »",
    "year": "1933",
    "manufacture": {
      "value": "Patek Philippe, Genève (boîte : Luc Rochat, L'Abbaye, vallée de Joux)",
      "src": [
        0
      ]
    },
    "model": {
      "value": "Montre de poche à grande complication, pièce unique",
      "src": [
        0
      ]
    },
    "reference": {
      "value": "mouvement n° 198.385, boîte n° 416.769",
      "src": [
        0,
        1
      ]
    },
    "date": {
      "value": "1925 (début) – 1932 (achèvement) ; livrée le 19 janvier 1933",
      "src": [
        0,
        1
      ],
      "kind": "achèvement"
    },
    "calibre": {
      "value": "mouvement 25''' à deux trains, en trois étages, 70 rubis",
      "src": [
        0
      ]
    },
    "movementType": {
      "value": "mécanique à remontage manuel, échappement à ancre, balancier bimétallique compensé à vis de réglage en or",
      "src": [
        0
      ]
    },
    "powerReserve": {
      "value": "deux indicateurs de réserve de marche (marche et sonnerie) ; durée non publiée",
      "src": [
        0,
        1
      ]
    },
    "functions": {
      "value": "24 complications : temps sidéral, lever et coucher du soleil, équation du temps ; calendrier perpétuel (date, jour, mois), carte du ciel, âge et phases de lune ; chronographe à rattrapante avec compteurs 30 min et 12 h ; Westminster, grande et petite sonnerie, répétition minutes, réveil ; indicateurs de réserve de marche",
      "src": [
        0,
        1
      ]
    },
    "innovations": [
      {
        "text": "Montre la plus compliquée du monde à sa livraison : 24 complications pour environ 920 composants, dont 430 vis, 110 roues, 120 leviers ou pièces amovibles et 70 rubis.",
        "src": [
          0,
          1
        ]
      },
      {
        "text": "La carte céleste reproduit le ciel nocturne au-dessus de l'appartement de Graves sur la Cinquième Avenue, face à Central Park.",
        "src": [
          0
        ]
      }
    ],
    "context": [
      {
        "text": "Henry Graves Jr. (1868–1953), banquier new-yorkais, commande en 1925 à Patek Philippe la montre la plus compliquée jamais construite, dans une rivalité avec le constructeur automobile James Ward Packard. Il la paie 60 000 francs suisses (environ 15 000 dollars). La conception prend trois ans, la fabrication environ cinq.",
        "src": [
          0,
          1
        ]
      }
    ],
    "anecdotes": [
      {
        "text": "En 1969, Seth G. Atwood l'achète pour son Time Museum de Rockford (Illinois), où elle porte le numéro d'inventaire 4443.",
        "src": [
          0,
          1
        ]
      },
      {
        "text": "Vendue 11 002 500 dollars chez Sotheby's New York le 2 décembre 1999, puis 23 237 000 francs suisses chez Sotheby's Genève le 11 novembre 2014.",
        "src": [
          1
        ]
      }
    ],
    "sources": [
      {
        "title": "Patek Philippe — The Henry Graves Jr. Supercomplication (Important Watches, lot 345)",
        "publisher": "Sotheby's Genève",
        "url": "https://www.sothebys.com/en/auctions/ecatalogue/2014/important-watches-ge1404/lot.345.html?locale=en",
        "date": "2014-11-11"
      },
      {
        "title": "Patek Philippe Henry Graves Supercomplication",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Patek_Philippe_Henry_Graves_Supercomplication"
      }
    ],
    "notes": [
      "Nombre de complications : 24 selon le catalogue Sotheby’s, 25 selon un essai publié dans le même catalogue.",
      "Nombre de composants : environ 920 selon Sotheby’s ; 870 selon le magazine Life, cité par d’autres sources.",
      "Propriétaire actuel non public depuis la vente de 2014."
    ]
  },
  {
    "id": "patek-calibre-89",
    "image": {
      "path": "images/musee/patek-calibre-89.jpg",
      "caption": "Un Calibre 89 en vitrine : le cadran des heures (en haut) et celui du temps sidéral et de la carte du ciel (en bas).",
      "author": "EMore98",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:Patek_Philippe_Caliber_89.jpg"
    },
    "category": "grandes-complications",
    "name": "Patek Philippe Calibre 89",
    "year": "1989",
    "manufacture": {
      "value": "Patek Philippe, Genève",
      "src": [
        0,
        1
      ]
    },
    "model": {
      "value": "Calibre 89 (montre de poche à double face, 150e anniversaire de la maison)",
      "src": [
        0,
        1
      ]
    },
    "date": {
      "value": "avril 1989 (achèvement ; projet approuvé en juin 1979, prototype fonctionnel en juillet 1988)",
      "src": [
        0,
        1
      ],
      "kind": "achèvement"
    },
    "calibre": {
      "value": "Calibre 89, platines en maillechort, trois barillets, quatre niveaux, 126 rubis",
      "src": [
        0,
        1
      ]
    },
    "movementType": {
      "value": "mécanique à remontage manuel, échappement à ancre en ligne droite (roue à 20 dents), balancier Gyromax, tourbillon",
      "src": [
        0
      ]
    },
    "frequency": {
      "value": "18 000 alternances/heure (2,5 Hz)",
      "src": [
        0
      ]
    },
    "powerReserve": {
      "value": "env. 30 heures (train de rouage)",
      "src": [
        0,
        1
      ]
    },
    "functions": {
      "value": "33 complications : heure moyenne, second fuseau, temps sidéral, lever et coucher du soleil, équation du temps, carte du ciel, tourbillon ; calendrier perpétuel séculaire, saisons, équinoxes, solstices, zodiaque, âge et phases de lune, date de Pâques ; chronographe à rattrapante avec compteurs 12 h et 30 min ; Westminster sur quatre timbres, grande et petite sonnerie, répétition minutes, réveil ; indicateurs de réserve de marche, indicateur de position de la couronne, thermomètre",
      "src": [
        0,
        1
      ]
    },
    "innovations": [
      {
        "text": "Selon les sources lues, première montre à indiquer la date de Pâques : une came à 30 positions avance d'un cran par an, et une seconde came couvrant les 29 années suivantes était livrée avec chaque montre. Brevet suisse déposé en mars 1983.",
        "src": [
          1
        ]
      },
      {
        "text": "Calendrier perpétuel séculaire qui corrige les années bissextiles séculaires (brevet suisse d'octobre 1983).",
        "src": [
          0,
          1
        ]
      },
      {
        "text": "Cage de tourbillon en titane effectuant un tour en deux minutes.",
        "src": [
          1
        ]
      }
    ],
    "context": [
      {
        "text": "Pour son 150e anniversaire, Patek Philippe lance en 1979 la construction de la montre la plus compliquée du monde, approuvée par Philippe Stern. L'équipe est dirigée par l'ingénieur Jean-Pierre Musy ; le maître horloger Paul Buclin assure l'assemblage et la finition. La montre compte 1 728 pièces.",
        "src": [
          1
        ]
      }
    ],
    "anecdotes": [
      {
        "text": "L'exemplaire en or jaune est vendu le 9 avril 1989 à l'hôtel des Bergues (vente Antiquorum « The Art of Patek Philippe ») pour 4,95 millions de francs suisses.",
        "src": [
          0,
          1
        ]
      },
      {
        "text": "Quatre exemplaires furent réalisés (or jaune, or rose, or blanc, platine) ; l'exemplaire en or blanc a été adjugé 6 603 500 francs suisses chez Antiquorum le 24 avril 2004.",
        "src": [
          0,
          1
        ]
      },
      {
        "text": "Le prototype achevé par Buclin est conservé au Patek Philippe Museum de Genève.",
        "src": [
          1
        ]
      }
    ],
    "sources": [
      {
        "title": "Patek Philippe \"Calibre 89\", white gold — lot 301",
        "publisher": "Antiquorum",
        "url": "https://catalog.antiquorum.swiss/en/lots/patek-philippe-lot-51-301",
        "date": "2004-04-24"
      },
      {
        "title": "In-Depth: Patek Philippe Calibre 89",
        "publisher": "Watches By SJX",
        "url": "https://watchesbysjx.com/2026/06/in-depth-patek-philippe-calibre-89.html",
        "date": "2026-06"
      }
    ],
    "notes": [
      "Quatre exemplaires et un prototype existent ; le prototype est conservé au Patek Philippe Museum selon SJX.",
      "Le nombre de complications varie selon le décompte : 33, 32 ou 34 (SJX).",
      "Antiquorum écrit « 18 000 vibrations par heure (5 Hz) » : il s’agit d’alternances, soit 2,5 Hz au sens actuel."
    ]
  },
  {
    "id": "vacheron-57260",
    "category": "grandes-complications",
    "name": "Vacheron Constantin Référence 57260",
    "year": "2015",
    "manufacture": {
      "value": "Vacheron Constantin, Genève (département Les Cabinotiers)",
      "src": [
        0
      ]
    },
    "model": {
      "value": "Montre de poche à double face, pièce unique sur commande",
      "src": [
        0,
        3
      ]
    },
    "reference": {
      "value": "57260",
      "src": [
        0
      ]
    },
    "date": {
      "value": "17 septembre 2015 (présentation ; 260e anniversaire de la maison)",
      "src": [
        0,
        1
      ],
      "kind": "présentation"
    },
    "calibre": {
      "value": "Calibre 3750",
      "src": [
        1,
        2
      ]
    },
    "movementType": {
      "value": "mécanique à remontage manuel, tourbillon « armillaire » tournant sur trois axes, spiral sphérique, palettes d'ancre en diamant",
      "src": [
        0,
        1,
        2
      ]
    },
    "frequency": {
      "value": "18 000 alternances/heure (2,5 Hz)",
      "src": [
        1,
        2
      ]
    },
    "powerReserve": {
      "value": "env. 60 heures",
      "src": [
        1,
        2
      ]
    },
    "functions": {
      "value": "57 complications : 6 de chronométrie, 7 de calendrier perpétuel grégorien, 8 de calendrier hébraïque, 9 astronomiques, 1 phase de lune, 1 calendrier religieux, 4 de chronographe à trois roues à colonnes (rattrapante à double rétrograde), 7 de réveil, 8 de sonnerie Westminster, 6 autres dont un mécanisme secret",
      "src": [
        0,
        1
      ]
    },
    "innovations": [
      {
        "text": "Première montre dotée d'un chronographe à rattrapante à double action rétrograde.",
        "src": [
          0
        ]
      },
      {
        "text": "Premier calendrier perpétuel hébraïque mécanique complet dans une montre, avec indication de Yom Kippour.",
        "src": [
          0,
          4
        ]
      },
      {
        "text": "Second fuseau 12 heures avec affichage numérique de l'heure universelle, présenté comme le premier nouveau système de ce type depuis celui de Louis Cottier (vers 1935).",
        "src": [
          0
        ]
      },
      {
        "text": "Mode « silence de nuit » qui s'enclenche automatiquement ; tourbillon armillaire tournant en une minute sur trois plans.",
        "src": [
          0,
          3
        ]
      }
    ],
    "context": [
      {
        "text": "Commandée par un collectionneur anonyme, la Référence 57260 a été réalisée en huit ans par trois maîtres horlogers de Vacheron Constantin. Présentée en septembre 2015 pour le 260e anniversaire de la maison, elle devenait avec 57 complications la montre la plus compliquée jamais construite.",
        "src": [
          0,
          1,
          3
        ]
      }
    ],
    "anecdotes": [
      {
        "text": "À la demande du client, le prix n'a pas été divulgué.",
        "src": [
          3
        ]
      },
      {
        "text": "Selon WatchTime, elle mesure 98 mm de diamètre et 50,55 mm d'épaisseur dans une boîte en or blanc 18 carats ; le mouvement fait 72 mm de diamètre et 36 mm d'épaisseur.",
        "src": [
          1
        ]
      }
    ],
    "sources": [
      {
        "title": "Reference 57260",
        "publisher": "Vacheron Constantin (press lounge)",
        "url": "https://presslounge.vacheron-constantin.com/reference-57260/",
        "date": "2015-09-17"
      },
      {
        "title": "5 things you need to know about the prestigious Vacheron Constantin (Rüdiger Bucher, repris de WatchTime)",
        "publisher": "WebChronos / WatchTime",
        "url": "https://en.webchronos.net/features/85883/",
        "date": "2022-10-27"
      },
      {
        "title": "Vacheron Constantin Reference 57260",
        "publisher": "Time and Watches (blog)",
        "url": "https://www.timeandwatches.com/2015/09/vacheron-constantin-reference-57260.html",
        "date": "2015-09-17"
      },
      {
        "title": "Vacheron creates world's most complicated watch",
        "publisher": "National Jeweler",
        "url": "https://www.nationaljeweler.com/watches/product-releases/3450-vacheron-creates-world-s-most-complicated-watch",
        "date": "2016-02-07"
      },
      {
        "title": "Why the Vacheron ref. 57260 is truly awesome",
        "publisher": "Revolution",
        "url": "https://revolutionwatch.com/why-the-vacheron-ref-57260-is-truly-awesome/",
        "date": "2015-09-21"
      }
    ],
    "notes": [
      "Le calibre, la fréquence et la réserve de marche viennent de la presse horlogère ; la page officielle de la marque ne les donne pas.",
      "Composants : 2 826 ou « plus de 2 800 » selon les sources.",
      "Une montre plus compliquée a depuis été présentée par la même maison ; la 57260 n’est plus détentrice du record."
    ]
  }
]
