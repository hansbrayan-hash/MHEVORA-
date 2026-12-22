# Rapport de fin de phase E — Complétion des 94 sous-chapitres de mathématiques (Terminale C)

_22 décembre 2026. Tout ce qui est décrit ici est **rédigé par MHÉVORA, à relire par un enseignant**. Rien n'a été
publié, déployé, ni enregistré dans Git (ni commit ni push)._

Vocabulaire employé :
- **rédigé** : le contenu existe ;
- **testé** : chaque réponse attendue et chaque motif d'erreur sont recalculés par un test automatique ;
- **intégré** : la séance est branchée sur le moteur de séance, le référentiel, les objectifs et le catalogue d'erreurs ;
- **relu scientifiquement** : aucun contenu ne l'est encore ;
- **utilisable** : utilisable en démonstration, pas encore à diffuser auprès d'élèves.

## 1. Ce qui était attendu

- Auditer les 94 sous-chapitres et produire une matrice précise de couverture.
- Construire les contenus manquants en respectant les six types de savoirs, les règles de maîtrise R1–R11 et les
  principes pédagogiques validés, sans doublons ni exercices multipliés artificiellement.
- Ne pas modifier le référentiel des 17 chapitres et 94 sous-chapitres.
- Tenir une liste distincte des relectures humaines, avec la note sur le pilote 6.
- Continuer les tests, les vérifications pédagogiques et les contrôles d'affichage à 360 px.

## 2. Ce qui a été fait

**Matrice de couverture** : `docs/maths/couverture-94.md`.
- Elle est générée automatiquement par `node scripts/maths/couverture.cjs`, à partir des données du projet, sans
  estimation.
- Elle distingue « cours présent » et « parcours complet ».
- Un parcours est complet seulement s'il réunit :
  - une séance guidée ;
  - des preuves sur les trois niveaux (2 en connaissance, 2 en compréhension, 3 en application dans 2 situations) ;
  - au moins une erreur cataloguée ;
  - au moins un exemple résolu.

**Séances** : 87 nouvelles séances guidées. Avec les 6 pilotes et la séance existante « Nombres complexes I », chacun
des 94 sous-chapitres a sa séance. Chaque nouvelle séance suit le même gabarit :
- 3 explications, avec deux approches chacune et un exemple résolu ;
- 8 questions de parcours : 2 en connaissance, 2 en compréhension, 4 en application ;
- 8 variantes authentiques : même niveau, nouvelle situation ;
- 2 erreurs suivies, chacune avec sa sonde, son explication ciblée et sa question de transfert ;
- les figures exigées pour les objets géométriques.

**Erreurs** : 156 erreurs nouvelles, rattachées aux questions qui les révèlent. Quelques erreurs déjà présentes dans
le catalogue ont été complétées (détection, source, preuve) au lieu d'être dupliquées.

**Objectifs** : un guide par chapitre. Les nouveaux guides sont arithmétique, espaces vectoriels, limites,
log-exp, équations différentielles, probabilités, barycentres, similitudes, géométrie de l'espace et isométries de
l'espace. Chaque séance correspond à un objectif.

**Tests** : un fichier de vérification scientifique par chapitre, qui recalcule réponses et motifs d'erreur
indépendamment. Le contrôle de gabarit `src/tutor/phaseE.test.ts` s'applique à toutes les séances.

### Matrice de couverture (résumé)

| Chapitre | Sous-chapitres | Parcours complets | Remarque |
|---|---|---|---|
| Arithmétique | 10 | 10 | |
| Nombres complexes | 9 | 9 | racines n-ièmes : cours partiel |
| Espaces vectoriels | 6 | 6 | |
| Limites et continuité | 7 | 7 | fonction réciproque : cours seulement préparé ; asymptotes : cours partiel |
| Dérivation | 5 | 5 | dérivées successives : seulement évoquées dans le cours ; TAF/IAF : cours partiel |
| Logarithmes et exponentielles | 5 | 5 | logarithme décimal : cours partiel |
| Suites | 5 | 5 | suites arithmético-géométriques : cours partiel |
| Intégrales | 9 | 9 | changement de variable affine : pas de cours ; Chasles et linéarité : cours partiel |
| Équations différentielles | 3 | 3 | 1er ordre : cours partiel |
| Statistique à deux variables | 5 | 5 | |
| Probabilités | 5 | 5 | |
| Théorie des graphes | 4 | 4 | |
| Barycentres | 3 | 3 | |
| Similitudes | 3 | 3 | écriture complexe : cours partiel |
| Coniques | 6 | 6 | tangente et représentation paramétrique : pas de cours ; définition bifocale : cours partiel |
| Géométrie de l'espace | 5 | 5 | orientation : seulement évoquée dans le cours |
| Isométries de l'espace | 4 | 4 | |
| **Total** | **94** | **94** | |

« Parcours complet » veut dire que l'élève peut apprendre et être évalué sur les trois niveaux. Cela ne veut pas dire
que le contenu est juste : il faut encore la relecture humaine.

## 3. Décisions prises

- Une séance par sous-chapitre, sans multiplier les exercices : les « nouveaux cas » réutilisent les variantes
  existantes au lieu d'en créer d'autres.
- Quand le cours ne traite pas un sous-chapitre (cours absent ou partiel), la séance porte elle-même le contenu dans
  ses explications. C'est signalé dans l'en-tête du fichier et dans la liste de relecture. **Je n'ai pas modifié les
  cours** : compléter un cours change le produit et doit d'abord être validé.
