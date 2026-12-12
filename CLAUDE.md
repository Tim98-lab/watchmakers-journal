# THE WATCHMAKER'S JOURNAL
## Document de référence et instructions de développement — Claude Code

---

# 1. PRÉSENTATION DU PROJET

The Watchmaker's Journal est une application interactive consacrée à l'horlogerie, à la mécanique de précision et à l'histoire de la mesure du temps.

L'objectif est de créer une expérience immersive qui associe :
- L'apprentissage de l'horlogerie.
- La manipulation virtuelle de mouvements mécaniques.
- La simulation d'interventions horlogères.
- Des aventures historiques interactives.
- Des énigmes et des enquêtes.
- Un musée horloger.
- Une bibliothèque documentaire.
- Un journal personnel.

L'application s'adresse à des passionnés d'horlogerie possédant déjà des connaissances techniques, mais doit également permettre une progression pédagogique.

Il ne faut pas produire une simple maquette graphique ou un catalogue de fiches techniques.

Le résultat attendu est une véritable application interactive, riche en contenus, cohérente et techniquement crédible.

# 2. CONTRAINTES ABSOLUES

## 2.1 Budget

Le budget supplémentaire disponible est de 0 €.

L'abonnement Claude déjà souscrit est le seul coût accepté pour le développement assisté.

Il est interdit d'introduire une dépendance obligatoire à :
- Une API payante.
- Un serveur payant.
- Un service cloud payant.
- Une base de données hébergée payante.
- Un service d'authentification payant.
- Un abonnement logiciel supplémentaire.
- Un hébergement payant.
- Un nom de domaine payant.

Ne jamais proposer une solution nécessitant un paiement sans présenter au préalable une alternative gratuite.

## 2.2 Architecture de distribution

L'application sera une PWA (Progressive Web App).

Elle sera accessible par navigateur et installable sur l'écran d'accueil d'un iPhone.

L'hébergement sera réalisé gratuitement avec GitHub Pages.

L'application devra fonctionner hors connexion après son premier chargement, dans la mesure des fonctionnalités prises en charge par le navigateur.

Ne pas utiliser :
- React Native.
- Expo.
- EAS Build.
- TestFlight.
- Apple Developer.
- Firebase.
- Supabase.
- Une architecture backend.

Aucune publication sur l'App Store n'est prévue.

## 2.3 Confidentialité et sécurité

Aucune donnée personnelle ne doit être transmise à un serveur externe.

Ne jamais intégrer de clé API, de secret ou de donnée confidentielle dans le dépôt GitHub.

Privilégier le stockage local et les ressources embarquées.

# 3. STACK TECHNIQUE IMPOSÉE

Technologies retenues :
- React.
- TypeScript.
- Vite.
- React Router.
- Three.js.
- React Three Fiber.
- Framer Motion.
- IndexedDB.
- Service Worker.
- PDF.js.
- CSS moderne.
- Git.

Les bibliothèques doivent être gratuites et compatibles avec une éventuelle utilisation commerciale.

Privilégier les dépendances reconnues, maintenues et documentées.

Éviter de multiplier les bibliothèques pour des fonctionnalités simples.

Ne pas introduire de dépendance sans utilité réelle.

# 4. IDENTITÉ VISUELLE

## 4.1 Direction artistique générale

L'univers graphique doit évoquer un atelier horloger ancien, élégant et immersif.

Références visuelles :
- Établi d'horloger traditionnel.
- Bois d'acajou.
- Instruments de précision.
- Laiton et métal patiné.
- Papier ancien.
- Ouvrages techniques historiques.
- Gravures mécaniques.
- Plans et dessins techniques.

L'application doit donner l'impression de consulter le journal personnel d'un horloger passionné, dont les recherches conduisent à découvrir des mécanismes et des histoires oubliées.

## 4.2 Palette

Couleurs principales :
- Brun très sombre.
- Bois acajou.
- Noir profond.
- Laiton vieilli.
- Or discret.
- Ivoire.
- Papier ancien.
- Gris acier.

Éviter les couleurs saturées, les dégradés modernes et les codes graphiques des applications commerciales classiques.

## 4.3 Typographie

Privilégier :
- Une typographie sérif élégante pour les titres.
- Une typographie très lisible pour les textes.
- Une typographie monospace pour les références techniques, mesures et annotations.

