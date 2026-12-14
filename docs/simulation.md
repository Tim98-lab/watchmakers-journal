# Moteur d'intervention et chronocomparateur

Ce document décrit le moteur de la phase 4, qui se trouve dans `src/simulation/engine/`. Il explique ce qui
est simulé, les règles appliquées et les limites du modèle.

## Ce que fait le moteur

Le moteur ne contient que des fonctions pures : il ne dépend ni de React ni de Three.js. Il ne simule pas la
physique du mouvement. C'est un **modèle à règles** :

- l'ordre de démontage et de remontage découle des dépendances physiques de la nomenclature (`requires`) ;
- chaque opération de l'utilisateur produit un nouvel état et des entrées de journal ;
- le chronocomparateur calcule la marche, l'amplitude et le repère à partir de cet état, avec le modèle
  pédagogique décrit plus bas.

| Fichier | Rôle |
|---------|------|
| `types.ts` | État, actions, règles propres à un calibre, scénarios |
| `intervention.ts` | `createIntervention`, `checkAction` (raison d'un refus), `applyAction` |
| `timing.ts` | Chronocomparateur : `measure`, calcul de l'amplitude par la durée de levée |
| `model.ts` | Grandeurs pédagogiques, toutes rassemblées et signalées |
| `report.ts` | Bilan : origine de chaque problème |

Les règles et les cas d'atelier propres à chaque calibre sont dans `src/simulation/movements/<calibre>/intervention.ts`
(Unitas 6497, ETA 2824-2). Le moteur ne contient aucune valeur propre à un calibre : fréquence, angle de levée,
pièces à ne pas laver, organes qui retiennent le cliquet et chaîne du remontage automatique sont des règles
déclarées par le calibre (`InterventionRules`).

## Les quatre origines d'un problème (CLAUDE.md §5.1)

| Origine | D'où elle vient | Exemple |
|---------|-----------------|---------|
| Panne préexistante | Défaut du scénario, présent à l'arrivée | Ressort-moteur cassé |
| Usure | Défaut du scénario, présent à l'arrivée | Pivot usé, ressort fatigué |
| Dommage pendant l'intervention | Conséquence d'une erreur de l'utilisateur | Ressort de cliquet déformé |
| Erreur de manipulation | Choix de l'utilisateur, consigné pour le bilan | Lubrifiant inadapté, barillet lavé |

Une erreur n'est pas forcément visible tout de suite :

- **Signalées sur le moment.** Ce sont les erreurs qui ont un effet physique immédiat : dépose ressort armé,
  vis forcée, pièce remontée sale, huile posée sur une pièce sale.
- **Révélées par le chronocomparateur, puis expliquées au bilan.** Il s'agit du lubrifiant inadapté et du
  barillet lavé, comme dans un vrai atelier.

## Règles d'intervention

Chaque règle est rattachée à une base : source documentaire ou principe horloger.

- **Ordre des opérations** : on ne pose une pièce que si les pièces qu'elle requiert sont déjà en place, et
  on ne la dépose que si aucune pièce montée n'en dépend. Base : nomenclature.
- **Ressort-moteur** : il faut le désarmer avant le démontage. Base : principe, rappelé par les fiches de
  démontage. Déposer sous tension a des conséquences :
  - le cliquet : le ressort se désarme brutalement et le ressort de cliquet se déforme ;
  - l'ancre : le rouage s'emballe et une dent de la roue d'échappement s'abîme ;
  - le pont de rouage : un pivot de la roue moyenne se tord.
- **Vis à pas à gauche (roue de couronne, 5420)** : elle se dévisse dans le sens horaire. Forcée dans
  l'autre sens, son filetage s'abîme. Base : CT 6497-1. Une vis ordinaire tournée dans le mauvais sens se
  serre, sans dommage.
- **Pièces à ne pas laver** (règle `noWash`, propre au calibre) : s'il est très sale, l'organe est remplacé par
  une fourniture prélubrifiée. L'erreur n'est pas signalée sur le moment : elle se révèle au
  chronocomparateur, puis au bilan.
  - Unitas 6497 : le barillet (CT 6497-2). Lavé, le ressort perd sa lubrification : perte d'amplitude.
  - ETA 2824-2 : les deux roues d'inversion (CT 2824-2 de 2022, p. 17). Lavées, elles ne redressent plus le
    mouvement de la masse : le remontage automatique ne se fait plus, le remontage par la tige reste possible.
  - Valjoux 7750 : le barillet, la roue d'inversion et la chaussée entraîneuse (CT 7750 de 2022, schémas
    p. 8, 14 et 18).
