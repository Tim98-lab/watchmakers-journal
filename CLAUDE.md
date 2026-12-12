# THE WATCHMAKER'S JOURNAL
## Instructions générales du projet pour Claude Code

---

# 1. PRÉSENTATION DU PROJET

The Watchmaker's Journal est une application interactive dédiée à l'horlogerie mécanique et à l'histoire de la mesure du temps.

L'objectif est de créer une véritable plateforme d'apprentissage et de simulation horlogère destinée aux passionnés possédant déjà des connaissances techniques.

L'application doit permettre de :
- Comprendre le fonctionnement des mouvements horlogers.
- Explorer des mécanismes en trois dimensions.
- Simuler le démontage, le nettoyage, l'inspection et le remontage.
- Apprendre les principes de mécanique horlogère.
- Diagnostiquer des dysfonctionnements.
- Découvrir l'histoire de l'horlogerie.
- Consulter une bibliothèque documentaire.
- Constituer un journal personnel de ses interventions et découvertes.

Le projet doit aboutir à une application réellement fonctionnelle, cohérente, documentée et agréable à utiliser.

Il ne faut pas produire une simple maquette graphique.

# 2. CONTRAINTES ABSOLUES

## Budget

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

## Architecture de distribution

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

# 3. STACK TECHNIQUE IMPOSÉE

Utiliser les technologies suivantes :

- React
- TypeScript
- Vite
- React Router
- Three.js
- React Three Fiber
- Framer Motion
- IndexedDB
- Service Worker
- PDF.js
- CSS moderne
- Git

Les bibliothèques doivent être gratuites et compatibles avec une utilisation commerciale éventuelle.

Privilégier les dépendances reconnues, maintenues et documentées.

Éviter de multiplier les bibliothèques pour des fonctionnalités simples.

Ne pas introduire de dépendance sans utilité réelle.

# 4. IDENTITÉ VISUELLE

## Direction artistique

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

## Palette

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

## Typographie

Privilégier :
- Une typographie sérif élégante pour les titres.
- Une typographie très lisible pour les textes.
- Une typographie monospace pour les références techniques, mesures et annotations.

## Interface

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

C'est le module central de l'application.

Il doit permettre de manipuler virtuellement des mouvements horlogers.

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

## 5.3 CHRONIQUES

Créer des enquêtes historiques interactives.

Premières enquêtes prévues :

1. Le secret de la longitude : John Harrison et la chronométrie marine.
2. L'invention du tourbillon : Abraham-Louis Breguet.
3. Le temps des tranchées : évolution de la montre-bracelet.
4. La révolution du quartz : Seiko Astron et la crise horlogère.
5. Le mystère de la montre arrêtée : enquête technique contemporaine.

Chaque enquête doit intégrer :
- Une époque.
- Un lieu.
- Un contexte historique.
- Des personnages.
- Une montre ou un calibre.
- Une problématique.
- Des documents.
- Des opérations techniques.
- Une conclusion.

Distinguer systématiquement les faits historiques documentés des éléments de fiction ajoutés pour le scénario.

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

# 6. SIMULATION DES CALIBRES

Le développement de la simulation doit être progressif.

## Premier calibre : Unitas 6497 ou 6498

Commencer par un mouvement mécanique à remontage manuel de type Unitas 6497.

Ce calibre est prioritaire car son architecture est suffisamment lisible pour construire une simulation pédagogique détaillée.

Objectifs :
- Représentation 3D.
- Identification de tous les composants pertinents.
- Relations mécaniques.
- Ordre de démontage.
- Nettoyage.
- Inspection.
- Lubrification.
- Remontage.
- Diagnostic.
- Réglage.

La représentation doit être fidèle à l'architecture réelle du calibre choisi.

Les composants et leurs relations doivent être documentés avant la réalisation graphique.

## Deuxième calibre : ETA 2824-2

À développer uniquement lorsque le premier calibre est validé.

Ajouter les spécificités du remontage automatique.

## Troisième calibre : Valjoux 7750

À développer uniquement lorsque le deuxième calibre est validé.

Intégrer les mécanismes propres au chronographe.

Ne pas commencer plusieurs calibres simultanément.

# 7. CHRONOCOMPARATEUR VIRTUEL

Créer un outil pédagogique permettant d'étudier :
- La marche.
- L'amplitude.
- Le repère.
- Les variations de fonctionnement.

Les valeurs doivent être cohérentes avec les paramètres de simulation.

Expliquer les résultats et les conséquences des défauts.

Ne pas présenter les résultats comme des mesures physiques réelles.