## 4.4 Interface

L'interface doit être pensée prioritairement pour un iPhone en mode portrait.

Respecter :
- Les zones de sécurité iOS.
- Les interactions tactiles.
- Les tailles de texte lisibles.
- Les boutons suffisamment grands.
- Les animations sobres.
- Les transitions fluides.
- Le fonctionnement sur ordinateur et tablette.

L'application doit être immersive sans sacrifier l'ergonomie.

Nom affiché : The Watchmaker's Journal.

Phrase d'accueil :
« Chaque montre raconte une histoire. À vous de découvrir ce qui la fait battre. »

# 5. ORGANISATION DE L'APPLICATION

L'application comporte six modules principaux.

## 5.1 ATELIER

C'est le module central de manipulation horlogère.

Il permet de manipuler virtuellement des mouvements mécaniques.

Fonctionnalités :
- Catalogue des calibres.
- Visualisation 3D manipulable.
- Rotation et zoom.
- Sélection des composants.
- Identification des pièces.
- Démontage progressif.
- Nettoyage.
- Inspection.
- Lubrification.
- Remontage.
- Diagnostic.
- Réglage.
- Chronocomparateur virtuel.

Chaque composant doit disposer :
- D'un identifiant unique.
- D'un nom.
- D'une fonction.
- D'une description technique.
- De relations avec les autres composants.
- De contraintes de démontage.
- De contraintes de remontage.
- De points de lubrification si applicables.
- De défauts potentiels.
- D'un état de fonctionnement.

Les erreurs de manipulation doivent avoir des conséquences cohérentes.

Distinguer :
- Les erreurs commises par l'utilisateur.
- Les pannes préexistantes.
- Les composants usés.
- Les composants endommagés pendant l'intervention.

Le moteur logique de simulation doit être indépendant de l'affichage 3D.

Ne jamais prétendre simuler une physique complète lorsque ce n'est pas le cas.

Les règles mécaniques doivent être fondées sur des principes horlogers documentés.

## État actuel du module Atelier

Le premier calibre, de type Unitas 6497, est considéré comme développé.

Il constitue la première réalisation fonctionnelle du projet.

Règles impératives :
- Ne pas recommencer son développement.
- Ne pas remplacer son architecture sans raison technique majeure.
- Ne pas supprimer ses fonctionnalités existantes.
- Préserver les données, modèles 3D et interactions déjà réalisés.
- Vérifier les éléments existants avant toute modification.
- Corriger ou améliorer progressivement uniquement lorsque cela est nécessaire.

Les prochains calibres seront développés après audit du premier.

Deuxième calibre : ETA 2824-2, mouvement automatique.

Troisième calibre : Valjoux 7750, chronographe automatique.

Ne pas commencer ces développements tant que le premier calibre n'a pas été vérifié et validé dans son fonctionnement global.

## 5.2 ACADÉMIE

Créer six parcours pédagogiques.

1. Anatomie horlogère.
2. Transmission d'énergie.
3. Régulation.
4. Complications.
5. Technologies horlogères.
6. Expertise et restauration.

Contenu attendu :
- Leçons techniques.
- Illustrations.
- Animations pédagogiques.
- Fiches détaillées.
- Exercices.
- Cas pratiques.
- Évaluations progressives.

Les contenus doivent être adaptés à un passionné déjà averti.

Éviter les explications superficielles.

### Anatomie horlogère
Étudier les composants et leur fonction :
- Platine.
- Ponts.
- Rouages.
- Barillet.
- Échappement.
- Balancier.
- Spiral.
- Organes de remontage et de mise à l'heure.

### Transmission d'énergie
Expliquer le cheminement de l'énergie depuis le ressort moteur jusqu'à l'organe régulateur.

### Régulation
Approfondir :
- Échappement à ancre.
- Roue d'échappement.
- Ancre.
- Balancier.
- Spiral.
- Fréquence.
- Isochronisme.
- Amplitude.
- Erreur de repère.

### Complications
Étudier :
- Chronographe.
- Calendrier.
- Phase de lune.
- GMT.
- Répétition minutes.
- Tourbillon.

### Technologies
Comparer :
- Mécanique.
- Automatique.
- Diapason.
- Quartz.
- Spring Drive.
- Solaire.

