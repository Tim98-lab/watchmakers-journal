# Jeu de montage des calibres

Proposé sur la page de chaque calibre, avant les interventions (qui restent accessibles directement). Adresse : `#/atelier/calibres/<calibre>/montage`.

## Principe

Le calibre s'assemble étape par étape : 5 pour le 6497, 6 pour le 2824-2, 8 pour le 7750. Une étape réussie ouvre la suivante. La platine est déjà sur le porte-pièce.

| Niveau | Ce que fait le joueur | Pose refusée si |
|---|---|---|
| Apprenti | Un emplacement s'éclaire dans la scène 3D : trouver sa pièce parmi trois | Ce n'est pas la pièce de cet emplacement |
| Compagnon | Les pièces de l'étape sont mélangées : les poser dans un ordre possible | Une pièce dont elle dépend n'est pas encore en place |

Étoiles (barème de jeu) : 3 sans faute, 2 jusqu'à trois fautes, 1 au-delà. En Compagnon, une aide compte une faute.

## Ce que le jeu vérifie, et ce qu'il ne vérifie pas

- Les étapes découpent `referenceAssemblyOrder` de chaque mouvement, établi d'après les communications techniques ETA.
- Les refus viennent des dépendances `requires` de la nomenclature, les mêmes que dans les interventions. Le jeu n'ajoute aucune règle.
- Il ne simule ni le geste, ni l'engagement des pivots, ni l'huilage, ni le réglage.

## Fichiers

| Rôle | Fichier |
|---|---|
| Règles, sans affichage | `src/simulation/assembly/engine.ts` |
| Étapes et textes | `src/simulation/assembly/stages.ts` |
| Écrans | `src/features/atelier/montage/` |
| Sauvegarde | magasin IndexedDB `assemblies` (base v4), inclus dans la sauvegarde du Journal (v3) |

Les tests vérifient que les étapes couvrent toutes les pièces une seule fois, que la bonne réponse est toujours proposée et qu'aucun ordre accepté ne mène à une impasse.
