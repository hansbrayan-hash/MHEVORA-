# MHÉVORA — Vidéo 04 « Connaître la formule ne suffit pas »

- **Vidéo finale** : `mhevora-video-04.mp4`. Durée 48,1 s, format 1080 × 1920 (9:16), 30 images/s. **Il n'y a pas de voix off** : les phrases de la voix off du script apparaissent en texte à l'écran.
- **Légende TikTok** : `LEGENDE.txt`.
- **Storyboard** : `storyboard/`, avec des images tirées du rendu final.
- **Contrôle qualité** : `CONTROLE-QUALITE.md`.

## L'exemple mathématique (vérifié)

**Énoncé** : soit f(x) = x ln x sur ]0 ; +∞[. Déterminer une équation de la tangente T à la courbe de f au point d'abscisse 1.

**Formule de la tangente au point d'abscisse a** : y = f′(a)(x − a) + f(a).

**Le piège** : l'élève écrit d'abord « y = f′(x)(x − 1) + f(x) ». C'est une formule récitée sans savoir quelles données mettre dedans.

**Les 3 questions** :
1. Que demande l'exercice ? La tangente au point d'abscisse 1, donc a = 1.
2. Quelles données sont importantes ? f(x) = x ln x et a = 1. La formule demande f(1) et f′(1).
3. Quelle méthode utiliser ? Pour f(1), on remplace x par 1. Pour f′(x), on dérive un produit : (uv)′ = u′v + uv′.

**La résolution** :
- f(1) = 1 × ln 1 = 0, car ln 1 = 0.
- f′(x) = 1 × ln x + x × 1/x = ln x + 1.
- f′(1) = ln 1 + 1 = 1.
- T : y = 1 × (x − 1) + 0, donc **T : y = x − 1**.

**Vérification** : T passe bien par le point (1 ; f(1)) = (1 ; 0), et sa pente vaut f′(1) = 1.

**Nuance affichée à l'écran** : « Ce n'est pas une recette magique : ce sont des questions pour lire l'exercice. »

## Fabrication

1. Rendu des images : `node scenes/render.cjs x x <dossier images>` (1050 images). Le personnage et le décor sont ceux du film 01 ; voir `scenes/eleve.js` et `scenes/video.html`.
2. Bande son : `python3 -I audio/compose.py <dossier>`. C'est une musique originale de synthèse, sans aucune œuvre protégée.
3. Mixage et encodage : les commandes sont dans `CONTROLE-QUALITE.md`.
