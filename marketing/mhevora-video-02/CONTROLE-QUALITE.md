# Vidéo 02 — Contrôle qualité du rendu final

Contrôle fait sur le fichier `mhevora-video-02.mp4` (planche de 70 images, 2 par seconde, et images isolées).

| Point | Résultat |
|---|---|
| Format | 1080 × 1920 (9:16), H.264 yuv420p, 30 i/s, 1050 images |
| Durée | 35,00 s |
| Son | AAC 192 kb/s, 48 kHz ; −13,7 LUFS, crête −1,5 dBFS |
| Voix | aucune (textes à l'écran) |

```
ffmpeg -i musique.wav -i ambiance.wav -filter_complex "[0]volume=0dB[m];[1]volume=-6dB[a];[m][a]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11" mix.wav
ffmpeg -framerate 30 -i frames/f%04d.jpg -i mix.wav -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -movflags +faststart -t 35 mhevora-video-02.mp4
```

## Vérifié

- Les cinq scènes du script sont dans l'ordre, avec la même élève que dans le film 01.
- Il est tard (horloge à 23 h 45, nuit à la fenêtre). Plusieurs cahiers sont ouverts : le cahier de cours, le manuel et le brouillon.
- Le cahier de cours et la feuille d'exercice ressemblent à ceux d'un élève : écriture manuscrite, marge, surlignage, exercice imprimé.
- Le blocage est réel et crédible : elle connaît la formule de la somme mais ne sait pas quelle valeur donner à n. La prise de conscience est concrète : elle compte les termes.
- Les maths sont justes, et aucune note ni aucun résultat scolaire n'est inventé.
- Les écrans de l'application sont des captures réelles : animation d'ouverture, accueil, questionnaire avec explication.
- La conclusion « Suis MHÉVORA. La suite arrive. » reste lisible 3,4 s, donc plus des 2 s demandées.

## Défauts connus non corrigés

1. Pendant qu'elle écrit, son avant-bras cache une partie de la feuille. C'est normal pour une élève qui fait face à la caméra. Les lignes importantes, « n = … ? », le « n+1 » entouré et le raisonnement final, sont lisibles quand la main se retire.
2. Le personnage reste dessiné simplement : mains simples, page qui tourne sans courbure.
3. Le murmure et les soupirs sont suggérés par le visage et un souffle discret, sans voix.
4. Les écrans de l'application sont brefs, comme demandé. Leur texte est petit sur un téléphone.

## Rythme de lecture (nouvelle version, durée 39,4 s)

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
