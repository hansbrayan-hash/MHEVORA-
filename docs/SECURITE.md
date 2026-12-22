# MHÉVORA — Sécurité et protection des données

La sécurité est un **pilier transversal** : elle s'applique à chaque chantier (bibliothèque, intelligence
artificielle, statistiques, comptes, administration, documents, paiements, LAB). Ce document décrit l'état réel,
vérifié par des tests, et ce qui reste à construire.

## 1. Audit du 10 décembre 2026 — méthode

Tests d'attaque automatiques contre l'API réelle (serveur HTTP lancé sur une base temporaire) :
`server/test/security.test.ts`, exécutés avec `cd server && npm test`. Chaque test joue le rôle d'un attaquant
(élève curieux, robot, inconnu) et vérifie que la tentative échoue.

| # | Tentative | Résultat avant | Résultat après |
|---|---|---|---|
| A1 | Lire ou écraser les activités d'un autre élève (identifiant falsifié, même identifiant d'activité) | Bloqué | Bloqué |
| A2 | Ouvrir la pièce (photo, PDF) d'un autre élève, ou sans jeton, ou par une autre route | Bloqué | Bloqué |
| A3 | Entrer dans l'administration sans jeton, avec un faux jeton, un jeton élève, un jeton dans l'URL | Bloqué | Bloqué |
| A4 | Deviner le jeton administrateur par essais répétés | **Faille : aucun frein** | Corrigé : 10 échecs en 15 min → blocage 15 min, échecs journalisés |
| A5 | Administration avec un jeton trop court | Bloqué | Bloqué |
| A6 | Traversée de répertoires (`/admin/../.env`, encodages) | Bloqué | Bloqué |
| A7 | Injections SQL dans les paramètres, identifiants, jetons et contenus | Bloqué (requêtes préparées) | Bloqué |
| A8 | Importer une page web déguisée en photo PNG/JPEG | **Faille : acceptée** | Corrigé : signature réelle du fichier vérifiée |
| A8 | Importer HTML, exécutable, faux PDF, fichier vide, fichier > 15 Mo, nom de fichier hostile | Bloqué | Bloqué |
| A9 | Jetons malformés, trop longs, modifiés ; jeton lisible dans la base | Bloqué ; jeton stocké en empreinte SHA-256 | Idem |
| A10 | JSON invalide, lots trop grands, activités invalides, corps énorme ; fuite de trace technique | Bloqué | Bloqué |
| A11 | Création massive de comptes | Bloqué (20 / heure / adresse) | Limiteur propre à chaque serveur (défaut de conception corrigé) |
| A12 | Accéder à un document non publié de la bibliothèque | Bloqué | Bloqué |
| A13 | Lire la base ou les pièces des élèves avec un autre compte du serveur | **Faille : base lisible par tous (644)** | Corrigé : base 600, dossiers 700, fichiers 600 |
| A14 | Secret (clé API, mot de passe, clé privée) dans le code publié ou l'application | Aucun trouvé | Contrôle automatique permanent |
| A15 | Sauvegarde puis restauration | **Absent** | `npm run backup` + test de restauration (intégrité, contenu, rotation) |

Sauvegarde réelle effectuée sur la base du serveur le 10/12/2026 : restauration vérifiée (OK).

## 2. Ce qui est en place

- **Cloisonnement des élèves** : chaque requête est rattachée à l'élève du jeton, jamais à un identifiant
  envoyé par l'appareil. Toutes les requêtes SQL filtrent par élève et sont préparées.
- **Jetons** : 256 bits aléatoires, stockés uniquement en empreinte ; comparaison du jeton administrateur à temps constant.
- **Fichiers** : types autorisés (PDF, JPEG, PNG) avec vérification de la signature ; taille bornée ;
  chemin calculé par empreinte, jamais à partir d'un nom fourni ; servis avec `sandbox`, `nosniff`, sans cache.
- **Collecte** : protection contre les requêtes vers des adresses internes (SSRF), robots.txt respecté,
  publication impossible sans droits établis ni validation humaine.
- **Administration** : écoute locale par défaut, jeton obligatoire, anti force brute, journal des actions (`audit`).
- **Interface d'administration** : aucune donnée externe insérée en HTML brut ; politique de sécurité du contenu stricte.
- **Application mobile** : aucune clé ; seule variable publique : l'adresse du serveur.
- **Sauvegardes** : `npm run backup` (base à chaud + fichiers, 7 conservées, dossier privé, test de restauration).

## 3. Ce qui manque — plan par chantier

### Comptes et authentification (chantier 6)
- **Fait côté serveur (H1, 19 décembre 2026, non déployé)** : comptes pseudonyme + mot de passe (scrypt, sel propre,
  12 à 128 caractères utilisés exactement comme saisis), sessions `mhs_` (empreinte SHA-256, 60 jours sans usage, 180 jours
  au plus, révocation, déconnexion de tous les appareils), blocage persistant par compte et limites par adresse et par
  pseudonyme, code de récupération de 80 bits à usage unique (empreinte scrypt), aucun secret dans les journaux (testé),
  adresse réelle lue seulement derrière un proxy de confiance (`TRUSTED_PROXIES`), rattachement et fusion des historiques
  anonymes explicites, transactionnels et annulables. Tests : `server/test/accounts.test.ts`.
