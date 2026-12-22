# Critères de validation d'un chapitre de mathématiques (phase M0)

_Rédigé par MHÉVORA le 20 décembre 2026. Proposition à valider. Un chapitre n'est présenté au propriétaire que s'il remplit ces critères._

Chaque critère est marqué :
- **[auto]** : vérifié par les tests ou par le rapport de couverture ;
- **[relecture]** : vérifié par une personne, MHÉVORA puis l'enseignant.

## 1. Intégralité : rien n'est supprimé

- **[auto]** Les identifiants des 94 sous-chapitres restent inchangés. Le registre des identifiants est déjà vérifié par les tests.
- **[auto]** Chaque sous-chapitre du chapitre a, dans le rapport `couverture-94.md` :
  - un cours au niveau « couvert » ou « couvert par combinaison » ;
  - au moins un exemple résolu ;
  - des objectifs ;
  - au moins une erreur fréquente cataloguée ;
  - ses prérequis.
- **[auto]** Chaque sous-chapitre a au moins une séance guidée, ou il est explicitement rattaché à la séance d'un sous-chapitre voisin.
- **[relecture]** Toutes les définitions, propriétés, théorèmes, démonstrations et méthodes du libellé du programme sont présents. Une séquence courte **présente** le contenu en plusieurs fois ; elle n'en **retire** rien.
- **[relecture]** Les démonstrations attendues au programme sont présentes : complètes, à compléter ou à remettre en ordre.

## 2. Qualité des explications

- **[auto]** Chaque explication de séance propose **au moins deux façons d'expliquer** (« Je n'ai pas compris » passe à la suivante), plus un exemple résolu.
- **[auto]** Les formules sont valides et rendues. Les figures ont une description.
- **[relecture]** Chaque explication part du **sens** (pourquoi la notion existe, ce qu'elle dit) avant la règle.
- **[relecture]** Chaque théorème est énoncé avec **toutes ses hypothèses**, et les conditions d'emploi sont dites.
- **[relecture]** L'approche suit le **type de savoir** (gabarit ci-dessous). Le modèle de la séance « Le nombre i » n'est pas recopié partout.
- **[relecture]** Après une erreur, la correction vient **après** les questions de diagnostic. Elle explique la démarche, pas seulement le résultat.

## 3. Diversité des exercices

- **[auto]** Les questions évaluées d'une séance couvrent **au moins deux situations différentes** : capacité mobilisée et contexte, pas seulement des nombres changés.
- **[auto]** Les nouveaux cas et les transferts sont posés dans une **autre situation** que la question de départ. Le premier nouveau cas demande une autre capacité.
- **[auto]** Aucune question vrai/faux n'est en usage : la réussite par hasard serait trop probable.
- **[auto]** Les **exigences du gabarit** du type de savoir sont couvertes (formes de questions exigées, figure obligatoire en géométrie).
- **[relecture]** Le chapitre contient :
  - des calculs écrits par l'élève, et pas seulement choisis ;
  - des questions de sens ;
  - au moins un problème en plusieurs questions de type examen, rédigé par MHÉVORA et non recopié.
- Rappel des règles de preuve, inchangées :
  - une réussite ne prouve jamais la maîtrise (3 réussites, 2 situations, 2 jours) ;
  - le temps de réponse ne compte jamais.

## 4. Absence de surcharge (allègement)

Seuils vérifiés automatiquement par `src/tutor/validation.ts` (`SEUILS_ALLEGEMENT`). À 360 px, une ligne compte environ 45 caractères.

| Élément | Limite | Raison |
|---|---|---|
| Paragraphe d'explication | 420 caractères (~8 lignes) | Pas de gros bloc de texte |
| Paragraphes par façon d'expliquer | 5 | Au-delà, couper par une question |
| Explications à la suite sans question | 2 | Ne pas transformer la séance en manuel |
| Énoncé d'une question | 360 caractères | Sinon, utiliser un énoncé partagé |
| Énoncé partagé (problème, preuve à compléter) | 900 caractères | Lisible sans faire défiler longtemps |
| Retour après une réponse | 520 caractères | Une correction courte, avec d'autres explications sur demande |
| Étapes d'un exemple résolu | 7 | Au-delà, découper en deux exemples |
| Propositions d'une question à choix | 5 | Lecture rapide |

- **Cours de référence** : le rapport de couverture compte les blocs de plus de 420 caractères. Aujourd'hui, il y en a **0** dans les 17 cours (le plus long fait 366 caractères).
- **[relecture]** Pas de pile de formules sans explication : chaque formule est introduite par une phrase qui dit à quoi elle sert.

## 5. Gabarits par type de savoir

Les gabarits sont écrits dans `src/content/parcours/methodes.ts` (champ `seance`). Ils complètent les déroulés existants ; ils ne créent pas de second système. Chaque type a ses exigences propres :

| Type de savoir | Exigences (au moins une question évaluée de chaque) | Figure |
|---|---|---|
| Notion | reconnaître (exemple et contre-exemple) · employer dans un calcul · expliquer le sens ou la condition | recommandée |
| Technique de calcul | choisir la méthode · mener le calcul soi-même · reprendre une étape intermédiaire | facultative |
| Raisonnement et preuve | remettre les étapes en ordre · compléter une preuve · repérer une étape fausse | facultative |
| Objet géométrique | lire sur une figure · calculer un élément caractéristique · relier figure et calcul dans un problème | **obligatoire** |
| Données | lire une information · calculer un indicateur · interpréter avec prudence | recommandée |
| Algorithme | ordonner les étapes · prévoir l'état après une étape · résultat sur un nouvel exemple | recommandée |

Chaque gabarit précise aussi :
- ce qu'on **observe** dans les réponses pour diagnostiquer ;
- ce qu'il faut **faire varier** ;
- les **erreurs de conception** à éviter.

## 6. Outils de vérification (M0)

| Outil | Commande | Rôle |
|---|---|---|
| Validation générale des séances | `npm test` (`src/tutor/formats.test.ts`) | Cohérence, réponses vérifiables, motifs faux, formules, figures, diversité, allègement, gabarit |
| Rapport de couverture | `node scripts/maths/couverture.cjs` | Régénère `docs/maths/couverture-94.md` à partir des données réelles |
| Relecture scientifique | `docs/maths/verification-scientifique.md` | Procédure et points à faire relire par un enseignant |
