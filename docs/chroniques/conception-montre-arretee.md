# Chroniques — Conception de l'enquête 5 : « Le mystère de la montre arrêtée »

> Énigmes simplifiées depuis cette conception : voir [revision-enigmes.md](revision-enigmes.md).

**Statut : réalisée et jouable** (`src/features/chroniques/investigations/montre-arretee`). Les écarts avec la
proposition ci-dessous sont décrits au §13. Moteur et interface : ceux de la longitude.

---

## 1. Cadre et part de fiction

- **Époque contemporaine, un atelier indépendant dans une ville de province.** C'est la seule enquête
  entièrement fictive ; elle est présentée comme telle dès l'ouverture.
- **Ce qui est inventé :** l'atelier, la famille Marchal, l'horlogerie Verdier, la montre et son histoire, les
  documents de famille, les relevés marqués « données construites ».
- **Ce qui est réel :** le mouvement **Unitas 6497** documenté dans l'Atelier (variante 6497-1, 18 000 A/h,
  17 rubis), sa nomenclature, ses défauts possibles, les prescriptions des communications techniques ETA
  (CT 6497-1 et 6497-2), les positions de contrôle (CH, CB, PH, PB, PG, PD) et la méthode de diagnostic.
- **Lien avec l'Atelier.** Le cas d'atelier existant « Montre arrêtée » (défaut : ressort-moteur cassé, origine :
  panne préexistante) est l'établi de l'enquête. L'aventure ne duplique pas la simulation : elle l'encadre.

## 2. L'intrigue

Hélène Marchal apporte la montre de son père, mort l'an dernier. La montre s'est arrêtée net quand son frère
Julien l'a remontée. La couronne tourne désormais dans le vide.

Deux soupçons divisent la famille :
- **Julien** est persuadé de l'avoir « trop remontée » et s'en veut ;
- **Hélène** soupçonne l'horlogerie Verdier, qui avait révisé la montre il y a vingt ans, d'avoir remplacé des
  pièces d'origine par des pièces de moindre qualité.

Le joueur, horloger de l'atelier, doit **trouver la panne, la réparer selon les règles et dire honnêtement à la
famille ce qui s'est passé**, en distinguant ce qui était déjà là, ce qui relève de l'usure et ce qui aurait
pu être abîmé à l'atelier.

**Le secret révélé à la fin :** personne n'est coupable. Un ressort-moteur fatigué finit par casser, et il casse
volontiers quand il est le plus tendu, c'est-à-dire en fin de remontage : Julien n'a fait que le geste
normal. Rien n'indique de pièce substituée. Le diagnostic honnête consiste précisément à **ne pas désigner de
coupable sans preuve**.

## 3. Lieux et enchaînement

```
Comptoir de l'atelier ──► Bureau du père (maison Marchal) ──► Établi ──┬──► Réserve de pièces ──┐
       (ch. 1)                     (ch. 2)                     (ch. 3) └──► Salle d'expertise ──┴──► Laboratoire de mesure ──► Comptoir
                                                                            ch. 4 : ordre libre          (ch. 5)               (ch. 6)
```

| # | Lieu | Accès | Ce qu'on y fait |
|---|---|---|---|
| 1 | **Comptoir de l'atelier** | départ | Réception, fiche, premiers essais. Énigmes 1 et 2. |
| 2 | **Bureau du père, maison Marchal** | énigme 2 | Carnet du père, ticket Verdier, Julien. Énigme 3. |
| 3 | **Établi** | énigme 3 | Ouverture vers le cas d'atelier ; désarmage. Énigmes 4 et 5. |
| 4 | **Réserve de pièces** | énigme 5 | Choix de la fourniture. Énigme 6. |
| 5 | **Salle d'expertise** (loupe binoculaire) | énigme 5 | Contrôle des pièces, ticket Verdier. Énigme 7. |
| 6 | **Laboratoire de mesure** (chronocomparateur) | énigmes 6 et 7 | Contrôle en six positions. Énigme 8. |
| 7 | **Retour au comptoir** | énigme 8 | Le bilan (énigme 9), épilogue. |

**Carte.** Un plan de quartier simple : l'atelier (avec ses quatre pièces dessinées en coupe) et la maison
Marchal, à quelques rues.

