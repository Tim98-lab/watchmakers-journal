# Chroniques — Conception du moteur d'enquête et de « Le secret de la longitude »

> Énigmes simplifiées depuis cette conception : voir [revision-enigmes.md](revision-enigmes.md).

Statut : **conception validée** le 12 décembre 2026.
- Le cadre de 1772 est retenu.
- Les décors en SVG original seront dessinés pour l'application.
- **Les cinq enquêtes** passent au format aventure. La longitude sert de référence ; chacune des quatre autres fera l'objet d'un scénario soumis à validation avant d'être développée (CLAUDE.md §11).

**État de réalisation (décembre 2026) :** les six chapitres de la longitude sont réalisés (`src/features/chroniques/investigations/longitude/`) : 6 lieux, 8 personnages, 11 énigmes, épilogues selon la conclusion. Les écarts entre la conception et la réalisation des chapitres 3 à 6 sont décrits au §8.

---

## 1. État actuel du projet (audit)

### 1.1 Architecture générale

| Domaine | Emplacement | État |
|---|---|---|
| Atelier, Unitas 6497 | `src/simulation/`, `src/features/atelier/` | Terminé. **Non concerné par ce chantier** : aucun fichier n'y sera modifié. |
| Académie | `src/data/academie/`, `src/features/academie/` | Six parcours, figures interactives. |
| Chroniques | `src/data/chroniques/*.ts`, `src/features/chroniques/` | Cinq « dossiers » linéaires (voir 1.2). |
| Musée, Bibliothèque, Journal | `src/features/…`, `src/services/…` | Opérationnels. |
| Stockage | `src/services/storage/db.ts` (IndexedDB v2, migrations), `services/progress/answers.ts` | Réponses stockées sous les clés `enquete:<id>:<étape>`. |
| Hors connexion | `src/sw.ts` (précache, plus un cache média à la demande) | Fonctionnel, testé par `npm run test:e2e`. |

### 1.2 Ce qui existe dans Chroniques

- **Type `Investigation`** (`src/types/content.ts`) : une suite d'étapes linéaires (texte, documents, une question à choix), puis une conclusion et des sources.
- **`EnquetePage.tsx`** : affiche les étapes une à une ; répondre à une question ouvre l'étape suivante.
- **Cinq enquêtes rédigées**, aux faits vérifiés et sourcés. `longitude.ts` compte 6 étapes, 4 documents (dont 3 images sous licence libre) et 10 sources.
- **Branchements** : progression et succès dans le Journal (`ProgressSection`, `achievements.ts`), favoris, renvois depuis l'Académie (`kind: 'chronique'`), tests de contenu (`content.test.ts`, `progress.test.ts`).

Ce n'est pas un jeu : il n'y a ni lieux, ni déplacements, ni personnages avec qui parler, ni objets à examiner, ni carnet, ni indices progressifs, ni score.

### 1.3 À conserver, adapter ou remplacer

| Élément | Décision | Raison |
|---|---|---|
| Faits, documents, images et sources de `longitude.ts` | **Conserver** | Déjà vérifiés. Ils deviennent les documents et indices de l'aventure. |
| `RichText`, `BlockView`, `LicensedImage`, `SourceList`, `NatureBadge`, `FavoriteButton` | **Conserver** | Réutilisés tels quels dans le carnet et les documents. |
| Route `/chroniques/:enqueteId` | **Conserver** | Elle choisit l'affichage selon le format de l'enquête. Les favoris et les renvois existants restent valides. |
| Enquêtes 2 à 5 | **Conserver provisoirement** au format « dossier », signalé comme tel | Elles seront converties une à une après la longitude. Rien n'est perdu entre-temps. |
| Type `Investigation` | **Adapter** : ajout de `format: 'dossier' \| 'aventure'` | Les deux formats coexistent pendant la transition. |
| Journal, succès, sauvegarde | **Adapter** | Ils lisent la progression des deux formats. La sauvegarde de fichier inclut le nouveau store. |
| Les 6 questions linéaires de la longitude | **Remplacer** par les énigmes du §4 | Leur contenu technique est repris et enrichi. |
| `EnquetePage` pour la longitude | **Remplacer** par `AventurePage` | Le format dossier reste servi par `EnquetePage`. |

---

## 2. Architecture du moteur d'enquête

### 2.1 Principe

Trois couches strictement séparées (CLAUDE.md §5.3, architecture technique) :

1. **Données** (`src/features/chroniques/investigations/longitude/`). Une enquête est une description déclarative : lieux, scènes, personnages, dialogues, indices, énigmes et conditions. Aucun code de rendu.
2. **Moteur** (`src/features/chroniques/engine/`). C'est du TypeScript pur, sans React ni DOM : un état, des actions et une fonction de transition. Il est entièrement testable avec Vitest, comme le moteur d'intervention de l'Atelier.
3. **Rendu** (`scenes/`, `puzzles/`, `ui/`). Ce sont des composants React qui lisent l'état et envoient des actions. Les décors sont en SVG et les animations utilisent Framer Motion, déjà présent.

**Aucune dépendance nouvelle n'est nécessaire.**

### 2.2 Arborescence proposée

```
src/features/chroniques/
  engine/
    types.ts          définitions (Adventure, Location, Hotspot, Dialogue, Clue, Puzzle…)
    conditions.ts     évaluation des conditions (indice possédé, énigme résolue, lieu visité…)
    effects.ts        application des effets (donner un indice, ouvrir un lieu, poser un drapeau…)
    reducer.ts        applyAction(def, state, action) → { state, events }
    score.ts          calcul du mérite (indices utilisés, erreurs)
    validate.ts       vérification statique d'une enquête (références, accessibilité, absence d'impasse)
    engine.test.ts
  puzzles/            un module par type d'énigme : check() pur + composant React
    choice/ numeric/ ordering/ selection/ hotspot/ evidence/
  scenes/             SceneView (décor panoramique, zones interactives), MapView, transitions
  dialogue/           DialogueBox, choix de sujets, présentation d'indices
  notebook/           carnet d'enquête (onglets)
  investigations/
    longitude/        data.ts, dialogues.ts, puzzles.ts, scenes/*.svg.tsx (code séparé, chargé à la demande)
  AventurePage.tsx
```

### 2.3 Modèle de données (extrait)

