# MHÉVORA — KINETIC 01

Deux versions faites avec le même moteur (`scenes/pub.html`). Format : 9:16, 1080 × 1920, 30 images/s.

| Version | Fichier | Durée | Configuration |
|---|---|---|---|
| Silencieuse (texte animé, musique et effets, sans voix) | `mhevora-kinetic-01.mp4` | 27 s | configuration par défaut de `pub.html` |
| Avec voix off (voix de synthèse originale, Kokoro « ff_siwis ») | `mhevora-kinetic-01-voix.mp4` | 30 s | `scenes/voix.js` (scènes retimées avec `tmap`, textes calés sur la voix) |

Les vidéos de référence annoncées n'ont pas été reçues : aucun fichier n'est arrivé dans la session. Le travail suit les deux cahiers des charges écrits.

## Tout ce qui est montré est réel

- Les écrans du téléphone sont de vraies captures de l'application, enregistrées avec un profil de démonstration (prénom fictif « Aïcha », aucune donnée d'élève réel). L'écran Profil, qui montre un nom d'établissement, n'est pas utilisé.
  - Les captures montrent : l'accueil, la grille des matières, les espaces matières (physique, chimie…), les quiz (physique, anglais, maths, philosophie), les explications après une erreur, et le LAB (dosage acide-base).
- Les « interfaces qui se construisent » sont des morceaux découpés dans ces mêmes captures. Chaque morceau se pose exactement à sa vraie place, puis la vraie séquence d'images prend le relais.
- Les 10 cartes de matières sont découpées dans le vrai écran « Mes espaces matières ».
- Les feuilles de la séquence « problème » portent de vraies formules du programme de Terminale C, dans plusieurs matières.
- Le logo 3D reprend le vrai logo : trois barres de hauteur croissante (bleu nuit, bleu, bleu-orangé) et une flamme orange.
- Aucune statistique, aucun résultat scolaire et aucune fonctionnalité n'est inventé.

## Version silencieuse (27 s, 120 BPM)

| Temps | Fond | Image | Texte |
|---|---|---|---|
| 0–3 | bleu nuit | le téléphone 3D arrive brutalement ; « APPRENDRE » grossit jusqu'à remplir l'écran puis éclate | ET SI / APPRENDRE… |
| 3–6 | blanc | 16 feuilles d'exercices volent autour du téléphone, puis sont balayées | TROP DE COURS. / TROP DE QUESTIONS. / PAS ASSEZ DE COMPRÉHENSION ? (les lettres se dispersent) |
| 6–10 | bleu ciel | flash ; vrai accueil, défilement, onglet Apprendre ; les 10 cartes de matières sortent de l'écran et traversent vers la caméra | CHANGE TA FAÇON D'APPRENDRE. |
| 10–16 | blanc / ciel | pirouettes du téléphone et changements d'écran : espaces physique et chimie, quiz de physique et d'anglais qui se construisent par bandes, explications réelles agrandies (maths, philosophie) | COMPRENDS TES COURS. / ENTRAÎNE-TOI. / APPRENDS À RAISONNER. |
| 16–21 | bleu nuit | LAB : statif, burette, erlenmeyer, socle et panneau se posent, puis vraie simulation (versement, virage de couleur, courbe de pH) ; erlenmeyer et courbe agrandis | APPRENDRE, C'EST AUSSI EXPÉRIMENTER. / EXPLORE. MANIPULE. COMPRENDS. (étiquette « MHÉVORA LAB · exemple : chimie ») |
| 21–27 | blanc | tout converge au centre, flash, barres 3D du logo, flamme, mot MHÉVORA ; dernier impact à 25,25 s ; image finale propre | MHÉVORA / COMPRENDRE. MAÎTRISER. PROGRESSER. |

## Version avec voix off (30 s)

| Temps | Voix | Texte |
|---|---|---|
| 0–4 | « Et si apprendre devenait enfin une expérience différente ? » | ET SI / APPRENDRE… / UNE EXPÉRIENCE DIFFÉRENTE ? (fond bleu nuit, feuilles en orbite) |
| 4–9 | « Découvre un nouvel espace pour comprendre tes cours, explorer tes matières et progresser à ton rythme. » | COMPRENDS. / EXPLORE. / PROGRESSE. (vrai accueil, cartes de matières) |
| 9–17 | « Ne te contente plus de mémoriser. Entraîne-toi, découvre les raisonnements et apprends à résoudre les exercices. » | NE TE CONTENTE PLUS DE MÉMORISER. / ENTRAÎNE-TOI. / DÉCOUVRE LES RAISONNEMENTS. / APPRENDS À RÉSOUDRE LES EXERCICES. (physique, chimie, anglais, maths, philosophie) |
| 17–23 | « Explore, manipule et comprends grâce à des expériences interactives. » | EXPLORE. / MANIPULE. / COMPRENDS. (vrai dosage du LAB) |
| 23–30 | « Mévora. Comprendre. Maîtriser. Progresser. » (chaque mot calé sur son apparition) | MHÉVORA / COMPRENDRE. MAÎTRISER. PROGRESSER. |

## Son

- **Musique** : `audio/compose.py`. Musique électronique originale, synthétisée note par note (aucun échantillon ni morceau protégé), en fa mineur à 120 BPM. Structure : intro, tension, drop, groove, montée, signature.
- **Effets** : whooshes, impacts, clics, pops et chocs. Ils sont calés sur l'image grâce à la liste `window.CUES`.
- **Voix** (version voix off) : Kokoro-82M, voix « ff_siwis ». C'est une voix de synthèse originale ; aucune voix réelle n'est clonée.
  - Traitement de la voix : légère égalisation, compression douce et petite réverbération.
  - Sous la voix, la musique baisse de 8 dB (`audio/duck.py`), et la voix reste 7 dB au-dessus du fond.
- **Niveau final** : −14 LUFS intégré, crête ≤ −2 dBTP (`audio/mix.sh`).

## Refaire les vidéos

```bash
cd marketing/mhevora-kinetic-01/scenes
node render.cjs <sources.json> <dossier>                  # version silencieuse
CFG=voix.js node render.cjs <sources.json> <dossier>      # version voix off
bash ../audio/mix.sh <dossier> ../mhevora-kinetic-01.mp4             # silencieuse
bash ../audio/mix.sh <dossier> ../mhevora-kinetic-01-voix.mp4 <voix> # avec voix (v1–v4, w1–w4 .wav)
```

`sources.json` donne les dossiers des captures réelles. Ces dossiers ne sont pas dans le dépôt, car ils sont lourds : on les régénère avec les scripts de capture de `mhevora-energy-01-v2/capture/` et `outils/energy/capture/`.
