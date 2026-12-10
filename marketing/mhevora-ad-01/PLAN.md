# MHÉVORA — Publicité n°1 « Découvre une autre façon d'apprendre »

Vertical 9:16, 1080 × 1920, 30 images/s, 23 secondes. Palette : bleu ciel, blanc, orange clair, beige (jetons de `src/theme/colors.ts`).
Dossier indépendant : rien dans l'application mobile n'est modifié.

## 1. Outils disponibles (environnement de production, sans installation)

| Outil | Rôle |
|---|---|
| ffmpeg 6.1 | assemblage, encodage MP4 H.264 30 i/s, mixage audio |
| Chromium + Playwright | capture des vrais écrans (version web de l'app) et rendu image par image des scènes animées |
| Node 22, Python 3.13 + numpy + Pillow | synthèse de la musique et des effets sonores, retouches |
| ImageMagick 6 | planches de contrôle |
| Police Inter (toutes graisses) | typographie |

Aucun abonnement ni service payant. Aucune installation lourde nécessaire.

## 2. Écrans réels identifiés

| Plan | Écran réel | Route | État |
|---|---|---|---|
| 4–9 s | Accueil (carte de la semaine, suggestion du jour, grille « Mes matières · Terminale C ») | `/` | fonctionnel ; profil de démonstration « Aïcha », badge « Démo » |
| 4–9 s | Espace matière (chapitres, « Réactions acido-basiques · 1 simulation LAB ») | `/matiere/chimie` | fonctionnel |
| 9–16 s | MHÉVORA LAB — Dosage acide fort – base forte (modes Démonstration, Guidée, Pratique) | `/lab/pct-dosage-acide-fort-base-forte` | fonctionnel : burette, versement, changement de couleur, équivalence |
| 16–23 s | Logo et animation d'ouverture réelle (« MHÉVORA · JUST WAKE UP ») | au lancement | fonctionnel ; logo vectoriel `assets/brand/logo-mhevora.svg` |

Fonctionnalités réelles montrables : accueil, 10 matières de Terminale C, espaces matières, simulation de dosage (démonstration animée).
À ne pas montrer comme disponibles : bibliothèque d'épreuves (non publiée), chapitres marqués « Bientôt ».

## 3. Méthode retenue

1. **Captures réelles** : l'application tourne en version web ; Chromium l'affiche au format téléphone (412 × 915 points, densité 2,625 → ~1080 × 2400 px). L'horloge du navigateur est pilotée par Playwright pour enregistrer les animations réelles (dont la démonstration du dosage) image par image, à 30 i/s, sans saccade.
2. **Scènes** : une page HTML/CSS par scène (smartphone dessiné en CSS, écrans réels dans l'écran, caméra virtuelle par perspective 3D, profondeur de champ, lumières douces, typographie Inter) rendue image par image à 1080 × 1920.
3. **Son** : musique instrumentale originale synthétisée (aucune œuvre protégée) + effets discrets synthétisés (souffle d'apparition, goutte, clic doux).
4. **Assemblage** : ffmpeg → MP4 H.264, 1080 × 1920, 30 i/s, AAC.
5. **Vérification** : planche d'images clés, contrôle durée/format, relecture.

## 4. Éléments manquants ou à décider

- **Musique** : pas de bibliothèque musicale libre disponible hors ligne → composition originale synthétisée. Possible de la remplacer par un morceau libre de droits que le propriétaire fournit.
- **Profil affiché** : l'accueil montre le compte de démonstration fictif « Aïcha » (aucun vrai élève) avec le badge « Démo », et des compteurs à zéro (0 %, 0 min).
- Le PC du propriétaire n'est pas utilisé : la production se fait dans l'environnement de travail ; le MP4 final est livré en fichier.
