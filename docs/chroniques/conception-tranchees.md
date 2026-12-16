# Chroniques — Conception de l'enquête 3 : « Le temps des tranchées »

> Énigmes simplifiées depuis cette conception : voir [revision-enigmes.md](revision-enigmes.md).

**Statut : réalisée et jouable (13 décembre 2026) ; 5 lieux, 6 personnages, 9 énigmes, vérifiée par tests automatiques et captures iPhone. Reste à la faire jouer par un humain.** Données de jeu :
`src/features/chroniques/investigations/tranchees/adventure.ts`. Les faits du §11 ont été vérifiés ; voir §13
pour les résultats et les écarts avec la proposition ci-dessous. Moteur et interface : ceux de la longitude.

---

## 1. Cadre, ton et part de fiction

- **Moment choisi : Amiens et l'arrière-front de la Somme, du 12 au 30 juin 1916.** Les troupes britanniques
  préparent l'offensive qui commencera le 1er juillet 1916 à 7 h 30. Le joueur ne vit **pas** l'attaque :
  l'enquête s'arrête la veille, et l'épilogue rapporte sobrement les faits.
- **Ton.** CLAUDE.md demande sérieux et exactitude. L'enquête porte sur un problème réel de l'époque, mettre
  des centaines d'hommes d'accord sur une heure, et sur l'objet qui s'impose alors, la montre-bracelet. Pas
  de combat joué, pas de blessé mis en scène pour l'effet, pas d'humour aux dépens des soldats. Les
  personnages restent caricaturés avec retenue, dans un style plus sobre que celui des autres enquêtes.
