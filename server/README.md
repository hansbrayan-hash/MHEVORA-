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

## Lecture des PDF (moteur renforcé)

Chaque PDF est lu page par page, en choisissant la meilleure méthode pour chaque page :

1. **Poppler** (`pdftotext -layout`) : texte avec sa mise en page (colonnes, alignements, formules en Unicode : x², √, ∫, Δ, uₙ…).
2. **Lecteur intégré** (sans outil externe) si Poppler est absent ou moins bon sur une page.
3. **OCR Tesseract** (français + anglais, 300 dpi) pour les pages scannées, vides, illisibles ou portant seulement un filigrane (CamScanner…).
   Le texte OCR n'est gardé que s'il est meilleur ; sa confiance est mesurée.

Nettoyage : lettres mathématiques Unicode, ligatures, police Symbol mal encodée, filigranes de scanner.
Détection : pages blanches, pages **illisibles** (encre présente mais aucun texte fiable), documents **incomplets** (« page 2 sur 3 » avec 2 pages, exercice sauté, « tournez la page » en dernière page, barème inférieur à 20), lignes de formules.
Classement : matière, classe, série, chapitres, séquence (« Évaluation N°3 », « Évaluation n°1 du 2e trimestre » → séquence 3, « SEQ4 », « Deuxième séquence »…), type d'évaluation.

L'analyse détaillée est enregistrée dans `document_analyses` et `document_pages` ; la fiche du document validée par l'administrateur n'est jamais modifiée.

Installation des outils (Debian/Ubuntu) — sans eux, le serveur fonctionne avec le lecteur intégré, sans OCR :

```
sudo apt-get install poppler-utils tesseract-ocr tesseract-ocr-fra tesseract-ocr-eng
```

Sous Windows : installer Poppler et Tesseract (avec le français) puis ajouter leurs dossiers `bin` au PATH.

```
npm run library -- analyze all                  # relit tous les PDF enregistrés et compare avec l'ancienne lecture
npm run library -- analyze 12 40 58             # seulement certains documents
npm run library -- import-batch ./lot           # import massif d'un dossier de PDF
npm run library -- import-batch lot.jsonl       # manifeste : {"path":"a.pdf","url":"https://…","referrer":"https://…"} par ligne
```

Import massif : analyse en parallèle, doublons écartés par empreinte (relancer reprend là où l'import s'est arrêté), journal JSONL dans `data/imports/`. Un fichier sans URL d'origine garde une provenance `local:` et le signalement « source inconnue » ; tout reste en attente de validation.

| Variable | Défaut | Rôle |
|---|---|---|
| `OCR_ENABLED` | `1` | `0` pour désactiver l'OCR |
| `OCR_MAX_PAGES` | `30` | pages passées à l'OCR au maximum par document |
| `OCR_DPI` | `300` | résolution du rendu pour l'OCR |
| `IMPORT_CONCURRENCY` | min(4, processeurs − 1) | documents analysés en parallèle à l'import |
| `MHEVORA_DISABLE_TOOLS` | — | `1` simule l'absence de Poppler/Tesseract (tests) |

## API élève (journal pédagogique)

Toutes les activités scolaires de l'élève (questions, épreuves importées, cours lus, quiz, flashcards, LAB, corrections) sont enregistrées dans un journal unique côté application (`src/tracking/`) puis synchronisées ici.

- `POST /api/student/register` : crée un compte appareil et renvoie un jeton (stocké uniquement haché côté serveur ; 20 inscriptions/heure/IP).
- `POST /api/student/activities` : envoi d'un lot d'activités (fusion par identifiant, la version la plus récente gagne, jamais de perte de temps de travail).
- `GET /api/student/activities?since=<rev>` : activités modifiées depuis une révision.
- `GET /api/student/summary` : résumé par matière.
- `POST /api/student/submissions` : dépôt d'une photo (JPEG/PNG) ou d'un PDF (15 Mo max). Analyse avec le moteur existant (texte natif, OCR, matière, séquence). Un même fichier déposé deux fois n'est pas dupliqué.
- `GET /api/student/submissions/:id[/file]` : uniquement pour l'élève propriétaire.

Chaque requête est limitée aux données de l'élève du jeton : un élève ne peut ni lire ni modifier les données d'un autre.
Les routes `/api/student/*` acceptent un jeton d'appareil anonyme ou une session de compte (`mhs_…`).

## Comptes élèves (`/api/account/*`)

Pseudonyme unique + mot de passe (12 à 128 caractères, utilisé exactement comme saisi), profil (nom d'affichage, classe,
série, établissement facultatif). Aucun e-mail ni numéro de téléphone. Logique : `src/student/accounts.ts`.

- `POST /api/account/register` : `{ pseudo, password, displayName, classLevel, series, school?, deviceLabel?, anonymousToken?, linkAnonymous? }`
  → session + **code de récupération affiché une seule fois**. Avec `anonymousToken`, `linkAnonymous` (true/false) est obligatoire.
- `POST /api/account/login` · `POST /api/account/logout` · `POST /api/account/logout-all`
- `GET /api/account/me` · `GET /api/account/sessions` · `POST /api/account/sessions/:id/revoke`
- `POST /api/account/password` : `{ currentPassword, newPassword }` (toutes les sessions révoquées, nouvelle session).
- `POST /api/account/recover` : `{ pseudo, recoveryCode, newPassword }` (nouveau code, toutes les sessions révoquées).
- `POST /api/account/attach-anonymous` : `{ anonymousToken, password, confirm: true }` — fusion explicite et transactionnelle
  de l'historique anonyme du téléphone dans le compte. Annulable par la fonction `undoMerge` (pas d'adresse web) si rien n'a changé depuis.

Sessions : 60 jours sans usage, 180 jours au plus. Blocage d'un compte après 5 échecs (15 min, puis 30, puis 60 au plus).
Chaque tentative est comptée avant la vérification ; une seule tentative à la fois par compte (sinon 429).
Au plus 4 calculs de mot de passe simultanés et 32 en attente : au-delà, réponse 503 (réessayer plus tard).
Un corps de requête qui n'est pas un objet JSON reçoit une réponse 400.
Derrière un hébergeur : régler `TRUSTED_PROXIES` (voir `.env.example`).
