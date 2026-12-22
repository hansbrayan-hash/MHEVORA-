# Programme de mathématiques : comparaison et écarts (phase M0.1)

_Rédigé par MHÉVORA le 20 décembre 2026. Document de travail, à relire par le propriétaire et par un enseignant._

## 1. Texte officiel : où en est-on ?

- **Le texte officiel du programme de Terminale C n'a pas été trouvé.**
  - La base locale de la collecte le classe déjà « introuvable » (`curriculum_references`, `prog-tle-c-mathematiques`).
  - Les nouvelles recherches en ligne du 20 décembre 2026 n'ont rien donné de plus.
  - Seule une référence ancienne est citée sur certains sites : arrêté N°53/D/43/MINEDUC/SG/IGP/ESG de 1998. Son texte n'a pas été trouvé.
- **Sources écartées**, car elles ne permettent pas une comparaison fiable :
  - les programmes ivoiriens (dpfc-ci.net) : ce n'est pas le bon pays ;
  - la liste « Programmes officiels MINESEC » d'un dépôt GitHub tiers : aucune source n'est citée, et elle contient des notions absentes de tout autre document (diagonalisation, Bienaymé-Tchebychev, déterminants).
- **Conséquence** : le référentiel reçu et validé par le propriétaire le 15 décembre 2026 reste **la référence**.
  - Il compte 4 modules, 17 chapitres et 94 sous-chapitres.
  - Il porte toujours la mention `verifiedAgainstOfficialText: false`.
  - **Rien n'a été ajouté ni retiré.** Les écarts ci-dessous sont des **questions**, pas des corrections.
- **Pour lever le doute**, il faut une copie du texte officiel. Les sources possibles :
  - un enseignant ;
  - l'inspection ;
  - un document papier photographié.

## 2. Indice indirect : les sujets collectés (statistiques seulement)

Les sujets collectés ont été utilisés **sans reproduction**, sous forme de comptage de mots-clés :

- 124 documents de mathématiques, dont 57 épreuves de Terminale C avec du texte lisible ;
- leurs droits ne sont pas clarifiés et ils sont en attente de relecture.

Ces chiffres disent ce qui **apparaît** dans ces documents, **pas** ce que le programme exige. L'échantillon a des limites :

- il penche vers les devoirs séquentiels du début d'année ;
- l'extraction du texte est parfois mauvaise.

| Chapitre | Part des 57 épreuves qui l'évoquent |
|---|---|
| Nombres complexes | 42 % |
| Arithmétique | 30 % |
| Suites | 26 % |
| Limites et continuité | 23 % |
| Dérivation | 16 % |
| Espaces vectoriels, logarithme et exponentielle, similitudes, statistiques | 9 % chacun |
| Probabilités | 7 % |
| Coniques, géométrie de l'espace | 5 % chacun |
| Intégrales, équations différentielles, isométries de l'espace | 4 % chacun |
| Barycentres | 2 % |
| Graphes | 0 % |

Quelques détails :

- **Notions présentes** :
  - raisonnement par récurrence : 21 % ;
  - fonctions trigonométriques : 19 % ;
  - fonction réciproque : 12 % ;
  - asymptotes : 11 %.
- **Rien trouvé** pour : diagonalisation, Bienaymé-Tchebychev, loi normale, coloration de graphes, dénombrement, Arctan.
- **Graphes à 0 %** : cela ne prouve pas que le chapitre est hors programme. Il peut être récent, ou traité en fin d'année.

## 3. Écarts relevés : questions pour le propriétaire et un enseignant

| # | Constat | Où | Question posée (aucune modification faite) |
|---|---|---|---|
| E1 | L'étude des **fonctions trigonométriques** (sin, cos, tan : variations, périodicité, dérivées) n'est nommée dans aucun sous-chapitre, alors qu'elle apparaît dans 19 % des épreuves. | référentiel | Est-elle au programme ? Si oui, dans quel sous-chapitre la rattacher (dérivation / représentation graphique ?) |
| E2 | Le **dénombrement** (arrangements, combinaisons « k parmi n ») n'est pas dans le référentiel, mais le cours de probabilités l'enseigne comme outil. | référentiel / cours | Est-ce un prérequis (classe de Première) ou une partie du programme de Terminale C ? |
| E3 | Les **équations de plans et de droites de l'espace** ne sont pas nommées dans le référentiel (seuls l'orientation, les produits vectoriel et mixte, les distances, les aires et volumes le sont). Le cours les utilise déjà (vecteur normal, représentation paramétrique). | référentiel / cours | Sont-elles un prérequis, ou faut-il les rattacher à « distances » ? |
| E4 | Le référentiel cite **y′ + ay = f(x)**, mais le cours ne traite que le second membre constant. | cours | Quels seconds membres f(x) sont attendus (polynôme, exponentielle, trigonométrique) ? |
| E5 | **Convention de signe** : le cours écrit y′ = ay, le référentiel écrit y′ + ay = 0. | cours | Harmoniser sur l'écriture du programme (y′ + ay = 0) ? |
| E6 | Le 2ᵉ ordre **avec second membre** est dans le cours, marqué « approfondissement ». | cours | Le garder comme approfondissement, ou le retirer du parcours principal ? |
| E7 | La **coloration de graphes** n'est pas dans le référentiel, et aucun sujet ne l'évoque. | — | Confirmer qu'elle est hors programme (rien n'est à faire). |
| E8 | Le sous-chapitre s'intitule « TAF/IAF », mais le cours ne présente que l'**inégalité** des accroissements finis. | cours | Le théorème des accroissements finis (égalité) est-il attendu ? |
| E9 | « Fonction réciproque » : le cours ne fait que la **préparer**, alors qu'elle apparaît dans 12 % des épreuves. | cours | Rien à demander : c'est un manque du cours, à combler en M2–M6. |
| E10 | La classification automatique du serveur (`server/src/classify/taxonomy.ts`) ne connaît que **13 chapitres** sur 17 : il manque graphes, barycentres, espaces vectoriels et isométries de l'espace. | serveur | Hors du périmètre de M0 (serveur non modifié) : à corriger plus tard, sur autorisation. |

## 4. Ce qui ne change pas

- Les identifiants des 94 sous-chapitres sont inchangés (historique des élèves).
- Aucune notion n'a été ajoutée sans source.
- Chaque écart ne sera traité qu'après réponse du propriétaire, dans le chapitre concerné (phases M2 à M6).
