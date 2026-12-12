# The Watchmaker's Journal

Application web progressive (PWA) d'apprentissage et de simulation horlogère.
Installable sur iPhone, fonctionne hors connexion après le premier chargement, sans backend.
Le cahier des charges complet se trouve dans [Claude.md](Claude.md).

## Commandes

| Commande | Rôle |
| --- | --- |
| `npm install` | Installe les dépendances |
| `npm run dev` | Serveur de développement (Service Worker désactivé) |
| `npm run build` | Vérification TypeScript + compilation dans `dist/` |
| `npm run preview` | Sert `dist/` localement : **c'est ici que l'on teste la PWA et le hors-connexion** |
| `npm test` | Tests unitaires (Vitest) |
| `npm run lint` | Analyse statique (oxlint) |
| `npm run generate-icons` | Régénère `public/icons/logo.svg` et toutes les icônes PWA |

Pour tester sur iPhone avant la mise en ligne : `npm run build`, puis `npm run preview -- --host`,
et ouvrir l'adresse réseau affichée dans Safari (même Wi-Fi). Le Service Worker exige HTTPS
hors `localhost` : l'installation complète se vérifiera donc sur GitHub Pages.

## Choix techniques

- **React + TypeScript + Vite**, **React Router** en mode *hash* (`#/atelier`) : compatible
  avec GitHub Pages (pas de redirection serveur) et avec le lancement hors connexion.
- **`base: './'`** : chemins relatifs, l'application fonctionne quel que soit le nom du dépôt.
- **vite-plugin-pwa, stratégie `injectManifest`** : Service Worker écrit dans `src/sw.ts`.
  (La stratégie `generateSW` échoue à cause de l'apostrophe du nom de dossier.)
  Mise à jour proposée à l'utilisateur, jamais imposée.
- **IndexedDB via `idb`** : schéma versionné par migrations successives (`src/services/storage/db.ts`).
- **Polices embarquées** (`@fontsource`, licence OFL) : Cormorant Garamond (titres),
  Source Sans 3 (texte), IBM Plex Mono (références techniques).
- **Three.js / React Three Fiber / PDF.js** : installés, utilisés à partir des phases 2-3,
  chargés à la demande pour ne pas alourdir l'accueil.

## Arborescence

```
src/
  components/     composants graphiques réutilisables
    ui/           en-tête de page, cartes, badges de phase, fiche papier, listes d'étapes
  data/           données de référence (modules, calibres, parcours, enquêtes, musée,
                  bibliothèque, journal) et phase en cours (project.ts)
  features/       pages de chaque module, chargées à la demande
                  (atelier/, academie/, chroniques/, musee/, bibliotheque/, journal/)
  hooks/          hooks React transverses
  layouts/        cadre commun (en-tête, barre d'onglets, indicateur de chargement)
  pages/          pages de premier niveau (accueil, 404, erreur, chargement)
  services/       stockage IndexedDB, PWA
  simulation/     moteur de simulation indépendant de la 3D (phase 4)
  styles/         jetons de l'identité visuelle et styles globaux
  types/          types partagés
  utils/          fonctions pures
  sw.ts           Service Worker
public/
  icons/          logo et icônes PWA (générés)
  models/, images/, documents/   ressources lourdes des phases suivantes
scripts/          outils de développement (génération du logo)
```

Les dossiers sont créés au moment où ils reçoivent du code, pour éviter les coquilles vides.

## État d'avancement

- **Phase 1 (fondations)** : terminée.
- **Phase 2 (interfaces)** : terminée. Les six modules ont leur navigation et leur structure :
  catalogue des calibres (un seul ouvert à la fois), six parcours, cinq enquêtes (faits /
  fiction signalés), huit salles du musée, quatre ouvrages de référence (droits des
  numérisations à vérifier), rubriques du journal et état réel du stockage local.
  Chaque élément non encore opérationnel affiche sa phase de livraison.
- **Phase 3 (Unitas 6497)** : à venir. Commencer par documenter composants et relations
  avant toute réalisation 3D (CLAUDE.md §6).

La phase en cours est déclarée dans `src/data/project.ts` (`CURRENT_PHASE`) : les badges
« Prévu · phase N » deviennent « Disponible » lorsqu'elle est atteinte.
