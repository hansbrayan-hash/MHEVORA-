# Journal de la mission « Professeur de mathématiques MHÉVORA »

Mission confiée le 21 décembre 2026 (parties I à XVII). Ce journal suit la mission phase par phase. Le journal général
(`docs/JOURNAL.md`) garde une entrée par étape importante.

Vocabulaire employé partout : **rédigé** (le texte existe), **testé** (des tests automatiques le vérifient),
**intégré** (un écran l'utilise), **relu scientifiquement** (un enseignant l'a validé), **utilisable** (un élève peut s'en
servir dans l'application). Aucun contenu de cette mission n'est encore relu par un enseignant.

Sauvegarde faite avant la mission : `/home/user/sauvegardes-mhevora/mhevora-avant-mission-maths-2026-12-21T12-47-28Z.tar.gz`
(SHA-256 `c9c0d21c0cbebaf869a4de6a95090e5c307110d01f43625c1cbac04a6e605cf8`). Aucun commit, aucun push.

## Phase A — Audit réel (fait)

Chiffres vérifiés dans le code, pas recopiés des documents :

| Élément | Nombre |
|---|---|
| Chapitres / sous-chapitres de mathématiques | 17 / 94 |
| Liens de prérequis (mathématiques / total) | 118 / 293 |
| Compétences / notions de mathématiques | 25 / 33 |
| Erreurs du catalogue (mathématiques) | 23, sur 14 sous-chapitres |
| Cours | 17, de 3 600 à 9 500 caractères chacun (minces) |
| Questionnaires | 2 (suites : 5 questions ; complexes : 4) |
| Paquets de cartes | 1 (dérivées : 5 cartes) |
| Séances du professeur | 2 (récurrence : 57 questions, 35 évaluées ; complexes I : 70, 34 évaluées → 80, 44 avec les variantes) |
| Sous-chapitres avec séance / entraînement / erreurs / exemples corrigés | 2 / 11 / 14 / 63 |

Constats principaux :
- les règles R1 à R11 validées n'étaient pas appliquées : une même question refaite comptait comme une nouvelle preuve,
  et un échec retirait l'acquis ;
- la séance « Nombres complexes I » n'avait aucune variante : un élève qui la refait ne pourrait jamais prouver un acquis ;
- l'orientation (`orienter`) n'est utilisée par aucun écran : l'accueil utilise encore une suggestion plus simple ;
- 92 sous-chapitres sur 94 n'ont pas de séance du professeur.

## Phase B — États de maîtrise R1 à R11 (fait, testé, non intégré aux écrans)

Voir l'étape 45 de `docs/JOURNAL.md`. Module `src/tracking/maitrise.ts`, tests `src/tracking/maitrise.test.ts`.

Limites connues :
- les durées (3 jours, 30 jours) sont provisoires et réglables (`PARAMETRES_MAITRISE`) ;
- la table `NOTION_DU_SOUS_CHAPITRE` est provisoire, à relire par un enseignant ;
- une séance ne peut lever un doute qu'avec ses variantes ; dès qu'elles sont toutes vues, l'orientation signale
  honnêtement le manque de contenu ;
- les cas limites Pd-B ont été vérifiés sur la séance de récurrence seulement (seule séance qui confirme des erreurs
  du catalogue sur deux raisonnements différents) ;
- aucun écran n'affiche encore « à revérifier » ou « fragilisé ».

## Phase C — Moteur de réponses (fait, testé, intégré au moteur de séance)

Voir l'étape 46 de `docs/JOURNAL.md`. Sept défauts réels corrigés (valeur approchée acceptée, écritures ambiguës
lues au hasard, « 1/2i », suites évaluées hors des entiers, « + C », interprétation non montrée, « 2 3 »).
Fractions rationnelles comparées exactement (`src/math/rationnelles.ts`), comme l'exige le point 2 du cahier des
charges M1 avant le pilote 2.
L'infrastructure de validation des contenus existait déjà (`problemesDeSeance`, rapport de couverture
`scripts/maths/couverture.cjs`) ; elle utilise maintenant les mêmes options de comparaison que la correction.

