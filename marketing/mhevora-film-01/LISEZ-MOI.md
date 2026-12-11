# MHÉVORA — Film publicitaire 01

« Elle ne voulait pas juste réviser. Elle voulait comprendre. » — 40 s, 1080 × 1920, 30 i/s, TikTok / Facebook Reels.

## Livrables

| Élément | Emplacement |
|---|---|
| Vidéo finale | `mhevora-film-01.mp4` |
| Storyboard (texte + images clés du rendu réel) | `storyboard/STORYBOARD.md`, `storyboard/planche-*.jpg` |
| Projet source | `scenes/` (composition), `audio/` (musique, ambiance, voix), `capture/` (captures réelles de l'application) |
| Éléments graphiques réutilisables | `graphiques/` (voir ci-dessous) |
| Contrôle qualité et défauts restants | `CONTROLE-QUALITE.md` |
| Légende TikTok / Facebook | `LEGENDE.txt` |

## Projet source

- `scenes/eleve.js` : décor (chambre de nuit, bureau, cahier, manuel, lampe, téléphone) et **personnage** (élève fictive, dessinée en vecteurs). Une seule scène « monde » pour tous les plans, donc continuité garantie. API : `Eleve.pose(...)` (regard, paupières, sourcils, bouche, soupir, bras, mains, crayon/gomme, téléphone), `Eleve.camera(...)` (caméra virtuelle avec parallaxe et mise au point), écriture manuscrite animée dans le cahier.
- `scenes/film.html` : le film (direction du personnage, caméra, écrans réels, textes, sous-titres, signature). Fonction `render(t)` déterministe.
- `scenes/render.cjs` : rendu image par image avec Chromium (Playwright).
- `scenes/test-personnage.html` : banc d'essai du personnage (poses et expressions).
- `capture/app.cjs` : capture réelle de l'application web dans l'ordre du film (profil de démonstration fictif, vrais touchers ; positions des touchers dans `marks.json`). Les captures de l'animation d'ouverture et du LAB sont celles de la pub 1 (`../mhevora-ad-01/capture/capture.cjs`).
- `audio/compose.py` : musique originale + ambiance et bruitages, synthétisés (aucune œuvre existante).
- `audio/voix.py` + `audio/voix-off.txt` : voix off générée avec **Kokoro** (modèle Apache 2.0, voix française « ff_siwis » issue du corpus SIWIS, CC BY 4.0), puis traitement (égalisation, compression légère, petite réverbération).
- `fonts/` : police manuscrite **Caveat** (licence OFL) pour le cahier.

### Refaire le film

1. Lancer l'app web : `CI=1 BROWSER=none npx expo start --web --port 8091` ; captures : `node capture/app.cjs <dossier app> <profil>`.
2. Voix : `python voix.py ...` (environnement avec `kokoro-onnx`), puis traitement ffmpeg (commande dans `audio/voix-off.txt`).
3. Son : `python3 audio/compose.py <dossier>`.
4. Images : `node scenes/render.cjs <dossier app> <captures pub 1> <images> 0 1200`.
5. Assemblage ffmpeg (commande dans `CONTROLE-QUALITE.md`).

## Éléments graphiques réutilisables (`graphiques/`)

- `eleve-plan-moyen.jpg`, `eleve-expressions.jpg` : planche du personnage (neutre, préoccupée, soupir, réflexion, sourire).
- `logo-mhevora.svg` : logo officiel (copie de `assets/brand`).
- `palette.md` : couleurs et typographies utilisées.
- Le personnage, le décor et la carte de fin sont réutilisables directement depuis `scenes/eleve.js` et `scenes/film.html` (vectoriels).

## Mentions à faire figurer (description de la vidéo)

Voix de synthèse : Kokoro (Apache 2.0), voix ff_siwis — corpus SIWIS (CC BY 4.0). Musique et bruitages : créations originales.
