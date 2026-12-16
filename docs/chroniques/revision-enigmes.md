# Révision des énigmes des cinq enquêtes

Décembre 2026. Cette note complète les cinq documents de conception : en cas d'écart sur l'énoncé, la difficulté ou le barème d'une énigme, c'est elle (et `adventure.ts`) qui fait foi.

## Ce qui n'allait pas

- Des calculs à plusieurs étapes, avec des conversions d'unités qui n'étaient pas annoncées.
- Après une erreur, un simple « ce n'est pas la bonne réponse ».
- Une conclusion à étayer avec trois indices choisis parmi une trentaine, sans savoir ce qui manquait.
- Une énigme injuste (« Le dimanche de Baptiste ») : un fait nécessaire au raisonnement était compté faux.
- Une progression qui dépendait parfois d'un indice à présenter à un personnage, sans que rien ne le signale.

## Ce qui change dans le moteur

| Élément | Fichier | Effet |
|---|---|---|
| Réponses commentées | `engine/check.ts` | Chaque erreur dit ce qui ne va pas, sans donner la solution : piège de calcul reconnu, nombre de bons choix, étapes déjà justes |
| Choix essayés | `aventure/PuzzleSheet.tsx` | Un mauvais choix est barré, on ne peut plus le proposer |
| Indices utiles | `Puzzle.refs` | Les indices à relire s'ouvrent dans l'énigme |
| Conclusion | `questions` des énigmes de preuve | Un indice par question, parmi les seuls indices qui s'y rapportent |
| « Que faire maintenant ? » | `engine/guide.ts` | Donne la prochaine action utile, jamais la solution |
| Barème | `engine/score.ts` | Erreur : −5. Aides : 0, −10, puis −30 au total |

Un test suit ce seul guide, avec des détours tirés au hasard, et vérifie que chacune des cinq enquêtes se termine.

## Énigmes dont la forme change

Les identifiants et les conséquences sont inchangés : les parties sauvegardées restent valables. Le calcul complet figure désormais dans l'explication.

| Enquête | Énigme | Avant | Après |
|---|---|---|---|
| Longitude | `grille` | Calcul du rapport des longueurs | Choix : quel métal doit être le plus long ? |
| Longitude | `lune` | Conversion depuis la durée du mois lunaire | Deux valeurs données, une multiplication (30′ ; 27′ reste accepté) |
| Longitude | `chemin-force` | 7 organes à ordonner | 5 organes |
| Longitude | `lune-montre` | Conversion d'arc en secondes par jour | Choix : avance ou retard ? |
| Tourbillon | `dimanche` | Sélection de témoignages | Choix : le remontage est-il en cause ? |
| Tranchées | `heure-ete` | Reconstitution des décalages | Choix : l'heure d'été explique-t-elle trois minutes ? |
| Tranchées | `trois-minutes` | Deux calculs | Le premier est montré, le second est à faire |
| Quartz | `accutron`, `cinq-secondes` | Calcul | Ordre de grandeur à choisir |
| Quartz | `chaine` | 6 organes à ordonner | 5 organes |

Les autres énigmes gardent leur forme ; leur énoncé est raccourci et leur vocabulaire expliqué. Plus aucune n'est notée trois étoiles.