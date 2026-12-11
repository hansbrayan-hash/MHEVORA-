# Film 01 — Contrôle qualité du rendu final

Fichier : `mhevora-film-01.mp4`. Contrôle fait sur le fichier MP4 final, pas sur des images de travail.

## Vérifications techniques (mesurées)

| Point | Résultat |
|---|---|
| Format | 1080 × 1920 (9:16), H.264 yuv420p, 30 i/s |
| Durée | 40,00 s, 1200 images |
| Son | AAC 192 kb/s, 48 kHz stéréo |
| Volume | −14,2 LUFS intégré, crête −1,6 dBFS (adapté à TikTok) |
| Taille | ≈ 16 Mo |

Mixage : voix 0 dB, musique −8 dB (baissée sous la voix), ambiance −12 dB, puis `loudnorm=I=-14:TP=-1.5`.

```
ffmpeg -framerate 30 -i frames/f%04d.jpg -i mix.wav -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p \
  -r 30 -c:a aac -b:a 192k -movflags +faststart -t 40 mhevora-film-01.mp4
```

## Vérifications visuelles (planche de 80 images, 2 par seconde, et images isolées)

- Les six scènes se suivent dans l'ordre, et la même élève est présente du début à la fin.
- Les écrans montrés sont de vraies captures de l'application : accueil, Apprendre, Progression, questionnaire « Suites : les bases » et MHÉVORA LAB (chimie). Aucun écran n'a été reconstitué. L'écran Profil n'est pas montré, car il contient un vrai nom d'établissement.
- Chaque écran est accompagné d'un titre qui dit à quoi il sert.
- La fin répond au début : l'élève bloquée sur « montrer que (vₙ) est géométrique » écrit la démonstration complète « (vₙ) est géométrique de raison q = 2 ». Le calcul est juste : u₀ = 4, uₙ₊₁ = 2uₙ − 3, vₙ = uₙ − 3, donc vₙ₊₁ = 2vₙ.
- Il n'y a ni note, ni témoignage, ni fonction inventée. La vidéo ne se termine pas sur une phrase coupée : la dernière carte affiche le slogan et « Suis-nous pour découvrir MHÉVORA. ».
- Les sous-titres suivent les pauses mesurées de la voix et restent dans la zone sûre.

## Défauts corrigés pendant ce contrôle

1. La réponse finale n'était jamais visible en entier, car la main et le mouvement de caméra la cachaient. Désormais, la main se retire, la caméra s'élargit et la réponse reste lisible environ 0,5 s.
2. Pendant le fondu vers le logo, la première barre du logo apparaissait sur le front de l'élève. Le logo démarre maintenant après le fondu.

## Défauts connus non corrigés

1. La voix Kokoro (ff_siwis) reste une voix de synthèse, avec un accent de France, pas du Cameroun.
2. Entre 22 et 23,5 s, le titre affiché est « Comprendre ses erreurs. » alors que la voix dit « et découvrir certaines expériences autrement ». Le texte du script a été respecté, mais l'écart entre l'image et la voix existe.
3. Le personnage est volontairement simple : mains simplifiées, cou un peu long, et tresses qui peuvent se lire comme des mèches à la racine des cheveux.
4. L'expression de frustration (scènes 1 et 2) et le sourire final sont discrets.
5. Le compte TikTok n'a pas pu être consulté depuis l'environnement de travail. Le style n'a donc pas été comparé aux vidéos existantes.
6. Sur les captures, le texte des petits écrans du téléphone est lisible en plein écran, mais pas sur un petit téléphone sans zoom. Les titres compensent.
7. Pour publier, il faut citer la voix : « Voix : Kokoro-82M (Apache 2.0), voix ff_siwis issue du corpus SIWIS (CC BY 4.0) ». La mention se trouve dans `LEGENDE.txt`.

## Planches du storyboard tirées du rendu final

`storyboard/planche-1-scenes-1-2.jpg`, `storyboard/planche-2-scenes-3-4.jpg`, `storyboard/planche-3-scenes-5-6.jpg`.

## Version sans voix off (demandée par le propriétaire)

`mhevora-film-01-sans-voix.mp4` : mêmes images (les textes et sous-titres portent le message), musique non baissée (`SANS_VOIX=1 python compose.py <dossier>`), mixage musique 0 dB + ambiance −7 dB, −13,9 LUFS, crête −1,5 dBFS, 40,00 s, 1200 images. La mention de la voix Kokoro n'est plus nécessaire pour cette version.
