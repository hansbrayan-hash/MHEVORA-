# MHÉVORA — Vidéo 03 « Concrètement, MHÉVORA, c'est quoi ? »

- **Vidéo finale** : `mhevora-video-03.mp4`. Durée 54,1 s, format 1080 × 1920 (9:16), 30 images/s. **Il n'y a pas de voix off** : les phrases de la voix off apparaissent en sous-titres et en titres.
- **Légende TikTok** : `LEGENDE.txt`.
- **Storyboard** : `storyboard/`. **Contrôle qualité** : `CONTROLE-QUALITE.md`.

## Ce qui est réel

Tous les écrans du téléphone sont des **captures de la vraie application** (version web locale, profil de démonstration « Aïcha »). Aucun tableau de bord n'est inventé.

- **Accueil, matières, chapitres de Chimie** (`capture/app.cjs`). Les chapitres marqués « Bientôt » restent visibles tels quels. Un bandeau rappelle : « Version actuelle · seuls les chapitres « disponible » ont du contenu ».
- **Question → réponse → retour** : question réelle sur les suites (« La suite définie par uₙ = 3n + 2 est… »). L'élève clique la bonne réponse et l'application affiche la correction avec l'explication.
- **LAB, dosage acide fort / base forte, mode Guidée** (`capture/lab.cjs`). La manipulation est faite par de vrais clics et un vrai glissement du robinet. Le versement se fait ensuite goutte à goutte. Le script regarde la couleur réelle de la solution et s'arrête au virage, comme un élève. Résultat donné par l'application : « Arrêt parfait : la couleur a viré à la goutte près ». La chimie n'est montrée que comme **un exemple** du LAB (bandeau « MHÉVORA LAB · exemple : chimie »).
- **Progression** : écran réel du profil de démonstration, issu des captures du film 01.

L'horloge de la page est figée pendant la capture du LAB : seul le script fait avancer le temps. La manipulation donne donc toujours le même résultat, quelle que soit la vitesse de l'ordinateur.

## Fabrication

1. **Captures** (application lancée avec `npx expo start --web --port 8091`) :
   - `node capture/app.cjs <dossier>`
   - `ADAPT=1 node capture/lab.cjs <dossier>`
2. **Rendu** :
   ```
   node scenes/render.cjs <app> <intro> <lab> <film01-app> <images>
   ```
3. **Son** :
   ```
   TAPS_AT='[…]' DROPS_AT='[…]' python3 -I audio/compose.py <dossier>
   ```
   C'est une musique originale de synthèse. Les petits bruits de toucher et de goutte sont calés sur les vrais gestes.
4. **Mixage et encodage** : les commandes sont dans `CONTROLE-QUALITE.md`.
