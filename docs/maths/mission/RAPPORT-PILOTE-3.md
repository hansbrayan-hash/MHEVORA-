# Rapport — Pilote 3 « L'intégration par parties »

Date : 21 décembre 2026. Statut : **rédigé, testé, intégré au moteur de séance, vu à 360 px ; en attente de
relecture scientifique humaine.** Rien n'est commité, rien n'est poussé, rien n'est déployé.

## 1. Ce qui était attendu

Le troisième pilote, de type « technique de calcul ». Le gabarit validé demande trois choses :
- faire **choisir** la méthode (et, ici, le rôle de u et de v′) ;
- faire **mener le calcul** par l'élève : il écrit le résultat, il ne le choisit pas dans une liste ;
- faire **reprendre une étape intermédiaire** : trouver où un calcul s'est trompé.

## 2. Ce qui a été fait

Séance de 33 questions (29 évaluées), 10 explications, 1 figure. Déroulé :
1. découverte : l'aire sous la courbe de x eˣ ; un produit n'a pas de primitive « toute faite » ; la dérivée d'un
   produit donne l'idée ;
2. la formule, et ce qu'on fait de chaque fonction (u est dérivée, v′ est intégrée) ;
3. quand l'employer, et quand ne PAS l'employer (forme u′eᵘ) ; comment choisir u ;
4. un calcul complet tapé par l'élève (∫₀^π x sin x dx = π) ;
5. le crochet aux deux bornes, le signe moins, l'astuce v′ = 1 pour ln x ;
6. trouver l'étape fausse d'un calcul d'élève ;
7. un calcul en deux temps : le crochet, puis la fin ;
8. primitives par parties, toujours vérifiées en dérivant ;
9. synthèse : méthode en 5 étapes, pièges, deux intégrations de suite pour x² eˣ.

4 erreurs fréquentes détectées, chacune avec une question de vérification, une explication ciblée et un nouveau cas :
mauvais choix de u, crochet à une seule borne, signe moins oublié, v obtenue en dérivant v′.
10 variantes pour un deuxième passage un autre jour.

## 3. Décisions prises

- Tous les résultats de calcul sont **tapés** (format expression), y compris les valeurs avec e et π : un test le
  vérifie.
- Une valeur approchée (« 7,389 » pour e²) n'est pas acceptée comme valeur exacte : elle est redemandée.
- Nouvelle compétence `maths.integrales.parties` et nouveau guide de chapitre `maths/integrales` (il n'existait pas) ;
  la compétence existante `maths.integrales.calcul` n'est pas modifiée.
- Défauts d'affichage vus à l'écran corrigés pour toutes les séances : point final en double dans les pistes
  d'erreur (désormais interdit par la validation), « e^x » affiché « eˣ ».

## 4. Fichiers

Nouveaux :
- `src/content/seances/maths-integrales-parties.ts`
- `src/tutor/parties.test.ts`
- `docs/apercus/maths-m1-integration-parties-360px-1.png` à `-6.png`

Modifiés :
- `src/content/seances/index.ts`, `src/content/programme.ts`, `src/content/objectives.ts`
- `src/content/referentiel/correspondances.ts`, `src/content/parcours/catalogueErreurs.ts`
- `src/tutor/validation.ts` (règle du point final), `src/features/seance/SeanceScreen.tsx` (exposants x et n)
- `src/content/seances/maths-derivation-nombre-derive.ts` (libellés sans point final)
- tests : `src/tutor/formats.test.ts`, `src/tutor/moteur.test.ts`
- `docs/JOURNAL.md` (étape 48), `docs/maths/mission/JOURNAL-MISSION.md`

## 5. Tests

- `npm test` : 391 tests, 0 échec. Typecheck OK. Lint OK. Serveur : 98 tests, typecheck OK.
- Chaque intégrale attendue est recalculée par intégration numérique, sans passer par le calcul de la séance.
- Chaque primitive est vérifiée en la dérivant.
- Chaque réponse piège est recalculée avec l'erreur qu'elle signale (et une seule).
- Parcours par le vrai moteur : les 4 erreurs mènent à leur vérification, leur explication et un nouveau cas ;
  2ᵉ passage = les 10 variantes ; acquis sur deux jours ; une simple répétition n'établit rien.
- Navigateur à 360 px : séance entière avec une erreur de signe, aucune erreur de page.

## 6. Limites

- Non essayé sur un vrai téléphone.
- Pas de rédaction libre : l'élève tape des résultats ; la séance demande d'écrire les étapes sur papier.
- Le changement de variable affine et le calcul d'aires sont d'autres sous-chapitres, non traités ici.
- La séance n'est pas encore proposée par l'accueil (phase G).

## 7. Validations humaines nécessaires

Voir la liste distincte dans `JOURNAL-MISSION.md` (points 8 et 9) : contenu de la séance, 4 erreurs du catalogue,
guide de chapitre `maths/integrales`.

## 8. Phase suivante

Pilote 4 : les coniques (objet géométrique : figure obligatoire). Puis pilotes 5 (Dijkstra) et 6 (nuage de points),
puis phases E à H.