## Phase D — Six pilotes (faite : rédigés, testés, intégrés ; relectures humaines en attente)

Décision du propriétaire du 21 décembre 2026 : les pilotes s'enchaînent sans attendre une relecture entre deux ;
les relectures scientifiques sont listées à part (ci-dessous) et ne bloquent pas les autres travaux.

| Pilote | Statut |
|---|---|
| 1. Raisonnement par récurrence | rédigé, testé, intégré au moteur de séance ; **en attente de relecture scientifique humaine** — pas définitivement validé |
| 2. Nombre dérivé | rédigé, testé, intégré au moteur de séance, vu à 360 px (étape 47) ; en attente de relecture scientifique humaine |
| 3. Intégration par parties | rédigé, testé, intégré au moteur de séance, vu à 360 px (étape 48) ; en attente de relecture scientifique humaine |
| 4. Coniques (éléments caractéristiques) | rédigé, testé, intégré au moteur de séance, vu à 360 px (étape 49) ; en attente de relecture scientifique humaine |
| 5. Dijkstra | rédigé, testé, intégré au moteur de séance, vu à 360 px (étape 50) ; en attente de relecture scientifique humaine |
| 6. Nuage de points et ajustement affine | rédigé, testé, intégré au moteur de séance, vu à 360 px (étape 51) ; en attente de relecture scientifique humaine |

Préalable au pilote 2, fait : domaines de définition dans la correction (ln|x| ≠ ln x ; égalités vraies seulement
sous condition ; réponses justes sur une partie du domaine seulement). Voir l'étape 47.

## Phase E — Complétion des 94 sous-chapitres (faite : rédigée, testée, intégrée ; relectures humaines en attente)

Méthode : une séance guidée par sous-chapitre (7 à 8 questions de parcours, une variante par question, deux erreurs
suivies avec sonde, explication ciblée et nouveau cas), reliée au référentiel, au guide du chapitre et au catalogue
d'erreurs. Chaque réponse attendue et chaque motif d'erreur sont recalculés par un test. Statut de chaque séance :
**rédigée, testée, intégrée au moteur** ; non relue scientifiquement. Matrice : `docs/maths/couverture-94.md`.

| Chapitre | Séances | Statut |
|---|---|---|
| Arithmétique | 10 / 10 sous-chapitres | rédigé, testé (`src/tutor/arithmetique.test.ts`, `src/tutor/phaseE.test.ts`), intégré ; à relire |
| Nombres complexes | 8 nouvelles + « Nombres complexes I » = 9 / 9 | rédigé, testé (`src/tutor/complexes.test.ts`, `src/tutor/phaseE.test.ts`), intégré ; à relire |
| Espaces vectoriels | 6 / 6 | rédigé, testé (`src/tutor/espacesVectoriels.test.ts`, `src/tutor/phaseE.test.ts`), intégré ; à relire |
| Limites et continuité | 7 / 7 | rédigé, testé (`src/tutor/limites.test.ts`, `src/tutor/phaseE.test.ts`), intégré ; à relire |
| Dérivation | 4 nouvelles + pilote 2 = 5 / 5 | rédigé, testé (`src/tutor/derivation.test.ts`, `src/tutor/phaseE.test.ts`), intégré ; à relire |
| Logarithmes et exponentielles | 5 / 5 | rédigé, testé (`src/tutor/logexp.test.ts`, `src/tutor/phaseE.test.ts`), intégré ; à relire |
| Suites | 4 nouvelles + pilote 1 = 5 / 5 | rédigé, testé (`src/tutor/suites.test.ts`, `src/tutor/phaseE.test.ts`), intégré ; à relire |
| Intégrales | 8 nouvelles + pilote 3 = 9 / 9 | rédigé, testé (`src/tutor/integrales.test.ts`, `src/tutor/phaseE.test.ts`), intégré ; à relire |
| Équations différentielles | 3 / 3 | rédigé, testé (`src/tutor/equadiff.test.ts`, `src/tutor/phaseE.test.ts`), intégré ; à relire |
| Statistique à deux variables | 4 nouvelles + pilote 6 = 5 / 5 | rédigé, testé (`src/tutor/statistiques.test.ts`, `src/tutor/phaseE.test.ts`), intégré ; à relire |
| Probabilités | 5 / 5 | rédigé, testé (`src/tutor/probabilites.test.ts`, `src/tutor/phaseE.test.ts`), intégré ; à relire |
| Théorie des graphes | 3 nouvelles + pilote 5 = 4 / 4 | rédigé, testé (`src/tutor/graphes.test.ts`, `src/tutor/phaseE.test.ts`), intégré ; à relire |
| Barycentres | 3 / 3 | rédigé, testé (`src/tutor/barycentres.test.ts`, `src/tutor/phaseE.test.ts`), intégré ; à relire |
| Similitudes planes | 3 / 3 | rédigé, testé (`src/tutor/similitudes.test.ts`, `src/tutor/phaseE.test.ts`), intégré ; à relire |
| Coniques | 5 nouvelles + pilote 4 = 6 / 6 | rédigé, testé (`src/tutor/coniques.test.ts`, `src/tutor/phaseE.test.ts`), intégré ; tangente et paramétrage : cours partiel ; à relire |
| Géométrie de l'espace | 5 / 5 | rédigé, testé (`src/tutor/espace.test.ts`, `src/tutor/phaseE.test.ts`), intégré ; orientation : cours partiel ; à relire |
| Isométries de l'espace | 4 / 4 | rédigé, testé (`src/tutor/isoespace.test.ts`, `src/tutor/phaseE.test.ts`), intégré ; à relire |