## 4. Personnages

| Personnage | Nature | Rôle | Personnalité | Ce qu'il révèle | Contradiction ou secret |
|---|---|---|---|---|---|
| **Hélène Marchal** | inventée | Cliente | Directe, attachée à la montre, méfiante envers les horlogers. | La plainte ; l'historique ; son soupçon. | Elle accuse Verdier sans preuve. |
| **Julien Marchal** | inventé | Son frère | Gêné, sincère. | Le « clac » en fin de remontage. | Il se croit coupable. |
| **Odile Fabre** | inventée | Horlogère, patronne de l'atelier | Rigoureuse, bienveillante, ne tolère pas l'approximation. | La méthode : observer, supposer, vérifier ; les prescriptions ETA. | — |
| **Le père (Robert Marchal)** | inventé, absent | Ancien propriétaire | Présent par son carnet. | Port quotidien pendant des années, puis la montre rangée. | — |
| **Horlogerie Verdier** | inventée, fermée | Atelier de la révision d'il y a vingt ans | Présente par son ticket. | Ce qui a été fait alors. | Soupçonnée à tort. |

## 5. Objets interactifs par lieu

- **Comptoir :** la montre (F ; mouvement réel) ; la **fiche de réception** (F, déjà dans le dossier) ; la loupe ;
  le registre des réparations ; l'écrin d'origine.
- **Bureau du père :** son **carnet** (F : « remontée chaque matin », puis « rangée dans le tiroir ») ; le
  **ticket Verdier** (F : « révision complète ») ; des photographies où il porte la montre (F) ; le tiroir
  du secrétaire.
- **Établi :** la montre ouverte, rochet et cliquet visibles côté ponts (R d'après le 6497) ; un tournevis ;
  le lien vers le cas « Montre arrêtée » de l'Atelier.
- **Réserve de pièces :** tiroirs de fournitures ; un **barillet complet d'origine, prélubrifié** (R d'après la
  CT 6497-2) ; un ressort « adaptable » de dimensions voisines (F) ; un ressort récupéré sur une épave (F).
- **Salle d'expertise :** la loupe binoculaire ; les pièces déposées alignées ; la **note de travail ETA** (dossier).
- **Laboratoire de mesure :** le chronocomparateur et ses relevés en six positions (données construites).

## 6. Indices (extrait du carnet)

| Indice | Obtenu | Nature | Étiquettes (bilan) |
|---|---|---|---|
| Remontage sans résistance, mise à l'heure normale | Énigme 1 | F, fiche | symptôme |
| Le rochet tourne : la transmission fonctionne | Énigme 2 | principe | localisation |
| « Un clac en fin de remontage » | Julien | F | origine |
| Remonter jusqu'à la butée est l'usage normal | Énigme 3 | principe, source à préciser | origine |
| Désarmer avant tout démontage | Énigme 4 | principe | méthode |
| Vis de roue de couronne : pas à gauche | Énigme 5 | CT 6497-1 | méthode |
| Le barillet se remplace, prélubrifié | Énigme 6 | CT 6497-2 | prescription |
| Aucune pièce substituée | Énigme 7 | F, inspection | origine |
| Marche moyenne et écart en positions | Énigme 8 | données construites | contrôle |

**Hypothèses du carnet :**
1. Où est la panne ?
2. Julien a-t-il cassé la montre ?
3. L'horlogerie Verdier a-t-elle remplacé des pièces ?
4. La montre est-elle de nouveau fiable ?

## 7. Dialogues (extraits représentatifs)

**Hélène Marchal, ouverture :**
> — C'était la montre de mon père. Elle s'est arrêtée d'un coup, et maintenant la couronne tourne sans fin.
> — Elle a été « révisée » chez Verdier, il y a vingt ans. Je me demande ce qu'ils ont mis dedans.

**Julien Marchal, sujet « Ce jour-là » :**
> — Je l'ai remontée comme papa, jusqu'à ce que ça bloque. Et puis un petit clac. Depuis, plus rien.
> — Je l'ai cassée, c'est ça ?

