# Chroniques — Conception de l'enquête 2 : « L'invention du tourbillon »

> Énigmes simplifiées depuis cette conception : voir [revision-enigmes.md](revision-enigmes.md).

**Statut : réalisée et jouable (13 décembre 2026) ; 5 lieux, 7 personnages, 9 énigmes, vérifiée par tests automatiques et captures iPhone. Reste à la faire jouer par un humain.** Données de jeu :
`src/features/chroniques/investigations/tourbillon/adventure.ts`. Les faits du §11 ont été vérifiés ; voir §13
pour les résultats et les écarts avec la proposition initiale.

Le moteur, la sauvegarde, le mérite, le carnet et l'interface sont ceux de la longitude
(`conception-longitude.md`, §2). Cette enquête n'ajoute que des données, des décors et des portraits.

---

## 1. Cadre et part de fiction

- **Moment choisi : Paris, messidor et thermidor an IX (fin juin à juillet 1801).** Le brevet du « régulateur
  à tourbillon » est délivré le 7 messidor an IX, soit le 26 juin 1801 (fait, dossier vérifié). Le joueur
  reste à cette époque ; ce qui précède (dépôt de décembre 1800) et ce qui suit (ventes de 1805 à 1823,
  Arnold n° 11 offert en 1808, Breguet n° 1176 vendue en 1809) arrive par des documents et l'épilogue.
- **Ce qui est inventé, et signalé comme tel :**
  - le joueur, enquêteur et connaisseur en horlogerie ;
  - le commanditaire, **Théodore Lemaire**, négociant rue du Mail (la rue est réelle, le personnage non) ;
  - son valet **Baptiste** ;
  - l'horloger **Jacob Siffert**, boutique sous les galeries du Palais-Royal ;
  - le **commis du bureau des brevets** ;
  - la montre de Lemaire, son carnet et toutes les données chiffrées marquées « données construites » ;
  - toutes les répliques.
- **Ce qui reste historique :** Breguet, son fils, Ferdinand Berthoud, le brevet et ses dates, le dessin du
  brevet, le principe du tourbillon et ses limites, les chiffres de production. Les rencontres avec les
  personnages historiques sont signalées « rencontre imaginée ».

## 2. L'intrigue

La montre de Théodore Lemaire **avance le jour et reste juste la nuit**. Elle lui a été vendue et réglée
par Jacob Siffert, au Palais-Royal. Lemaire est persuadé qu'on y touche : son valet, qui la remonte
chaque matin, ou Siffert lui-même, qui voudrait la lui faire réviser à prix d'or.

Il vous charge de trouver **le coupable**.

L'enquête innocente tout le monde et désigne un coupable inattendu : **la pesanteur**. La montre ne passe
pas ses journées dans la même position que ses nuits. Elle conduit chez Breguet, quai de l'Horloge,
au moment même où son brevet est délivré, puis chez Ferdinand Berthoud, qui fait remarquer qu'une horloge
marine n'a pas ce problème.

**Le secret révélé à la fin :** un balancier imparfaitement équilibré fait varier la marche selon la
position de la montre. Le tourbillon de Breguet ne supprime pas ce défaut ; il le fait **tourner** pour que
ses effets se compensent. C'est un remède élégant, rare et coûteux. Un bon équilibrage et un réglage debout
répondent au même problème pour la montre de Lemaire.

**Le rebondissement :** Siffert n'a rien saboté, mais il a menti par omission. Pressé, il règle ses montres
couchées sur l'établi, jamais debout. Présenter au bon moment l'indice « Réglée à plat » le fait avouer.

## 3. Lieux et enchaînement

```
Cabinet Lemaire ──► Palais-Royal (Siffert) ──► Atelier Breguet ──┬──► Bureau des brevets ──┐
   (ch. 1)              (ch. 2)                   (ch. 3)        └──► Berthoud ────────────┴──► Cabinet Lemaire
                                                                      ch. 4 : ordre libre              (ch. 5)
```

