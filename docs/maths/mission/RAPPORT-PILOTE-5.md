# Rapport — Pilote 5 « Le plus court chemin : l'algorithme de Dijkstra »

Date : 21 décembre 2026. Statut : **rédigé, testé, intégré au moteur de séance, vu à 360 px ; en attente de
relecture scientifique humaine.** Rien n'est commité, rien n'est poussé, rien n'est déployé.

## 1. Ce qui était attendu

Le cinquième pilote, de type « algorithme ». Le gabarit validé demande :
- **remettre dans l'ordre** les étapes de l'algorithme ;
- **prévoir l'état après une étape** (sommet à fixer, distance provisoire) ;
- **donner le résultat sur un nouvel exemple**, dans un problème ;
- un cas où **l'idée naïve ne donne pas le bon résultat**.

Sous-chapitre visé : `maths/graphes/graphes-ponderes-plus-court-chemin`.

## 2. Ce qui a été fait

Séance de 27 questions (23 évaluées), 9 explications, 5 graphes dessinés. Déroulé :
1. le problème : le trajet le plus court entre six villes ; pourquoi « aller toujours vers le voisin le plus proche »
   égare (11 au lieu de 6 sur un petit graphe) ;
2. l'idée : distances provisoires, sommets fixés ; la méthode en 5 étapes ;
3. remettre les étapes dans l'ordre ;
4. exécuter : quel sommet fixer, deux mises à jour de distance (réponses tapées) ;
5. l'exécution complète, puis la lecture du chemin en remontant les provenances ;
6. distance et chemin de A à F ;
7. pourquoi une distance fixée ne change plus, et la condition : poids positifs ;
8. un problème : un réseau de routes (distance provisoire en cours de route, puis distance finale) ;
9. synthèse : méthode et pièges.

4 erreurs fréquentes détectées, chacune avec une question de vérification, une explication ciblée et un nouveau cas :
- garder la première distance trouvée au lieu de la remplacer ;
- écrire le poids de l'arête seul, sans la distance du sommet fixé ;
- prendre une distance provisoire pour la distance définitive ;
- fixer le voisin le plus proche du dernier sommet au lieu du sommet le plus proche du départ.

9 variantes pour un deuxième passage un autre jour (dont un réseau de livraisons en minutes). 5 nouveaux cas (dont
un « raccourci trompeur » et le cas où le voisin le plus proche égare).

## 3. Décisions prises

- La compétence existante `maths.graphes.dijkstra` est réutilisée.
- Nouveau guide de chapitre `maths/graphes` avec l'objectif `maths.graphes.o0` (il n'en existait pas).
- Chaque graphe est écrit une seule fois (liste d'arêtes) et sa figure en est tirée : le test relit les poids sur la
  figure, donc la figure et les réponses ne peuvent pas se contredire.
- Les graphes sont choisis sans égalité de distances, pour que l'ordre de fixation soit unique.
- Toutes les distances sont tapées ; les QCM servent à choisir un sommet, un chemin ou une justification.
- 9 questions dans le parcours (au lieu de 10) : la séance reste dans la durée prévue.

## 4. Fichiers

Nouveaux :
- `src/content/seances/maths-graphes-dijkstra.ts`
- `src/tutor/dijkstra.test.ts`
- `docs/apercus/maths-m1-dijkstra-360px-1.png` à `-6.png`
- ce rapport

Modifiés :
- `src/content/seances/index.ts`, `src/content/objectives.ts`
- `src/content/referentiel/correspondances.ts`, `src/content/parcours/catalogueErreurs.ts`
- tests : `src/tutor/moteur.test.ts`
- `docs/JOURNAL.md` (étape 50), `docs/maths/mission/JOURNAL-MISSION.md`

## 5. Tests

- `npm test` : 402 tests, 0 échec. Typecheck OK. Lint OK. Serveur inchangé (98 tests).
- L'algorithme est exécuté par le test sur chaque graphe affiché, avec la trace de chaque étape : sommet fixé,
  distances avant et après la mise à jour, première distance reçue, provenances.
- Chaque valeur attendue, chaque chemin et chaque piège en sont déduits ; les autres chemins proposés sont vérifiés
  plus longs ; le « marcheur naïf » est simulé et se trompe là où la séance le dit.
- Parcours par le vrai moteur : les 4 erreurs mènent à leur vérification, leur explication et un nouveau cas ;
  2ᵉ passage = les 9 variantes ; acquis sur deux jours ; une simple répétition n'établit rien.
- Navigateur à 360 px : séance entière avec une distance non remplacée, aucune erreur de page.

## 6. Limites

- Non essayé sur un vrai téléphone.
- Le tableau complet de Dijkstra, tel qu'on le présente à l'examen, se fait sur papier (la séance le dit).
- Graphes orientés et matrices de poids non traités.
- La séance n'est pas encore proposée par l'accueil (phase G).

## 7. Validations humaines nécessaires

Voir la liste distincte dans `JOURNAL-MISSION.md` (point 11) : contenu de la séance et graphes, 4 erreurs du
catalogue, guide de chapitre `maths/graphes`.

## 8. Phase suivante

Pilote 6 : le nuage de points (chapitre Statistiques), avec deux contextes de transfert et des tolérances annoncées
dans l'énoncé. Puis les phases E à H.