**Odile Fabre, sujet « La méthode » :**
> — On n'ouvre pas une montre pour chercher, on l'ouvre pour vérifier ce qu'on soupçonne.
> — Et on ne dit jamais à un client qui est coupable avant d'en avoir la preuve. Ni pour lui, ni contre lui.

**Hélène Marchal, après présentation de l'indice « Aucune pièce substituée » :**
> — Donc Verdier n'a rien fait de mal ? … Bon. J'aurais préféré un coupable, je crois.

## 8. Progression scénarisée

| Chapitre | Lieux | Ouverture |
|---|---|---|
| 1. Au comptoir | Comptoir | Énigmes 1 et 2 ; ouvre le bureau du père. |
| 2. Le bureau du père | Maison Marchal | Énigme 3 ; ouvre l'établi. |
| 3. L'établi | Établi (et cas d'atelier facultatif) | Énigmes 4 et 5. |
| 4. Pièces et preuves | Réserve, expertise, dans l'ordre choisi | Énigmes 6 et 7. |
| 5. La mesure | Laboratoire | Énigme 8. |
| 6. Le bilan | Comptoir | Énigme 9, épilogue. |

**Épilogue.** La montre repart ; Hélène la confie à Julien. Une note rappelle ce qui est fiction et ce qui
vient de la documentation du 6497, et propose de refaire l'intervention complète dans l'Atelier.

---

## 9. Énigmes (solutions vérifiées)

### 1. La couronne folle ★ (déduction, Comptoir)
- **Énoncé.** La couronne tourne sans fin et sans résistance. Quel organe soupçonner en premier ?
- **Solution : l'organe moteur (ressort de barillet).** Rien ne se charge (dossier vérifié).
- **Aides :** 1. Que fait normalement le remontage ? 2. Qu'est-ce qui oppose une résistance quand on remonte ?
  3. Le ressort s'arme-t-il encore ?

### 2. Le rochet ★★ (diagnostic, Comptoir)
- **Énoncé.** Fond ouvert, vous tournez la couronne : le rochet tourne, le cliquet claque, mais rien ne résiste.
  La mise à l'heure fonctionne. Que conclure ?
- **Options :** la transmission du remontage est en cause ; la panne est dans le barillet (ressort cassé ou
  décroché) ; l'échappement est bloqué ; le spiral est aimanté.
- **Solution : la panne est dans le barillet.** Le rochet est solidaire de l'arbre de barillet : s'il tourne,
  la couronne, la tige, les roues de remontage et le rochet transmettent bien le mouvement ; c'est le ressort
  qui ne s'arme pas. Un échappement bloqué ou un spiral aimanté n'empêcheraient pas le ressort de résister.
- **Aides :** 1. Suivez le chemin du remontage de la couronne au barillet. 2. Jusqu'où le mouvement
  arrive-t-il ? 3. Après le rochet, il ne reste que l'arbre et le ressort.

### 3. Julien ★★ (confrontation, Bureau du père)
- **Énoncé.** Julien a remonté la montre jusqu'à la butée, puis entendu un « clac ». Comment qualifier son geste ?
- **Options :** une erreur de manipulation ; l'usage normal d'une montre à remontage manuel, au moment où un
  ressort fatigué a cédé ; un dommage causé par l'atelier Verdier.
- **Solution : l'usage normal.** Remonter jusqu'à la butée est le geste prévu ; un ressort fatigué cède
  volontiers quand il est le plus tendu. La rupture révèle une usure, elle n'est pas causée par une faute.
- **Source.** Principe à appuyer sur une source horlogère avant intégration (§11).
- **Aides :** 1. Que fait-on, normalement, avec une montre à remontage manuel ? 2. Quand un ressort est-il le
  plus tendu ? 3. Le carnet du père dit qu'il la remontait chaque matin de la même façon.

### 4. Désarmer d'abord ★ (méthode, Établi)
- **Énoncé.** Avant de déposer une pièce du rouage, même si le ressort semble cassé, que faut-il faire ?
- **Solution : désarmer en retenant le cliquet.** Un ressort cassé peut garder de la tension sur la partie
  encore accrochée (dossier vérifié).
- **Aides :** 1. Un ressort cassé est-il forcément détendu ? 2. Que retient le cliquet ? 3. On ne présume pas.