Bilan : **94 sous-chapitres sur 94 ont un parcours complet** au sens de la matrice (séance, trois niveaux évaluables,
erreur cataloguée, exemple résolu). Ce n'est pas une validation scientifique : rien n'est encore relu.
Rapport de fin de phase : `docs/maths/mission/RAPPORT-PHASE-E.md`.

Correction de la matrice : un exemple résolu dans les explications d'une séance compte désormais comme exemple
(l'élève le voit dans la séance) ; avant, seuls les exemples du cours comptaient.

## Phase F — Adaptation et progression (faite, testée ; pas encore affichée dans les écrans)

- Révisions : une séance guidée sert de vérification ; un sous-chapitre maîtrisé par séances reçoit sa révision.
- Après 2 jours d'échec : autre approche ; après 3 : pause (« reprendre plus tard »), puis retour avec une autre
  approche. Jamais retiré, jamais verrouillé.
- Prérequis indispensable non acquis proposé avant une reprise qui piétine (conseil seulement).
- Séance guidée proposée pour enseigner quand aucun cours n'existe.
- Les huit décisions de la PARTIE X : `decisionDe`.
- Vecteurs : flèche au-dessus (texte et figures).
- Paramètres provisoires `PARAMETRES_REPRISE` (2 jours, 3 jours, pause de 3 jours) : à valider par l'équipe.
Rapport : `docs/maths/mission/RAPPORT-PHASE-F.md`. Tests : `src/tracking/adaptation.test.ts`.

## Phase G — Intégration dans les écrans à 360 px (faite, testée, vérifiée à l'écran)

- Accueil : la proposition du professeur, dans le rappel discret, quand rien n'est à reprendre.
- Page chapitre : « À faire ensuite » vient du moteur ; prérequis présentés comme conseils.
- Formules (vecteurs) rendues dans les libellés des difficultés et des diagnostics.
- Défaut corrigé : la partie de cours proposée était décalée d'une partie.
Rapport : `docs/maths/mission/RAPPORT-PHASE-G.md`.

## Phase H — Audit final (fait)

- Chaîne réponse → journal → états → erreurs → orientation → affichage vérifiée au toucher et par 10 tests de bout en bout.
- Défauts corrigés : doublons visuels question/variante (72), formules en code brut (4 écrans), recommandation
  parallèle par objectif, débordement à 320 px, ancienne notation des vecteurs dans le catalogue d'erreurs.
- Non vérifié : appareil Android natif, TalkBack, synchronisation serveur de bout en bout.
Rapport : `docs/maths/mission/RAPPORT-PHASE-H.md`.

## Relectures scientifiques humaines à faire (liste distincte, non bloquante)

Rien de ce qui suit n'est présenté comme validé. Chaque point est « rédigé par MHÉVORA, à relire par un enseignant ».

1. Pilote 1 — séance « Raisonnement par récurrence » et ses 4 erreurs du catalogue.
2. Les 10 variantes de la séance « Nombres complexes I ».
3. Les formes simplifiées acceptées pour les complexes (« 1/2 + i/2 », « (1+i)/2 », « i/2 », « 3i/2 »).
4. La table provisoire `NOTION_DU_SOUS_CHAPITRE` (`src/tracking/maitrise.ts`).
5. Les durées des règles de maîtrise : 3 jours (rétention) et 30 jours (fenêtre Pc1).
6. Pilote 2 — séance « Le nombre dérivé » (37 questions, 4 figures) et ses 5 erreurs `maths.derivation.*`.
7. Les verdicts de domaine : faut-il compter comme FAUSSE une réponse juste seulement sur une partie du domaine
   (√(x²) pour x), ou la redemander ? Choix actuel : fausse, avec la raison affichée.
8. Pilote 3 — séance « L'intégration par parties » (33 questions, 1 figure) et ses 4 erreurs `maths.integrales.ipp-*`.
9. Le nouveau guide de chapitre `maths/integrales` (description et objectif `maths.integrales.o0`).
10. Pilote 4 — séance « Éléments caractéristiques d'une conique » (32 questions, 9 figures) et ses 4 erreurs `maths.coniques.*` ;
    le nouveau guide `maths/coniques` (objectif `maths.coniques.o0`).
11. Pilote 5 — séance « Le plus court chemin : l'algorithme de Dijkstra » (27 questions, 5 graphes) et ses 4 erreurs
    `maths.graphes.dijkstra-*` ; le nouveau guide `maths/graphes` (objectif `maths.graphes.o0`).
12. Pilote 6 — séance « Nuage de points et ajustement affine » (31 questions, 5 nuages, données fictives) et ses
    4 erreurs `maths.stats.*` ; l'erreur existante `maths.statistiques.correlation-causalite` complétée ; le guide
    `maths/statistiques`.
13. Le choix des tolérances : seul r est accepté « arrondi au centième » (± 0,005) ; tout le reste est exact.
14. **Pilote 6 — note de conformité** : le plan détaillé initial de ce pilote n'a pas été retrouvé ; la séance a été
    construite d'après le gabarit « exploitation de données » et le cours. Sa conformité complète à ce plan reste à vérifier.
15. Correction faite en phase E : les sections de cours des objectifs des pilotes étaient décalées d'un cran
    (numérotation à partir de 0) ; dérivation, intégrales, coniques, graphes et statistiques corrigés. À confirmer
    à l'écran par un enseignant (le lien « revoir le cours » doit ouvrir la bonne partie).
16. Phase E — chapitre Arithmétique : 10 séances (une par sous-chapitre), le guide `maths/arithmetique`
    (objectifs o1 à o10), 19 erreurs nouvelles `maths.arithmetique.*` et l'erreur existante
    `maths.arithmetique.reste-negatif` complétée. Détail : section « Phase E » ci-dessus.
17. Phase E — chapitre Nombres complexes : 8 séances (conjugué, module, argument, formes, Moivre-Euler, racines
    n-ièmes, équations, transformations ; 3 figures), objectifs o3 à o10 du guide `maths/complexes`, 15 erreurs
    nouvelles `maths.complexes.*` et l'erreur existante `maths.complexes.module-somme` complétée. Points à juger :
    les arguments sont demandés dans ]−π ; π] ; les linéarisations sont saisies comme expressions en x ; les racines
    n-ièmes ont un cours seulement « partiel » (la séance ajoute le cas zⁿ = r·e^(iθ)).
