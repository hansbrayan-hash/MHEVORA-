# ENERGY 01 v2 — « Tu veux comprendre » · storyboard seconde par seconde

Nouvelle version de la publicité de référence ENERGY 01, après les retours du propriétaire :

1. Moins de chimie : le LAB n'occupe plus que 3 s, présenté comme un exemple.
2. Les possibilités réelles de MHÉVORA dans plusieurs matières :
   - matières ;
   - apprentissage ;
   - exercices en physique, philosophie, anglais, informatique, histoire-géographie et maths ;
   - progression ;
   - LAB.
3. Un vrai parcours émotionnel : difficulté → découverte → confiance → erreur → compréhension → satisfaction.
4. Une montée visuelle et sonore de 4 s avant le logo.

La version 1 (`../mhevora-energy-01/`) est conservée telle quelle.

**Format** : 33,1 s · 9:16 · 1080 × 1920 · 30 i/s · 120 BPM (1 temps = 0,5 s). Aucune voix : le texte est la voix.

## L'histoire en une phrase

Elle bloque → MHÉVORA s'ouvre → elle découvre un espace pour chaque matière → elle s'entraîne, ça passe → une erreur en maths, mais elle comprend pourquoi → elle manipule dans le LAB → elle reprend son exercice et comprend → elle progresse partout → « Tu ne veux pas juste réviser. Tu veux comprendre. » → MHÉVORA.

## Plan par plan

| Temps | Acte | Image (toutes les interfaces sont réelles) | Mot-choc | Son |
|---|---|---|---|---|
| 0–1 | Difficulté | Cahier : elle écrit | TU **RÉVISES.** | Impact, battement |
| 1–2 | | Elle efface (whip) | TU **EFFACES.** | Whoosh, tic-tac |
| 2–3 | | Elle réécrit (whip) | TU **RECOMMENCES.** | Whoosh |
| 3–4 | | Visage : soupir | …ET TU **BLOQUES.** | Claps en crescendo |
| 4–5 | | Plongée dans le téléphone | ET SI… | Riser, silence de 0,125 s |
| 5–6 | Découverte | Vraie animation d'ouverture | — | **DROP**, impact |
| 6–7 | | Vraie grille des matières | TOUTES TES **MATIÈRES.** | Whoosh |
| 7–9 | | 4 vrais espaces matières, un par temps : Physique, Philosophie, Anglais, Informatique | UN ESPACE **POUR CHACUNE.** | Coupes sur le temps |
| 9–10 | | Vrai onglet « Apprendre » | **APPRENDS.** | Clic |
| 10–12,5 | Confiance | 5 vraies réussites, une par temps : physique (MRUV), philosophie (problématique), anglais (present perfect), informatique (boucle), carte d'histoire-géographie (1er janvier 1960) | **TU T'ENTRAÎNES.** puis ÇA **PASSE.** | Clics des vrais touchers |
| 12,5–13,5 | Erreur | Vraie question de maths sur les suites | ET LÀ… | Groove |
| 13,5–14 | | Réponse fausse, secousse | **FAUX ?** | Impact, la musique se creuse |
| 14–16 | Compréhension | Vraie explication surlignée | TU COMPRENDS **POURQUOI.** | Groove |
| 16–19 | | MHÉVORA LAB : coulée, virage de couleur, courbe (étiquette « exemple : chimie ») | **MANIPULE.** **OBSERVE.** **COMPRENDS.** | Whooshes |
| 19–21 | | Retour au cahier : la bonne démarche | TU REPRENDS TON EXERCICE. → ET CETTE FOIS… | Pause du groove, riser |
| 21–22 | Satisfaction | Son sourire | TU **COMPRENDS.** | Impact, le groove revient |
| 22–23 | | Vraie « Progression » : anneau de réussite | TU **PROGRESSES.** | Clic |
| 23–24 | | Vraie liste « À reprendre » : histoire-géo, info, anglais, philo, physique | DANS TOUTES TES **MATIÈRES.** | Whoosh |
| 24–26 | **Montée** | 8 flashs de 0,25 s de tout le parcours : matière, réussite, sourire, LAB, explication, progression, logo | TU NE VEUX PAS / JUSTE ~~RÉVISER.~~ | Grosse caisse qui se resserre, roulement qui accélère, nappe qui s'ouvre |
| 26–28 | | Fond bleu, mots géants, pulsations de plus en plus serrées, éclat blanc | TU VEUX → **COMPRENDRE.** | Riser, impact à 26,75, silence de 0,25 s |
| 28–33,1 | Marque | 3 barres → logo → flamme → COMPRENDRE. MAÎTRISER. PROGRESSER. → « MHÉVORA — Une autre façon d'apprendre. » → « Découvre MHÉVORA » | — | **Impact**, pops, accord final lumineux |

## Règles respectées

- **Écrans réels uniquement** : profil de démonstration fictif « Aïcha ». Les nouvelles captures (`capture/matieres.cjs`) viennent d'une vraie utilisation de l'application web locale.
  - Les réponses aux exercices ont été réellement données.
  - La progression affichée est celle que l'application a réellement calculée ensuite.
- **Rien d'inventé** :
  - les chapitres marqués « Bientôt » restent visibles tels quels ;
  - aucun cours n'est annoncé dans une matière qui n'en a pas ;
  - « Un espace pour chacune » correspond aux vrais espaces matières.
- **LAB** : 3 s sur 33, avec l'étiquette « exemple : chimie ».
- **Lisibilité** :
  - les mots-chocs restent au moins 0,5 s ;
  - les phrases restent au moins 1 s ;
  - l'explication de l'erreur reste 2 s ;
  - les textes sont placés entre 250 et 1450 px.
- **Musique et bruitages** : originaux, synthétisés (`../outils/energy/compose.py`), calés sur le montage.
