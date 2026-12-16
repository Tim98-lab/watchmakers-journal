# The Watchmaker's Journal

Application web progressive (PWA) d'apprentissage et de simulation horlogère.
Installable sur iPhone, fonctionne hors connexion après le premier chargement, sans backend ni compte.
Le cahier des charges complet se trouve dans [CLAUDE.md](CLAUDE.md).

## Utilisation sur iPhone

1. Ouvrir l'adresse GitHub Pages du dépôt dans **Safari**.
2. Bouton Partager → **Sur l'écran d'accueil**. L'application s'ouvre ensuite en plein écran.
3. Attendre le message « L'application est prête à fonctionner hors connexion » : le code et les musiques sont alors en cache.
   Les photographies du Musée et des Chroniques sont mises en cache à leur première consultation.
4. **Bibliothèque** : les PDF s'importent depuis l'app Fichiers. Ils restent sur l'iPhone
   (aucun envoi, aucune publication) ; aucune numérisation n'est livrée avec l'application.
5. **Journal → Sauvegarde** : exporte un fichier JSON (progression, interventions, notes, favoris)
   à conserver dans Fichiers ou iCloud Drive, et à restaurer sur un autre appareil. Les PDF n'y figurent pas.

Une nouvelle version est proposée par un bandeau, jamais imposée (pour ne pas interrompre une intervention).

## Commandes

| Commande | Rôle |
| --- | --- |
| `npm install` | Installe les dépendances |
| `npm run dev` | Serveur de développement (Service Worker désactivé) |
| `npm run build` | Vérification TypeScript + compilation dans `dist/` |
| `npm run preview` | Sert `dist/` localement : c'est ici que l'on teste la PWA et le hors-connexion |
| `npm test` | Tests unitaires et de cohérence des contenus (Vitest) |
| `npm run test:e2e` | Tests fonctionnels dans Edge ou Chrome sans interface, format iPhone, y compris hors connexion (après `npm run build`) |
| `npm run lint` | Analyse statique (oxlint) |
| `npm run generate-icons` | Régénère le logo et les icônes PWA |
| `npm run render-music` | Refabrique les musiques (`src/assets/audio/`) après modification d'une partition ; nécessite Edge |

`test:e2e` n'utilise aucune dépendance supplémentaire : il pilote le navigateur installé par le protocole
DevTools (variable `BROWSER` pour en désigner un autre). Il importe un PDF généré, le lit, y cherche,
pose signet et annotation, le relie à un composant, vérifie la conservation de la progression et des
interventions, puis arrête le serveur et contrôle le fonctionnement hors connexion.

## Publication

Chaque envoi sur `main` déclenche `.github/workflows/deploy.yml` : tests, analyse statique,
compilation puis publication sur GitHub Pages (gratuit pour un dépôt public).
Prérequis unique : *Settings → Pages → Source : GitHub Actions*.

## Choix techniques

- **React + TypeScript + Vite**, **React Router** en mode *hash* (`#/atelier`) : compatible avec
  GitHub Pages (pas de redirection serveur) et avec le lancement hors connexion.
- **`base: './'`** : chemins relatifs, l'application fonctionne quel que soit le nom du dépôt.
- **vite-plugin-pwa, stratégie `injectManifest`** : Service Worker écrit dans `src/sw.ts`.
  Pré-cache du code (dont le lecteur PDF et ses décodeurs JBIG2 / JPEG 2000), cache à la demande
  des photographies et des polices standard PDF.
- **IndexedDB via `idb`** : schéma versionné par migrations (`src/services/storage/db.ts`, v2) ;
  les fichiers PDF sont rangés à part de leurs métadonnées.
- **Three.js / React Three Fiber** (Atelier) et **PDF.js** (Bibliothèque) chargés à la demande.
- **Framer Motion** pour les animations pédagogiques, désactivées si « Réduire les animations » est actif.
- Polices embarquées (`@fontsource`, licence OFL).

## Arborescence

```
src/
  components/     composants réutilisables : ui/, editorial/ (blocs, quiz, sources, images créditées), audio/,
                  figures/ (figures interactives de l'Académie)
  data/           contenus : calibres, académie/, chroniques/, musee/, références, bibliothèque
  features/       pages des modules, chargées à la demande
  layouts/, pages/
  services/       storage/ (IndexedDB, dépôts), progress/ (réponses et progression),
                  journal/ (succès, sauvegarde, résumés), pdf/ (PDF.js, recherche), audio/ (musiques,
                  bruitages, voix), pwa/
  simulation/     moteur d'intervention indépendant de la 3D (voir docs/simulation.md)
  sw.ts           Service Worker
public/
  images/         photographies Wikimedia Commons (licences libres, crédits affichés)
  pdfjs/          décodeurs et polices standard de PDF.js (licences jointes)
  icons/
scripts/          génération du logo et des musiques, tests fonctionnels (e2e.mjs)
docs/             documentation des calibres, du moteur de simulation et des aventures
```

## État d'avancement

- **Atelier** : trois calibres documentés et en 3D, avec démontage, nettoyage, lubrification, remontage,
  diagnostic, réglage, chronocomparateur pédagogique et cas d'atelier : Unitas 6497 et ETA 2824-2 (validés
  par l'utilisateur), Valjoux 7750 (chronographe ; ouvert, validation par l'utilisateur à faire).
- **Académie** : six parcours, figures interactives et animées, cas pratiques, évaluations progressives.
- **Chroniques** : cinq aventures jouables (lieux, personnages, énigmes, carnet), faits et fiction distingués.
- **Musée** : trente fiches sourcées. Une fiche sans photographie libre de droits le signale.
- **Bibliothèque** : lecteur PDF hors connexion (zoom, recherche, signets, annotations, classement,
  favoris, liens vers les composants).
- **Journal** : interventions, progression, pannes, notes, favoris, succès, sauvegarde, réglages du son.
- **Finalisation** : tests automatisés, vérification hors connexion, publication par GitHub Actions.

Un calibre s'ouvre dans le catalogue quand le précédent est validé (`VALIDATED_CALIBRES`, `src/data/calibres.ts`).
Limites connues : la recherche plein texte n'est possible que dans les PDF dotés d'une couche texte
(les numérisations sans reconnaissance de caractères n'en ont pas) ; les valeurs du chronocomparateur
et des figures sont des calculs pédagogiques, pas des mesures.
