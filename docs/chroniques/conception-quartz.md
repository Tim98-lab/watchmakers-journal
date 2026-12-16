# Chroniques — Conception de l'enquête 4 : « La révolution du quartz »

> Énigmes simplifiées depuis cette conception : voir [revision-enigmes.md](revision-enigmes.md).

**Statut : réalisée et jouable** (`src/features/chroniques/investigations/quartz`). Les écarts avec la
proposition ci-dessous sont décrits au §13. Moteur et interface : ceux de la longitude.

---

## 1. Cadre et part de fiction

- **Moment choisi : Tokyo et Suwa, décembre 1969, puis Bâle, avril 1970.** Seiko met en vente la Quartz
  Astron 35SQ à Tokyo le 25 décembre 1969 ; la Suisse présente le Beta 21 à la foire de Bâle en avril 1970
  (dossier vérifié). Le reste (1927, 1960, 1967, la crise, la Swatch) arrive par des documents et l'épilogue.
- **Ce qui est inventé, et signalé comme tel :**
  - le joueur, envoyé spécial d'une revue horlogère suisse imaginaire ;
  - **Fumiko Arai**, horlogère-bijoutière à Ginza, et sa boutique ;
  - **Shōta Arai**, son neveu, passionné de haute-fidélité ;
  - **Hiroshi Tanabe**, ingénieur de Suwa (personnage inventé dans une entreprise réelle ; l'équipe réelle de
    l'Astron n'est pas mise en scène) ;
  - **Pierre-Alain Jaquet**, régleur de chronomètres mécaniques, rencontré à Bâle ;
  - la montre de vitrine, son « mystère » et les données construites ;
  - toutes les répliques.
- **Ce qui reste historique :** l'Astron, sa date, son prix, sa fréquence et sa précision annoncée ; l'Accutron ;
  le concours de Neuchâtel de 1967 ; le Beta 21 ; les chiffres de l'emploi ; la Swatch et la naissance du
  groupe SMH.

## 2. L'intrigue

Votre revue vous envoie à Tokyo avec une question : **la montre à quartz de Seiko est-elle une curiosité de
laboratoire ou le début d'une révolution ?** Votre rédacteur en chef parie sur la curiosité.

Le jour de la mise en vente, chez Fumiko Arai, à Ginza, l'Astron exposée en vitrine **retarde de 47 minutes**
le soir venu. Les clients s'en amusent : la montre électronique ne vaut pas mieux qu'une autre. Fumiko est
mortifiée.

Le joueur doit comprendre ce qui fait battre une montre à quartz pour découvrir ce qui l'a arrêtée : un
**champ magnétique**. Le neveu de Fumiko a fait ses démonstrations de disques avec une grande enceinte posée à
côté de la vitrine, et l'aimant du haut-parleur bloque le moteur pas à pas. Le quartz n'y est pour rien.

Cette affaire résolue, le joueur passe au laboratoire de Suwa, puis à Bâle, et doit rédiger son article :
le quartz change-t-il l'horlogerie ?

**Le secret révélé à la fin :** une montre à quartz n'est pas une montre mécanique plus précise, c'est un
**autre principe**. L'oscillateur vibre des milliers de fois plus vite, un circuit compte au lieu d'un rouage,
une pile remplace le ressort. Ses faiblesses ne sont pas celles d'un balancier : peu sensible aux positions,
elle craint en revanche les champs magnétiques forts et les écarts de température.

## 3. Lieux et enchaînement

```
Boutique Arai, Ginza ──┬──► Laboratoire, Suwa ──┐
      (ch. 1)          └──► Atelier d'assemblage ┴──► Boutique Arai (le soir) ──► Foire de Bâle ──► Rédaction (article)
                            ch. 2 : ordre libre          (ch. 3)                      (ch. 4)          (ch. 5)
```

| # | Lieu | Accès | Ce qu'on y fait |
|---|---|---|---|
| 1 | **Boutique Arai, Ginza, 25 décembre 1969** (F ; Ginza : H) | départ | Mise en vente, vitrine, rayon disques. Énigmes 1 et 2. |
| 2 | **Laboratoire, Suwa** (R ; rôle de Suwa Seikosha à vérifier) | énigme 1 | Oscilloscope, quartz, diviseur. Énigmes 3 et 4. |
| 3 | **Atelier d'assemblage** (R) | énigme 1 | Pose du moteur, des aiguilles, de la pile. Énigme 5. |
| 4 | **Retour à la boutique, le soir** | énigmes 4 et 5 | Le mystère de la vitrine. Énigme 6. |
| 5 | **Foire de Bâle, avril 1970** (H ; stand : R) | énigme 6 | Beta 21, Jaquet, documents de Neuchâtel. Énigmes 7 et 8. |
| 6 | **Rédaction de la revue** (F) | énigme 8 | Article (énigme 9), épilogue. |

