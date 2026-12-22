# Rapport de la phase H — Audit final du professeur de mathématiques

Date : 22 décembre 2026. Rédigé par MHÉVORA, à relire.

Ce rapport distingue ce qui fonctionne réellement (vérifié en faisant tourner le vrai code), ce qui est terminé
techniquement mais attend une validation scientifique, ce qui reste incomplet, et les risques. Une fonction n'est
pas déclarée terminée parce que son module existe ou que ses tests passent : chaque point « fonctionne » ci-dessous
a été observé de bout en bout.

## 1. Méthode

- **Tests de bout en bout** (`src/tracking/auditFinal.test.ts`, 10 tests). Les séances y sont jouées par le VRAI moteur de
  séance. Le journal est écrit avec les mêmes fonctions que l'écran de séance (`preuvesDeLaSeance`,
  `erreursDeLaSeance`, `resultatDeLaSeance`). On suit ensuite la chaîne jusqu'aux propositions affichées.
- **Parcours réel au toucher, dans l'application** (export web, navigateur Chromium). L'accueil est vide. L'élève ouvre
  la séance « Barycentre de points pondérés » et répond au toucher à chaque question jusqu'au bilan. Puis il retourne
  à l'accueil et à la page du chapitre.
- **Parcours de 24 écrans sur deux téléphones Android émulés** : Galaxy S9+ (320 px de large, le plus petit format
  courant) et Galaxy S8 (360 px). Le journal est réaliste : 8 séances réellement jouées, avec des erreurs et des
  énoncés à formules. Toutes les sections repliables sont dépliées par de vrais touchers. Sur chaque écran on vérifie :
  aucune formule en code brut, aucun débordement horizontal, aucune erreur JavaScript.
- **Captures ciblées** des sections qui affichent des questions : bilan de matière, erreurs récurrentes, détail d'une
  activité, diagnostic d'un objectif, « Quoi faire ensuite ».

