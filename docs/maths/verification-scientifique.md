# Vérification scientifique des contenus de mathématiques (phase M0.2)

_Rédigé par MHÉVORA le 20 décembre 2026. Ce document ne remplace pas la relecture d'un enseignant : il la prépare._

## 1. Principe

- Tout contenu de mathématiques reste **provisoire** tant qu'un enseignant ne l'a pas relu.
  - Dans les données : `review: 'pending'`.
  - À l'écran : « Rédigé par MHÉVORA, à relire par un enseignant ».
- La vérification se fait en **trois niveaux**, du plus automatique au plus humain :

| Niveau | Qui | Ce qui est vérifié |
|---|---|---|
| 1. Automatique | les tests (`npm test`) | Formules bien écrites et lisibles par le rendu mathématique. Réponses attendues vérifiées par le moteur (calcul exact, ou comparaison des valeurs en plusieurs points). Motifs d'erreur toujours faux. Figures valides. Longueurs de texte (allègement). |
| 2. Relecture MHÉVORA | MHÉVORA, à chaque chapitre | Chaque exemple refait à la main. Chaque énoncé comparé à sa forme usuelle (hypothèses complètes). Le vocabulaire et les notations comparés au référentiel. |
| 3. Relecture enseignant | un enseignant de Terminale C | Justesse, niveau attendu, notations en usage au Cameroun, conformité au programme officiel. Seul ce niveau permet de passer `review` à `approved`. |

## 2. Résultat de la relecture MHÉVORA des 17 cours existants (niveau 2)

- **Calculs** : tous les exemples chiffrés des 17 cours ont été refaits (environ 57 exemples). **Aucune erreur de calcul trouvée.**
- **Formules** : les 73 blocs de formules sont tous lus sans erreur par l'analyseur mathématique, après conversion de l'ancienne notation.
- **Imprécisions** : la liste ci-dessous sera traitée chapitre par chapitre (M2 à M6), après avis de l'enseignant.

## 3. Liste des points à faire relire par un enseignant

| # | Cours | Passage | Pourquoi le relire | Proposition (non appliquée) |
|---|---|---|---|---|
| V1 | Dérivation | Théorème « Signe de la dérivée » : « si f′ > 0 (sauf en des points isolés), f est strictement croissante » | Formulation incorrecte : la bonne condition est f′ ≥ 0 sur l'intervalle, f′ ne s'annulant qu'en des points isolés. | « Si f′ ≥ 0 sur I et si f′ ne s'annule qu'en des points isolés, f est strictement croissante sur I. » |
| V2 | Dérivation | Définition « Point d'inflexion » | Le texte donne un **critère** (f″ s'annule en changeant de signe) à la place d'une **définition** (la courbe traverse sa tangente). | Séparer la définition et le critère. |
| V3 | Équations différentielles | Tout le premier ordre | Le cours écrit y′ = ay + b ; le référentiel écrit y′ + ay = 0 et y′ + ay = f(x). Le cas f(x) quelconque manque. | Harmoniser la convention, puis ajouter les seconds membres attendus (voir programme-ecarts.md, E4 et E5). |
| V4 | Suites | « Théorème du point fixe » | L'énoncé est juste (limite d'une suite uₙ₊₁ = f(uₙ) avec f continue), mais ce nom désigne d'habitude un autre théorème. | Le renommer, par exemple « Limite d'une suite récurrente ». |
| V5 | Statistiques | Seuil « \|r\| ≥ 0,87 » | C'est une convention d'usage, pas une règle. Le cours le dit déjà (« ce seuil dépend de l'énoncé ») ; il faut vérifier que ce seuil est bien l'usage au Cameroun. | Garder, après confirmation de l'enseignant. |
| V6 | Coniques | Équation réduite de la parabole | Seule y² = 2px est donnée ; x² = 2py (axe vertical) manque. | Ajouter le second cas. |
| V7 | Nombres complexes | Notation « conj(z) » | Ce n'est pas une notation de classe : on écrit z̄. | Utiliser z̄ partout, avec le rendu mathématique. |
| V8 | Géométrie de l'espace | « repère orthonormé direct » | L'orientation de l'espace (premier sous-chapitre) est utilisée mais jamais expliquée. | Ajouter une partie « Orientation de l'espace ». |
| V9 | Dérivation | Accroissements finis | Seule l'inégalité est présentée (voir programme-ecarts.md, E8). | Selon la réponse de l'enseignant. |
| V10 | Nombres complexes | Racines n-ièmes | Seules les racines n-ièmes **de l'unité** sont traitées, pas celles d'un nombre complexe quelconque. | Compléter. |
| V11 | Intégrales | Changement de variable affine | Il est cité dans le référentiel, mais absent du cours. | Ajouter. |
| V12 | Coniques | Tangente et représentation paramétrique | Ces deux sous-chapitres sont absents ou à peine évoqués. | Ajouter. |

## 4. Procédure pour chaque nouveau contenu (M1 et suivantes)

1. **Rédaction**. Les formules sont écrites dans la notation unique (voir formules-strategie.md). Le contenu porte `review: 'pending'`.
2. **Tests automatiques** (niveau 1) : `npm test`. La validation générale des séances (`src/tutor/validation.ts`) doit renvoyer zéro problème.
3. **Relecture MHÉVORA** (niveau 2) :
   - refaire chaque calcul ;
   - vérifier que chaque théorème a toutes ses hypothèses ;
   - vérifier chaque mauvaise réponse prévue : elle doit être fausse et plausible ;
   - vérifier chaque retour : il doit expliquer sans donner la solution avant le diagnostic.
4. **Fiche de relecture enseignant**, dans ce dossier :
   - la liste des énoncés, des théorèmes et des corrigés à relire ;
   - les choix de notation ;
   - les points incertains signalés explicitement.
5. **Après relecture** : corrections, puis `review: 'approved'`. Ce passage se fait **uniquement** sur décision du propriétaire, après avis de l'enseignant.

## 5. Droits et sujets collectés

- **Aucun sujet collecté n'est reproduit** dans l'application ni dans ces documents.
  - Ils n'ont servi qu'à compter des mots-clés (voir programme-ecarts.md).
  - Leurs droits ne sont pas clarifiés.
- **Les exercices de MHÉVORA sont rédigés par MHÉVORA.** S'inspirer du **type** de question d'un examen reste possible. Recopier un énoncé ne l'est pas.
- **Les données des exercices de statistiques sont dites fictives**, sauf si leur source est citée.