| # | Lieu | Accès | Ce qu'on y fait |
|---|---|---|---|
| 1 | **Cabinet de Théodore Lemaire, rue du Mail** (F) | départ | Commande ; carnet de marche ; Baptiste. Énigmes 1 et 2. |
| 2 | **Boutique de Jacob Siffert, galeries du Palais-Royal** (F ; le Palais-Royal marchand est réel) | énigme 1 | Siffert, son établi, ses montres réglées à plat. Énigme 3. |
| 3 | **Atelier Breguet, quai de l'Horloge, île de la Cité** (H ; numéro à vérifier) | énigme 3 | Breguet et son fils ; le principe. Énigmes 4 et 5. |
| 4 | **Bureau des brevets** (R ; emplacement à vérifier) | énigme 4 | Le dossier du brevet. Énigme 6. |
| 5 | **Cabinet de Ferdinand Berthoud** (R ; lieu à vérifier) | énigme 4 | L'horloge marine et sa suspension. Énigme 7. |
| 6 | **Retour au cabinet Lemaire** | énigmes 6 et 7 | Confrontation, énigme 8, rapport (énigme 9), épilogue. |

**Cohérence géographique.** Tous les lieux sont dans Paris et se rejoignent à pied ou en fiacre. La carte
est un plan de Paris à la manière des plans de la fin du XVIIIe siècle : la Seine, l'île de la Cité, le
Palais-Royal, la rue du Mail. Les lieux verrouillés sont grisés.

## 4. Personnages

| Personnage | Nature | Rôle | Personnalité | Ce qu'il révèle | Contradiction ou secret |
|---|---|---|---|---|---|
| **Théodore Lemaire** | inventé | Commanditaire, négociant | Soupçonneux, ponctuel jusqu'à la manie. | Son carnet de marche. | Il cherche un coupable plutôt qu'une cause. |
| **Baptiste** | inventé | Valet | Inquiet, scrupuleux. | Il remonte la montre chaque matin ; le dimanche, Monsieur la laisse dans le tiroir. | Soupçonné à tort. |
| **Jacob Siffert** | inventé | Horloger du Palais-Royal | Beau parleur, jaloux de Breguet. | Le réglage de la montre ; il traite le tourbillon de « tour de bateleur ». | Il règle ses montres à plat, et le cache. |
| **Abraham-Louis Breguet** (1747-1823) | historique | Inventeur du régulateur à tourbillon, 54 ans | Calme, précis. | Le principe du brevet : compenser les anomalies dues aux positions du centre de gravité (paraphrase de sa lettre au ministre, dossier vérifié). | Il ne promet pas que le tourbillon rende une montre parfaite. |
| **Antoine-Louis Breguet** (1776-1858) | historique | Son fils | Vif, pédagogue. | Le balourd montré sur un balancier d'atelier. | — |
| **Ferdinand Berthoud** (1727-1807) | historique | Horloger de la Marine | Grave, savant, attaché à ses propres méthodes. | Les horloges marines suspendues restent à plat. | — |
| **Le commis des brevets** | inventé | Gardien du dossier | Tatillon, fier de son calendrier républicain. | Dates de dépôt et de délivrance. | — |
| John Arnold (mort en 1799), le comte Potocki | historiques | Mentionnés seulement | — | — | — |

Les propos de Breguet, de son fils et de Berthoud sont imaginés, et restent dans les limites de ce que
documentent les sources ; le carnet l'indique (« propos imaginés, fondés sur… »).

## 5. Objets interactifs par lieu

`H` = fait historique, `R` = reconstitution plausible, `F` = fiction.

- **Cabinet Lemaire :** la montre de Lemaire (F) ; son carnet de marche (F, données construites) ; la table de
  nuit où elle repose à plat (F) ; le gilet et son gousset (R) ; un almanach de l'an IX (R) ; la fenêtre sur
  la rue du Mail (R).
- **Palais-Royal :** l'établi de Siffert, montres couchées sur des coussinets (F) ; une carte de réglage où
  ne figure qu'une position (F) → indice « Réglée à plat » ; les galeries et leurs boutiques (R) ; le canon
  de midi du Palais-Royal (H à vérifier, §9) avec une note sur le temps vrai et le temps moyen.
- **Atelier Breguet :** établis face aux fenêtres sur la Seine (R) ; un balancier d'étude avec une masselotte
  (R) ; le **dessin aquarellé du brevet** (H, image du domaine public déjà dans le projet) ; une montre de
  souscription (R) ; le registre de l'atelier (R).
- **Bureau des brevets :** le **dossier du brevet** (H, dates vérifiées) ; un calendrier républicain mural (R) ;
  la loi de 1791 sur les brevets, sans examen préalable (H à vérifier).
- **Cabinet Berthoud :** une horloge marine dans sa **suspension à la Cardan** (principe H ; objet R) ; ses
  traités sur les rayonnages (H : l'*Essai sur l'horlogerie*, 1763, déjà cité dans CLAUDE.md).
