# Contrôle qualité — KINETIC 01

Contrôle fait sur les fichiers mp4 finaux, et non sur des prévisualisations.
- **Image** : planche de contact à 3 images par seconde sur toute la durée, puis images clés en pleine taille.
- **Son** : mesure EBU R128 et niveaux par séquence.

## Caractéristiques techniques

| | Silencieuse | Voix off |
|---|---|---|
| Fichier | `mhevora-kinetic-01.mp4` | `mhevora-kinetic-01-voix.mp4` |
| Durée | 27,0 s | 30,0 s |
| Image | 1080 × 1920, 30 i/s, H.264 | identique |
| Son | AAC 192 kb/s, 48 kHz | identique |
| Sonie intégrée | −14,0 LUFS | −14,0 LUFS |
| Crête | −1,9 dBFS | −2,9 dBFS |
| Voix par rapport au fond, pendant la parole | — | +7 dB |

Niveaux moyens de la version silencieuse, par séquence (le creux de 3 à 6 s est voulu : c'est la tension avant le drop) :

| Séquence | 0–3 | 3–6 | 6–10 | 10–16 | 16–22 | 22–27 |
|---|---|---|---|---|---|---|
| Niveau moyen | −13,8 dB | −18,2 dB | −13,2 dB | −14,3 dB | −14,1 dB | −14,5 dB |

## Cahier des charges

- [x] 9:16, 1080 × 1920, 30 i/s. Durées : 27 s (silencieuse, cible 25–28 s) et 30 s (voix off).
- [x] Rythme rapide : pas d'écran statique long. Il y a des pirouettes, des cartes qui traversent l'écran, des zooms, des flashs, et des textes qui entrent, se dispersent et se recomposent.
- [x] Les fonds alternent : bleu nuit, blanc, bleu ciel.
- [x] Uniquement de vrais écrans de l'application (profil fictif « Aïcha »). Pas d'écran Profil ni de donnée d'un élève réel.
- [x] Plusieurs matières, pas seulement la chimie : maths, physique, chimie, anglais, philosophie, plus la grille des 10 matières.
- [x] Le LAB montre une vraie simulation de dosage, avec l'étiquette « exemple : chimie ».
- [x] Aucune statistique, aucun résultat ni aucune fonctionnalité inventés.
- [x] Le logo 3D est fidèle au vrai logo (trois barres et une flamme), et la dernière image est propre (sans grain ni vignette).
- [x] Tous les textes sont lisibles : 88 à 160 px, contraste vérifié sur chaque fond.
- [x] La musique et les effets sont originaux et synthétisés. Aucun morceau protégé, aucun service payant.
- [x] Voix off :
  - voix de synthèse originale, sans clonage ;
  - chaque phrase est calée sur sa séquence ;
  - les mots de la signature (« Mévora. Comprendre. Maîtriser. Progresser. ») tombent sur leur apparition à l'écran.

## Défauts trouvés et corrigés

1. **Logo** : de 23 à 25,5 s, « MHÉVORA » apparaissait coupé (« MHÉVO »). Les barres 3D du logo, en oscillant, passaient devant le mot. Correction : le calque du logo est rendu à plat, avec sa propre perspective. Le mot est maintenant toujours entier.
2. **Voix off** : la première méthode pour baisser la musique sous la voix (sidechain ffmpeg) laissait le fond 6 dB au-dessus de la voix. Elle est remplacée par `audio/duck.py`, mesuré à +7 dB de voix.
3. **Voix off** : de 17,0 à 17,7 s, l'écran du LAB restait vide, sans voix. Ce passage est resserré, et la phrase du LAB commence 0,3 s plus tôt.
4. **Voix off** : les mots de la signature se chevauchaient. Ils sont maintenant espacés d'une seconde.

## Limites connues

- Les vidéos de référence annoncées par le propriétaire n'ont pas été reçues.
- La voix est une voix de synthèse : elle est naturelle, mais ce n'est pas une voix humaine enregistrée.
- Le son n'a pas pu être écouté directement pendant la production. Il a été contrôlé par des mesures : sonie, crêtes, rapport voix/fond, absence de chevauchement des phrases. Une écoute par le propriétaire reste nécessaire.
