# M1 — Cahier des charges des six séances pilotes

Validé par le propriétaire le 20 décembre 2026. Ce document complète `criteres-validation.md` et
`formules-strategie.md` ; il ne les remplace pas.

## Organisation

- Six pilotes, **un seul à la fois**, dans cet ordre :
  1. Raisonnement par récurrence (raisonnement et démonstration) ;
  2. Nombre dérivé (concept mathématique) ;
  3. Intégration par parties (technique de calcul) ;
  4. Coniques (objet géométrique) ;
  5. Algorithme de Dijkstra (algorithme) ;
  6. Exploitation des données : statistiques à deux variables, nuage de points.
- À la fin de chaque pilote : un rapport complet, puis une **relecture pédagogique par le propriétaire avant le pilote suivant**.
  Aucun pilote n'est commencé automatiquement.
- Aucun commit, push ou déploiement sans autorisation explicite.

## Critères de qualité communs (rappel)

Chaque pilote doit montrer :
- une progression pédagogique réelle ;
- la compréhension avant l'évaluation ;
- des erreurs diagnostiquées ;
- des adaptations ciblées ;
- un transfert autonome ;
- une distinction entre la réussite assistée et la maîtrise.

## Points ajoutés au cahier des charges

### 1. Pilote 6 : un second contexte de transfert inédit

Le transfert autonome doit être vérifié dans **deux contextes inédits différents**.

La série C (altitude et température) ne compte que pour **un seul** contexte, même si elle donne lieu à plusieurs
questions. Plusieurs questions sur une même série restent une seule situation. Un second jeu de données, d'un autre
domaine et jamais vu dans la séance, doit donc être ajouté.

### 2. Fractions rationnelles : méthode exacte

Pour vérifier une fraction rationnelle, on utilise une méthode exacte :
- comparaison après mise au même dénominateur ;
- contrôle des dénominateurs ;
- respect des domaines de définition.

Une simple évaluation numérique en quelques points n'est **jamais présentée comme une preuve d'égalité**.

À mettre en œuvre avec les mesures de sécurisation du format « expression », au début du pilote 2. Tant qu'elle
n'existe pas, aucune séance ne demande de saisir une fraction rationnelle en réponse libre.

### 3. Nombres décimaux : valeurs exactes et valeurs approchées

Le système distingue :
- les réponses **exactes** ;
- les **approximations autorisées par l'énoncé** (par exemple « arrondir au dixième »).

La vérification dépend de la nature de la réponse attendue :
- valeur exacte attendue : comparaison exacte, sans tolérance ;
- valeur approchée demandée : tolérance égale à la précision demandée par l'énoncé.

Une tolérance n'est jamais ajoutée « par prudence » à une réponse exacte. Le format `nombre` le permet déjà
(`tolerance` absente = comparaison exacte). La règle à tester, au plus tard au pilote 6, est la suivante : toute
question avec tolérance doit annoncer la précision dans son énoncé.

## Pilote 1 — Raisonnement par récurrence : déroulé annoncé

1. **Découverte** : n² − n + 41 est premier pour n = 0, …, 40, mais vaut 41² pour n = 41. Des cas vérifiés ne
   suffisent pas.
2. **Explication de la structure**, par deux approches : les dominos, puis l'implication P(n) ⇒ P(n+1). L'hypothèse
   est supposée pour **un** entier n.
3. **Remettre dans l'ordre** les étapes d'une récurrence.
4. **Exemple résolu** : 1 + 2 + … + n = n(n+1)/2.
5. **Preuve à compléter** : 2ⁿ ≥ n + 1.
6. **Trouver l'erreur** dans une fausse preuve : « 3 divise 4ⁿ + 1 ». L'hérédité est juste, l'initialisation échoue.
7. **Production guidée** : 3 divise 4ⁿ − 1.
8. **Autonomie** : un nouveau cas d'une autre nature, sans indice.

**Limite connue** : l'application évalue la structure et les étapes clés d'une preuve, pas une rédaction libre
complète. La rédaction intégrale reste à faire sur papier et à faire relire par un enseignant.