- **Aujourd'hui (cadre signalé comme anachronique) :** le chronomètre **Arnold n° 11** du British Museum et son
  inscription de 1808 (H, dossier vérifié).

## 6. Indices (extrait du carnet)

| Indice | Obtenu | Nature | Étiquettes (rapport) |
|---|---|---|---|
| Elle avance le jour, pas la nuit | Énigme 1 | F, données construites | symptôme |
| Le dimanche, dans le tiroir, elle ne gagne rien | Baptiste | F | innocence |
| Réglée à plat | Établi de Siffert, puis aveu | F | cause |
| À plat, le balourd est sans effet | Énigme 3 | principe H | cause |
| Le balourd fait varier la marche debout | Antoine-Louis Breguet | principe H | cause |
| La cage fait tourner le balourd | Énigme 4 | H | remède |
| Brevet : 26 décembre 1800 – 26 juin 1801 | Énigme 6 | H | histoire |
| L'horloge marine reste à plat | Énigme 7 | H (principe) | limite |
| Ce que le tourbillon ne corrige pas | Énigme 8 | principe | limite |
| Peu de tourbillons, et chers | Breguet, registre | H (35 vendus de 1805 à 1823, révélé à l'épilogue) | coût |

**Hypothèses du carnet :**
1. Qui dérègle la montre de Lemaire ?
2. Pourquoi seulement le jour ?
3. Que fait le tourbillon de Breguet ?
4. Une montre peut-elle s'en passer ?

## 7. Dialogues (extraits représentatifs)

**Théodore Lemaire, ouverture :**
> — Vingt secondes, monsieur ! Chaque jour que Dieu fait, et seulement le jour. La nuit, elle est sage comme
> une image.
> — On y touche, j'en suis certain. Mon valet la remonte, Siffert la règle. Trouvez lequel des deux.

**Baptiste, sujet « Le remontage » :**
> — Chaque matin à sept heures, monsieur, même le dimanche. Le dimanche, Monsieur ne sort pas : elle reste
> dans le tiroir du secrétaire.

**Jacob Siffert, après présentation de l'indice « Réglée à plat » :**
> — Bon… Sur l'établi, une montre couchée se règle en une matinée. Debout, il en faudrait trois.
> — Qui porte sa montre debout toute la nuit ? Personne. Le jour, c'est une autre affaire, je vous l'accorde.

**Abraham-Louis Breguet, sujet « Le brevet » :**
> — Un balancier n'est jamais parfaitement équilibré. Dans le gousset, ce petit défaut tire toujours du même
> côté.
> — Faites tourner tout l'échappement avec lui, et ce qui tirait d'un côté tirera bientôt de l'autre.

**Antoine-Louis Breguet, sujet « Le balourd » :**
> — Regardez ce balancier : j'ai collé un peu de cire sur la serge. À plat, il bat comme avant. Debout,
> écoutez : il a changé d'allure.

**Ferdinand Berthoud, sujet « Les horloges marines » :**
> — Une horloge marine voyage dans sa suspension : quoi que fasse le navire, elle reste couchée.
> — Votre problème est celui des montres de poche, monsieur, pas celui de la Marine.

## 8. Progression scénarisée

| Chapitre | Lieux | Ouverture |
|---|---|---|
| 1. La montre qui avançait le jour | Cabinet Lemaire | Énigmes 1 et 2 ; ouvre le Palais-Royal. |
| 2. Le Palais-Royal | Boutique Siffert | Énigme 3 ; ouvre l'atelier Breguet. |
| 3. Quai de l'Horloge | Atelier Breguet | Énigmes 4 et 5 ; ouvre les brevets et Berthoud. |
| 4. Deux avis | Brevets, Berthoud, dans l'ordre choisi | Énigmes 6 et 7. |
| 5. Le coupable | Cabinet Lemaire | Énigme 8, rapport (énigme 9), épilogue. |

**Épilogue historique (faits vérifiés du dossier) :**
- 35 tourbillons vendus de 1805 à 1823 ; 40 produits de 1796 à 1829 ;
- plus de la moitié ont une cage de quatre ou six minutes ;
- la Breguet n° 1176 vendue au comte Potocki en 1809 ;
- l'Arnold n° 11 offerte en 1808 au fils de John Arnold ;
- le karrusel de Bonniksen en 1892 ;
- dans une montre-bracelet, l'intérêt chronométrique du tourbillon est discuté.

---

## 9. Énigmes (solutions vérifiées)

« Données construites » : chiffres inventés pour l'exercice, signalés dans l'énoncé. Chaque énigme a trois
aides progressives.

### 1. Jour et nuit ★ (lecture de données, Cabinet Lemaire, données construites)
- **Énoncé.** Le carnet de Lemaire : chaque soir à 21 h et chaque matin à 9 h, il compare sa montre au
  régulateur de son cabinet. Sur quatre jours, elle gagne 10 s entre 9 h et 21 h, et 0 s entre 21 h et 9 h.
  Le jour, elle est debout dans le gousset ; la nuit, couchée sur la table. Quelle serait sa marche si elle
  restait debout vingt-quatre heures ?
- **Solution : +20 s par jour.** 10 s en 12 h, soit 20 s en 24 h.
- **Aides :** 1. Isolez les heures où la montre est debout. 2. 12 h, c'est la moitié d'un jour.
  3. Doublez le gain de la journée.

### 2. Le dimanche de Baptiste ★★ (déduction, Cabinet Lemaire, données construites)
- **Énoncé.** Lemaire accuse son valet. Choisissez les **deux** pièces du carnet qui l'innocentent.
- **Options :** « Baptiste remonte la montre chaque matin » ; « le dimanche, la montre reste dans le tiroir et ne
  gagne rien » ; « les autres jours, elle gagne 10 s pendant que Monsieur la porte » ; « la montre a été achetée
  chez Siffert » ; « Monsieur se couche à 21 h ».
- **Solution :** « le dimanche… ne gagne rien » et « les autres jours… pendant que Monsieur la porte ». Le
  remontage est le même tous les jours, le dimanche compris ; seul change la façon dont la montre est tenue.
- **Aides :** 1. Que fait Baptiste le dimanche ? 2. Qu'est-ce qui change le dimanche ? 3. Comparez le
  dimanche aux autres jours.

### 3. Couronne en haut ★ (mécanique, Palais-Royal)
- **Énoncé.** Dans quelle position un balourd du balancier n'a-t-il aucun effet sur la marche ?
- **Solution : à plat, cadran en haut ou en bas.** L'axe du balancier est alors vertical : la pesanteur
  n'exerce aucun couple sur un centre de gravité décentré (dossier vérifié).
- **Effet :** ouvre le sujet « Réglée à plat » avec Siffert.
- **Aides :** 1. Où repose la montre la nuit ? 2. Le poids d'un balourd tire vers le bas. 3. Que devient ce
  poids quand l'axe du balancier est lui-même vertical ?

### 4. La cage qui tourne ★★ (calcul, Atelier Breguet, données construites, modèle simplifié)
- **Énoncé.** Antoine-Louis Breguet mesure un balancier alourdi dans les quatre positions debout :
  couronne en haut +8 s/j, couronne à droite +2 s/j, couronne en bas −8 s/j, couronne à gauche −2 s/j. Seul
  le balourd est pris en compte. Si une cage fait passer l'échappement par toutes ces orientations, à vitesse
  régulière, quelle est la marche moyenne ?
- **Solution : 0 s/j.** (8 + 2 − 8 − 2) / 4 = 0 : l'avance d'une orientation compense le retard de
  l'orientation opposée.
- **Explication.** C'est le principe du brevet. Le modèle ignore volontairement les autres causes de variation.
- **Aides :** 1. La cage passe autant de temps dans chaque orientation. 2. Faites la moyenne. 3. Regardez les
  orientations opposées deux à deux.

### 5. Six minutes ★ (déduction, Atelier Breguet)
- **Énoncé.** Le brevet décrit une cage qui tourne en une minute. Une cage de six minutes compense-t-elle aussi
  le balourd ?
- **Solution : oui.** La compensation se fait sur chaque tour complet, quelle qu'en soit la durée, tant que la
  montre garde la même position (dossier vérifié). Breguet en vendra d'ailleurs (épilogue).
- **Aides :** 1. Sur quoi se fait la moyenne ? 2. Un tour reste un tour. 3. Que change la durée du tour ?

### 6. Messidor an IX ★★ (calcul de calendrier, Bureau des brevets)
- **Énoncé.** Le dossier porte : dépôt le **5 nivôse an IX**, délivrance le **7 messidor an IX**. Les mois
  républicains ont tous 30 jours, et l'ordre est : nivôse, pluviôse, ventôse, germinal, floréal, prairial,
  messidor. Combien de jours séparent le dépôt de la délivrance ?
- **Solution : 182 jours.** 25 jours pour finir nivôse, 5 × 30 = 150 pour pluviôse à prairial, puis 7 :
  25 + 150 + 7 = 182.
- **Vérification.** 5 nivôse an IX = 26 décembre 1800 et 7 messidor an IX = 26 juin 1801 (l'an IX commence le
  23 septembre 1800) ; du 26 décembre 1800 au 26 juin 1801 : 5 + 31 + 28 + 31 + 30 + 31 + 26 = 182 jours.
- **Aides :** 1. Comptez d'abord ce qui reste de nivôse. 2. Combien de mois entiers entre nivôse et messidor ?
  3. 25 + 150 + 7.

### 7. La suspension ★★ (déduction, Cabinet Berthoud)
- **Énoncé.** Pourquoi les horloges marines de Berthoud n'ont-elles pas besoin d'un tourbillon ?
- **Solution :** suspendues à la Cardan, elles restent à plat quels que soient les mouvements du navire ; le
  balourd n'a pas d'effet à plat (lien avec l'énigme 3).
- **Aides :** 1. Comment l'horloge est-elle posée dans le navire ? 2. Que fait la suspension quand le navire
  roule ? 3. Souvenez-vous de la position où le balourd ne compte pas.

### 8. Ce que la cage ne corrige pas ★★★ (déduction, Cabinet Lemaire)
- **Énoncé.** Siffert soutient que le tourbillon rend une montre parfaite. Parmi ces causes de variation,
  désignez les **trois** que la rotation de la cage ne compense pas.
- **Options :** le balourd quand la montre est debout ; l'écart entre la marche à plat et la marche debout ;
  l'effet de la température sur le spiral ; un spiral mal centré dans une position verticale donnée ; une
  montre qui s'arrête faute d'être remontée.
- **Solution :** l'écart à plat / debout (la cage ne tourne que dans le plan du mouvement), la température,
  l'arrêt faute de remontage. Le balourd et les défauts liés à une orientation verticale sont moyennés par
  la rotation.
- **Explication.** C'est la limite que l'énoncé de CLAUDE.md demande d'introduire : le tourbillon traite un
  problème précis, celui de la montre portée debout.
- **Aides :** 1. Dans quel plan tourne la cage ? 2. Une rotation peut-elle changer la température ? 3. À plat,
  tourner la cage change-t-il quoi que ce soit ?

### 9. Le coupable ★★★ (présentation de preuves, Cabinet Lemaire)
- **Énoncé.** Présentez à Lemaire votre conclusion et trois preuves du carnet.
- **Conclusions :**
  - *Juste* : « Personne n'a touché la montre. Debout, le balourd du balancier la fait avancer ; Siffert ne l'a
    réglée qu'à plat. Il faut l'équilibrer et la régler debout. Un tourbillon traiterait le même défaut, mais
    il est rare et coûteux. » Étiquettes exigées : innocence, cause, remède.
  - *Partielle* : « Achetez un tourbillon de Breguet. » (le remède existe, mais la cause n'est pas établie)
  - *Erronée* : « Baptiste dérègle la montre. »
- **Aides :** 1. Qui avez-vous innocenté, et comment ? 2. Pourquoi seulement le jour ? 3. Quel remède simple
  répond au même défaut que le tourbillon ?

---

## 10. Direction artistique

- **Identité :** Paris du Consulat, lumineux et froid, nettement distinct de la Londres chaude de 1772.
  Lavis gris-bleu et ivoire, rehauts d'or et de bronze doré, à la manière des dessins d'architecture de
  l'époque. Lignes néo-classiques : pilastres, frises, mobilier Directoire en acajou clair.
- **Atelier Breguet :** grandes fenêtres au nord sur la Seine (le quai de l'Horloge borde le nord de l'île de la
  Cité), lumière égale, rangées d'établis, tours de la Conciergerie toutes proches.
- **Palais-Royal :** arcades, vitrines, foule ; boutique étroite et encombrée.
- **Cabinet Lemaire :** bourgeois, ordonné, régulateur de cabinet, secrétaire à abattant.
- **Bureau des brevets :** cartons verts, registres, calendrier républicain.
- **Cabinet Berthoud :** instruments de marine, horloge suspendue, traités reliés.
- **Personnages :** mode du Consulat, silhouettes caricaturales comme à Wapping (redingote, gilet, cravate
  haute, bonnet ou chapeau-claque).
- **Animations sobres :** balancier qui bat, cage de tourbillon qui tourne dans la vitrine, reflets de la Seine.

## 11. Faits à vérifier avant intégration

1. Numéro de l'atelier Breguet quai de l'Horloge en 1801.
2. Apprentissage d'Antoine-Louis Breguet chez John Arnold à Londres : dates.
3. Fonction de Ferdinand Berthoud en 1801 (Bureau des longitudes, Institut) et son lieu de résidence.
4. Emplacement du bureau chargé des brevets en 1801, et régime de la loi de 1791 (absence d'examen préalable).
5. Canon de midi du Palais-Royal (date d'installation) et adoption du temps moyen à Paris (1816 ?).
6. Date de la transformation de l'Arnold n° 11 par Breguet, si elle doit être évoquée avant 1808.
7. Usage de la suspension à la Cardan dans les horloges marines de Berthoud.
8. Le premier tourbillon achevé avant ou après le brevet (le registre compte des tourbillons dès 1796).

## 12. Évolutions du moteur nécessaires

Aucune : les types d'énigmes (numérique, sélection, preuves) et les présentations d'indices existent déjà.

## 13. Résultats de la vérification (décembre 2026) et choix de réalisation

| # | Question | Résultat | Choix dans le jeu |
|---|---|---|---|
| 1 | Numéro de l'atelier quai de l'Horloge | Présence en 1801 établie (installé depuis 1775, exil de 1793 à 1795) ; numéro divergent selon les sources (39 aujourd'hui, 51 cité ailleurs). | « Quai de l'Horloge », sans numéro. |
| 2 | Antoine-Louis chez Arnold | Séjour en Angleterre mentionné, dates non établies. | Non évoqué. |
| 3 | Berthoud en 1801 | Horloger mécanicien de la Marine (depuis 1770), membre de l'Institut (1795) ; mort à Groslay en 1807. Appartenance au Bureau des longitudes non établie ; résidence en 1801 non établie. | Fonctions établies seulement ; cabinet présenté comme reconstitution sans lieu. |
| 4 | Bureau des brevets | Dépôt sous pli cacheté au secrétariat de la préfecture de la Seine, lettre au ministre de l'Intérieur (maison Breguet) ; délivrance sans examen préalable (loi de 1791). Localisation d'un « bureau » en 1801 non établie. | Lieu présenté comme reconstitution, sans adresse ; faits du dépôt dans la description. |
| 5 | Canon du Palais-Royal ; temps moyen | Canon installé en 1786 (sources de vulgarisation concordantes) ; date du passage au temps moyen à Paris discutée (1816 ou 1826). | Non utilisés comme faits ; la pendule de Siffert est réglée « au signal que donne le soleil ». |
| 6 | Dates du brevet ; Arnold n° 11 | Délivrance le 7 messidor an IX (26 juin 1801), pour dix ans : établi. Dépôt : 26 décembre 1800 (maison Breguet) ou 24 décembre (autre source). Date du montage du tourbillon sur l'Arnold n° 11 non établie. | Énigme 6 sur le 5 nivôse (26 décembre), avec une note signalant l'autre date. L'Arnold n° 11 n'apparaît qu'à l'épilogue (inscription de 1808). |
| 7 | Suspension à la Cardan chez Berthoud | Établie au moins pour l'horloge marine n° 12 (1774, MIH, La Chaux-de-Fonds). | Principe présenté de façon générale ; l'horloge du décor est une reconstitution. |
| 8 | Tourbillon avant le brevet | Le n° 282, premier tourbillon connu, commencé en 1796, achevé vers 1800, resté dans la maison jusqu'en 1832. 40 tourbillons produits de 1796 à 1829 ; 35 vendus de 1805 à 1823. | Note au registre de l'atelier ; chiffres à l'épilogue. |

Sources lues : pages de la maison Breguet (brevet, *Quai de l'Horloge* n° 10, « The tourbillons of the inventor »,
« Marine chronometry and maritime navigation »), Dictionnaire historique de la Suisse (Breguet, Berthoud), IMCCE
(fondateurs du Bureau des longitudes), collection du MIH (horloge marine n° 12), notice du British Museum
relayée par Google Arts & Culture.

**Écart avec la proposition :** Lemaire annonçait « vingt secondes » par jour, alors que son carnet donne 10 s
de jour et rien la nuit : il dit désormais « dix secondes ». Les 20 s/j restent la réponse de l'énigme 1
(marche si la montre restait debout vingt-quatre heures).