**Limite de méthode, importante.** Aucun téléphone Android réel ni émulateur Android natif n'était disponible : la
machine de travail n'a pas de virtualisation matérielle. Les vérifications « Android » sont faites sur la version web
de l'application, dans un navigateur qui imite ces téléphones (taille d'écran, densité, tactile). Le rendu natif
(polices, SVG des formules, lecteur d'écran TalkBack) n'a PAS été vérifié sur un appareil.

## 2. Défauts trouvés et corrigés pendant l'audit

| # | Défaut constaté | Correction | Historique |
|---|---|---|---|
| 1 | **Doublons visuels** : dans 72 séances, une question et sa variante partagent le même énoncé (« Quelle est l'abscisse de G ? ») dans deux situations différentes. Elles s'affichaient deux fois à l'identique (difficultés, erreurs, liste des réponses). | Le libellé affiché ajoute le titre de la situation (« … (Un autre système) »), ou « version n » si les titres ne suffisent pas. Les deux questions restent : aucune variante supprimée. | Journal inchangé : seul l'affichage est recalculé (testé). |
| 2 | **Formules en code brut** (`$\vec{AG}$…`) dans : détail d'une activité (réponses, erreurs), « Erreurs récurrentes » (Progression et Bilan de matière), ancien panneau de statistiques, et ligne « À retenir » du diagnostic d'un objectif. | Rendu des formules dans tous ces endroits. La ligne de liste partagée (`ERow`) les rend automatiquement. Pour TalkBack, les formules sont lues en français. La typographie française ne modifie plus l'intérieur des formules. | — |
| 3 | **Recommandation parallèle** : dans le détail de chaque objectif, « Quoi faire ensuite » était encore calculé hors du moteur d'orientation. Il pouvait contredire « À faire ensuite », par exemple en reproposant la même séance alors que le moteur proposait une autre approche. | Ce bloc montre maintenant les seules propositions du moteur pour les sous-chapitres de l'objectif. Les 5 objectifs sans séance renvoient à « À faire ensuite ». | — |
| 4 | **Débordement à 320 px** : le halo décoratif de l'animation d'ouverture élargissait la page à 424 px dans un navigateur mobile. La ligne « Matière › Chapitre · Modifier » de l'écran d'activité dépassait aussi de l'écran. | Halo découpé à son cadre ; retour à la ligne de la pastille du chapitre. | — |
| 5 | **Ancienne notation des vecteurs** (« →u ∧ →v ») dans le catalogue des erreurs des séances (90 occurrences). Ces textes apparaissent dans les raisons des propositions. | Même notation que les séances (flèche au-dessus). Un test empêche le retour de l'ancienne notation. Exceptions gardées : arcs de graphe « A→B », extrait du cours de physique. | — |
| 6 | Deux propositions du moteur pour un même sous-chapitre (erreur confirmée + hypothèse à vérifier) portaient la même clé d'affichage. | Clé unique par ligne. | — |
| 7 | Cause d'erreur affichée avec une minuscule initiale (« tu as peut-être… ») dans les erreurs récurrentes. | Majuscule à l'affichage. | Texte du catalogue inchangé. |

## 3. Ce qui fonctionne réellement

1. **De la réponse à la recommandation affichée** : vérifié au toucher dans l'application et par les tests.
   - Avant la séance, l'accueil disait « Pour aujourd'hui · Mathématiques · Apprendre une nouvelle notion · Divisibilité
     dans ℤ ».
   - L'élève a répondu au toucher à 16 questions. L'activité est enregistrée, terminée : 16 preuves (une par question
     évaluée), 15 échecs, 8 erreurs.
   - Après, l'accueil dit « Reprendre une erreur · Barycentre de n points pondérés », avec sa raison. La page du chapitre
     dit la même chose dans « À faire ensuite ».
2. **Cohérence preuves → états → erreurs → décisions** (test « chaîne complète ») :
   - chaque preuve désigne une question connue et une situation (capacité/contexte) ;
   - les erreurs sont rattachées au bon objectif, avec des libellés tous distincts ;
   - le moteur propose « reprendre une erreur » pour ce sous-chapitre, en premier ;
   - l'accueil, la page chapitre et le détail de l'objectif montrent exactement la même proposition.
3. **Aucune contradiction entre écrans** : sur 4 journaux différents, pour chacun des 17 chapitres, la page chapitre
   montre exactement les propositions de l'accueil, dans le même ordre (décision, raison, lien). Les recommandations
   passent toutes par le moteur unique. La seule recommandation ancienne restante sert aux chapitres sans référentiel
   (autres matières).
4. **Les 94 parcours** :
   - chaque sous-chapitre a au moins une séance qui passe la validation (94 séances) ;
   - chaque séance est listée sur la page de son chapitre dans « Apprendre » et s'ouvre librement, sans blocage par les
     prérequis ;
   - aucun sous-chapitre n'est « en attente de contenu ».
   Pour un élève qui débute, le moteur propose d'emblée 24 sous-chapitres. Pour chacun des 70 autres, il propose à la
   place un prérequis de sa chaîne : c'est un conseil, jamais une interdiction d'ouvrir.
5. **Règles R1 à R11** : chaque règle a au moins un test nommé sur des journaux produits par le vrai moteur (phases B
   à F). L'audit ajoute, de bout en bout :
   - R1 : un seul jour ne suffit jamais. Après des passages réussis sur plusieurs jours, l'objectif devient « maîtrisé »
     et le moteur cesse de le faire reprendre ;
   - R4 : une réponse juste juste après la correction n'est pas une preuve ;
   - R11 : une séance sans réponse ne change rien, et la durée (×500) ne change aucun état ni aucune proposition.
6. **Historique** : supprimer une activité la masque aux moteurs, mais elle reste dans le journal (suppression douce,
   `deleted: true`). Aucun affichage ne réécrit le journal (testé). Aucune donnée d'élève n'a été modifiée ou supprimée
   pendant l'audit.
7. **Petits écrans (version web, téléphones Android émulés)** : 24 écrans à 320 px et 24 à 360 px, toutes sections
   dépliées. Aucune formule en code brut, aucun débordement, aucune erreur JavaScript.

## 4. Terminé techniquement, mais à valider scientifiquement

Rien de ce qui suit n'est présenté comme validé. Tout est « rédigé par MHÉVORA, à relire par un enseignant ».

- **Les 94 séances** : 2 005 questions, dont 1 751 évaluées ; 209 hypothèses d'erreur. Aucune n'est relue : toutes
  sont au statut `pending`.
- **Les 17 cours de mathématiques** (tous au statut `pending`).
- **Le catalogue des erreurs** des séances et leurs remédiations.
- **Le graphe des prérequis** entre sous-chapitres : il décide quels 24 sous-chapitres sont proposés en premier.
- **Les paramètres pédagogiques** :
  - seuils de maîtrise (2 jours, 3 réussites dans 2 situations) ;
  - rétention de 3 jours et fenêtre de 30 jours ;
  - reprises : changer d'approche après 2 jours d'échec, pause après 3 jours, pause de 3 jours
    (`PARAMETRES_REPRISE`).
- **Les phrases d'explication** des propositions (raisons affichées à l'élève).
- **Les titres de situation** ajoutés aux questions qui partagent un énoncé : ce sont les titres des énoncés de
  séance, à relire avec elles.

## 5. Ce qui reste incomplet

- **Vérification sur un vrai téléphone Android** (ou un émulateur natif) : non faite, voir la méthode. TalkBack n'a pas
  été essayé.
- **Avertissement de prérequis à l'ouverture d'une séance** : il n'y en a pas. Le conseil n'apparaît que sur la page de
  suivi du chapitre, et seulement pour les prérequis d'un autre chapitre. L'élève n'est jamais bloqué, mais il peut
  commencer une notion sans voir qu'un prérequis du même chapitre est conseillé.
- **5 objectifs sans séance** sont évalués par d'anciens questionnaires ou cartes (complexes o1 et o2, dérivation o1 et
  o2, suites o4). Leur détail renvoie à « À faire ensuite » au lieu de montrer une proposition propre.
