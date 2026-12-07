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
```

Pour ajouter une fonctionnalité : créer `src/features/<nom>/`, un service dans `src/services/`,
puis brancher l'écran dans `src/app/`.

## Commandes

- `npm install` — installer les dépendances
- `npx expo start` — lancer le serveur de développement (scanner le QR code avec Expo Go)
- `npm run typecheck` — vérifier les types
