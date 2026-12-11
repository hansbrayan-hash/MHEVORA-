# Contrôle qualité : vidéo 04 « Connaître la formule ne suffit pas »

## Fichier

- Fichier : `mhevora-video-04.mp4`
- Durée : 48,1 s
- Image : 1080 × 1920 (9:16), 30 images/s, H.264 (crf 18), yuv420p
- Son : AAC 192 kb/s, −13,6 LUFS intégrés, crête −1,5 dBFS (norme réseaux sociaux)
- **Aucune voix off**. Les phrases prévues pour la voix apparaissent en texte à l'écran.

## Vérifications faites

| Point | Résultat |
|---|---|
| Mathématiques | Exactes, détail dans `LISEZ-MOI.md`. f(1) = 0, f′(x) = ln x + 1, f′(1) = 1, T : y = x − 1 |
| Formule de la tangente | y = f′(a)(x − a) + f(a), écrite correctement partout |
| Erreur de l'élève (scène 2) | Barrée avant la bonne méthode. Elle n'est jamais présentée comme juste |
| « Recette magique » | Une nuance est affichée : « Ce n'est pas une recette magique : ce sont des questions pour lire l'exercice. » |
| Lisibilité sur téléphone | Les cartes des 3 questions et la solution finale sont lisibles (vérifié sur une planche d'images) |
| Solution finale « T : y = x − 1 » | Visible et soulignée, environ 30,3 → 31,2 s, avant le logo |
| Données personnelles | Aucune. Personnage dessiné, aucun nom ni établissement |
| Musique | Originale, créée par synthèse (`audio/compose.py`), sans œuvre protégée |
| Fin | Logo + « Comprendre. Maîtriser. Progresser. » + « MHÉVORA. Apprendre pour comprendre. » (environ 1,5 s) |

## Défauts connus

- Pendant l'écriture de la solution, l'avant-bras cache parfois une partie de la feuille. Tout est lisible dès que la main se retire.
- Le personnage reste simple : c'est un style d'illustration, pas un rendu réaliste.

## Commandes de mixage et d'encodage

```
ffmpeg -i musique.wav -i ambiance.wav -filter_complex "[0]volume=0dB[m];[1]volume=-6dB[a];[m][a]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11" -ar 48000 mix.wav
ffmpeg -framerate 30 -i frames/f%04d.jpg -i mix.wav -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -movflags +faststart -t 35 mhevora-video-04.mp4
```

## Rythme de lecture (nouvelle version, durée 48,1 s)

Demande : « je n'arrive pas à lire », car les textes passaient trop vite.

- Chaque texte reste à l'écran au moins 0,9 s + 1 s pour 3 mots (`outils/lecture.cjs`).
- Seuls ces moments sont ralentis. Le reste garde sa vitesse.
- Le son est ralenti exactement pareil, sans changer sa hauteur (`outils/ralentir_son.py`).

Rendu :
```
LECTURE=1 node scenes/render.cjs …
```
Le fichier `lecture.json` est écrit à côté des images. On s'en sert pour ralentir `musique.wav` et `ambiance.wav` avant le mixage.
- **Réglage final** : la première version lente (3 mots/s) était trop lente et endormante. On a gardé un réglage intermédiaire :
  - 3,5 mots par seconde + 0,6 s par texte ;
  - un ralenti jamais plus fort que la moitié de la vitesse normale ;
  - les moments sans texte légèrement accélérés (×1,12) pour garder de l'énergie.
