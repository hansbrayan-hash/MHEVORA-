# Rapport — Phase I : consolidation du parcours Mathématiques Terminale C

22 décembre 2026. Rien n'a été commité, poussé, déployé ni publié.

Ce rapport ne concerne **que les mathématiques**. Les autres matières n'ont pas reçu l'adaptation mathématique :
- pas de séances guidées ;
- pas de couche de maîtrise R1 à R11 ;
- pas de remédiation par erreur de séance.

Elles restent dans leur état antérieur et ne doivent pas être considérées comme couvertes.

---

## 1. Les 5 objectifs sans séance

**Constat.** Ces cinq objectifs ne pouvaient jamais être maîtrisés : aucune séance n'évaluait leurs trois niveaux.

| Objectif | Ce qui les évaluait |
|---|---|
| Complexes o1 (« utiliser les différentes formes ») | uniquement des questionnaires ou des cartes |
| Complexes o2 (« résoudre des équations dans ℂ ») | uniquement des questionnaires ou des cartes |
| Dérivation o1 (« calculer des dérivées ») | uniquement des questionnaires ou des cartes |
| Dérivation o2 (« étudier une fonction ») | uniquement des questionnaires ou des cartes |
| Suites o4 (« rédiger une récurrence ») | rien de vérifiable automatiquement |

Conséquence : les chapitres Complexes, Dérivation et Suites ne pouvaient jamais être « Maîtrisés ».

**Rôle pédagogique.** Les quatre premiers sont des **objectifs de synthèse** : ils regroupent des savoir-faire que d'autres objectifs du même chapitre travaillent déjà, chacun avec sa séance.

| Objectif de synthèse | Se travaille dans |
|---|---|
| Complexes o1 | module (o4), argument (o5), forme exponentielle (o6) |
| Complexes o2 | second degré (o9), racines n-ièmes (o8) |
| Dérivation o1 | composée (o4), dérivées successives (o3) |
| Dérivation o2 | représentation graphique (o6) |