### 5. Le pas à gauche ★ (méthode, Établi)
- **Énoncé.** Dans quel sens dévisse-t-on la vis de la roue de couronne du 6497 ?
- **Solution : dans le sens horaire.** Elle a un pas à gauche (CT 6497-1, dossier vérifié). La forcer dans
  l'autre sens est l'erreur classique que l'Atelier sanctionne.
- **Aides :** 1. Relisez la note de travail. 2. Toutes les vis ne se dévissent pas dans le même sens. 3. Pas à
  gauche : à l'envers de l'habitude.

### 6. La bonne pièce ★★ (choix de fourniture, Réserve)
- **Énoncé.** Que mettre à la place du ressort cassé ?
- **Options :** un ressort adaptable de dimensions voisines, après lavage du barillet ; un barillet complet
  d'origine, livré prélubrifié ; le ressort d'une épave, nettoyé et huilé.
- **Solution : le barillet complet d'origine, prélubrifié.** La documentation ETA prescrit de remplacer le
  barillet plutôt que de le laver (CT 6497-2, dossier vérifié).
- **Aides :** 1. Que dit la note ETA sur le lavage du barillet ? 2. Que veut dire « fourniture d'origine » ?
  3. Prélubrifié : on ne le lave pas.

### 7. Le ticket Verdier ★★ (comparaison de documents, Salle d'expertise)
- **Énoncé.** Le ticket Verdier indique une révision complète il y a vingt ans ; le carnet du père, un port
  quotidien pendant des années, puis la montre rangée ; l'inspection, toutes les pièces conformes à la
  nomenclature hormis le ressort cassé. Que permet de conclure l'ensemble ?
- **Options :** Verdier a substitué des pièces ; rien n'indique de pièce substituée, et la casse s'explique
  par la fatigue d'un ressort longtemps sollicité ; la montre n'a jamais été révisée.
- **Solution : rien n'indique de substitution.** Les pièces sont conformes ; la panne est celle d'un ressort
  fatigué.
- **Aides :** 1. Qu'a montré l'inspection ? 2. Combien d'années de port après la révision ? 3. Une accusation
  demande une preuve.

### 8. Six positions ★★ (lecture de données, Laboratoire, données construites)
- **Énoncé.** Après intervention, le chronocomparateur donne, en s/j : CH +4, CB +6, PH −2, PB +1, PG 0, PD +3.
  Quelle est la marche moyenne ? L'objectif que s'est fixé l'atelier pour cette révision (choix de l'atelier,
  pas une norme) est une moyenne entre 0 et +10 s/j et un écart entre positions d'au plus 10 s. Est-il atteint ?
- **Solution : +2 s/j ; oui.** (4 + 6 − 2 + 1 + 0 + 3) / 6 = 2 ; écart = 6 − (−2) = 8 s.
- **Aides :** 1. Additionnez les six valeurs. 2. Divisez par six. 3. L'écart va de la plus petite à la plus grande.

### 9. Le bilan ★★★ (présentation de preuves, Comptoir)
- **Énoncé.** Présentez votre bilan à Hélène et Julien, avec trois preuves.
- **Conclusions :**
  - *Juste* : « Panne préexistante : le ressort-moteur, fatigué, a cédé en fin de remontage. Julien n'a fait
    que le geste normal ; rien n'indique que Verdier ait substitué une pièce. Le barillet a été remplacé par la
    fourniture d'origine, comme le prescrit le fabricant, et la montre contrôlée en six positions. »
    Étiquettes exigées : origine, prescription, contrôle.
  - *Partielle* : « Le ressort était cassé ; il a été changé. » (exact, mais sans réponse aux soupçons)
  - *Erronée* : « Julien a trop remonté la montre. »
- **Aides :** 1. Qui soupçonnait-on, et qu'en reste-t-il ? 2. Qu'a prescrit la documentation ? 3. Comment
  savez-vous que la montre est de nouveau fiable ?

---

## 10. Direction artistique

- **Identité :** contemporaine et précise, dessin au trait net, couleurs plates froides (gris clair, blanc
  d'établi, vert de tapis d'atelier, acier), lumière LED. C'est l'enquête la plus « technique » : schémas et
  vues de détail du 6497 rendus comme des dessins d'atelier.