- **Ce qui est inventé, et signalé comme tel :**
  - le joueur, horloger de l'atelier Dufresne à Amiens, trop âgé pour être mobilisé ;
  - **Germaine Dufresne**, horlogère, dont le mari est au front ;
  - le **sous-lieutenant Edward Hale** et son bataillon (aucun régiment réel n'est nommé) ;
  - le **sergent-major Albert Pike**, le **caporal transmetteur Owen Davies**, l'**infirmière Margaret Laing**,
    le **chef de gare Roussel** ;
  - l'incident de la répétition, les montres et leurs marches (« données construites ») ;
  - toutes les répliques.
- **Ce qui reste historique :** les dates des heures d'été, l'heure légale française, la date et l'heure de
  l'attaque, les mines, les pertes, les montres de tranchée, les wristlets achetés par les officiers. Aucun
  personnage historique n'est rencontré ; Haig ou Rawlinson ne sont que mentionnés.

## 2. L'intrigue

Le 20 juin, lors d'une répétition de l'attaque sur un terrain balisé à l'arrière, deux compagnies du
bataillon de Hale sont parties **à trois minutes d'écart**. Trois minutes, c'est assez pour se retrouver
sous son propre barrage, ou pour le perdre. Le commandant exige une explication avant l'attaque.

Hale, qui a fait réparer sa montre chez Mme Dufresne, demande à l'atelier de trouver **pourquoi les montres
ne disaient pas la même heure**.

L'enquête écarte une fausse piste spectaculaire, l'heure d'été, et révèle deux causes ordinaires :
- les compagnies ont été réglées sur **deux références différentes**, à des jours différents ;
- leurs montres n'ont **pas la même marche**.

**Ce que le joueur comprend à la fin :** une heure commune ne se décrète pas, elle se **distribue** à partir
d'une seule référence, au plus près de l'heure H, et chaque montre a une marche qu'il faut connaître. Il
comprend aussi pourquoi la montre a quitté la poche pour le poignet.

## 3. Lieux et enchaînement

```
Atelier Dufresne ──► Gare d'Amiens ──┬──► Cantonnement, près d'Albert ──┐
     (ch. 1)            (ch. 2)      └──► Poste de secours ─────────────┴──► Poste de commandement ──► Boyau, 30 juin
                                          ch. 3 : ordre libre                    (ch. 4)                   (ch. 5)
```

| # | Lieu | Accès | Ce qu'on y fait |
|---|---|---|---|
| 1 | **Atelier Dufresne, Amiens** (F) | départ | Hale, sa montre, l'établi. Énigmes 1 et 2. |
| 2 | **Gare d'Amiens** (R) | énigme 2 | Horloge de la gare, affiche de l'heure d'été, chef de gare. Énigme 3. |
| 3 | **Cantonnement près d'Albert** (R) | énigme 3 | Terrain de répétition balisé, sergent-major Pike. Énigme 4. |
| 4 | **Poste de secours de l'arrière** (R) | énigme 3 | Infirmière Laing et sa montre vérifiée chaque jour. Énigme 5. |
| 5 | **Poste de commandement du bataillon** (R) | énigmes 4 et 5 | Téléphone, cartes, caporal Davies. Énigmes 6 et 7. |
| 6 | **Boyau de communication, soir du 30 juin** (R) | énigme 7 | Synchronisation finale, rapport (énigme 8), épilogue. |

**Cohérence géographique.** Amiens est la grande base arrière ; Albert est à une trentaine de kilomètres
au nord-est, par la route ou le train. La carte est une carte d'état-major sobre de la vallée de la Somme
et de l'Ancre ; la ligne de front y figure sans détail tactique inventé.

## 4. Personnages

| Personnage | Nature | Rôle | Personnalité | Ce qu'il révèle | Contradiction ou secret |
|---|---|---|---|---|---|
| **Germaine Dufresne** | inventé | Horlogère, patronne de l'atelier | Ferme, méthodique, inquiète pour son mari. | Les montres que les officiers font transformer : anses soudées, cadrans au radium. | — |
| **Sous-lieutenant Edward Hale** | inventé | Commanditaire, 20 ans | Consciencieux, nerveux, parle un français scolaire. | La répétition ; sa montre-bracelet réglée à Londres. | Il croit que sa montre est la seule fiable. |
| **Sergent-major Albert Pike** | inventé | Vétéran | Bourru, attaché à sa montre de poche. | Il a réglé la compagnie B sur sa montre, le soir du 17. | Il ne dit pas d'où venait son heure : de la gare d'Amiens. |
| **Caporal Owen Davies** | inventé | Transmetteur au téléphone | Précis, discret. | L'heure transmise par la brigade ; elle a servi à la compagnie A. | — |
| **Margaret Laing** | inventée | Infirmière | Calme, observatrice. | Elle vérifie chaque jour sa montre ; elle a noté l'avance de celle de Hale lors d'une visite. | — |
| **M. Roussel** | inventé | Chef de gare d'Amiens | Formaliste, fier de ses horloges. | L'heure légale, le passage à l'heure d'été du 14 juin. | — |

## 5. Objets interactifs par lieu

- **Atelier Dufresne :** montres de poche en attente de transformation, anses en fil à souder (R) ; une
  montre de tranchée à grille (H, photographie du dossier) ; la publicité « Campaign Watch » de 1915 (H,
  dossier) ; le registre des réparations (F) ; une lettre du mari de Germaine (F, sans pathos).
- **Gare d'Amiens :** l'horloge du hall (R) ; l'**affiche du passage à l'heure d'été** (texte du décret : H à
  vérifier) ; un horaire militaire (R) ; un train de troupes à quai (R).
- **Cantonnement :** le terrain balisé de rubans (R ; pratique des répétitions : H à vérifier) ; le carnet de
  Pike (F) ; sa montre de poche (F).
- **Poste de secours :** la montre de l'infirmière, épinglée à l'envers sur la blouse (R) ; son cahier de
  visites (F, données construites).
- **Poste de commandement :** le téléphone de campagne (R) ; le cahier des messages, heure reçue de la brigade
  (F, données construites) ; la carte de l'Ancre (R) ; la fiche de synchronisation des compagnies (F).
- **Boyau, 30 juin :** caillebotis, parapet de sacs de terre (R) ; les officiers qui comparent leurs montres
  (R) ; le frontispice du manuel *Signalling* de 1918 (H, dossier, présenté dans le carnet comme document
  postérieur).

