# Rapport — Pilote 6 « Nuage de points et ajustement affine »

Date : 21 décembre 2026. Statut : **rédigé, testé, intégré au moteur de séance, vu à 360 px ; en attente de
relecture scientifique humaine.** Rien n'est commité, rien n'est poussé, rien n'est déployé.

## 1. Ce qui était attendu

Le sixième pilote, de type « exploitation de données ». Le gabarit validé demande de **lire** une donnée, de
**calculer** un indicateur et d'**interpréter** le résultat avec prudence. Le cahier des charges M1 ajoute deux
règles :
- le transfert autonome est vérifié dans **deux contextes inédits, de domaines différents** ;
- une valeur approchée n'est acceptée que si **l'énoncé annonce la précision** ; sinon, la comparaison est exacte.

Sous-chapitre visé : `maths/statistiques/ajustement-affine`.

Remarque : je n'ai pas retrouvé dans les fichiers le détail du plan du pilote 6 (séries A, B et C) validé plus tôt.
J'ai appliqué les deux règles écrites dans `docs/maths/m1-cahier-des-charges.md`, en gardant « altitude et
température » comme premier contexte de transfert. **Les séries sont donc à comparer avec ce plan lors de la
relecture.**

## 2. Ce qui a été fait

Séance de 31 questions (26 évaluées), 11 explications, 5 nuages de points. Toutes les données sont **fictives**, et
chaque énoncé le dit.

Déroulé :
1. deux mesures par individu : le nuage de points (série A : heures de révision et note) ;
2. point moyen, variance, covariance ;
3. la droite de régression de y en x, qui passe par G ; une estimation ;
4. le coefficient de corrélation et ce qu'il mesure ;
5. ce que la droite ne dit pas : extrapolation, cause ;
6. synthèse.

5 erreurs suivies, chacune avec une question de vérification, une explication ciblée et un nouveau cas :
- produit des moyennes non retranché ;
- somme non divisée par l'effectif ;
- division par V(y) au lieu de V(x) ;
- droite appliquée au-delà des données ;
- corrélation prise pour une cause. Cette erreur existait déjà dans le catalogue ; je l'ai **réutilisée et
  complétée**, sans créer de doublon.

10 variantes (série B : âge et prix d'une voiture, une droite qui descend). 6 nouveaux cas, répartis sur deux
contextes inédits : **altitude et température**, puis **prix d'un billet et spectateurs**.

## 3. Décisions prises

- La compétence existante `maths.stats.ajustement` est réutilisée. J'ai créé le guide de chapitre
  `maths/statistiques`.
- Seul r est demandé « arrondi au centième », avec une tolérance de 0,005 (la moitié de l'unité de l'arrondi). Les
  autres réponses sont exactes : 17,8 est accepté, 17,7 est refusé.
- La règle « tolérance annoncée dans l'énoncé » est désormais vérifiée pour **toutes** les séances, par la
  validation.
- Un décimal tapé s'affiche maintenant tel quel dans « Ta réponse » (avant : en fraction). La correction est commune
  à toutes les séances.
- Les nuages ont maintenant des graduations écrites.

## 4. Fichiers

Nouveaux :
- `src/content/seances/maths-statistiques-ajustement.ts` ;
- `src/tutor/ajustement.test.ts` ;
- `docs/apercus/maths-m1-ajustement-360px-1.png` à `-6.png` ;
- ce rapport.

Modifiés :
- contenu : `src/content/seances/index.ts`, `src/content/objectives.ts`,
  `src/content/referentiel/correspondances.ts`, `src/content/parcours/catalogueErreurs.ts` ;
- moteur : `src/tutor/validation.ts` (règle des tolérances), `src/tutor/diagnostic.ts` (affichage des décimaux) ;
- tests : `src/tutor/formats.test.ts`, `src/tutor/moteur.test.ts` ;
- captures : première image des planches des pilotes 2 à 5, refaite (elle montrait l'écran de démarrage) ;
- journaux : `docs/JOURNAL.md` (étape 51), `docs/maths/mission/JOURNAL-MISSION.md`.

## 5. Tests

- `npm test` : 408 tests, 0 échec. Typecheck OK. Lint OK. Serveur inchangé.
- Chaque indicateur est recalculé à partir des séries. Le test vérifie aussi que les nuages dessinés et les
  tableaux écrits correspondent à ces séries.
- Chaque réponse piège est recalculée avec l'erreur qu'elle signale.
- Les deux règles du cahier des charges sont vérifiées :
  - les contextes sont inédits : absents du parcours, des variantes et des explications ;
  - tolérance et arrondi annoncé vont toujours ensemble.
- Parcours par le vrai moteur :
  - les 5 erreurs mènent à leur vérification, à leur explication et à un nouveau cas ;
  - au 2ᵉ passage, ce sont les 10 variantes qui sont posées ;
  - l'acquis demande deux jours ;
  - répéter les mêmes questions n'établit rien.
- Navigateur à 360 px : séance entière avec un oubli de x̄², aucune erreur de page.

## 6. Limites

- Pas encore essayé sur un vrai téléphone.
- Les séries ont 5 valeurs. Le tableau complet et l'usage de la calculatrice se travaillent sur papier (la séance
  le dit).
- La droite de x en y est seulement évoquée.
- La séance n'est pas encore proposée par l'accueil (phase G).

## 7. Validations humaines nécessaires

Voir les points 12 et 13 de `JOURNAL-MISSION.md` :
- contenu de la séance et séries fictives ;
- les 4 nouvelles erreurs et l'erreur complétée ;
- le choix des tolérances ;
- la comparaison avec le plan du pilote 6 validé plus tôt.

## 8. Phase suivante

La phase D (six pilotes) est terminée. Phase E : contenu des 94 sous-chapitres et matrice de couverture.
