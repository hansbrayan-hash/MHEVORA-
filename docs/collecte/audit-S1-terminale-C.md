# Audit de la collecte S1 — Terminale C

Audit réalisé le 10/12/2026 22:39:20 (heure de Douala), à partir de la base du serveur et des fichiers réellement présents sur le disque. Aucune collecte lancée pendant l’audit.

**Règle appliquée :** une épreuve n’est comptée comme récupérée que si son fichier PDF est présent sur le serveur, intact (taille identique, signature PDF), avec au moins une page et sans défaut bloquant. Un lien simplement repéré sur un site n’est jamais compté.

**Critère « S1 Terminale C » :** séquence 1 lue dans le document, classe Terminale, série C présente (seule ou avec d’autres : « TLeCD », « TLeACD », « Terminale A, C, D »). Classement automatique : **aucun document n’a encore été validé par un humain** (tous « en attente de validation »).

## 1, 2 et 6. Épreuves par matière

| Matière | S1 Terminale C | dont confirmées par lecture humaine | PDF récupérés et exploitables | Épreuves distinctes (doublons retirés) | dont ajoutées par le complément | Objectif 10 |
|---|---|---|---|---|---|---|
| Mathématiques | 13 | 0 | 13 | 13 |  | atteint |
| Physique | 12 | 0 | 12 | 10 | +2 | atteint |
| Chimie | 15 | 0 | 15 | 14 |  | atteint |
| Informatique | 12 | 0 | 12 | 11 |  | atteint |
| Philosophie | 10 | 1 | 10 | 10 | +2 | atteint |
| Langue française | 12 | 1 | 12 | 11 | +2 | atteint |
| Littérature | 11 | 0 | 11 | 11 |  | atteint |
| Histoire-Géographie | 14 | 0 | 14 | 14 |  | atteint |
| ECM | 12 | 1 | 12 | 11 | +4 | atteint |
| Anglais | 14 | 0 | 14 | 13 |  | atteint |
| **Total** | **125** | **3** | **125** | **118** | **+10** | |

Histoire-Géographie regroupe les épreuves d’histoire et de géographie (une seule matière dans l’application) : 9 d’histoire, 5 de géographie.

**Matières sous 10 épreuves distinctes :** aucune — objectif de 10 atteint partout.

Épreuves confirmées par lecture humaine (classement automatique incomplet, comptées) :
- #232 PHILOSOPHIE-COLLEGE PRIVE MONGO BETI-EVALUATION 1-2023/2024-TERMINALES CD-Professeur: – SUJETE… — Lu sur le PDF : « EVALUATION N°1 », « CLASSE : TC & TD », année 2023-2024, publiée le 9 oct. 2023.
- #234 LANGUE FRANÇAISE-COLLEGE PRIVE MONGO BETI-EVALUATION 1-2023/2024-TERMINALE CD-Professeur : NOA… — Lu sur le PDF : « EVALUATION N°1 », « Tle C/D », année 2023/2024, publiée le 9 oct. 2023.
- #240 ECM-COLLEGE PRIVE MONGO BETI-EVALUATION 1-2023/2024-TERMINALE ACD-Professeur : Mme DIWONGUI – … — Lu sur le PDF : « EVALUATION N°01 », « ECM TleACD », Mme DIWONGUI. Attention : le PDF indique 2022-2023 alors que le site annonce 2023/2024.

Exploitables mais avec une alerte de qualité à vérifier à la validation :
- #125 CHIMIE-INSTITUT BILINGUE EMAUS-SEQUENCE 1-CLASSE DE TLeCD-OCTOBRE 2026 — Exercice(s) 1 absent(s) alors que l’exercice 3 est présent : pages manquantes ?
- #131 CHIMIE-COLLEGE F.X VOGT-CONTROLE-SEQUENCE 1-TLeCD-29 OCTOBRE 2024 — Exercice(s) 1 absent(s) alors que l’exercice 3 est présent : pages manquantes ?
- #140 INFORMATIQUE-COLLÈGE PRIVE BILINGUE MONTESQUIEU-SEQUENCE 1-TLeCD-OCTOBRE 2025 — Exercice(s) 1 absent(s) alors que l’exercice 3 est présent : pages manquantes ?
- #176 géographie collège vogt  terminale A C D  contrôle seq1-2020 — Page(s) illisible(s) : 4.
- #179 GEOGRAPHIE-COLLEGE MODERNE BILINGUE ST FOCH-SEQUENCE 1-OCTOBRE 2025-TLeACD-Examinateur : MME N… — Reconnaissance peu sûre (confiance 41 %) : scan flou ou manuscrit, texte à vérifier. ; Page(s) illisible(s) : 3.
- #181 ANGLAIS-GROUPE SCHOOLEXAMS.FR-SEQUENCE N°1-TERMINALES  ACD-2023/2024-EXAMINATION : Mrs SANDRA, — Reconnaissance peu sûre (confiance 0 %) : scan flou ou manuscrit, texte à vérifier. ; Page(s) illisible(s) : 4.
- #216 CHIMIE THEORIQUE-COLLEGE PRIVÉ BILINGUE LAROUSSE-TLeCD-SEQUENCE 1-OCTOBRE 2024 — Exercice(s) 1 absent(s) alors que l’exercice 3 est présent : pages manquantes ?
- #224 (ANGLAIS+CORRIGÉ)-COLLEGE MONGO BETI-2022/2023-SEQUENCE 1-CLASSE DE TLeACD — Page(s) illisible(s) : 4.
- #227 (ANGLAIS+CORRIGÉ)-COLLEGE MONGO BETI-2024/2025-SEQUENCE 1-CLASSE DE TLeACD — Page(s) illisible(s) : 4.
- #231 PHYSIQUE-COLLEGE PRIVE LAÏC MONGO BETI-TERMINALE C-SEQUENCE N°1-ANNEE SCOLAIRE 2022-2023-PROFE… — Exercice(s) 2 absent(s) alors que l’exercice 3 est présent : pages manquantes ?
- #239 PHYSIQUE-COLLEGE PRIVE LES PHARAONS-SEQUENCE N°1-CLASSE DE Tle C,D-ANNEE SCOLAIRE 2022-2023-Ex… — Exercice(s) 1 absent(s) alors que l’exercice 3 est présent : pages manquantes ?

## Complément ciblé du 10 décembre 2026

Recherche limitée aux matières en manque (Physique, Philosophie, Langue française, ECM), sur des pages repérées une à une et absentes de la base. Sources officielles d’abord : le site du MINESEC affiche toujours une erreur PHP et un script de « cloaking » (site probablement compromis) ; celui de l’Office du Bac (obc.cm) est injoignable. Aucune épreuve officielle n’a donc pu être récupérée. Toutes les nouvelles épreuves viennent de **sujetexa.com, site tiers non officiel** ; **droits de réutilisation non vérifiés**.

| # | Matière | Épreuve | Lecture du PDF | Verdict |
|---|---|---|---|---|
| 231 | Physique | PHYSIQUE-COLLEGE PRIVE LAÏC MONGO BETI-TERMINALE C-SEQUENCE N°1-ANNEE SCOL… | 3 p., PDF valide ; séq. 1, classe Tle, séries C | comptée |
| 232 | Philosophie | PHILOSOPHIE-COLLEGE PRIVE MONGO BETI-EVALUATION 1-2023/2024-TERMINALES CD-… | 1 p., PDF valide ; séq. ?, classe ?, séries CD | comptée (confirmée par lecture) |
| 233 | Philosophie | PHILOSOPHIE-COLLÈGE VOGT-TERMINALES C/D/TI-ANNÉE SCOLAIRE 2021-2022-CONTRO… | 1 p., PDF valide ; séq. 1, classe Tle, séries CDTI | comptée |
| 234 | Langue française | LANGUE FRANÇAISE-COLLEGE PRIVE MONGO BETI-EVALUATION 1-2023/2024-TERMINALE… | 2 p., PDF valide ; séq. ?, classe Tle, séries CD | comptée (confirmée par lecture) |
| 235 | Langue française | LANGUE FRANÇAISE-COLLÈGE PRIVÉ MONGO BETI-ÉVALUATION N°1-TERMINALE C/D-ANN… | 1 p., PDF valide ; séq. 1, classe Tle, séries CD | comptée |
| 236 | ECM | ECM-COLLEGE PRIVE LAÏC MONGO BETI-TERMINALE A,C,D-SEQUENCE N°1-ANNEE SCOLA… | 2 p., PDF valide ; séq. 1, classe Tle, séries ACD | comptée |
| 237 | ECM | ECM-COLLEGE PRIVE LES PHARAONS-SEQUENCE N°1-CLASSE DE TLe ACD-ANNEE SCOLAI… | 2 p., PDF valide ; séq. 1, classe ?, séries ACD | non comptée (séquence douteuse) |
| 238 | ECM | ECM-COLLÈGE PRIVE MONTESQUIEU-2023/2024-SEQUENCE N°1-TLeACD | 2 p., PDF valide ; séq. 1, classe Tle, séries ACD | comptée |
| 239 | Physique | PHYSIQUE-COLLEGE PRIVE LES PHARAONS-SEQUENCE N°1-CLASSE DE Tle C,D-ANNEE S… | 1 p., PDF valide ; séq. 1, classe Tle, séries CD | comptée |
| 240 | ECM | ECM-COLLEGE PRIVE MONGO BETI-EVALUATION 1-2023/2024-TERMINALE ACD-Professe… | 2 p., PDF valide ; séq. ?, classe Tle, séries ACD | comptée (confirmée par lecture) |
| 241 | ECM | ECM-COLLÈGE PRIVÉ MONGO BETI-ÉVALUATION N°1-TERMINALE A/C/D-ANNÉE SCOLAIRE… | 2 p., PDF valide ; séq. 1, classe Tle, séries ACD | comptée |

Pages candidates non visitées, car l’objectif était atteint : ECM Collège Larousse, Terminale A/C/D, évaluation n°1, 2021-2022.

## 3. Doublons

- **Doublons exacts (même fichier, octet pour octet)** : un fichier identique n’est stocké qu’une fois. 0 épreuve(s) S1 ont été trouvées à plusieurs adresses :
- **Quasi-doublons (contenu presque identique, fichier différent)** : 0
- **Même sujet en plusieurs exemplaires (scans différents ou sujet réutilisé)** : 6 groupe(s), repérés par l’empreinte de texte du serveur puis vérifiés en comparant le texte dans l’ordre. Un seul exemplaire par groupe est compté ; les autres restent en base (rien n’est supprimé), à trancher à la validation.
  - #196, #197, #198 — Physique : mêmes questions (gravitation, loi de Coulomb, vrai/faux, condensateur). #198 vient du collège Père Monti (oct. 2024), #196 et #197 de Mongo Beti (oct. 2025) : même sujet réutilisé. Texte identique à 86–95 %.
  - #155, #156 — Langue française Montesquieu : deux scans du même sujet (Iphigénie). 91 %.
  - #189, #190 — Anglais Mongo Beti : deux scans du même sujet. 88–90 %.
  - #123, #126 — Chimie La Prévoyance : même sujet publié deux fois (« octobre 2026 » et « 2025/2026 »). 95 %.
  - #139, #229 — Informatique Larousse : #229 est le sujet seul, #139 le même sujet avec son corrigé (on garde #139).
  - #203, #208 — ECM : même sujet chez MCD d’Eloundem II et Montesquieu (oct. 2024). 87 %.
