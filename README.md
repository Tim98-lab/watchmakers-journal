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
  components/     composants graphiques réutilisables (emblème, navigation, ornements)
  data/           données statiques (modules ; puis calibres, musée, leçons…)
  features/       un dossier par module à partir de la phase 2
                  (atelier/, academie/, chroniques/, musee/, bibliotheque/, journal/)
  hooks/          hooks React transverses
  layouts/        cadre commun (en-tête, barre d'onglets)
  pages/          pages de premier niveau (accueil, 404, erreur, attente de module)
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

Phase 1 (fondations) : en place. Les six modules affichent une page d'attente honnête
(contenu prévu et phase de livraison) ; aucune fonctionnalité métier n'est encore simulée.
