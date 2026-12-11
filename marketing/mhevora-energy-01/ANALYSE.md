# Analyse du rythme des vidéos précédentes

Vidéos analysées :
- film 01 « Elle voulait comprendre », version sans voix, 40 s ;
- vidéo 02 « J'ai pourtant révisé… », 35 s.

Mesures faites sur les fichiers : détection des changements de plan avec ffmpeg, énergie sonore par tranches de 5 s, attaques sonores par seconde.

| Mesure | Film 01 | Vidéo 02 | Problème |
|---|---|---|---|
| Changements de plan francs détectés | 3 en 40 s | 9 en 35 s | Les plans durent en moyenne 4 à 13 s. Sur TikTok, un plan dure plutôt 0,5 à 2 s |
| Plus long passage sans vraie coupure | téléphone tenu en main de 9,6 à 28,3 s (**18,7 s**) | gros plans du visage de 12 à 24 s (**environ 12 s**) | « Présentation lente du téléphone » ; visage immobile pendant que le texte parle |
| Première seconde (son) | −20 dB, musique douce qui démarre en fondu | −18,5 dB, idem | **Aucune accroche sonore** : rien ne se passe dans la première seconde |
| Première seconde (image) | écriture lente dans le cahier, petit texte | plan large de la chambre | Aucune accroche visuelle |
| Attaques sonores | 0,6 par seconde | 0,6 par seconde | Nappes et piano lents. Pas de pulsation, pas d'impacts, pas de whooshes calés sur les coupes |
| Creux d'énergie | — | **−22,6 dB entre 15 et 20 s** | Le milieu de la vidéo s'endort |
| Texte | sous-titres de 38 px en bas, phrases longues | phrases de 10 à 18 mots | On lit au lieu de ressentir. La zone du bas est cachée par l'interface TikTok |
| Écrans réels | montrés à plat dans un téléphone, au rythme de la capture | idem, à la fin seulement | Succession de captures sans mise en scène |
| Fin | 4 s de logo sur fond beige, montée douce | idem | Fin propre mais sans impact |

## Ce qui marchait et qu'on garde

- L'histoire est vraie et simple : une élève bloque sur les suites ; elle se trompe, comprend son erreur grâce à l'explication de l'app, puis réussit seule.
- Tous les écrans viennent de la vraie application.
- Le personnage, le décor et la palette sont cohérents.

## Conclusion

Le problème vient du **montage** et du **son**, pas du contenu :
- trop peu de coupes ;
- une musique sans pulsation ;
- des textes-phrases au lieu de mots-chocs ;
- des écrans posés au lieu d'être mis en scène.