**Correction (sans séance redondante).**
- Un champ `travailleDans` relie chaque synthèse à ses objectifs.
- L'état d'une synthèse découle de ces objectifs. Elle n'est maîtrisée que si **tous** le sont, et si elle n'a aucune erreur non résolue.
- Ses propres preuves ne sont jamais effacées : questionnaires et cartes restent comptés.
- Suites o4 (rédaction d'une récurrence) reste **jamais maîtrisable par l'application**, principe validé. Le champ `horsApplication` l'affiche avec la phrase « se vérifie sur papier, par ton enseignant ». Il la sort du décompte du chapitre et la relie à « Comprendre la structure d'une récurrence » (o6).
- L'écran du chapitre affiche « Se travaille dans » avec l'état de chaque objectif lié. Le résumé indique « N objectif(s) se vérifie(nt) sur papier ».

**Lacune supplémentaire trouvée par les nouveaux tests : Suites o2 (« somme de termes consécutifs »).**
- Aucune question du parcours n'évaluait la *compréhension* : la seule, `t-termes`, n'est posée qu'après une erreur.
- Un élève qui ne se trompe jamais ne pouvait donc pas maîtriser cet objectif.
- Corrigé par une question de compréhension « combien de termes ? » (`q-termes`) et sa variante (`v-termes`), dans la séance existante. Elles visent l'erreur déjà cataloguée « compter un terme de moins ».
- Résultat vérifié : **les 17 chapitres** peuvent désormais atteindre « Maîtrisé » après deux jours sans faute, et jamais en un seul jour (R1).

## 2. Remédiation : erreur confirmée, difficulté probable, information insuffisante

**Constat.** Pour le produit mixte, deux cartes « Reprendre une erreur » s'affichaient :
- la première reposait sur un indice vu dans deux activités (difficulté *probable*) ;
- la seconde reposait sur un seul indice (simple *hypothèse*), mais était présentée comme une erreur.

**Correction.**

Chaque conseil porte maintenant son fondement, avec un libellé distinct :

| Fondement | Libellé affiché |
|---|---|
| erreur identifiée sans ambiguïté | « Reprendre une erreur confirmée » |
| même indice dans ≥ 2 activités | « Travailler une difficulté probable » |
| un seul indice | « Vérifier un point encore incertain » |
| échecs sans erreur cataloguée | « Reprendre une difficulté » |

Les 8 décisions du professeur (PARTIE X) sont inchangées : seul le libellé précise sur quoi repose la décision.

Quand une notion est déjà en reprise (erreur ou difficulté), une hypothèse sur la même notion **attend** au lieu d'ouvrir une seconde carte :
- la raison l'annonce : « Une autre piste, encore incertaine (un seul indice), sera vérifiée ensuite » ;
- l'hypothèse est conservée dans `hypothesesEnAttente` ;
- elle n'est jamais rangée parmi les erreurs.

Le test de bout en bout sur les 94 séances a trouvé un second cas, corrigé de la même façon : « Reprendre une difficulté » et « Vérifier un point incertain » apparaissaient ensemble sur la même notion (raisonnement par récurrence).

Hors reprise, le principe validé en phase 4 reste appliqué : « l'hypothèse ne retire rien ». La notion en découverte garde sa carte, et la vérification ciblée s'y ajoute.

La raison d'une difficulté probable dit maintenant : « c'est une difficulté probable, pas encore une certitude ».

## 3. Prérequis à l'ouverture directe d'une séance

**Correction.** Quand l'élève ouvre une séance dont un prérequis important n'a pas encore été travaillé, une carte « Conseil, sans obligation » s'affiche avant la séance :
- elle nomme au plus 2 notions, les prérequis indispensables directs d'abord ;
- elle propose un lien vers la séance de chaque notion ;
- elle dit : « Tu peux commencer quand même : si tu bloques, travaille cette notion d'abord. »

La fonction `conseilAvantSeance` est en lecture seule :
- elle n'écrit rien dans le journal et ne change aucun état ;
- la séance démarre exactement comme avant ;
- il n'y a aucun blocage.

Elle utilise le graphe des prérequis du moteur unique : pas de second moteur.

Aucun conseil n'est donné pour une notion de départ, ni quand les prérequis ont été travaillés.

## 4. Vocabulaire

**Constat.** « Compétence confirmée » et « objectif maîtrisé » désignaient le même degré de réussite avec deux mots. « Confirmée » servait aussi pour les erreurs.

**Terminologie appliquée.**

| Terme | Sens |
|---|---|
| **maîtrisé(e)** | degré de réussite, pour une compétence comme pour un objectif |
| **confirmée** | réservé aux erreurs (« erreur confirmée ») |

L'aide de lecture du bilan explique :
- ce qu'est une compétence (savoir-faire large) et un objectif (découpage plus précis, suivi à part) ;
- la différence entre « erreur confirmée », « difficulté probable » et « point incertain ».

Les distinctions internes ne changent pas : règles de confirmation (3 réussites, 2 contextes, 2 jours), états `acquired` et `mastered`, preuves. Un test empêche le retour de « compétence confirmée » dans les écrans.

## 5. Bornes des intégrales

**Constat confirmé.** La borne supérieure touchait le crochet haut du signe ∫, en bloc comme en ligne, à 320 et 360 px.

**Correction** dans `src/math/layout.ts` :
- la correction italique du signe passe de 0,12 à 0,2 fois la taille, ce qui décale la borne supérieure ;
- la borne inférieure garde sa place.

Le test vérifie un écart d'au moins 0,28 × taille entre les deux bornes, en bloc et en ligne. Le résultat a été vérifié visuellement sur des captures agrandies.

## 6. Les 16 cours partiels ou absents

Chaque séance contient déjà 5 explications ou plus, avec exemples résolus. L'analyse a donc séparé deux cas :
- celui où la séance suffit ;
- celui où l'élève risque vraiment de manquer d'un cours : définition, théorème ou méthode absents de toute trace écrite à relire.

**Complétés (9 sous-chapitres, 7 cours).** Il s'agit de compléments courts : énoncé, méthode, un exemple, un avertissement. Chacun est placé dans la partie du cours qui convient, sans décaler la numérotation existante.

| Sous-chapitre | Ce qui a été ajouté | Cours |
|---|---|---|
| changement de variable affine | formule, exemple ∫₀¹ (2x + 1)³ dx = 10, bornes et facteur 1/α | Intégrales, partie 2 |
| tangente à une conique | règle du dédoublement (3 coniques), exemple | Coniques, partie 5 |
| représentation paramétrique | 3 paramétrages, t ≠ angle (Ox, OM) | Coniques, partie 5 |
| théorème des accroissements finis | énoncé (il manquait : seule l'inégalité figurait) | Dérivation, partie 2 |
| dérivées successives | définition, exemple sin x et e²ˣ, lien avec la convexité | Dérivation, partie 2 |
| orientation de l'espace | base directe (main droite), effet d'un échange ou d'un opposé | Géométrie de l'espace, partie 2 |
| fonction réciproque | définition, propriétés, symétrie y = x, exemple, f⁻¹ ≠ 1/f | Limites, partie 4 |
| racines n-ièmes d'un complexe quelconque | formule générale, exemple z³ = 8i | Complexes, partie 4 |
| suites arithmético-géométriques | méthode du point fixe, exemple qui converge vers 4 | Suites, partie 3 |

**Laissés en l'état (la séance apporte l'essentiel, le cours en donne la trace).** Ils restent honnêtement marqués « partiel » dans la cartographie :
- asymptotes (branches paraboliques) ;
- logarithme décimal ;
- relation de Chasles et linéarité ;
- équations différentielles y′ + ay = f(x) ;
- écriture analytique des similitudes ;
- définition bifocale.

**Bilan de couverture des 94 sous-chapitres.**

| Niveau de couverture | Avant | Après |
|---|---|---|
| couvert | 71 | 79 |
| couvert par combinaison | 7 | 8 |
| partiel | 10 | 7 |
| préparé seulement | 1 | 0 |
| évoqué seulement | 2 | 0 |
| sans cours | 3 | 0 |

Les deux notes « attention » nouvelles décrivent des erreurs déjà présentes au catalogue (issues des séances). Elles sont enregistrées comme examinées, sans doublon.

Tous les compléments portent la mention « rédigé par MHÉVORA, à relire ».

## 7. Sauvegarde et réassemblage (lecture seule)

Rien n'a été restauré, remplacé ni supprimé. Le seul ajout est un fichier d'empreinte pour l'archive du 21 décembre, qui n'en avait pas.

Archive du 19 décembre (`mhevora-sauvegarde-2026-12-19T11-12-59Z.tar.gz`) :
- empreinte SHA-256 conforme ;
- `gzip -t` OK ;
- la liste des fichiers correspond **exactement** au manifeste : 2 762 fichiers, 0 différence ;
- les 14 parties sont conformes à `parties.sha256` ;
- leur concaténation redonne exactement l'archive (même empreinte).

Archive « avant mission maths » du 21 décembre :
- `gzip -t` OK ;
- empreinte calculée et enregistrée à côté (c9c0d21c…05cf8).

**Risque réel.** Tout le travail de la mission mathématiques (phases A à I) existe **uniquement** dans ce conteneur de travail, qui peut être effacé à la fin de la session : 217 fichiers modifiés ou nouveaux, non commités. Les deux sauvegardes datent d'avant ce travail.

Pour le protéger, il faut ton autorisation pour l'une de ces solutions :
- un commit sur une branche dédiée ;
- une nouvelle archive téléchargée sur ton PC.

**Réassemblage sous Windows :** toujours pas confirmé de ton côté. Les parties et les archives sont donc toutes conservées.

---

## Résultats des tests

| Vérification | Résultat |
|---|---|
| `npm test` | **539 tests, 0 échec** (528 avant la phase I) |
| Nouveaux tests (`src/tracking/consolidation.test.ts`, 11 tests, vrai moteur de séance) | OK |
| Typecheck application | OK |
| Serveur : tests | 98 tests, 0 échec |
| Serveur : typecheck | OK |
| Lint des fichiers modifiés | 0 nouvelle erreur |

Ce que couvrent les nouveaux tests :
- I1 : synthèses ; les 17 chapitres maîtrisables ; o4 jamais maîtrisée ; une synthèse incomplète n'est jamais maîtrisée ;
- I2 : produit mixte de bout en bout ; balayage des 94 séances ;
- I3 : lecture seule, pas de blocage, aucun conseil quand ce n'est pas utile ;
- I4 : vocabulaire ;
- I6 : couverture et références des parties de cours.

Le lint signale 2 erreurs et 1 avertissement, **déjà présents dans la dernière version commitée** (AskPanel, ChapterProgressScreen). Ils ne viennent pas de cette phase.

Tests existants mis à jour, parce qu'ils décrivaient l'ancien état :
- dérivées successives, tangente et orientation n'étaient plus « sans cours » ou « évoqué seulement » ;
- 39 notes « attention » au lieu de 36 ;
- la synthèse dérivation o1 dans le test « flashcards seules ».

**Régressions** : aucune connue. Le comportement validé en phase 4 (« l'hypothèse ne retire rien » hors reprise) a été conservé : une première version trop large l'aurait cassé, et les tests existants l'ont signalé.

## Écrans à 320 et 360 px

Vérifié dans Chromium, en émulation de téléphone Android (pas d'émulateur natif disponible ici) :
- la carte de conseil de la séance ;
- la synthèse « Se travaille dans » ;
- la rédaction « se vérifie sur papier » ;
- les libellés de remédiation (accueil et page chapitre) ;
- les compléments de cours ;
- les bornes d'intégrale.

Le parcours complet des 24 écrans a été relancé. Les résultats chiffrés sont dans le journal (étape 71). Captures : `docs/apercus/maths-i-*.png`.

## Ce qui demande encore une validation humaine

1. **Relecture par un enseignant des 9 compléments de cours** et des 2 nouvelles questions (`q-termes`, `v-termes`).
2. **Les rattachements des synthèses** : par exemple, est-ce que « résoudre des équations dans ℂ » se réduit bien au second degré et aux racines n-ièmes ?
3. Le choix de considérer comme suffisants les 6 cours encore « partiels ».
4. La formulation des libellés de fondement et de la carte de conseil, à tester auprès de vrais élèves.
5. Les points ouverts des phases précédentes, non traités ici :
   - TalkBack ;
   - un vrai téléphone Android ;
   - la synchronisation serveur ;
   - les questions de convention listées dans le journal de mission.

## Restent ouverts, et pourquoi

- **Rédaction d'une récurrence** : jamais maîtrisable dans l'application, par principe validé. Elle se corrige sur papier.
- **6 sous-chapitres « partiels »** : leur séance porte l'essentiel. Les compléter ferait glisser vers le manuel scolaire.
- **Sauvegarde du travail de la mission** : attend ton autorisation (commit ou archive téléchargée).
- **Réassemblage sous Windows** : attend ta confirmation.
- **Autres matières** : hors de cette mission ; l'adaptation mathématique ne s'y applique pas.

## Ce qui est réellement prêt pour une première expérimentation

Une première expérimentation **encadrée** du parcours Mathématiques Terminale C est techniquement possible, avec un petit groupe d'élèves et un enseignant qui relit les contenus :
- les 94 sous-chapitres sont couverts par une séance guidée et par une trace écrite ;
- le moteur unique propose la prochaine activité, avec un fondement honnête (erreur confirmée, difficulté probable, point incertain) ;
- les prérequis conseillent sans bloquer ;
- les 17 chapitres peuvent être maîtrisés selon R1 à R11 ;
- l'historique des preuves n'est jamais réécrit.

Conditions avant de la lancer :
1. Sauvegarder le travail (ton autorisation).
2. Faire relire les contenus marqués « à relire ».
3. Tester sur un vrai téléphone Android.