- Le référentiel des 17 chapitres et 94 sous-chapitres n'a pas été modifié. Aucune donnée pédagogique n'a été
  supprimée.
- Quelques tests existants utilisaient la tangente aux coniques ou le chapitre Isométries de l'espace comme exemples
  de contenu absent. Ils ont été adaptés, et leurs contrôles sont gardés avec d'autres exemples :
  - une clé inexistante reste « absent » ;
  - un sous-chapitre de physique sans exercice reste signalé non évaluable.
- Un outil de contrôle a été corrigé : l'estimation de la largeur des formules mesure maintenant une matrice à sa
  ligne la plus longue, et non à l'ensemble de ses lignes mises bout à bout.

## 4. Fichiers

- Séances : `src/content/seances/maths-*.ts` (94 fichiers, dont 87 nouveaux) ; registre `src/content/seances/phaseE.ts`.
- Erreurs : `src/content/parcours/erreursSeancesE.ts` ; compléments dans `src/content/parcours/catalogueErreurs.ts`.
- Objectifs : `src/content/objectives.ts` ; correspondances : `src/content/referentiel/correspondances.ts`.
- Tests : `src/tutor/*.test.ts`, un fichier par chapitre, plus `phaseE.test.ts`.
- Matrice : `docs/maths/couverture-94.md` ; journaux : `docs/JOURNAL.md` (étapes jusqu'à 67),
  `docs/maths/mission/JOURNAL-MISSION.md`.
- Captures à 360 px : `docs/apercus/maths-e-*.png` (23 captures, au moins une par chapitre).

## 5. Résultats des tests (22 décembre 2026)

| Vérification | Résultat |
|---|---|
| `npm test` (application) | 500 tests, 0 échec |
| `npx tsc --noEmit` (application) | aucune erreur |
| `cd server && npm test` | 98 tests, 0 échec |
| typecheck du serveur | aucune erreur |
| lint des fichiers modifiés | aucune erreur (un avertissement ancien, hors phase E) |
| export web + captures à 360 px | affichage correct sur les écrans capturés |

## 6. Limites et lacunes restantes

1. **Aucune relecture scientifique humaine.** Tous les contenus sont provisoires (`review: 'pending'`).
2. **Cours incomplets.** 16 sous-chapitres ont un cours partiel, seulement évoqué, seulement préparé ou absent. Leur
   séance comble le manque, mais le cours lui-même n'a pas été complété : voir la section 7.
3. **Peu d'entraînement hors séance** : seulement 11 sous-chapitres ont des quiz ou des cartes d'entraînement reliés,
   en plus de leur séance.
4. **Prérequis** : 77 sous-chapitres sur 94 ont des prérequis déclarés ; 17 restent à compléter.
5. **Exemples dans le cours** : 63 sous-chapitres ont un exemple résolu dans le cours ; pour les autres, l'exemple
   n'est que dans la séance.
6. **Affichage** : contrôlé par échantillons (au moins une capture par chapitre), pas encore écran par écran. Le
   contrôle systématique à 360 px est prévu en phase G.
7. **États de maîtrise (phase B)** : testés, mais pas encore affichés dans les écrans (phase G).
8. La taxonomie du serveur, le mode démonstration (D1 à D3), H2.1 et la conversion R1 restent en attente de ta
   décision, comme avant.

## 7. Ce qui demande une validation humaine

Liste complète : `docs/maths/mission/JOURNAL-MISSION.md`, section « Relectures scientifiques humaines à faire »
(points 1 à 32). Les priorités :

1. **Les six pilotes** :
   - récurrence ;
   - nombre dérivé ;
   - intégration par parties ;
   - éléments caractéristiques d'une conique ;
   - Dijkstra ;
   - nuage de points et ajustement affine.
2. **Pilote 6 — note de conformité** : le plan détaillé initial de ce pilote n'a pas été retrouvé. Sa conformité
   complète à ce plan reste à vérifier.
3. **Séances qui portent seules le contenu, car le cours est incomplet** : à relire en premier.
   - racines n-ièmes ;
   - fonction réciproque ;
   - asymptotes ;
   - dérivées successives ;
   - TAF/IAF ;
   - logarithme décimal ;
   - suites arithmético-géométriques ;
   - Chasles ;
   - linéarité ;
   - changement de variable affine ;
   - équations différentielles du 1er ordre ;
   - écriture complexe des similitudes ;
   - définition bifocale ;
   - tangente aux coniques ;
   - représentation paramétrique ;
   - orientation de l'espace.
4. **Conventions à confirmer** :
   - l'ordre des réflexions dans les composées (« P puis P′ ») ;
   - l'orientation des axes pour les rotations ;
   - les tolérances d'arrondi (seul le coefficient r est accepté au centième) ;
   - les formes simplifiées acceptées pour les complexes.
5. **Règles de maîtrise** : les durées de 3 jours (rétention) et de 30 jours (fenêtre Pc1) restent des réglages
   provisoires.
6. **Complément des cours** : faut-il compléter les cours des 16 sous-chapitres ci-dessus ? Cela modifie le produit :
   je ne le fais pas sans ton accord.

## 8. Phase suivante

**Phase F — adaptation** : utiliser les états de maîtrise, les erreurs diagnostiquées et les prérequis pour proposer
à chaque élève la prochaine séance, la révision ou le rappel de prérequis utile. Ensuite :
- **phase G** : intégration dans les écrans, contrôle systématique à 360 px ;
- **phase H** : audit final.
