# MHÉVORA — Vision et méthode de travail

Document de référence pour toutes les étapes de développement. À lire avant chaque nouveau chantier.

## La vision

MHÉVORA n'est pas seulement une belle application éducative : c'est un **véritable environnement intelligent
d'apprentissage adapté au système scolaire camerounais** (sous-système francophone).

**Objectif final :** un élève doit pouvoir apprendre, poser ses propres questions, importer ses épreuves,
comprendre ses erreurs, s'entraîner et retrouver une progression pédagogique qui évolue avec lui.

## Les chantiers (dans l'ordre)

1. **Interface et stabilité** : finaliser les quatre onglets (Accueil, Apprendre, Progression, Profil),
   harmoniser les matières de Terminale C et garantir une expérience fluide sur Android.
2. **Bibliothèque documentaire** : rechercher les programmes officiels, les livres au programme, les cours,
   les sujets de séquence et les examens officiels. Automatiser autant que possible la collecte,
   le téléchargement, le classement et l'enregistrement des documents.
3. **Moteur pédagogique** : expliquer les cours, analyser les exercices, comprendre les erreurs,
   proposer des corrections progressives et adapter les exercices au niveau de l'élève.
4. **Dossier pédagogique intelligent** : enregistrer toutes les activités de l'élève, y compris ses
   questions personnelles et ses épreuves importées, alimenter ses statistiques et suivre réellement
   ses compétences.
5. **MHÉVORA LAB** : développer une simulation uniquement lorsqu'une notion peut réellement être modélisée
   ou manipulée. Ne jamais imposer une simulation artificielle.
6. **Comptes et administration** : vrais comptes élèves, synchronisation serveur, sécurité,
   gestion documentaire et administration.
7. **Modèle économique** : essai gratuit, abonnements et paiements Mobile Money.
8. **Lancement** : tests avec de vrais élèves, corrections, version Android distribuable.

## Idées mises de côté (à reprendre plus tard)

- **Mode anti-distraction (choix B)** : bloquer les autres applications (WhatsApp, TikTok…) pendant une
  session de travail. Nécessite des autorisations Android spéciales et une vraie version Android
  (pas Expo Go) : à envisager avec le chantier 8.

## La méthode

- **Un chantier à la fois.** Terminer le chantier en cours avant d'avancer, selon les priorités fixées
  par le porteur du projet. Ne pas tout développer simultanément.
- **Partir de l'existant.** Avant chaque chantier, examiner ce qui existe déjà et réutiliser les
  composants fonctionnels. Ne jamais recommencer le projet. Ne détruire aucune donnée.
- **Du réel, pas des maquettes.** Privilégier les fonctionnalités réellement opérationnelles.
- **Tester et relier.** Chaque fonctionnalité est testée et reliée correctement au reste de l'application.
- **Demander avant toute opération importante**, une seule question à la fois.

## Règles permanentes

- Ne pas présenter de données fictives comme réelles. Le compte de démonstration est signalé comme tel ;
  sans données, afficher un état vide honnête et encourageant.
- Ne jamais inventer un document, un programme ou un contenu pédagogique manquant. Ne jamais présenter
  un document non vérifié comme officiel. Respecter les conditions d'utilisation des sites et les droits
  des documents.
- Une question posée ou un cours lu ne prouve pas une compétence. Une compétence non travaillée n'est
  jamais pénalisée.
- Les données d'un élève ne sont jamais visibles par un autre. Aucune clé API dans l'application mobile.
- Garder l'identité visuelle : bleu ciel, blanc, orange clair, beige ; animations ; fluidité sur Android.

## Repères techniques (état actuel)

- **Matières de Terminale C** : configuration centrale unique dans `src/constants/subjects.ts`
  (10 matières : Mathématiques, Physique, Chimie, Informatique, Philosophie, Langue française,
  Littérature, Histoire-Géographie, ECM, Anglais).
- **Journal d'activités unique** : `src/tracking/` (enregistrement, synchronisation, statistiques,
  compétences, notions). Ne pas créer de second système de statistiques ou d'enregistrement.
- **Profil élève** : `src/services/studentProfile.ts` (compte de démonstration tant que les vrais comptes
  n'existent pas).
- **Serveur** : `server/` (Node 22, SQLite) — bibliothèque documentaire et sauvegarde du journal.
- **Tests** : `npm test` et `npx tsc --noEmit` (application) ; `cd server && npm test` et
  `npx tsc --noEmit -p .` (serveur).
