# Unitas 6497 : dossier de documentation

Ce dossier est la référence du calibre pour la phase 3. Il explique d'où viennent les données de
`src/simulation/movements/unitas6497/` et signale ce qui reste à confirmer.

La variante modélisée est l'**ETA 6497-1** (18 000 A/h). L'ETA 6497-2 (21 600 A/h) ne sert qu'à recouper
les données.

## Sources

| Id | Document | Ce qu'on en tire |
|----|----------|------------------|
| `ct-6497-1` | ETA, *Communication technique 16½‴ ETA 6497-1*, FDE 482160 03, 01.07.2009 | Caractéristiques, liste des fournitures (n° ETA), ordre d'assemblage, lubrifiants, couples minimum de desserrage (ML) |
| `ct-6497-2` | ETA, *Communication technique 16½‴ ETA 6497-2*, FDE 482448 13, 31.05.2017 | Ordre d'assemblage par étapes, procédure d'extraction de la tige |
| `ranfft` | Ranfft Watch Database, fiche 10348 | Lancement en 1950, famille de variantes |
| `monochrome` | Monochrome Watches, *The History of the ETA Unitas 6497 and 6498*, 20.09.2024 | Désignation ETA 6497-1 en 1967, disposition Lépine, absence de stop-seconde |

Les URL figurent dans `sources.ts`.

**Droits.** Les communications techniques ETA portent une réserve de reproduction. On en reprend les
faits (numéros, valeurs, ordres, lubrifiants) en citant la source. Le document lui-même n'est jamais
intégré, et ses schémas ne sont pas reproduits. La future Bibliothèque se contentera de renvoyer à ces
documents par lien.

## Comment chaque information est qualifiée

Chaque information porte une base (`Basis`), affichée dans l'Atelier :

- **source** : la valeur est lue dans un document cité, avec si besoin la page ou le détail ;
- **principe horloger** : c'est le fonctionnement général de l'organe. Les fonctions, les engrènements
  et les défauts potentiels sont dans ce cas ;
- **déduction** : on a interprété une source sans qu'elle le dise explicitement. Ces points sont à
  confirmer (voir plus bas).

## Contenu modélisé

- **Composants.** On en compte 47 : la liste des fournitures de la CT 6497-1, sans la roue de seconde
  220, qui équipe les mouvements sans seconde. Un test vérifie que le modèle correspond exactement à
  cette liste.
- **Sous-ensembles (`partOf`).** Ce sont les pièces qui montent et démontent ensemble :
  - le barillet complet 180/1 : tambour 182, arbre 195, ressort 770 ;
  - le balancier 721 : axe 728, plateau double 730 ;
  - le pont de balancier 121/3 : raquette 303/5, porte-piton 375, amortisseur dessus 3024.
- **Dépendances de montage (`requires`).** Une pièce ne se monte que si celles dont elle dépend sont
  déjà en place. Elle ne se dépose que si aucune pièce montée n'en dépend. Deux exemples :
  - le pont de barillet a besoin du barillet et de la roue de centre ;
  - le balancier a besoin de l'ancre, de son pont et de l'amortisseur dessous.
- **Ordre de référence.** On reprend les listes de la CT 6497-1, avec trois ajustements tirés de la
  CT 6497-2 :
  - la mise à l'heure est montée en premier ;
  - la tige est posée après ses pignons ;
  - la chaussée et la roue des heures viennent en dernier.

  Les tests vérifient que cet ordre respecte les dépendances, au montage comme au démontage (ordre
  inverse).
- **Vis.** Il y en a 9 types, chacun avec son couple minimum de desserrage (ML, CT 6497-1). La vis de
  roue de couronne (5420) a un pas à gauche.
- **Lubrifiants.** Ce sont ceux de la légende de la CT 6497-1 :
  - huile fine : Moebius 9010 ;
  - huile épaisse : HP-1300 ou D5 ;
  - graisse : 9501 ou Jismaa 124 ;
  - huile pour levées : 941 ou 9415.

## Points à confirmer

1. **Attribution des points d'huilage de la platine et des ponts.** Les schémas ETA placent des
   symboles de lubrifiant sans nommer le mobile concerné. On a rattaché chaque point à un mobile
   d'après sa position et le type de symbole.
2. **Rubis du pont de barillet.** On l'attribue au pivot supérieur de la roue de centre. C'est cohérent
   avec le total de 17 rubis, mais la répartition des 17 rubis entre les pièces est elle-même déduite
   et n'est pas présentée comme officielle.
3. **Chaîne de mise à l'heure.** L'ordre pignon coulant → renvoi → renvoi intermédiaire → roue de
   minuterie est déduit des noms des pièces.
4. **Variante.** Les deux CT ne donnent pas tout à fait le même ordre d'assemblage. Le modèle repose
   donc sur des dépendances et non sur une séquence unique. Les spécificités de la 6497-2 (fréquence,
   pièces modifiées) ne sont pas modélisées.

## Représentation 3D

La 3D est décrite dans `src/features/atelier/viewer/layout/unitas6497.ts`, sous forme de données pures
testées.

- **Positions des axes.** Elles sont relevées sur la vue éclatée de la platine (CT 6497-1, p. 5). Ce
  dessin est en perspective : on l'a ramené à une vue de dessus, puis mis à l'échelle du diamètre
  documenté. On obtient : barillet à gauche de la tige, roue de centre au centre, rouage vers la petite
  seconde opposée à la couronne (disposition Lépine), échappement et balancier à droite.
- **Rayons des roues.** Ils sont choisis pour que deux mobiles qui engrènent soient à la bonne distance
  (la roue de l'un tombe sur le pignon de l'autre). Les pièces placées à la même hauteur ne se
  chevauchent pas.
- **Ce qui est illustratif.** Les formes des ponts (enveloppes de leurs paliers et pieds de vis), les
  dentures (profil et nombre de dents), les épaisseurs et les finitions. Le rouage de mise à l'heure et
  la minuterie, côté cadran, sont placés selon leur enchaînement, pas d'après des cotes.
- **Vue éclatée.** Chaque pièce s'écarte d'un rang qui suit l'ordre de démontage : d'abord les vis et le
  remontage, puis les ponts, le balancier et le rouage, jusqu'à la platine. Côté cadran, les pièces
  s'écartent vers le bas.

## Hors du périmètre actuel

- Les valeurs de réglage chiffrées autres que l'angle de levée (amplitudes cibles, tolérances de
  marche). Elles seront ajoutées en phase 4 avec leurs sources, ou présentées explicitement comme
  pédagogiques.
- Les cotes géométriques des pièces, nécessaires à la 3D. Les communications techniques ne les
  donnent pas. La représentation 3D sera donc **fidèle à l'architecture** (disposition et
  enchaînement des organes) sans prétendre à l'exactitude dimensionnelle, sauf pour le diamètre
  (36,60 mm) et la hauteur (4,50 mm).
