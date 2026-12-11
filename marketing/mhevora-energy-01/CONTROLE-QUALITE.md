# Contrôle qualité : ENERGY 01

## Fichier

- Fichier : `mhevora-energy-01.mp4`
- Durée : 26,5 s
- Image : 1080 × 1920 (9:16), 30 images/s, H.264 (crf 17)
- Son : AAC 192 kb/s, **−13,8 LUFS**, crête −3,0 dBFS
- Aucune voix

## Vérifié sur le rendu final

Vérification faite sur une planche de 106 images (4 par seconde), sur 26 images clés en pleine taille, et sur le spectre et l'énergie du son seconde par seconde.

| Point | Résultat |
|---|---|
| **Accroche** | Image 0 : flash + « TU » qui claque. Son 0 s : impact + grosse caisse (−14 dB pour la musique, −10,6 dB pour les effets dès la 1re seconde ; avant : −20 dB) |
| **Rythme** | 18 plans en 21,5 s, soit **1,2 s par plan en moyenne** (avant : 4 à 13 s). Toutes les coupes tombent sur un temps à 120 BPM |
| **Attaques sonores** | Environ 2 par seconde, plus une grosse caisse à chaque temps après le drop (avant : 0,6 par seconde) |
| **Énergie** | Intro à −20 dB (tension), puis groove régulier de −13,5 à −14,5 dB de 5 à 15 s ; pause voulue à 15,5–17,5 s, puis retour. Aucun creux involontaire (avant : −22,6 dB au milieu de la vidéo 02) |
| **Synchronisation** | Les bruitages viennent des mêmes repères que l'image (`cues.json`) : whoosh sur chaque whip, clic sur chaque vrai toucher, impacts à 0 / 5 / 10 / 17,5 / 20 / 22,5 s |
| **Lisibilité** | Mots-chocs de 104 à 230 px dans un bloc foncé, entre 250 et 1450 px de haut. L'explication réelle de l'erreur reste 2 s, surlignée |
| **Écrans** | Uniquement de vraies captures : ouverture, matières, Apprendre, Progression, question « Suites : les bases », correction, LAB dosage (virage de couleur et courbe). Aucun écran redessiné |
| **LAB** | Étiquette « MHÉVORA LAB · exemple : chimie » |
| **Marque** | Barres du logo en transition, logo construit sur le tempo, « Comprendre. Maîtriser. Progresser. », « MHÉVORA — Une autre façon d'apprendre. », « Découvre MHÉVORA ». Logo visible 4,8 s |
| **Droits** | Musique et bruitages originaux (synthèse numpy). Personnage fictif. Polices Inter et Caveat (OFL) |

## Limites connues

- Le personnage reste une illustration simple, celle du film 01 rejouée en accéléré.
- Je ne peux pas écouter le son. Il a été contrôlé par la mesure (spectre, énergie, pics) : une écoute au casque reste à faire de ton côté.
- L'écran Progression affiche « 91 % réussite » : ce sont les vraies données du profil de démonstration, pas une promesse.

## Refaire

```
node scenes/render.cjs <captures app film 01> <captures pub 1> <images>
python3 -I audio/compose.py <images>/cues.json <dossier>
```

Mixage :
- `effets.wav` à −2 dB ;
- limiteur ;
- `loudnorm` en deux passes, mode linéaire, −14 LUFS.

Encodage : H.264 crf 17, AAC 192 kb/s.