```ts
type Condition =
  | { clue: string } | { puzzle: string } | { visited: string } | { flag: string }
  | { all: Condition[] } | { any: Condition[] } | { not: Condition }

type Effect =
  | { giveClue: string } | { unlockLocation: string } | { setFlag: string }
  | { startDialogue: string } | { openPuzzle: string } | { advanceChapter: string }

interface Location { id; name; era; mapPosition; scene: SceneRef; unlockedBy?: Condition; arrival?: Transition }
interface Hotspot  { id; shape: Polygon; label; requires?: Condition; examine: Block[]; effects?: Effect[]; nature: 'historique' | 'reconstitution' | 'fiction' }
interface Character { id; name; dates?; role; nature; portrait; personality; topics: Topic[] }
interface Topic    { id; label; requires?: Condition; lines: Line[]; effects?: Effect[] }   // sujet de conversation
interface Reaction { clue: string; lines: Line[]; effects?: Effect[] }                       // indice présenté
interface Clue     { id; title; text; source?: SourceRef; nature; tags: string[] }
interface Puzzle   { id; title; difficulty: 1|2|3; type: …; statement; data; solution; explanation; hints: [string, string, string]; nature }
```

- **Choix retenus à la réalisation** (fichiers `src/features/chroniques/engine/`) :
  - les déblocages (lieux, énigmes, chapitres, hypothèses) **se déduisent des conditions** au lieu d'être stockés ;
  - les seuls effets sont donc « donner un indice » et « poser un drapeau » ;
  - les conditions n'ont pas de négation, et l'état ne fait que croître. Une exploration exhaustive réussie depuis le départ (`validate.ts`) prouve donc qu'aucune impasse n'existe.
- **Moteur d'énigmes.** Chaque type d'énigme fournit une fonction pure `check(puzzle, answer) → { correct, feedback? }`. La solution de chaque énigme est vérifiée par un test unitaire, et `validate.ts` contrôle que chaque solution est atteignable avec les seuls indices disponibles à ce moment.
- **Distinction fait / fiction.** Chaque lieu, objet, personnage, indice et énigme porte un champ `nature` affiché dans l'interface, comme aujourd'hui avec `NatureBadge`.

### 2.4 État et sauvegarde

```ts
interface AdventureState {
  schema: 1
  chapter: string
  location: string
  visited: string[]; unlocked: string[]; clues: string[]; flags: string[]
  examined: string[]                       // objets déjà examinés (repère visuel)
  puzzles: Record<string, { solved: boolean; attempts: number; hints: 0|1|2|3; revealed: boolean }>
  hypotheses: Record<string, 'ouverte' | 'resolue'>
  finishedAt?: number
}
```