- **Comptoir :** vitrine sobre, tapis de comptoir, écrin.
- **Bureau du père :** contraste chaleureux, bois, livres, photographies, lampe de bureau : la seule pièce
  nostalgique.
- **Établi et expertise :** loupe binoculaire, plateau de pièces, flacons d'huiles.
- **Laboratoire :** écran du chronocomparateur avec ses traces, support de positions.
- **Personnages :** caricature légère et moderne, cohérente avec le reste de l'application.
- **Animations :** trace du chronocomparateur, balancier qui repart à l'épilogue.

## 11. Points à vérifier avant intégration

1. Le principe « un ressort fatigué casse volontiers en fin de remontage ; remonter jusqu'à la butée est l'usage
   normal » : trouver une source horlogère reconnue avant de le présenter comme un principe.
2. Visibilité du rochet et du cliquet côté ponts sur le 6497, d'après la nomenclature et les modèles 3D du projet.
3. Cohérence des valeurs de l'énigme 8 avec le modèle du chronocomparateur de l'Atelier.

## 12. Évolutions du moteur nécessaires

- **Facultatif : lien avec l'Atelier.** Une condition externe (« cas d'atelier ‹ arretee › terminé ») permettrait
  de reconnaître dans l'enquête une intervention réellement faite sur l'établi, et d'en reprendre le bilan.
  Elle demande une petite extension du moteur (condition fournie par l'application, toujours sans négation pour
  garder la validation exhaustive). Sans elle, l'enquête reste jouable de bout en bout, le cas d'atelier
  restant proposé en complément.

## 13. Vérification (13 décembre 2026) et choix de réalisation

**Points du §11 :**

1. **Sourcé.** Wikipédia (en), article *Mainspring*, sections « Broken mainsprings » et « The myth of
   overwinding ». Jusqu'aux années 1960, les ressorts cassaient par fatigue du métal, souvent en fin de remontage,
   quand le ressort est le plus serré autour de l'arbre. Ils cassaient le plus souvent à leur accroche sur l'arbre.
   Les alliages modernes ont rendu la casse rare. Le « surremontage » est un mythe, car une montre est faite pour être
   remontée jusqu'au bout. Enfin, le ressort se contrôle à chaque révision et se remplace s'il est fatigué.
   **Nuance ajoutée :** la casse étant devenue rare, le scénario la justifie par un ressort d'origine conservé à
   la révision de 2006 (pratique normale), puis vingt ans de remontages quotidiens.
2. **Confirmé.** La nomenclature du projet place le rochet, la roue de couronne et le cliquet sur le pont de
   barillet, côté ponts ; le pas à gauche ne concerne que la vis de roue de couronne.
3. **Écart assumé.** Le chronocomparateur de l'Atelier ne fait varier selon la position que l'amplitude, pas la
   marche. Les six valeurs de l'énigme 8 restent des données construites propres à l'enquête, et une note le dit.

**Écarts avec la proposition :**

- **Dates de fiction**, vérifiées dans `montre-arretee.test.ts` : achat en 1999, révision Verdier en mars 2006
  (ressort contrôlé et conservé), port quotidien jusqu'en 2019, soit treize ans après la révision.
- **Indices ajoutés :** « Quand un ressort casse » (manuel souligné du père, faits sourcés), « Cassé à l'œil » et
  « Toutes les pièces conformes » (salle d'expertise), qui fondent l'énigme 7.
- **Personnages :** Hélène au comptoir, Julien au bureau du père, Odile à l'établi. Julien n'apparaît au bilan que
  dans le récit, puisqu'un personnage n'occupe qu'un lieu.
- **Lien avec l'Atelier :** l'extension facultative du moteur (§12) n'est pas faite. Le cas « Montre arrêtée » est
  signalé à l'établi et dans la suite de l'enquête, sans condition externe.
- **Décors :** dessin au trait net, couleurs froides et lumière LED ; le bureau du père est la seule pièce chaude.
  Le 6497 est dessiné d'après la disposition du modèle 3D de l'Atelier, sans gravure ni marque.