## 6. Indices (extrait du carnet)

| Indice | Obtenu | Nature | Étiquettes (rapport) |
|---|---|---|---|
| Trois minutes d'écart à la répétition | Hale | F | symptôme |
| L'heure d'été n'explique pas trois minutes | Énigme 3 | calcul ; dates H à vérifier | fausse piste |
| Compagnie A : heure du téléphone, le 15 | Davies | F | référence |
| Compagnie B : heure de la gare, le 17, via Pike | Aveu de Pike | F | référence |
| La montre de Hale gagne 24 s par jour | Énigme 5 | F, données construites | marche |
| Les montres de B perdent 20 s par jour | Carnet de Pike | F, données construites | marche |
| Anatomie d'une montre de tranchée | Énigme 2 | H | poignet |
| La grille protège le verre | Énigme 1 | H | poignet |
| Une seule référence, au dernier moment | Énigme 7 | principe | procédure |

**Hypothèses du carnet :**
1. Pourquoi les compagnies sont-elles parties à trois minutes d'écart ?
2. L'heure d'été y est-elle pour quelque chose ?
3. Quelle montre croire ?
4. Comment mettre tout un bataillon à la même heure ?

## 7. Dialogues (extraits représentatifs)

**Edward Hale, ouverture :**
> — A Company est partie à l'heure. B Company aussi, d'après B Company. Trois minutes entre les deux.
> — Le commandant veut savoir quelle montre ment. Avant le grand jour, vous comprenez.

**Albert Pike, sujet « Ma montre » :**
> — Trente ans qu'elle me suit, et pas une fois en retard. Ces bracelets de dame, ça se dérègle au premier
> coup de pelle.

**Albert Pike, après présentation de l'indice « L'heure de la gare » :**
> — … J'étais à Amiens le 17 pour le ravitaillement. Je l'ai mise à l'horloge de la gare, et j'ai réglé B
> Company dessus le soir même. Une horloge de gare, ça ne se trompe pas, si ?

**Owen Davies, sujet « L'heure de la brigade » :**
> — La brigade nous passe l'heure au téléphone. On la donne aux officiers de compagnie, chacun sa montre à la
> main. A Company l'a prise le 15. B Company n'était pas là.

**Margaret Laing, sujet « La montre du lieutenant » :**
> — Je compare la mienne chaque matin à l'heure du poste. La sienne avait dix secondes d'avance le 16, et
> près d'une minute le 18. Je le lui ai dit. Il a ri.

**M. Roussel, sujet « L'heure d'été » :**
> — Le 14 juin à vingt-trois heures, nous avons avancé toutes les horloges d'une heure. Les Anglais l'avaient
> fait chez eux trois semaines plus tôt.

## 8. Progression scénarisée

| Chapitre | Lieux | Ouverture |
|---|---|---|
| 1. Trois minutes | Atelier Dufresne | Énigmes 1 et 2 ; ouvre la gare. |
| 2. L'heure de la gare | Gare d'Amiens | Énigme 3 ; ouvre le cantonnement et le poste de secours. |
| 3. Deux compagnies | Cantonnement, poste de secours, dans l'ordre choisi | Énigmes 4 et 5. |
| 4. L'heure de la brigade | Poste de commandement | Énigmes 6 et 7. |
| 5. La veille | Boyau, 30 juin | Rapport (énigme 8), épilogue. |

**Épilogue historique (sobre) :**
- 1er juillet 1916 : l'infanterie britannique sort des tranchées à 7 h 30 ; la mine de Hawthorn Ridge a sauté à
  7 h 20, celle de La Boisselle (Lochnagar) à 7 h 28 ;
- ce premier jour coûte à l'armée britannique environ 57 470 hommes, dont 19 240 tués : le jour le plus meurtrier
  de son histoire ;
- les montres-bracelets gardées par les démobilisés et la bascule des ventes vers 1930 (dossier vérifié).