- **Stockage.** Une migration IndexedDB **v3** ajoute un store `adventures` (clé : identifiant de l'enquête). La sauvegarde est automatique après chaque action.
- **Sauvegarde de fichier.** L'export et l'import du Journal (`backup.ts`) incluent ce store.
- **Ancienne progression.** Les anciennes réponses `enquete:longitude:*` sont conservées mais n'ouvrent rien dans la nouvelle aventure. Le Journal l'indique une fois.

### 2.5 Score (« mérite »)

- Chaque énigme vaut 100 points de mérite.
- Une erreur coûte 10 points. Les trois niveaux d'aide coûtent respectivement 10, 20 et 30 points.
- Le plancher est de 20 points, même lorsque la solution a été consultée.
- **Aucun blocage.** Après la troisième aide, le joueur peut consulter la solution et son explication, puis continuer.
- Le bilan final affiche le mérite, les aides utilisées, les objets examinés sur le total, les lieux visités, les énigmes résolues et la conclusion retenue.

---

## 3. Scénario — « Le secret de la longitude »

### 3.1 Cadre et part de fiction

- **Moment choisi : Londres et Plymouth, fin juin à juillet 1772.** C'est un moment historique réel et compact :
  - H5 est à l'épreuve à l'observatoire du roi à Kew (mai à juillet 1772) ;
  - K1, la copie de H4 par Kendall, part avec Cook sur le HMS Resolution (juillet 1772) ;
  - la querelle entre Harrison et le Board of Longitude n'est pas tranchée, et le Parlement ne paiera qu'en juin 1773.

  Le joueur reste à la même époque du début à la fin. Les épreuves passées (H1 en 1736, la Jamaïque en 1762, la Barbade en 1764, Greenwich en 1766-1767) arrivent sous forme de **témoignages et de documents**, ce qui est le matériau même d'une enquête.
- **Ce qui est inventé, et signalé comme tel :**
  - le joueur, enquêteur indépendant ;
  - sa commanditaire, **Margaret Penrose**, armatrice à Wapping ;
  - son navire, la *Constance*, et l'incident qui la concerne ;
  - le maître d'équipage **Samuel Rook** ;
  - les répliques de tous les personnages ;
  - les données des exercices marquées « données construites ».
- **Ce qui reste historique :** les personnes, les dates, les machines, les épreuves et leurs résultats. Aucune scène inventée n'est présentée comme réelle, et les rencontres du joueur sont signalées comme « rencontre imaginée ».

### 3.2 L'intrigue

La *Constance*, un navire de Mrs Penrose, revient des Antilles après avoir manqué son atterrissage de près de quatre degrés : la montre ordinaire du capitaine et l'estime se contredisaient.

L'armatrice doit choisir avant l'automne :
- acheter pour ses navires une montre « à la manière de Mr Harrison » ;
- ou faire instruire ses officiers à la méthode des distances lunaires de l'Almanach nautique.

Elle vous charge de découvrir **le secret de la longitude** : qu'est-ce qui, au juste, permet de connaître l'heure de Londres au milieu de l'Atlantique, et peut-on s'y fier ?

L'enquête conduit chez Harrison, à Greenwich, chez Kendall, à Kew et à Plymouth. Elle se conclut par **le rapport à Mrs Penrose**, où le joueur doit étayer sa recommandation par les preuves du carnet.

Le « secret » révélé à la fin : **une montre n'a pas à être exacte, mais sa marche doit être régulière et connue**, et il faut savoir la contrôler. C'est le principe de la chronométrie.

### 3.3 Lieux et enchaînement

```
           ┌──────────────► Red Lion Square (Harrison) ──┐
Wapping ───┤                                              ├──► Atelier Kendall ──► Kew ──► Plymouth ──► Wapping (rapport)
(ch. 1)    └──────────────► Greenwich (Maskelyne) ───────┘
                     ch. 2 : ordre libre                       ch. 3        ch. 4    ch. 5      ch. 6
```

| # | Lieu | Date (jeu) | Accès | Ce qu'on y fait |
|---|---|---|---|---|
| 1 | **Comptoir Penrose, Wapping**, sur la Tamise. Le quai est réel ; le comptoir est inventé. | fin juin 1772 | départ | Commande de l'enquête. Journal de bord de la *Constance*. Énigmes 1 et 2. |
| 2 | **Maison-atelier de John Harrison, Red Lion Square, Holborn** (adresse à vérifier, voir §6) | fin juin | après l'énigme 1 et une lettre d'introduction | John et William Harrison. Énigmes 3 et 4. |
| 3 | **Observatoire royal, Greenwich.** On y arrive par la Tamise, en barque. | fin juin | après l'énigme 1 | Nevil Maskelyne. Énigmes 5 et 6. |
| 4 | **Atelier de Larcum Kendall**, Londres (reconstitution) | début juillet | énigmes 4 et 6 résolues, et indice « la copie de Kendall » | Larcum Kendall. Énigmes 7 et 8. |
| 5 | **Observatoire du roi, Richmond (Kew)** | début juillet | invitation de William Harrison et énigme 8 | Stephen Demainbray, H5. Énigme 9. |
| 6 | **Plymouth, HMS Resolution au mouillage** | avant le 13 juillet | énigme 9 | William Wales, K1. Énigme 10. |
| 7 | **Retour à Wapping** | fin juillet | énigme 10 | Rapport, énigme 11, épilogue historique. |

- **Cohérence géographique.** Wapping et Holborn se rejoignent à pied ou en fiacre. On gagne Greenwich et Richmond par la Tamise ou la route. Plymouth est à plusieurs jours de diligence : la transition l'indique, sans durée chiffrée tant qu'elle n'est pas vérifiée.
- **Carte.** C'est une carte de Londres dessinée à la manière des plans du XVIIIe siècle. Plymouth y figure en médaillon, et les lieux verrouillés sont grisés.

### 3.4 Personnages

| Personnage | Nature | Rôle | Personnalité | Ce qu'il révèle | Contradiction ou secret |
|---|---|---|---|---|---|
| **Margaret Penrose** | inventé | Commanditaire, armatrice | Pragmatique et pressée ; elle compte en livres sterling. | L'incident de la *Constance* ; le budget. | Elle veut une réponse simple. |
| **Samuel Rook** | inventé | Maître d'équipage de la *Constance* | Marin bourru, honnête. | Journal de bord, montre du capitaine, estime. | Il soutient que la montre « n'a jamais menti ». Le journal prouve qu'elle avançait. |
| **John Harrison** (1693-1776) | historique | Inventeur de H1 à H5, 79 ans | Fier, méfiant, accent du Yorkshire, rancunier envers le Board. | Grille compensatrice ; principe de H4 ; ses griefs. | Il attribue l'échec de Greenwich aux conditions d'épreuve. |
| **William Harrison** (1728-1815) | historique | Son fils, qui a accompagné H4 en mer | Diplomate, précis, protecteur envers son père. | Récits de la Jamaïque (1762) et de la Barbade (1764) ; la marche déclarée. | Il défend la montre mais concède que sa marche doit être connue d'avance. |
| **Nevil Maskelyne** (1732-1811) | historique | Astronome royal, membre du Board | Méthodique, courtois, inflexible sur la preuve. | Distances lunaires, Almanach nautique ; épreuve de H4 à Greenwich (1766-1767). | Il doute du résultat de la Jamaïque, dont la longitude de référence était incertaine (fait). |
| **Larcum Kendall** (1719-1790, vérifié) | historique | Horloger, auteur de K1 | Artisan scrupuleux, peu bavard. | Ce que coûte reproduire H4 : temps, savoir-faire. | Reconnaît que la copie est fidèle mais longue et chère. |
| **Stephen Demainbray** (1710-1782, vérifié) | historique | Responsable de l'observatoire du roi à Richmond | Savant de cour, prudent. | Protocole d'épreuve de H5 : comparaison quotidienne à une pendule astronomique. | — |
| **William Wales** (vers 1734-1798, vérifié) | historique | Astronome nommé par le Board pour le voyage de Cook | Rigoureux, curieux. | Usage combiné de la montre et des lunaires en mer. | — |
| George III, James Cook | historiques | Mentionnés seulement, sans rencontre | — | — | — |

Les personnages historiques **ne disent que ce qui est cohérent avec les sources**. Leurs répliques sont fictives et signalées comme telles dans le carnet (« propos imaginés, fondés sur… »).

### 3.5 Objets interactifs par lieu

`H` = fait historique, `R` = reconstitution plausible, `F` = fiction.

- **Wapping, comptoir Penrose :**
  - journal de bord de la *Constance* (F) → indice « Midi à bord, 2 h 36 à la montre » ;
  - montre du capitaine (F) → indice « Elle avançait » ;
  - compas de route, loch et ligne, ampoulette, octant, Almanach nautique de 1772 (R ; l'Almanach existe depuis l'année 1767, H) ;
  - carte de l'Atlantique (R) ;
  - fenêtre sur le quai (R) → description de Wapping.
- **Red Lion Square :**
  - établi et outils (R) ;
  - pendule de régulateur avec **grille de laiton et d'acier** (principe : H ; l'objet précis : R) ;
  - exemplaire des *Principles of Mr Harrison's Time-keeper* de 1767 (H, document existant) ;
  - pamphlet de Harrison contre Maskelyne, 1767 (H, à vérifier) ;
  - portrait par Thomas King (H, image existante) ;
  - lettres de la Jamaïque et de la Barbade (contenu : H).
- **Greenwich :**
  - instrument des passages (R) ;
  - pendules astronomiques (R) ;
  - Almanach de 1767 (H) ;
  - compte rendu de l'épreuve de H4 à l'Observatoire (H, à vérifier) ;
  - lunette pointée vers la Lune (R) ;
  - registre des observations (R ; données construites).
