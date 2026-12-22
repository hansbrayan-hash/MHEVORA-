# Rapport de la phase F — Adaptation et progression

Date : 22 décembre 2026. Rédigé par MHÉVORA, à relire.

## Objectif

Relier les preuves, les états de maîtrise, les révisions, les remédiations et l'orientation, dans le seul moteur
d'orientation existant (`src/tracking/orientation.ts`). Aucun second moteur, aucun second modèle de compétences.

## Ce que l'audit a trouvé

L'audit a joué de vraies séances avec le moteur de séance, puis lu ce que l'orientation proposait.

| Constat | Gravité |
|---|---|
| Un sous-chapitre maîtrisé grâce aux séances ne recevait jamais de révision (rangé en « contenu manquant ») | forte |
| Un élève en échec plusieurs jours de suite recevait toujours la même proposition (boucle) | forte |
| Les sous-chapitres sans cours restaient « en attente » alors qu'une séance guidée les enseigne | moyenne |
| Les huit décisions de la PARTIE X n'étaient pas nommées | faible |
| Vecteurs écrits « →u » (flèche à côté) dans les séances et les figures | moyenne (signalé par le porteur du projet) |

## Ce qui a été fait

1. **Révisions par séance** (`revisions.ts`). Une séance guidée vérifie une révision ; seules les réponses sans aide
   comptent. La séance entière compte comme une seule situation (le transfert doit venir d'ailleurs).
2. **Changement de stratégie** (mathématiques). Le compteur est le nombre de jours d'échec récents (réponses sans
   aide), remis à zéro par un jour entièrement réussi.
   - 1 jour : reprise ordinaire (explication, exemple corrigé).
   - 2 jours : autre approche. Le moyen pas encore essayé passe en premier (cours ou séance guidée).
   - 3 jours : pause. Le sous-chapitre passe après les nouvelles notions (« passer à une autre partie »). Il reste
     visible et accessible.
   - Après 3 jours de pause : retour, avec une autre approche.
3. **Prérequis** : si une reprise piétine et qu'un prérequis indispensable n'est pas acquis, il est proposé juste
   avant. C'est un conseil (« tu restes libre de continuer »), jamais un verrou.
4. **Séance guidée sans cours** : elle réalise les étapes d'exposition quand aucun cours n'existe. Un cours existant
   reste toujours proposé en premier.
5. **Les huit décisions** : `decisionDe(proposition)` donne l'une des huit décisions de la PARTIE X, avec un libellé
   pour les écrans (`LIBELLE_DECISION`).
6. **Vecteurs** : « →u » devient `$\vec{u}$` dans le texte des séances (flèche au-dessus). Dans les figures, la
   flèche est dessinée au-dessus du nom. Les flèches de limite (« x → 2 ») et les arcs de graphe (« A→B ») ne
   changent pas.

## Ce qui est déjà garanti par l'existant (vérifié par les tests)

- Un échec isolé après l'acquisition donne « à revérifier », sans effacer l'acquis (R5).
- Le doute n'est levé que par une question jamais vue, un autre jour (R6). Le moteur de séance choisit les questions
  non vues grâce au journal. S'il n'en reste plus, le manque est signalé comme un manque de contenu, jamais comme une
  faute de l'élève.
- L'inactivité n'efface pas une maîtrise : elle déclenche une révision.

## Tests

- Nouveau : `src/tracking/adaptation.test.ts`, 10 tests avec de vraies séances.
- Trois tests existants adaptés au nouveau comportement, avec la raison écrite dans le test et dans `docs/JOURNAL.md`
  (étape 68).
- Résultat : 510 tests, 0 échec ; typecheck OK ; serveur 98 tests, 0 échec ; lint OK.

## À valider par l'équipe pédagogique

- Les paramètres `PARAMETRES_REPRISE` : 2 jours avant de changer d'approche, 3 jours avant la pause, pause de 3 jours.
- Le choix de limiter le changement de stratégie aux mathématiques (les autres matières n'ont pas encore la couche de
  maîtrise R1 à R11).

## Limites

- Rien de tout cela n'est encore affiché dans les écrans : c'est la phase G.
- Les écrans de suivi reprennent l'énoncé des questions de séance comme libellé. Il faudra vérifier en phase G que
  les formules « $…$ » de ces libellés (vecteurs compris) y sont bien rendues.