- **Remontage par la masse** (calibres automatiques) : le geste « Tourner la masse » arme le ressort si la
  chaîne déclarée est complète (masse, dispositif automatique, rochet, cliquet, barillet) et si aucune de ses
  pièces ne porte un défaut qui l'en empêche (roue d'inversion grippée, roulement de masse usé). Base :
  principe horloger du remontage automatique ; la chaîne suit la nomenclature ETA.
- **Nettoyage, inspection, remplacement, démagnétisation** : uniquement sur une pièce déposée.
- **Inspection** : l'usure ne se voit que sur une pièce propre. La fatigue du ressort-moteur ne se juge pas
  à l'œil, barillet fermé.
- **Lubrification** : elle se fait pièce en place. Le lubrifiant prescrit n'est pas affiché pendant
  l'intervention ; la nomenclature l'indique.
- **Réglage** : la raquette agit sur la marche, le porte-piton sur le repère. Les deux exigent le balancier
  monté sous son pont.
- **Chronographe** (règle `chronograph`, Valjoux 7750 ; `engine/chronograph.ts`) :
  - les poussoirs n'agissent que si la chaîne du chronographe est complète ; A démarre et arrête ;
    B remet à zéro, refusé chronographe en marche ;
  - l'excentrique d'embrayage règle la pénétration du pignon oscillant dans la roue de chronographe,
    comptée en sixièmes de hauteur de dent ; tolérance 2/3 à 3/3 h (CT 7750, p. 25) ;
  - l'excentrique du sautoir de compteur ne se règle que chronographe à zéro (CT 7750, p. 24) ;
  - chaque excentrique exige son pont en place ;
  - ce que l'on voit est décrit, sans verdict : trotteuse qui hésite (pénétration trop faible), amplitude
    qui chute (trop forte), compteur qui saute mal (sautoir décentré), trotteuse qui tremble (ressort de
    friction affaibli) ;
  - au bilan, un réglage hors tolérance à l'arrivée est une panne préexistante ; un réglage sorti de la
    tolérance pendant l'intervention est une erreur de l'utilisateur.

## Chronocomparateur : modèle pédagogique

**Documenté**, par calibre (règle `timing`) :

- Unitas 6497 (CT 6497-1) : 18 000 A/h, soit une période de 0,4 s ; angle de levée 44° ;
- ETA 2824-2 (CT 2824-2) : 28 800 A/h, soit une période de 0,25 s ; angle de levée 50° ;
- Valjoux 7750 (CT 7750) : 28 800 A/h ; angle de levée 49°.

**Principe physique réel.** L'appareil ne voit pas le balancier. Il mesure la durée du bruit de levée et en
déduit l'amplitude à partir de l'angle de levée saisi. Pour un mouvement harmonique d'amplitude A et de
période T, la levée dure `t = (T/π)·arcsin(λ/2A)`. Un angle de levée mal saisi fausse donc l'amplitude
**affichée**, mais pas l'amplitude réelle. L'exercice le montre.

**Pédagogique** (`model.ts`, ce ne sont pas des spécifications ETA) :