18. Phase E — chapitre Espaces vectoriels : 6 séances, le nouveau guide `maths/espaces-vectoriels`
    (objectifs o1 à o6), 11 erreurs nouvelles (`maths.ev.*`, `maths.matrices.images-en-lignes`) et l'erreur
    existante `maths.matrices.commutativite-supposee` complétée.
    Points à juger :
    - « familles libres, génératrices, bases » est traité en trois temps distincts (exigence du 15 décembre) ;
    - les matrices sont écrites en ligne, comme dans le cours, sous la forme « (a b / c d) ». Un vrai affichage en tableau serait plus lisible ; c'est à voir en phase G ;
    - les preuves complètes (« démontrer que F est un sous-espace ») se font sur papier : la séance n'en vérifie que la démarche.
19. Phase E — chapitre Limites et continuité : 7 séances, le nouveau guide `maths/limites` (objectifs o1 à o7),
    12 erreurs nouvelles `maths.limites.*` et deux erreurs existantes complétées : `maths.limites.tvi-unicite` et
    `maths.derivation.continue-donc-derivable`, désormais suivie aussi par la séance « continuité ».
    Points à juger :
    - **la fonction réciproque n'a qu'un cours partiel** (le théorème de la bijection seulement). La séance apporte la définition de f⁻¹, la symétrie par rapport à y = x et le sens de variation : ce complément est à relire, et le cours serait à compléter ;
    - la dérivée de la réciproque est traitée dans le chapitre Dérivation (item 20) ;
    - les croissances comparées sont traitées dans le chapitre « Logarithmes et exponentielles » (item 21) ;
    - les encadrements se font à 0,1 près.