**Cohérence géographique.** Tokyo–Suwa en train (préfecture de Nagano). Tokyo–Bâle en avion, avec quatre mois
d'écart : la transition l'annonce par un calendrier. Deux cartes : le Japon (Tokyo, Suwa) et l'Europe (Bâle,
Neuchâtel, Bienne).

## 4. Personnages

| Personnage | Nature | Rôle | Personnalité | Ce qu'il révèle | Contradiction ou secret |
|---|---|---|---|---|---|
| **Fumiko Arai** | inventée | Horlogère à Ginza | Exigeante, fière de son métier mécanique. | Les réactions des clients ; le prix. | Elle doute elle-même du quartz. |
| **Shōta Arai** | inventé | Son neveu, 19 ans | Enthousiaste, distrait. | Le registre des démonstrations de disques. | Il a déplacé la grande enceinte près de la vitrine. |
| **Hiroshi Tanabe** | inventé | Ingénieur | Patient, précis, un peu fatigué. | Quartz, fréquence, division, moteur. | Il reconnaît ce que le quartz craint. |
| **Pierre-Alain Jaquet** | inventé | Régleur de chronomètres, Bienne | Courtois, sceptique, inquiet. | Le critère des chronomètres mécaniques ; Neuchâtel 1967. | Sa maison a déjà commandé des Beta 21. |
| **Le rédacteur en chef** | inventé | Par téléphone et télégramme | Pressé, conservateur. | Le pari de départ. | — |
| Marrison et Horton, Max Hetzel, Nicolas G. Hayek | historiques | Mentionnés dans les documents | — | — | — |

## 5. Objets interactifs par lieu

- **Boutique Arai :** la vitrine et l'Astron (H pour la montre, F pour l'exemplaire) ; l'étiquette de prix,
  450 000 yens (H) ; une montre mécanique certifiée chronomètre (R) ; le tourne-disque et la **grande enceinte**
  (R) ; le registre des démonstrations (F, données construites) ; vue sur Ginza (R).
- **Laboratoire :** oscilloscope affichant une sinusoïde (R) ; un résonateur à quartz sous loupe (R) ; un
  diapason d'Accutron sur un présentoir de comparaison (H, 360 Hz) ; le schéma du diviseur (R).
- **Atelier d'assemblage :** plateaux de mouvements, pile, moteur pas à pas (présence dans l'Astron à
  vérifier), brucelles antimagnétiques (R).
- **Foire de Bâle :** le stand Beta 21 (H) et la photographie du mouvement (H, dossier) ; le résultat du concours
  de Neuchâtel 1967 (H, sans classement inventé) ; la fiche ISO 3159 (H, critère des chronomètres).
- **Rédaction :** le relevé des effectifs de l'horlogerie suisse (H, dossier) ; la machine à écrire et l'article.

## 6. Indices (extrait du carnet)

| Indice | Obtenu | Nature | Étiquettes (article) |
|---|---|---|---|
| 47 minutes de retard en vitrine | Fumiko | F | fausse panne |
| 144 fois plus vite qu'un balancier | Énigme 1 | H et calcul | fréquence |
| 8 192 Hz = 2¹³ | Énigme 3 | H et calcul | principe |
| ±5 s par mois, soit 0,17 s par jour | Énigme 4 | H et calcul | précision |
| Pile, quartz, diviseur, moteur | Énigme 5 | principe | principe |
| L'aimant de l'enceinte | Énigme 6 | F, principe vérifié | faiblesse |
| La Suisse aussi a son quartz | Bâle | H | industrie |
| Deux emplois sur trois | Énigme 8 | H | industrie |

**Hypothèses du carnet :**
1. Pourquoi l'Astron de la vitrine retarde-t-elle ?
2. Qu'est-ce qui remplace le balancier ?
3. Le quartz est-il un gadget ?
4. Que deviendra l'horlogerie mécanique ?

## 7. Dialogues (extraits représentatifs)

**Fumiko Arai, ouverture :**
> — Quatre cent cinquante mille yens. Le prix d'une automobile, me dit-on. Et ce soir, elle retarde de
> trois quarts d'heure. Mes clients ont bien ri.
> — Un balancier, je sais l'écouter. Ce petit cristal, je ne sais même pas où il est.