L'épilogue ne dit rien du sort du bataillon fictif de Hale : il n'est pas question de dramatiser une
fiction sur le fond d'un événement réel.

---

## 9. Énigmes (solutions vérifiées)

### 1. La grille ★ (déduction, Atelier Dufresne)
- **Énoncé.** Une montre de tranchée porte une grille ajourée devant le verre. Que protège-t-elle réellement ?
- **Solution : le verre, contre les chocs ordinaires.** Une grille légère ne peut arrêter un éclat ; le nom de
  « shrapnel guard » date sans doute de l'après-guerre (dossier vérifié).
- **Aides :** 1. Pesez la grille dans votre main. 2. Qu'est-ce qui casse le plus souvent sur une montre ?
  3. On l'appelait alors « mesh guard » ou « watch protector ».

### 2. Une montre pour le poignet ★ (observation, Atelier Dufresne)
- **Énoncé.** Sur l'établi, désignez les **trois** transformations qui font d'une petite montre de poche une
  montre de tranchée.
- **Options :** anses en fil soudées ; cadran et aiguilles au radium ; grille devant le verre ; remontage
  automatique ; boîtier en acier inoxydable ; verre saphir.
- **Solution :** anses en fil, cadran luminescent, grille. Le remontage automatique, l'acier inoxydable et le
  saphir appartiennent à des époques ultérieures (dossier vérifié pour les trois premières).
- **Aides :** 1. Comment l'attacher au poignet ? 2. Comment la lire la nuit ? 3. Comment protéger le verre ?

### 3. Une heure d'écart ★★ (calcul, Gare d'Amiens ; dates à vérifier)
- **Énoncé.** Hale a réglé sa montre à Londres le 10 juin, à l'heure d'été britannique (en vigueur depuis le
  21 mai). La France passe à l'heure d'été le 14 juin à 23 h. Le 13 juin, sa montre indique 15 h. Quelle heure
  marque l'horloge de la gare ? Et la répétition du 20 juin peut-elle s'expliquer ainsi ?
- **Solution : 14 h ; non.** Avant le 14 juin, l'heure britannique d'été a une heure d'avance sur l'heure
  légale française. Après le 14 juin, les deux concordent. L'écart d'une répétition tenue le 20 serait de toute
  façon d'une heure, pas de trois minutes.
- **Aides :** 1. Qui a avancé ses horloges, et quand ? 2. Le 13, la France n'a pas encore changé. 3. Trois
  minutes, est-ce une heure ?

### 4. Qui a donné l'heure ? ★★ (confrontation de témoignages, Cantonnement)
- **Énoncé.** Choisissez les **deux** pièces qui montrent que les compagnies n'ont pas été réglées sur la même
  référence.