- Ressemblances partielles examinées et jugées NON doublons (un texte ou un document d’appui commun, mais des questions différentes) : #124/#129 (Chimie), #145/#148 (Philosophie), #207/#208 (ECM).
- Les épreuves ajoutées par le complément (#231 et suivantes) ont toutes été comparées aux épreuves existantes : aucune ressemblance au-delà de 20 %.

## 4. Classe ou série incertaine

Lecture humaine des cas restants :
- **Pas Terminale C, à juste titre écartés** : #91 (TLe CG, technique), #110 (TLe IH, technique), #111 (TLe F et MVT, technique), #192 (T F8A, technique), #211 (« PACD » = Première A, C, D).
- **Probablement Terminale C mais non comptée** : #133 Informatique « TERMINALE CD » (classe non lue). Sans effet : l’Informatique dépasse déjà 10.
- **Vraiment incertain** : #222 Histoire « Tles » sans série.
- **Comptée avec réserve** : #181 Anglais, scan très flou.

9 document(s) de séquence 1, dans une des 10 matières, dont la classe ou la série n’est pas établie avec certitude. Ils ne sont **pas** comptés dans le tableau ci-dessus, sauf mention « comptée ».

| # | Matière | Titre | Classe | Séries | Motif |
|---|---|---|---|---|---|
| 237 | ECM | ECM-COLLEGE PRIVE LES PHARAONS-SEQUENCE N°1-CLASSE DE TLe ACD-ANNEE S… | ? | ACD | Le titre du site dit « séquence N°1 », mais le PDF dit « Évaluation de la première mensualité » (Terminales ACD, 2022/2023) : une mensualité n’est pas forcément la séquence 1. |
| 91 | Mathématiques | MATHEMATIQUES GENERALES-LYCEE TECHNIQUE DE MEIGANGA-TLeCG-2026/2027-S… | ? | ? | classe non lue ; série non lue |
| 110 | Mathématiques | MATHEMATIQUES-COLLEGE PRIVE LAIC BILINGUE MEUKOUONTCHOU-SEQUENCE 1-TL… | Tle | ? | série non lue |
| 111 | Mathématiques | MATHEMATIQUES-COLLEGE PRIVÉ LAÏC «LE PENTAGONE»-SEQUENCE 1-TLeF et MV… | Tle | ? | série non lue |
| 133 | Informatique | INFORMATIQUE-GROUPE SCHOOLEXAMS.FR-SEQUENCE N°1-TERMINALE CD-2023/202… | ? | CD | classe non lue |
| 181 | Anglais | ANGLAIS-GROUPE SCHOOLEXAMS.FR-SEQUENCE N°1-TERMINALES  ACD-2023/2024-… | Tle | ACD | classe lue dans le texte seulement (confiance 0.6) (comptée) |
| 192 | Physique | SCIENCES PHYSIQUES-COLLEGE POLYVALENT ASSOMPTION-SEQUENCE 1-CLASSE DE… | Tle | ? | série non lue |
| 211 | ECM | ECM-COLLEGE LA PREVOYANCE-SEQUENCE 1-CLASSE DE PACD-OCTOBRE 2026 | ? | ACD | classe non lue |
| 222 | Histoire-Géographie | HISTOIRE-LYCEE BIL DE SOMBO-ANNEE SCOLAIRE 2021-2022-CLASSE Tles-SEQU… | ? | ? | classe non lue ; série non lue |

## 5. Sources et liens

| Site | Épreuves S1 Terminale C | Statut du site | Droits |
|---|---|---|---|
| sujetexa.com | 125 | site tiers (non officiel) | unknown |

Aucune épreuve S1 ne provient d’un site officiel : les sites du MINESEC et de l’Office du Bac étaient en panne ou injoignables pendant la collecte.

### Mathématiques (13)

- **#9** MATHEMATIQUES-LYCEE BILINGUE DE DSCHANG-TERMINALE C-Evaluation Séquentielle N°1-annee scolaire 2022-2023-Prop…
  - Fichier : https://sujetexa.com/wp-content/uploads/2022/11/TC-2022_1-seq.pdf — PDF récupéré, 3 p., 948 Ko
  - Page d’origine : https://sujetexa.com/index.php/2022/11/13/mathematiques-lycee-bilingue-de-dschang-terminale-c-evaluation-sequentielle-n1-annee-scolaire-2022-2023-proposee-par-jean-bonheur-tchouafa-pleg-maths/
  - Séries : C · Année : 2022-2023 · Corrigé : non · Collecté le 2026-12-08
- **#59** MATHS-INSTITUT ZANG MEBENGA-TERMINALE C-proposé par M.BISSONO:2021
  - Fichier : https://sujetexa.com/wp-content/uploads/2020/11/coll_zang_mebenga_m_seq1_TC.pdf — PDF récupéré, 2 p., 233 Ko
  - Page d’origine : https://sujetexa.com/index.php/2020/11/27/maths-institut-zang-mebenga-terminale-c-propose-par-m-bissono2021/
  - Séries : C · Année : non lue · Corrigé : oui · Collecté le 2026-12-09
- **#60** MATHS-INSTITUT ZANG MEBENGA-TERMINALE C:2021
  - Fichier : https://sujetexa.com/wp-content/uploads/2020/11/coll_zang_mebenga_maths_seq1_TC-TD.pdf — PDF récupéré, 2 p., 510 Ko
  - Page d’origine : https://sujetexa.com/index.php/2020/11/27/chimie-institut-zang-mebenga-terminale-c2021/
  - Séries : C · Année : 2020-2021 · Corrigé : oui · Collecté le 2026-12-09
- **#65** MATHS-LYCÉE BILINGUE DE DSCHANG-TERMINALE C-EXAMINATEUR.KITIO NANKIA:2021
  - Fichier : https://sujetexa.com/wp-content/uploads/2020/11/Num%C3%A9risation-15-nov.-2020-1.pdf — PDF récupéré, 2 p., 222 Ko
  - Page d’origine : https://sujetexa.com/index.php/2020/11/16/maths-lycee-bilingue-de-dschang-terminale-c-examinateur-kitio-nankia2021/
  - Séries : C · Année : 2020-2021 · Corrigé : oui · Collecté le 2026-12-09
- **#67** MATHS-Complexe Scolaire Adventiste d’Odza-TERMINALE C:2020
  - Fichier : https://sujetexa.com/wp-content/uploads/2020/11/4_5868625295866595777.pdf — PDF récupéré, 2 p., 337 Ko
  - Page d’origine : https://sujetexa.com/index.php/2020/11/13/maths-complexe-scolaire-adventiste-dodza-terminale-c2020/
  - Séries : C · Année : 2019-2020 · Corrigé : non · Collecté le 2026-12-09
- **#72** MATHS-LYCÉE BILINGUE DE DSCHANG-TERMINALE C-Examinateur : M.KITIO NANKIA:2021
  - Fichier : https://sujetexa.com/wp-content/uploads/2020/11/4_5857098595781577020.pdf — PDF récupéré, 2 p., 319 Ko
  - Page d’origine : https://sujetexa.com/index.php/2020/11/10/maths-lycee-bilingue-de-dschang-terminale-c-examinateur-m-kitio-nankia2021/
  - Séries : C · Année : 2020-2021 · Corrigé : oui · Collecté le 2026-12-09
- **#75** MATHS-INSTITUT PRIVÉ ZANG MEBENGA-TERMINALE C:2021
  - Fichier : https://sujetexa.com/wp-content/uploads/2020/11/zang_memenga_physique_TD_maths_2020.pdf — PDF récupéré, 1 p., 156 Ko
  - Page d’origine : https://sujetexa.com/index.php/2020/11/07/maths-institut-prive-zang-mebenga-terminale-c2021/
  - Séries : C · Année : non lue · Corrigé : oui · Collecté le 2026-12-09
- **#87** MATHEMATIQUES-COLLEGE JEAN TABI D’ETOUDI-SEQUENCE 1-CLASSE DE TLeC-OCTOBRE 2026
  - Fichier : https://sujetexa.com/wp-content/uploads/2026/10/DH1_TC_2026.pdf — PDF récupéré, 2 p., 600 Ko
  - Page d’origine : https://sujetexa.com/index.php/2026/10/21/mathematiques-college-jean-tabi-detoud-sequence-1-classe-de-tlec-octobre-2026/
  - Séries : C · Année : 2026-2027 · Corrigé : non · Collecté le 2026-12-09
- **#90** MATHEMATIQUES-COLLEGE LA PREVOYANCE-SEQUENCE 1-CLASSE DE TLeC/D-OCTOBRE 2026
  - Fichier : https://sujetexa.com/wp-content/uploads/2026/10/Math-Tle-CD_DSN%C2%B01_2026-2027.pdf — PDF récupéré, 2 p., 500 Ko
  - Page d’origine : https://sujetexa.com/index.php/2026/10/11/mathematiques-college-la-prevoyance-sequence-1-classe-de-tlec-d-octobre-2026/
  - Séries : C, D · Année : 2026-2027 · Corrigé : oui · Collecté le 2026-12-09
- **#107** MATHEMATIQUES-COLLEGE BILINGUE PASCAL TOHOUA KAMGA-CLASSE DE TLeC-SEQUENCE 1-2025/2026-Proposé Par : Mbei Emm…
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/12/DS-1-MATHS-TLE-C-CBPTK.pdf — PDF récupéré, 2 p., 317 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/12/13/mathematiques-college-bilingue-pascal-tohoua-kamga-classe-de-tlec-sequence-1-2025-2026-propose-par-mbei-emmanuel-1er-le-peintre/
  - Séries : C · Année : 2025-2026 · Corrigé : non · Collecté le 2026-12-10
- **#108** MATHEMATIQUES-COLLEGE ADONAï-SEQUENCE 1-CLASSE DE TLeC-EVALUATION SOMMATIVE N°1-OCTOBRE 2025
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/12/DS1_TC_ADONAI_OCT-25_065445.pdf — PDF récupéré, 2 p., 960 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/12/13/mathematiques-college-adonai-sequence-1-classe-de-tlec-evaluation-sommative-n1-octobre-2025/
  - Séries : C · Année : non lue · Corrigé : oui · Collecté le 2026-12-10
- **#109** MATHEMATIQUES-COLLEGE ADONAï-SEQUENCE 1-CLASSE DE TLeC-DEVOIR DE CLASSE N°1-SEPTEMBRE 2025
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/12/DC_1_TC_24-SEPT-25_ADONAI_113847.pdf — PDF récupéré, 1 p., 958 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/12/13/mathematiques-college-adonai-sequence-1-classe-de-tlec-devoir-de-classe-n1-septembre-2025/
  - Séries : C · Année : non lue · Corrigé : non · Collecté le 2026-12-10
- **#112** MATHEMATIQUES-CETIG SACRE CŒUR DE MOKOLO-SEQUENCE 1-TLeC-OCTOBRE 2025-Examinateur: M. NKOUE BIKA Fabrice
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/11/Eval-1-TleC.pdf — PDF récupéré, 2 p., 146 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/11/03/mathematiques-cetig-sacre-coeur-de-mokolo-sequence-1-tlec-octobre-2025-examinateur-m-nkoue-bika-fabrice/
  - Séries : C · Année : 2025-2026 · Corrigé : non · Collecté le 2026-12-10

### Physique (12)

- **#191** PHYSIQUE-LYCEE CLASSIQUE ET MODERNE DE SANGMELIMA-SEQUENCE 1-TLeC-OCTOBRE 2026
  - Fichier : https://sujetexa.com/wp-content/uploads/2026/10/DOC-20261005-WA0222.pdf — PDF récupéré, 3 p., 876 Ko
  - Page d’origine : https://sujetexa.com/index.php/2026/10/17/physique-lycee-classique-et-moderne-de-sangmelima-sequence-1-tlec-octobre-2026/
  - Séries : C · Année : 2026-2027 · Corrigé : oui · Collecté le 2026-12-10
- **#193** PHYSIQUE-COLLEGE LA PREVOYANCE-SEQUENCE 1-CLASSE DE TLeCD-OCTOBRE 2026
  - Fichier : https://sujetexa.com/wp-content/uploads/2026/10/Physique-Tle-C-D_DSN%C2%B01-2026-2027.pdf — PDF récupéré, 3 p., 412 Ko
  - Page d’origine : https://sujetexa.com/index.php/2026/10/11/physique-college-la-prevoyance-sequence-1-classe-de-tlecd-octobre-2026/
  - Séries : C, D · Année : 2026-2027 · Corrigé : non · Collecté le 2026-12-10
- **#194** PHYSIQUE-COLLÈGE PRIVE BILINGUE MONTESQUIEU-SEQUENCE 1-TLeCD-OCTOBRE 2025
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/10/no1_19_oct_2025_sujetexa.com_.pdf — PDF récupéré, 3 p., 433 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/10/25/physique-college-prive-bilingue-montesquieu-sequence-1-tlecd-octobre-2025/
  - Séries : C, D · Année : non lue · Corrigé : non · Collecté le 2026-12-10
- **#195** PHYSIQUE-COLLEGE LA PREVOYANCE-SEQUENCE 1-OCTOBRE 2025-CLASSE DE TLeCD
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/10/Physique-Tle-C.D-DSN%C2%B01-oct-2025.pdf — PDF récupéré, 2 p., 353 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/10/20/physique-college-la-prevoyance-sequence-1-octobre-2025-classe-de-tlecd/
  - Séries : C, D · Année : 2025-2026 · Corrigé : non · Collecté le 2026-12-10
- **#196** PHYSIQUE-COLLEGE PRIVE MONGO BETI-SEQUENCE 1-TLeC-OCTOBRE 2025
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/10/no19_15_oct_2025_sujetexa.com_.pdf — PDF récupéré, 2 p., 241 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/10/15/physique-college-prive-mongo-beti-sequence-1-tlec-octobre-2025-2/
  - Séries : C · Année : non lue · Corrigé : non · Collecté le 2026-12-10
- **#197** PHYSIQUE-COLLEGE PRIVE MONGO BETI-SEQUENCE 1-TLeC-OCTOBRE 2025
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/10/no12_14_oct_2025_sujetexa.com_.pdf — PDF récupéré, 2 p., 242 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/10/14/physique-college-prive-mongo-beti-sequence-1-tlec-octobre-2025/
  - Séries : C · Année : 2025-2026 · Corrigé : non · Collecté le 2026-12-10
- **#198** PHYSIQUE-COLLEGE CATHOLIQUE BILINGUE PÈRE MONTI-SEQUENCE 1-OCTOBRE 2024-TLeC
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/01/EP_PHY_TC_Seq1-2.pdf — PDF récupéré, 2 p., 231 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/01/10/physique-college-catholique-bilingue-pere-monti-sequence-1-octobre-2024-tlec/
  - Séries : C · Année : non lue · Corrigé : non · Collecté le 2026-12-10
- **#199** PHYSIQUE-COLLEGE PRIVÉ BILINGUE LAROUSSE-TLeCD-SEQUENCE 1-OCTOBRE 2024
  - Fichier : https://sujetexa.com/wp-content/uploads/2024/10/no29_16_oct_2024_sujetexa.com_.pdf — PDF récupéré, 2 p., 249 Ko
  - Page d’origine : https://sujetexa.com/index.php/2024/10/22/physique-college-prive-bilingue-larousse-tlecd-sequence-1-octobre-2024/
  - Séries : C, D · Année : 2024-2025 · Corrigé : non · Collecté le 2026-12-10
- **#201** physique collège jean tabi terminale C devoir harmonisé seq1 session intensive -2019
  - Fichier : https://sujetexa.com/wp-content/uploads/2020/01/coll_jean_tabi_physique_TC_seq1_2019.pdf — PDF récupéré, 4 p., 1166 Ko
  - Page d’origine : https://sujetexa.com/index.php/2020/01/26/physique-college-jean-tabi-terminale-c-devoir-harmonise-seq1-session-intensive-2019/
  - Séries : C · Année : non lue · Corrigé : non · Collecté le 2026-12-10
- **#202** physique collège jean tabi terminale C devoir harmonisé seq1-2019
  - Fichier : https://sujetexa.com/wp-content/uploads/2020/01/coll_jean_tabi_physique_mini_sess_TC_seq1_2019.pdf — PDF récupéré, 2 p., 352 Ko
  - Page d’origine : https://sujetexa.com/index.php/2020/01/26/physique-college-jean-tabi-terminale-c-devoir-harmonise-seq1-2019/
  - Séries : C · Année : 2018-2019 · Corrigé : non · Collecté le 2026-12-10
- **#231** PHYSIQUE-COLLEGE PRIVE LAÏC MONGO BETI-TERMINALE C-SEQUENCE N°1-ANNEE SCOLAIRE 2022-2023-PROFESSEUR : M. BESS…
  - Fichier : https://sujetexa.com/wp-content/uploads/2022/10/no2_27_oct_2022_sujetexa.com_.pdf — PDF récupéré, 3 p., 401 Ko
  - Page d’origine : https://sujetexa.com/index.php/2022/10/27/physique-college-prive-laic-mongo-beti-terminale-c-sequence-n1-annee-scolaire-2022-2023-professeur-m-bessomo-eric/
  - Séries : C · Année : 2022-2023 · Corrigé : non · Collecté le 2026-12-10
- **#239** PHYSIQUE-COLLEGE PRIVE LES PHARAONS-SEQUENCE N°1-CLASSE DE Tle C,D-ANNEE SCOLAIRE 2022-2023-Examinateur : – S…
  - Fichier : https://sujetexa.com/wp-content/uploads/2022/11/no10_02_nov_2022_sujetexa.com_.pdf — PDF récupéré, 1 p., 290 Ko
  - Page d’origine : https://sujetexa.com/index.php/2022/11/03/physique-college-prive-les-pharaons-sequence-n1-classe-de-tle-cd-annee-scolaire-2022-2023-examinateur/
  - Séries : C, D · Année : 2022-2023 · Corrigé : non · Collecté le 2026-12-10

### Chimie (15)

- **#123** CHIMIE THEORIQUE-COLLEGE LA PREVOYANCE-SEQUENCE 1-CLASSE DE TLeCD-OCTOBRE 2026
  - Fichier : https://sujetexa.com/wp-content/uploads/2026/10/Chimie-Tle-CD_DSN1-2026-2027.pdf — PDF récupéré, 2 p., 446 Ko
  - Page d’origine : https://sujetexa.com/index.php/2026/10/11/chimie-theorique-college-la-prevoyance-sequence-1-classe-de-tlecd-octobre-2026/
  - Séries : C, D · Année : 2026-2027 · Corrigé : non · Collecté le 2026-12-10
- **#124** CHIMIE-COLLEGE PRIVE MONGO BETI-SEQUENCE 1-CLASSE DE TLeCD-OCTOBRE 2026
  - Fichier : https://sujetexa.com/wp-content/uploads/2026/10/no22_08_oct_2026_sujetexa.com_.pdf — PDF récupéré, 3 p., 362 Ko
  - Page d’origine : https://sujetexa.com/index.php/2026/10/08/chimie-college-prive-mongo-beti-sequence-1-classe-de-tlecd-octobre-2026/
  - Séries : C, D · Année : 2026-2027 · Corrigé : non · Collecté le 2026-12-10
- **#125** CHIMIE-INSTITUT BILINGUE EMAUS-SEQUENCE 1-CLASSE DE TLeCD-OCTOBRE 2026
  - Fichier : https://sujetexa.com/wp-content/uploads/2026/10/DocScanner-5-oct.-2026-17-38.pdf — PDF récupéré, 2 p., 883 Ko
  - Page d’origine : https://sujetexa.com/index.php/2026/10/05/chimie-institut-bilingue-emaus-sequence-1-classe-de-tlecd-octobre-2026/
  - Séries : C, D · Année : 2026-2027 · Corrigé : non · Collecté le 2026-12-10
- **#126** CHIMIE THEORIQUE-COLLEGE LA PREVOYANCE-SEQUENCE 1-TLeCD-2025/2026
  - Fichier : https://sujetexa.com/wp-content/uploads/2026/09/CHIMITCD.pdf — PDF récupéré, 2 p., 131 Ko
  - Page d’origine : https://sujetexa.com/index.php/2026/09/23/chimie-theorique-college-la-prevoyance-sequence-1-tlecd-2025-2026/
  - Séries : C, D · Année : 2025-2026 · Corrigé : non · Collecté le 2026-12-10
- **#127** CHIMIE THEORIQUE-LYCEE BILINGUE DE TOUGANG II-SEQUENCE 1-TLeC-OCTOBRE 2025-Examinateur : M. Valery PEDIER
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/10/LyBilTougang-II-Tle-C-CH-THEORIQUE-N%C2%B01-25-26.pdf — PDF récupéré, 3 p., 469 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/10/31/chimie-theorique-lycee-bilingue-de-tougang-ii-sequence-1-tlec-octobre-2025-examinateur-m-valery-pedier/
  - Séries : C · Année : non lue · Corrigé : oui · Collecté le 2026-12-10
- **#128** CHIMIE-COLLÈGE PRIVE BILINGUE MONTESQUIEU-SEQUENCE 1-TLeCD-OCTOBRE 2025
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/10/no19_19_oct_2025_sujetexa.com_.pdf — PDF récupéré, 2 p., 241 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/10/25/chimie-college-prive-bilingue-montesquieu-sequence-1-tlecd-octobre-2025/
  - Séries : C, D · Année : 2025-2026 · Corrigé : non · Collecté le 2026-12-10
- **#129** CHIMIE-COLLEGE PRIVE MONGO BETI-SEQUENCE 1-TLeCD-OCTOBRE 2025
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/10/no8_14_oct_2025_sujetexa.com_.pdf — PDF récupéré, 2 p., 271 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/10/14/chimie-college-prive-mongo-beti-sequence-1-tlecd-octobre-2025/
  - Séries : C, D · Année : 2025-2026 · Corrigé : non · Collecté le 2026-12-10
- **#130** CHIMIE PRATIQUE-LYCEE BILINGUE DE YAOUNDE-SEQUENCE 1-TLeCD-OCTOBRE 2025
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/10/no5_10_oct_2025_sujetexa.com_.pdf — PDF récupéré, 1 p., 321 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/10/10/chimie-pratique-lycee-bilingue-de-yaounde-sequence-1-tlecd-octobre-2025/
  - Séries : C, D · Année : non lue · Corrigé : non · Collecté le 2026-12-10
- **#131** CHIMIE-COLLEGE F.X VOGT-CONTROLE-SEQUENCE 1-TLeCD-29 OCTOBRE 2024
  - Fichier : https://sujetexa.com/wp-content/uploads/2024/12/no16_02_dec_2024_sujetexa.com_.pdf — PDF récupéré, 2 p., 272 Ko
  - Page d’origine : https://sujetexa.com/index.php/2024/12/02/chimie-college-f-x-vogt-controle-sequence-1-tlecd-29-octobre-2024/
  - Séries : C, D · Année : non lue · Corrigé : non · Collecté le 2026-12-10
- **#132** CHIMIE-COLLEGE F.X VOGT-CONTROLE-SEQUENCE 1-TLeCD-01 OCTOBRE 2024
  - Fichier : https://sujetexa.com/wp-content/uploads/2024/12/no15_02_dec_2024_sujetexa.com_.pdf — PDF récupéré, 1 p., 303 Ko
  - Page d’origine : https://sujetexa.com/index.php/2024/12/02/chimie-college-f-x-vogt-controle-sequence-1-tlecd-01-octobre-2024/
  - Séries : C, D · Année : non lue · Corrigé : non · Collecté le 2026-12-10
- **#214** CHIMIE-COLLEGE F.X VOGT-CONTROLE-SEQUENCE 1-TLeCD-OCTOBRE 2024
  - Fichier : https://sujetexa.com/wp-content/uploads/2024/12/no14_02_dec_2024_sujetexa.com_.pdf — PDF récupéré, 2 p., 269 Ko
  - Page d’origine : https://sujetexa.com/index.php/2024/12/02/chimie-college-f-x-vogt-controle-sequence-1-tlecd-octobre-2024/
  - Séries : C, D · Année : non lue · Corrigé : non · Collecté le 2026-12-10
- **#215** CHIMIE-COLLEGE MONTESQUIEU-SEQUENCE 1-TLeCD-OCTOBRE 2024
  - Fichier : https://sujetexa.com/wp-content/uploads/2024/10/no4_24_oct_2024_sujetexa.com_.pdf — PDF récupéré, 2 p., 250 Ko
  - Page d’origine : https://sujetexa.com/index.php/2024/10/25/chimie-college-montesquieu-sequence-1-tlecd-octobre-2024/
  - Séries : C, D · Année : non lue · Corrigé : non · Collecté le 2026-12-10
- **#216** CHIMIE THEORIQUE-COLLEGE PRIVÉ BILINGUE LAROUSSE-TLeCD-SEQUENCE 1-OCTOBRE 2024
  - Fichier : https://sujetexa.com/wp-content/uploads/2024/10/no26_16_oct_2024_sujetexa.com_.pdf — PDF récupéré, 2 p., 286 Ko
  - Page d’origine : https://sujetexa.com/index.php/2024/10/22/chimie-theorique-college-prive-bilingue-larousse-tlecd-sequence-1-octobre-2024/
  - Séries : C, D · Année : 2024-2025 · Corrigé : non · Collecté le 2026-12-10
- **#217** CHIMIE-COLLEGE MONGO BETI-SEQUENCE 1-OCTOBRE 2024-TLeC,D-Professeur : Mme NGOUNOU
  - Fichier : https://sujetexa.com/wp-content/uploads/2024/10/no14_14_oct_2024_sujetexa.com_.pdf — PDF récupéré, 2 p., 251 Ko
  - Page d’origine : https://sujetexa.com/index.php/2024/10/15/chimie-college-mongo-beti-sequence-1-octobre-2024-tlecd-professeur-mme-ngounou/
  - Séries : C, D · Année : 2024-2025 · Corrigé : non · Collecté le 2026-12-10
- **#218** CHIMIE-GROUPE SCHOOLEXAMS.FR-SEQUENCE 1-TLeCD-OCT 2023-PROPOSE PAR : Mr HAMADOU
  - Fichier : https://sujetexa.com/wp-content/uploads/2023/10/Tle-fr.pdf — PDF récupéré, 3 p., 927 Ko
  - Page d’origine : https://sujetexa.com/index.php/2023/10/05/chimie-groupe-schoolexams-fr-sequence-1-tlecd-oct-2023-propose-par-mr-hamadou/
  - Séries : C, D · Année : 2023-2024 · Corrigé : non · Collecté le 2026-12-10

### Informatique (12)

- **#134** INFORMATIQUE-COLLÈGE VOGT-CONTROLE SEQUENCE 1-TERMINALE C D-ANNÉE SCOLAIRE 2021-2022
  - Fichier : https://sujetexa.com/wp-content/uploads/2022/09/no9_14_sept_2022_sujetexa.com_.pdf — PDF récupéré, 2 p., 324 Ko
  - Page d’origine : https://sujetexa.com/index.php/2022/09/15/informatique-college-vogt-controle-sequence-1-terminale-c-d-annee-scolaire-2021-2022/
  - Séries : C, D · Année : 2021-2022 · Corrigé : non · Collecté le 2026-12-10
- **#135** INFORMATIQUE-COLLEGE BILINGUE CHARLES DE GAULLE-SEQUENCE 1-TLeCD-OCTOBRE 2026-Enseignant : Soreil TCHEPDA
  - Fichier : https://sujetexa.com/wp-content/uploads/2026/10/Evaluation1_Terminale-CD_CBCG.pdf — PDF récupéré, 3 p., 1164 Ko
  - Page d’origine : https://sujetexa.com/index.php/2026/10/25/informatique-college-bilingue-charles-de-gaulle-sequence-1-tlecd-octobre-2026-enseignant-soreil-tchepda/
  - Séries : C, D · Année : 2026-2027 · Corrigé : non · Collecté le 2026-12-10
- **#136** INFORMATIQUE-COLLEGE LA PREVOYANCE-SEQUENCE 1-CLASSE DE TLeCD-OCTOBRE 2026
  - Fichier : https://sujetexa.com/wp-content/uploads/2026/10/Info-Tle-CD_DSN%C2%B01_2026-2027.pdf — PDF récupéré, 1 p., 369 Ko
  - Page d’origine : https://sujetexa.com/index.php/2026/10/11/informatique-college-la-prevoyance-sequence-1-classe-de-tlecd-octobre-2026/
  - Séries : C, D · Année : 2026-2027 · Corrigé : non · Collecté le 2026-12-10
- **#137** INFORMATIQUES-COLLEGE PRIVE MONGO BETI-SEQUENCE 1-CLASSE DE TLeCD-OCTOBRE 2026
  - Fichier : https://sujetexa.com/wp-content/uploads/2026/10/no16_08_oct_2026_sujetexa.com_.pdf — PDF récupéré, 2 p., 326 Ko
  - Page d’origine : https://sujetexa.com/index.php/2026/10/08/informatiques-college-prive-mongo-beti-sequence-1-classe-de-tlecd-octobre-2026/
  - Séries : C, D · Année : 2026-2027 · Corrigé : non · Collecté le 2026-12-10
- **#138** (INFORMATIQUE+CORRIGÉ)-SEQUENCE 1-TLeCD-2024/2025
  - Fichier : https://sujetexa.com/wp-content/uploads/2026/09/INFOCORRI-22.pdf — PDF récupéré, 6 p., 608 Ko
  - Page d’origine : https://sujetexa.com/index.php/2026/09/29/informatiquecorrige-sequence-1-tlecd-2024-2025/
  - Séries : C, D · Année : 2024-2025 · Corrigé : oui · Collecté le 2026-12-10
- **#139** (INFORMATIQUE+CORRIGÉ)-COLLLEGE PRIVE LAROUSSE-SEQUENCE 1-TLeCD-2024/2025
  - Fichier : https://sujetexa.com/wp-content/uploads/2026/09/INFOCORI-1.pdf — PDF récupéré, 5 p., 389 Ko
  - Page d’origine : https://sujetexa.com/index.php/2026/09/29/informatiquecorrige-colllege-prive-larousse-sequence-1-tlecd-2024-2025/
  - Séries : C, D · Année : 2024-2025 · Corrigé : oui · Collecté le 2026-12-10
- **#140** INFORMATIQUE-COLLÈGE PRIVE BILINGUE MONTESQUIEU-SEQUENCE 1-TLeCD-OCTOBRE 2025
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/10/no2_19_oct_2025_sujetexa.com_.pdf — PDF récupéré, 2 p., 239 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/10/25/informatique-college-prive-bilingue-montesquieu-sequence-1-tlecd-octobre-2025/
  - Séries : C, D · Année : 2025-2026 · Corrigé : non · Collecté le 2026-12-10
- **#141** INFORMATIQUE-COLLEGE LA PREVOYANCE-SEQUENCE 1-OCTOBRE 2025-CLASSE DE TLeCD
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/10/Info-Tle-CD-DSN%C2%B01-oct-2025.pdf — PDF récupéré, 2 p., 199 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/10/20/informatique-college-la-prevoyance-sequence-1-octobre-2025-classe-de-tlecd/
  - Séries : C, D · Année : 2025-2026 · Corrigé : non · Collecté le 2026-12-10
- **#142** INFORMATIQUE-COLLEGE PRIVE MONGO BETI-SEQUENCE 1-TLeCD-OCTOBRE 2025
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/10/no11_14_oct_2025_sujetexa.com_.pdf — PDF récupéré, 2 p., 307 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/10/14/informatique-college-prive-mongo-beti-sequence-1-tlecd-octobre-2025/
  - Séries : C, D · Année : 2025-2026 · Corrigé : non · Collecté le 2026-12-10
- **#228** INFORMATIQUE-COLLEGE CATHOLIQUE BILINGUE PÈRE MONTI-SEQUENCE 1-OCTOBRE 2024-TLeCD
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/01/EP_INFO_TCD_Seq1-2.pdf — PDF récupéré, 2 p., 190 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/01/10/informatique-college-catholique-bilingue-pere-monti-sequence-1-octobre-2024-tlecd/
  - Séries : C, D · Année : 2024-2025 · Corrigé : non · Collecté le 2026-12-10
- **#229** INFORMATIQUE-COLLEGE PRIVÉ BILINGUE LAROUSSE-TLeCD-SEQUENCE 1-OCTOBRE 2024
  - Fichier : https://sujetexa.com/wp-content/uploads/2024/10/no23_16_oct_2024_sujetexa.com_.pdf — PDF récupéré, 3 p., 259 Ko
  - Page d’origine : https://sujetexa.com/index.php/2024/10/22/informatique-college-prive-bilingue-larousse-tlecd-sequence-1-octobre-2024/
  - Séries : C, D · Année : 2024-2025 · Corrigé : non · Collecté le 2026-12-10
- **#230** INFORMATIQUE-COLLEGE MONGO BETI-SEQUENCE 1-OCTOBRE 2024-TLeC,D-Professeur : BIEM KIT MAKONGO EMMANUEL
  - Fichier : https://sujetexa.com/wp-content/uploads/2024/10/no13_14_oct_2024_sujetexa.com_.pdf — PDF récupéré, 2 p., 206 Ko
  - Page d’origine : https://sujetexa.com/index.php/2024/10/15/informatique-college-mongo-beti-sequence-1-octobre-2024-tlecd-professeur-biem-kit-makongo-emmanuel/
  - Séries : C, D · Année : 2024-2025 · Corrigé : non · Collecté le 2026-12-10

### Philosophie (10)

- **#143** PHILOSOPHIE-COLLÈGE VOGT-TERMINALE C/D/TI-CONTROLE SÉQUENCE N°1-ANNÉE SCOLAIRE 2020/2021
  - Fichier : https://sujetexa.com/wp-content/uploads/2021/09/coll_vogt_philo_seq1_TC_TD_TI_2020_sujetexa.com_.pdf — PDF récupéré, 1 p., 668 Ko
  - Page d’origine : https://sujetexa.com/index.php/2021/09/12/philosophie-college-vogt-terminale-c-d-ti-controle-sequence-n1-annee-scolaire-2020-2021/
  - Séries : C, D, TI · Année : 2020-2021 · Corrigé : non · Collecté le 2026-12-10
- **#144** philosophie collège vogt terminale C D seq1-2020
  - Fichier : https://sujetexa.com/wp-content/uploads/2020/02/coll_vogt_philo_seq1_TC-TD-TI_2020.pdf — PDF récupéré, 1 p., 179 Ko
  - Page d’origine : https://sujetexa.com/index.php/2020/02/09/philosophie-college-vogt-terminale-c-d-seq1-2020/
  - Séries : C, D · Année : 2019-2020 · Corrigé : non · Collecté le 2026-12-10
- **#145** PHILOSOPHIE-COLLEGE PRIVE MONGO BETI-SEQUENCE 1-CLASSE DE TLeCD-OCTOBRE 2026
  - Fichier : https://sujetexa.com/wp-content/uploads/2026/10/no5_08_oct_2026_sujetexa.com_.pdf — PDF récupéré, 1 p., 281 Ko
  - Page d’origine : https://sujetexa.com/index.php/2026/10/08/philosophie-college-prive-mongo-beti-sequence-1-classe-de-tlecd-octobre-2026/
  - Séries : C, D · Année : 2026-2027 · Corrigé : non · Collecté le 2026-12-10
- **#146** PHILOSOPHIE-COLLEGE LA PREVOYANCE-SEQUENCE 1-OCTOBRE 2025-CLASSE DE TLeCD
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/10/Philosophie-Tle-CD-DSN%C2%B01-oct-2025.pdf — PDF récupéré, 1 p., 398 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/10/20/philosophie-college-la-prevoyance-sequence-1-octobre-2025-classe-de-tlecd/
  - Séries : C, D · Année : 2025-2026 · Corrigé : non · Collecté le 2026-12-10
- **#147** PHILOSOPHIE-COLLEGE PRIVE MONGO BETI-SEQUENCE 1-TLeCD-OCTOBRE 2025
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/10/no20_14_oct_2025_sujetexa.com_.pdf — PDF récupéré, 1 p., 168 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/10/14/philosophie-college-prive-mongo-beti-sequence-1-tlecd-octobre-2025/
  - Séries : C, D · Année : non lue · Corrigé : non · Collecté le 2026-12-10
- **#148** PHILOSOPHIE-COLLEGE CATHOLIQUE BILINGUE PÈRE MONTI-SEQUENCE 1-OCTOBRE 2024-TLeCD
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/01/EP_PHILO_TCD_Seq1-2.pdf — PDF récupéré, 3 p., 249 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/01/10/philosophie-college-catholique-bilingue-pere-monti-sequence-1-octobre-2024-tlecd/
  - Séries : C, D · Année : 2023-2024 · Corrigé : non · Collecté le 2026-12-10
- **#149** PHILOSOPHIE-COLLEGE PRIVÉ BILINGUE LAROUSSE-TLeCD-SEQUENCE 1-OCTOBRE 2024
  - Fichier : https://sujetexa.com/wp-content/uploads/2024/10/no33_16_oct_2024_sujetexa.com_.pdf — PDF récupéré, 1 p., 207 Ko
  - Page d’origine : https://sujetexa.com/index.php/2024/10/22/philosophie-college-prive-bilingue-larousse-tlecd-sequence-1-octobre-2024/
  - Séries : C, D · Année : 2024-2025 · Corrigé : non · Collecté le 2026-12-10
- **#150** PHILOSOPHIE-COLLEGE MONGO BETI-SEQUENCE 1-OCTOBRE 2024-TLeC,D-Professeur : ASSEYI
  - Fichier : https://sujetexa.com/wp-content/uploads/2024/10/no11_14_oct_2024_sujetexa.com_.pdf — PDF récupéré, 1 p., 225 Ko
  - Page d’origine : https://sujetexa.com/index.php/2024/10/15/philosophie-college-mongo-beti-sequence-1-octobre-2024-tlecd-professeur-asseyi/
  - Séries : C, D · Année : 2024-2025 · Corrigé : non · Collecté le 2026-12-10
- **#233** PHILOSOPHIE-COLLÈGE VOGT-TERMINALES C/D/TI-ANNÉE SCOLAIRE 2021-2022-CONTROLE-DATE: 21 SEPTEMBRE 2021-SITUATIO…
  - Fichier : https://sujetexa.com/wp-content/uploads/2021/11/coll_vogt_TC-TD-TTI_philo_seq1_09_oct_2021_sujetexa.com_.pdf — PDF récupéré, 1 p., 283 Ko
  - Page d’origine : https://sujetexa.com/index.php/2021/11/20/philosophie-college-vogt-terminales-c-d-ti-annee-scolaire-2021-2022-controle-date-21-septembre-2021-situation-n1/
  - Séries : C, D, TI · Année : 2021-2022 · Corrigé : non · Collecté le 2026-12-10
- **#232** PHILOSOPHIE-COLLEGE PRIVE MONGO BETI-EVALUATION 1-2023/2024-TERMINALES CD-Professeur: – SUJETEXA
  - Fichier : https://sujetexa.com/wp-content/uploads/2023/10/no2_09_oct_2023_sujetexa.com_.pdf — PDF récupéré, 1 p., 202 Ko
  - Page d’origine : https://sujetexa.com/index.php/2023/10/09/philosophie-college-prive-mongo-beti-evaluation-1-2023-2024-terminales-cd-professeur/
  - Séries : C, D · Année : 2023-2024 · Corrigé : non · Collecté le 2026-12-10

### Langue française (12)

- **#151** langue française collège vogt   terminale C D contrôle seq1-2020
  - Fichier : https://sujetexa.com/wp-content/uploads/2020/02/coll_vogt_langue_seq1_TC-TD-TI_2020.pdf — PDF récupéré, 1 p., 325 Ko
  - Page d’origine : https://sujetexa.com/index.php/2020/02/09/langue-francaise-college-vogt-terminale-c-d-controle-seq1-2020/
  - Séries : C, D · Année : 2019-2020 · Corrigé : non · Collecté le 2026-12-10
- **#152** LANGUE FRANÇAISE-COLLEGE BILINGUE MONTESQUIEU-SEQUENCE 1-TLeCD-OCTOBRE 2026
  - Fichier : https://sujetexa.com/wp-content/uploads/2026/10/no13_23_oct_2026_sujetexa.com_.pdf — PDF récupéré, 2 p., 318 Ko
  - Page d’origine : https://sujetexa.com/index.php/2026/10/24/langue-francaise-college-bilingue-montesquieu-sequence-1-tlecd-octobre-2026/
  - Séries : C, D · Année : non lue · Corrigé : non · Collecté le 2026-12-10
- **#153** LANGUE FRANÇAISE-COLLEGE LA PREVOYANCE-SEQUENCE 1-CLASSE DE TLeACD-OCTOBRE 2026
  - Fichier : https://sujetexa.com/wp-content/uploads/2026/10/Langue-Francaise_Tle-ACD_DSN%C2%B01_2026-2027.pdf — PDF récupéré, 2 p., 330 Ko
  - Page d’origine : https://sujetexa.com/index.php/2026/10/11/langue-francaise-college-la-prevoyance-sequence-1-classe-de-tleacd-octobre-2026/
  - Séries : A, C, D · Année : 2026-2027 · Corrigé : non · Collecté le 2026-12-10
- **#154** LANGUE FRANÇAISE-COLLEGE PRIVE MONGO BETI-SEQUENCE 1-CLASSE DE TLeCD-OCTOBRE 2026
  - Fichier : https://sujetexa.com/wp-content/uploads/2026/10/no8_08_oct_2026_sujetexa.com_.pdf — PDF récupéré, 2 p., 327 Ko
  - Page d’origine : https://sujetexa.com/index.php/2026/10/08/langue-francaise-college-prive-mongo-beti-sequence-1-classe-de-tlecd-octobre-2026/
  - Séries : C, D · Année : 2026-2027 · Corrigé : non · Collecté le 2026-12-10
- **#155** LANGUE FRANÇAISE-COLLÈGE PRIVE BILINGUE MONTESQUIEU-SEQUENCE 1-TLeCD-OCTOBRE 2025
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/10/no11_19_oct_2025_sujetexa.com_.pdf — PDF récupéré, 2 p., 213 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/10/25/langue-francaise-college-prive-bilingue-montesquieu-sequence-1-tlecd-octobre-2025-2/
  - Séries : C, D · Année : non lue · Corrigé : non · Collecté le 2026-12-10
- **#156** LANGUE FRANÇAISE-COLLÈGE PRIVE BILINGUE MONTESQUIEU-SEQUENCE 1-TLeCD-OCTOBRE 2025
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/10/no8_19_oct_2025_sujetexa.com_.pdf — PDF récupéré, 2 p., 208 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/10/25/langue-francaise-college-prive-bilingue-montesquieu-sequence-1-tlecd-octobre-2025/
  - Séries : C, D · Année : non lue · Corrigé : non · Collecté le 2026-12-10
- **#157** LANGUE FRANÇAISE-COLLEGE LA PREVOYANCE-SEQUENCE 1-OCTOBRE 2025-CLASSE DE TLeCD
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/10/Langue-Francaise-Tle-CD-DSN%C2%B01-oct-2025.pdf — PDF récupéré, 2 p., 252 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/10/20/langue-francaise-college-la-prevoyance-sequence-1-octobre-2025-classe-de-tlecd/
  - Séries : C, D · Année : 2024-2025 · Corrigé : non · Collecté le 2026-12-10
- **#158** LANGUE FRANÇAISE-COLLEGE PRIVE MONGO BETI-SEQUENCE 1-TLeCD-OCTOBRE 2025
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/10/no1_14_oct_2025_sujetexa.com_.pdf — PDF récupéré, 1 p., 308 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/10/14/langue-francaise-college-prive-mongo-beti-sequence-1-tlecd-octobre-2025/
  - Séries : C, D · Année : 2025-2026 · Corrigé : non · Collecté le 2026-12-10
- **#159** LANGUE FRANÇAISE-COLLEGE PRIVÉ BILINGUE LAROUSSE-TLeCD-SEQUENCE 1-OCTOBRE 2024
  - Fichier : https://sujetexa.com/wp-content/uploads/2024/10/no31_16_oct_2024_sujetexa.com_.pdf — PDF récupéré, 1 p., 195 Ko
  - Page d’origine : https://sujetexa.com/index.php/2024/10/22/langue-francaise-college-prive-bilingue-larousse-tlecd-sequence-1-octobre-2024/
  - Séries : C, D · Année : 2024-2025 · Corrigé : non · Collecté le 2026-12-10
- **#160** LANGUE FRANÇAISE-LYCEE DE NKOLMESSENG-TLeCD-SEQ1-2022/2023
  - Fichier : https://sujetexa.com/wp-content/uploads/2023/03/no16_19_mars_2023_sujetexa.com_.pdf — PDF récupéré, 2 p., 322 Ko
  - Page d’origine : https://sujetexa.com/index.php/2023/03/19/langue-francaise-lycee-de-nkolmesseng-tlecd-seq1-2022-2023/
  - Séries : C, D · Année : 2022-2023 · Corrigé : non · Collecté le 2026-12-10
- **#235** LANGUE FRANÇAISE-COLLÈGE PRIVÉ MONGO BETI-ÉVALUATION N°1-TERMINALE C/D-ANNÉE SCOLAIRE 2021-2022-PROFESSEUR: M…
  - Fichier : https://sujetexa.com/wp-content/uploads/2021/10/coll_mongo_beti_TC_TD_langue_seq1_2021-2022_sujetexa.com_.pdf — PDF récupéré, 1 p., 435 Ko
  - Page d’origine : https://sujetexa.com/index.php/2021/10/14/langue-francaise-college-prive-mongo-beti-evaluation-n1-terminale-c-d-annee-scolaire-2021-2022-professeur-mbouombouo/
  - Séries : C, D · Année : 2021-2022 · Corrigé : non · Collecté le 2026-12-10
- **#234** LANGUE FRANÇAISE-COLLEGE PRIVE MONGO BETI-EVALUATION 1-2023/2024-TERMINALE CD-Professeur : NOA MBALLA FRANCOI…
  - Fichier : https://sujetexa.com/wp-content/uploads/2023/10/no6_09_oct_2023_sujetexa.com_.pdf — PDF récupéré, 2 p., 246 Ko
  - Page d’origine : https://sujetexa.com/index.php/2023/10/09/langue-francaise-college-prive-mongo-beti-evaluation-1-2023-2024-terminale-cd-professeur-noa-mballa-francois/
  - Séries : C, D · Année : 2023-2024 · Corrigé : non · Collecté le 2026-12-10

### Littérature (11)

- **#161** LITTERATURE-COLLEGE BILINGUE MONTESQUIEU-SEQUENCE 1-TLeCD-OCTOBRE 2026
  - Fichier : https://sujetexa.com/wp-content/uploads/2026/10/no14_23_oct_2026_sujetexa.com_.pdf — PDF récupéré, 2 p., 277 Ko
  - Page d’origine : https://sujetexa.com/index.php/2026/10/24/litterature-college-bilingue-montesquieu-sequence-1-tlecd-octobre-2026/
  - Séries : C, D · Année : non lue · Corrigé : non · Collecté le 2026-12-10
- **#163** LITTERATURE-COLLEGE PRIVE MONGO BETI-SEQUENCE 1-CLASSE DE TLeCD-OCTOBRE 2026
  - Fichier : https://sujetexa.com/wp-content/uploads/2026/10/no3_08_oct_2026_sujetexa.com_.pdf — PDF récupéré, 1 p., 255 Ko
  - Page d’origine : https://sujetexa.com/index.php/2026/10/08/litterature-college-prive-mongo-beti-sequence-1-classe-de-tlecd-octobre-2026/
  - Séries : C, D · Année : non lue · Corrigé : non · Collecté le 2026-12-10
- **#164** LITTERATURE-COLLEGE LA PREVOYANCE-SEQUENCE 1-OCTOBRE 2025-CLASSE DE TLeCD
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/10/Litterature-Tle-CD-DSN%C2%B01-oct-2025.pdf — PDF récupéré, 1 p., 337 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/10/20/litterature-college-la-prevoyance-sequence-1-octobre-2025-classe-de-tlecd/
  - Séries : C, D · Année : 2025-2026 · Corrigé : non · Collecté le 2026-12-10
- **#165** LITTERATURE-COLLEGE PRIVE MONGO BETI-SEQUENCE 1-TLeCD-OCTOBRE 2025
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/10/no21_14_oct_2025_sujetexa.com_.pdf — PDF récupéré, 1 p., 205 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/10/14/litterature-college-prive-mongo-beti-sequence-1-tlecd-octobre-2025/
  - Séries : C, D · Année : non lue · Corrigé : non · Collecté le 2026-12-10
- **#166** LITTÉRATURE OU CULTURE GÉNÉRALE-COLLEGE CATHOLIQUE BILINGUE PÈRE MONTI-SEQUENCE 1-OCTOBRE 2024-TLeCD
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/01/EP_Fr_TCD_Seq1-1.pdf — PDF récupéré, 4 p., 203 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/01/09/litterature-ou-culture-generale-college-catholique-bilingue-pere-monti-sequence-1-octobre-2024-tlecd/
  - Séries : C, D · Année : non lue · Corrigé : non · Collecté le 2026-12-10
- **#167** LITTERATURE FRANÇAISE-COLLEGE F.X VOGT-SEQUENCE 1-TLeC,D,TI-SEPTEMBRE 2024
  - Fichier : https://sujetexa.com/wp-content/uploads/2024/12/no1_02_dec_2024_sujetexa.com_.pdf — PDF récupéré, 1 p., 176 Ko
  - Page d’origine : https://sujetexa.com/index.php/2024/12/02/litterature-francaise-college-f-x-vogt-sequence-1-tlecdti-septembre-2024/
  - Séries : C, D, TI · Année : 2024-2025 · Corrigé : non · Collecté le 2026-12-10
- **#168** LITTERATURE-COLLEGE MONTESQUIEU-SEQUENCE 1-TLeCD-OCTOBRE 2024
  - Fichier : https://sujetexa.com/wp-content/uploads/2024/10/no8_24_oct_2024_sujetexa.com_.pdf — PDF récupéré, 1 p., 191 Ko
  - Page d’origine : https://sujetexa.com/index.php/2024/10/25/litterature-college-montesquieu-sequence-1-tlecd-octobre-2024/
  - Séries : C, D · Année : 2024-2025 · Corrigé : non · Collecté le 2026-12-10
- **#169** LITTERATURE-COLLEGE PRIVÉ BILINGUE LAROUSSE-TLeCD-SEQUENCE 1-OCTOBRE 2024
  - Fichier : https://sujetexa.com/wp-content/uploads/2024/10/no30_16_oct_2024_sujetexa.com_.pdf — PDF récupéré, 1 p., 172 Ko
  - Page d’origine : https://sujetexa.com/index.php/2024/10/22/litterature-college-prive-bilingue-larousse-tlecd-sequence-1-octobre-2024/
  - Séries : C, D · Année : 2024-2025 · Corrigé : non · Collecté le 2026-12-10
- **#170** LITTERATURE FRANÇAISE-COLLEGE MONGO BETI-SEQUENCE 1-OCTOBRE 2024-TLeC,D-Professeur : NADEU
  - Fichier : https://sujetexa.com/wp-content/uploads/2024/10/no9_14_oct_2024_sujetexa.com_.pdf — PDF récupéré, 1 p., 193 Ko
  - Page d’origine : https://sujetexa.com/index.php/2024/10/15/litterature-francaise-college-mongo-beti-sequence-1-octobre-2024-tlea4-professeur-nadeu/
  - Séries : C, D · Année : 2024-2025 · Corrigé : non · Collecté le 2026-12-10
- **#212** LITTERATURE FRANÇAISE-LYCEE DE NKOLMESSENG-TLeCD-SEQ1-2022/2023
  - Fichier : https://sujetexa.com/wp-content/uploads/2023/03/no15_19_mars_2023_sujetexa.com_.pdf — PDF récupéré, 1 p., 254 Ko
  - Page d’origine : https://sujetexa.com/index.php/2023/03/19/litterature-francaise-lycee-de-nkolmesseng-tlecd-seq1-2022-2023/
  - Séries : C, D · Année : 2022-2023 · Corrigé : non · Collecté le 2026-12-10
- **#213** LITTERATURE OU CULTURE GENERALE-COLLEGE PRIVE LAROUSSE-CLASSE : TleC/D-SEQUENCE 1-ANNEE SCOLAIRE 2022-2023-EX…
  - Fichier : https://sujetexa.com/wp-content/uploads/2022/11/no6_19_nov_2022_sujetexa.com_.pdf — PDF récupéré, 1 p., 289 Ko
  - Page d’origine : https://sujetexa.com/index.php/2022/11/20/litterature-ou-culture-generale-college-prive-larousse-classe-tlec-d-sequence-1-annee-scolaire-2022-2023-examinateur-m-mbatha/
  - Séries : C, D · Année : 2022-2023 · Corrigé : non · Collecté le 2026-12-10

### Histoire-Géographie (14)

- **#171** HISTOIRE-COLLEGE PRIVE MONGO BETI-SEQUENCE 1-CLASSE DE TLeACD-OCTOBRE 2026
  - Fichier : https://sujetexa.com/wp-content/uploads/2026/10/no6_08_oct_2026_sujetexa.com_.pdf — PDF récupéré, 2 p., 392 Ko
  - Page d’origine : https://sujetexa.com/index.php/2026/10/08/histoire-college-prive-mongo-beti-sequence-1-classe-de-tleacd-octobre-2026/
  - Séries : A, C, D · Année : 2026-2027 · Corrigé : non · Collecté le 2026-12-10
- **#172** HISTOIRE-COLLEGE PRIVE MONGO BETI-SEQUENCE 1-TLeACD-OCTOBRE 2025
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/10/no19_14_oct_2025_sujetexa.com_.pdf — PDF récupéré, 1 p., 236 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/10/14/histoire-college-prive-mongo-beti-sequence-1-tleacd-octobre-2025/
  - Séries : A, C, D · Année : 2025-2026 · Corrigé : non · Collecté le 2026-12-10
- **#173** HISTOIRE-COLLEGE MONTESQUIEU-SEQUENCE 1-TLeCD-OCTOBRE 2024
  - Fichier : https://sujetexa.com/wp-content/uploads/2024/10/no7_24_oct_2024_sujetexa.com_.pdf — PDF récupéré, 2 p., 427 Ko
  - Page d’origine : https://sujetexa.com/index.php/2024/10/25/histoire-college-montesquieu-sequence-1-tlecd-octobre-2024/
  - Séries : C, D · Année : 2024-2025 · Corrigé : non · Collecté le 2026-12-10
- **#174** HISTOIRE-COLLEGE PRIVÉ BILINGUE LAROUSSE-TLeACD-SEQUENCE 1-OCTOBRE 2024
  - Fichier : https://sujetexa.com/wp-content/uploads/2024/10/no11_15_oct_2024_sujetexa.com_.pdf — PDF récupéré, 1 p., 205 Ko
  - Page d’origine : https://sujetexa.com/index.php/2024/10/15/histoire-college-prive-bilingue-larousse-tleacd-sequence-1-octobre-2024/
  - Séries : A, C, D · Année : 2024-2025 · Corrigé : non · Collecté le 2026-12-10
- **#175** HISTOIRE-COLLEGE MONGO BETI-SEQUENCE 1-OCTOBRE 2024-TLeACD-Professeur : M. KAYO
  - Fichier : https://sujetexa.com/wp-content/uploads/2024/10/no10_14_oct_2024_sujetexa.com_.pdf — PDF récupéré, 2 p., 305 Ko
  - Page d’origine : https://sujetexa.com/index.php/2024/10/15/histoire-college-mongo-beti-sequence-1-octobre-2024-tleacd-professeur-m-kayo/
  - Séries : A, C, D · Année : non lue · Corrigé : non · Collecté le 2026-12-10
- **#176** géographie collège vogt  terminale A C D  contrôle seq1-2020
  - Fichier : https://sujetexa.com/wp-content/uploads/2020/02/coll_vogt_g%C3%A9ographie_seq1_TA-TC-TD-TI_2020.pdf — PDF récupéré, 4 p., 676 Ko
  - Page d’origine : https://sujetexa.com/index.php/2020/02/09/geographie-college-vogt-terminale-a-c-d-controle-seq1-2020/
  - Séries : A, C, D · Année : 2019-2020 · Corrigé : non · Collecté le 2026-12-10
- **#177** GEOGRAPHIE-COLLEGE LA PREVOYANCE-SEQUENCE 1-CLASSE DE TLeACD-OCTOBRE 2026
  - Fichier : https://sujetexa.com/wp-content/uploads/2026/10/Geographie-Tle-ACD_DSN%C2%B01_2026-2027.pdf — PDF récupéré, 2 p., 478 Ko
  - Page d’origine : https://sujetexa.com/index.php/2026/10/11/geographie-college-la-prevoyance-sequence-1-classe-de-tleacd-octobre-2026/
  - Séries : A, C, D · Année : 2026-2027 · Corrigé : non · Collecté le 2026-12-10
- **#178** GEOGRAPHIE-COLLEGE PRIVE MONGO BETI-SEQUENCE 1-CLASSE DE TLeACD-OCTOBRE 2026
  - Fichier : https://sujetexa.com/wp-content/uploads/2026/10/no21_08_oct_2026_sujetexa.com_.pdf — PDF récupéré, 2 p., 360 Ko
  - Page d’origine : https://sujetexa.com/index.php/2026/10/08/geographie-college-prive-mongo-beti-sequence-1-classe-de-tleacd-octobre-2026/
  - Séries : A, C, D · Année : 2025-2026 · Corrigé : non · Collecté le 2026-12-10
- **#179** GEOGRAPHIE-COLLEGE MODERNE BILINGUE ST FOCH-SEQUENCE 1-OCTOBRE 2025-TLeACD-Examinateur : MME NSANNA
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/12/geo-tle-seq1-1.pdf — PDF récupéré, 3 p., 380 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/12/18/geographie-college-moderne-bilingue-st-foch-sequence-1-octobre-2025-tleacd-examinateur-mme-nsanna/
  - Séries : A, C, D · Année : 2025-2026 · Corrigé : non · Collecté le 2026-12-10
- **#180** GEOGRAPHIE-COLLEGE LA PREVOYANCE-SEQUENCE 1-OCTOBRE 2025-CLASSE DE TLeACD
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/10/Geographie-Tle-ACD-DSN%C2%B01-oct-2025.pdf — PDF récupéré, 3 p., 166 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/10/20/geographie-college-la-prevoyance-sequence-1-octobre-2025-classe-de-tleacd/
  - Séries : A, C, D · Année : non lue · Corrigé : non · Collecté le 2026-12-10
- **#219** HISTOIRE-LYCEE DE NKOLMESSENG-TLeCD-SEQ1-2022/2023
  - Fichier : https://sujetexa.com/wp-content/uploads/2023/03/no2_19_mars_2023_sujetexa.com_.pdf — PDF récupéré, 2 p., 325 Ko
  - Page d’origine : https://sujetexa.com/index.php/2023/03/19/histoire-lycee-de-nkolmesseng-tlecd-seq1-2022-2023/
  - Séries : C, D · Année : 2022-2023 · Corrigé : non · Collecté le 2026-12-10
- **#220** HISTOIRE-LYCEE D’EKITE-TLeACD-SEQ1-2021/2022
  - Fichier : https://sujetexa.com/wp-content/uploads/2023/03/Lyce%CC%81eEkite%CC%81_Histoire_Tle_Eval1_2021.pdf — PDF récupéré, 2 p., 920 Ko
  - Page d’origine : https://sujetexa.com/index.php/2023/03/09/histoire-lycee-dekite-tleacd-seq1-2021-2022/
  - Séries : A, C, D · Année : 2021-2022 · Corrigé : non · Collecté le 2026-12-10
- **#221** HISTOIRE-COLLEGE MONTESQUIEU-SEQ1-TLeACD-OCTOBRE 2022
  - Fichier : https://sujetexa.com/wp-content/uploads/2023/03/no14_TACD_04_mars_2023_sujetexa.com_.pdf — PDF récupéré, 2 p., 371 Ko
  - Page d’origine : https://sujetexa.com/index.php/2023/03/04/histoire-college-montesquieu-seq1-tleacd-octobre-2022/
  - Séries : A, C, D · Année : non lue · Corrigé : non · Collecté le 2026-12-10
- **#223** HISTOIRE-COLLEGE PRIVE LAROUSSE-CLASSE : TleA4,C,D-SEQUENCE 1-ANNEE SCOLAIRE 2022-2023-EXAMINATEUR : M. MBAKO…
  - Fichier : https://sujetexa.com/wp-content/uploads/2022/11/no8_19_nov_2022_sujetexa.com_.pdf — PDF récupéré, 2 p., 342 Ko
  - Page d’origine : https://sujetexa.com/index.php/2022/11/20/histoire-college-prive-larousse-classe-tlea4cd-sequence-1-annee-scolaire-2022-2023-examinateur-m-mbakop-nana/
  - Séries : A, C, D · Année : 2022-2023 · Corrigé : non · Collecté le 2026-12-10

### ECM (12)

- **#203** ECM-COLLEGE POLYVALENT BILINGUE MCD D’ELOUNDEM II-TERMINALE A,C,D-SEQUENCE 1-Examinateur : Mr Dzouali Nelson
  - Fichier : https://sujetexa.com/wp-content/uploads/2022/11/4_5775970279922601462.pdf — PDF récupéré, 2 p., 967 Ko
  - Page d’origine : https://sujetexa.com/index.php/2022/11/29/ecm-college-polyvalent-bilingue-mcd-deloundem-ii-terminale-acd-sequence-1-examinateur-mr-dzouali-nelson/
  - Séries : A, C, D · Année : non lue · Corrigé : non · Collecté le 2026-12-10
- **#204** ECM-COLLEGE PRIVE MONGO BETI-SEQUENCE 1-CLASSE DE TLeACD-OCTOBRE 2026
  - Fichier : https://sujetexa.com/wp-content/uploads/2026/10/no13_08_oct_2026_sujetexa.com_.pdf — PDF récupéré, 2 p., 344 Ko
  - Page d’origine : https://sujetexa.com/index.php/2026/10/08/ecm-college-prive-mongo-beti-sequence-1-classe-de-tleacd-octobre-2026/
  - Séries : A, C, D · Année : 2026-2027 · Corrigé : non · Collecté le 2026-12-10
- **#205** ECM-COLLÈGE PRIVE BILINGUE MONTESQUIEU-SEQUENCE 1-TLeACD-OCTOBRE 2025
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/10/no7_19_oct_2025_sujetexa.com_.pdf — PDF récupéré, 2 p., 399 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/10/25/ecm-college-prive-bilingue-montesquieu-sequence-1-tleacd-octobre-2025/
  - Séries : A, C, D · Année : non lue · Corrigé : non · Collecté le 2026-12-10
- **#206** ECM-COLLEGE LA PREVOYANCE-SEQUENCE 1-OCTOBRE 2025-CLASSE DE TLeACD
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/10/ECM-Tle-ACD-DSN%C2%B01-oct-2025.pdf — PDF récupéré, 2 p., 339 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/10/19/ecm-college-la-prevoyance-sequence-1-octobre-2025-classe-de-tleacd/
  - Séries : A, C, D · Année : 2025-2026 · Corrigé : non · Collecté le 2026-12-10
- **#207** ECM-COLLEGE PRIVÉ MONTESQUIEU-TLeACD-SEQUENCE 1-OCTOBRE 2024
  - Fichier : https://sujetexa.com/wp-content/uploads/2024/12/no3_05_dec_2024_sujetexa.com_.pdf — PDF récupéré, 1 p., 221 Ko
  - Page d’origine : https://sujetexa.com/index.php/2024/12/05/ecm-college-prive-montesquieu-tleacd-sequence-2-novembre-2024/
  - Séries : A, C, D · Année : 2024-2025 · Corrigé : non · Collecté le 2026-12-10
- **#208** ECM-COLLEGE MONTESQUIEU-SEQUENCE 1-TLeACD-OCTOBRE 2024
  - Fichier : https://sujetexa.com/wp-content/uploads/2024/10/no5_24_oct_2024_sujetexa.com_.pdf — PDF récupéré, 2 p., 376 Ko
  - Page d’origine : https://sujetexa.com/index.php/2024/10/25/ecm-college-montesquieu-sequence-1-tleacd-octobre-2024/
  - Séries : A, C, D · Année : 2024-2025 · Corrigé : non · Collecté le 2026-12-10
- **#209** ECM-COLLEGE MONGO BETI-SEQUENCE 1-OCTOBRE 2024-TLeACD-Professeur : OLOUNOU
  - Fichier : https://sujetexa.com/wp-content/uploads/2024/10/no16_14_oct_2024_sujetexa.com_.pdf — PDF récupéré, 2 p., 285 Ko
  - Page d’origine : https://sujetexa.com/index.php/2024/10/15/ecm-college-mongo-beti-sequence-1-octobre-2024-tleacd-professeur-olounou/
  - Séries : A, C, D · Année : 2024-2025 · Corrigé : non · Collecté le 2026-12-10
- **#210** ECM-COLLEGE PRIVE LAROUSSE-CLASSE : Tle A4,C,D-SEQUENCE 1-ANNEE SCOLAIRE 2022-2023-EXAMINATEUR : M. MBAKOP NA…
  - Fichier : https://sujetexa.com/wp-content/uploads/2022/11/no12_19_nov_2022_sujetexa.com_.pdf — PDF récupéré, 2 p., 337 Ko
  - Page d’origine : https://sujetexa.com/index.php/2022/11/20/ecm-college-prive-larousse-classe-tle-a4cd-sequence-1-annee-scolaire-2022-2023-examinateur-m-mbakop-nana/
  - Séries : A, C, D · Année : 2022-2023 · Corrigé : non · Collecté le 2026-12-10
- **#236** ECM-COLLEGE PRIVE LAÏC MONGO BETI-TERMINALE A,C,D-SEQUENCE N°1-ANNEE SCOLAIRE 2022-2023-PROFESSEUR : ESSAMA R…
  - Fichier : https://sujetexa.com/wp-content/uploads/2022/10/no11_27_oct_2022_sujetexa.com_.pdf — PDF récupéré, 2 p., 331 Ko
  - Page d’origine : https://sujetexa.com/index.php/2022/10/27/ecm-college-prive-laic-mongo-beti-terminale-acd-sequence-n1-annee-scolaire-2022-2023-professeur-essama-roland-patrick/
  - Séries : A, C, D · Année : 2022-2023 · Corrigé : non · Collecté le 2026-12-10
- **#238** ECM-COLLÈGE PRIVE MONTESQUIEU-2023/2024-SEQUENCE N°1-TLeACD – SUJETEXA
  - Fichier : https://sujetexa.com/wp-content/uploads/2023/10/no14_17_oct_2023_sujetexa.com_.pdf — PDF récupéré, 2 p., 322 Ko
  - Page d’origine : https://sujetexa.com/index.php/2023/10/17/ecm-college-prive-montesquieu-2023-2024-sequence-n1-tleacd/
  - Séries : A, C, D · Année : 2023-2024 · Corrigé : non · Collecté le 2026-12-10
- **#241** ECM-COLLÈGE PRIVÉ MONGO BETI-ÉVALUATION N°1-TERMINALE A/C/D-ANNÉE SCOLAIRE 2021-20-PROFESSEUR:ESSAMA ROLAND P…
  - Fichier : https://sujetexa.com/wp-content/uploads/2021/10/coll_mongo_beti_TA_TC-TD_ecm_seq1_2021-2022_sujetexa.com_.pdf — PDF récupéré, 2 p., 753 Ko
  - Page d’origine : https://sujetexa.com/index.php/2021/10/13/ecm-college-prive-mongo-beti-evaluation-n1-terminale-a-c-d-annee-scolaire-2021-2022-professeuressama-roland-patrick/
  - Séries : A, C, D · Année : 2021-2022 · Corrigé : non · Collecté le 2026-12-10
- **#240** ECM-COLLEGE PRIVE MONGO BETI-EVALUATION 1-2023/2024-TERMINALE ACD-Professeur : Mme DIWONGUI – SUJETEXA
  - Fichier : https://sujetexa.com/wp-content/uploads/2023/10/no21_09_oct_2023_sujetexa.com_.pdf — PDF récupéré, 2 p., 286 Ko
  - Page d’origine : https://sujetexa.com/index.php/2023/10/09/ecm-college-prive-mongo-beti-evaluation-1-2023-2024-terminale-acd-professeur-mme-diwongui/
  - Séries : A, C, D · Année : 2023-2024 · Corrigé : non · Collecté le 2026-12-10

### Anglais (14)

- **#181** ANGLAIS-GROUPE SCHOOLEXAMS.FR-SEQUENCE N°1-TERMINALES  ACD-2023/2024-EXAMINATION : Mrs SANDRA,
  - Fichier : https://sujetexa.com/wp-content/uploads/2023/10/SEQ-1-ANGLAIS-Tle-By-Schoolexams.fr_.pdf — PDF récupéré, 4 p., 786 Ko
  - Page d’origine : https://sujetexa.com/index.php/2023/10/18/anglais-groupe-schoolexams-fr-sequence-n1-terminales-acd-2023-2024/
  - Séries : A, C, D · Année : 2023-2024 · Corrigé : non · Collecté le 2026-12-10
- **#182** ANGLAIS-COLLEGE PRIVE LAÏC LE FANION-TERMINALE A/C/D -EVALUATION N°1 DE LA PREMIÈRE SEQUENCE-2021-2022
  - Fichier : https://sujetexa.com/wp-content/uploads/2021/10/coll_fanion_TA_TC_TD_anglais_seq1_2021-2022_sujetexa.com_.pdf — PDF récupéré, 4 p., 807 Ko
  - Page d’origine : https://sujetexa.com/index.php/2021/10/16/anglais-college-prive-laic-le-fanion-terminale-a-c-d-evaluation-n1-de-la-premiere-sequence-2021-2022/
  - Séries : A, C, D · Année : 2021-2022 · Corrigé : non · Collecté le 2026-12-10
- **#183** ANGLAIS-COLLEGE BILINGUE MONTESQUIEU-SEQUENCE 1-TLeACD-OCTOBRE 2026
  - Fichier : https://sujetexa.com/wp-content/uploads/2026/10/no11_23_oct_2026_sujetexa.com_.pdf — PDF récupéré, 4 p., 399 Ko
  - Page d’origine : https://sujetexa.com/index.php/2026/10/24/anglais-college-bilingue-montesquieu-sequence-1-tleacd-octobre-2026/
  - Séries : A, C, D · Année : non lue · Corrigé : non · Collecté le 2026-12-10
- **#184** ANGLAIS-INSTITUT BILINGUE EMAUS-SEQUENCE 1-TRIM 1-CLASSE DE TLeACD-2026/2027
  - Fichier : https://sujetexa.com/wp-content/uploads/2026/10/DocScanner-16-oct.-2026-10-46.pdf — PDF récupéré, 3 p., 1405 Ko
  - Page d’origine : https://sujetexa.com/index.php/2026/10/16/anglais-institut-bilingue-emaus-sequence-1-trim-1-classe-de-tleacd-2026-2027/
  - Séries : A, C, D · Année : 2026-2027 · Corrigé : non · Collecté le 2026-12-10
- **#185** ANGLAIS-COLLEGE LA PREVOYANCE-SEQUENCE 1-CLASSE DE TLeACD-OCTOBRE 2026
  - Fichier : https://sujetexa.com/wp-content/uploads/2026/10/Anglais-Tle-ACD_DSN%C2%B01_2026-2027.pdf — PDF récupéré, 3 p., 480 Ko
  - Page d’origine : https://sujetexa.com/index.php/2026/10/11/anglais-college-la-prevoyance-sequence-1-classe-de-tleacd-octobre-2026/
  - Séries : A, C, D · Année : 2026-2027 · Corrigé : non · Collecté le 2026-12-10
- **#186** ANGLAIS-COLLEGE PRIVE MONGO BETI-SEQUENCE 1-CLASSE DE TLeACD-OCTOBRE 2026
  - Fichier : https://sujetexa.com/wp-content/uploads/2026/10/no12_08_oct_2026_sujetexa.com_.pdf — PDF récupéré, 4 p., 480 Ko
  - Page d’origine : https://sujetexa.com/index.php/2026/10/08/anglais-college-prive-mongo-beti-sequence-1-classe-de-tleacd-octobre-2026/
  - Séries : A, C, D · Année : 2026-2027 · Corrigé : non · Collecté le 2026-12-10
- **#187** ANGLAIS-COLLÈGE PRIVE BILINGUE MONTESQUIEU-SEQUENCE 1-TLeACD-OCTOBRE 2025
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/10/no18_19_oct_2025_sujetexa.com_.pdf — PDF récupéré, 4 p., 444 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/10/25/anglais-college-prive-bilingue-montesquieu-sequence-1-tleacd-octobre-2025/
  - Séries : A, C, D · Année : non lue · Corrigé : non · Collecté le 2026-12-10
- **#188** ANGLAIS-COLLEGE LA PREVOYANCE-SEQUENCE 1-OCTOBRE 2025-CLASSE DE TLeACD
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/10/Anglais-Tle-ACD-DSN%C2%B01-oct-2025.pdf — PDF récupéré, 2 p., 252 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/10/19/anglais-college-la-prevoyance-sequence-1-octobre-2025-classe-de-tleacd/
  - Séries : A, C, D · Année : 2025-2026 · Corrigé : non · Collecté le 2026-12-10
- **#189** ANGLAIS-COLLEGE PRIVE MONGO BETI-SEQUENCE 1-TLeACD-OCTOBRE 2025
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/10/no15_14_oct_2025_sujetexa.com_.pdf — PDF récupéré, 3 p., 343 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/10/14/anglais-college-prive-mongo-beti-sequence-1-tleacd-octobre-2025-2/
  - Séries : A, C, D · Année : 2025-2026 · Corrigé : non · Collecté le 2026-12-10
- **#190** ANGLAIS-COLLEGE PRIVE MONGO BETI-SEQUENCE 1-TLeACD-OCTOBRE 2025
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/10/no13_14_oct_2025_sujetexa.com_.pdf — PDF récupéré, 2 p., 313 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/10/14/anglais-college-prive-mongo-beti-sequence-1-tleacd-octobre-2025/
  - Séries : A, C, D · Année : 2025-2026 · Corrigé : non · Collecté le 2026-12-10
- **#224** (ANGLAIS+CORRIGÉ)-COLLEGE MONGO BETI-2022/2023-SEQUENCE 1-CLASSE DE TLeACD
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/03/combined_127_01_mars_2025.pdf — PDF récupéré, 9 p., 238 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/03/12/anglaiscorrige-college-mongo-beti-2022-2023-sequence-1-classe-de-tleacd/
  - Séries : A, C, D · Année : 2022-2023 · Corrigé : oui · Collecté le 2026-12-10
- **#225** (ANGLAIS+CORRIGÉ)-COLLEGE MONGO BETI-2023/2024-SEQUENCE 1-CLASSE DE TLeACD
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/03/combined_108_01_mars_2025.pdf — PDF récupéré, 9 p., 249 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/03/12/anglaiscorrige-college-mongo-beti-2023-2024-sequence-1-classe-de-tleacd/
  - Séries : A, C, D · Année : 2023-2024 · Corrigé : oui · Collecté le 2026-12-10
- **#226** (ANGLAIS+CORRIGÉ)-COLLEGE MONGO BETI-2021/2022-SEQUENCE 1-CLASSE DE TLeACD
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/03/combined_107_01_mars_2025.pdf — PDF récupéré, 7 p., 947 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/03/12/anglaiscorrige-college-mongo-beti-2021-2022-sequence-1-classe-de-tleacd/
  - Séries : A, C, D · Année : 2021-2022 · Corrigé : oui · Collecté le 2026-12-10
- **#227** (ANGLAIS+CORRIGÉ)-COLLEGE MONGO BETI-2024/2025-SEQUENCE 1-CLASSE DE TLeACD
  - Fichier : https://sujetexa.com/wp-content/uploads/2025/03/combined_49_01_mars_2025.pdf — PDF récupéré, 8 p., 225 Ko
  - Page d’origine : https://sujetexa.com/index.php/2025/03/11/anglaiscorrige-college-mongo-beti-2024-2025-sequence-1-classe-de-tleacd/
  - Séries : A, C, D · Année : 2024-2025 · Corrigé : oui · Collecté le 2026-12-10

## Liens repérés mais NON récupérés (non comptés)

2 lien(s) repéré(s) pendant les recherches S1 sans téléchargement du fichier (Google Drive, Scribd, page sans PDF…). Ils ne sont comptés nulle part dans ce rapport.

- ECM-COLLÈGE PRIVÉ MONGO BETI-ÉVALUATION N°1-TERMINALE A/C/D-ANNÉE SCOLAIRE 2021… — https://drive.google.com/file/d/1uZLVw6T3-I0U4A0A79psJJal2sx1vIgk/view?usp=sharing — Lien Google Drive : téléchargement automatique non effectué, à vérifier manuellement
- FASCICULE DE PHYSIQUE CHIMIE-TERMINALE C,D,E-Rédigé par un collectif d’Encadreu… — https://drive.google.com/file/d/1bmCTYrJ7rTS5w9632U9nepKp6jDqcePg/view?usp=sharing — Lien Google Drive : téléchargement automatique non effectué, à vérifier manuellement

## Décisions du propriétaire

- **10/12/2026 — Validation :** les 118 épreuves distinctes sont acceptées après consultation de la collection (statut « accepted », tracé dans le journal d'audit). Les 7 doublons restent « à valider ».
- **10/12/2026 — Droits :** les droits de réutilisation restent **« non vérifiés »**. Conséquence : aucune de ces épreuves ne peut être publiée, et elles n'apparaissent donc pas dans l'application tant que ce statut ne change pas (règle appliquée par le serveur).