**Hiroshi Tanabe, sujet « Le cristal » :**
> — Pressez un quartz, il donne une tension ; donnez-lui une tension, il se déforme. Entretenu par le circuit, il
> vibre à 8 192 battements par seconde, toujours les mêmes.
> — Le reste n'est que de l'arithmétique : diviser par deux, encore et encore.

**Hiroshi Tanabe, après présentation de l'indice « 47 minutes » :**
> — Le quartz ne prend pas 47 minutes de retard, même dans un four. Mais si le moteur ne peut pas tourner,
> les impulsions se perdent, et la montre ne rattrape rien.

**Shōta Arai, après présentation de l'indice « Le moteur bloqué » :**
> — L'enceinte ? Je l'ai poussée contre la vitrine pour qu'on l'entende de la rue… Le registre ? Ce matin, vingt
> minutes à dix heures, et l'après-midi…

**Pierre-Alain Jaquet, sujet « Neuchâtel » :**
> — En 1967, à l'Observatoire, les montres à quartz ont tout dominé. Suisses et japonaises. On a fait semblant
> de ne pas voir.
> — Mon chronomètre gagne au plus six secondes par jour. Le leur, cinq par mois. Que voulez-vous que je réponde ?

## 8. Progression scénarisée

| Chapitre | Lieux | Ouverture |
|---|---|---|
| 1. Noël à Ginza | Boutique Arai | Énigmes 1 et 2 ; ouvre Suwa et l'atelier d'assemblage. |
| 2. Le cristal | Laboratoire, assemblage, dans l'ordre choisi | Énigmes 3, 4 et 5. |
| 3. La vitrine | Boutique Arai, le soir | Énigme 6 ; ouvre Bâle. |
| 4. Bâle | Foire de Bâle | Énigmes 7 et 8. |
| 5. L'article | Rédaction | Énigme 9, épilogue. |

**Épilogue historique (faits vérifiés du dossier) :** environ 6 000 Beta 21 pour une dizaine de marques ; la
crise et les effectifs de l'horlogerie suisse ; la fusion ASUAG-SSIH (1983) ; la Swatch, 51 composants
(1er mars 1983) ; SMH (1985), puis The Swatch Group (1998) ; la montre mécanique qui change de statut.

---

## 9. Énigmes (solutions vérifiées)

### 1. Combien de fois plus vite ★ (calcul, Boutique Arai)
- **Énoncé.** Le balancier d'une montre mécanique à 18 000 alternances par heure oscille à 2,5 Hz. Le diapason de
  l'Accutron vibre à 360 Hz. Combien de fois plus vite ?
- **Solution : 144 fois.** 360 / 2,5 = 144 (dossier vérifié).
- **Aides :** 1. Comparez deux fréquences en hertz. 2. Divisez la plus grande par la plus petite. 3. 360 / 2,5.

### 2. Ce que la vitrine ne dit pas ★ (observation, Boutique Arai)
- **Énoncé.** Dans la boutique, désignez les **deux** objets qui n'ont rien à faire près d'une montre.
- **Options :** la grande enceinte ; l'aimant de fermeture de la boîte à bijoux ; la loupe de Fumiko ; le
  tourne-disque débranché ; la lampe de vitrine ; l'écrin de l'Astron.
- **Solution :** l'enceinte et l'aimant de fermeture, deux aimants permanents. La lampe chauffe, mais trop
  peu pour 47 minutes (voir énigme 6).
- **Aides :** 1. Qu'est-ce qui dérange aussi bien un spiral qu'un moteur ? 2. Cherchez les aimants. 3. Un
  haut-parleur contient un gros aimant.

### 3. Le compteur ★★ (calcul, Laboratoire)
- **Énoncé.** Combien de divisions par deux ramènent 8 192 Hz à une impulsion par seconde ?
- **Solution : 13.** 8 192 = 2¹³ (dossier vérifié). Les montres ultérieures adopteront 32 768 Hz = 2¹⁵.
- **Aides :** 1. Divisez 8 192 par deux, puis recommencez. 2. Comptez les étapes jusqu'à 1. 3. 2¹⁰ = 1 024.

### 4. Cinq secondes par mois ★★ (calcul, Laboratoire)
- **Énoncé.** Seiko annonce ±5 s par mois. Combien par jour, et comment cela se compare-t-il au critère ISO 3159
  des chronomètres mécaniques (marche moyenne entre −4 et +6 s par jour) ?
- **Solution : environ ±0,17 s par jour**, très en deçà du critère des chronomètres (dossier vérifié).
- **Aides :** 1. Un mois, c'est environ 30 jours. 2. 5 / 30. 3. Comparez à quelques secondes par jour.

