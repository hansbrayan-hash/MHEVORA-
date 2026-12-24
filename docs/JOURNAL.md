# MHÉVORA — Journal du projet, étape par étape

Ce journal raconte ce qui a été fait, dans l'ordre, et où en est chaque chantier.
Il complète `docs/VISION.md` (la vision et les règles) et `docs/SECURITE.md` (l'audit de sécurité).
Dernière mise à jour : **10 décembre 2026**.

---

## Où en est-on (résumé)

| Chantier | État |
|---|---|
| 1. Interface et stabilité | **Terminé** (validé par le propriétaire le 10/12/2026) |
| 2. Bibliothèque documentaire | **En cours** : S1 de Terminale C collectée, auditée et validée (118 épreuves) ; S2 non commencée |
| 3. Moteur pédagogique | Pas commencé (premières bases : questions libres, suggestions de quiz) |
| 4. Dossier pédagogique | Bien avancé : journal d'activités unique, compétences, notions, statistiques réelles |
| 5. MHÉVORA LAB | Une simulation réelle (dosage acide fort – base forte) |
| 6. Comptes et administration | Pas commencé (compte de démonstration ; interface d'administration de la collecte existe) |
| 7. Modèle économique | Pas commencé |
| 8. Lancement | Pas commencé |
| Pilier sécurité (transversal) | Audit fait, 15 tests d'attaque, corrections appliquées ; reste à faire listé dans `docs/SECURITE.md` |

**Tests au 10/12/2026 :** application 63/63, serveur 63/63, vérification des types sans erreur (application et serveur).

---

## Étape 1 — Démarrage de l'application (7 décembre 2026)

- Création du projet Expo (React Native) : navigation à 4 onglets (Accueil, Apprendre, Progression, Profil), thème visuel, premier écran d'accueil.

## Étape 2 — Premières fondations (8 décembre 2026)

- **MHÉVORA LAB** : architecture des simulations et première vraie simulation, le dosage acide fort – base forte.
- **Agent de collecte documentaire** côté serveur (Node 22, SQLite) et bibliothèque dans l'application.
- **Animations** : transitions, révélations au défilement, graphiques animés, option « animations réduites » ; refonte des 4 onglets.

## Étape 3 — Bibliothèque et lecture des documents (9 décembre 2026)

- Références officielles de Terminale C, objectifs de collecte, liste officielle des manuels 2026-2027, import manuel de fichiers.
- Collecte améliorée : recherche paginée sur les sites, téléchargement au fil de l'exploration, bilan de chaque lot.
- Lecture des PDF renforcée : texte, OCR pour les scans (Poppler + Tesseract), formules, contrôle de complétude (pages ou exercices manquants), import massif.

## Étape 4 — Suivi pédagogique et identité (9 décembre 2026)

- **Journal d'activités unique** (`src/tracking/`) : espaces matières, questions libres, statistiques. Règle : jamais de second système de statistiques.
- Logo MHÉVORA et animation d'ouverture (« JUST WAKE UP »).

## Étape 5 — Mise en cohérence du chantier 1 (9-10 décembre 2026)

- Accueil, Profil et Progression branchés sur les **données réelles** de l'élève (plus de faux chiffres ; ce qui reste de démonstration est marqué « Démo »).
- Dossier pédagogique : état de chaque notion, évolution sur 6 mois, suggestion de quiz (reprendre une faiblesse, découvrir, réviser).
- LAB : le temps passé hors de l'application n'est plus compté.
- **Matières de Terminale C** harmonisées partout. À ta demande :
  - « Français » supprimé ;
  - **Langue française** et **Littérature** séparées (deux matières distinctes) ;
  - au total **10 matières** : Mathématiques, Physique, Chimie, Informatique, Philosophie, Langue française, Littérature, Histoire-Géographie, ECM, Anglais.
- Les anciennes données « français » sont converties automatiquement, sans perte (application et serveur).
- Vérifié dans un navigateur : aucune erreur.
- **Le chantier 1 est déclaré terminé par le propriétaire.**

## Étape 6 — Vision et méthode écrites (10 décembre 2026)

- `docs/VISION.md` : la vision, les 8 chantiers dans l'ordre, la méthode (un chantier à la fois, ne jamais repartir de zéro, ne jamais détruire de données) et les règles permanentes.
- Idée mise de côté : le **mode anti-distraction** (blocage des autres applications), à reprendre au chantier 8.

## Étape 7 — Pilier sécurité (10 décembre 2026)

- Audit réel par **15 tests d'attaque automatiques** (A1 à A15), dans `server/test/security.test.ts`.
- Corrections appliquées :
  - blocage après 10 essais de mot de passe administrateur erronés ;
  - limite d'inscriptions ;
  - contrôle du vrai type des fichiers envoyés (PDF, PNG, JPEG) ;
  - fichiers et base lisibles seulement par le serveur ;
  - journal des tentatives refusées.
- **Sauvegarde** avec test de restauration automatique (`npm run backup`).
- Tout est détaillé dans `docs/SECURITE.md`, y compris ce qui reste à faire : vrais comptes, chiffrement sur le téléphone, droit à l'effacement, protection des mineurs à vérifier avec un juriste, sauvegardes hors du serveur…

## Étape 8 — Collecte S1 de Terminale C (10 décembre 2026)

Ta consigne : « quand je dis S1, tu cherches toutes les épreuves de S1 de chaque matière, 10 par matière ».

- Ajout de la recherche **par séquence** (`npm run pilot -- … --sequence 1`).
- Plusieurs corrections du classement automatique après vérification des résultats réels :
  - ne garder que les titres qui nomment la bonne séquence ;
  - écarter les séries techniques (F, CG, IH, MVT…) ;
  - reconnaître « TLeCD » et « TLeACD » comme Terminale ;
  - ne plus confondre « première séquence » avec la classe de Première ;
  - requêtes adaptées pour l'ECM, la Langue française et la Littérature.
- Sites officiels essayés en premier :
  - le site du **MINESEC** est en panne et probablement compromis ;
  - celui de l'**Office du Bac** est injoignable ;
  - toutes les épreuves viennent donc de **sujetexa.com** (site non officiel).

## Étape 9 — Audit de la collecte S1 (10 décembre 2026)

Rapport complet : `docs/collecte/audit-S1-terminale-C.md`.

- Règle appliquée : une épreuve n'est comptée que si son PDF est **réellement présent**, intact, lisible et sans défaut bloquant. Un simple lien n'est jamais compté.
- Premier bilan : 115 épreuves, dont 3 doublons ; il manquait 6 épreuves (Physique 1, Philosophie 2, Langue française 1, ECM 2).

## Étape 10 — Complément ciblé (10 décembre 2026)

- Recherche limitée aux 4 matières en manque, page par page, sans collecte générale.
- **11 PDF récupérés**, tous vérifiés en lisant leur contenu ; 10 comptés, 1 écarté (ECM « première mensualité », séquence douteuse).
- Vérification plus fine des doublons : 6 groupes en tout. Par exemple, un même sujet de Physique réutilisé par deux écoles.
- Vérifications humaines enregistrées dans `docs/collecte/verifications-S1-terminale-C.json`.

**Résultat : 118 épreuves distinctes, au moins 10 par matière.**

| Matière | Épreuves | Matière | Épreuves |
|---|---|---|---|
| Mathématiques | 13 | Langue française | 11 |
| Physique | 10 | Littérature | 11 |
| Chimie | 14 | Histoire-Géographie | 14 |
| Informatique | 11 | ECM | 11 |
| Philosophie | 10 | Anglais | 13 |

## Étape 11 — Page de consultation (10 décembre 2026)

- Nouvelle commande `npm run consultation` (dans `server/`) : elle crée un dossier hors ligne avec une page `index.html` et une **copie** de chaque PDF, rangée par matière.
- La page classe les épreuves par matière, année et établissement. Chaque épreuve peut être ouverte ou téléchargée.
- Des étiquettes signalent les doublons, les scans flous, les pages manquantes et le statut de validation.
- Les fichiers originaux ne sont jamais modifiés (vérifié par empreinte avant et après).
- Livrée en zip (47 Mo) : à décompresser sur le PC, puis ouvrir `index.html`.

## Étape 12 — Décisions du propriétaire (10 décembre 2026)

- **Validation** : les 118 épreuves sont acceptées. Cela passe par l'administration du serveur et chaque validation est inscrite au journal d'audit. Les 7 doublons restent « à valider ».
- **Droits** : laissés **« non vérifiés »**. Conséquence : le serveur interdit leur publication, donc elles **n'apparaissent pas dans l'application** pour les élèves.

---

## Étape 13 — Collecte S2 lancée (10 décembre 2026)

- Reconnaissance des titres corrigée avant la S2 : « SÉQUENCE N°2 », « Évaluation 2 », « TERMINALE ACD » sont maintenant bien lus (2 tests ajoutés, serveur 65/65).
- Collecte S2 de Terminale C : 126 PDF réellement téléchargés (n° 242 à 367), reclassement fait.
- **Reste à faire** : audit S2 (doublons, cas incertains, n° 364 = bac du Sénégal à écarter), complément ciblé si une matière a moins de 10 épreuves, page de consultation, validation par le propriétaire.

## Étape 14 — Première publicité (10 décembre 2026)

- Dossier indépendant `marketing/mhevora-ad-01` ; aucun fichier de l'application modifié.
- Vraies captures de l'application (version web) avec un profil de démonstration fictif « Aïcha », rempli par une vraie utilisation (option B choisie par le propriétaire).
- Vidéo `mhevora-ad-01.mp4` : 23 s, 1080 × 1920, 30 i/s, musique originale générée par calcul (aucune œuvre protégée), aucun service payant. Détails dans `marketing/mhevora-ad-01/PLAN.md`.

## Étape 15 — Publicité n°2 « Just wake up » (11 décembre 2026)

- Demande du propriétaire : une histoire d'élève (motivée mais distraite, bloquée, sans méthode) puis l'accroche « Tu en as marre… », MHÉVORA, JUST WAKE UP et la mission en 3 mots.
- Voix off : voix de synthèse gratuites essayées et refusées → vidéo sans voix, en textes animés.
- Vidéo `marketing/mhevora-ad-02/mhevora-ad-02.mp4` : 30 s, 1080 × 1920, 30 i/s. Personnage dessiné et fictif ; écrans réels (accueil, questionnaire, LAB). Détails dans `marketing/mhevora-ad-02/PLAN.md`.
- Réseau de l'environnement : hôtes Hugging Face ajoutés pour l'essai des voix.

## Étape 16 — Film publicitaire 01 « Elle voulait comprendre » et logos (11 décembre 2026)

- Film de 40 s, 1080 × 1920, 30 i/s : `marketing/mhevora-film-01/mhevora-film-01.mp4`, avec voix off féminine (Kokoro, gratuite et utilisable hors ligne), musique et bruitages composés (aucune musique protégée), et sous-titres.
- Une seule élève du début à la fin. Bloquée sur une démonstration de suite géométrique, elle découvre MHÉVORA (vrais écrans : accueil, Apprendre, Progression, questionnaire, LAB), puis revient à son cahier et réussit la démonstration.
- Storyboard, sources, éléments graphiques et contrôle qualité : `storyboard/`, `scenes/`, `graphiques/`, `CONTROLE-QUALITE.md` (avec la liste des défauts non corrigés).
- Logos complets avec le nom (carré et horizontal, fond nuit, clair ou bleu) : `marketing/mhevora-film-01/graphiques/logo/`.
- Aucun fichier de l'application n'a été modifié.

## Étape 17 — Vidéos 02, 03 et 04, textes seuls, sans voix (11 décembre 2026)

- **Demande** : produire les vidéos suivantes comme la version sans voix du film 01. Les phrases de la voix off deviennent des textes à l'écran.
- **Vidéo 02 « J'ai pourtant révisé… »** (`marketing/mhevora-video-02/`, 35 s) : un exercice de suites où la formule apprise par cœur bloque. La méthode « je compte les termes » débloque l'élève.
- **Vidéo 03 « Concrètement, MHÉVORA, c'est quoi ? »** (`marketing/mhevora-video-03/`, 40 s) :
  - uniquement des captures de la vraie application : accueil, matières, chapitres, question avec correction, LAB dosage en mode Guidée ;
  - un vrai « Arrêt parfait » obtenu en s'arrêtant au virage de couleur ;
  - la capture du LAB est déterministe (horloge figée).
- **Vidéo 04 « Connaître la formule ne suffit pas »** (`marketing/mhevora-video-04/`, 35 s) : tangente à f(x) = x ln x au point d'abscisse 1. Méthode en 3 questions, calculs vérifiés : T : y = x − 1.
- **Musique** : originale, créée par synthèse, sans œuvre protégée. Aucun service payant, aucune donnée réelle d'élève, aucun fichier de l'application modifié.
- Chaque dossier contient la vidéo, `LEGENDE.txt`, `LISEZ-MOI.md`, `CONTROLE-QUALITE.md` et un storyboard.

## Étape 18 — Direction « ENERGY MOTION » : publicité de référence et campagne (11 décembre 2026)

- **Demande** : une nouvelle direction publicitaire dynamique :
  - accroche dès la première seconde ;
  - montage au tempo ;
  - typographie animée ;
  - musique et bruitages synchronisés ;
  - fin de marque forte.
- **Pub de référence ENERGY 01** (`marketing/mhevora-energy-01/`, 26,5 s), puis **ENERGY 01 v2** (`marketing/mhevora-energy-01-v2/`, 33 s), validée par le propriétaire. La v2 apporte :
  - moins de chimie ;
  - plusieurs matières ;
  - un vrai parcours émotionnel (difficulté → découverte → erreur → compréhension → satisfaction) ;
  - une montée visuelle et sonore avant le logo.
- **Campagne dans ce style** :
  - **ENERGY 02** « J'ai pourtant révisé… » (32 s) ;
  - **ENERGY 03** « Une semaine avec MHÉVORA » (33 s) ;
  - **ENERGY 04** « Connaître la formule ne suffit pas » (32 s).
- **Moteur partagé** `marketing/outils/energy/` :
  - montage, typographie et cartes 3D des vraies interfaces ;
  - musique synthétisée et calée sur le montage ;
  - mixage à −14 LUFS.
- **Nouvelles captures réelles** de l'application web locale, avec des copies du profil fictif « Aïcha » : `capture/matieres.cjs` et `outils/energy/capture/complements.cjs`.
  - Matières couvertes : physique, philosophie, anglais, informatique, histoire-géographie, ECM, et cartes de dérivées en maths.
  - Les réponses ont réellement été données dans l'application.
  - Les chapitres « Bientôt » ne sont jamais présentés comme disponibles.
- Aucun fichier de l'application modifié, aucune musique protégée, aucun service payant.
- **Rien n'est publié sur TikTok** sans l'accord du propriétaire pour chaque vidéo.

## Étape 19 — Publicité « KINETIC 01 », version silencieuse et version voix off (11 décembre 2026)

- **Nouveau cahier des charges** du propriétaire (« kinetic motion ») : ENERGY 02, 03 et 04 ne sont pas livrées (`STATUT.md` dans chaque dossier), et la publicité est refaite depuis la base.
- **Deux vidéos**, 9:16, 1080 × 1920, 30 images/s, dans `marketing/mhevora-kinetic-01/` :
  - **version silencieuse** (27 s) : textes cinétiques, téléphone 3D, vraies interfaces qui se construisent morceau par morceau, LAB (dosage), logo 3D ;
  - **version voix off** (30 s) : voix de synthèse originale (Kokoro, voix « ff_siwis », aucune voix clonée), sur les cinq séquences demandées.
- **Moteur** `scenes/pub.html` : la version voix off réutilise les mêmes scènes, retimées (`scenes/voix.js`).
- **Son** : musique électronique originale synthétisée, effets calés sur l'image. Sous la voix, la musique s'efface (voix 7 dB au-dessus). Niveau : −14 LUFS, crête ≤ −2 dB.
- **Contrôle complet** des deux rendus avant livraison (`CONTROLE-QUALITE.md`).
  - Un défaut a été trouvé et corrigé : le mot MHÉVORA était partiellement masqué par les barres 3D du logo.
- Les vidéos de référence annoncées n'ont pas été reçues. Le travail suit uniquement les cahiers des charges écrits.
- **Ce qui n'a pas été fait** : aucun fichier de l'application n'a été modifié, et rien n'a été publié sur TikTok.

## Étape 20 — Progression simplifiée et points (14 décembre 2026)

- **Plan de maths complété** (`src/content/programme.ts`) : 9 → 13 chapitres. Ajouts : statistiques à deux variables, isométries et similitudes, coniques, géométrie dans l'espace.
  - Preuves dans le texte des documents de la bibliothèque. Similitudes et coniques : Bac C/E 2022 et épreuve zéro régionale 2026. Espace : épreuve zéro 2026. Statistiques : plusieurs devoirs de séquence et un bac blanc de Tle C.
  - Le programme officiel MINESEC n'a pas été trouvé : le plan reste indicatif. Les identifiants existants n'ont pas changé.
- **Progression** (`ProgressScreen.tsx`) : résumé de la semaine (même phrase que l'Accueil, `weekSummaryText`), 10 cercles « chapitres travaillés / chapitres du plan », régularité sur 12 semaines avec les points, accès à Mon journal. L'ancienne page est conservée dans `ProgressScreenPhase2.tsx`.
- **Points** (`points.ts`) : 1 point par journée active, +1 si une activité pédagogique est terminée (au moins 1 min ou une réponse évaluée), 2 points au maximum par jour. Recalculés depuis le journal, sans compteur séparé.
- **Mon journal** reçoit les 3 chiffres (minutes de la semaine, jours d'affilée, bonnes réponses) et les rubriques détaillées qui étaient sur l'ancienne Progression.
- Tests : 122 réussis. Captures à 360 px : aucun texte coupé.

## Étape 21 — Suivi pédagogique : matière → chapitres → chapitre → objectifs (14 décembre 2026)

- **Parcours** : cercle d'une matière (Progression) → `/suivi/[matiere]` (tous les chapitres du plan, dans l'ordre, avec 4 états : non étudié, découvert, en consolidation, maîtrisé) → `/suivi/[matiere]/[chapitre]` (description, objectifs, notions, difficultés relevées, activités recommandées). Chaque objectif s'ouvre sur son diagnostic. Le Bilan existant reste accessible.
- **Niveaux séparés** (`src/content/objectives.ts`) : connaissance / compréhension / application pour les sciences ; connaissance / analyse / argumentation / expression écrite pour les matières littéraires ; niveaux propres aux langues. Un objectif n'est maîtrisé que si tous ses niveaux sont acquis : une flashcard ne prouve que la connaissance (auto-évaluée).
- **Objectifs PROVISOIRES** pour 10 chapitres (Suites, MRUV, dosage, complexes, dérivation, algorithmique, méthode philo, grammaire anglaise, décolonisation, institutions), rédigés à partir des cours et questions MHÉVORA, marqués « en attente de relecture ». Les autres chapitres affichent « objectifs à rédiger ».
- **Données** : chaque preuve garde désormais l'élément précis (`itemId`) et le niveau (`level`). Champs facultatifs : aucune migration. Les anciennes réponses sont reliées à leur question seulement quand l'ordre est certain. Tout est recalculé depuis le journal (persistant, synchronisé), sans écraser l'historique.
- **Diagnostic** : sans réponse, « À évaluer ». Une réponse fausse à une question est listée sans cause inventée ; seules les erreurs détectées par une règle du LAB ont une cause.
- **Cours** : `/lecon/[id]?section=n` ouvre le cours sur la partie à revoir.
- Tests : 131 réussis. Captures 360 px ; persistance vérifiée (questionnaire fait, page rechargée, chapitre mis à jour).

## Étape 22 — Mode démonstration (réseau coupé) et partage par tunnel Expo (14 décembre 2026)

- `src/config/appEnv.ts` : variable `EXPO_PUBLIC_APP_ENV=demo`. En démonstration, l'adresse du serveur est ignorée
  (aucune requête ne part de l'application), la synchronisation est coupée et les données sont rangées sous des clés
  séparées (`mhevora-demo.*`) : les données de développement ne sont jamais lues ni modifiées.
- `metro.config.js` : le serveur de développement refuse de servir `server/` (documents, base, exports, `.env`),
  `.git`, `.expo`, `.claude`. Vérifié : un PDF de `server/data` était servi (200) avant, refusé (403) après ;
  les images de l'application restent servies.
- Vérification réseau (navigateur, mode démo, adresse de serveur pourtant définie) : 12 écrans parcourus,
  0 requête hors de l'origine locale.
- Test serveur A14 mis à jour : deux variables publiques autorisées (adresse du serveur, environnement).
- Restent à faire : profils fictifs, historique de démonstration, bouton de réinitialisation, bandeau.

## Étape 23 — Accueil : sculpture animée (14 décembre 2026)

- Nouvel ordre : en-tête (MHÉVORA + profil), message d'accueil (même fonction `welcomeLine`, variante `none`
  qui n'annonce plus de bloc absent), grande animation, rappel discret seulement s'il existe une activité réelle à reprendre.
- Retirés de l'accueil (rien n'est supprimé du projet) : grille des matières, « Pour aujourd'hui » / suggestion,
  semaine et minutes, conseil de méthode. L'ancien écran est conservé dans `HomeScreenPhase2.tsx`.
- `src/features/home/sculpture/` : `timeline.ts` (phases A→D, 4 cycles de 14 s, fond continu, pur et testé),
  `scenes.ts` (6 scènes, correspondance des 10 matières, choix : activité en cours → dernière matière → générale),
  `SculptureStage.tsx` (couches SVG en 2,5D animées par Reanimated ; aucune nouvelle dépendance).
- L'animation attend la fin de l'ouverture (`features/intro/splashState.ts`), s'arrête hors de l'accueil,
  devient une image fixe si les animations sont réduites.
- Scènes propres : maths, physique, chimie, informatique, lettres (philosophie, langue française, littérature, anglais).
  Histoire-géographie et ECM : scène générale (aucune adaptation annoncée).

## Étape 24 — Cours de toutes les matières scientifiques et SVTEEHB 11ᵉ matière (15 décembre 2026)

- Plan des chapitres de physique, chimie, SVTEEHB, informatique et philosophie mis à jour à partir du plan fourni par
  le propriétaire (programme APC de Terminale C). Il reste présenté comme **indicatif**. Aucun identifiant de chapitre,
  de notion ou de compétence n'a été supprimé : l'historique des élèves reste lisible.
- 40 nouveaux cours (physique 11, chimie 8, informatique 7, SVTEEHB 7, philosophie 5, plus le complément du dosage) :
  **57 cours enregistrés**, tous marqués « en attente de relecture » par un enseignant.
- Nouveau bloc de cours « code » (police à chasse fixe, défilement horizontal) pour l'informatique.
- **SVTEEHB** ajoutée comme 11ᵉ matière de Terminale C dans la configuration centrale. L'identifiant historique `svt`
  est conservé ; aucune matière n'est supprimée ni remplacée. Elle apparaît dans Apprendre, Progression (11 cercles),
  l'espace matière et la reconnaissance automatique des questions.
- Accueil : le nombre de matières est calculé depuis la configuration (11) ; l'étape « cours » annonce
  « 57 cours enregistrés, dans 6 matières sur 11 », calculé depuis le contenu. Objets 3D « matières » rendus de nouveau
  avec 11 livres (Blender).
- Tests mis à jour (10 → 11 matières) et ajoutés : chaque cours cité par un chapitre existe ; les nombres annoncés à l'accueil
  suivent la configuration et le contenu.
- Restent sans cours : « Création de pages web » (informatique), « La science, la vérité, la raison » (philosophie),
  et les matières littéraires, l'histoire-géographie, l'ECM et l'anglais.

## Étape 25 — Histoire-Géographie devient Géographie (15 décembre 2026)

- Le programme de Terminale C fourni par le propriétaire ne comporte que la géographie : la matière s'appelle
  désormais « Géographie ». Son identifiant `histoire-geo` est conservé pour l'historique des élèves.
- Supprimés, à la demande du propriétaire : les chapitres d'histoire « Les relations internationales depuis 1945 »
  et « Décolonisation et indépendances », le jeu de flashcards « Repères : Cameroun » et les objectifs de ce chapitre.
- Historique préservé : `RETIRED_CHAPTERS` et `RETIRED_NOTIONS` (`src/content/programme.ts`) gardent un libellé
  lisible pour les activités déjà enregistrées ; un entraînement retiré affiche « Entraînement introuvable ».
- Reconnaissance des questions : le mot « histoire » ne désigne plus cette matière.
- Plan de Géographie remplacé (accord du propriétaire) par les 6 chapitres du programme reçu, en 2 modules :
  diversité physique et humaine du Cameroun, activités traditionnelles, économie moderne au Cameroun, mécanismes
  de la mondialisation, foyers moteurs de l'économie mondiale, le Cameroun et l'Afrique dans la mondialisation.
  Les identifiants `mondialisation`, `puissances`, `afrique-developpement` et leurs notions sont conservés (historique
  des élèves intact). Plan toujours marqué INDICATIF ; aucun cours n'est inventé : les 6 chapitres restent « En préparation ».
- Vérifications : `npm test` 148 réussis / 0 échec, `npx tsc --noEmit` sans erreur, capture mobile de la matière.

## Étape 26 — Moteur pédagogique, étape 1 : référentiel des programmes détaillés (15 décembre 2026)

Données seulement : aucun écran, aucun cours, aucun identifiant existant n'est modifié.

- `src/content/registre.snapshot.ts` + `registre.test.ts` : registre de TOUS les identifiants existants (dernière
  version GitHub 4182ec2 et version de travail) : matières, chapitres, notions (« matière/notion »), compétences, cours,
  questions, cartes, simulation, guides. Un identifiant qui disparaît fait échouer les tests, sauf s'il est inscrit
  dans `REGISTRE_RETIRES` avec sa raison (seuls les éléments d'histoire retirés à la demande du propriétaire).
  Constat : 3 notions ont changé de chapitre dans leur matière (photoelectrique, circuit-lc, liberte), rien n'est perdu.
- `src/content/referentiel/` : programme reçu le 15 décembre 2026 pour Mathématiques, Physique, Chimie, Informatique,
  SVTEEHB et Philosophie (modules, chapitres existants, ligne du programme et objectifs MOT POUR MOT), découpé en
  240 segments selon les règles R1 à R5 (94, 43, 40, 25, 26, 12). Découpage validé par le propriétaire (voir ci-dessous). Non vérifié sur le texte officiel.
- Décisions du propriétaire (cas A à E) appliquées aux données : le référentiel distingue les SEGMENTS (texte du
  programme, mot pour mot : 240) et les UNITÉS du programme (sous-chapitres : 242). D et E (Philosophie) : deux
  segments séparés en unités (« Techniques de la dissertation » / « … de l'étude de texte » ; « pouvoir » /
  « exercice de la liberté individuelle »), texte source conservé. A, B, C : un seul sous-chapitre chacun, avec une
  EXIGENCE D'APPRENTISSAGE (étapes distinctes dans le futur parcours) qui ne modifie pas le découpage.
  Tests : 161 réussis / 0 échec. Rapport corrigé présenté pour validation finale.
- Validation finale du propriétaire (15 décembre 2026) : les 6 référentiels passent au statut « validé »
  (`validatedOn: '2026-12-15'`), toujours « non vérifiés sur le texte officiel ». Les 242 identifiants de
  sous-chapitres sont DÉFINITIFS et inscrits au registre (famille `subChapters`, 685 identifiants au total) :
  en renommer ou en supprimer un fait échouer les tests (vérifié sur une copie séparée). Tests : 162 réussis / 0 échec.
  L'étape 2 (relier les contenus existants) n'est pas commencée : elle attend l'accord du propriétaire.
- Le référentiel est indépendant des cours : les contenus seront reliés par une table de correspondance (étape 2),
  sans duplication. Les 5 autres matières sont notées « programme à intégrer », sans sous-chapitre inventé ;
  le Travail Manuel reste exclu (11 matières).
- Vérifications : `npm test` 158 réussis / 0 échec, `npx tsc --noEmit` sans erreur ; aucun fichier de l'application
  n'importe ces données ; le paquet Android contient les mêmes 1 991 fichiers, au contenu identique ; textes comparés
  au programme collé (168 identiques, 0 écart) ; garde-fou testé en renommant volontairement une notion (échec attendu).

## Étape 27 — Moteur pédagogique, étape 2 : cartographie des contenus existants (16 décembre 2026)

- Opération de cartographie seulement : aucun cours rédigé, aucun contenu, écran, identifiant ou règle de progression
  modifié ; les 242 sous-chapitres validés sont inchangés.
- Nouveau fichier de données `src/content/referentiel/correspondances.ts` (lu seulement par les tests) : chaque notion,
  compétence, partie de cours, question, carte et la simulation du LAB des 6 matières détaillées est reliée aux
  sous-chapitres qu'elle concerne, ou déclarée « sans correspondance » avec sa raison.
- Première version présentée au propriétaire : 25 liens restaient « incertains », laissés à sa décision.
- Révision demandée par le propriétaire (même jour) : MHÉVORA assume l'analyse pédagogique et décide lui-même.
  Chaque lien a maintenant une NATURE : couverture directe, partielle, prérequis, approfondissement, simple
  évocation ; toute décision autre qu'une couverture directe porte sa justification. Les 25 cas sont tranchés
  (23 requalifiés, 2 liens abandonnés car forcés) ; il ne reste aucun lien incertain. Ajouts : les prérequis que
  chaque cours mobilise dans d'autres chapitres ou matières (57), les sous-chapitres couverts par la combinaison de
  plusieurs parties (23), et un niveau de couverture calculé pour chaque sous-chapitre.
- Résultat : 428 contenus examinés, 422 reliés (657 liens), 6 sans aucune correspondance. Sur les 242 sous-chapitres :
  194 couverts, 23 couverts par combinaison, 19 partiels, 1 seulement préparé (fonction réciproque), 2 seulement
  évoqués (dérivées successives, orientation de l'espace), 3 absents (changement de variable affine, tangente et
  représentation paramétrique d'une conique). Un seul cas demande une information : l'étendue attendue de
  « Évolution historique » (philosophie africaine), que le programme reçu ne précise pas.
- Les 5 matières dont le programme n'est pas intégré et les chapitres historiques PCT sont hors périmètre.
- Test `correspondances.test.ts` (8 contrôles) : liens valides et dans la matière, aucun contenu oublié ni inventé,
  titres des parties figés, justification obligatoire, cohérence des prérequis et des combinaisons, aucun écran ne
  lit la cartographie. Erreurs provoquées sur une copie séparée : toutes détectées.
- Vérifications : `npm test` 170 réussis / 0 échec, `npx tsc --noEmit` sans erreur. Rien n'est commité ni poussé.

## Étape 28 — Moteur pédagogique, étape 3, phase A : modèle de parcours (16 décembre 2026)

- Nouveau dossier `src/content/parcours/` (données et fonctions pures). Aucun écran, aucun contenu, aucun identifiant
  existant ni aucune donnée d'élève n'est modifié. Aucun écran ne lit encore ce modèle.
- Le modèle décrit COMMENT on apprend un sous-chapitre, selon son **type de savoir**. Une même matière en contient
  plusieurs : en physique, une loi ne s'apprend pas comme une démarche expérimentale. Il y a 22 types : 14 pour les
  sciences, 1 transversal, 5 pour les lettres et 2 pour les langues.
- Chaque type a :
  - un déroulé par défaut parmi 11 types d'étape (découvrir, comprendre, exemple corrigé, expérimenter, écouter,
    s'entraîner avec aide, s'entraîner seul, produire, vérifier, retenir, réviser) ;
  - des règles de pertinence des supports (simulation, audio, 3D, carte, trace d'exécution…), chacune avec sa raison.
- Une étape de lecture ou d'écoute ne prouve rien. Seuls les exercices, les productions, les vérifications et le
  LAB en mode guidé ou pratique peuvent fournir une preuve.
- Les structures existantes sont réutilisées, pas refaites : les familles et niveaux (objectives.ts), les types
  d'activité du journal, les blocs de cours et les modes du LAB.
- Profils des 11 matières, y compris les 5 sans référentiel : la structure est prête, aucun sous-chapitre n'est inventé.
- Typage des 242 sous-chapitres : 56 chapitres typés, 25 exceptions justifiées. Les deux chapitres sans
  sous-chapitre (informatique/web, philosophie/connaissance) ne sont pas typés.
- Les exigences d'apprentissage du propriétaire (familles libres/génératrices/bases ; suites arithmétiques,
  géométriques et arithmético-géométriques ; Cram/Newman/Fischer et le passage entre représentations) donnent des
  étapes distinctes pour chaque partie.
- Unités par défaut : 242 unités, 1 991 étapes, toutes « non rattachées » à un contenu. Le rattachement viendra
  plus tard : ce n'est ni une absence ni une disponibilité. Vérification « structure » seulement. Échelle de
  vérification : structure, rédigé MHÉVORA, relu par un enseignant, testé avec des élèves. Seuls les deux derniers
  valent validation, et un contenu non relu n'est jamais validé.
- Typage et déroulés = analyse pédagogique MHÉVORA, marquée provisoire, à relire par un enseignant.
- Test `parcours.test.ts` (12 contrôles). 11 erreurs provoquées sur une copie séparée : toutes détectées.
- Vérifications : `npm test` 182 réussis / 0 échec, `npx tsc --noEmit` sans erreur. Rien n'est commité ni poussé.

## Étape 29 — Moteur pédagogique, étape 3, phase B : graphe des prérequis (16 décembre 2026)

- Nouveaux fichiers : `src/content/parcours/prerequis.ts` (données et fonctions pures) et `prerequis.test.ts`.
  Aucun écran, contenu, identifiant, historique ni mécanisme existant n'est modifié.
- 293 arêtes entre les 242 sous-chapitres : 195 indispensables, 85 utiles (dont 1 incertaine) et 13 complémentaires
  (rapprochements sans ordre). 87 arêtes relient deux chapitres différents, dont 11 relient deux matières
  (mathématiques vers physique et chimie).
- Seules les arêtes indispensables et établies peuvent bloquer un parcours ; une arête incertaine ne bloque jamais.
- Aucune arête n'est déduite du chapitre ni de l'ordre du programme. Chaque arête est décidée et justifiée.
  Le graphe est minimal : aucun prérequis répété s'il est déjà impliqué par un autre.
- Cinq chapitres où les vraies dépendances suivent l'ordre du programme ont été vérifiés un par un et déclarés :
  barycentres, similitudes, amines, Merise, communication nerveuse.
- Liberté de l'élève : 88 sous-chapitres n'ont aucun prérequis indispensable. Le graphe a 10 niveaux ; dans un même
  niveau, l'ordre est libre.
- Incertitude conservée : la définition de ln (primitive de 1/x ou réciproque de exp) n'est pas précisée par le
  programme reçu.
- Les 57 prérequis relevés dans les cours à l'étape 2 sont tous atteints par le graphe, sauf 2, écartés avec leur
  raison (ils créeraient un cycle ln, exp et primitives).
- Fonctions : prérequis directs et transitifs, détection de cycle, profondeurs, niveaux, ordre possible, prérequis
  manquants et sous-chapitres accessibles. L'acquis est fourni par l'appelant : rien n'est lu dans le suivi des élèves.
- Test `prerequis.test.ts` (8 contrôles). 11 erreurs provoquées sur une copie séparée : toutes détectées.
- Vérifications : `npm test` 190 réussis / 0 échec, `npx tsc --noEmit` sans erreur. Rien n'est commité ni poussé.

## Étape 30 — Moteur pédagogique, étape 3, phase C : progression de l'élève par sous-chapitre (16 décembre 2026)

- Nouveau module `src/tracking/sousChapitres.ts` (calculs seulement) et son test. Aucun écran modifié. Le module
  n'est exporté nulle part et aucun écran ne le lit.
- L'état de chaque sous-chapitre est RECALCULÉ à partir du journal existant : aucune écriture, aucun nouveau champ,
  aucune activité modifiée. Les anciennes données sont lues comme avant (éléments reconstruits, ancienne matière
  « PCT » rattachée par son contenu).
- Règles réutilisées, sans règle concurrente : lecture des preuves (`resolveEvidence`), activités qui peuvent prouver,
  réussite vérifiée, jugement des niveaux (`judgeDimension` : règle de confirmation 3/2/2 ou règle de base 2/2),
  niveaux propres à chaque famille de matières, seuil de consultation d'une minute, difficulté, vocabulaire des états
  (non étudié, découvert, en consolidation, maîtrisé).
- Rattachement d'une preuve par l'élément évalué, sinon par la compétence, via la cartographie de l'étape 2.
  Seuls les liens directs et partiels comptent. Une preuve sans élément précis n'est rattachée que si sa compétence
  désigne un seul sous-chapitre. Les preuves non rattachées sont rendues avec leur motif : prérequis, compétence
  ambiguë, élément sans lien, matière sans référentiel.
- Consulter, pratiquer et maîtriser restent distincts :
  - un cours lu ou une question posée donnent « découvert » ;
  - une preuve donne « en consolidation » ;
  - « maîtrisé » exige tous les niveaux de la famille.
- Deux garde-fous précisent la portée des preuves :
  - un sous-chapitre évalué seulement par des liens partiels n'est jamais maîtrisé ;
  - un niveau qu'aucun contenu n'évalue est signalé et empêche la maîtrise.
- Constat : aujourd'hui, 15 sous-chapitres sur 242 ont au moins un niveau évaluable par un contenu MHÉVORA, et un
  seul a tous ses niveaux évaluables (l'équivalence du dosage).
- Lien avec les phases A et B : chaque état porte le type de savoir du sous-chapitre. « Acquis », pour le graphe des
  prérequis, veut dire « maîtrisé » seulement.
- Modifications minimes de fichiers existants, sans changement de comportement :
  - `notions.ts` : la règle de difficulté est extraite dans une fonction exportée (`enDifficulte`), identique ;
  - `objectives.ts` : ajout de `itemLevel`, lecture de la table existante des niveaux ;
  - les tests d'isolement de la cartographie et du modèle de parcours autorisent ce seul module ; les écrans restent
    interdits.
- Test `sousChapitres.test.ts` (11 contrôles). 13 erreurs provoquées sur une copie séparée : toutes détectées.
- Vérifications : `npm test` 201 réussis / 0 échec, `npx tsc --noEmit` sans erreur. Rien n'est commité ni poussé.

## Étape 31 — Moteur pédagogique, étape 3, phase D : orientation de l'élève (16 décembre 2026)

- Correspondance avec le plan de l'étape 3 : cette « phase D » est la phase E du plan (recommandation). La phase D
  du plan (catalogue des erreurs fréquentes, suivi des difficultés par type d'erreur) n'est PAS faite.
- Nouveau module `src/tracking/orientation.ts` (calculs seulement) et son test. Aucun écran modifié ; aucun écran
  ne lit ce module.
- Il relie les trois modèles sans en créer un quatrième : déroulé (phase A), graphe des prérequis (phase B), état
  réel recalculé du journal (phase C). Aucune règle de jugement nouvelle : « acquis » = « maîtrisé » de la phase C.
- Pour chaque sous-chapitre : situation (maîtrisé, à consolider, peut commencer, bloqué), accès (libre, prérequis
  maîtrisés, prérequis non vérifiables, prérequis manquants), prérequis manquants et conseillés, notions débloquées,
  disponibilité réelle du contenu, prochaine étape du déroulé avec les activités qui existent.
- Propositions ordonnées : reprendre une difficulté (explication et exemple corrigé, pas une nouvelle interrogation),
  consolider ce dont d'autres notions dépendent, consolider, continuer, commencer, réviser.
- Honnêteté sur les contenus :
  - seules des activités existantes sont proposées (cours et partie, questionnaire, cartes, mode LAB réellement
    proposé par le cours) ; une étape sans contenu est listée « en attente de contenu » avec ce qui manque ;
  - un questionnaire n'est proposé que pour un niveau qu'il évalue ; un cours écrit ne remplace jamais une écoute ;
  - les contenus non relus par un enseignant sont marqués provisoires.
- Décision à examiner : un prérequis travaillé (au moins découvert, sans difficulté) dont tous les niveaux encore
  non acquis n'ont AUCUN exercice MHÉVORA ne bloque pas la suite. Il reste « manquant », n'est jamais compté comme
  maîtrisé, et la raison le dit à l'élève. Sans cela, presque tout le référentiel resterait bloqué à cause d'un
  manque de contenu, pas de connaissances.
- Modification minime : `sousChapitres.ts` gagne l'index des ressources par sous-chapitre (`ressourcesDe`), lu
  dans la cartographie de l'étape 2 (liens directs et partiels seulement). Les tests d'isolement autorisent ce
  seul nouveau lecteur.
- Constat : journal vide → 87 propositions (toutes « commencer », sur un cours), 1 sous-chapitre en attente de
  contenu. Tous les cours lus une fois → 0 maîtrisé, 9 propositions de vérification seulement, 186 sous-chapitres en
  attente d'un exercice.
- Test `orientation.test.ts` (9 contrôles). 17 erreurs provoquées sur une copie séparée : 15 détectées, 2 sans effet
  possible avec les données actuelles.
- Vérifications : `npm test` 210 réussis / 0 échec, `npx tsc --noEmit` sans erreur. Rien n'est commité ni poussé.

## Étape 32 — Moteur pédagogique, étape 3, phase D du plan : catalogue des erreurs fréquentes (16 décembre 2026)

- C'est la phase D prévue au plan. L'étape 31 (orientation) correspond à la phase E du plan.
- Nouveaux fichiers (calculs et données seulement) :
  - `src/content/parcours/erreurs.ts` : modèle et accès ;
  - `src/content/parcours/catalogueErreurs.ts` : données ;
  - `src/tracking/difficultes.ts` : lecture du journal ;
  - deux tests.
  Aucun écran modifié, aucun écran ne les lit. Aucune donnée d'élève modifiée.
- Modèle : 15 catégories (sur quoi porte l'erreur), 5 natures (mécanisme possible : conception erronée, lacune,
  procédure, inattention, interférence), détecteurs (règle du LAB, choix de réponse). Chaque erreur décrit le
  raisonnement erroné, la difficulté sous-jacente, la bonne démarche, la remédiation (étapes de la phase A, prérequis
  de la phase B) et la preuve de correction.
- Catalogue : 45 erreurs (mathématiques 11, physique 3, chimie 22, informatique 6, philosophie 2, anglais 1).
  - Sources : chacune cite un contenu MHÉVORA existant (note « attention » d'un cours, règle du LAB, explication
    d'une question).
  - Notes examinées : les 36 notes « attention » sont toutes examinées ; 13 sont écartées avec leur raison
    (sécurité, santé, limites d'une doctrine, rattachement incertain).
  - Statut : aucune erreur n'est présentée comme observée chez des élèves ; toutes sont des rédactions MHÉVORA non
    relues.
- Lecture du journal : les erreurs déjà enregistrées (champ « errors ») sont classées sans rien écrire.
  - « identifiée » : une règle du LAB constate exactement l'erreur ;
  - « hypothèse » : un choix de réponse, ou un résultat aux causes multiples ;
  - « probable » : la même hypothèse dans deux activités distinctes ;
  - « non classée » : sinon, avec la raison.
  Le format réel des activités du LAB (« simulation:mode ») est pris en compte.
- Correction : « corrigée » seulement si les éléments qui attestent l'erreur sont réussis APRÈS sa dernière
  apparition, selon la règle de base existante (2 réussites sans aide, 2 jours). « Non vérifiable » quand aucun
  exercice ne l'atteste (21 erreurs sur 45), avec le critère qu'un correcteur doit constater.
- Remédiation : seulement avec des activités existantes, selon les règles de l'orientation (fonction partagée). 38
  étapes de remédiation sur 125 n'ont encore aucun contenu ; elles restent vides, jamais comblées.
- Tests :
  - les tests d'isolement autorisent ce seul nouveau lecteur ;
  - 15 nouveaux contrôles ;
  - 20 erreurs provoquées sur une copie séparée, toutes détectées.
- Vérifications : `npm test` 225 réussis / 0 échec, `npx tsc --noEmit` sans erreur. Rien n'est commité ni poussé.

## Étape 33 — Moteur pédagogique, étape 4, phase 4.0 : consolidation de l'architecture (16 décembre 2026)

- Périmètre : la phase 4.0 seulement. Aucun écran modifié, aucune donnée d'élève ni format du journal modifiés, aucun
  seuil changé. La phase 4.1 n'est pas commencée.
- Défaut corrigé : les démonstrations du LAB au format réel du journal (« simulation:mode ») n'étaient pas comptées
  comme consultations dans la progression par sous-chapitre.
  - Effet : une démonstration observée compte désormais pour le titrage pH-métrique, l'équivalence et les indicateurs
    colorés ;
  - elle donne au plus « découvert », jamais « maîtrisé » ;
  - l'ancien format sans mode reste lu de la même façon.
- Nouveaux modules :
  - `src/tracking/ressources.ts` : index des contenus par sous-chapitre, déplacé tel quel depuis `sousChapitres.ts`.
    C'est désormais le seul lecteur de la cartographie de l'étape 2. `sousChapitres.ts` ne garde que la progression.
  - `src/tracking/activites.ts` : choix des activités d'une étape, déplacé tel quel depuis `orientation.ts`.
    L'orientation et les difficultés le partagent ; les difficultés ne dépendent plus de l'orientation.
- Prérequis : chaque prérequis indispensable a l'une des quatre situations suivantes :
  - maîtrisé ;
  - non vérifiable : travaillé, mais pas vérifiable ;
  - à consolider : vérifiable, non maîtrisé ;
  - à découvrir : jamais travaillé.
  Ce sont de nouveaux champs ajoutés ; les champs existants et l'accès gardent exactement leurs valeurs.
- Tests d'architecture : un seul test central (`src/architecture.test.ts`) remplace les cinq vérifications d'isolement
  dispersées. Il lit les vrais imports et vérifie :
  - les lecteurs autorisés ;
  - qu'aucun écran ne lit les moteurs ;
  - que le contenu ne dépend pas du suivi ;
  - qu'il n'y a aucun cycle dans les moteurs.
  Un seul cycle ancien existe hors du moteur (stats ↔ attempts). Il est listé et laissé tel quel.
- Comparaison avant/après sur 7 journaux types et 9 mécanismes : 11 valeurs changent, toutes dues à la démonstration du
  LAB au format réel. Le reste est identique, en dehors des nouveaux champs ajoutés.
- Vérifications :
  - `npm test` : 226 réussis, 0 échec ;
  - `npx tsc --noEmit` : sans erreur ;
  - 13 erreurs provoquées sur une copie séparée : 12 détectées, 1 équivalente.
  Rien n'est commité ni poussé.

## Étape 34 — Moteur pédagogique, étape 4, phase 4.1 : état pédagogique central de l'élève (16 décembre 2026)

- Périmètre : la phase 4.1 seulement.
  - Rien n'a été modifié : aucun écran, aucune interface, aucun contenu pédagogique, aucune règle de maîtrise, aucun
    seuil, aucune donnée du journal.
  - La phase 4.2 n'est pas commencée.
  - Les corrections et les garde-fous de la phase 4.0 sont conservés.
- Nouveau module `src/tracking/eleve.ts`. Il calcule une seule fois par journal :
  - la progression des 242 sous-chapitres ;
  - les acquis ;
  - les erreurs observées ;
  - les preuves ;
  - les prérequis de chaque sous-chapitre, avec leurs quatre situations.
  L'orientation et les difficultés lisent cet état au lieu de se recalculer. La lecture de la progression filtre ce
  même état, sans nouveau calcul.
- Nouveau module `src/tracking/observations.ts` : la lecture des erreurs du journal, déplacée telle quelle depuis
  `difficultes.ts`, pour éviter un cycle. `difficultes.ts` la réexporte : son interface ne change pas.
- Cache :
  - un journal est reconnu par ses activités (mêmes objets, même ordre), selon le contrat du magasin qui crée un
    nouvel objet à chaque changement ;
  - tout ajout, retrait, remplacement ou changement d'ordre provoque un nouveau calcul ;
  - l'état gardé est en lecture seule ;
  - la mémoire est bornée : les 4 derniers journaux, plus le journal en cours.
  L'ordre des prérequis, qui ne dépend que du graphe, est calculé une seule fois. Il était recalculé environ 480 fois
  par orientation, et c'était la cause principale de la lenteur relevée par l'audit (P7).
- Cohérence : sur des journaux de 0 à 5 000 activités, les résultats de toutes les fonctions publiques sont identiques
  octet pour octet à ceux d'avant la phase 4.1. Les journaux de contrôle de la phase 4.0 sont aussi identiques.
- Performances, sur l'ordinateur de travail (un téléphone sera plus lent) :
  - lecture complète (orientation et difficultés, pour tout le référentiel et pour chaque matière) : 634 → 37 ms
    sur 1 000 activités, et 836 → 64 ms sur 5 000 ;
  - relecture en cache : moins de 0,1 ms.
- Vérifications :
  - `npm test` : 231 réussis, 0 échec ;
  - `npx tsc --noEmit` : sans erreur ;
  - 14 défauts introduits volontairement sur une copie séparée : tous détectés.
  Rien n'est commité ni poussé.

## Étape 35 — Moteur pédagogique, étape 4, phase 4.2 : erreurs dans les priorités de l'orientation (16 décembre 2026)

- Périmètre : la phase 4.2 seulement.
  - Rien n'a été modifié : aucun écran, aucun contenu pédagogique, aucune règle de diagnostic ni de correction, aucun
    seuil, aucune donnée du journal.
  - La phase 4.3 n'est pas commencée.
- L'orientation lit le bilan des difficultés et reste la seule à décider de l'ordre des priorités. Ordre :
  1. reprendre une erreur ;
  2. reprendre une difficulté ;
  3. consolider un prérequis ;
  4. vérifier une hypothèse ;
  5. consolider ;
  6. continuer ;
  7. commencer ;
  8. réviser.
- Erreur identifiée ou probable, non corrigée : priorité « reprendre une erreur ».
  - On suit sa remédiation : la première étape qui a une activité réelle, avec toute la suite des étapes jointe.
  - Si la correction a commencé, on propose seulement de la confirmer, avec les activités dont une réussite sans aide
    compte : le questionnaire qui atteste l'erreur, ou le LAB en mode pratique.
  - Les autres propositions du sous-chapitre sont retirées, sauf si la correction est invérifiable.
- Simple hypothèse : vérification ciblée seulement.
  - Jamais de cours, de mode guidé ni de remédiation.
  - Elle est portée par une proposition existante qui contient déjà ces activités, sinon elle devient une proposition
    à part. Plusieurs hypothèses vérifiées par les mêmes activités forment une seule vérification.
- Erreur corrigée : hors des priorités.
- Une même erreur apparaît dans une seule proposition. Un sous-chapitre bloqué par ses prérequis ne reçoit pas de
  remédiation.
- Champs ajoutés, absents s'il n'y a pas d'erreur :
  - propositions : `erreurs`, `remediation`, `hypothesesVerifiees` ;
  - sous-chapitres : `erreursActives`, `hypothesesAVerifier` ;
  - contenus en attente : `erreurId`.
- Difficultés : deux fonctions exposées pour l'orientation, `etapesDeRemediationDetaillees` et `verificationDeLErreur`.
  Le bilan des difficultés est identique.
- Avant/après :
  - sans erreur observée, l'orientation est identique octet pour octet ;
  - avec des erreurs, seules les orientations changent, et chaque différence suit les règles ci-dessus ;
  - la progression, les difficultés, les objectifs des écrans, les statistiques, la suggestion du jour, les
    compétences et les notions sont identiques.
- Vérifications :
  - `npm test` : 239 réussis, 0 échec ;
  - `npx tsc --noEmit` : sans erreur ;
  - 18 défauts provoqués sur une copie séparée : 17 détectés, 1 équivalent.
  Rien n'est commité ni poussé.

## Étape 36 — Moteur pédagogique, étape 4, phase 4.3 : révision espacée et vérification de la compréhension (16 décembre 2026)

- Périmètre : la phase 4.3 seulement.
  - Rien n'a été modifié : aucun écran, aucune interface, aucune règle de maîtrise, aucun seuil, aucune donnée du
    journal, aucun contenu pédagogique existant. La suggestion du jour est inchangée.
  - La phase 4.4 n'est pas commencée.
- Nouveau module `tracking/revisions.ts` : le SEUL propriétaire de la planification des révisions. Le test
  d'architecture l'impose : lui seul lit les méthodes de révision, et seule l'orientation lit le plan.
- Nouveau fichier `content/parcours/revision.ts` (contenu PROVISOIRE, à relire avec des enseignants) : une méthode de
  révision par famille de connaissances.
  - Familles : mathématiques, sciences expérimentales, informatique, philosophie, langues, autres matières.
  - Intervalles (jours) : mathématiques, sciences expérimentales et informatique 3, 7, 21, 60 ; langues 2, 5, 12, 30,
    60 ; philosophie 7, 21, 60 ; autres 4, 10, 30, 60. Au-delà, le dernier intervalle se répète (entretien).
  - Types de vérification : rappel, application, transfert, production. Vérification principale : application, sauf
    en philosophie (production) ; une remplaçante est prévue quand MHÉVORA n'a pas d'activité, et elle est signalée.
  - Erreurs corrigées : revérification après 7 jours, puis 30 jours ; ensuite durablement corrigée.
- Ce qui est planifié :
  - les sous-chapitres maîtrisés au sens de la phase C ; lire, consulter ou réviser des cartes ne suffit jamais ;
  - les erreurs corrigées au sens du bilan des difficultés.
- Règles :
  - départ : le moment où la maîtrise (ou la correction) a été établie, retrouvé en rejouant les règles existantes ;
  - une séance = les preuves vérifiées d'un même jour, après le jour de la maîtrise ; cartes et LAB guidé ne comptent pas ;
  - séance réussie à l'échéance : intervalle suivant ; réussite anticipée : rien n'avance ;
  - échec : les règles existantes retirent la maîtrise (« à consolider ») ; à la maîtrise suivante, le plan repart ;
  - transfert : une réussite, après la maîtrise, dans une situation (questionnaire ou simulation) absente de tout
    l'apprentissage. Refaire le même questionnaire ne compte pas. Il est cherché à partir de la 2ᵉ révision ;
  - activités : seulement les questionnaires du sous-chapitre et le LAB en mode pratique. Jamais un cours, des cartes
    ni un mode guidé. Sans activité : aucune révision, et le manque est signalé.
- Orientation :
  - « réviser » n'est proposé que si la révision est due, la plus urgente d'abord ; une révision à jour n'est pas proposée ;
  - nouvelle priorité « revérifier une erreur », juste après « vérifier une hypothèse ». Une proposition qui contient
    déjà l'une des activités de vérification la porte. Jamais sur un sous-chapitre en remédiation ou bloqué ;
  - date : un paramètre ; par défaut, la date de la dernière activité du journal. L'horloge n'est jamais lue.
- Champs ajoutés :
  - sous-chapitres maîtrisés : `revision` (le plan) ;
  - propositions : `revision`, `erreursReverifiees` ;
  - difficultés : `attesteLErreur` et `dateDeCorrection` (même règle de correction, rejouée).
- Constat honnête : dans les contenus actuels, seule l'équivalence (chimie) peut être maîtrisée. Sa maîtrise exige
  déjà le questionnaire ET le LAB : le transfert y est « impossible » faute d'une troisième situation, et c'est dit.
- Avant/après, sur les journaux de test (de 0 à 5 000 activités) :
  - 171 résultats sur 175 identiques ;
  - les 4 différences : la prochaine étape de l'équivalence maîtrisée (vérification prévue par le plan) et le champ
    `revision`. Aucune proposition ne change à la date par défaut ;
  - performances : dans le bruit de mesure (scénario complet de lecture : environ 60 ms sur 1 000 activités,
    110 à 130 ms sur 5 000, avant comme après).
- Vérifications :
  - `npm test` : 253 réussis, 0 échec ;
  - `npx tsc --noEmit` : sans erreur ;
  - 24 défauts provoqués sur une copie séparée : 22 détectés ; 2 impossibles à atteindre avec les règles et les
    contenus actuels (révision « difficile » sans perte de maîtrise ; remplaçante d'une vérification absente).
  Rien n'est commité ni poussé.

## Étape 37 — Nouvelle orientation pédagogique, R1 (premier temps) : moteur d'écriture mathématique (16 décembre 2026)

**Demande** : concevoir un moteur de rendu mathématique fiable (vecteurs avec flèche au-dessus, indices, exposants, fractions, racines, valeurs absolues et normes, limites, intégrales, sommes, matrices, systèmes, expressions imbriquées, formules longues) et le démontrer sur une page isolée, sans convertir les cours.

**Constat de départ** : aucun moteur n'existait ; les formules étaient du texte Unicode affiché tel quel (flèche « →AB » devant le nom, « z_A » et « e^(iθ) » affichés littéralement, racines sans barre). Inter ne contient pas ∧, ∈, ℝ, ℂ, ∀ : ces symboles tombaient sur une police de secours.

**Architecture retenue** (`src/math/`, aucune nouvelle bibliothèque, compatible Expo Go) :
- `parse.ts` : notation proche de LaTeX + Unicode direct → arbre (`ast.ts`). Ne lève jamais d'exception ; erreurs signalées et affichées en couleur.
- `layout.ts` : mise en page à la manière de TeX (boîtes, espaces entre atomes, styles D/T/S/SS) avec les métriques réelles des polices (`metriques.generated.ts`, généré par `scripts/math/generer-polices.py`). Calcul déterministe et synchrone, testable sous Node. Coupure des formules longues avant « = » puis « + » hors parenthèses, réduction jusqu'à 70 %, puis coupure dans les parenthèses, puis défilement horizontal.
- `MathView.tsx` : dessin SVG (react-native-svg) glyphe par glyphe ; filets, radicaux, flèches et délimiteurs extensibles tracés. `MathParagraphe` (expérimental) : formules entre `$…$` au fil du texte, alignées sur la ligne de base.
- `parole.ts` : lecture en français pour TalkBack / VoiceOver.
- `legacy.ts` : conversion de l'ancienne écriture (« →AB », « z_A », « e^(iθ) », « √(…) », phrases) — sert aux tests de compatibilité ; aucun cours n'est modifié.
- Polices : Inter (déjà présente, italique pour les variables) + sous-ensemble de Noto Sans Math (licence SIL OFL 1.1, `assets/fonts/`) pour les symboles absents d'Inter.

**Prototype** : `src/app/labo-maths.tsx` → `src/features/math-demo/MathDemoScreen.tsx`, reliée à aucun parcours, ne lit ni n'écrit aucune donnée.

**Vérifications** : `npx tsc --noEmit` sans erreur ; `npm test` 271 réussis, 0 échec (18 nouveaux tests : positions vérifiées pour chaque construction, 400 chaînes aléatoires sans exception, 151 formules des cours converties et mises en page sans erreur ni débordement à 360 px, accessibilité, déterminisme, 1 000 mises en page < 2 s). Captures web à 360 px. Aucun fichier existant modifié.

**Limites connues** : rendu vérifié sur navigateur, pas encore sur téléphone Android (polices dans le SVG à confirmer) ; formules en ligne au stade expérimental ; pas de `\binom`, `\underbrace`, tableaux à filets ; les polices du moteur ne sont chargées que par la page de démonstration.

**Suite** : attendre la validation avant de convertir les formules des cours.

## Étape 38 — Comptes élèves, H1 : système de comptes dans le serveur local (19 décembre 2026)

**Demande** : vrais comptes élèves (pseudonyme unique + mot de passe, profil nom d'affichage / classe / série / établissement facultatif, code de récupération affiché une seule fois, sessions révocables), dans le serveur local uniquement. Plan validé avec les corrections demandées (fusion détaillée, inscription sans rattachement, mots de passe de 12 caractères utilisés exactement comme saisis, proxy de confiance explicite, annulation de fusion sans écrasement).

**Réalisé** (`server/`, rien dans l'application mobile, les cours, le LAB ni la collecte) :
- Migration 7 (ajouts seulement) : tables `accounts`, `sessions`, `student_merges`, `student_merge_items`, `student_submission_aliases` ; colonnes `students.anonymous_revoked_at`, `merged_into`, `merged_at`, `link_declined_at`.
- `src/student/accounts.ts` (logique), `src/student/accountApi.ts` (routes `/api/account/*`), `src/security/clientIp.ts` (adresse réelle derrière `TRUSTED_PROXIES` seulement) ; `authenticate()` accepte les sessions et refuse les jetons anonymes révoqués ou fusionnés ; pièces retrouvées aussi par alias après fusion.
- Fusion : activités et pièces déplacées par changement de propriétaire (mêmes identifiants, mêmes chemins, fichiers jamais déplacés) ; conflits : version la plus récente, ligne source intacte ; alias pour une pièce identique ; tout tracé et annulable seulement si rien n'a changé depuis.

**Vérifications** : `server` 88 tests réussis (65 + 23 nouveaux), `npm run typecheck` sans erreur ; application : `npx tsc --noEmit` sans erreur, `npm test` 271 réussis. Migration essayée sur une copie de la base locale (version 6 → 7, 367 documents intacts ; aucun élève dans cette base) ; la base d'origine n'a pas été ouverte.

**Limites** : pas d'écrans (H2) ; pas de suppression de compte ; annulation de fusion sans adresse web ; limites en mémoire propres à un seul serveur ; pièces déjà analysées non migrées entre serveurs.

## Étape 39 — Comptes élèves : corrections de sécurité B1, B2, B3, N1 (19 décembre 2026)

**Demande** : corriger les quatre problèmes trouvés par l'audit de sécurité de H1, avec des tests reproduisant les attaques simultanées ; documenter N2 à N7 sans les corriger.

**Réalisé** (`server/` seulement) :
- B1 : tentatives réservées avant le calcul scrypt (compteur du compte incrémenté par une seule requête SQL `UPDATE … RETURNING`, limites par adresse et par pseudonyme comptées avant, libérées après une connexion réussie) ; une tentative à la fois par compte ; file d'attente scrypt (4 calculs actifs, 32 en attente, sinon 503).
- B2 : session créée seulement si le mot de passe en base est encore celui vérifié ; changement de mot de passe par écriture conditionnelle (409 si changé entre-temps).
- B3 : code de récupération consommé par écriture conditionnelle (une seule réussite).
- N1 : `readJsonObject` (400 pour tout corps qui n'est pas un objet JSON) sur les routes élèves et comptes ; l'administration n'est pas modifiée.
- Fichiers : `src/student/accounts.ts`, `src/student/accountApi.ts`, `src/student/api.ts`, `src/api/http.ts`, `src/security/rateLimit.ts` (méthode `release` ajoutée), `test/accounts-concurrency.test.ts` (nouveau).

**Vérifications** : `server` 98 tests réussis (88 + 10 nouveaux), `npm run typecheck` sans erreur ; application : `npx tsc --noEmit` sans erreur, `npm test` 271 réussis. Scripts d'attaque de l'audit rejoués : 50 connexions simultanées → 1 vérifiée, 49 refusées (429) ; même code de récupération deux fois → 1 réussite ; aucune session avec l'ancien mot de passe ; 30 inscriptions simultanées → 10 créées.

**Limites** : N2 à N7 décrites dans `docs/SECURITE.md`, non corrigées.

## Étape 40 — Comptes élèves dans l'application, H2.0 : coffre de session et client des routes de comptes (19 décembre 2026)

**Demande** : préparer la connexion de l'application aux comptes H1, sans écran : installer `expo-secure-store`, créer le stockage sécurisé du jeton de session, le client des routes `/api/account/*` et la distinction des erreurs réseau et HTTP, avec des tests.

**Réalisé** (aucun écran ; journal, espaces, profil fictif, cours, LAB et collecte inchangés ; aucun module existant ne charge encore ces fichiers) :
- `expo-secure-store` ~58.0.3 (version prévue pour Expo SDK 58, incluse dans Expo Go), installé par `npx expo install` en mode hors ligne (le service de versions d'Expo n'est pas joignable depuis l'environnement de travail ; la table de compatibilité utilisée est celle du paquet `expo` installé). `npx expo install` a ajouté le module de configuration `expo-secure-store` dans `app.json` (règles de sauvegarde Android : le coffre n'est pas copié dans les sauvegardes ; sans effet dans Expo Go).
- `src/account/sessionStorage.ts` : une seule session gardée, uniquement dans le coffre ; jeton mal formé refusé ; valeur illisible signalée sans rien effacer ; déconnexion = retrait du jeton seulement.
- `src/account/secretStore.ts` (Keystore Android / trousseau iOS, « cet appareil seulement ») et `secretStore.web.ts` (mémoire seulement sur le web, jamais localStorage).
- `src/account/accountApi.ts` : client sans état de toutes les routes H1 ; jamais d'exception ; erreurs classées (`not_configured`, `network`, `timeout`, `invalid_input` 400, `unauthorized` 401, `not_found` 404, `conflict` 409, `rate_limited` 429, `busy` 503, `server`, `invalid_response`) ; message du serveur repris sauf pour les erreurs 500 ; secrets uniquement dans le corps ou l'en-tête ; délai maximal 20 s ; aucune requête sans adresse de serveur (version de démonstration).

**Vérifications** : application `npx tsc --noEmit` sans erreur, `npm test` 285 réussis (271 + 14 nouveaux) ; `server` 98 tests réussis, `npm run typecheck` sans erreur ; essai de bout en bout du client contre le vrai serveur H1 (base temporaire) : inscription, doublon 409, saisie 400, connexion, mauvais mot de passe 401, appareils, révocation, changement de mot de passe (ancienne session refusée), récupération (code utilisable une fois), déconnexions, serveur arrêté → `network` ; export Android de l'application et construction du module natif du coffre réussis.

**Limites** : non essayé sur un vrai téléphone dans cette étape (aucun écran n'utilise encore ces modules) ; la vérification des versions d'Expo s'est faite hors ligne.

## Étape 41 — Professeur adaptatif, phase 1 : première séance pilote « Le nombre i et la forme algébrique » (19 décembre 2026)

**Demande** : une vraie séance guidée pour Terminale C, maths, nombres complexes (pourquoi i, i² = −1, premières puissances, z = a + bi, Re et Im). Elle réutilise les moteurs existants, sans second modèle de compétences. Un diagnostic prudent : une seule erreur ne confirme jamais une cause. La diversité porte sur les capacités et les contextes. La règle des 2 jours est gardée. Le contenu est provisoire. Le temps de réponse n'est jamais utilisé.

**Réalisé** (LAB, comptes, serveur, collection, 57 leçons et autres matières inchangés ; aucun fichier supprimé) :
- `src/tutor/` :
  - moteur de séance pur, rejoué à partir des actions, sans horloge (`moteur.ts`) ;
  - diagnostic à quatre états, plus « cause inconnue » (`diagnostic.ts`) ;
  - évaluateur exact des nombres complexes en fractions entières (`reponses/complexe.ts`) : une écriture illisible ou non simplifiée est redemandée, jamais comptée ;
  - lien avec le journal d'activités (`journal.ts`) : preuves, erreurs, résultat, reprise.
- `src/content/seances/maths-complexes-i.ts` : 4 explications à 3 approches et un exemple, 10 questions évaluées, 8 pistes de difficulté, chacune avec 2 vérifications, une explication ciblée et 2 nouveaux cas. Contenu provisoire, en attente de relecture par un enseignant.
- Nouvelle compétence `maths.complexes.algebrique` « Calculer avec i et la forme algébrique ». Nouvel objectif `maths.complexes.o0`. 8 erreurs ajoutées au catalogue. Famille `tache:` dans les correspondances. Situation facultative dans les preuves : un même exercice ne compte que pour un seul contexte.
- Écran `seance/[id]` : fil de la séance ; « Je n'ai pas compris » ou « Montre-moi un exemple » ; indice ; clavier mathématique ; bilan avec les niveaux et ce qu'il manque. Carte de séance sur la page du chapitre. Reprise dans le journal.

**Vérifications** :
- application : `npx tsc --noEmit` sans erreur ; `npm test` 306 réussis (285 + 21 nouveaux) ;
- serveur : 98 réussis, vérification des types sans erreur ;
- export web et parcours complet à 360 px dans le navigateur, sans erreur de page.

**Complément (20 décembre 2026)**, après la nouvelle autorisation détaillée :
- « 1i » est désormais accepté comme forme a + bi ;
- 2 tests ajoutés : confusion partie réelle / partie imaginaire, et réponses équivalentes ;
- mention « Rédigé par MHÉVORA, à relire par un enseignant » mise au mot près ;
- périmètre contrôlé : LAB, cours, quiz, serveur et comptes non modifiés dans cette phase.

**Limites** :
- une seule séance ;
- contenu non relu par un enseignant ;
- le diagnostic ne reconnaît que les erreurs prévues ;
- non essayé sur un vrai téléphone Android ;
- `npx expo start` régénère les types des routes sur le PC.

## Étape 42 — Professeur adaptatif, phase corrective de la séance « Le nombre i » : D1, D2, D3, M1, M2, M3 (20 décembre 2026)

Phase autorisée après validation de l'audit de la séance. Périmètre : la séance pilote seulement. Les autres matières,
les autres chapitres, les cours, le LAB, les comptes, le serveur et la collection documentaire ne sont pas touchés.
Rien n'a été commité, poussé ni déployé.

**Corrections** :
- **D1, messages exacts** : quatre conclusions distinctes quand aucune cause n'est retenue :
  - « non reconnue » : aucune vérification n'est annoncée ;
  - « pas encore vérifiée » : l'élève a répondu « Je ne sais pas » aux vérifications ;
  - « écartée » ;
  - « ne permettent pas de conclure ».
- **D2, suivi des difficultés** : une réussite sur un nouveau cas met la difficulté « en cours de résolution ». Elle ne
  l'efface pas : la cause reste confirmée. Un échec la laisse « persistante ». Sans nouveau cas, elle est « à réévaluer ».
  Chaque observation est gardée dans un historique.
- **D3, bilan** : il sépare six catégories :
  - justes sans aide ;
  - justes après un indice ou après « Je ne sais pas » ;
  - fausses puis réussies sur un nouveau cas ;
  - fausses ;
  - redemandées ;
  - « Je ne sais pas ».
  Le score du journal ne compte que les réponses justes sans aide.
- **M1, erreur inconnue** : une question courte sur le raisonnement est posée. Si elle désigne une erreur connue, cette
  piste est vérifiée. Sinon, rien n'est inventé : démarche guidée pas à pas avec l'exemple résolu, puis un nouveau cas.
- **M2, « Je ne sais pas »** : ce n'est ni une réussite ni une erreur. Le professeur vérifie un prérequis, puis donne
  la démarche guidée ou réexplique la base, puis repose la question. La réponse est alors comptée « avec aide ». Sur une
  vérification, aucun indice n'est compté.
- **M3, réussite avec aide** : elle est suivie d'un nouveau cas sans indice, dans une autre situation. Sa réussite est
  une preuve de plus, jamais une maîtrise. Les règles de diversité et des deux jours restent appliquées.
- **Point 5** : 12 questions sont retirées (marquées `retiree`, gardées pour l'historique, plus jamais posées) :
  - les 11 questions vrai/faux ;
  - le transfert « calcule une puissance de i parmi des propositions », qui répétait la même situation.
  Elles sont remplacées par des questions à choix qui distinguent les causes. i⁴ et i⁵ partagent toujours une seule
  situation.

**Seul changement proche d'une règle générale** (`src/tracking/types.ts`, `src/tracking/observations.ts`) :
- une erreur peut porter son instant d'observation (`DetectedError.at`, facultatif) ;
- sans ce champ, rien ne change : l'erreur reste datée à la fin de l'activité ;
- pourquoi : sinon, la réussite d'un nouveau cas dans la même séance arrivait « avant » l'erreur et ne comptait jamais ;
- la règle de correction est inchangée : 2 réussites sur 2 jours pour « corrigée ».

**Fichiers modifiés** :
- `src/tutor/types.ts`, `src/tutor/moteur.ts`, `src/tutor/diagnostic.ts`, `src/tutor/journal.ts`, `src/tutor/moteur.test.ts` ;
- `src/content/seances/maths-complexes-i.ts` ;
- `src/content/objectives.ts`, `src/content/referentiel/correspondances.ts` et `src/content/parcours/catalogueErreurs.ts`
  (ajouts seulement) ;
- `src/features/seance/SeanceScreen.tsx` ;
- `src/tracking/types.ts`, `src/tracking/observations.ts`.

**Vérifications** :
- `npx tsc --noEmit` : OK ;
- `npm test` : 313 tests, 0 échec (dont 7 nouveaux tests pour la séance) ;
- serveur : 98 tests, 0 échec, typecheck OK ;
- export web et captures à 360 px du parcours complet : aucune erreur de page.

**Limites** :
- contenu toujours provisoire, à relire par un enseignant ;
- la démarche guidée réutilise les explications existantes ;
- dans le rendu des formules, un « ? » peut encore passer seul à la ligne (composant partagé, non modifié ici) ;
- une séance commencée avant cette phase peut reprendre différemment ;
- non essayé sur un vrai téléphone Android.

**Complément (20 décembre 2026) : ordre de la correction et du diagnostic.**
- Une réponse fausse du parcours est signalée par « Ce n'est pas la réponse attendue. », sans la solution.
- S'il y a des questions de diagnostic (raisonnement ou vérifications), le professeur annonce que la correction vient
  juste après. Les réponses à ces questions sont seulement « notées », sans verdict.
- Dès la fin de l'analyse, la correction s'affiche (titre « Correction »). Elle porte sur la question ratée, puis sur
  les questions de diagnostic ratées. Viennent ensuite l'explication adaptée, puis le nouveau cas.
- « Je ne sais pas » à une question de diagnostic n'ajoute ni erreur ni indice.
- Fichiers : `src/tutor/types.ts`, `src/tutor/diagnostic.ts`, `src/tutor/moteur.ts`, `src/tutor/moteur.test.ts`,
  `src/features/seance/SeanceScreen.tsx` (titre « Correction »).
- Vérifications : `npm test` 316 tests, 0 échec (3 tests ajoutés sur l'ordre) ; serveur 98 tests, 0 échec ;
  typecheck OK ; captures à 360 px sans erreur de page.

## Étape 43 — Programme de mathématiques, phase M0 : fondations (20 décembre 2026)

**Demande** : préparer les fondations du travail sur tout le programme de mathématiques, sans produire de cours en
masse. Rien n'est supprimé ni remplacé, et il n'y a ni commit, ni push, ni déploiement.

**Documents** (`docs/maths/`, tous provisoires et à relire) :
- `programme-ecarts.md` :
  - le texte officiel reste introuvable ; le référentiel validé reste la référence et n'a pas été modifié ;
  - fréquence des chapitres dans 57 épreuves collectées (comptage seulement, aucune reproduction) ;
  - 10 écarts posés en questions.
- `verification-scientifique.md` :
  - vérification en 3 niveaux : tests, relecture MHÉVORA, enseignant ;
  - les exemples des 17 cours ont été refaits : aucune erreur de calcul ;
  - 12 points à faire relire par un enseignant.
- `formules-strategie.md` : besoins mesurés, notation unique, conversion chapitre par chapitre (jamais en masse),
  figures déclaratives.
- `criteres-validation.md` : intégralité, qualité, diversité, allègement (seuils chiffrés), gabarits par type de savoir.
- `couverture-94.md` : rapport généré à partir des données (`node scripts/maths/couverture.cjs`).

**Code** : extensions du système existant ; aucun second moteur, aucun second modèle de compétences.
- **Nouveaux formats de réponse** (`src/tutor/types.ts`, `src/tutor/diagnostic.ts`) :
  - `nombre` : réel exact ou approché, avec le lecteur exact des complexes, sans la touche i ;
  - `expression` : comparée par ses valeurs en plusieurs points, éventuellement à une constante près ;
  - `ordre` : étapes à remettre dans l'ordre, avec le motif d'erreur « étape placée avant une autre ».
  Une saisie illisible n'est jamais comptée comme une erreur.
- **Énoncé partagé** (`contextes`) pour les problèmes en plusieurs questions et les preuves à compléter. **Figure
  facultative** sur une explication, une question ou un énoncé. Le moteur lui-même n'a pas été modifié.
- **Lecteur d'expressions** `src/math/expression.ts` (aucune exécution de code) et **figures déclaratives**
  `src/math/figure.ts` + `src/math/FigureView.tsx`. Les anciennes figures restent.
- `\binom` ajouté au rendu des formules (lu « k parmi n »).
- **Écran de séance** :
  - claviers « nombre » et « expression » ;
  - composant « remettre dans l'ordre » ;
  - carte « Énoncé », remontrée quand une explication s'intercale ;
  - figures ;
  - le titre affiche le chapitre de la séance au lieu de « Nombres complexes » écrit en dur.
- **Gabarits de séance** pour les 6 types de savoir mathématiques : champ `seance` des méthodes existantes
  (`src/content/parcours/methodes.ts`). Chaque type a ses propres exigences.
- **Validation générale des séances** `src/tutor/validation.ts` : cohérence, réponses vérifiables, motifs toujours
  faux, formules, figures, diversité, seuils d'allègement.

**Vérifications** :
- `npm test` : 328 tests, 0 échec. 12 tests ajoutés, dont une séance d'essai qui n'est inscrite nulle part ;
- typecheck OK ; lint des fichiers modifiés sans erreur ;
- serveur : 98 tests, 0 échec, typecheck OK ;
- captures à 360 px, faites sur une copie temporaire hors du projet où la séance d'essai était inscrite : nouveaux
  formats et figure ; la séance « Le nombre i » refaite en entier, sans erreur de page.

**Limites** :
- aucun cours converti ;
- aucune séance nouvelle publiée ;
- le tableau de variations n'existe pas encore ;
- la vérification par valeurs ne juge pas la forme d'une expression (2x + 3 + 0 est acceptée) ;
- non essayé sur un vrai téléphone.

## Étape 44 — Programme de mathématiques, phase M1, pilote 1 : « Le raisonnement par récurrence » (20 décembre 2026)

**Demande** : commencer M1 par le premier des six pilotes, et un seul. Respecter le déroulé annoncé et les critères
de qualité. Rapport complet avant le pilote 2. Ni commit, ni push, ni déploiement.

**Cahier des charges** : `docs/maths/m1-cahier-des-charges.md`. Il enregistre :
- l'ordre des six pilotes et une relecture entre chaque pilote ;
- les trois points ajoutés par le propriétaire : un second contexte de transfert inédit au pilote 6 ; une méthode
  exacte pour les fractions rationnelles ; la distinction entre valeur exacte et valeur approchée.

**Séance** `src/content/seances/maths-suites-recurrence.ts`. Elle est provisoire (`review: 'pending'`) et inscrite
au chapitre Suites.
- Déroulé : découverte (n² − n + 41) → structure (dominos, implication) → ordre des étapes → démonstration modèle →
  preuve à compléter (2ⁿ ≥ n + 1) → fausse preuve à critiquer (3 divise 4ⁿ + 1) → production guidée (3 divise 4ⁿ − 1,
  puis une suite définie par récurrence) → synthèse.
- 10 questions de parcours, 15 nouveaux cas et transferts, 10 sondes, 7 questions de raisonnement et 3 de prérequis.
- 5 pistes d'erreur, chacune avec ses sondes, une explication ciblée et deux nouveaux cas.
- Toutes les valeurs numériques ont été vérifiées par calcul.

**Catalogue d'erreurs** :
- 4 erreurs ajoutées : vérification prise pour une preuve, hypothèse supposée pour tout n, hérédité menée sans
  l'hypothèse, a × aⁿ écrit (a²)ⁿ ;
- l'erreur existante « récurrence sans initialisation » reçoit une détection et une source de la séance. **Sa preuve de
  correction est inchangée** : l'ajout essayé modifiait l'orientation des élèves qui ont déjà cette erreur (deux tests
  existants l'ont montré), il a été retiré.

**Rattachements** :
- les 25 questions évaluées sont cartographiées vers le sous-chapitre ;
- elles comptent pour un nouvel objectif, `maths.suites.o6` « Comprendre la structure d'une récurrence et en mener
  les étapes clés » ;
- l'objectif existant « Rédiger un raisonnement par récurrence » (o4) est inchangé : il ne reçoit aucune question de
  la séance (voir les corrections ci-dessous).

**Validation** : contrôle ajouté dans `src/tutor/validation.ts` — une formule trop large pour un téléphone est
signalée. Ce défaut a été vu sur les captures à 360 px, puis corrigé dans la séance.

**Vérifications** :
- `npm test` : 336 tests, 0 échec (8 scénarios de la séance dans `src/tutor/recurrence.test.ts`) ;
- typecheck OK, lint sans erreur ; serveur : 98 tests, typecheck OK ;
- captures à 360 px : la séance faite en entier, sans erreur de page (`docs/apercus/maths-m1-recurrence-360px.png`).

**Limites** :
- l'application observe la structure et les étapes clés, pas une rédaction libre ;
- non essayé sur un vrai téléphone ;
- contenu à relire par un enseignant.

### Étape 44 bis — Pilote 1 : trois corrections demandées par le propriétaire

1. **Message générique.** Après une question de raisonnement réussie, le professeur disait « l'erreur vient sans doute
   d'une étape du calcul », phrase écrite pour les complexes. Nouvelle phrase commune neutre (`PHRASE_DEPART_JUSTE`,
   `src/tutor/diagnostic.ts`) : « … d'une étape suivante du raisonnement… ». Une séance peut garder sa propre phrase
   (`messageDepartJuste`) : la séance des complexes garde exactement l'ancienne, son comportement ne change pas.
2. **Critères de maîtrise.** Aucune règle modifiée ; tests ajoutés. Pour le niveau application : 3 réussites sans
   aide, dans au moins 2 situations, sur au moins 2 jours. Chaque condition manquante empêche la maîtrise. Une
   réussite avec indice, ou après « Je ne sais pas », n'est jamais comptée comme autonome.
   Les niveaux connaissance et compréhension gardent la règle existante : 2 réussites sur 2 jours.
3. **Rédaction complète.** L'objectif « Rédiger » (o4) est revenu exactement à son état d'origine. La séance alimente
   le nouvel objectif o6 (structure et étapes clés). Une phrase de limite (`limite`) est affichée au début de la séance
   et dans son bilan : la séance ne vérifie pas une rédaction complète. Le bilan montre o6 (`objectifDeLaSeance`).

**Vérifications** : `npm test` 340 tests, 0 échec (4 tests ajoutés dans `src/tutor/recurrence.test.ts`) ; typecheck
OK ; lint OK ; serveur 98 tests, typecheck OK.

**Reste à savoir** : la compétence existante `maths.suites.recurrence` (« Raisonner par récurrence ») peut toujours être
confirmée par le moteur de compétences à partir des réponses de la séance (règle 3 / 2 / 2). Rien n'a été changé.

### Étape 44 ter — Pilote 1 : vérification finale et contrôle des niveaux

**Seuils de maîtrise conservés** à la demande du propriétaire : connaissance et compréhension, 2 réussites sur
2 jours ; application, 3 réussites sans aide, dans 2 situations, sur 2 jours. Aucune règle modifiée.

**Vérification à 360 px** : la séance a été refaite en entier dans un navigateur. Un deuxième parcours, court, passe par
le nouveau message neutre. Aucune erreur de page, aucune formule qui dépasse.
Captures : `docs/apercus/maths-m1-recurrence-360px-final.png` (limite au début, message neutre, bilan avec l'objectif
o6 et la limite).

**Contrôle des niveaux (constat, rien de modifié)** :
- compréhension : 12 questions variées (juger, critiquer une preuve fausse, ordonner, justifier une étape) qui mesurent
  bien la compréhension ;
- connaissance : 5 questions. Trois portent sur la récurrence (q-hypothese, t-hyp-1, t-init-2). Les deux autres
  (t-pui-1, t-pui-2) vérifient des règles de puissances : c'est un prérequis, pas une connaissance de la récurrence ;
- q-div-conclure (« pourquoi 3 divise… ») est classée en application ; c'est plutôt une justification (compréhension) ;
- **défaut principal** : un élève qui refait la même séance un autre jour, sans erreur, retrouve exactement les mêmes
  questions, et l'objectif o6 passe « maîtrisé » sur les trois niveaux (vérifié en exécutant le moteur).
  La connaissance n'y est alors prouvée que par une seule question répétée (q-hypothese). Les seuils sont respectés,
  mais les réussites viennent de la répétition du même exercice.

### Étape 44 quater — Pilote 1 : les réussites ne viennent plus de la répétition du même exercice

Autorisé par le propriétaire le 21 décembre 2026, limité au pilote 1. Seuils de maîtrise inchangés.

1. **Nouvelles questions au passage suivant.** La séance a 10 variantes (`v-*`), une par question du parcours : même
   niveau, autre situation, autre raisonnement (contre-exemple, but de l'hérédité, plan incomplet, ligne qui utilise
   l'hypothèse, majoration avec une racine carrée, hérédité fausse, divisibilité d'un polynôme, suite uₙ = n²,
   conclusion). Le moteur pose la première question pas encore vue lors des passages précédents (lus dans le journal,
   gardés dans la reprise) ; une séance sans variantes (complexes) n'est pas touchée. Quand tout a été vu, le parcours
   écrit revient. Validateur étendu : même niveau, autre situation, accompagnement complet.
2. **Une réussite par question.** Option `uneReussiteParQuestion` de l'objectif, activée pour `maths.suites.o6`
   seulement : seule la première réussite autonome de chaque question compte pour la maîtrise. Les autres objectifs
   gardent la règle commune (un test le vérifie).
3. **Puissances.** t-pui-1 et t-pui-2 sortent de l'objectif o6. Elles restent dans la séance (transferts et nouveaux cas
   de l'erreur « a × aⁿ », preuve de sa correction) mais ne valident plus la connaissance de la récurrence.
4. **Classement.** q-div-conclure (« pourquoi 3 divise… ») passe de l'application à la compréhension (justification).

**Effet vérifié** : deux passages identiques, ou dix, ne valident aucun niveau ; un 2ᵉ passage avec les nouvelles
questions, un autre jour, valide les trois niveaux selon les seuils communs ; un 3ᵉ passage n'ajoute rien.

**Vérifications** : `npm test` 348 tests, 0 échec (8 tests ajoutés) ; typecheck OK ; lint sans erreur ; serveur
98 tests, typecheck OK. Captures à 360 px du 2ᵉ passage dans un vrai navigateur : les 10 nouvelles questions posées,
aucune erreur de page (`docs/apercus/maths-m1-recurrence-360px-passage-2.png`).

**Reste ouvert** : la compétence « Raisonner par récurrence » (moteur de compétences, règle 3 / 2 / 2) reçoit encore les
preuves de la séance, questions sur les puissances et répétitions comprises : la protection ne s'applique qu'à
l'objectif o6, comme demandé. → Traité à l'étape 44 quinquies.

### Étape 44 quinquies — Pilote 1 : protection de la compétence « Raisonner par récurrence »

Autorisé par le propriétaire le 21 décembre 2026, limité aux preuves de la séance de récurrence.

- La séance déclare `preuvesDeCompetence: { prerequis: ['t-pui-1', 't-pui-2'] }` (src/tutor/types.ts).
- `preuvesDeCompetence()` (src/tracking/competencies.ts) prépare les preuves d'une compétence. Pour une preuve de cette
  séance : une question de prérequis ne compte pas ; une même question ne fournit qu'UNE réussite autonome. Ses réussites
  suivantes restent des tentatives réussies (dernier résultat, taux récent), mais ne comptent plus comme réussite, jour
  ou situation. Toutes les autres preuves suivent la règle commune, inchangée.
- Utilisée par le moteur des compétences et par celui des notions : la notion « récurrence » est jugée sur les mêmes
  preuves, elle ne peut donc pas paraître maîtrisée quand la compétence ne l'est pas.
- L'objectif o6 suit désormais exactement la même règle (une réussite répétée n'est plus retirée, elle n'est plus une
  preuve), pour qu'un dernier résultat réussi ne soit jamais perdu.
- Rien n'est supprimé du journal : le filtre s'applique au moment du calcul. Les preuves déjà enregistrées (questionnaires,
  premier passage de la séance) comptent comme avant ; aucune progression n'est remise à zéro.

**Tests** (5 ajoutés, un par point) : une preuve par question ; puissances exclues ; variantes comptées ; historique
conservé, journal non modifié, aucun double comptage ; séance des complexes et questionnaires inchangés.
`npm test` 353 tests, 0 échec ; typecheck OK ; lint sans erreur sur les fichiers modifiés (les erreurs de
`useActivityTimer.ts` et `useTrackedActivity.ts` existaient déjà sur `main`) ; serveur 98 tests, typecheck OK.

**Non traité (hors demande)** : l'état des sous-chapitres du référentiel (`tracking/sousChapitres.ts`) rattache encore
toutes les preuves de la séance au sous-chapitre « raisonnement par récurrence », répétitions et puissances comprises.
→ Traité à l'étape 44 sexies.

### Étape 44 sexies — Pilote 1 : protection du sous-chapitre, cohérence des quatre suivis

Autorisé par le propriétaire le 21 décembre 2026, limité à la séance de récurrence.

- Une seule règle, `unePreuveParQuestionDeSeance()` (src/tracking/competencies.ts), utilisée par la compétence, la notion
  et le sous-chapitre : pour une preuve de la séance protégée, seule la première réussite autonome d'une question
  compte ; les suivantes restent listées mais ne sont plus des preuves. Les autres preuves sont rendues telles quelles.
- Puissances : la cartographie (correspondances.ts) marque t-pui-1 et t-pui-2 comme PRÉREQUIS du sous-chapitre
  (« < », avec justification) — mécanisme existant : elles apparaissent dans les preuves non rattachées, motif
  « évalue un prérequis », sans compter. Elles restent dans la séance (aide, diagnostic, correction de l'erreur a × aⁿ).
- L'état du sous-chapitre garde la liste complète des tentatives (journal intact) ; seul le calcul est limité.

**Tests** : 7 ajoutés (les six points, plus la cohérence objectif / compétence / notion / sous-chapitre sur cinq
scénarios). `npm test` 360 tests, 0 échec ; typecheck OK ; lint OK ; serveur 98 tests, typecheck OK.
Captures finales à 360 px refaites sur le code final (1er et 2e passage, aucune erreur de page).

### Étape 45 — Mission mathématiques, phases A et B : audit réel et états de maîtrise R1 à R11

Mission confiée le 21 décembre 2026 (autonomie dans les limites de la partie XVI). Journal de mission :
`docs/maths/mission/JOURNAL-MISSION.md`. Sauvegarde faite avant toute modification.

- Nouveau module `src/tracking/maitrise.ts` (mathématiques seulement ; les autres matières ne changent pas) :
  qualification des preuves (nouvelle, variante, déjà vue, rétention, répétition rapprochée, contexte incomplet) et
  suivi après l'acquisition : établi, à revérifier, fragilisé, avec l'historique des transitions et la règle appliquée.
  Durées provisoires réglables : rétention 3 jours, fenêtre 30 jours.
- Branché sur le sous-chapitre, la compétence, la notion et l'objectif (chacun garde son périmètre, aucune propagation).
  La révision espacée repart de la date où l'acquis a été rétabli.
- Orientation : nouvelle priorité « revérifier un acquis » (questions jamais rencontrées seulement) ; si le contenu
  est épuisé, le manque est signalé sans reproche et la relecture du cours est proposée une fois. Un acquis
  fragilisé passe par la reprise, puis par des questions nouvelles : pas de relecture en boucle.
- Contenu : 10 variantes ajoutées à la séance « Nombres complexes I » (rédigées par MHÉVORA, à relire par un
  enseignant) ; table provisoire `NOTION_DU_SOUS_CHAPITRE`.
- Tests anciens qui encodaient l'ancienne règle (répétition = preuve, échec = perte de l'acquis) mis à jour vers
  R2 et R5 ; le comportement hors mathématiques est vérifié inchangé.

**Tests** : 16 ajoutés (`maitrise.test.ts`). `npm test` 376 tests, 0 échec ; typecheck OK ; lint sans erreur ;
serveur 98 tests, typecheck OK. Non intégré aux écrans.

### Étape 46 — Mission mathématiques, phase C : audit et corrections du moteur de réponses

Saisies piégées essayées sur les trois formats écrits (« nombre », « complexe », « expression »). Défauts réels
trouvés et corrigés (`src/math/expression.ts`, `src/tutor/reponses/complexe.ts`, `src/tutor/diagnostic.ts`) :

- une valeur approchée (« 2,1972245773 » pour 2 ln 3) était acceptée comme juste : elle est maintenant reconnue
  comme approchée et redemandée (« on attend la valeur exacte »), sans compter d'erreur ;
- « sin 2x », « ln 2x », « √2x », « e^2x » étaient lus en silence comme sin(2)·x, e²·x : ces écritures ambiguës
  sont redemandées avec des parenthèses ; de même « 1/2i » pour les complexes ((1/2)i ou 1/(2i) ?) ;
- MHÉVORA écrivait lui-même « 1/2 + 1/2i » : il écrit maintenant « 1/2 + i/2 » ; « i/2 », « 3i/2 », « (1/2)i »
  sont reconnues comme formes algébriques simplifiées ;
- « 2 3 » était collé en « 23 » : refusé ;
- les suites (variable n) étaient comparées en des points non entiers, où (−1)ⁿ n'existe pas : comparées sur au
  moins 10 entiers ;
- une primitive écrite avec « + C » était refusée : acceptée (seulement pour une primitive) ;
- la réponse affichée est maintenant l'INTERPRÉTATION de MHÉVORA (« 2·x·ln(x) »), pour que l'élève voie ce qui a
  été compris ; exposant ⁿ du téléphone accepté ;
- point 2 du cahier des charges M1 (préalable au pilote 2) : les FRACTIONS RATIONNELLES sont comparées exactement
  (`src/math/rationnelles.ts` : mise au même dénominateur en fractions BigInt, contrôle des dénominateurs, domaine de
  la réponse au moins aussi grand que celui de l'attendue). Un polynôme piège égal à x en 12 entiers est bien refusé.
  Les autres expressions (ln, exp, √…) restent contrôlées numériquement, et ce contrôle n'est jamais présenté comme
  une preuve.

Limites connues, documentées dans le code : la comparaison par valeurs n'est pas une preuve d'égalité (contrôle en
des points d'essai) ; le domaine de la réponse n'est pas comparé à celui de l'attendue (ln|x| est accepté pour
ln x) ; « |x| » n'est pas lu (écrire abs(x)) ; « 1/2 + i/2 » et « (1+i)/2 » : le choix des formes acceptées comme
« simplifiées » est à relire par un enseignant.

**Tests** : 4 ajoutés, 1 corrigé (il affirmait à tort que « sin 2x » valait sin(2x) : vérifié en x = 1, où les deux
lectures coïncident). `npm test` 380 tests, 0 échec ; typecheck OK ; lint OK.

### Étape 47 — Mission mathématiques : domaines de définition, puis pilote 2 « Nombre dérivé »

**Décision du propriétaire (21 décembre 2026)** : la mission globale remplace la règle d'une relecture avant chaque
pilote. Le pilote 1 (récurrence) reste « techniquement réalisé, en attente de relecture scientifique humaine ».

**1. Domaines de définition (préalable demandé)** — `src/math/expression.ts`, `src/math/rationnelles.ts`,
`src/tutor/diagnostic.ts`. Le défaut signalé à l'étape 46 est corrigé : deux expressions égales là où elles existent
toutes les deux mais pas définies au même endroit ne sont plus déclarées égales.
- nouveaux verdicts de comparaison : `domaine-different` (ln|x| contre ln x, ln(x²) contre 2 ln x, exp(ln x) contre x,
  √a·√b contre √(ab)) et `partielle` (√(x²) contre x : juste pour x ≥ 0 seulement) ;
- le domaine est contrôlé sur une grille fine (81 points) en plus des points d'essai ; pour les fractions
  rationnelles, il est comparé EXACTEMENT (les racines des dénominateurs) ;
- quand la question précise un domaine (« pour x > 0 »), seule cette partie compte : ln(x²) = 2 ln x y est juste ;
- à l'élève : la réponse est fausse, avec une phrase qui dit pourquoi (« ton expression n'est pas définie aux mêmes
  valeurs » / « elle n'est égale à la bonne réponse que sur une partie des valeurs »).

**2. Pilote 2 — séance « Le nombre dérivé »** (`src/content/seances/maths-derivation-nombre-derive.ts`).
Rédigée par MHÉVORA, à relire par un enseignant. Un vrai apprentissage, pas une suite de calculs :
découverte (vitesse moyenne → vitesse à un instant), taux de variation, sécante, définition (limite du taux),
méthode de calcul, tangente et son équation, dérivabilité (|x| en 0 : continue mais pas dérivable), vitesse,
synthèse « les trois visages du nombre dérivé ». 4 figures (sécante, deux tangentes, valeur absolue).
- 37 questions, dont 32 évaluées (3 connaissance, 11 compréhension, 18 application) ; parcours de 10 questions ;
  10 variantes pour un 2ᵉ passage ; 11 explications ; 5 hypothèses d'erreur avec sondes et transferts ;
- 5 erreurs ajoutées au catalogue (`maths.derivation.*` : taux sans division, pente moyenne pour pente
  instantanée, f(a) pour f′(a), tangente sans le point a, « continue donc dérivable ») ;
- rattachements : compétence `maths.derivation.nombre-derive`, objectif `maths.derivation.o0`, 32 tâches vers le
  sous-chapitre `derivation/nombre-derive`.

**Défaut trouvé par les tests** : la première version n'avait aucune question de connaissance dans le parcours ; le
sous-chapitre ne pouvait donc JAMAIS être acquis. Ajout de `q-definition` (« que désigne f′(a) ? ») et de sa variante
`v-definition` (forme en x → a).

**3. Affichage des formules (toutes les séances)** — `src/math/MathView.tsx`, défauts vus sur les captures à 360 px :
- une fraction haute dans une phrase mordait sur la ligne suivante : le paragraphe réserve maintenant la place ;
- un « ? », un « : » ou un point pouvait commencer une ligne seul : ce qui est collé dans le texte reste sur la même
  ligne, et « ? ! : ; » » restent avec le mot qui précède ;
- les fractions de la séance du nombre dérivé sont écrites en taille normale (`\dfrac`), lisibles sur téléphone.
Les séances récurrence et complexes I et le laboratoire d'écriture ont été revus après ce changement.

**Tests** : `src/tutor/derive.test.ts` (4 tests) recalcule chaque réponse attendue PAR LA DÉFINITION (limite du taux
avec h très petit), vérifie les tangentes et les figures, puis fait passer la séance par le vrai moteur (erreur →
sonde → explication ciblée → transfert ; 2ᵉ passage → variantes ; acquis sur deux jours ; une simple répétition
n'établit rien). Tests de domaines ajoutés à `expression.test.ts` et `formats.test.ts`.
`npm test` 385 tests, 0 échec ; typecheck OK ; lint OK ; serveur 98 tests, typecheck OK.
Captures à 360 px, séance faite en entier avec une erreur au début, aucune erreur de page :
`docs/apercus/maths-m1-nombre-derive-360px-1.png` à `-6.png`.

**Limites** : non essayé sur un vrai téléphone ; l'élève choisit ou tape un résultat, il ne rédige pas son calcul de
limite (dit au début de la séance) ; la séance n'est pas encore proposée par l'accueil (phase G).

### Étape 48 — Mission mathématiques : pilote 3 « Intégration par parties »

Séance `src/content/seances/maths-integrales-parties.ts`, rédigée par MHÉVORA, à relire par un enseignant. Type de
savoir : technique de calcul. Le gabarit est respecté : l'élève CHOISIT la méthode et le rôle de u, MÈNE le calcul
lui-même (tout résultat est tapé, jamais choisi dans une liste), et REPREND une étape intermédiaire (trouver la
première étape fausse d'un calcul).

Déroulé : découverte (∫₀¹ x eˣ dx, aire sous la courbe ; un produit n'a pas de primitive « toute faite » ; la dérivée
d'un produit donne l'idée) → la formule, le rôle de u (dérivée) et de v′ (intégrée) → quand l'employer, comment
choisir u (et quand NE PAS l'employer : forme u′eᵘ) → calcul complet → crochet et signe, astuce v′ = 1 pour ln x →
trouver l'étape fausse → calcul en deux temps (crochet, puis fin) → primitives par parties, vérifiées en dérivant →
synthèse (méthode en 5 étapes, pièges, deux intégrations successives).
- 33 questions, dont 29 évaluées (3 connaissance, 10 compréhension, 16 application) ; parcours de 10 questions ;
  10 variantes ; 10 explications (dont 4 ciblées) ; 1 figure (aire sous la courbe) ;
- 4 erreurs ajoutées au catalogue : u et v′ choisis à l'envers, crochet calculé à une seule borne, signe moins
  oublié, v obtenue en DÉRIVANT v′ ;
- rattachements : compétence `maths.integrales.parties`, nouveau guide de chapitre `maths/integrales` avec
  l'objectif `maths.integrales.o0`, 29 tâches vers `integrales/integration-parties`.

**Défauts trouvés à l'écran (360 px) et corrigés pour toutes les séances** :
- les libellés d'hypothèse des pilotes 2 et 3 finissaient par un point : l'élève lisait « intégrale.. C'est probable ».
  Corrigé, et une règle de validation l'interdit désormais (testée) ;
- « Ta réponse » affichait « (x − 1)·e^x » : les exposants x et n s'affichent maintenant « eˣ », « (−1)ⁿ ».

**Tests** : `src/tutor/parties.test.ts` (6 tests) recalcule chaque intégrale attendue par intégration NUMÉRIQUE
(Simpson), indépendamment du calcul par parties ; vérifie chaque primitive en la dérivant ; recalcule chaque réponse
piège avec l'erreur qu'elle signale ; parcourt la séance par le vrai moteur (4 erreurs → vérification → explication
ciblée → nouveau cas ; 2ᵉ passage → 10 variantes ; acquis sur deux jours ; répéter n'établit rien).
`npm test` 391 tests, 0 échec ; typecheck OK ; lint OK ; serveur 98 tests, typecheck OK.
Captures à 360 px, séance entière avec une erreur de signe : `docs/apercus/maths-m1-integration-parties-360px-1.png`
à `-6.png` (captures du pilote 2 refaites après la correction du point final).

**Limites** : non essayé sur un vrai téléphone ; pas de rédaction libre (la séance le dit) ; le changement de
variable et les intégrales de produits trigonométriques ne sont pas traités (autres sous-chapitres).

### Étape 49 — Mission mathématiques : pilote 4 « Éléments caractéristiques d'une conique »

Séance `src/content/seances/maths-coniques-elements.ts`, rédigée par MHÉVORA, à relire par un enseignant. Type de
savoir : objet géométrique. Le gabarit est respecté : FIGURE obligatoire (9 figures : ellipses horizontale et
verticale, hyperboles avec asymptotes, parabole avec foyer et directrice, arche de pont, entrée de tunnel) ; l'élève
LIT sur une figure (quel point est un foyer, quelle équation pour l'hyperbole tracée), CALCULE un élément
caractéristique (c, excentricité, asymptote, foyer ; toujours tapé, jamais choisi) et RELIE figure et calcul dans un
problème (l'arche d'un pont : deux questions sur un même énoncé avec figure).

Déroulé : une même famille (MF = e·MH ; l'excentricité décide du type ; la ficelle du jardinier) → l'ellipse (sommets,
foyers à l'intérieur, c² = a² − b², excentricité, grand axe vertical) → l'hyperbole (c² = a² + b², asymptotes par le
point (a ; b), passer de la figure à l'équation) → la parabole (foyer à p/2, directrice, sommet au milieu) → problème
de l'arche → synthèse (tableau des trois coniques et pièges).
- 32 questions, dont 28 évaluées (3 connaissance, 5 compréhension, 20 application) ; parcours de 10 questions ;
  10 variantes ; 9 explications (dont 4 ciblées) ; 2 énoncés partagés (pont, tunnel) ;
- 4 erreurs ajoutées au catalogue : foyer pris pour un sommet, relation de c de l'autre conique, pente d'asymptote
  a/b au lieu de b/a, foyer de parabole placé à p ou 2p au lieu de p/2 ;
- rattachements : compétence existante `maths.coniques.elements`, nouveau guide de chapitre `maths/coniques` avec
  l'objectif `maths.coniques.o0`, 28 tâches vers `coniques/elements-caracteristiques`.

**Défauts trouvés à l'écran (360 px) et corrigés** :
- figure de la parabole : le point M collé au bord haut, pointillés sur l'étiquette du foyer → M placé en (1 ; 2) ;
- « 1{,}8 » s'affichait « 1, 8 » (espace de ponctuation) : les décimaux s'écrivent « 1,8 », que l'afficheur lit déjà
  comme un seul nombre (corrigé aussi dans la séance du nombre dérivé).
Un ancien test prenait « Coniques » comme exemple de chapitre sans objectif : il prend maintenant « Isométries de
l'espace ».

**Tests** : `src/tutor/coniques.test.ts` (6 tests) recalcule chaque valeur attendue depuis les paramètres de
l'équation ; recalcule chaque réponse piège avec l'erreur qu'elle signale ; vérifie sur les FIGURES que les courbes
tracées sont bien les coniques annoncées, que les sommets sont sur la courbe et les foyers à la distance c ; parcourt
la séance par le vrai moteur (4 erreurs → vérification → explication ciblée → nouveau cas ; 2ᵉ passage → 10
variantes ; acquis sur deux jours ; répéter n'établit rien).
`npm test` 397 tests, 0 échec ; typecheck OK ; lint OK ; serveur 98 tests, typecheck OK.
Captures à 360 px, séance entière avec une confusion foyer/sommet : `docs/apercus/maths-m1-coniques-360px-1.png`
à `-6.png`.

**Limites** : non essayé sur un vrai téléphone ; équations réduites seulement (réduire une équation et tracer une
conique se font sur papier, la séance le dit) ; tangentes et représentation paramétrique : autres sous-chapitres.

### Étape 50 — Mission mathématiques : pilote 5 « Le plus court chemin : l'algorithme de Dijkstra »

Séance `src/content/seances/maths-graphes-dijkstra.ts`, rédigée par MHÉVORA, à relire par un enseignant. Type de
savoir : algorithme. Le gabarit est respecté : l'élève REMET DANS L'ORDRE les étapes, EXÉCUTE l'algorithme pas à pas
(quel sommet fixer, quelle distance provisoire après une mise à jour : réponses tapées), donne le RÉSULTAT sur un
nouvel exemple (problème des routes, deux questions sur un même énoncé), et rencontre un cas où l'idée naïve
(« toujours aller vers le voisin le plus proche ») échoue.

Déroulé : le trajet le plus court entre six villes, et pourquoi l'idée naïve égare → l'idée de Dijkstra (distances
provisoires, sommets fixés) et la méthode → ordre des étapes → quel sommet fixer → deux mises à jour → l'exécution
complète et la lecture du chemin → distance et chemin → pourquoi une distance fixée ne change plus (poids positifs)
→ problème des routes → synthèse.
- 27 questions, dont 23 évaluées (3 connaissance, 6 compréhension, 14 application) ; parcours de 9 questions ;
  9 variantes (dont un réseau de livraisons) ; 9 explications (dont 4 ciblées) ; 5 graphes dessinés ;
- 4 erreurs ajoutées au catalogue : distance provisoire non remplacée, poids de l'arête écrit seul, distance
  provisoire prise pour définitive, voisin le plus proche du dernier sommet fixé au lieu du plus proche du départ ;
- rattachements : compétence existante `maths.graphes.dijkstra`, nouveau guide de chapitre `maths/graphes` avec
  l'objectif `maths.graphes.o0`, 23 tâches vers `graphes/graphes-ponderes-plus-court-chemin`.

**Tests** : `src/tutor/dijkstra.test.ts` (6 tests) RELIT chaque graphe sur sa figure (ce que voit l'élève), y exécute
l'algorithme avec la trace de chaque étape, et en déduit chaque valeur attendue et chaque piège (ancienne distance,
poids seul, première distance reçue, marcheur naïf) ; vérifie qu'aucune égalité ne rend l'ordre ambigu, que les
autres chemins proposés sont plus longs ; parcourt la séance par le vrai moteur (4 erreurs → vérification →
explication ciblée → nouveau cas ; 2ᵉ passage → 9 variantes ; acquis sur deux jours ; répéter n'établit rien).
`npm test` 402 tests, 0 échec ; typecheck OK ; lint OK ; serveur inchangé (98 tests).
Captures à 360 px, séance entière avec une distance non remplacée : `docs/apercus/maths-m1-dijkstra-360px-1.png`
à `-6.png`.

**Limites** : non essayé sur un vrai téléphone ; le tableau complet de Dijkstra, tel qu'on le présente à l'examen, se
fait sur papier (la séance le dit) ; graphes orientés non traités.

### Étape 51 — Mission mathématiques : pilote 6 « Nuage de points et ajustement affine »

Séance `src/content/seances/maths-statistiques-ajustement.ts`, rédigée par MHÉVORA, à relire par un enseignant. Type
de savoir : exploitation de données. Le gabarit est respecté : l'élève LIT une donnée sur un nuage, CALCULE les
indicateurs (variance, covariance, a, b, r ; réponses tapées) et INTERPRÈTE (sens de r, limites de la droite).
Toutes les données sont fictives, et chaque énoncé le dit.

Les deux règles du cahier des charges M1 sont appliquées et testées :
- **deux contextes de transfert inédits, de domaines différents** : altitude et température (géographie physique),
  prix d'un billet et spectateurs (économie). Aucun n'apparaît dans le parcours, les variantes ou les explications ;
- **une tolérance seulement si l'énoncé annonce l'arrondi** : seul r (valeur irrationnelle) est demandé « arrondi au
  centième », avec une tolérance de 0,005 ; toutes les autres réponses sont exactes (17,8 accepté, 17,7 refusé).
  La règle est désormais vérifiée pour TOUTES les séances par `problemesDeSeance` (testée).

Déroulé : deux mesures par individu, le nuage → point moyen, variance, covariance → droite de régression de y en x
(passe par G) → estimation → coefficient de corrélation → ce que la droite ne dit pas (extrapolation, cause) →
synthèse.
- 31 questions, dont 26 évaluées (2 connaissance, 8 compréhension, 16 application) ; parcours de 10 questions ;
  10 variantes (série B : âge et prix d'une voiture, droite décroissante) ; 11 explications (dont 5 ciblées) ;
  5 nuages de points avec graduations ;
- 4 erreurs ajoutées au catalogue : produit des moyennes non retranché, somme non divisée par l'effectif, division
  par V(y) au lieu de V(x), application de la droite au-delà des données ; l'erreur existante
  `maths.statistiques.correlation-causalite` (écrite en M0, sans détection) est **réutilisée** et reçoit sa détection,
  sa preuve de correction et son explication (pas de doublon) ;
- rattachements : compétence existante `maths.stats.ajustement`, nouveau guide de chapitre `maths/statistiques`
  (objectif `maths.statistiques.o0`), 26 tâches vers `statistiques/ajustement-affine` (et, selon la question,
  `covariance`, `coefficient-correlation-lineaire` ou `nuage-points`).

**Défauts trouvés à l'écran (360 px) et corrigés** :
- un décimal tapé s'affichait en fraction dans « Ta réponse » (« 1907/2000 » pour 0,9535) : il se relit maintenant tel
  quel (« 0,9535 ») ; correction commune à toutes les séances, testée ;
- nuages sans graduations lisibles : les valeurs sont maintenant écrites sur les axes ;
- la première capture des planches des pilotes 2 à 6 montrait l'écran de démarrage : refaite.

**Tests** : `src/tutor/ajustement.test.ts` (7 tests) recalcule chaque indicateur depuis les séries ET vérifie que les
nuages dessinés et les tableaux écrits sont ces séries ; recalcule chaque piège ; vérifie les deux règles du cahier
des charges ; parcourt la séance par le vrai moteur (5 erreurs → vérification → explication ciblée → nouveau cas ;
2ᵉ passage → 10 variantes ; acquis sur deux jours ; répéter n'établit rien).
`npm test` 408 tests, 0 échec ; typecheck OK ; lint OK ; serveur inchangé.
Captures à 360 px, séance entière avec un oubli de x̄² : `docs/apercus/maths-m1-ajustement-360px-1.png` à `-6.png`.

**Limites** : non essayé sur un vrai téléphone ; séries de 5 valeurs (le tableau complet et la calculatrice se
travaillent sur papier, la séance le dit) ; droite de x en y seulement évoquée.

**Phase D terminée** : les six pilotes sont rédigés, testés, intégrés au moteur de séance et vus à 360 px. Aucun
n'est scientifiquement validé : relectures humaines listées dans `docs/maths/mission/JOURNAL-MISSION.md`.

### Étape 52 — Mission mathématiques, phase E : matrice de couverture, puis chapitre Arithmétique

**Matrice** (`scripts/maths/couverture.ts` → `docs/maths/couverture-94.md`) : pour chacun des 94 sous-chapitres,
séances, notions, compétences, preuves par niveau, situations d'application, erreurs, prérequis, et un **statut
pédagogique réel** (parcours complet / évaluable / évaluation partielle / cours seul / insuffisant). Un cours ou une
liste de formules ne compte pas comme parcours. Départ : 6 parcours complets (les pilotes), 69 sous-chapitres en cours seul.

**Arithmétique, 10 séances** (`src/content/seances/maths-arithmetique-*.ts`, regroupées dans `phaseE.ts`) :
divisibilité, division euclidienne, numération, congruences, PGCD/PPCM, Bézout et Gauss, nombres premiers,
décomposition, petit théorème de Fermat, équations diophantiennes. Chacune : parcours de 7 à 8 questions sur les trois
niveaux, une variante par question, deux erreurs suivies (19 nouvelles erreurs au catalogue, une existante complétée),
guide `maths/arithmetique` (objectifs o1 à o10). Rien n'est relu scientifiquement.

**Corrections en passant** : sections de cours des objectifs des pilotes décalées d'un cran (comptées à partir de 0) ;
un test d'orientation qui supposait l'arithmétique sans séance a été déplacé sur une chaîne de physique.

**Tests** : `src/tutor/arithmetique.test.ts` recalcule toutes les réponses et tous les motifs d'erreur ;
`src/tutor/phaseE.test.ts` vérifie pour chaque séance de la phase E la maîtrise possible, les liens, et un passage
réel par le moteur (erreur → sonde → explication → nouveau cas ; variantes 3 jours plus tard → acquis).
`npm test` 424 tests, 0 échec ; typecheck OK ; lint OK.

**Matrice après le chapitre** : 17 parcours complets (6 pilotes, la séance « Nombres complexes I », 10 arithmétique).

### Étape 53 — Mission mathématiques, phase E : chapitre Nombres complexes

8 séances nouvelles (`src/content/seances/maths-complexes-*.ts`) : conjugué, module, argument, formes trigonométrique
et exponentielle, Moivre-Euler (linéarisation), racines n-ièmes, équations dans ℂ, écriture complexe des
transformations (3 figures). Avec la séance « Nombres complexes I », les 9 sous-chapitres ont un parcours complet.
15 erreurs nouvelles au catalogue ; `maths.complexes.module-somme` complétée (détection et preuve par la séance
« module »). Guide `maths/complexes` : objectifs o3 à o10. Rien n'est relu scientifiquement.

**Tests** : `src/tutor/complexes.test.ts` recalcule toutes les réponses avec une petite arithmétique complexe
indépendante (et atan2, et l'évaluation numérique des linéarisations) ; chaque motif d'erreur est recalculé.
`npm test` 433 tests, 0 échec ; typecheck OK ; lint OK. Matrice : 25 parcours complets sur 94.

## Étape 54 — Phase E : formules affichées, captures, chapitre Espaces vectoriels (21 décembre 2026)

**Formules** : les puissances et racines des séances de phase E étaient écrites en texte brut (« e^(iθ) ») et
s'affichaient mal à 360 px. Elles sont maintenant écrites en notation mathématique `$…$`, comme dans les pilotes.
Les titres et libellés restent sans formule. Un test vérifie que chaque formule `$…$` des textes affichés est lisible par
l'analyseur mathématique. Captures : `docs/apercus/maths-e-complexes-formes-360px.png`,
`maths-e-complexes-transformations-360px.png`.

**Espaces vectoriels** : 6 séances, une par sous-chapitre :
- structure ;
- sous-espaces ;
- familles libres, génératrices et bases, avec une explication et des questions distinctes pour chacune des trois notions, comme demandé par le propriétaire ;
- dimension ;
- applications linéaires (noyau, image, rang) ;
- matrices associées.

Nouveau guide `maths/espaces-vectoriels`, objectifs o1 à o6. 11 erreurs nouvelles au catalogue. L'erreur existante
`maths.matrices.commutativite-supposee` est complétée : elle n'avait encore ni détection ni preuve de correction.
Captures : `docs/apercus/maths-e-ev-familles-360px.png`, `maths-e-ev-matrices-360px.png`. Rien n'est relu
scientifiquement.

**Tests** : `src/tutor/espacesVectoriels.test.ts` recalcule les réponses et les motifs d'erreur avec des calculs
indépendants : combinaisons, rang par pivot de Gauss, noyaux, produits et déterminants de matrices.
`npm test` : 440 tests, 0 échec. Typecheck OK, lint OK. Matrice : 31 parcours complets sur 94.

## Étape 55 — Phase E : chapitre Limites et continuité (21 décembre 2026)

7 séances, une par sous-chapitre :
- limites de référence (gauche et droite) ;
- opérations ;
- formes indéterminées ;
- asymptotes ;
- continuité ;
- théorème des valeurs intermédiaires ;
- fonction réciproque.

Nouveau guide `maths/limites`, objectifs o1 à o7. 12 erreurs nouvelles au catalogue. Deux erreurs existantes sont complétées :
- `maths.limites.tvi-unicite`, qui n'avait encore ni détection ni preuve de correction ;
- `maths.derivation.continue-donc-derivable`, qui est maintenant aussi suivie par la séance « continuité ». Un premier jet en avait créé un doublon, qui a été retiré.

Le test du pilote 2 vérifiait que toutes les détections de cette erreur venaient de sa propre séance. Il ne vérifie plus que les références à sa séance.

Le cours ne traite la fonction réciproque que par le théorème de la bijection. La séance ajoute le reste :
- la définition de f⁻¹ ;
- la symétrie des courbes par rapport à y = x ;
- le même sens de variation ;
- le calcul de f⁻¹.

Ce complément est à relire, et le cours serait à compléter.

**Tests** : `src/tutor/limites.test.ts` recalcule chaque limite par évaluation numérique près du point étudié, à
gauche et à droite. Il recalcule aussi les changements de signe, les encadrements et les réciproques (par composition).
`npm test` : 448 tests, 0 échec. Typecheck OK, lint OK. Matrice : 38 parcours complets sur 94.
Captures : `docs/apercus/maths-e-limites-fi-360px.png`, `maths-e-limites-reciproque-360px.png`.

## Étape 56 — Phase E : chapitre Dérivation (21 décembre 2026)

4 nouvelles séances complètent le chapitre (le pilote 2, « nombre dérivé », couvrait déjà le premier sous-chapitre) :
- dérivées successives et convexité (objectif o3) ;
- dérivée d'une composée et d'une réciproque (o4) ;
- théorème et inégalité des accroissements finis (o5) ;
- étude d'une fonction pour sa représentation graphique (o6, compétence `maths.derivation.variations`).

8 erreurs nouvelles `maths.derivation.*` : inflexion lue sur f′, coefficient de la dérivée n-ième, oubli de u′,
f′ prise au mauvais point pour la réciproque, c pris au milieu (TAF), majorant pris en un seul point (IAF),
extremum sans changement de signe, signe de f confondu avec celui de f′. Aucun doublon avec le catalogue existant.

**Cours partiels** : la leçon ne définit pas les dérivées successives (seule f″ y apparaît) et n'énonce pas le
théorème des accroissements finis (seulement l'inégalité). Les séances apportent ces énoncés : à relire, et le cours
serait à compléter.

**Tests** : `src/tutor/derivation.test.ts` (4 tests) recalcule les dérivées par différences finies, les changements
de signe, les réels c, les majorants et les encadrements ; il vérifie aussi que chaque réponse erronée prévue est bien
fausse (par exemple, le mauvais majorant donne une inégalité fausse). `npm test` : 452 tests, 0 échec. Typecheck OK,
lint OK. Matrice : 42 parcours complets sur 94.
Captures : `docs/apercus/maths-e-derivation-accroissements-360px.png`, `maths-e-derivation-representation-360px.png`.

## Étape 57 — Phase E : chapitre Logarithmes et exponentielles (21 décembre 2026)

5 séances, une par sous-chapitre, dans le nouveau guide `maths/log-exp` (objectifs o1 à o5) :
- logarithme népérien ;
- fonction exponentielle ;
- logarithme décimal ;
- exponentielles de base a et fonctions puissances ;
- croissances comparées.

8 erreurs nouvelles `maths.logexp.*`. Deux erreurs existantes sont complétées sans doublon :
`maths.log.ensemble-validite-oublie` (désormais détectée par la séance « logarithme népérien ») et
`maths.limites.fi-infini-sur-infini` (aussi suivie par « croissances comparées »). Pour ce second cas, une petite
fonction `aussiDansSeance` (`src/content/parcours/erreurDeSeance.ts`) ajoute la détection, les transferts et
l'explication d'une deuxième séance à une erreur déjà tirée d'une séance.

**Cours partiel** : la leçon ne consacre qu'une phrase au logarithme décimal. La séance apporte les propriétés, le
nombre de chiffres d'un entier et le lien avec le pH : à relire, et le cours serait à compléter.

**Tests** : `src/tutor/logexp.test.ts` (5 tests) recalcule les simplifications, les dérivées, les solutions (avec
l'ensemble de validité et le signe de eˣ), les seuils, le nombre de chiffres (calcul exact en grands entiers) et les
limites (évaluation numérique). `npm test` : 457 tests, 0 échec. Typecheck OK, lint OK. Matrice : 47 parcours
complets sur 94.
Captures : `docs/apercus/maths-e-logexp-log-360px.png`, `maths-e-logexp-croissances-360px.png`.

## Étape 58 — Phase E : chapitre Suites (21 décembre 2026)

4 séances, une par sous-chapitre restant. Avec le pilote 1 (raisonnement par récurrence), le chapitre est complet (5/5) :
- suites arithmétiques, géométriques et arithmético-géométriques (objectifs o1 et o2, déjà existants) ;
- suites monotones et bornées (objectif o3, déjà existant) ;
- convergence (objectif o5, déjà existant ; les questions du cours y restent) ;
- suites uₙ₊₁ = f(uₙ) (nouvel objectif o7).

6 erreurs nouvelles `maths.suites.*` (nombre de termes d'une somme, signe des termes pris pour le sens de variation,
limite prise égale au majorant, limite de qⁿ, solution de ℓ = f(ℓ) non triée, sens de la suite pris pour celui de f).
Deux erreurs existantes sont complétées sans doublon : `maths.suites.notation-indice` et
`maths.suites.verification-comme-preuve` (déjà suivie par la récurrence).

**Affichage corrigé** : dans un paragraphe qui contient une formule, un saut de ligne simple (liste d'étapes « 1. … »
puis « 2. … ») était écrasé : tout s'affichait à la suite. L'écran de séance (`src/features/seance/SeanceScreen.tsx`,
fonction `Texte`) affiche maintenant chaque ligne séparément. Le moteur de mise en page des formules n'a pas changé.

**Test ajusté** : `src/tutor/recurrence.test.ts` supposait que la récurrence était la seule séance du chapitre Suites.
Il vérifie maintenant qu'elle reste la première ; toutes ses autres vérifications sont inchangées.

**Tests** : `src/tutor/suites.test.ts` (4 tests) recalcule termes, sommes, différences uₙ₊₁ − uₙ, quotients, majorants
(et le rang où le faux majorant est dépassé), limites, intervalles stables, sens de variation, et vérifie que la limite
retenue est la bonne solution de ℓ = f(ℓ). `npm test` : 461 tests, 0 échec. Typecheck OK, lint OK. Matrice : 51
parcours complets sur 94.
Captures : `docs/apercus/maths-e-suites-arith-geo-360px.png`, `maths-e-suites-recurrentes-360px.png`.

## Étape 59 — Phase E : chapitre Intégrales (21 décembre 2026)

8 séances, une par sous-chapitre restant. Avec le pilote 3 (intégration par parties), le chapitre est complet (9/9).
Elles sont dans le guide `maths/integrales`, objectifs o1 à o8 :
- primitives ;
- intégrale sur [a ; b] ;
- relation de Chasles ;
- linéarité ;
- inégalité de la moyenne ;
- valeur moyenne ;
- changement de variable affine ;
- calcul d'aires et de volumes.

13 erreurs nouvelles `maths.integrales.*`. L'erreur existante `maths.integrales.integrale-aire` (aire négative ou
unité oubliée), jusque-là sans détection, est désormais détectée par la séance « aires et volumes ». Deux erreurs
sont partagées plutôt que dupliquées (fonction `aussiDansSeance`) :
- « constante ajoutée sans la longueur b − a » : linéarité et inégalité de la moyenne ;
- « facteur constant oublié » : primitives et changement de variable affine.

**Cours partiel** : la leçon ne traite pas le changement de variable affine. La séance apporte la règle, le passage de
dx à du et le changement des bornes : à relire, et le cours serait à compléter.

**Tests** : `src/tutor/integrales.test.ts` (10 tests). Les primitives sont contrôlées par dérivée numérique. Les
intégrales, aires, valeurs moyennes et volumes sont recalculés par la méthode de Simpson. Chaque motif d'erreur est
vérifié comme l'erreur annoncée (crochet inversé, f(b) − f(a), sans 1/α, anciennes bornes, π∫f…). `npm test` : 471
tests, 0 échec. Typecheck OK, lint OK. Matrice : 59 parcours complets sur 94.
Captures : `docs/apercus/maths-e-integrales-calcul-360px.png`, `maths-e-integrales-chasles-360px.png`. Les signes
d'intégrale et leurs bornes s'affichent correctement à 360 px, y compris dans les choix de réponse.

## Étape 60 — Phase E : chapitre Équations différentielles (21 décembre 2026)

3 séances, une par sous-chapitre, dans le nouveau guide `maths/equa-diff` (objectifs o1 à o3) :
- équations linéaires du premier ordre ;
- équations du second ordre (avec second membre) ;
- conditions initiales.

5 erreurs nouvelles `maths.equa-diff.*` :
- signe de la solution constante ;
- coefficient a lu sans isoler y′ ;
- β ou ω mal calculé ;
- condition initiale appliquée sans la solution constante ;
- condition sur y′ écrite sans dériver.

L'erreur existante `maths.equa-diff.forme-indiquee-ignoree`, jusque-là sans détection, est désormais détectée par la
séance « second ordre ».

**Tests** : `src/tutor/equadiff.test.ts` (3 tests) vérifie chaque solution proposée en la réinjectant dans
l'équation (dérivées numériques), avec plusieurs valeurs des constantes. Il vérifie aussi que chaque piège n'est PAS
solution (cos 9x pour y″ + 9y = 0, β doublé, forme tronquée…) et que chaque motif correspond à l'erreur annoncée.
`npm test` : 474 tests, 0 échec. Typecheck OK, lint OK. Matrice : 62 parcours complets sur 94.
Capture : `docs/apercus/maths-e-equadiff-second-ordre-360px.png`.

## Étape 61 — Phase E : chapitre Statistique à deux variables (21 décembre 2026)

4 séances, une par sous-chapitre restant, dans le guide `maths/statistiques` (objectifs o1 à o4). Le pilote M1-6 couvre
l'ajustement affine.
- **nuage de points** : type exploitation de données, avec des figures ;
- **point moyen** ;
- **covariance** ;
- **coefficient de corrélation**.

Toutes les données sont fictives (c'est dit dans les énoncés) et différentes de celles du pilote.

**Erreurs** :
- 5 nouvelles : axes inversés, tendance jugée sur deux points, moyenne non pondérée, milieu des extrêmes pris pour la
  moyenne, division par les variances au lieu des écarts types ;
- 3 erreurs existantes du catalogue réutilisées et complétées (détections, preuve de correction, source) : oubli du
  produit des moyennes, oubli de la division par l'effectif, corrélation prise pour une causalité.

**Code** :
- la fonction de dessin `nuage` du pilote est désormais exportée, et non plus recopiée ;
- `src/tutor/ajustement.test.ts` ne vérifie plus que les détections de SA séance : une erreur partagée est aussi
  détectée ailleurs.

**Tests** : `src/tutor/statistiques.test.ts` (4 tests) recalcule chaque réponse et chaque motif à partir des séries.
- Il recalcule aussi les deux formules de la covariance.
- Il vérifie que les figures montrent exactement les points des séries.
- Il vérifie que chaque motif est reconnu par le moteur de diagnostic.

**Résultats** :
- `npm test` : 478 tests, 0 échec ;
- typecheck OK, lint OK ;
- matrice : 66 parcours complets sur 94.

Capture : `docs/apercus/maths-e-statistiques-nuage-360px.png`.

## Étape 62 — Phase E : chapitre Probabilités (22 décembre 2026)

Le guide `maths/probabilites` est nouveau (objectifs o1 à o5). Il contient 5 séances, une par sous-chapitre :
- probabilité conditionnelle ;
- probabilités totales ;
- indépendance ;
- variable aléatoire discrète ;
- loi binomiale.

Toutes les données sont fictives.

**Erreurs** : 9 nouvelles `maths.probabilites.*` :
- conditionnelle inversée ;
- conditionnelle confondue avec l'intersection ;
- probabilités totales sans pondération ;
- branche oubliée ;
- indépendant confondu avec incompatible ;
- indépendance supposée sans remise ;
- F(x) lue comme P(X = x) ;
- coefficient binomial oublié ;
- « au moins un » mal calculé.

L'erreur du catalogue « oubli du produit des moyennes » est réutilisée pour la variance d'une variable aléatoire.
C'est le même raisonnement qu'en statistique. L'erreur a été complétée pour ce sous-chapitre.

**Tests** : `src/tutor/probabilites.test.ts` (5 tests) recalcule chaque réponse et chaque motif à partir des données.
- Il refait l'énumération exhaustive des tirages sans remise.
- Il recalcule les lois du dé et de l'urne.
- Il recalcule la loi binomiale, et vérifie que sa somme vaut 1 et que E = np.
- Il vérifie que chaque motif est reconnu par le moteur et diffère de la bonne réponse.

**Résultats** :
- `npm test` : 483 tests, 0 échec ;
- typecheck OK, lint OK ;
- matrice : 71 parcours complets sur 94.

Capture : `docs/apercus/maths-e-probabilites-conditionnelle-360px.png`.

## Étape 63 — Phase E : chapitre Théorie des graphes (22 décembre 2026)

3 séances, une par sous-chapitre restant, dans le guide `maths/graphes` (objectifs o1 à o3). Le pilote M1-5 couvre
Dijkstra.
- **vocabulaire** ;
- **matrice d'adjacence** ;
- **chaînes et cycles eulériens**.

Les séances utilisent des figures de graphes sans poids. La fonction `grapheSimple` est partagée entre les 3 séances.

**Erreurs** : 6 nouvelles `maths.graphes.*` :
- nombre d'arêtes pris égal à la somme des degrés ;
- longueur comptée en sommets ;
- M² calculée coefficient par coefficient ;
- ligne et colonne échangées dans un graphe orienté ;
- eulérien compris comme « chaque sommet une fois » ;
- cas du théorème d'Euler inversés.

**Modification du code de vérification** : l'estimateur de largeur des formules (`src/tutor/validation.ts`) compte
désormais une matrice pour sa ligne la plus longue. Avant, une matrice 4×4 était refusée comme « trop large ». La
capture montre qu'elle tient à 360 px. Un test a été ajouté dans `src/tutor/formats.test.ts`.

**Tests** : `src/tutor/graphes.test.ts` (3 tests) recalcule tout à partir des listes d'arêtes des figures.
- Il recalcule les degrés, les matrices et M².
- Il vérifie que les matrices écrites dans les énoncés sont bien celles des figures.
- Il cherche l'existence des chaînes et cycles eulériens par recherche exhaustive, sans passer par le théorème.

**Résultats** :
- `npm test` : 486 tests, 0 échec ;
- typecheck OK, lint OK ;
- matrice : 74 parcours complets sur 94.

Capture : `docs/apercus/maths-e-graphes-matrice-360px.png`.

## Étape 64 — Phase E : chapitre Barycentres (22 décembre 2026)

Nouveau guide `maths/barycentres`, avec 3 séances, une par sous-chapitre :
- **barycentre de n points pondérés** ;
- **réduction de sommes pondérées** ;
- **lignes de niveau**.

Les séances « objet géométrique » ont une figure : un triangle avec G, un segment pondéré, et le cercle et la droite
de l'exemple du cours.

**Erreurs** : 6 nouvelles `maths.barycentres.*` :
- G placé du côté du plus petit coefficient ;
- division par le nombre de points ;
- facteur α + β + γ oublié ;
- somme de coefficients nulle prise pour un vecteur nul ;
- nature de la ligne de niveau confondue ;
- rayon pris égal à MI².

**Tests** : `src/tutor/barycentres.test.ts` (3 tests).
- Les identités (réduction, Leibniz, MA² ± MB², →MA·→MB, associativité) sont vérifiées numériquement sur des points
  tirés au hasard.
- Les coordonnées, normes, rayons et distances sont recalculés.
- Chaque motif d'erreur est reconnu et diffère de la bonne réponse.

**Résultats** :
- `npm test` : 489 tests, 0 échec ;
- typecheck OK, lint OK ;
- matrice : 77 parcours complets sur 94.

Capture : `docs/apercus/maths-e-barycentres-lignes-niveau-360px.png`.

## Étape 65 — Phase E : chapitre Similitudes planes (22 décembre 2026)

Nouveau guide `maths/similitudes`, avec 3 séances, une par sous-chapitre, et une figure par séance :
- **isométries du plan** : deux réflexions d'axes sécants ;
- **similitudes directes et indirectes** : triangle et son image par z′ = 2iz ;
- **écriture complexe et analytique** : centre, point et image.

**Erreurs** : 5 nouvelles `maths.similitudes.*` :
- angle ou distance non doublés pour deux réflexions ;
- déplacement et antidéplacement confondus ;
- aire multipliée par k au lieu de k² ;
- centre calculé par b/(a − 1) ;
- coefficient a calculé à l'envers.

L'erreur du catalogue `maths.similitudes.angle-indirecte` est réutilisée. Elle n'avait jusqu'ici ni détection ni
tâche de preuve ; elle en a désormais.

**Tests** : `src/tutor/similitudes.test.ts` (3 tests) fait tous les calculs en nombres complexes :
- composées de réflexions vérifiées sur un point ;
- aires par la formule du lacet ;
- centres comme points fixes ;
- coefficients et écritures analytiques recalculés.

**Résultats** :
- `npm test` : 492 tests, 0 échec ;
- typecheck OK, lint OK ;
- matrice : 80 parcours complets sur 94.

Capture : `docs/apercus/maths-e-similitudes-isometries-360px.png`.

## Étape 66 — Phase E : chapitre Coniques (22 décembre 2026)

5 séances dans le guide `maths/coniques` (objectifs o1 à o5). Le pilote M1-4 couvre les éléments caractéristiques.
- **foyer, directrice, excentricité** ;
- **définition bifocale** ;
- **équations réduites** : complétion des carrés ;
- **tangente** ;
- **représentation paramétrique**.

**Cours partiels** : le cours `maths-coniques` ne traite ni la tangente ni le paramétrage. Les explications de ces
deux séances portent le contenu, et leur en-tête le signale. Elles sont ajoutées à la liste de relecture.

**Erreurs** : 10 nouvelles `maths.coniques.*`, deux par séance.

**Modification de tests existants** : trois tests prenaient la tangente comme exemple de sous-chapitre « absent ».
Elle est désormais « sans-cours » : une séance, pas de cours. Les contrôles sont conservés autrement :
- une clé sans contenu reste « absent » ;
- un sous-chapitre sans exercice (`physique/mesures/unites-si`) reste signalé non évaluable ;
- un sous-chapitre sans erreur documentée renvoie une liste vide.

**Tests** : `src/tutor/coniques.test.ts` (5 tests).
- Les points des figures et des énoncés sont vérifiés sur leurs équations.
- La définition MF = e × MH et la somme MF + MF′ = 2a sont vérifiées sur des points des courbes.
- Les points d'hyperbole cités sont reconstruits.
- Les complétions de carrés sont comparées en plusieurs points.
- Les pentes des tangentes sont comparées à la dérivation implicite, et le contact est vérifié.
- Les points paramétrés sont recalculés.

**Résultats** :
- `npm test` : 491 tests, 0 échec ;
- typecheck OK, lint OK (un avertissement ancien) ;
- matrice : 85 parcours complets sur 94.

Capture : `docs/apercus/maths-e-coniques-parametrique-360px.png`.

## Étape 67 — Phase E : Géométrie de l'espace et Isométries de l'espace, fin de la phase E (22 décembre 2026)

**Géométrie de l'espace** : 5 séances dans le nouveau guide `maths/geometrie-espace` (o1 à o5).
- orientation (cours partiel : le cours ne fait qu'évoquer le repère direct) ;
- produit vectoriel ;
- produit mixte ;
- distances ;
- aires et volumes.

10 erreurs `maths.espace.*`.

**Isométries de l'espace** : 4 séances dans le nouveau guide `maths/isometries-espace` (o1 à o4).
- translation ;
- réflexion par rapport à un plan ;
- demi-tour ;
- rotation autour d'un axe.

8 erreurs `maths.isoespace.*`.

**Modification d'un test existant** : `src/tracking/objectives.test.ts` supposait que le chapitre Isométries de l'espace
n'avait aucun objectif. Il en a maintenant 4 ; le test vérifie toujours qu'un chapitre non travaillé reste « non étudié ».

**Tests** : `src/tutor/espace.test.ts` (5 tests) et `src/tutor/isoespace.test.ts` (4 tests).
- Les produits vectoriels et mixtes sont recalculés à partir des points ; l'identité de Lagrange est vérifiée.
- Les distances sont comparées à une projection orthogonale explicite.
- La hauteur du tétraèdre est comparée à la distance au plan.
- Les images par réflexion sont calculées par projection.
- Les composées de réflexions sont calculées point par point (translation, demi-tour, rotation d'angle double).
- Les rotations sont calculées par matrice.

**Résultats** :
- `npm test` : 500 tests, 0 échec ;
- serveur : 98 tests, 0 échec ; typecheck OK ;
- lint OK ;
- matrice : **94 parcours complets sur 94**.

Captures : `docs/apercus/maths-e-espace-produit-mixte-360px.png`, `docs/apercus/maths-e-isoespace-rotation-360px.png`.

Rapport de phase : `docs/maths/mission/RAPPORT-PHASE-E.md`.

## Étape 68 — Phase F : adaptation et progression ; notation des vecteurs (22 décembre 2026)

Phase F de la mission : relier les preuves des séances, les états de maîtrise, les révisions, les remédiations et
l'orientation, dans le SEUL moteur d'orientation (`src/tracking/orientation.ts`). Aucun second moteur.

Ce que l'audit a montré (en jouant de vraies séances avec le moteur de séance) :
- un sous-chapitre maîtrisé grâce aux séances ne recevait jamais de révision : le module de révision n'acceptait que
  les questionnaires et le LAB ; la révision tombait en « contenu manquant » ;
- un élève qui échoue plusieurs jours de suite recevait toujours exactement la même proposition (boucle) ;
- les sous-chapitres sans cours, mais avec une séance guidée, restaient « en attente de contenu ».

Ce qui a été fait :
- **révisions** (`revisions.ts`) : une séance guidée sert aussi de vérification (seules les réponses sans aide
  comptent). La séance entière compte comme une seule situation pour le transfert ;
- **changement de stratégie** (`orientation.ts`, mathématiques seulement) : au 2ᵉ jour d'échec (réponses sans aide),
  « autre approche » : le moyen pas encore essayé passe en premier (cours ou séance guidée). Au 3ᵉ jour, pause :
  « reprendre plus tard », après les nouvelles notions (« passer à une autre partie du programme »). Le sous-chapitre
  n'est jamais retiré et reste accessible. Après 3 jours de pause, il revient avec une autre approche. Paramètres
  provisoires dans `PARAMETRES_REPRISE` ;
- **prérequis** : quand une reprise piétine, un prérequis indispensable non acquis est proposé juste avant. C'est un
  conseil, jamais un verrou ;
- **séances sans cours** (`activites.ts`) : quand aucun cours n'existe, la séance guidée réalise les étapes
  d'exposition (elle explique avant d'interroger). Un cours existant reste toujours proposé en premier ;
- **les huit décisions du professeur** (PARTIE X) : `decisionDe` nomme chaque proposition par sa décision (apprendre,
  consolider un prérequis, reprendre une erreur, approfondir, s'entraîner seul, transfert, réviser, autre partie).

Notation des vecteurs (remarque du porteur du projet : « les vecteurs sont à côté, ils devraient être au-dessus ») :
- dans les séances, « →u » est remplacé par la formule `$\vec{u}$` : 1 057 remplacements dans 15 fichiers. Les
  flèches des limites (« x → 2 ») et les arcs des graphes (« A→B ») ne sont pas touchés ;
- dans les figures, un nom « →u » s'affiche « u » avec une petite flèche au-dessus ;
- les titres, les libellés des difficultés et les diagnostics affichent aussi les formules.

Tests modifiés, avec la raison :
- `orientation.test.ts` : l'orientation de l'espace n'est plus « en attente » (sa séance l'enseigne) ; le contrôle
  « rien n'est inventé » se fait sur une étape sans aucune ressource ;
- `orientationErreurs.test.ts` : deux jours d'échec au lieu de trois (au 3ᵉ, la pause s'applique ; elle est vérifiée
  dans `adaptation.test.ts`) ;
- `revisions.test.ts` : l'ordre des priorités contient « reprendre plus tard ».

Nouveau test : `src/tracking/adaptation.test.ts` (10 tests, avec de vraies séances).

Vérifications : 510 tests, 0 échec ; typecheck OK ; serveur 98 tests, 0 échec, typecheck OK ; lint OK.
Capture : `docs/apercus/maths-f-vecteurs-fleche-dessus-360px.png`.
Rapport : `docs/maths/mission/RAPPORT-PHASE-F.md`.

## Étape 69 — Phase G : le professeur dans les écrans, à 360 px (22 décembre 2026)

Phase G de la mission : montrer à l'élève les décisions du moteur d'orientation (le seul professeur). L'audit des
écrans a montré qu'AUCUN écran ne lisait l'orientation. La page chapitre avait son propre choix des activités, par
objectif. L'accueil de la phase 2 (gardé, non affiché) avait sa « suggestion du jour ».

Ce qui a été fait :
- **couche de lecture** `src/tracking/propositions.ts` : elle traduit les propositions du moteur en titre, type
  d'activité, icône et lien. Elle ne décide rien et garde l'ordre du moteur (testé). Une activité introuvable n'est
  jamais affichée. Elle passe par le suivi, comme `objectives.ts` : les écrans ne lisent jamais un moteur
  (`architecture.test.ts`, une seule entrée ajoutée : l'orientation a ce seul lecteur) ;
- **accueil** (écran affiché) : quand il n'y a rien à reprendre, le rappel discret porte la proposition du jour. On
  y voit la matière, la décision (« Reprendre une erreur »…), le sous-chapitre et la raison. Il n'y a toujours qu'une
  action à la fois. L'accueil de la phase 2, gardé dans le projet, utilise lui aussi la proposition du moteur. Sa
  suggestion de questionnaire ne sert plus que pour les matières sans référentiel (anglais) ;
- **page chapitre** (Progression) : « À faire ensuite » vient du moteur (décision, sous-chapitre, raison,
  activité). Les anciennes recommandations par objectif ne servent plus qu'à défaut. Les prérequis non acquis d'un
  autre chapitre sont un conseil (« sans obligation… tu peux quand même ouvrir tout le chapitre ») ;
- **formules dans les libellés** : les énoncés cités dans les difficultés et les diagnostics affichent les formules
  (vecteurs compris), avec un composant partagé `MathTexteCourt` (`src/math/MathView.tsx`).

Défaut trouvé et corrigé : le moteur numérote les parties d'un cours à partir de 1, l'écran à partir de 0. La carte
affichait et ouvrait la partie SUIVANTE du cours. La partie est maintenant retrouvée par son titre (testé sur tout le
référentiel).

Tests : `src/tracking/propositions.test.ts` (7 tests). `src/architecture.test.ts` : l'orientation a désormais un
lecteur autorisé, `tracking/propositions.ts`.

Vérifications : 517 tests, 0 échec ; typecheck OK ; serveur 98 tests, 0 échec ; lint : aucune erreur. Il reste des
avertissements du même type que ceux déjà présents dans ces écrans.
Captures 360 px : `docs/apercus/maths-g-accueil-proposition-360px.png`,
`docs/apercus/maths-g-chapitre-a-faire-ensuite-360px.png`, `docs/apercus/maths-g-chapitre-vecteurs-prerequis-360px.png`.
Rapport : `docs/maths/mission/RAPPORT-PHASE-G.md`.

## Étape 70 — Phase H : audit final du professeur de mathématiques (22 décembre 2026)

Audit de bout en bout, de la réponse de l'élève jusqu'à la recommandation affichée. Rapport honnête :
`docs/maths/mission/RAPPORT-PHASE-H.md`.

Vérifié réellement :
- un parcours au toucher dans l'application : séance jouée, réponses enregistrées, même proposition sur l'accueil et
  sur la page chapitre ;
- des tests de bout en bout avec le vrai moteur de séance (`src/tracking/auditFinal.test.ts`, 10 tests) :
  - chaîne complète ;
  - cohérence de l'accueil et des 17 pages chapitre sur 4 journaux ;
  - les 94 parcours (une séance valide, ouverte librement ; le moteur y conduit par la chaîne des prérequis) ;
  - R1, R4 et R11 ;
  - historique ;
  - doublons ;
  - notation des vecteurs ;
- 24 écrans sur deux téléphones Android émulés dans le navigateur (320 et 360 px), toutes sections dépliées.

Défauts trouvés et corrigés :
- **doublons visuels** : 72 énoncés partagés par une question et sa variante. Le libellé affiché porte maintenant le
  titre de la situation ou « version n » (`libelleDistinct`, `libelleAffiche`, `libellesDesReponses` dans
  `src/tracking/objectives.ts`). Journal non réécrit ;
- **formules en code brut** :
  - détail d'activité ;
  - erreurs récurrentes ;
  - ancien panneau de statistiques ;
  - « À retenir » du diagnostic d'objectif.

  Les corrections : la ligne `ERow` rend les formules ; `texteEnClair` les lit pour TalkBack ; `frenchTypo` ne touche
  plus l'intérieur des `$…$` ;
- **« Quoi faire ensuite » par objectif** : il était calculé hors du moteur ; il montre désormais les propositions du
  moteur unique ;
- **débordement à 320 px** : halo de l'animation d'ouverture ; ligne « Matière › Chapitre · Modifier » ;
- **notation des vecteurs** dans le catalogue des erreurs des séances (90 occurrences de « →u ») ;
- **clés d'affichage** en double pour deux propositions du même sous-chapitre ;
- **majuscule initiale** des causes d'erreur.

Non vérifié (dit clairement dans le rapport) :
- un vrai téléphone ou émulateur Android natif (pas de virtualisation disponible ici) ;
- TalkBack ;
- la synchronisation serveur de bout en bout.

Vérifications : 528 tests, 0 échec ; typecheck OK ; serveur 98 tests, 0 échec, typecheck OK ; lint sans erreur.
Captures : `docs/apercus/maths-h-*.png`.

## Étape 71 — Phase I : consolidation du parcours de mathématiques (22 décembre 2026)

Consolidation ciblée avant de considérer le parcours Mathématiques Terminale C comme techniquement prêt. Rapport :
`docs/maths/mission/RAPPORT-PHASE-I.md`. Ne concerne que les mathématiques : les autres matières n'ont pas reçu
l'adaptation mathématique.

Corrigé :
- **objectifs sans séance** (Complexes o1 et o2, Dérivation o1 et o2) : ce sont des objectifs de synthèse, reliés par
  `travailleDans` à leurs objectifs du même chapitre ; leur état en découle. Aucune séance ajoutée.
  Suites o4 (rédaction d'une récurrence) : `horsApplication`, « se vérifie sur papier », hors du décompte du chapitre,
  jamais maîtrisée par l'application (principe validé) ;
- **Suites o2** (somme de termes) n'avait aucune question de compréhension dans le parcours : ajout de `q-termes` et
  `v-termes` (« combien de termes ? ») dans la séance existante. Les 17 chapitres peuvent désormais être maîtrisés ;
- **remédiation** : chaque conseil porte son fondement (« erreur confirmée », « difficulté probable », « point encore
  incertain », « difficulté ») ; une hypothèse sur une notion déjà en reprise attend au lieu d'ouvrir une seconde
  carte ; une hypothèse n'est jamais présentée comme une erreur. Hors reprise, principe de la phase 4 conservé ;
- **prérequis à l'ouverture directe** : carte « Conseil, sans obligation » sur l'écran de séance (au plus 2 notions),
  en lecture seule, jamais bloquante ;
- **vocabulaire** : « maîtrisé(e) » pour les compétences comme pour les objectifs ; « confirmée » réservé aux erreurs ;
- **bornes des intégrales** : la borne supérieure ne touche plus le crochet du signe ∫ (`src/math/layout.ts`) ;
- **cours** : 9 compléments courts dans 7 cours (changement de variable affine, tangente et paramétrage des coniques,
  théorème des accroissements finis, dérivées successives, orientation de l'espace, fonction réciproque, racines
  n-ièmes, suites arithmético-géométriques). Couverture : 79 couverts, 8 par combinaison, 7 partiels, 0 sans cours.

Sauvegarde (lecture seule) : archive du 19 décembre conforme (empreinte, gzip, 2 762 fichiers = manifeste, 14 parties
conformes et réassemblables). Archive du 21 décembre : gzip OK, empreinte ajoutée à côté. **Risque** : le travail de
la mission n'existe que dans le conteneur ; il faut l'autorisation du propriétaire pour un commit ou une archive.

Vérifications : 539 tests, 0 échec (dont `src/tracking/consolidation.test.ts`, 11 tests de bout en bout) ; typecheck
OK ; serveur 98 tests, 0 échec, typecheck OK ; lint : aucune nouvelle erreur (2 erreurs déjà présentes dans
AskPanel). Écrans : 24 écrans à 320 et 360 px sans débordement ni erreur JavaScript, plus les écrans de la phase I.
Captures : `docs/apercus/maths-i-*.png`.

## Étape 72 — Sauvegarde sur GitHub et version de test Android des mathématiques (22 décembre 2026)

Avec l'autorisation explicite du propriétaire (commit, push et version de prévisualisation ; pas de production) :
- branche `maths-terminale-c` créée à partir de `main` (inchangée) et poussée sur GitHub. Elle contient tout le travail
  des étapes 24 à 71, qui n'existait jusque-là que dans l'espace de travail ;
- construction automatique d'une **APK de test** (`.github/workflows/apk-test-maths.yml`), seulement pour cette
  branche : types et tests, puis APK en **mode démonstration** (aucune requête vers un serveur, données enregistrées à
  part sous « mhevora-demo.* », profil fictif), signée avec la clé de test d'Expo, déposée dans une **pré-version de
  test** qui donne le commit exact (`test-maths-822252f`) ;
- vérifié avant l'envoi : 539 tests, typecheck, serveur (98 tests, typecheck) ; version web en mode démonstration
  sur 29 écrans à 320 et 360 px (mathématiques et autres matières : physique, chimie, informatique, philosophie,
  anglais, SVTEEHB, LAB) sans erreur JavaScript, sans débordement, sans aucune requête réseau extérieure ; parcours
  réel au toucher (séance jouée, journal de démonstration, recommandation mise à jour) ;
- vérifié après la construction : l'APK téléchargée contient les changements de la phase I et aucune adresse de serveur.

Non vérifié : installation sur un vrai téléphone (pas d'émulateur Android ici). Le dépôt GitHub est public : la branche
et la pré-version sont visibles par tous.

## Étape 73 — Retours du premier test du propriétaire sur téléphone (22 décembre 2026)

Retours dits à voix haute pendant le test (séances Diophantiennes, Espaces vectoriels, Familles libres, Croissances
comparées), et réponses :
- **page d'ouverture** de chaque séance (les 94) : objectifs numérotés un par un, « On commence par les bases, puis N
  questions », bouton « Démarrer la séance », puis en bas le conseil de prérequis (toujours sans obligation). Une séance
  reprise s'ouvre directement là où l'élève s'était arrêté. Les objectifs viennent du nouveau champ `objectifs`, sinon
  des titres des explications (`src/tutor/objectifsSeance.ts`) ;
- **ne jamais demander avant d'enseigner** : test automatique sur les 94 séances (un théorème nommé dans une question
  doit avoir été nommé avant dans la séance). Défaut réel corrigé : Diophantiennes demandait Gauss avant de le rappeler ;
  plus « bijection » (réciproque) et « linéariser » (Moivre-Euler) nommés avant d'être demandés ;
- **pourquoi cette réponse est fausse** : nouveau champ `pourquoiFaux` (par réponse fausse), dit tout de suite après
  « Ce n'est pas la réponse attendue », sans donner la bonne réponse (la correction reste après l'analyse, principe
  conservé). Vérifié par la validation (motif faux, formules, longueur) ;
- **séances pilotes réécrites** : Diophantiennes (plan en 3 étapes ; étape 1 avec le pourquoi ; étape 2 avec les
  astuces « à vue », « remonter Euclide », « si c n'est pas 1 » ; étape 3 geste par geste avec le pourquoi et le
  rappel de Gauss, et une version « plus simplement ») ; Familles libres (définition reformulée « si … alors », et
  « Je n'ai pas compris » donne l'idée simple avant le critère de calcul) ; Espace vectoriel (« Je n'ai pas compris »
  part des vecteurs du plan) ; Croissances comparées (ln x / x : pourquoi la limite est 0, avec des valeurs) ;
  `pourquoiFaux` écrit pour 13 questions.

Reste à faire (après validation du modèle par le propriétaire) : la même réécriture et les « pourquoi » pour les autres
séances. Tests : 543, typecheck, lint des fichiers touchés ; captures web 360 px de la page d'ouverture.

## Étape 74 — Réécriture des 94 séances de mathématiques (22 décembre 2026)

Demande du propriétaire : « rendre n'importe quoi explicite, simple et propre, faire des transitions directes vers les
notions à apprendre, améliorer les exemples », pour tous les chapitres et sous-chapitres.

Fait, sur les 17 chapitres (94 séances), en gardant le contenu (rien n'a été supprimé, seulement réorganisé) :
- chaque séance a une liste d'objectifs, affichée sur la page d'ouverture ;
- l'explication principale contient TOUT ce que les questions qui la suivent demandent. Quand une question dépendait
  d'une approche secondaire (vue seulement après « Je n'ai pas compris »), cette notion a été remontée dans
  l'explication principale, ou une courte explication a été ajoutée juste avant la question ;
- « Je n'ai pas compris » donne maintenant une version « Plus simplement » (image concrète, idée en une phrase) ;
- exemples réécrits en 3 ou 4 étapes, chaque étape avec son « pourquoi » ;
- `pourquoiFaux` ajouté aux questions à choix : il explique pourquoi la réponse choisie est fausse, sans donner la
  bonne (principe validé : la correction complète vient après le diagnostic) ;
- toutes les figures sont conservées (contrôle automatique du nombre de figures par fichier ; la séance « Chaînes et
  cycles eulériens » en gagne une : le graphe G est maintenant montré à côté de l'explication).

Statut : rédigé par MHÉVORA, à relire par un enseignant. Vérifications : typecheck, 543 tests (0 échec), lint des
94 fichiers, tests serveur (98) et typecheck serveur. Le pilote « nombre dérivé » est resté tel quel.

## Étape 75 — Retours du deuxième test sur téléphone : guider pas à pas après une erreur (23 décembre 2026)

Retours du propriétaire, sur la séance « Le nombre i » puis « Conjugué » : les phrases de diagnostic ne servaient à
rien ; après une erreur, on doit d'abord clarifier le point du cours, puis reprendre la méthode avec l'élève, une étape
à la fois, chaque étape avec son pourquoi, et le laisser arriver lui-même au résultat. Ces règles valent pour toutes
les matières : elles sont écrites dans `docs/PRINCIPES-PEDAGOGIQUES.md`.

Moteur (toutes les séances) :
- après une réponse fausse, l'écran ne montre plus que « Ce n'est pas la réponse attendue » et le pourquoi ; les
  commentaires de diagnostic (« cette réponse peut avoir une cause précise… », « piste possible… », « je ne reconnais
  pas cette erreur… », « je vérifie avec une question courte… ») ne sont plus affichés (le suivi interne est gardé) ;
- avant la première question qui suit une erreur, l'explication principale de la notion est remontrée (« Rappel du
  cours ») ;
- erreur non reconnue : question de raisonnement, puis étapes de guidage (`accompagnement.guidage`), chacune expliquée
  tout de suite (avec le pourquoi de la réponse choisie si elle est fausse), puis la question du départ est reposée ;
  la correction complète ne vient que si l'élève se trompe encore ;
- nouveau champ `indice` : indice affiché d'office sous une question de transition.

Contenu : séance « Le nombre i » (étapes guidées pour $i^4$, $i^5$ et $x^2 = -4$, pourquoi des étapes, indice pour
$x^2 = -4$, « le repère, c'est le $i$ ») ; séance « Conjugué » ($z$ et $z'$ définis avant les règles, calcul de
$z + \bar z$ détaillé). Vérifications : typecheck, 543 tests, lint, tests serveur (98).

Le propriétaire autorise maintenant les autres matières, en priorité la physique et la chimie.

## Étape 76 — Physique : séances des 43 sous-chapitres (23 décembre 2026)

Mandat : « je t'autorise à aller faire physique. Chimie et toutes les autres matières. Mais tes priorités vont rester
physique, chimie », puis « continue sans moi ».

Fait : une séance guidée par sous-chapitre de physique, soit 43 séances (mesures 5, champs 3, Newton 5,
applications 3, oscillateurs 4, RC/RL 2, oscillations électriques 3, électronique 4, ondes 5, lumière 3,
nucléaire 6). Elles utilisent le moteur unique de séance et les principes pédagogiques
(`docs/PRINCIPES-PEDAGOGIQUES.md`) :
- l'ancien concept est rappelé, puis une transition mène à la notion nouvelle ;
- les exemples sont simples ;
- chaque réponse fausse a son « pourquoi » ;
- après une erreur, un rappel, puis des étapes guidées, puis une reprise ;
- les questions de transition ont un indice ;
- des classements à étiquettes sont utilisés quand c'est adapté.

Chaque séance déclare deux erreurs fréquentes. Leurs textes sont dans `erreursTextesPhysique.ts` et le catalogue les
inclut. Le périmètre est inchangé : 43 sous-chapitres. Tout le contenu reste « rédigé par MHÉVORA, à relire par un
enseignant » (`review: 'pending'`).

Test modifié : le test d'orientation « prérequis non vérifiable » utilisait le noyau et la radioprotection. Ces
sous-chapitres ont maintenant une séance, donc ils deviennent vérifiables. Le test utilise désormais Merise
(informatique : système d'information, MCD, MLD), qui n'a encore que son cours.

Vérifications : typecheck, 543 tests, lint, tests serveur.

## Étape 77 — Chimie : séances des 40 sous-chapitres (24 décembre 2026)

Mandat : « On fait les vidéos demain pour les autres matière continue sans moi. »

Les 40 sous-chapitres validés de chimie ont maintenant chacun une séance du professeur adaptatif (`src/content/seances/chimie-*.ts`,
liste `SEANCES_CHIMIE`). Le périmètre n'a pas changé. Les séances suivent les principes pédagogiques : rappel de l'ancienne
notion, exemple très simple, explication avant toute question, raison de chaque réponse fausse, et deux erreurs
fréquentes par séance avec leur fiche (`erreursTextesChimie.ts`).

Les chapitres couverts sont la stéréochimie (7), les alcools (5), les acides carboxyliques et dérivés (6), les amines (3), les acides
α-aminés (4), le pH et l'eau (3), les couples acide-base (5), les dosages acido-basiques (4) et la cinétique (3).

Tout le contenu reste provisoire : « Rédigé par MHÉVORA, à relire par un enseignant » (`review: 'pending'`).

Changement du moteur (une ligne) : l'étape « Vérifier sa compréhension » accepte maintenant une séance, en plus des
questionnaires et des cartes (`src/content/parcours/etapes.ts`). Sans cela, dans les sous-chapitres expérimentaux
(titrage, unités…), une séance capable d'évaluer la compréhension n'était jamais proposée. L'orientation renvoyait
alors une étape vide.

Tests adaptés, sans affaiblir ce qu'ils vérifient :
- l'orientation (« quatre situations » et titrage), la révision (activités qui prouvent, transfert), les
  sous-chapitres (indicateurs colorés) et les difficultés (complexes). Ces tests supposaient que la chimie n'avait
  aucune séance, ou qu'une séance ne servait pas à vérifier ;
- une séance évaluée compte désormais comme une activité qui prouve ;
- le transfert de l'équivalence devient vérifiable, puisque la séance est une situation nouvelle ;
- les tests de prérequis non vérifiables utilisent Merise (informatique). Ils devront encore changer quand
  l'informatique aura ses séances.

Vérifications : typecheck, 543 tests, lint, tests serveur (98), crash de toutes les séances de chimie.

## Étape 78 — Informatique : séances des 25 sous-chapitres (24 décembre 2026)

Mandat : « continue sans moi » (après physique et chimie, les autres matières). Périmètre validé inchangé : 25 sous-chapitres.

- Infrastructure : `seances/informatique.ts`, `erreursTextesInformatique.ts`, `erreursSeancesInformatique.ts`, branchés dans `seances/index.ts`, le catalogue d'erreurs, les correspondances du référentiel et les objectifs (même moteur, même modèle de compétences).
- 25 séances, une par sous-chapitre : Architecture (3), Tableur (3), Réseaux (3), Merise (3), Bases de données (3), Algorithmique (5), Programmation C (5). Chacune suit les principes pédagogiques (rappel de l'ancien concept, exemple très simple, explication avant question, chaque retour dit pourquoi), avec 2 hypothèses d'erreur documentées, sondes, transferts, raisonnement et guidage. Toutes `review: 'pending'` (« Rédigé par MHÉVORA, à relire par un enseignant »).
- Moteur : un « $ » littéral s'écrit désormais `\$` dans les contenus (références de tableur `$A$1`), protégé avant la recherche des formules dans `MathParagraphe`, la lecture vocale et la validation (`src/math/dollar.ts`, test ajouté).
- Tests déplacés, sans affaiblir ce qu'ils vérifient : les exemples « sans aucun contenu » utilisent l'osmose (SVTEEHB) ; le test « prérequis non vérifiable » et la quatrième situation utilisent la conscience (philosophie), Merise ayant maintenant ses séances.
- Vérifications : typecheck, 544 tests, lint des fichiers touchés, serveur 98 tests + typecheck, parcours automatique de chaque séance (réponses justes et fausses) sans blocage.

## Étape 79 — SVTEEHB : séances des 26 sous-chapitres (24 décembre 2026)

Mandat : « continue sans moi » (autres matières). Périmètre validé inchangé : 26 sous-chapitres.

- Infrastructure : `seances/svt.ts`, `erreursTextesSvt.ts`, `erreursSeancesSvt.ts`, branchés dans `seances/index.ts`, le catalogue d'erreurs, les correspondances du référentiel (`tachesDesSeances(SEANCES_SVT)`) et les objectifs (descriptions des 7 chapitres). Même moteur, même modèle de compétences.
- 26 séances, une par sous-chapitre : Échanges cellulaires (5), Génétique (4), Neurophysiologie (4), Immunologie (6), Glycémie et reproduction (2), Géologie et risques (3), Biotechnologies (2). Chacune suit les principes pédagogiques (rappel de l'ancien concept, exemple très simple et souvent camerounais, explication avant question, chaque retour dit pourquoi), avec 2 hypothèses d'erreur documentées, sondes, transferts, raisonnement et guidage. Toutes `review: 'pending'` (« Rédigé par MHÉVORA, à relire par un enseignant »).
- Le contenu reste celui des cours existants ; la séance « allergies » décrit la sensibilisation sans nommer de molécules absentes du cours (limite indiquée dans la séance).
- Tests déplacés, sans affaiblir ce qu'ils vérifient : les exemples « sans aucun contenu » (aucune erreur documentée, aucun exercice) utilisent désormais `philosophie/politique/justice`, la SVTEEHB ayant ses séances.
- Outillage : le script de vérification local s'arrête désormais en cas d'échec d'un test (un commit intermédiaire avait été fait avec un paragraphe trop long, corrigé au commit suivant).
- Vérifications : typecheck, 544 tests, lint des fichiers touchés, serveur 98 tests + typecheck, parcours automatique de chaque séance (réponses justes et fausses) sans blocage.

## Étape 80 — Méthodes en tableau et sens avant la formule (24 décembre 2026)

Demande : « bien détailler les méthodes dans le cours, étape par étape, de manière explicite, avec un mot simple, et rajouter le tableau comme exemple ; à chaque fois qu'on travaille, on manipule le tableau… partout où une manipulation, une règle ou une loi peut se voir en tableau, privilégier cette manière ». Et pour les probabilités : définir d'abord ce que la notion veut dire (« sur 4 filles, 3 font du sport »), la compréhension est prioritaire.

- Moteur : type `Tableau` (`src/math/tableau.ts` ; cellule « **x** » mise en valeur, « ? » à trouver), composant `TableauView` (défilement horizontal à 360 px, description lue par les lecteurs d'écran). Nouveau bloc de cours `table` ; champ `tableau` dans les approches, exemples, énoncés partagés et questions des séances ; contrôlé par la validation.
- Dijkstra : `src/math/dijkstraTableau.ts` CALCULE le tableau à partir des arêtes de la figure (aucune case recopiée à la main). Cours : problème, définition de « distance provisoire / sommet fixé », méthode en 7 étapes en mots simples, avertissement, exemple pas à pas et le tableau rempli (testé contre le calcul). Séance : la méthode est expliquée en tableau, l'exécution complète est montrée en tableau, et les questions donnent le tableau avec la case « ? » à calculer.
- Probabilités : le cours dit d'abord ce qu'est une probabilité (« combien de fois sur combien »), puis construit la probabilité conditionnelle sur le tableau à double entrée du lycée (3 filles sur 4) avant le nom, le symbole et la formule. La séance commence par le même rappel et le même tableau ; ses énoncés partagés ont leur tableau ; la question « formule » vient après les questions de sens.
- Les deux nouvelles notes « attention » sont examinées (erreurs déjà au catalogue, pas de doublon).
- Étendu à d'autres méthodes : échiquier de croisement en SVTEEHB (cours : méthode en 5 étapes + échiquier F1 × F1 et croisement-test ; séance : l'élève remplit l'échiquier) ; tableau de variation en dérivation (cours : méthode en 6 étapes + deux tableaux ; séance : tableau dans l'explication principale, case « ? » pour le maximum).
- Puis : loi et espérance d'une variable aléatoire en tableau (cours : méthode en 5 étapes ; séance : loi, ligne pᵢ × xᵢ, cases « ? ») ; tableau d'avancement pour le rendement d'une estérification (chimie) ; tableaux de suivi en informatique (boucle Pour, TantQue, maximum, tri par insertion colonne par colonne).
- Le tableau figure toujours dans la PREMIÈRE façon d'expliquer (celle que tout élève voit), pas seulement après « Je n'ai pas compris ». Colonnes à la largeur de leur contenu, élargies pour remplir l'écran ; défilement horizontal (avec barre visible) seulement si le tableau est trop large. Vérifié à l'écran (navigateur, gabarit Pixel 7) : Dijkstra, probabilités, échiquier, tableaux de variation.
- Vérifications : typecheck, 547 tests, lint des fichiers touchés, parcours automatique des deux séances.

## Points d'attention

- **Les PDF collectés n'existent que sur le serveur de travail cloud.** Ce serveur peut être effacé à la fin d'une session. La seule copie durable est le **zip de consultation** gardé sur le PC du propriétaire. Héberger le serveur durablement est un prérequis avant d'aller plus loin.
- La recherche automatique ignore encore les épreuves intitulées « Évaluation N°1 » au lieu de « Séquence 1 ». Elles ont été récupérées à la main pendant le complément. À corriger avant la S2, si le propriétaire est d'accord.
- Aucune épreuve officielle (MINESEC, Office du Bac) n'a pu être récupérée : leurs sites étaient en panne pendant toute la collecte.

## Prochaines étapes possibles (rien n'est lancé sans accord)

1. Collecte de la **S2** de Terminale C, avec la même méthode : collecte, audit, complément, consultation, validation.
2. ~~Corriger la reconnaissance des titres « Évaluation N°1 » avant la S2.~~ Fait (étape 13).
3. Héberger le serveur de façon durable, pour ne pas dépendre du serveur de travail temporaire.
4. Moteur pédagogique, étape 3 : la **phase D du plan** (catalogue des erreurs fréquentes) est faite à l'étape 32,
   en attente d'examen. Elle n'était pas faite au moment de l'étape 31. Le travail livré sous le nom « phase D » (étape 31) correspond à la phase E du
   plan (orientation). Règle des prérequis non vérifiables validée dans son principe par le porteur du projet.
5. Moteur pédagogique, étape 4 : découpage validé. **Phase 4.0** (consolidation de l'architecture) faite à l'étape 33,
   validée. Phase 4.1 (état pédagogique central) faite à l'étape 34, validée. Phase 4.2 (erreurs dans les
   priorités) faite à l'étape 35, validée. **Phase 4.3** (révision espacée et vérification de la compréhension) faite
   à l'étape 36, en attente d'examen. La phase 4.4 ne commence qu'après autorisation.
6. Programme de mathématiques : **phase M0** (fondations) faite à l'étape 43. **Pilote 1** (récurrence) fait à
   l'étape 44 : techniquement réalisé, en attente de relecture scientifique humaine. **Pilote 2** (nombre dérivé)
   fait à l'étape 47, **pilote 3** (intégration par parties) à l'étape 48, **pilote 4** (coniques) à l'étape 49, **pilote 5** (Dijkstra) à l'étape 50, **pilote 6** (ajustement affine) à l'étape 51, même statut. La mission du 21 décembre autorise d'enchaîner les pilotes 3 à 6 puis les phases
   E à H sans attendre ; les relectures humaines sont suivies à part (`docs/maths/mission/JOURNAL-MISSION.md`).
