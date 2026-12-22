# Rapport — Pilote 2 « Le nombre dérivé » (et domaines de définition)

Date : 21 décembre 2026. Statut : **rédigé, testé, intégré au moteur de séance, vu à 360 px ; en attente de
relecture scientifique humaine.** Rien n'est commité, rien n'est poussé, rien n'est déployé.

## 1. Ce qui était attendu

- Avant tout : traiter les domaines de définition dans la correction (« ln|x| » et « ln x » ne sont pas
  interchangeables), avec des tests sur les domaines, les égalités vraies sous condition et les réponses justes sur une
  partie seulement du domaine.
- Un vrai apprentissage du nombre dérivé : interprétation géométrique, taux de variation, définition, méthodes de
  calcul, exemples corrigés, erreurs fréquentes, applications. Pas une simple suite de calculs.

## 2. Ce qui a été fait

**Domaines** : deux nouveaux verdicts (`domaine-different`, `partielle`) ; contrôle du domaine sur une grille fine ;
comparaison exacte des domaines pour les fractions rationnelles ; prise en compte d'un domaine annoncé dans la question.
L'élève voit pourquoi sa réponse ne convient pas.

**Séance** (37 questions, 32 évaluées, 4 figures) :
1. découverte : vitesse moyenne d'une bille, puis vitesse à un instant ;
2. taux de variation, avec exemple résolu ;
3. sécante : le taux est la pente de la sécante ;
4. définition : limite finie du taux quand h tend vers 0 ; méthode en 4 étapes ;
5. calcul par la définition (x² + x en 2 ; 1/x en 2) ;
6. lecture graphique de f′(a) sur une tangente tracée ;
7. équation de la tangente y = f′(a)(x − a) + f(a), avec contrôle ;
8. dérivabilité : |x| en 0, continue mais pas dérivable ;
9. application : vitesse d'un mobile ;
10. synthèse : les trois visages du nombre dérivé.

5 erreurs fréquentes détectées, chacune avec une question de vérification, une explication ciblée et un nouveau cas.
10 variantes pour un deuxième passage un autre jour.

**Affichage** (profite à toutes les séances) : plus de fraction qui mord sur la ligne suivante ; plus de « ? » ou de
point seul en début de ligne ; fractions lisibles sur téléphone.

## 3. Décisions prises

- Réponse juste seulement sur une partie du domaine : comptée **fausse**, avec la raison affichée (à confirmer, voir 7).
- Ajout d'une question de connaissance (« que désigne f′(a) ? ») : sans elle, le sous-chapitre ne pouvait jamais être
  acquis (défaut trouvé par les tests).
- Nouvel objectif `maths.derivation.o0` ; les objectifs existants du chapitre ne sont pas modifiés.
- L'élève ne rédige pas son calcul de limite dans l'application ; la séance le dit dès le début.

## 4. Fichiers

Nouveaux :
- `src/content/seances/maths-derivation-nombre-derive.ts`
- `src/tutor/derive.test.ts`
- `docs/apercus/maths-m1-nombre-derive-360px-1.png` à `-6.png`

Modifiés :
- `src/math/expression.ts`, `src/math/rationnelles.ts`, `src/math/MathView.tsx`
- `src/tutor/diagnostic.ts`, `src/tutor/validation.ts`
- `src/content/seances/index.ts`, `src/content/programme.ts`, `src/content/objectives.ts`
- `src/content/referentiel/correspondances.ts`, `src/content/parcours/catalogueErreurs.ts`
- tests : `src/math/expression.test.ts`, `src/tutor/formats.test.ts`, `src/tutor/moteur.test.ts`
- `docs/JOURNAL.md` (étape 47), `docs/maths/mission/JOURNAL-MISSION.md`

## 5. Tests

- `npm test` : 385 tests, 0 échec. Typecheck OK. Lint OK.
- Serveur : 98 tests, typecheck OK (serveur non modifié).
- Chaque réponse attendue est recalculée par la définition, indépendamment du texte de la séance.
- Parcours par le vrai moteur : tout juste ; erreur → vérification → explication ciblée → nouveau cas ;
  2ᵉ passage → les 10 variantes ; acquis établi sur deux jours ; une simple répétition n'établit rien.
- Navigateur à 360 px : séance faite en entier, avec une erreur au début, aucune erreur de page.

## 6. Limites

- Non essayé sur un vrai téléphone.
- Pas de rédaction libre du calcul de limite.
- La séance n'est pas encore proposée par l'accueil (phase G).
- La comparaison des expressions non rationnelles (ln, exp, √) reste un contrôle en de nombreux points, pas une preuve.

## 7. Validations humaines nécessaires

Voir la liste distincte dans `JOURNAL-MISSION.md` (points 6 et 7) : contenu de la séance et ses 5 erreurs ; choix
« partiellement juste = faux ».

## 8. Phase suivante

Pilote 3 : intégration par parties. Puis pilotes 4 à 6, puis phases E à H, sans attendre de validation entre les
étapes (décision du 21 décembre).