- **Atelier Kendall :**
  - gravure du mouvement de H4 (H, image existante) ;
  - pièces en cours, palettes de diamant sous loupe (R) ;
  - photographie actuelle de H4 (H, signalée comme anachronique dans un cadre « Aujourd'hui ») ;
  - registre de commandes (R).
- **Kew :**
  - pendule de référence (R) ;
  - cahier des comparaisons quotidiennes (données construites) ;
  - armoire fermée de H5 (R) ;
  - lunette méridienne (R).
- **Plymouth :**
  - coffre de K1 (R ; détail des serrures à vérifier) ;
  - registre de remontage (R) ;
  - sextant ou octant de Wales (R) ;
  - vue de la rade (R).

### 3.6 Indices (extrait du carnet)

| Indice | Obtenu | Nature | Étiquettes (rapport final) |
|---|---|---|---|
| Heure à bord de la *Constance* | Journal de bord | F | calcul |
| La montre du capitaine avançait | Rook et journal | F | fiabilité |
| L'estime : cap, vitesse, temps | Énigme 2 | H (principe) | alternative |
| Le Longitude Act de 1714 | Document existant | H | enjeu |
| Grille compensatrice | Énigme 3 | H | technique |
| Jamaïque, 1762 : 5,1 s | William | H | fiabilité |
| Barbade, 1764 : environ 39 s | William | H (sources divergentes, signalé) | fiabilité |
| La longitude de la Jamaïque était incertaine | Maskelyne, en lui présentant l'indice « Jamaïque » | H | doute |
| Almanach nautique, depuis l'année 1767 | Greenwich | H | alternative |
| 1′ d'erreur sur la distance lunaire ≈ ½° | Énigme 5 | calcul vérifié | alternative |
| La marche de H4 variait selon les positions | Énigme 6 | données construites ; fait à vérifier | doute |
| Le chemin de la force dans H4, remontoir de 7,5 s | Énigme 7 | H | technique |
| K1 : commandée en 1766, achevée en 1769 | Kendall | H | coût |
| Régularité plutôt qu'exactitude | Énigme 9 | principe | fiabilité |
| La montre est contrôlée par les lunaires | Énigme 10 | principe | contrôle |

**Hypothèses** (questions ouvertes du carnet, résolues au fil de l'enquête) :
1. Pourquoi la *Constance* s'est-elle perdue ?
2. La montre de Harrison est-elle fiable ?
3. Pourquoi le Board refuse-t-il de payer ?
4. Peut-on en fabriquer d'autres ?
5. Que recommander à Mrs Penrose ?

### 3.7 Dialogues (extraits représentatifs)

Les répliques sont courtes, de deux à quatre bulles par sujet. Les **sujets** apparaissent selon les indices détenus. **Présenter un indice** à un personnage déclenche une réaction prévue, ou une réponse neutre.

**Margaret Penrose, ouverture :**
> — Asseyez-vous. La *Constance* devait toucher le cap Lizard ; elle a vu les Scilly par le travers, trois jours trop tôt. Mon capitaine jure par sa montre, mon maître d'équipage par son loch.
> — Les gentlemen de Greenwich parlent de la Lune, ceux de Holborn d'une montre. On me demande cinq cents livres pour l'une et la patience d'un astronome pour l'autre. Trouvez-moi lequel croire.

*(Le montant n'est qu'une rumeur dans la bouche du personnage. Le coût réel de K1 sera vérifié avant d'être cité comme un fait.)*

**Samuel Rook, sujet « La montre du capitaine » :**
> — Réglée à Londres, madame, et jamais elle n'a bronché ! Elle marquait l'heure de Londres comme l'horloge de Saint-Paul.
> — Le journal ? C'est le second qui le tenait. Lisez vous-même.

**John Harrison, après présentation de l'indice « Jamaïque, 5,1 s » :**
> — Cinq secondes en quatre-vingt-un jours. Montrez-moi un astronome qui en fasse autant avec sa Lune.
> — Et l'on me demande encore de démonter, de dessiner, de faire copier… On ne paie pas un homme, on le fait attendre.

**William Harrison, sujet « La marche déclarée » :**
> — Mon père n'a jamais prétendu que la montre était juste à la seconde. Avant le départ, nous avons déclaré combien elle gagnait chaque jour.
> — Ce qu'on corrige d'avance n'est pas une erreur. L'erreur, c'est ce qui reste. *(→ énigme 4)*

**Nevil Maskelyne, après présentation de l'indice « Jamaïque, 5,1 s » :**
> — Un beau chiffre, je ne le conteste pas. Mais comparé à quoi ? La longitude de Port Royal elle-même n'était pas établie avec cette exactitude.
> — Une épreuve ne prouve rien si la référence est plus incertaine que l'instrument. *(→ indice « longitude de la Jamaïque incertaine »)*

**Larcum Kendall, sujet « Copier H4 » :**
> — On m'a demandé une copie. Pas une montre semblable : une copie. Chaque pièce, chaque rapport de denture.
> — Trois ans. Et je connaissais le dessin. Comptez combien de navires compte la Marine.

**Stephen Demainbray, sujet « L'épreuve de Kew » :**
> — Chaque jour, à la même heure, nous comparons la montre à la pendule de l'observatoire, réglée sur les passages d'étoiles.
> — Sa Majesté ne demande pas si la montre est à l'heure, mais si elle gagne chaque jour la même chose.

**William Wales, sujet « La montre et la Lune » :**
> — La montre me donne une position chaque midi. Les distances lunaires, quand le ciel le permet, me disent si elle s'égare.
> — L'une sans l'autre, je n'y engagerais pas un navire.

### 3.8 Progression scénarisée

| Chapitre | Lieux | Ouverture |
|---|---|---|
| 1. La *Constance* | Wapping | Énigmes 1 et 2 ; ouvre Red Lion Square et Greenwich. |
| 2. Deux méthodes | Red Lion Square, Greenwich, dans l'ordre choisi | Énigmes 3 à 6 ; confrontation des témoignages ; ouvre Kendall. |
| 3. La copie | Atelier Kendall | Énigmes 7 et 8 ; William invite à Kew. |
| 4. L'épreuve du roi | Kew | Énigme 9 ; ouvre Plymouth. |
| 5. Le départ de K1 | Plymouth | Énigme 10 ; retour à Wapping. |
| 6. Le rapport | Wapping | Énigme 11, puis épilogue (faits de 1772-1776). |

**Épilogue historique** (faits déjà vérifiés dans `longitude.ts`) :
- H5 éprouvée à Kew ;
- 8 750 £ accordées par le Parlement en juin 1773 ;
- K1 avec Cook en 1772-1775, puis lors du troisième voyage ;
- mort de Harrison en 1776 ;
- coexistence durable des deux méthodes.

---

## 4. Énigmes (solutions vérifiées)

Les difficultés vont de ★ à ★★★. « Données construites » signifie que les chiffres sont inventés pour l'exercice, ce qui est signalé dans l'énoncé. Chaque énigme dispose de 3 aides progressives.

### 1. Midi à bord ★ (calcul, Wapping)
- **Énoncé.** Au midi solaire du navire, la montre du capitaine, réglée sur Londres, marque 2 h 36 de l'après-midi. Quelle longitude le capitaine en déduit-il ?
- **Solution : 39° Ouest.** Londres est en avance de 2,6 h, donc le navire est à l'ouest ; 2,6 × 15 = 39°.
- **Aides :**
  1. La Terre tourne de 360° en 24 h.
  2. Une heure d'écart vaut 15°.
  3. 2 h 36 min = 2,6 h.

### 2. Ce que sait un marin ★ (observation, Wapping)
- **Énoncé.** Dans le comptoir, désignez les trois instruments de l'**estime** : connaître sa position par le cap, la vitesse et le temps écoulé.
- **Solution : compas, loch et ligne, ampoulette.** L'octant et l'Almanach servent à la latitude et aux lunaires, pas à l'estime.
- **Aides :**
  1. Il faut une direction, une vitesse et une durée.
  2. La vitesse se mesure avec une corde à nœuds.
  3. Le sable mesure la durée du filage du loch.

### 3. La grille du charpentier ★★ (mécanique, Red Lion Square)
- **Énoncé.** La tige d'un pendule s'allonge à la chaleur. Harrison oppose des tiges d'acier, qui allongent le pendule, à des tiges de laiton, qui le raccourcissent. Le laiton se dilate environ 1,6 fois plus que l'acier : environ 19 × 10⁻⁶ contre 11,5 × 10⁻⁶ par °C, valeurs usuelles. Quelle proportion de longueurs compense ?
- **Solution : environ 1,6 fois plus de longueur d'acier que de laiton.** On veut L_acier × 11,5 = L_laiton × 19, donc L_acier / L_laiton ≈ 1,65.
- **Explication.** Le pendule ne vaut rien en mer, ce qui amène au balancier.
- **Aides :**
  1. Les deux allongements doivent s'annuler.
  2. Le métal qui se dilate le moins doit être le plus long.
  3. Égalez le produit longueur × coefficient.

### 4. Ce qui reste ★★ (calcul, Red Lion Square, données construites)
- **Énoncé.** Une montre est déclarée gagner 3 s par jour. Après 47 jours de mer, elle avance de 2 min 30 s sur l'heure vraie du port de départ. Quelle est l'erreur réelle, et que vaut-elle en longitude ?
- **Solution : 9 s, soit 2′15″ d'arc** (environ 2 milles à l'équateur).
  - 47 × 3 = 141 s prévues ; 150 − 141 = 9 s ;
  - 9 × 15″ = 135″.
- **Aides :**
  1. La marche déclarée se corrige.
  2. Calculez l'avance prévue.
  3. Soustrayez-la de l'avance constatée.

### 5. La Lune pour aiguille ★★★ (calcul, Greenwich)
- **Énoncé.** La Lune fait le tour du ciel par rapport aux étoiles en 27,3 jours environ. Si l'on mesure sa distance à une étoile avec 1′ d'arc d'erreur, de combien se trompe-t-on en longitude ?
- **Solution : environ ½°.**
  - 360° / 27,32 j ≈ 13,2° par jour ≈ 33′ par heure ;
  - 1′ d'arc correspond à environ 1,8 min de temps, soit environ 27′ de longitude.
- **Explication.** C'est pourquoi la méthode exige un instrument précis et les tables de l'Almanach.
- **Aides :**
  1. La Lune est une aiguille d'horloge très lente.
  2. Calculez sa vitesse en minutes d'arc par heure.
  3. 1 minute de temps vaut 15′ de longitude.

### 6. Le registre de Greenwich ★★★ (comparaison de documents)
**Version réalisée :** l'énigme utilise désormais des faits vérifiés (voir section 6) et non plus le registre construit décrit ci-dessous. Le joueur doit confronter trois indices : l'épreuve de Greenwich, les positions imposées et la référence incertaine de la Jamaïque. Il choisit ensuite, parmi plusieurs affirmations, la seule qui leur soit compatible.

*Version initiale (remplacée) :*
- **Énoncé.** Le registre donne la marche diurne de la montre sur plusieurs semaines, selon sa position (cadran en haut, cadran en bas, pendant en haut). Quelle affirmation est compatible **à la fois** avec ce registre et avec le résultat de la Jamaïque ?
- **Solution.** « La montre peut tenir l'heure en mer si sa marche reste constante, mais une marche qui change selon la position ne peut pas être corrigée d'avance. »
- **Explication.** Les deux camps ont chacun une part de raison.
- **Aides :**
  1. Comparez les marches d'une position à l'autre.
  2. Une marche qui change n'est plus déclarable.
  3. Ne cherchez pas un coupable : cherchez la condition.

### 7. Le chemin de la force ★★ (ordonnancement, Kendall)
- **Énoncé.** Remettez dans l'ordre le trajet de l'énergie dans H4.
- **Solution :**
  1. ressort moteur ;
  2. fusée ;
  3. rouage ;
  4. **remontoir** (réarmé environ toutes les 7,5 s) ;
  5. roue d'échappement ;
  6. palettes de diamant ;
  7. balancier et spiral.
- **Aides :**
  1. L'énergie part du ressort.
  2. Le remontoir isole l'échappement.
  3. Le balancier reçoit l'impulsion en dernier.

### 8. Une copie ou une flotte ★ (déduction, Kendall)
- **Énoncé.** K1 a été commandée en 1766 et achevée en 1769. Que peut-on en conclure pour équiper la flotte marchande de Mrs Penrose cette année ?
- **Solution.** La méthode est reproductible, mais pas encore en quantité ni à un prix accessible.
- **Aides :**
  1. Comptez les années.
  2. Un seul horloger, une seule montre.
  3. Reproductible n'est pas disponible.

### 9. Dix semaines à Kew ★★ (lecture de données, données construites)
- **Énoncé.** Deux montres sont comparées 7 jours de suite à la pendule de l'observatoire. Écarts relevés, en secondes :
  - **montre A** : 0 ; +0,3 ; +0,7 ; +1,0 ; +1,3 ; +1,7 ; +2,0 ;
  - **montre B** : 0 ; +1 ; −1 ; +2 ; 0 ; +1 ; 0.

  Laquelle confieriez-vous à un navire ?
- **Solution : la montre A.** Elle gagne régulièrement 1/3 s par jour, ce qui se corrige. B finit « à l'heure » mais varie de façon imprévisible.
- **Question complémentaire.** Avance prévue de A après 42 jours : **14 s**.
- **Aides :**
  1. Regardez l'écart d'un jour à l'autre.
  2. Une avance constante se prévoit.
  3. Être à l'heure le dernier jour ne prouve rien.

### 10. La montre et la Lune ★★★ (déduction et calcul, Plymouth, données construites)
- **Énoncé.** En mer, plusieurs séries de distances lunaires (précision moyenne de ±10′) donnent chaque semaine une longitude **moins occidentale** que celle de la montre. L'écart vaut 0′, puis 15′, 30′ et 45′. Que conclure ?
- **Solution.** La montre gagne environ **8,6 s par jour** de plus que sa marche déclarée.
  - 15′ d'arc = 1 min de temps par semaine, soit 60 / 7 ≈ 8,6 s par jour ;
  - si la montre gagne, l'heure de Greenwich lue est trop tardive, donc la longitude Ouest est surestimée.
- **Explication.** Une lunaire isolée est peu précise, mais leur tendance révèle la dérive.
- **Aides :**
  1. L'écart grandit régulièrement.
  2. 1′ de longitude vaut 4 s de temps.
  3. Divisez la dérive hebdomadaire par 7.

### 11. Le rapport ★★★ (présentation de preuves, Wapping)
- **Énoncé.** Choisissez une recommandation, puis appuyez-la sur trois indices du carnet.
- **Solution.**
  - **Recommandation :** former dès maintenant les officiers aux distances lunaires avec l'Almanach ; acquérir une montre marine lorsque des copies fiables seront disponibles et abordables ; toujours contrôler la montre par les lunaires.
  - **Indices acceptés :** au moins un indice étiqueté « fiabilité » ou « contrôle », un « coût », un « alternative ». **Plusieurs combinaisons sont justes**, et la vérification porte sur les étiquettes.
- **Conclusion obtenue.** Il y a trois issues possibles, chacune expliquée :
  - **juste** : la recommandation ci-dessus ;
  - **partielle** : tout miser sur la montre, ou tout sur la Lune ;
  - **erronée** : se fier à la montre ordinaire.
- **Aides :**
  1. Relisez les hypothèses du carnet.
  2. Chaque méthode a sa faiblesse.
  3. Et si l'une contrôlait l'autre ?

**Énigmes optionnelles** (« curiosités », non bloquantes, à valider plus tard) :
- lecture d'un cadran de régulateur ;
- énigme logique des trois clés du coffre de K1, si le détail historique est confirmé, sinon présentée comme fiction.

---

## 5. Direction artistique

### 5.1 Principe
**Gravure rehaussée** : trait d'encre brun-noir, hachures et tailles croisées pour les ombres, papier vergé ivoire, lavis d'aquarelle léger et désaturé propre à chaque lieu.

Inspirations (sans copie) :
- vues de Londres et de la Tamise du milieu du XVIIIe siècle ;
- planches de métiers de l'*Encyclopédie* pour les ateliers ;
- plans de Londres de l'époque pour la carte.

Aucun emprunt à l'esthétique d'un jeu existant.

### 5.2 Technique
- **Décors en SVG original**, dessinés pour l'application :
  - environ 40 à 120 Ko par lieu, nets sur Retina, animables, sans problème de droits, utilisables hors connexion ;
  - hachures par motifs SVG, grain de papier par un filtre `feTurbulence` léger ;
  - chargés à la demande, lieu par lieu.
- **Format.** Les scènes sont des panoramas (environ 1600 × 1000) explorés en glissant horizontalement dans la moitié haute de l'écran de l'iPhone. Le bas de l'écran, à portée de pouce, accueille les dialogues et les actions.
- **Gravures et photographies réelles** du domaine public ou sous licence libre (portrait de Harrison, gravure et photographie de H4) : elles restent des **documents du carnet**, jamais des décors.

### 5.3 Identité de chaque lieu

| Lieu | Lavis dominant | Lumière | Animations sobres |
|---|---|---|---|
| Wapping | gris-vert de la Tamise, bois goudronné | jour voilé par la fenêtre | reflets de l'eau, mâts qui oscillent |
| Red Lion Square | acajou, laiton, ocre de chandelle | chandelle, ombres longues | flamme, balancier du régulateur |
| Greenwich | bleu-gris, pierre claire | ciel du soir, puis nuit étoilée | lunette, étoiles qui scintillent |
| Atelier Kendall | brun clair, acier | lumière d'établi rasante | reflets sur les palettes de diamant |
| Kew | vert jardin, blanc de stuc | grand jour | aiguille des secondes de la pendule |
| Plymouth | gris ardoise, sel | vent marin | voiles, houle, nuages lents |

### 5.4 Interface
- **Zones interactives** discrètes : un léger éclat de laiton pulse lentement, jamais de cercles fluorescents. Les zones tactiles font au moins 44 px. Une loupe s'ouvre à l'examen, et les objets déjà examinés sont marqués d'une coche à l'encre.
- **Dialogues** : bande de papier en bas d'écran, portrait gravé en médaillon ovale, nom en petites capitales, texte en sérif lisible. Un tap fait avancer la bulle. Les sujets apparaissent sous forme d'étiquettes, et un bouton « Présenter un indice » permet de confronter les témoignages.
- **Carnet d'enquête** : un carnet relié de cuir qui s'ouvre par un tournement de page. Onglets :
  - Indices ;
  - Personnages ;
  - Lieux ;
  - Documents ;
  - Hypothèses ;
  - Énigmes, avec résultats et mérite ;
  - Chronologie historique.
- **Énigmes** : feuillet épinglé sur l'établi, avec numéro, difficulté (★) et mérite en jeu. Les aides sont sous trois cachets de cire à briser.
- **Transitions** :
  - sur la carte, le trajet se trace à la plume ;
  - fondu à l'encre entre lieux ;
  - cartouche de lieu et date (« Greenwich, juin 1772 ») ;
  - le voyage vers Plymouth est une courte séquence (diligence, route, mer).

  Si l'iPhone demande de réduire les animations, tout passe en fondus courts.
- **Typographie** : celle de l'application (sérif pour les titres, sans-sérif lisible pour le texte, monospace pour les calculs et mesures).

---

### 5.5 Ressources graphiques nécessaires et solutions gratuites

**Inventaire pour la longitude**

| Ressource | Quantité | Réalisation |
|---|---|---|
| Décors panoramiques | 6 lieux, plus une variante du soir pour le retour à Wapping | SVG écrit à la main, composants React chargés à la demande |
| Carte de Londres, avec Plymouth en médaillon | 1 | SVG ; tracé simplifié d'après des plans du XVIIIe siècle du domaine public, sans copie |
| Portraits en médaillon | 8 personnages ; 1 portrait, et 2 expressions pour les principaux | SVG ; les historiques d'après des portraits du domaine public, signalés comme interprétation |
| Vues rapprochées (loupe) | environ 30 objets | Agrandissement du décor, ou vignette SVG dédiée (page de journal, Almanach, grille de pendule…) |
| Illustrations d'énigmes | environ 8 | SVG interactifs, sur le modèle des figures de l'Académie |
| Interface | carnet, bande de dialogue, cachets de cire, cartouches, icônes (indice, carte, carnet) | CSS et SVG |
| Textures | papier vergé, grain, hachures | Générées dans le SVG (`feTurbulence`, motifs) : aucune image à télécharger |
| Documents d'archive | 3 existants (portrait de Harrison, gravure et photographie de H4) | Déjà intégrés, licences vérifiées |
| Transitions | trajet à la plume, séquence de la diligence vers Plymouth | Framer Motion, déjà présent, et SVG (`stroke-dashoffset`) |

**Outils et sources gratuits**

- **Création** : SVG écrit directement dans le code, ce qui ne coûte rien et ne demande aucun outil.
  - Pour retoucher un décor à la main, Inkscape (gratuit, GPL).
  - Pour un rendu peint éventuel, Krita (gratuit, GPL).
- **Optimisation** : SVGO, outil gratuit lancé à la demande, sans être ajouté au projet. Les images matricielles éventuelles sont converties en WebP ou JPEG.
- **Sources d'images d'époque** (documents du carnet, jamais les décors) :
  - Wikimedia Commons, en vérifiant la licence de chaque fichier ;
  - Internet Archive, pour les ouvrages anciens numérisés ;
  - les collections du domaine public de la British Library.
- **Point de vigilance.** Les images des Royal Museums Greenwich sont souvent sous licence *non commerciale*. Elles sont exclues sauf vérification fichier par fichier, car CLAUDE.md exige des ressources compatibles avec un usage commercial.
- **Écartés** :
  - les générateurs d'images par IA : droits incertains, services souvent payants, style difficile à garder cohérent ;
  - les banques d'images payantes.
- **Son** (facultatif, plus tard, désactivé par défaut) : bruitages sous licence CC0, par exemple de Freesound.

## 6. Faits à vérifier avant intégration

Ces faits sont **déjà vérifiés** (sources de `longitude.ts`) :
- Longitude Act 1714 ;
- H1, 1736, voyage vers Lisbonne ;
- H3, lame bimétallique ;
- H4 : 1755-1759, environ 13 cm, 5 battements par seconde, remontoir de 7,5 s ;
- Deptford, 1761-1762, 5,1 s, référence de la Jamaïque contestée ;
- Tartar, 1764, environ 39 s ;
- Act de 1765 ;
- Maskelyne, Almanach pour 1767 ;
- K1, 1766-1769, avec Cook ;
- H5 à Kew, mai à juillet 1772 ;
- 8 750 £ en juin 1773.

Faits vérifiés lors de la réalisation du chapitre 2 (les sources sont dans le carnet du jeu) :
1. **Red Lion Square.** Harrison y habite ; il y meurt le 24 mars 1776 (plaque d'English Heritage). Le numéro exact de la maison est incertain : le jeu n'en donne aucun.
2. **Épreuve de Greenwich.** H4 est remise le 5 mai 1766 ; l'épreuve dure du 6 mai 1766 au 4 mars 1767. Le compte rendu de Maskelyne (1767) indique une marche de « près de 20 secondes par jour ». Selon lui, la montre ne garantit pas la longitude à un degré près sur six semaines, ni à un demi-degré au-delà de quinze jours. Il reconnaît que les épreuves en positions verticales ne montrent pas comment la montre irait en mer. Ce texte n'a pas été consulté directement : il est cité à travers les sources secondaires indiquées.
3. **Pamphlet de Harrison.** *Remarks on a Pamphlet lately published by the Rev. Mr. Maskelyne*, 2ᵉ édition, W. Sandby, 1767, daté de Red Lion Square le 23 juin 1767 (Project Gutenberg). Harrison y conteste trois conditions de l'épreuve : les positions imposées, la boîte vitrée posée dans une fenêtre exposée au sud-est et le thermomètre placé à l'ombre.
4. **Demainbray.** Surintendant de l'observatoire de Kew de 1768 à 1782.
5. **Wales et le Resolution.** Départ de Plymouth le 13 juillet 1772 ; Wales a la charge de K1 et d'Arnold n° 1.
6. **Coffre de K1.** Trois clés, détenues par le commandant, le premier lieutenant et l'astronome. Le nombre de serrures n'est pas confirmé ; le jeu ne parlera que des clés.
7. **Coût de K1.** 450 £, plus une prime de 50 £, soit 500 £ en tout.
8. **Dates.** Larcum Kendall : 1719-1790. William Harrison : 1728-1815.
9. **H5 à Kew.** Erreur totale d'environ 4½ secondes en dix semaines, selon un relevé non officiel. Le chiffre de « 1/3 de seconde par jour », parfois cité, ne concorde pas avec ce total : il n'est pas utilisé.
10. **Octant de Hadley.** Présenté à la Royal Society le 13 mai 1731.

Conséquence pour l'énigme 6 : elle ne s'appuie plus sur des données construites. Elle repose sur ce qui est établi : le chiffre de Maskelyne, les objections de Harrison et l'incertitude sur la référence de la Jamaïque. Le joueur choisit l'affirmation compatible avec ces trois éléments (réponse : la troisième proposition).

---

## 7. Plan de réalisation proposé

1. **Moteur** : types, conditions, effets, reducer, score, validateur et tests, sans interface. Le moteur est vérifié sur une mini-enquête de test.
2. **Socle de rendu** : SceneView, carte, dialogues, carnet, cadre d'énigme, migration IndexedDB v3. Un **prototype du seul lieu de Wapping** (décor, deux personnages, énigmes 1 et 2) sert à valider la direction artistique sur iPhone.
3. **Enquête complète** : les autres lieux, la vérification des faits du §6, les énigmes 3 à 11, l'épilogue.
4. **Intégration** : Journal, succès, sauvegarde, tests de bout en bout, hors connexion.

L'Atelier et le calibre Unitas 6497 ne sont touchés à aucune étape.

---

## 8. Réalisation des chapitres 3 à 6

### 8.1 Enchaînement réalisé

| Chapitre | Lieu (identifiant) | Ouverture du lieu | Énigmes | Sortie |
|---|---|---|---|---|
| 3. La copie | Atelier Kendall, Furnival's Inn Court (`kendall`) | énigmes 4 et 6 résolues et indice « La copie de Mr Kendall », donné par Maskelyne (sujet « Une copie de la montre ») ou William (« La copie de Mr Kendall ») | 7, 8 | William, sujet « Une épreuve chez le roi » (après l'énigme 8) : indice « Une lettre pour Richmond » |
| 4. L'épreuve du roi | Observatoire du roi, Richmond (`kew`) | indice « Une lettre pour Richmond » | 9 | énigme 9 ; Demainbray (« Et maintenant ? ») oriente vers Plymouth |
| 5. Le départ de K1 | Rade de Plymouth, à bord du Resolution, 12 juillet 1772 (`plymouth`) | énigme 9 | 10 | énigme 10 ; Wales renvoie à Londres |
| 6. Le rapport | Wapping (`wapping`, décor existant) | — | 11 (finale) | épilogue selon la conclusion (juste, partielle, erronée), puis suite historique |

- **Carte** : Kendall à Holborn (37 %, 31 %), Kew au bord ouest, au-dessus de la flèche « Richmond, Kew » (4 %, 35 %), Plymouth dans le médaillon (13 %, 83 %).
- **Hypothèses ajoutées** : « Peut-on fabriquer d'autres montres semblables ? » (résolue par l'énigme 8), « Comment savoir, en mer, qu'une montre s'égare ? » (énigme 10), « Que recommander à Mrs Penrose ? » (énigme 11).
- **Décors** : trois SVG originaux (`KendallScene`, `KewScene`, `PlymouthScene`), identifiants préfixés `ken-`, `kew-`, `ply-`. Atelier en brun clair et acier sous une lumière d'établi rasante (poussières, éclats des palettes de diamant) ; observatoire en stuc blanc et vert, grand jour (balancier de la pendule, arbres du parc) ; extérieur gris d'ardoise sur le pont du Resolution (nuages, houle, Adventure qui se balance). La « variante du soir » de Wapping n'a pas été réalisée : le rapport se fait dans le décor existant.
- **Personnages ajoutés** : Larcum Kendall (1719-1790), Stephen Demainbray (1710-1782), William Wales (vers 1734-1798), tous historiques, propos imaginés ; portraits en buste dans `portraits.tsx`, interprétations sans copie de portrait existant.

### 8.2 Énigmes 7 à 11 : versions réalisées

| N° | Identifiant | Type | Réponse | Nature |
|---|---|---|---|---|
| 7 | `chemin-force` | ordre | ressort moteur → fusée → rouage → remontoir → roue d'échappement → palettes de diamant → balancier et spiral | historique (K1 : remontoir sur la quatrième roue, palettes de diamant) |
| 8 | `flotte` | choix | « reproductible, mais pas encore en nombre ni à un prix abordable » (K1 : 3 ans, 500 £ ; K2 : 200 £, sans remontoir, à l'essai) | historique ; les six navires de Mrs Penrose sont inventés |
| 9 | `kew` | choix | la montre A (+2 s/j régulier ; 84 s prévues en 42 jours) | **données construites**, signalées ; elles n'imitent pas les relevés de H5 |
| 10 | `lune-montre` | choix | la montre gagne ≈ 8,6 s/j de plus que sa marche déclarée (15′ = 60 s par semaine ; ÷ 7) | **données construites**, signalées |
| 11 | `rapport` | preuves | recommandation « former aux lunaires, acheter une montre quand des copies éprouvées seront abordables, contrôler l'une par l'autre » + 3 indices couvrant {fiabilité ou contrôle}, {coût}, {alternative} | finale ; deux issues partielles (montre seule, Lune seule), une erronée (montre ordinaire) |

- **Énigme 9 modifiée** : la version de conception faisait gagner à la montre A « 1/3 s par jour », chiffre trop proche de celui, non retenu, attribué à H5. Les données construites ont été remplacées (+2 s/j), et la question complémentaire (avance après 42 jours) est intégrée au choix juste.
- **Énigme 10** : passée du calcul simple à un choix qui exige à la fois le calcul (8,6 s/j) et le sens de la dérive (la montre gagne).
- **Énigme optionnelle des trois clés** : non réalisée. Le fait des trois clés est utilisé (coffre de K1, indice « Trois clés »), mais le nombre de serrures n'étant pas confirmé, le décor ne montre aucune serrure.

### 8.3 Faits vérifiés pour les chapitres 3 à 6

| Fait | Source |
|---|---|
| Kendall demeure en 1765 au n° 6 Furnival's Inn Court, près des barres de Holborn ; il est l'un des six experts de la divulgation de H4 (14-22 août 1765) ; il accepte de copier H4 « pièce pour pièce » sans grande foi dans son dessin | RMG, K1 : https://www.rmg.co.uk/collections/objects/rmgc-object-79143 |
| K1 : 450 £ plus 50 £ pour neuf mois de réglage ; plaque gravée 1769 ; examinée en 1770 par les experts, dont William Harrison, qui la juge mieux faite que l'original | même source |
| Mécanisme de K1 : fusée avec la force d'entretien de Harrison, remontoir sur la quatrième roue, échappement à palettes de diamant et roue d'échappement en acier trempé, spiral d'acier bleui, compensateur bimétallique | même source |
| H5 : remontoir de 7½ s sur la quatrième roue, palettes de diamant ; « éprouvée personnellement par George III à son observatoire de Richmond » | Science Museum Group (source 6 de l'enquête) |
| K2 : demandée en mai 1770 comme version moins chère ; présentée au Board en mars 1772 ; 200 £ ; mouvement simplifié, **sans remontoir** ; essais à l'Observatoire royal | RMG, K2 : https://www.rmg.co.uk/collections/objects/rmgc-object-79183 |
| Kendall : 21 septembre 1719 – 22 novembre 1790, mort à Furnival's Inn Court ; Cook : « our trusty friend the Watch », « our never-failing guide the Watch » | https://en.wikipedia.org/wiki/Larcum_Kendall et RMG K1 |
| Observatoire du roi : achevé en 1769 (architecte William Chambers) pour le passage de Vénus du 3 juin 1769 ; heure prise sur « Shelton's Regulator », réglé par des observations astronomiques | https://en.wikipedia.org/wiki/Kew_Observatory |
| Demainbray : né en 1710, mort le 20 février 1782 ; surintendant 1768-1782 ; cours donnés à la famille royale, dont le futur George III | https://en.wikipedia.org/wiki/Stephen_Demainbray |
| H5 : dix semaines d'observations quotidiennes, de mai à juillet 1772, par le roi ; erreur totale de 4½ s selon R. T. Gould (épreuve préliminaire, non officielle) | https://en.wikipedia.org/wiki/John_Harrison ; Gould (source 7) |
| Wales : vers 1734 – 29 décembre 1798 ; passage de Vénus de 1769 à Prince of Wales Fort (baie d'Hudson) ; nommé avec William Bayly par le Board pour le second voyage de Cook | https://en.wikipedia.org/wiki/William_Wales_(astronomer) |
| Quatre montres : K1 et Arnold n° 1 (Wales, Resolution), deux Arnold (Bayly, Adventure) ; observations sur l'île de Drake du 29 juin au 9 juillet 1772 (hauteurs égales, comparaison à la pendule astronomique) ; le 12 juillet 1772 Bayly trouve une de ses montres arrêtée ; seule K1 donne satisfaction au retour (1775) | Cambridge University Library, papiers du Board of Longitude (notices) : https://archivesearch.lib.cam.ac.uk/repositories/2/archival_objects/161084 ; RMG, « Rediscovering Drake's Island » : https://www.rmg.co.uk/stories/blog/rediscovering-drakes-island |
| Clés des coffres détenues par le commandant, le premier lieutenant et l'astronome, tous présents au remontage et à la comparaison | transcription d'instructions du Board : https://www.xnatmap.org/adnm/docs/1genmap/timekeepers.htm (déjà vérifié au §6) |

**Limites.** Les notices de Cambridge, le blog des RMG et la page xnatmap n'ont pu être lus qu'à travers des extraits (accès refusé ou indisponible au moment de la vérification) ; les faits qui en dépendent sont ceux de ces extraits, et ils sont cohérents avec le §6. Les Wikipédia sont citées comme sources secondaires.

### 8.4 Écartés ou laissés à la fiction

- **Écartés** : le chiffre de « 1/3 s par jour » pour H5 ; tout détail de la procédure de l'épreuve de Kew au-delà des « observations quotidiennes » (rôle exact de Demainbray, clés, pièce) ; l'anecdote des aimants découverts près de H5 (non sourcée) ; les daims de l'Old Deer Park en 1772 (non vérifiés, retirés du décor) ; la durée du trajet vers Plymouth.
- **Fiction signalée** : la lettre de William Harrison et la visite à Kew, le livre de comptes de Kendall (sommes réelles), les pièces sur l'établi de Kendall, le dessin du passage de Vénus, le cahier des comparaisons, le registre des montres à bord (des registres réels existent à Cambridge), la décision de Mrs Penrose et ses six navires, toutes les répliques.