- **Corrigé après l'audit de sécurité (B1, B2, B3, N1, 19 décembre 2026)** :
  - B1 : chaque tentative (connexion, vérification du mot de passe, récupération, inscription) est comptée **avant** le
    calcul scrypt, de façon atomique ; une seule tentative à la fois par compte ; au plus 4 calculs scrypt simultanés et
    32 en attente, au-delà réponse 503 « serveur occupé » sans compter de tentative.
  - B2 : une connexion n'ouvre de session que si le mot de passe n'a pas changé pendant sa vérification ; un changement de
    mot de passe ne s'applique que si le mot de passe vérifié est toujours en place (sinon 409).
  - B3 : le code de récupération est consommé par une écriture conditionnelle unique : deux demandes simultanées → une seule réussit.
  - N1 : un corps JSON `null`, tableau, texte, nombre ou mal formé → réponse 400 (plus d'erreur 500).
  - Tests reproduisant les attaques de l'audit : `server/test/accounts-concurrency.test.ts`.
- **Limites connues, non corrigées (à traiter plus tard)** :
  - N2 : `undoMerge` ne vérifie pas les activités créées après la fusion dans le compte qui feraient référence à une pièce
    déplacée ; elle n'a aucun contrôle d'autorisation (acceptable tant qu'aucune adresse web ne l'appelle).
  - N3 : quiconque connaît un pseudonyme peut bloquer ce compte (5 échecs → 15 min et plus) ; le code de récupération
    passe outre ce blocage par compte, mais pas les limites par adresse.
  - N4 : limites par adresse et par pseudonyme en mémoire : remises à zéro au redémarrage, propres à un seul serveur,
    plus anciennes entrées oubliées au-delà de 50 000.
  - N5 : l'inscription révèle qu'un pseudonyme existe déjà (inévitable pour un choix de pseudonyme, limité par adresse).
  - N6 : CORS ouvert (`*`) : sans cookie, donc sans risque de requête forgée, mais à restreindre aux origines connues au déploiement (H4).
  - N7 : `student_merge_items` garde des copies des lignes fusionnées : à effacer avec le compte (droit de suppression).
- Reste : écrans de l'application (H2), suppression de compte, rôles enseignant et administrateur.
- Rôles : élève, enseignant, administrateur d'établissement, administrateur MHÉVORA ; un compte nominatif par
  administrateur (aujourd'hui : un seul jeton partagé, journal au nom « admin »).
- Sur le téléphone : jeton dans le stockage chiffré du système (aujourd'hui : stockage privé de l'application, non chiffré).
  Préparé en H2.0 pour les comptes : coffre `expo-secure-store` (`src/account/sessionStorage.ts`), pas encore utilisé par les écrans.
- Aujourd'hui, perdre le téléphone = perdre l'accès au journal sauvegardé sur le serveur.

### Données des élèves
- Droit de suppression : effacement complet du compte et des pièces (absent aujourd'hui).
- Règles de conservation (durée, archivage, effacement des comptes inactifs) à définir avec toi.
- Élèves mineurs : consentement des parents, informations minimales ; vérifier les obligations de la loi camerounaise
  sur la protection des données personnelles avec un juriste avant le lancement.
- Le compteur de synchronisation est global à tous les élèves (révèle un volume d'activité, pas de contenu) : à cloisonner.

### Serveur et production (chantiers 6 et 8)
- HTTPS obligatoire : le serveur doit être placé derrière un proxy TLS (avec HSTS) ; jamais exposé en HTTP.
- Limitation générale des requêtes de l'API élève (aujourd'hui : inscription et administration seulement).
- Limiteurs en mémoire : à remplacer par un stockage partagé si plusieurs serveurs.
- Sauvegardes planifiées chaque jour et copiées hors de la machine ; chiffrement du disque chez l'hébergeur.
- SQLite n'offre pas de politiques de sécurité par ligne : le cloisonnement est appliqué dans chaque requête
  et vérifié par les tests A1, A2 et A7. À réévaluer si la base change.
- Procédure d'incident (détection, coupure des jetons, information des familles) à rédiger.

### Documents
- Les PDF et photos importés sont analysés par des outils externes (Poppler, Tesseract) : les exécuter avec
  des limites de temps et de mémoire, idéalement dans un environnement isolé.

### Intelligence artificielle (chantier 3)
- Aucun moteur d'IA n'existe encore. Règles à appliquer dès sa conception :
  textes et documents des élèves traités comme des données non fiables, jamais comme des instructions ;
  clés uniquement sur le serveur ; contexte limité à l'élève concerné ; quotas par élève contre les abus.

### Paiements (chantier 7)
- Aucune donnée de paiement conservée par MHÉVORA ; confirmations Mobile Money vérifiées côté serveur uniquement.

## 4. Règle de travail

Toute nouvelle fonction qui touche aux comptes, aux données d'élèves, aux fichiers ou à l'administration
s'accompagne de tests d'attaque ajoutés à `server/test/security.test.ts`. Un mécanisme sensible n'est jamais
modifié sans avoir compris son fonctionnement et prévu ses tests.
