# MHÉVORA — Agent de collecte documentaire (serveur)

Service **côté serveur** qui recherche, télécharge, classe et contrôle des documents pédagogiques
(sous-système francophone du Cameroun), puis les soumet à une **validation humaine** avant publication
dans la bibliothèque de l’application. Aucune clé d’API n’est jamais envoyée à l’application mobile.

## Démarrer

Prérequis : Node.js **22.18 ou plus récent** (aucune dépendance à installer : SQLite et TypeScript sont pris en charge nativement).

```bash
cd server
cp .env.example .env      # puis choisir un ADMIN_TOKEN long (≥ 16 caractères)
npm start                 # interface : http://127.0.0.1:8787/admin/
npm test                  # tests (fixtures locales, aucune collecte réelle)
npm run pilot -- --class Tle --series C --subject mathematiques --max 15   # recherche réelle en ligne de commande
```

Derrière un proxy HTTP(S), lancer avec `NODE_USE_ENV_PROXY=1`.

## Fonctionnement

1. **Recherche** (interface « Nouvelle recherche » ou `pilot`) : classe, série, matière, année scolaire, séquence, types de documents ;
   « documents » ou « programme / progression APC ».
2. **Ordre des sources** : sites officiels (MINESEC, Office du Bac) → moteur web configurable (Brave ou Google, si une clé est fournie
   dans `.env`) → sites publics connus (connecteur WordPress, ex. sujetexa.com). Scribd : **référencé seulement** (conditions d’utilisation).
   Liens Google Drive : référencés, pas téléchargés.
3. **Téléchargement** : uniquement des PDF ; robots.txt respecté ; délai entre requêtes par site, ralentissement automatique si le site
   répond HTTP 429 ; taille maximale ; URL vérifiées à chaque redirection (pas d’adresse locale/privée, ports 80/443 seulement).
4. **Analyse** : pages, métadonnées PDF, texte ; classement automatique (classe, séries, matière, année, séquence/trimestre, type,
   examen, corrigé, notions, établissement) avec niveau de confiance et **indice exact** utilisé.
5. **Contrôles** : doublons exacts (SHA-256) et quasi-doublons (MinHash), fichiers tronqués/chiffrés/scannés/illisibles,
   incohérence avec la recherche, provenance (officielle vérifiée, tiers, inconnue), document se présentant comme officiel
   sans provenir d’une source officielle vérifiée, droits inconnus.
6. **Validation** (onglet « Validation ») : aperçu PDF, source, indices, correction du classement, accepter / rejeter,
   puis **publier** — impossible tant que les droits ne sont pas établis (« autorisé » ou « public officiel », ce dernier réservé
   aux sources officielles vérifiées) ou si le fichier est incomplet.
7. **Programmes APC** : modules, familles de situations, séquences, chapitres, leçons, objectifs, compétences extraits avec la page
   et l’extrait exact du document source.
8. **Reprise** : chaque recherche est découpée en tâches enregistrées ; après un arrêt, elle reprend où elle s’était arrêtée.
   Tout est journalisé (onglet « Recherches ») et chaque action de validation est tracée (table `audit`).

## API

- `GET /api/library?classLevel=Tle&series=C&subject=mathematiques&chapter=suites` — documents **publiés** uniquement (public).
- `GET /api/library/:id/file` — fichier d’un document publié.
- `/api/admin/*` — réservé à l’administrateur (`Authorization: Bearer <ADMIN_TOKEN>`).

Le serveur écoute par défaut sur `127.0.0.1` uniquement. Pour que le téléphone accède à la bibliothèque en local :
`HOST=0.0.0.0 npm start`, puis dans l’application `EXPO_PUBLIC_API_URL=http://<IP-du-PC>:8787`.

## Données

`server/data/` (ignoré par Git) : base `mhevora.db` et fichiers `files/<ab>/<sha256>.pdf`. Chaque document conserve son URL d’origine,
la page où le lien a été trouvé et la date de collecte.

## Bibliothèque documentaire (Terminale C)

Organisation : Terminale C → matière → séquence → sujets → document. Catégories séparées : évaluations de séquence, compositions périodiques, examens blancs, examens officiels, corrigés.

```
npm run library -- init                # objectifs (8 matières × 6 séquences × 10 = 480) et références de la phase 1
npm run library -- references          # programmes, progressions, listes de manuels + niveau de fiabilité
npm run library -- import-references   # télécharge réellement les références officielles accessibles
npm run library -- bilan               # validés / en attente / manquants par matière et séquence
```

Derrière un proxy : préfixer avec `NODE_USE_ENV_PROXY=1`. Un objectif n'est jamais rempli artificiellement : les manquants sont comptés sur les documents validés par un administrateur.