20. Phase E — chapitre Dérivation : 4 séances (objectifs o3 à o6 du guide `maths/derivation`), 8 erreurs nouvelles.
    Points à juger :
    - **dérivées successives : cours partiel** (seule f″ apparaît dans la leçon) ; la séance définit f⁽ⁿ⁾ ;
    - **accroissements finis : cours partiel** (l'inégalité est énoncée, pas le théorème) ; la séance énonce le TAF ;
    - la représentation graphique est préparée étape par étape ; le tableau et le tracé restent sur papier.

21. Phase E — chapitre Logarithmes et exponentielles : 5 séances, le nouveau guide `maths/log-exp`, 8 erreurs nouvelles,
    deux erreurs existantes complétées (ensemble de validité ; « ∞/∞ = 1 », partagée avec les limites).
    Points à juger :
    - **logarithme décimal : cours partiel** (une phrase dans la leçon) ; la séance apporte propriétés, nombre de chiffres et pH ;
    - le pH relie les mathématiques à la chimie : formule pH = −log[H₃O⁺] reprise du cours de chimie de MHÉVORA ;
    - les seuils (aⁿ < k) utilisent des quotients de logarithmes donnés en valeur approchée.

22. Phase E — chapitre Suites : 4 séances, 6 erreurs nouvelles, deux erreurs existantes complétées (notation uₙ₊₁ ;
    vérification prise pour une preuve, partagée avec la récurrence).
    Points à juger :
    - suites monotones : la comparaison du quotient à 1 est réservée aux suites à termes strictement positifs ;
    - convergence : la séance insiste sur « monotone et bornée donne l'existence, pas la valeur » ;
    - uₙ₊₁ = f(uₙ) : le sens de la suite est lu sur u₀ et u₁ quand f est croissante ; le cas f décroissante (suites
      adjacentes des termes pairs et impairs) n'est pas traité, conformément au cours de MHÉVORA.

23. Phase E — chapitre Intégrales : 8 séances, 13 erreurs nouvelles, l'erreur existante « intégrale = aire » complétée,
    deux erreurs partagées entre séances (longueur b − a ; facteur 1/α).
    Points à juger :
    - **changement de variable affine : cours partiel** (absent de la leçon) ; la séance apporte règle, dx = du/α et bornes ;
    - valeur moyenne : un contexte de vitesse moyenne relie les mathématiques à la physique ;
    - aires : la conversion u.a. → cm² suppose la même unité sur les deux axes.

24. Phase E — chapitre Équations différentielles : 3 séances, le nouveau guide `maths/equa-diff`, 5 erreurs nouvelles,
    l'erreur existante « forme indiquée ignorée » complétée.
    Points à juger :
    - le cas Δ = 0 (racine double) est traité en question de connaissance, sans problème complet ;
    - les seconds membres restent ceux du cours (polynôme, constante, cos) avec forme indiquée par l'énoncé.

25. Phase E — chapitre Statistique à deux variables : 4 séances, 5 erreurs nouvelles, 3 erreurs du catalogue complétées.
    Points à juger :
    - le seuil |r| ≥ 0,87 est toujours donné par l'énoncé (le cours dit qu'il dépend de l'énoncé) ;
    - « translation » et « facteur 2 » sur la covariance vont un peu au-delà de la lettre du cours ;
    - les exemples de corrélation sans causalité (pharmacies, glaces, pointure) sont des classiques, à adapter au
      contexte camerounais si l'enseignant le souhaite.

26. Phase E — chapitre Probabilités : 5 séances, nouveau guide `maths/probabilites`, 9 erreurs nouvelles, 1 erreur du
    catalogue réutilisée (variance).
    Points à juger :
    - la notation $P_{B}(A)$ est celle du cours ; certains manuels écrivent P(A | B) ;
    - le dénombrement (p-listes, arrangements, combinaisons) n'a pas de sous-chapitre dans le référentiel des 94 :
      il n'est mobilisé ici qu'à travers $C_{n}^{k}$ ;
    - le seuil de compréhension « F(1,5) » suppose que l'élève connaît F sur tout ℝ.

27. Phase E — chapitre Théorie des graphes : 3 séances, 6 erreurs nouvelles.
    Points à juger :
    - les trois séances utilisent la compétence `maths.graphes.euler`, faute d'une compétence « décrire un graphe » ;
      le référentiel n'a que deux compétences pour ce chapitre ;
    - la coloration (section 4 du cours) n'a pas de sous-chapitre dans le référentiel des 94 et n'est pas traitée.

28. Phase E — chapitre Barycentres : 3 séances, 6 erreurs nouvelles, nouveau guide `maths/barycentres`.
    Point à juger : le cas MA/MB = k (k ≠ 1) n'est vu que pour sa nature (un cercle), sans calcul du diamètre [GH].

29. Phase E — chapitre Similitudes : 3 séances, 5 erreurs nouvelles, 1 erreur du catalogue complétée.
    Point à juger : la séance « isométries » est rattachée à la compétence `maths.similitudes.elements`, la seule
    du chapitre.

30. Phase E — chapitre Coniques : 5 séances, 10 erreurs nouvelles.
    **Cours partiels à relire en priorité** : tangente (règle du dédoublement) et représentation paramétrique.
    Le cours ne les traite pas : seules les explications des séances portent ce contenu.

31. Phase E — chapitre Géométrie de l'espace : 5 séances, nouveau guide `maths/geometrie-espace`, 10 erreurs nouvelles.
    **Orientation de l'espace** : le cours ne fait qu'évoquer le repère direct (cours partiel) ; à relire en priorité.
32. Phase E — chapitre Isométries de l'espace : 4 séances, nouveau guide `maths/isometries-espace`, 8 erreurs nouvelles.
    À vérifier : la convention « réflexion de plan P suivie de celle de plan P′ » (sens du vecteur et de l'angle).

## Phases suivantes

- F : adaptation (parcours, orientation de l'élève) — faite (étape 68).
- G : intégration dans les écrans à 360 px — faite (étape 69).
- H : audit final — fait (étape 70).
- I : consolidation — faite (étape 71). Rapport : `RAPPORT-PHASE-I.md`.
  À relire en priorité : les 9 compléments de cours (ils remplacent les « cours partiels à relire » des points 30 et
  31 ci-dessus), les 2 questions `q-termes` / `v-termes`, les rattachements des objectifs de synthèse.
