# Rapport de la phase G — Intégration dans les écrans à 360 px

Date : 22 décembre 2026. Rédigé par MHÉVORA, à relire.

## Constat de départ

- Aucun écran ne lisait le moteur d'orientation : ses décisions (phase F) restaient invisibles pour l'élève.
- La page chapitre (Progression) avait son propre choix des activités, objectif par objectif : un deuxième
  « professeur », contraire à la PARTIE X (« un seul professeur pour décider de la prochaine activité »).
- L'accueil affiché n'avait aucune proposition. L'accueil de la phase 2 (gardé dans le projet, non affiché) avait sa
  propre « suggestion du jour ».
- Les énoncés cités (difficultés, diagnostics) affichaient les formules en texte brut.

## Ce qui a été fait

| Écran | Avant | Maintenant |
|---|---|---|
| Accueil | seulement « à reprendre » | sinon, la proposition du jour : matière, décision, sous-chapitre, raison, « Ouvrir » |
| Page chapitre, « À faire ensuite » | recommandations par objectif | propositions du moteur (décision, raison, activité) ; anciennes recommandations à défaut seulement |
| Page chapitre, prérequis | rien | conseil « sans obligation », jamais de blocage |
| Difficultés, diagnostics | formules en texte brut | formules mises en page (vecteurs avec flèche au-dessus) |

Rien n'a été supprimé : l'accueil de la phase 2 et les recommandations par objectif restent dans le projet. La
suggestion de questionnaire reste utilisée pour les matières sans référentiel (anglais).

## Architecture

Les écrans ne lisent jamais un moteur (règle de la phase 4.0, `architecture.test.ts`). Ils passent par une couche de
lecture du suivi, `src/tracking/propositions.ts`, comme pour `objectives.ts`. Elle ne décide rien : elle garde l'ordre
du moteur (testé). Une seule entrée de la règle a changé : l'orientation a maintenant ce lecteur autorisé.

## Défaut trouvé et corrigé

Le moteur numérote les parties d'un cours à partir de 1 ; l'écran du cours, à partir de 0. La proposition affichait
et ouvrait la partie suivante (« Réduction de sommes vectorielles » au lieu de « Barycentre de points pondérés »). La
partie est maintenant retrouvée par son titre. Un test le vérifie sur toutes les propositions du référentiel.

## Vérification à l'écran (360 px)

Journal construit avec de vraies séances jouées par le moteur : deux jours d'échec en barycentres, une erreur en
produit mixte.

- `docs/apercus/maths-g-accueil-proposition-360px.png` : « Pour aujourd'hui · Mathématiques · Reprendre une erreur »,
  avec la raison complète ;
- `docs/apercus/maths-g-chapitre-a-faire-ensuite-360px.png` : autre approche proposée, la bonne partie du cours ;
- `docs/apercus/maths-g-chapitre-vecteurs-prerequis-360px.png` : énoncé avec vecteurs, propositions du chapitre.

## Tests

517 tests, 0 échec ; typecheck OK ; serveur 98, 0 échec ; lint sans erreur.

## Limites et points pour la phase H

- La page chapitre liste deux fois « Quelle est l'abscisse de G ? » : la question et sa variante ont le même énoncé.
  Ce défaut existait avant la phase G (regroupement des erreurs par question). À traiter en phase H.
- Les autres écrans qui citent des énoncés (bilan de matière, panneau de statistiques) n'ont pas encore les formules
  mises en page. À vérifier en phase H.
- Les durées de reprise et les textes des raisons restent à valider par un enseignant.