### 5. Deux montres, deux chaînes ★★ (ordonnancement, Atelier d'assemblage)
- **Énoncé.** Remettez dans l'ordre le chemin du temps dans l'Astron : pile, circuit oscillateur et quartz,
  diviseur, moteur, rouage, aiguilles. Puis associez chaque étape à son équivalent mécanique : ressort de
  barillet, balancier-spiral, échappement et rouage, aiguilles.
- **Solution :** pile → quartz et circuit → diviseur → moteur → rouage → aiguilles. Équivalences : pile ↔
  barillet (énergie) ; quartz ↔ balancier-spiral (oscillateur) ; diviseur ↔ échappement et rouage (comptage) ;
  aiguilles ↔ aiguilles (affichage).
- **Remarque technique.** La présence d'un moteur pas à pas dans l'Astron est à vérifier (§11). Si elle n'est pas
  confirmée, l'énigme parle d'« organe moteur des aiguilles ».
- **Aides :** 1. D'où vient l'énergie ? 2. Qu'est-ce qui bat ? 3. Qu'est-ce qui compte les battements ?

### 6. Quarante-sept minutes ★★★ (déduction, Boutique Arai, données construites)
- **Énoncé.** Le registre de Shōta : démonstrations de disques de 10 h 00 à 10 h 20 et de 14 h 00 à 14 h 27, la
  grande enceinte contre la vitrine. Entre les démonstrations, la montre marchait normalement. Le soir, elle
  retarde de 47 minutes. Laquelle de ces causes l'explique ?
  - le quartz ralenti par la chaleur de la lampe ;
  - la pile faible ;
  - le moteur bloqué par l'aimant de l'enceinte pendant les démonstrations ;
  - un défaut du circuit diviseur.
- **Solution : le moteur bloqué.** 20 + 27 = 47 minutes, exactement la durée des démonstrations. La chaleur ne
  décale un quartz que de fractions de seconde par jour ; une pile faible ou un circuit défaillant ne
  s'arrêteraient pas précisément pendant les démonstrations.
- **Principe.** Un champ magnétique fort peut empêcher le rotor d'un moteur de montre à quartz de tourner ; les
  impulsions perdues ne sont pas rattrapées. Une montre mécanique, elle, se dérègle quand son spiral est
  aimanté (lien avec le cas « Forte avance » de l'Atelier).
- **Aides :** 1. Additionnez les durées du registre. 2. Quelle cause ne joue que pendant les démonstrations ?
  3. Que contient un haut-parleur ?

### 7. Bâle, avril 1970 ★★ (comparaison de documents, Foire de Bâle)
- **Énoncé.** Choisissez les **trois** affirmations exactes.
- **Options :** l'Astron a été vendue avant la présentation du Beta 21 ; Astron et Beta 21 utilisent tous deux un
  quartz à 8 192 Hz ; des prototypes suisses et japonais ont été éprouvés à Neuchâtel en 1967 ; le Beta 21 a été
  produit à des millions d'exemplaires ; le quartz est moins régulier que le balancier.
- **Solution :** les trois premières (dossier vérifié). Le Beta 21 compte environ 6 000 mouvements.
- **Aides :** 1. Comparez les dates. 2. Comparez les fréquences. 3. Relisez le compte rendu de Neuchâtel.

### 8. Le relevé ★★ (lecture de données, Foire de Bâle)
- **Énoncé.** L'horlogerie suisse emploie près de 90 000 personnes à la fin des années 1960 et 30 000 à 35 000
  dans les années 1980. Quelle part des emplois disparaît ?
- **Solution : environ deux tiers** (dossier vérifié).
- **Aides :** 1. Combien restent sur 90 000 ? 2. 30 000, c'est un tiers. 3. Ce qui manque, c'est le reste.

### 9. L'article ★★★ (présentation de preuves, Rédaction)
- **Énoncé.** Choisissez la conclusion de votre article et trois preuves.
- **Conclusions :**
  - *Juste* : « Le quartz n'est pas un gadget : son oscillateur bat des milliers de fois plus vite et compte au
    lieu de s'échapper ; sa précision annoncée dépasse de très loin le critère des chronomètres. Il a ses faiblesses, mais
    l'industrie entière devra s'y adapter. » Étiquettes exigées : principe, précision, industrie.
  - *Partielle* : « La montre à quartz est plus précise. » (exact, mais sans le principe ni l'enjeu)
  - *Erronée* : « La montre de Ginza a prouvé que le quartz n'est pas fiable. »
- **Aides :** 1. Qu'avez-vous appris à Suwa ? 2. Qu'a prouvé la vitrine, réellement ? 3. Que disent les chiffres
  de Bâle ?

---

## 10. Direction artistique

- **Identité :** fin des années 1960, illustration en aplats d'imprimerie, couleurs sourdes (ocre, sarcelle,
  orange brûlé, gris béton, teck), trame légère. Nettement distincte du lavis du XVIIIe siècle et du sépia de
  1916.
- **Boutique Arai :** vitrines vitrées, présentoirs en velours, enseignes de Ginza au crépuscule, tourne-disque
  et grande enceinte en teck.
- **Laboratoire de Suwa :** paillasses claires, oscilloscope à trace verte, blouses blanches, montagnes de
  Nagano à la fenêtre.
- **Atelier d'assemblage :** rangées de postes, lampes articulées, plateaux de mouvements.
- **Foire de Bâle :** stands modernistes, graphisme suisse en grille, affiches typographiques.
- **Rédaction :** machine à écrire, télex, maquettes de pages.
- **Animations :** aiguille des secondes qui saute chaque seconde, trace de l'oscilloscope, disque qui tourne.

## 11. Faits à vérifier avant intégration

1. Rôle de Suwa Seikosha dans le développement de l'Astron.
2. Présence d'un moteur pas à pas dans l'Astron 35SQ, et nature de son résonateur à quartz.
3. Lieu de la mise en vente du 25 décembre 1969 à Tokyo.
4. Comparaison du prix de l'Astron avec celui d'une automobile de l'époque (souvent citée ; propos de personnage
   tant qu'elle n'est pas vérifiée).
