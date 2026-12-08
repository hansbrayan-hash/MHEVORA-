# MHÉVORA

Plateforme éducative pour les élèves du secondaire au Cameroun (Seconde → Terminale, séries C, D, TI/E).
React Native + Expo (SDK 58) + Expo Router + TypeScript.

## Structure

```
src/
  app/                 Routes (Expo Router) — un fichier = un écran
    _layout.tsx        Layout racine (Stack)
    (tabs)/            Les 4 onglets : index (Accueil), apprendre, progression, profil
  components/
    ui/                Composants visuels réutilisables (AppText, Button, Card, ProgressBar…)
    navigation/        Barre d'onglets personnalisée + configuration des onglets
  features/            Une fonctionnalité = un dossier (écran + composants dédiés)
    home/
  theme/               Couleurs, espacements, typographie, animations
  constants/           Classes, séries, matières du programme camerounais
  types/               Types métier (élève, matière, leçon…)
  data/mock/           Données de démonstration
  services/            Accès aux données (aujourd'hui : mock ; demain : API)
  hooks/               Hooks React (chargement des données…)
  utils/               Fonctions utilitaires (formatage…)
  content/             Cours (blocs : texte, formules, points clés, simulations LAB intégrées)
  lab/                 MHÉVORA LAB — simulations interactives
    core/              Contrats communs : modes, rattachement au programme, évaluation, registre
    components/        Cadre commun (LabShell), retours d'erreurs, progression, score
    simulations/
      titration/       Dosage acide fort – base forte
        science/       Modèle chimique déterministe (pH exact, indicateurs, matériel) + tests
        content.ts     Données pédagogiques (matériel, protocole, explications)
        rules.ts       Validation des actions de l'élève + tests
        machine.ts     État et transitions (reducer pur) + tests
        interactions/  Gestes : robinet, débit, lecture de la burette (Gesture Handler)
        graphics/      Rendu SVG 2D animé (Reanimated)
        steps/         Écrans des 8 étapes
```

## MHÉVORA LAB

- Trois modes par simulation : **Démonstration** (jouée automatiquement), **Guidée** (indices et
  corrections immédiates), **Pratique** (autonome, évaluée).
- Chaque simulation est rattachée à une matière, un chapitre, une notion et des compétences
  (`CurriculumLink`), et s'intègre dans un cours via un bloc `{ type: 'lab' }`.
- Les règles scientifiques sont des fonctions pures, déterministes et testées (`npm test`).
- Tout fonctionne hors ligne (aucun appel réseau, graphismes vectoriels).
- Rendu : `renderer: 'svg-2d'` aujourd'hui ; `'3d'` est réservé pour un futur moteur 3D.

Ajouter une simulation : créer `src/lab/simulations/<nom>/` sur le modèle de `titration/`,
appeler `registerSimulation(...)` dans son `index.ts`, puis l'importer dans `src/lab/index.ts`.

Pour ajouter une fonctionnalité : créer `src/features/<nom>/`, un service dans `src/services/`,
puis brancher l'écran dans `src/app/`.

## Commandes

- `npm install` — installer les dépendances
- `npx expo start` — lancer le serveur de développement (scanner le QR code avec Expo Go)
- `npm run typecheck` — vérifier les types
- `npm test` — lancer les tests des règles scientifiques

## Agent de collecte documentaire (`server/`)

Service séparé de l’application (Node.js, aucune dépendance) : recherche de documents (sites officiels d’abord), téléchargement
contrôlé, classement automatique, détection des doublons et des documents douteux, file de validation humaine, bibliothèque publiée.
Voir [`server/README.md`](server/README.md).

Dans l’application, la bibliothèque apparaît dans **Apprendre** et à la fin de chaque cours. Elle n’affiche que des documents validés,
avec leur provenance. Sans `EXPO_PUBLIC_API_URL`, elle affiche simplement « Bientôt ».

## Motion design (animations)

Tout le langage d'animation est dans `src/theme/motion.ts` (durées, courbes, ressorts) et `src/motion/` (Reveal, ScrollReveal, AnimatedNumber, ProgressRing, Pulse, préférences). Les animations utilisent uniquement Reanimated (déjà installé) et tournent sur le thread UI.

- Option « Animations » dans Profil → Préférences : Téléphone (suit le réglage d'accessibilité du téléphone), Réduites (fondus courts), Complètes.
- Les préférences sont enregistrées sur le téléphone avec `@react-native-async-storage/async-storage` (après `git pull`, lancer `npm install`).
- Progression et Profil affichent des données de démonstration (`src/data/mock/progress.ts`) fusionnées avec les vrais résultats du LAB.
- Les informations scolaires ne sont pas modifiables par l'élève : une demande de correction est enregistrée sur le téléphone et sera envoyée à l'administration quand le serveur l'acceptera (route `/api/corrections` pas encore créée).