- **Options :** le cahier de Davies (A réglée le 15 sur l'heure de la brigade) ; l'aveu de Pike (B réglée le
  17 sur la gare) ; la montre de Pike, juste à la seconde ce matin ; l'affiche de l'heure d'été ; la publicité
  Campaign Watch.
- **Solution :** le cahier de Davies et l'aveu de Pike.
- **Aides :** 1. D'où venait l'heure de A ? 2. D'où venait l'heure de B ? 3. Même jour, même source ?

### 5. La montre du lieutenant ★★ (calcul, Poste de secours, données construites)
- **Énoncé.** Le cahier de l'infirmière : le 16 à 8 h, la montre de Hale avance de 10 s sur l'heure du poste ;
  le 18 à 8 h, de 58 s. Quelle est sa marche ?
- **Solution : +24 s par jour.** (58 − 10) / 2 = 24.
- **Aides :** 1. Combien de jours entre les deux relevés ? 2. Quel gain sur ces jours ? 3. Divisez.

### 6. Trois minutes ★★★ (calcul, Poste de commandement, données construites)
- **Énoncé.** Pour simplifier, on retient une montre par compagnie : celle de Hale pour A, mise à l'heure le
  15 et qui gagne 24 s par jour ; celle de l'officier de B, mise à l'heure le 17 et qui perd 20 s par jour. Les
  deux références concordaient, et les deux réglages ont été faits à la même heure de la journée que le
  départ. Quel écart entre A et B au départ de la répétition, le 20 ?
- **Solution : 3 minutes.** A : 5 jours × 24 = +120 s ; B : 3 jours × 20 = −60 s ; écart 180 s.
- **Aides :** 1. Calculez chaque compagnie séparément. 2. Une avance et un retard s'additionnent. 3. 120 + 60.

### 7. L'heure H ★★ (ordonnancement, Poste de commandement)
- **Énoncé.** Remettez dans l'ordre la procédure qui met tout le bataillon à la même heure.
- **Étapes :** recevoir l'heure de la brigade au téléphone ; régler la montre de référence du bataillon ;
  réunir les officiers de compagnie, montres en main ; les régler ensemble au même signal ; refaire la même
  opération le plus près possible de l'heure H.
- **Solution :** dans l'ordre donné. Une référence unique, distribuée d'un coup, renouvelée au dernier moment
  pour que la marche des montres n'ait pas le temps de creuser l'écart (principe, déduit des énigmes 4 à 6).
- **Aides :** 1. D'où doit venir l'heure ? 2. Pourquoi tous ensemble ? 3. Pourquoi recommencer ?

### 8. Le rapport ★★★ (présentation de preuves, Boyau, 30 juin)
- **Énoncé.** Présentez à Hale votre conclusion et trois preuves du carnet.
- **Conclusions :**
  - *Juste* : « Aucune montre ne ment plus que les autres : A et B ont été réglées sur deux références à des
    jours différents, et leurs marches diffèrent. Il faut une seule heure, distribuée à tous au dernier
    moment. » Étiquettes exigées : référence, marche, procédure.
  - *Partielle* : « La montre-bracelet de Hale avance : changez-la. » (exact, mais insuffisant)
  - *Erronée* : « L'heure d'été a décalé B Company. »
- **Aides :** 1. Combien de références différentes ? 2. Que font les montres entre deux réglages ? 3. Quelle
  procédure supprime les deux causes ?

---

## 10. Direction artistique

- **Identité :** sobre et désaturée, nettement distincte des autres enquêtes. Lavis sépia et crayon, à la
  manière des croquis d'artistes de guerre ; palette kaki, gris de boue, bleu-gris de ciel couvert, papier de
  formulaire. Documents dactylographiés et tamponnés pour les pièces du carnet.
- **Atelier Dufresne :** petit atelier de ville, vitrine protégée de bandes de papier, lampe à pétrole.
- **Gare d'Amiens :** verrière, horloge, affiches officielles, foule en kaki et bleu horizon.
- **Cantonnement :** tentes, rubans au sol, chevaux, peupliers de la Somme.
- **Poste de secours :** tentes marquées de la croix rouge, propreté sévère, sans blessé montré.
- **Poste de commandement :** abri étayé, téléphone, cartes, lampe tempête.
- **Boyau :** crépuscule, caillebotis, visages éclairés par les cadrans au radium.
- **Animations :** très rares. Aiguilles des montres, fumée lointaine, aucun effet spectaculaire.

## 11. Faits à vérifier avant intégration

1. Date et heure du passage de la France à l'heure d'été en 1916 (14 juin, 23 h ?).
2. Heure suivie par le corps expéditionnaire britannique en France entre le 21 mai et le 14 juin 1916.
3. Pratique des répétitions d'attaque sur terrain balisé avant le 1er juillet 1916.
4. Transmission de l'heure par téléphone de la brigade aux bataillons, et origine de cette heure.
5. Heures des mines de Hawthorn Ridge (7 h 20) et de La Boisselle (7 h 28).
6. Chiffres des pertes du 1er juillet 1916 (57 470, dont 19 240 tués).
7. Amiens comme base arrière britannique en juin 1916, et distance Amiens–Albert.
8. Usage des montres d'infirmière portées épinglées à l'envers à cette époque.

## 12. Évolutions du moteur nécessaires

Aucune. Le registre plus sobre se règle dans les décors et le CSS de l'enquête.

## 13. Vérification (13 décembre 2026) et choix de réalisation

**Faits du §11 :**

1. **Confirmé.** La France passe à l'heure d'été le 14 juin 1916 à 23 h. Le Royaume-Uni avait avancé ses horloges le 21 mai, après la loi votée le 17 mai.
2. **Confirmé.** L'ordre G.R.O. 2334 du 14 juin 1916 fait adopter aux armées britanniques en France l'heure fixée par le décret français : « at 11:00 p.m. on the 14 June 1916, the time will be advanced sixty minutes » (Western Front Association, D. Tattersfield, 2020).
3. **Partiellement confirmé.** Des tranchées d'exercice étaient creusées pour l'entraînement, parfois pour répéter une opération précise (Historic England). Le « terrain balisé de rubans » n'a pas été trouvé dans les sources : il est remplacé par des tranchées d'exercice.
4. **Non documenté pour le 1er juillet 1916.** Des ordres de 1917, cités sur un forum, décrivent l'heure prise au quartier général de brigade. La procédure de l'énigme 8 est donc présentée comme une reconstitution déduite du principe, et non comme un ordre réel.
5. **Confirmé.** Hawthorn Ridge saute à 7 h 20 ; les autres mines, dont Lochnagar, à 7 h 28 ; l'heure H est 7 h 30.
6. **Confirmé.** 57 470 pertes britanniques, dont 19 240 tués (Wikipédia, « First day on the Somme »).
7. **Distance non retenue.** Albert est sur la route principale et la voie ferrée directe d'Amiens (guide Michelin des champs de bataille, *The Somme, Volume 1*, Projet Gutenberg). Aucune distance chiffrée n'est donnée dans le jeu.
8. **Usage non retenu.** L'origine de la montre d'infirmière épinglée à l'envers n'est pas documentée pour 1916. L'infirmière porte une montre-bracelet ; l'Australian War Memorial conserve celle d'une infirmière, datée d'environ 1918.

**Fait ajouté :** selon la loi du 9 mars 1911, l'heure légale française est le temps moyen de Paris retardé de 9 min 21 s, c'est-à-dire l'heure de Greenwich. Avant le 21 mai 1916, Londres et Amiens marquaient donc la même heure.

**Écarts avec la proposition :**

- **Cinq lieux au lieu de six.** Le boyau du 30 juin est supprimé : l'enquête ne se déroule pas à la veille de l'attaque, et la conclusion est remise à Hale dans l'atelier. Ce choix est plus sobre, et il évite qu'un même personnage soit présent dans deux lieux.
- **Neuf énigmes.** La nouvelle énigme 4, « Le rapport de l'observateur », est une déduction sur les heures de départ constatées : 8 h 58 et 9 h 01. Elle confirme indépendamment le calcul de l'énigme 7. La confrontation des références devient l'énigme 6, au poste de commandement, puisque l'heure de la brigade s'y apprend.
- **Données construites, recalculées pour concorder :**

  | Relevé | Valeur |
  |---|---|
  | Réglage de A | le 15 à 9 h |
  | Réglage de B | le 17 à 9 h, sur la montre de Pike mise à l'heure de la gare le 16 au soir |
  | Hale (cahier de l'infirmière) | +48 s le 17, +96 s le 19, donc +24 s/j |
  | Capitaine de B (carnet de Pike) | −20 s le 18, −40 s le 19, donc −20 s/j |
  | Écart le 20 à 9 h | 120 s + 60 s = 180 s, ce qu'a constaté l'observateur |

  Le test `tranchees.test.ts` vérifie ces calculs.
- **Hale a remis sa montre à l'heure le 15.** C'est cohérent avec le cahier de Davies, et l'heure d'été reste une fausse piste.
- **Vitrine.** Les bandes de papier collées sur la vitrine sont retirées : cette pratique est surtout attestée plus tard, et rien n'indique qu'Amiens en ait eu besoin en juin 1916.
