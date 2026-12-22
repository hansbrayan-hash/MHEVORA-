# Rapport — Pilote 4 « Les éléments caractéristiques d'une conique »

Date : 21 décembre 2026. Statut : **rédigé, testé, intégré au moteur de séance, vu à 360 px ; en attente de
relecture scientifique humaine.** Rien n'est commité, rien n'est poussé, rien n'est déployé.

## 1. Ce qui était attendu

Le quatrième pilote, de type « objet géométrique ». Le gabarit validé demande :
- une **figure obligatoire** ;
- **lire ou reconnaître** sur une figure ;
- **calculer** un élément caractéristique (le calcul est tapé, pas choisi) ;
- **relier figure et calcul dans un problème** : un même énoncé, avec figure, pour au moins deux questions évaluées.

Sous-chapitre visé : `maths/coniques/elements-caracteristiques`.

## 2. Ce qui a été fait

Séance de 32 questions (28 évaluées), 9 explications, 9 figures. Déroulé :
1. une même famille de courbes : MF = e × MH ; l'excentricité décide de la nature (parabole, ellipse, hyperbole) ;
   la ficelle du jardinier pour l'ellipse (MF + MF′ = 2a) ;
2. l'ellipse sur sa figure : sommets, foyers À L'INTÉRIEUR, c² = a² − b², excentricité, grand axe vertical ;
3. l'hyperbole : foyers AU-DELÀ des sommets, c² = a² + b², asymptotes qui passent par le point (a ; b), retrouver
   l'équation à partir de la figure ;
4. la parabole y² = 2px : foyer à p/2, directrice, sommet au milieu ;
5. un problème : l'arche d'un pont en demi-ellipse (hauteur à 4 m du centre, distance entre les foyers) ;
6. synthèse : les trois coniques côte à côte et les pièges.

4 erreurs fréquentes détectées, chacune avec une question de vérification, une explication ciblée et un nouveau cas :
- prendre un sommet pour un foyer ;
- utiliser la relation de c de l'autre conique ;
- inverser la pente des asymptotes (a/b au lieu de b/a) ;
- placer le foyer de la parabole à p ou à 2p au lieu de p/2.

10 variantes pour un deuxième passage un autre jour (dont une ellipse à grand axe vertical et l'entrée d'un tunnel).
8 nouveaux cas (dont la définition bifocale et une antenne parabolique).

## 3. Décisions prises

- La compétence existante `maths.coniques.elements` est réutilisée (aucune nouvelle compétence).
- Nouveau guide de chapitre `maths/coniques` avec l'objectif `maths.coniques.o0` (il n'en existait pas).
- Les calculs sont tapés ; les QCM servent seulement à lire une figure ou à reconnaître une nature.
- Les valeurs exactes sont demandées (« 2√3 », pas « 3,46 ») ; l'énoncé le dit.
- Les décimaux s'écrivent « 1,8 » dans les contenus : l'afficheur les lit comme un seul nombre. « 1{,}8 »
  donnait « 1, 8 » à l'écran ; corrigé ici et dans la séance du nombre dérivé.
- Un ancien test utilisait « Coniques » comme exemple de chapitre sans objectif : il prend maintenant « Isométries
  de l'espace ». Le test garde le même but.

## 4. Fichiers

Nouveaux :
- `src/content/seances/maths-coniques-elements.ts`
- `src/tutor/coniques.test.ts`
- `docs/apercus/maths-m1-coniques-360px-1.png` à `-6.png`
- ce rapport

Modifiés :
- `src/content/seances/index.ts`, `src/content/objectives.ts`
- `src/content/referentiel/correspondances.ts`, `src/content/parcours/catalogueErreurs.ts`
- `src/content/seances/maths-derivation-nombre-derive.ts` (écriture des décimaux)
- tests : `src/tutor/moteur.test.ts`, `src/tracking/objectives.test.ts`
- `docs/JOURNAL.md` (étape 49), `docs/maths/mission/JOURNAL-MISSION.md`

## 5. Tests

- `npm test` : 397 tests, 0 échec. Typecheck OK. Lint OK. Serveur : 98 tests, typecheck OK.
- Chaque valeur attendue (c, excentricité, asymptote, foyer, directrice, hauteur d'arche) est recalculée à partir
  des paramètres de l'équation.
- Chaque réponse piège est recalculée avec l'erreur qu'elle signale.
- Les figures sont vérifiées : les courbes tracées sont bien les coniques annoncées, les sommets sont sur la
  courbe, les foyers sont à la distance c du centre, le point M de l'arche est à la hauteur attendue.
- Parcours par le vrai moteur : les 4 erreurs mènent à leur vérification, leur explication et un nouveau cas ;
  2ᵉ passage = les 10 variantes ; acquis sur deux jours ; une simple répétition n'établit rien.
- Navigateur à 360 px : séance entière avec une confusion foyer/sommet, aucune erreur de page.

## 6. Limites

- Non essayé sur un vrai téléphone.
- Équations réduites seulement : réduire une équation (compléter les carrés) et tracer une conique se font sur
  papier (la séance le dit).
- Tangentes, représentation paramétrique et définition bifocale détaillée : autres sous-chapitres.
- La séance n'est pas encore proposée par l'accueil (phase G).

## 7. Validations humaines nécessaires

Voir la liste distincte dans `JOURNAL-MISSION.md` (point 10) : contenu de la séance et figures, 4 erreurs du
catalogue, guide de chapitre `maths/coniques`.

## 8. Phase suivante

Pilote 5 : l'algorithme de Dijkstra (chapitre Graphes). Puis le pilote 6 (nuage de points), puis les phases E à H.