5. Dates exactes de la foire de Bâle de 1970.
6. Sensibilité des moteurs de montres à quartz aux champs magnétiques forts : formuler le principe d'après une
   source technique (norme ISO 764 ou documentation de fabricant).

## 12. Évolutions du moteur nécessaires

Aucune pour les énigmes ; l'énigme 5 utilise l'ordonnancement existant, l'association pouvant être posée en
sélection. Une **carte à deux régions** (Japon, Europe) demande seulement deux composants de carte dans le
paquet de l'enquête.

## 13. Vérification (13 décembre 2026) et choix de réalisation

**Faits du §11 :**

1. **Confirmé.** L'Astron a été mise au point par Suwa Seikosha, l'actuelle Seiko Epson ; les travaux sur la
   montre à quartz y commencent en 1959 (Seiko Epson, page « 35SQ » ; Seiko, « Quartz Astron 50th anniversary story »).
2. **Confirmé.** Quartz à 8 192 Hz, diviseur, moteur pas à pas qui fait sauter l'aiguille des secondes une fois
   par seconde (mêmes sources).
3. **Non retenu.** Le jeu ne dit pas où l'Astron a été mise en vente : la boutique de Ginza est inventée, et
   présentée comme telle.
4. **Propos de personnage.** La comparaison avec le prix d'une voiture reste dans la bouche de Fumiko (« me
   dit-on ») ; elle n'est pas présentée comme un fait.
5. **Confirmé pour le mois.** Le Beta 21 est présenté à la foire de Bâle le 10 avril 1970 ; le jeu dit
   « avril 1970 ».
6. **Sourcé.** La sensibilité du moteur aux aimants s'appuie sur la documentation de maintenance d'Orient
   (Seiko Epson), « Effect of Magnetism » : un champ fort peut arrêter le moteur, qui repart une fois éloigné.

**Écarts avec la proposition :**

- **Anachronismes retirés.** La norme ISO 3159 (1976) n'apparaît qu'en note, comme une norme postérieure ; les
  effectifs des années 1980 ne figurent que dans la suite historique, affichée après la conclusion ; le lac Suwa
  n'est pas dit gelé, faute de source pour décembre 1969.
- **Données construites, vérifiées dans `quartz.test.ts` :** démonstrations de 10 h 00 à 10 h 20 et de
  14 h 00 à 14 h 27, enceinte contre la vitrine (20 + 27 = 47 min) ; à 17 h, enceinte au fond de la boutique,
  aucun retard. Seul l'aimant proche explique les 47 minutes ; la piste du son est écartée par la séance de 17 h.
- **Décors.** Une illustration d'imprimé de la fin des années 1960, en aplats (ocre, sarcelle, orange brûlé, teck),
  distincte des quatre autres enquêtes. Le schéma du diviseur, au laboratoire, ne montre pas toutes les étapes,
  pour ne pas donner la réponse de l'énigme 3. Aucun logo de marque réelle.