- **Les autres matières** n'ont pas l'adaptation de la phase F : pas de changement d'approche ni de pause. Elles gardent
  leurs règles de suivi d'origine.
- **Code conservé mais non affiché** : ancien accueil, ancien panneau de statistiques, ancienne page Progression. Ils
  sont gardés sans suppression, comme demandé, mais ne sont pas vérifiés à l'écran.
- **La synchronisation serveur du journal** n'a pas été essayée de bout en bout pendant cette phase. Les 98 tests du
  serveur passent.
- **Travaux en attente de ta décision**, hors de cette mission :
  - mode démo (D1 à D3) ;
  - 16 cours incomplets ;
  - H2.1 et conversion R1 ;
  - analyse des sujets collectés ;
  - taxonomie du serveur ;
  - confirmation du réassemblage de la sauvegarde.

## 6. Risques et limites

- **Deux vocabulaires de progression coexistent.** « Compétence confirmée » (Bilan, Progression) et « objectif
  maîtrisé / sous-chapitre » (suivi du chapitre) utilisent la même couche de maîtrise en mathématiques, mais pas le
  même découpage. Une compétence couvre souvent plusieurs objectifs. Un élève peut lire « compétence confirmée » et
  « objectif en consolidation » en même temps sans que ce soit faux, mais cela peut le dérouter.
- **Deux propositions pour un même sous-chapitre** peuvent s'afficher l'une sous l'autre (erreur confirmée et
  hypothèse à vérifier). Elles ne se contredisent pas, mais c'est redondant. Les deux disent « Reprendre une erreur »,
  même quand la raison précise « c'est seulement une hypothèse ».
- **Rendu des intégrales** : les bornes de « ∫ » sont lisibles, mais leur placement reste perfectible (moteur
  d'écriture R1).
- **Contenu non relu** : tant qu'un enseignant n'a pas relu les séances, une erreur dans un énoncé ou un corrigé peut
  produire une preuve fausse. Les états et les recommandations en dépendraient.
- **Rendu natif non vérifié** : un écart de police ou de SVG sur Android peut faire apparaître des débordements que le
  navigateur ne montre pas.

## 7. Résultats des tests

| Vérification | Résultat |
|---|---|
| Tests de l'application (`npm test`) | 528 réussis, 0 échec (dont 10 tests d'audit final) |
| Vérification des types (`npx tsc --noEmit`) | OK |
| Tests du serveur | 98 réussis, 0 échec |
| Types du serveur | OK |
| Lint des fichiers modifiés | 0 erreur ; 1 avertissement déjà présent avant cette phase (`ChapterProgressScreen.tsx`) |
| 24 écrans × 2 téléphones émulés (320 et 360 px), sections dépliées | 0 formule brute, 0 débordement, 0 erreur JavaScript |
| Parcours réel au toucher (séance → accueil → chapitre) | Réponses enregistrées ; même proposition sur l'accueil et la page chapitre |

Captures : `docs/apercus/maths-h-*.png`.