### Expertise et restauration
Aborder :
- Diagnostic.
- Entretien.
- Lubrification.
- Réglage.
- Précision.
- Restauration.

## 5.3 CHRONIQUES — AVENTURES ET ENQUÊTES HISTORIQUES

### Concept général

Ce module doit devenir une véritable expérience de jeu d'aventure et d'enquête.

L'inspiration principale est le principe de progression et d'exploration de la série Professor Layton :

- Déplacement de lieu en lieu.
- Découverte d'environnements historiques.
- Exploration de scènes illustrées.
- Rencontres avec des personnages.
- Dialogues interactifs.
- Recherche d'indices.
- Inspection d'objets.
- Énigmes de logique.
- Déduction.
- Résolution d'une enquête.
- Déblocage progressif de nouvelles zones.

Il ne s'agit pas de reproduire les personnages, les graphismes, les énigmes ou les contenus de cette franchise.

The Watchmaker's Journal doit développer sa propre identité narrative, graphique et ludique.

La dimension horlogère doit être au cœur des histoires et des énigmes.

### Principe de progression

Chaque enquête constitue une aventure indépendante.

Le joueur incarne un enquêteur passionné d'horlogerie, qui doit résoudre un mystère dans une période historique donnée.

Il doit pouvoir se déplacer entre plusieurs lieux d'une même ville, d'une région ou d'un environnement historique.

Exemple pour une enquête consacrée à John Harrison :
- Un atelier londonien.
- Un port marchand.
- Un chantier naval.
- Une salle de réunion de l'horlogerie.
- Un navire en mer.
- Un lieu où se déroule l'évaluation du chronomètre.

Chaque lieu doit présenter un environnement cohérent avec son époque.

Le joueur doit pouvoir explorer la scène, interagir avec certains éléments et discuter avec les personnages présents.

La progression ne doit pas se limiter à cliquer sur un bouton « Suivant ».

### Exploration des lieux

Créer des scènes illustrées riches en détails.

Chaque scène doit comporter :
- Un décor historique.
- Des personnages.
- Des objets interactifs.
- Des zones d'exploration.
- Des indices éventuels.
- Des interactions contextuelles.

Les objets pertinents doivent pouvoir être examinés.

Une interaction peut révéler :
- Une information historique.
- Un indice.
- Un document.
- Un objet à conserver.
- Une nouvelle piste.
- Une énigme.

Les scènes doivent être adaptées au lieu et à l'époque de l'enquête.

Privilégier des illustrations détaillées en 2D, avec une composition de type décor d'aventure.

L'interface doit permettre l'exploration tactile sur smartphone.

Prévoir des déplacements entre lieux au moyen :
- D'une carte.
- De points de déplacement.
- De transitions scénarisées.
- D'indications dans les dialogues.

Le joueur doit toujours comprendre où il se trouve et quelles destinations sont accessibles.

### Dialogues et personnages

Les personnages doivent avoir une identité et une fonction dans l'histoire.

Chaque personnage possède :
- Un nom.
- Un rôle.
- Une apparence.
- Une époque.
- Une personnalité.
- Des dialogues.
- Des informations à révéler.
- Éventuellement des contradictions ou des secrets.

Les dialogues doivent permettre au joueur de recueillir des informations et de confronter les témoignages.

Éviter les dialogues artificiellement longs.

Les personnages doivent contribuer à l'enquête et à la compréhension de l'époque.

### Indices et carnet d'enquête

Créer un carnet d'enquête intégré.

Il doit permettre de retrouver :
- Les indices découverts.
- Les personnages rencontrés.
- Les lieux visités.
- Les documents collectés.
- Les hypothèses.
- Les énigmes résolues.
- Les informations historiques importantes.

Les indices doivent être consultables à tout moment.

Certaines énigmes doivent nécessiter de croiser plusieurs indices recueillis dans des lieux différents.

### Énigmes

Les énigmes sont une composante majeure du module.

Elles doivent s'inspirer des jeux d'aventure et de réflexion : logique, observation, déduction, calcul, mécanique et raisonnement.

