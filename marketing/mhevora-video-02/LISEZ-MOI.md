# MHÉVORA — Vidéo 02 « J'ai pourtant révisé… »

- **Vidéo finale** : `mhevora-video-02.mp4` — 35 s, 1080 × 1920 (9:16), 30 i/s, **sans voix off** (demande du propriétaire) : la voix intérieure et la voix off du script sont des textes à l'écran.
- **Légende TikTok** : `LEGENDE.txt`.
- **Storyboard** (images tirées du rendu final) : `storyboard/`.
- **Contrôle qualité** : `CONTROLE-QUALITE.md`.

## Déroulé

| Temps | Scène | Ce qu'on voit | Texte |
|---|---|---|---|
| 0–6 s | Le soir | Bureau la nuit (horloge 23 h 45), cahiers ouverts ; elle surligne la formule du terme général, tourne la page ; visage concentré | « J'ai pourtant révisé toute la soirée… » |
| 6–13 s | Le blocage | Elle referme son cahier, prend la feuille d'exercice, écrit, s'arrête, regarde son manuel, soupire | « Mais pourquoi je n'arrive toujours pas à faire cet exercice ? » puis « Lire une leçon ne signifie pas toujours l'avoir comprise. » |
| 13–21 s | La prise de conscience | « n = … ? » : elle a la formule de la somme mais ne sait pas combien de termes compter ; elle entoure « n+1 » ; silence musical bref ; gros plan sur son visage | « Parfois, le problème n'est pas le manque de travail. » / « C'est qu'on ne nous a pas toujours appris à comprendre, à raisonner et à appliquer ce qu'on étudie. » |
| 21–29 s | L'ouverture | Elle écrit « Pourquoi n + 1 ? » dans la marge, compte les termes u₀ … u₅ → 6 termes ; transition vers l'ouverture réelle de l'application, l'accueil et un questionnaire avec son explication | « C'est justement cette manière d'apprendre que MHÉVORA veut encourager. » / « Apprendre autrement. Comprendre davantage. » |
| 29–35 s | Conclusion | Logo sur fond clair, COMPRENDRE. MAÎTRISER. PROGRESSER. | « Suis MHÉVORA. La suite arrive. » (3,4 s à l'écran) |

## Mathématiques (vérifiées)

Suite géométrique de raison q = 3 avec u₂ = 18 : u₂ = u₀ × q² donc u₀ = 18 ÷ 9 = 2 (juste).
S = u₀ + u₁ + … + u₅ = u₀ × (1 − qⁿ⁺¹) ÷ (1 − q) avec n = 5 : la somme compte n + 1 = 6 termes (juste). La vidéo ne calcule pas S : aucun résultat n'est inventé.

## Fabrication (refaire la vidéo)

1. Captures réelles de l'application : celles du film 01 (`../mhevora-film-01/capture/app.cjs`) et l'ouverture de la pub 1 (`../mhevora-ad-01/capture/capture.cjs intro`).
2. `node scenes/render.cjs <captures app> <captures pub 1> <dossier images>` (1050 images).
3. `python3 -I audio/compose.py <dossier>` → `musique.wav`, `ambiance.wav` (musique originale synthétisée, aucune œuvre protégée).
4. Mixage et encodage : voir `CONTROLE-QUALITE.md`.

Sources : `scenes/video.html` (mise en scène), `scenes/eleve.js` (personnage et décor repris du film 01, avec horloge, page qui tourne, cahier qui se ferme, surligneur et feuille d'exercice), police Caveat (OFL) dans `fonts/`.
