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

## Points d'attention

- **Les PDF collectés n'existent que sur le serveur de travail cloud.** Ce serveur peut être effacé à la fin d'une session. La seule copie durable est le **zip de consultation** gardé sur le PC du propriétaire. Héberger le serveur durablement est un prérequis avant d'aller plus loin.
- La recherche automatique ignore encore les épreuves intitulées « Évaluation N°1 » au lieu de « Séquence 1 ». Elles ont été récupérées à la main pendant le complément. À corriger avant la S2, si le propriétaire est d'accord.
- Aucune épreuve officielle (MINESEC, Office du Bac) n'a pu être récupérée : leurs sites étaient en panne pendant toute la collecte.

## Prochaines étapes possibles (rien n'est lancé sans accord)

1. Collecte de la **S2** de Terminale C, avec la même méthode : collecte, audit, complément, consultation, validation.
2. ~~Corriger la reconnaissance des titres « Évaluation N°1 » avant la S2.~~ Fait (étape 13).
3. Héberger le serveur de façon durable, pour ne pas dépendre du serveur de travail temporaire.