Types d'énigmes possibles :
- Problèmes de logique.
- Observation d'une scène.
- Comparaison de documents.
- Déduction à partir de témoignages.
- Calculs liés à la mesure du temps.
- Lecture de cadrans.
- Interprétation de mécanismes.
- Ordonnancement d'événements.
- Résolution de problèmes de chronométrie.
- Identification d'un défaut mécanique.
- Reconstitution d'un mécanisme.
- Manipulation virtuelle d'un objet.

Les énigmes doivent être cohérentes avec le contexte historique et la technologie disponible à l'époque.

Certaines peuvent mobiliser des connaissances horlogères avancées, mais la solution doit toujours pouvoir être déduite des éléments fournis au joueur.

Prévoir plusieurs niveaux de difficulté.

Ne pas confondre difficulté et obscurité : une énigme difficile doit rester compréhensible et équitable.

Chaque énigme doit avoir :
- Un énoncé clair.
- Un contexte narratif.
- Des éléments nécessaires à sa résolution.
- Une solution vérifiée.
- Une explication de la solution.
- Un système d'indices progressifs.

### Système d'indices et progression

Prévoir un système d'aide progressif.

Par exemple :
1. Première indication sur la piste à suivre.
2. Indication plus précise sur le raisonnement.
3. Aide proche de la solution.

L'utilisation d'une aide peut diminuer le score de l'enquête, sans bloquer la progression.

Le joueur doit pouvoir consulter ses énigmes résolues et ses résultats.

Prévoir :
- Score d'enquête.
- Nombre d'indices utilisés.
- Objets découverts.
- Lieux explorés.
- Énigmes résolues.
- Conclusion obtenue.

### Scénarios historiques prévus

#### Enquête 1 — Le secret de la longitude

Période : XVIIIe siècle.

Personnage historique central : John Harrison.

Thème : la recherche d'une solution fiable au problème de la longitude en mer.

Environnements possibles :
- Londres.
- Atelier d'horlogerie.
- Port.
- Chantier naval.
- Navire.
- Lieu d'évaluation du chronomètre.

L'enquête doit faire découvrir les contraintes techniques des chronomètres de marine et les enjeux scientifiques de leur développement.

#### Enquête 2 — L'invention du tourbillon

Période : début du XIXe siècle.

Personnage historique central : Abraham-Louis Breguet.

Thème : les effets de la gravité sur la précision des montres et la recherche d'une solution mécanique.

Environnements possibles :
- Atelier parisien.
- Cabinet d'étude.
- Boutique horlogère.
- Salon scientifique.
- Lieu de démonstration.

Les énigmes doivent introduire le fonctionnement du tourbillon et les limites de son utilité.

#### Enquête 3 — Le temps des tranchées

Période : 1914-1918.

Thème : évolution de la montre de poche vers la montre-bracelet et besoins de synchronisation militaire.

Environnements possibles :
- Atelier de réparation.
- Gare.
- Camp militaire.
- Poste de commandement.
- Infirmerie.
- Ligne arrière du front.

Les événements doivent être traités avec sérieux et exactitude historique.

#### Enquête 4 — La révolution du quartz

Période : 1969 et années suivantes.

Thème : apparition de la Seiko Astron et transformation de l'industrie horlogère.

Environnements possibles :
- Tokyo.
- Laboratoire électronique.
- Manufacture.
- Boutique horlogère.
- Salon professionnel.

Les énigmes doivent mobiliser les différences entre régulation mécanique et électronique.

#### Enquête 5 — Le mystère de la montre arrêtée

Période : contemporaine.

Thème : diagnostic d'une montre présentant un dysfonctionnement complexe.

Environnements possibles :
- Atelier indépendant.
- Réserve de pièces.
- Salle d'expertise.
- Laboratoire de mesure.
- Bureau du propriétaire.

Cette enquête doit faire intervenir de véritables principes de diagnostic horloger.

### Exactitude historique

Les personnages, lieux, événements et inventions doivent être documentés.

Distinguer systématiquement :
- Les faits historiques établis.
- Les hypothèses historiques.
- Les personnages fictifs.
- Les éléments de fiction ajoutés pour le scénario.

Ne jamais présenter une scène inventée comme un événement historique réel.

Les dialogues de personnages historiques peuvent être fictifs, mais doivent rester cohérents avec les connaissances disponibles sur leur époque.

### Direction artistique des Chroniques