- l'amplitude de référence : 280°, à plat ;
- la perte en position verticale : 35° ;
- le seuil d'arrêt : 110° ;
- l'effet d'un cran de raquette : 3 s/j ;
- l'effet d'un cran de porte-piton : 0,2 ms ;
- les pertes dues à la lubrification et à l'encrassement ;
- les effets chiffrés des défauts ;
- les pertes d'amplitude du chronographe en marche : 10° de charge, 25° par sixième de pénétration
  au-delà de la tolérance, et la part de la lubrification du mécanisme.

Ces valeurs sont calibrées pour que les tendances soient justes et cohérentes entre elles :

- un mouvement révisé correctement retrouve son amplitude de référence ;
- un spiral magnétisé fait fortement avancer la montre ;
- une pièce usée réduit l'amplitude.

**Tolérances du fabricant** (règle `tolerances`, si une source les publie ; aujourd'hui le seul ETA 2824-2,
d'après l'IH ETA) : `engine/tolerances.ts` confronte la mesure cadran en haut aux tolérances de l'exécution
choisie. Seuls la marche moyenne, le repère et l'amplitude maximale sont jugés ; les critères qui dépendent
de ce que le modèle ne simule pas (marche selon la position, réserve de marche) ne sont jamais déclarés
conformes.

Les seuils des pistes de lecture (amplitude « faible » sous 200°, repère « élevé » au-dessus de 1 ms) sont
aussi pédagogiques.

## Cas d'atelier

Les cas sont fictifs : clients et pannes sont inventés. Les défauts eux-mêmes viennent de la
nomenclature.

**Unitas 6497**

| Cas | Défauts | Ce qu'il fait travailler |
|-----|---------|--------------------------|
| Révision complète | aucun | La méthode : désarmer, nettoyer, huiler juste, régler |
| Montre arrêtée | ressort-moteur cassé | Le diagnostic par le symptôme (remontage dans le vide), le remplacement du barillet |
| Réserve de marche écourtée | pivot usé (roue moyenne), ressort fatigué | Une usure visible à l'inspection, l'autre seulement au chronocomparateur |
| Forte avance | spiral magnétisé | La lecture de la trace, la démagnétisation |

**ETA 2824-2**

| Cas | Défauts | Ce qu'il fait travailler |
|-----|---------|--------------------------|
| Révision complète | aucun | La méthode, et une règle propre au calibre : ne pas laver les roues d'inversion |
| Arrêts pendant la nuit | roue d'inversion grippée (usure) | Distinguer remontage par la tige et par la masse ; remplacer l'inverseur |
| Masse qui frotte | roulement de masse usé (usure) | Une usure cachée par la saleté, visible à l'inspection après nettoyage |
| Forte avance | spiral magnétisé | La même lecture qu'au 6497, à 4 Hz |

**Valjoux 7750** (verrouillé dans le catalogue tant que le 2824-2 n'est pas validé)

| Cas | Réglage ou défaut à l'arrivée | Ce qu'il fait travailler |
|-----|-------------------------------|--------------------------|
| Révision complète | aucun | La méthode, et trois pièces à ne pas laver |
| Trotteuse qui saute | pénétration 1/2 h | L'excentrique d'embrayage, réglé jusqu'à la tolérance |
| Compteur de minutes imprécis | sautoir décentré de deux crans | Le réglage du sautoir, chronographe à zéro |
| Amplitude qui s'effondre | pénétration au-delà de la hauteur de dent | Relier une perte d'amplitude au chronographe en marche |
| Trotteuse qui tremble | ressort de friction affaibli (usure) | Un défaut de pièce, qu'aucun réglage ne corrige |

## Ce qui n'est pas simulé

- La physique du mouvement : couples, frottements réels, isochronisme.
- La quantité d'huile : il n'y a ni sur-huilage ni étalement.
- La géométrie des pièces : pas de jeux ni d'ébats.
- Les effets de position autres que la perte d'amplitude en position verticale : pas de défaut
  d'équilibre du balancier.
- La sauvegarde de l'intervention en cours : elle relève du journal local (phase 6).