# 8. ARCHITECTURE LOGICIELLE

Organiser le projet de manière modulaire.

Structure indicative :

src/
  assets/
  components/
  features/
    atelier/
    academie/
    chroniques/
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

Cette organisation peut évoluer si une meilleure architecture est justifiée.

Séparer clairement :
- Les données.
- Les composants graphiques.
- La logique métier.
- Le moteur de simulation.
- Les services de stockage.
- Les interfaces utilisateur.

Éviter les fichiers monolithiques.

# 9. STOCKAGE ET FONCTIONNEMENT HORS CONNEXION

L'application ne doit pas nécessiter de connexion à un serveur pour fonctionner.

Utiliser IndexedDB pour :
- Les sauvegardes.
- Les progressions.
- Les annotations.
- Les journaux.
- Les favoris.
- Les données personnelles.

Utiliser un Service Worker pour :
- Mettre en cache les ressources.
- Permettre le fonctionnement hors connexion.
- Gérer les mises à jour de l'application.

Prévoir une gestion des erreurs et des migrations de données.

Ne pas stocker de données sensibles inutiles.

# 10. EXIGENCES DE QUALITÉ

Le projet doit respecter les principes suivants :

- Code TypeScript propre et typé.
- Composants réutilisables.
- Architecture maintenable.
- Gestion des erreurs.
- Interfaces responsive.
- Accessibilité raisonnable.
- Performances adaptées aux iPhone.
- Modèles 3D optimisés.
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

# 11. MÉTHODE DE DÉVELOPPEMENT

Le développement doit suivre des étapes successives.

## Phase 1 : Fondations

- Initialisation React et Vite.
- Configuration TypeScript.
- Configuration du routage.
- Identité visuelle.
- Navigation principale.
- Première page d'accueil.
- Configuration PWA.

## Phase 2 : Interfaces

Créer les six modules avec leur navigation et leur structure.

## Phase 3 : Premier calibre

Développer intégralement le mouvement Unitas 6497.

## Phase 4 : Simulation

Développer le moteur de démontage, remontage, diagnostic et réglage.

## Phase 5 : Contenus

Intégrer l'académie, les chroniques et le musée.

## Phase 6 : Bibliothèque et journal

Développer les fonctionnalités documentaires et la sauvegarde locale.

## Phase 7 : Finalisation

- Tests fonctionnels.
- Optimisation iPhone.
- Vérification du mode hors connexion.
- Installation PWA.
- Publication GitHub Pages.

Ne jamais déclarer une phase terminée si les fonctionnalités annoncées ne sont pas réellement opérationnelles.

# 12. RÈGLES DE TRAVAIL AVEC CLAUDE CODE

Avant chaque intervention importante :

1. Examiner les fichiers existants.
2. Comprendre l'architecture actuelle.
3. Identifier les dépendances.
4. Éviter de réécrire inutilement du code fonctionnel.
5. Proposer une approche cohérente.
6. Effectuer les modifications.
7. Vérifier le résultat.
8. Signaler les éventuels problèmes.

Ne jamais supprimer ou remplacer des fichiers importants sans raison.

Ne jamais modifier l'architecture fondamentale sans justification et validation.

En cas d'incertitude technique, expliquer le problème et proposer une solution.

Privilégier les modifications progressives et vérifiables.

Après chaque étape importante :
- Vérifier la compilation.
- Corriger les erreurs TypeScript.
- Tester les fonctionnalités concernées.
- Indiquer précisément ce qui fonctionne.
- Indiquer ce qui reste à faire.

Ne pas se contenter de fournir du code théorique : effectuer les modifications dans le projet lorsque cela est possible.

# 13. COMMANDES DE RÉFÉRENCE

Installation des dépendances :

npm install

Lancement en développement :

npm run dev

Vérification TypeScript et compilation :

npm run build

Prévisualisation de la version compilée :

npm run preview

Les scripts réellement disponibles doivent être vérifiés dans package.json avant utilisation.

# 14. PRIORITÉS ABSOLUES

En cas de conflit entre rapidité, esthétique et qualité technique, respecter cet ordre :

1. Exactitude technique horlogère.
2. Fonctionnalités réellement opérationnelles.
3. Qualité de l'expérience utilisateur.
4. Cohérence graphique.
5. Richesse du contenu.
6. Optimisation des performances.

La priorité est de produire une application horlogère crédible, immersive et techniquement sérieuse.

Ne pas chercher à multiplier les fonctionnalités au détriment de leur qualité.

**The Watchmaker's Journal doit donner l'impression d'entrer dans un véritable atelier d'horloger.**