Chaque enquête doit posséder une identité graphique spécifique à son époque.

Exemples :
- XVIIIe siècle : gravures, rues pavées, ateliers à la lumière des bougies, bois, laiton, papier ancien.
- XIXe siècle : ateliers de précision, salons scientifiques, architecture et mobilier d'époque.
- Première Guerre mondiale : gares, ateliers militaires, documents administratifs, environnements sobres.
- Années 1960 : laboratoires électroniques, manufactures, mobilier et design de l'époque.
- Époque contemporaine : atelier moderne, instruments de mesure, documentation technique.

Ne pas réutiliser un décor générique pour toutes les enquêtes.

Les environnements doivent être visuellement distincts.

L'expérience doit privilégier :
- Des scènes illustrées détaillées.
- Des transitions entre lieux.
- Des dialogues présentés de manière élégante.
- Des animations sobres.
- Des objets interactifs clairement identifiables au toucher.
- Une carte de progression.

### Architecture technique des Chroniques

Séparer la logique narrative du rendu graphique.

Prévoir des structures de données permettant de définir :
- Les enquêtes.
- Les chapitres.
- Les lieux.
- Les scènes.
- Les personnages.
- Les dialogues.
- Les interactions.
- Les indices.
- Les énigmes.
- Les solutions.
- Les transitions.
- Les conditions de progression.

Les contenus doivent pouvoir être enrichis sans réécrire le moteur de jeu.

Le système de sauvegarde doit mémoriser la progression de chaque enquête.

Le moteur doit pouvoir gérer plusieurs enquêtes indépendantes.

Prévoir une architecture permettant d'ajouter ultérieurement de nouvelles aventures.

## 5.4 MUSÉE

Créer une collection de 30 montres historiques.

Catégories :
- Montres de poche.
- Premières montres-bracelets.
- Montres militaires.
- Montres de plongée.
- Montres spatiales.
- Chronographes.
- Montres électroniques.
- Grandes complications.

Chaque fiche doit comporter, lorsque les informations sont disponibles :
- Manufacture.
- Modèle et référence.
- Date de commercialisation.
- Calibre.
- Type de mouvement.
- Fréquence.
- Réserve de marche.
- Innovations.
- Contexte historique.
- Anecdotes.
- Sources documentaires.
- Photographies utilisables légalement.

Ne jamais inventer une référence ou une caractéristique technique.

## 5.5 BIBLIOTHÈQUE

Créer une bibliothèque documentaire intégrée.

Documents recherchés :
- Ouvrages anciens.
- Traités d'horlogerie.
- Brevets.
- Dessins techniques.
- Catalogues de manufactures.
- Fiches de calibres.

Fonctionnalités :
- Lecture PDF.
- Zoom.
- Recherche.
- Signets.
- Annotations.
- Classement.
- Favoris.
- Liens entre documents et composants.

Ouvrages historiques de référence :
- Antoine Thiout, Traité de l'horlogerie, méchanique et pratique (1741).
- Ferdinand Berthoud, Essai sur l'horlogerie (1763).
- Jean-André Lepaute, Traité d'horlogerie (1755).
- Claudius Saunier, Traité d'horlogerie moderne, théorique et pratique (1887).

Respecter les droits d'auteur et les conditions de réutilisation des numérisations.

Ne pas intégrer automatiquement des ouvrages dont les droits ne sont pas vérifiés.

## 5.6 JOURNAL

Créer un espace personnel de suivi.

Fonctionnalités :
- Historique des interventions.
- Mouvements étudiés.
- Opérations réalisées.
- Pannes rencontrées.
- Notes personnelles.
- Favoris.
- Progression.
- Succès et récompenses.

Les données doivent être conservées localement sur l'appareil.

# 6. SIMULATION MÉCANIQUE ET CHRONOCOMPARATEUR

## 6.1 Moteur de simulation

Le moteur mécanique doit rester indépendant de la représentation graphique.

Il doit gérer :
- L'état des composants.
- Les dépendances mécaniques.
- Les opérations autorisées.
- Les défauts.
- Les conséquences des manipulations.
- La cohérence du fonctionnement.

Ne pas simuler une physique complète si le modèle ne le permet pas.

Les approximations doivent être identifiées et documentées.

## 6.2 Chronocomparateur virtuel

