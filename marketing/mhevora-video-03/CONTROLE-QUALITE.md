# Contrôle qualité : vidéo 03 « Concrètement, MHÉVORA, c'est quoi ? »

## Fichier

- Fichier : `mhevora-video-03.mp4`
- Durée : 46,2 s
- Image : 1080 × 1920 (9:16), 30 images/s, H.264 (crf 18)
- Son : AAC 192 kb/s, −13,4 LUFS, crête −1,5 dBFS
- **Aucune voix off** : uniquement des textes à l'écran.

## Vérifications

| Point | Résultat |
|---|---|
| Écrans | Tous capturés dans la vraie application. Aucun écran fabriqué |
| Matières et chapitres | Les 8 matières réelles. Chimie : 4 chapitres « Bientôt » visibles tels quels, chapitre 5 « Réactions acido-basiques » disponible |
| Fonctions prévues | Rien n'est présenté comme disponible s'il ne l'est pas. Un bandeau précise « Version actuelle · seuls les chapitres « disponible » ont du contenu » |
| Question → réponse → retour | Vraie question sur les suites. La bonne réponse « arithmétique de raison 3 » s'affiche en vert avec l'explication |
| LAB | Vraie manipulation en mode Guidée (glissement du robinet, gouttes, arrêt au virage de couleur). Résultat de l'application : « Arrêt parfait ». Bandeau « exemple : chimie » |
| Message d'aide du LAB | Le message réel « Débit trop rapide » apparaît : c'est une vraie réaction de l'application, il est gardé tel quel |
| Données personnelles | Profil de démonstration « Aïcha » uniquement. L'écran Profil, qui affiche un nom d'établissement, n'est pas montré |
| Musique | Originale, créée par synthèse. Les bruits de toucher et de goutte sont calés sur les vrais gestes |
| Fin | Logo, « Comprendre. Maîtriser. Progresser. », « MHÉVORA — Une autre façon d'apprendre. », « Abonne-toi pour suivre l'aventure. » |

## Défauts connus

- Les écrans défilent vite. Sur téléphone, le titre et le sous-titre restent lisibles, mais les petits textes des écrans se lisent mieux en pause.
- À l'étape « Lecture » du LAB, le compteur affiche 9,20 mL : c'est la valeur de départ, avant que l'élève lise la burette. La caméra se rapproche donc de la note « Arrêt parfait ».

## Commandes

```
ffmpeg -i musique.wav -i ambiance.wav -filter_complex "[0]volume=0dB[m];[1]volume=-6dB[a];[m][a]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11" -ar 48000 mix.wav
ffmpeg -framerate 30 -i frames/f%04d.jpg -i mix.wav -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -movflags +faststart -t 40 mhevora-video-03.mp4
```

## Rythme de lecture (nouvelle version, durée 46,2 s)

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
