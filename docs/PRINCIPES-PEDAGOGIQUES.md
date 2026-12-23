# Comment MHÉVORA enseigne — principes valables pour toutes les matières

Ces règles viennent des tests du propriétaire sur téléphone (22 et 23 décembre 2026). Elles valent pour **toutes les
matières, tous les chapitres et tous les sous-chapitres**. Toute nouvelle séance (maths, physique, chimie, autres) doit
les respecter. Le moteur de séance (`src/tutor/moteur.ts`) en applique une partie automatiquement ; le reste dépend
de la façon d'écrire le contenu.

## 1. Avant d'apprendre

- La page d'ouverture liste les **objectifs** de la séance.
- **Rien n'est demandé avant d'être enseigné.** L'explication principale (approche 0) contient tout ce que les
  questions qui la suivent demandent.
- Toute nouvelle notation est **définie avant d'être utilisée**. Exemple : avant les règles du conjugué, écrire
  « $z$ et $z'$ sont deux nombres complexes quelconques ; $\bar z$ est le conjugué de $z$, $\bar{z'}$ celui de $z'$ ».

## 2. Enseigner

- **Partir de l'ancien pour aller au nouveau** : chaque nouvelle notion rappelle la notion déjà connue dont elle
  part, avec une **transition directe** (« on sait que $i^2 = -1$ ; pour $i^4$, on réutilise ce résultat »).
- Chaque geste a son **pourquoi** (« $i^4 = i^2 \times i^2$, pourquoi : $a^n \times a^m = a^{n+m}$ »).
- **Exemples très simples** : l'élève doit comprendre l'exemple sans avoir à réfléchir avant. L'exemple montre la
  méthode, pas une difficulté de plus. Trois ou quatre étapes, chacune avec son pourquoi.
- « Je n'ai pas compris » donne une version **plus simple** (image concrète, idée en une phrase), pas une version
  plus savante.
- Un **repère** clair pour éviter les pièges : par exemple « le repère, c'est le $i$ : le nombre collé à $i$ est la
  partie imaginaire, quel que soit l'ordre d'écriture ».
- Les exercices où l'on **range des éléments dans des catégories, avec des étiquettes**, plaisent : à utiliser
  dans toutes les matières quand la notion s'y prête.
- **Question de transition** (qui combine des notions qu'on vient de découvrir) : un **indice affiché d'office** en
  bas de la question (champ `indice`), qui montre par où commencer sans donner le résultat. Exemple, pour
  $x^2 = -4$ : « $-4 = 4 \times (-1)$. Et $-1$, c'est quel nombre au carré ? ».

## 3. Quand l'élève se trompe

- À l'écran, seulement : **« Ce n'est pas la réponse attendue. »** + **pourquoi ce choix est faux**, sans donner la
  bonne réponse. **Aucun commentaire sur le diagnostic** (« cette réponse peut avoir une cause précise… »,
  « piste possible… », « je ne reconnais pas cette erreur… ») : ces phrases ont été retirées du moteur.
- **On clarifie d'abord, puis on questionne.** Après une erreur, l'élève est déjà sous pression : avant toute autre
  question, le point du cours d'où l'on part est remontré (rappel du cours, fait automatiquement par le moteur).
- Ensuite, **on reprend la méthode ensemble, pas à pas** : une petite question par étape (question de raisonnement,
  puis questions de guidage `accompagnement.guidage`), chacune **expliquée aussitôt, avec son pourquoi**, ce qui
  fait la transition vers l'étape suivante.
- Pour chaque étape, **réutiliser ce qui a déjà été trouvé** (« juste avant, tu as calculé $i^4$ : combien vaut-il ? »).
- À la fin, l'élève **refait lui-même la question du départ** et arrive au résultat. La correction complète ne vient
  que s'il se trompe encore, suivie d'un autre cas pour s'entraîner.
- Ne jamais **plaquer une réponse** sans dire pourquoi on fait ce geste.

## 4. Ce qui ne change pas

- Un seul moteur pédagogique, un seul modèle de compétences.
- L'élève reste libre de choisir son chapitre (les prérequis donnent des conseils, jamais de blocage).
- Le contenu reste marqué « Rédigé par MHÉVORA, à relire par un enseignant ».