Créer un outil pédagogique permettant d'étudier :
- La marche.
- L'amplitude.
- Le repère.
- Les variations de fonctionnement.

Les valeurs doivent être cohérentes avec les paramètres de simulation.

Expliquer les résultats et les conséquences des défauts.

Ne pas présenter les résultats comme des mesures physiques réelles.

# 7. ARCHITECTURE LOGICIELLE

Organiser le projet de manière modulaire.

Structure indicative :

src/
  assets/
  components/
  features/
    atelier/
    academie/
    chroniques/
      engine/
      investigations/
      scenes/
      characters/
      puzzles/
      clues/
      maps/
    musee/
    bibliotheque/
    journal/
  data/
  hooks/
  layouts/
  pages/
  services/
  simulation/
    movements/
    mechanics/
    diagnostics/
  styles/
  types/
  utils/

public/
  models/
  images/
  documents/
  icons/
  chroniques/
    investigations/
      longitude/
      tourbillon/
      tranchees/
      quartz/
      montre-arretee/

Cette organisation peut évoluer si une meilleure architecture est justifiée.

Séparer clairement :
- Les données.
- Les composants graphiques.
- La logique métier.
- Le moteur de simulation.
- Le moteur narratif.
- Le moteur d'énigmes.
- Les services de stockage.
- Les interfaces utilisateur.

Éviter les fichiers monolithiques.

# 8. STOCKAGE ET FONCTIONNEMENT HORS CONNEXION

L'application ne doit pas nécessiter de connexion à un serveur pour fonctionner.

Utiliser IndexedDB pour :
- Les sauvegardes.
- Les progressions.
- Les annotations.
- Les journaux.
- Les favoris.
- Les résultats d'énigmes.
- Les données personnelles.

Utiliser un Service Worker pour :
- Mettre en cache les ressources.
- Permettre le fonctionnement hors connexion.
- Gérer les mises à jour de l'application.

Prévoir une gestion des erreurs et des migrations de données.

Les ressources graphiques des enquêtes doivent être optimisées pour limiter la taille de l'application.

Prévoir un chargement progressif des contenus lourds.

Ne pas stocker de données sensibles inutiles.

# 9. EXIGENCES DE QUALITÉ

Le projet doit respecter les principes suivants :

- Code TypeScript propre et typé.
- Composants réutilisables.
- Architecture maintenable.
- Gestion des erreurs.
- Interfaces responsive.
- Accessibilité raisonnable.
- Performances adaptées aux iPhone.
- Modèles 3D optimisés.
- Images optimisées.
- Chargement progressif des ressources lourdes.
- Documentation des fonctions complexes.
- Tests des fonctionnalités critiques.

Éviter :
- Le code dupliqué.
- Les valeurs techniques inventées.
- Les boutons sans fonctionnalité.
- Les écrans vides présentés comme terminés.
- Les données fictives présentées comme réelles.
- Les simulations mécaniques incohérentes.
- Les énigmes sans solution vérifiée.
- Les dialogues sans utilité narrative.
- Les déplacements sans cohérence géographique ou historique.
- Les scènes réutilisées sans adaptation entre les époques.

# 10. MÉTHODE DE DÉVELOPPEMENT

Le développement doit suivre des étapes successives.

## Phase 1 : Fondations techniques

- Initialisation React et Vite.
- Configuration TypeScript.
- Configuration du routage.
- Identité visuelle.
- Navigation principale.
- Première page d'accueil.
- Configuration PWA.

Cette phase est déjà réalisée.

## Phase 2 : Interfaces générales

- Atelier.
- Académie.
- Chroniques.
- Musée.
- Bibliothèque.
- Journal.

Cette phase doit être évaluée selon l'état actuel du projet.

## Phase 3 : Premier calibre

Développement du calibre Unitas 6497.

Cette phase est considérée comme terminée.

Ne pas recommencer ce travail.

## Phase 4 : Validation du premier calibre

- Vérification des composants.
- Vérification des interactions.
- Vérification des dépendances mécaniques.
- Tests de démontage et remontage.
- Vérification du fonctionnement sur iPhone.
- Correction des éventuelles anomalies.

## Phase 5 : Développement du moteur narratif

Créer les fondations techniques du module Chroniques :
- Moteur de progression.
- Gestion des lieux.
- Exploration des scènes.
- Dialogues.
- Interactions.
- Indices.
- Carnet d'enquête.
- Énigmes.
- Système d'aide.
- Sauvegarde de la progression.

Ne pas développer immédiatement les cinq enquêtes complètes.

Commencer par construire une architecture réutilisable.

## Phase 6 : Première aventure complète

Développer intégralement l'enquête « Le secret de la longitude ».

Elle servira de référence pour les futures aventures.

Elle doit comprendre :
- Plusieurs lieux explorables.
- Des décors historiques distincts.
- Des personnages.
- Des dialogues.
- Des indices.
- Des documents.
- Plusieurs énigmes.
- Une progression scénarisée.
- Une conclusion.
- Un système de sauvegarde.

La qualité narrative et ludique est prioritaire sur la quantité.

## Phase 7 : Autres contenus

- ETA 2824-2.
- Valjoux 7750.
- Autres enquêtes.
- Académie.
- Musée.
- Bibliothèque.
- Journal.

## Phase 8 : Finalisation

- Tests fonctionnels.
- Optimisation iPhone.
- Vérification du mode hors connexion.
- Installation PWA.
- Publication GitHub Pages.

Ne jamais déclarer une phase terminée si les fonctionnalités annoncées ne sont pas réellement opérationnelles.

# 11. MÉTHODE DE TRAVAIL AVEC CLAUDE CODE

Avant chaque intervention importante :

1. Examiner les fichiers existants.
2. Comprendre l'architecture actuelle.
3. Identifier les dépendances.
4. Évaluer les conséquences des modifications.
5. Préserver les fonctionnalités déjà opérationnelles.
6. Proposer une approche cohérente.
7. Effectuer les modifications.
8. Vérifier le résultat.

Ne jamais supprimer ou remplacer des fichiers importants sans raison.

Ne jamais modifier l'architecture fondamentale sans justification.

Ne jamais recommencer un module terminé sans avoir identifié un problème réel.

En cas d'incertitude technique, expliquer le problème et proposer une solution.

Privilégier les modifications progressives et vérifiables.

Après chaque étape importante :
- Vérifier la compilation.
- Corriger les erreurs TypeScript.
- Tester les fonctionnalités concernées.
- Indiquer précisément ce qui fonctionne.
- Indiquer ce qui reste à faire.

Ne pas se contenter de fournir du code théorique : effectuer les modifications dans le projet lorsque cela est possible.

Pour les contenus historiques et horlogers :
- Vérifier les informations.
- Identifier les sources.
- Distinguer les faits des éléments fictifs.
- Ne jamais inventer de caractéristiques techniques.

Pour les enquêtes :
- Concevoir d'abord le scénario.
- Définir les lieux et leur enchaînement.
- Définir les personnages.
- Écrire les dialogues.
- Concevoir les indices.
- Concevoir les énigmes.
- Vérifier toutes les solutions.
- Développer ensuite les scènes et les interactions.

Ne pas générer une multitude de scènes avant d'avoir validé le scénario et la structure de l'enquête.

# 12. COMMANDES DE RÉFÉRENCE

Installation des dépendances :

npm install

Lancement en développement :

npm run dev

Vérification et compilation :

npm run build

Prévisualisation :

npm run preview

Les scripts réellement disponibles doivent être vérifiés dans package.json avant utilisation.

# 13. PRIORITÉS ABSOLUES

En cas de conflit entre rapidité, esthétique et qualité technique, respecter cet ordre :

1. Exactitude technique horlogère.
2. Cohérence historique.
3. Fonctionnalités réellement opérationnelles.
4. Qualité de l'expérience utilisateur.
5. Qualité narrative et ludique.
6. Cohérence graphique.
7. Richesse du contenu.
8. Optimisation des performances.

La priorité est de produire une application horlogère crédible, immersive et techniquement sérieuse.

Le module Atelier doit donner l'impression de travailler sur un véritable mouvement.

Le module Chroniques doit donner l'impression de voyager dans le temps, d'explorer des lieux, de rencontrer des personnages et de résoudre une véritable enquête.

**The Watchmaker's Journal doit donner l'impression d'entrer dans un véritable atelier d'horloger et de partir à la découverte de son histoire.**