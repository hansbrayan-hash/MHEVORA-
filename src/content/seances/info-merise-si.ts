import type { Seance } from '@/tutor/types';

/**
 * SÉANCE INFORMATIQUE — Merise, sous-chapitre « système d'information ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : un tableau de tableur qui range des données en lignes et colonnes (chapitre Tableur).
 */

export const SEANCE_INFO_MERISE_SI: Seance = {
  id: 'seance-info-merise-si',
  titre: 'Système d’information et dictionnaire des données',
  subjectId: 'informatique',
  objectif: 'Définir un système d’information, situer la méthode Merise (données / traitements ; niveaux conceptuel, logique, physique) et construire un dictionnaire des données sans synonymes ni données calculables.',
  objectifs: [
    'Définir un système d’information.',
    'Situer les niveaux de Merise.',
    'Remplir un dictionnaire des données.',
    'Écarter les données calculables et les synonymes.',
  ],
  chapterId: 'merise',
  notions: ['mcd'],
  competencyId: 'info.merise.mcd',
  sousChapitre: 'informatique/merise/systeme-information',
  review: 'pending',
  variantes: {
    'q-si': ['v-si'],
    'q-niveaux': ['v-niveaux'],
    'q-type': ['v-type'],
    'q-calculable': ['v-calculable'],
  },
  limite: 'Volet données de Merise ; les modèles de traitements (MCT) ne sont pas traités.',

  deroule: [
    { kind: 'explication', id: 'e-si' },
    { kind: 'question', id: 'q-si' },
    { kind: 'question', id: 'q-niveaux' },
    { kind: 'explication', id: 'e-dictionnaire' },
    { kind: 'question', id: 'q-type' },
    { kind: 'question', id: 'q-calculable' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-si',
      titre: 'Gérer l’information d’une organisation',
      approches: [
        {
          titre: 'Système d’information et Merise',
          texte: 'Tu sais ranger des données dans un tableau de tableur. Une organisation (lycée, hôpital, boutique) a besoin de bien plus : un SYSTÈME D’INFORMATION est l’ensemble organisé des ressources — personnes, données, procédures, matériel, logiciels — qui permet de COLLECTER, STOCKER, TRAITER et DIFFUSER ses informations.\n\nMERISE est une méthode française pour le concevoir. Elle sépare les DONNÉES (ce qu’on stocke) des TRAITEMENTS (ce qu’on en fait) et avance par niveaux : CONCEPTUEL (quoi ?), LOGIQUE (comment l’organiser ?), PHYSIQUE (avec quel logiciel ?).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Au lycée : le surveillant (personne), les fiches d’élèves (données), la règle d’inscription (procédure), l’ordinateur et le logiciel de notes forment le système d’information.',
        },
      ],
      exemple: { enonce: 'Le logiciel seul est-il le système d’information ?', etapes: ['Non : il n’en est qu’une ressource.', 'Le SI inclut aussi personnes, données et procédures.'] },
    },
    {
      id: 'e-dictionnaire',
      titre: 'Le dictionnaire des données',
      approches: [
        {
          titre: 'Recenser chaque donnée',
          texte: 'Tu sais ce qu’est un SI. Avant de modéliser, on recense les données utiles dans un DICTIONNAIRE DES DONNÉES : pour chacune, son CODE (nom court), sa SIGNIFICATION, son TYPE (texte, nombre, date) et sa TAILLE.\n\nDeux règles :\n• pas de SYNONYMES (« nom_élève » et « nom_apprenant » désignent la même chose : on en garde une) ;\n• pas de données CALCULABLES (la moyenne se calcule à partir des notes : on ne la stocke pas).',
        },
        {
          titre: 'Plus simplement',
          texte: 'date_naissance : date ; matricule : texte de 10 caractères ; l’âge se calcule depuis la date de naissance, on ne le garde pas.',
        },
      ],
      exemple: { enonce: 'Faut-il stocker « total_facture » si l’on a quantités et prix ?', etapes: ['Il se calcule.', 'Non.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'SI : personnes + données + procédures + matériel + logiciels, pour collecter, stocker, traiter, diffuser.\nMerise : données / traitements ; niveaux conceptuel, logique, physique.\nDictionnaire : code, signification, type, taille ; ni synonymes ni données calculables.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Pour chaque donnée, demande-toi : peut-on la calculer à partir d’autres ?',
        },
      ],
      exemple: { enonce: 'nb_élèves d’une classe.', etapes: ['Se compte à partir des élèves : calculable.'] },
    },
    {
      id: 'x-calculable',
      titre: 'Ce qui se calcule ne se stocke pas',
      approches: [
        {
          titre: 'Éviter les incohérences',
          texte: 'Une donnée calculable (moyenne, âge, total, nombre d’éléments) se déduit d’autres données. La stocker crée un risque : si une note change et que la moyenne enregistrée n’est pas mise à jour, la base devient incohérente. On garde les données de base et on calcule le reste au besoin.',
        },
        {
          titre: 'Repère',
          texte: 'Une formule permet de l’obtenir ⇒ on ne la met pas au dictionnaire.',
        },
      ],
      exemple: { enonce: 'Âge d’un élève.', etapes: ['Calculé depuis date_naissance.', 'Écarté.'] },
    },
    {
      id: 'x-si',
      titre: 'Plus qu’un logiciel',
      approches: [
        {
          titre: 'Toutes les ressources',
          texte: 'Le système d’information n’est pas un ordinateur ni un logiciel : c’est l’organisation de TOUTES les ressources qui gèrent l’information, y compris les personnes et les procédures. Un SI existe même sur papier (registres, fiches).',
        },
        {
          titre: 'Repère',
          texte: 'SI = humains + règles + données + outils.',
        },
      ],
      exemple: { enonce: 'Registre papier des absences.', etapes: ['Fait partie du SI du lycée.'] },
    },
  ],

  hypotheses: [
    { id: 'garder-calcul', erreurId: 'informatique.merise.donnee-calculable', libelle: 'tu as peut-être gardé une donnée calculable dans le dictionnaire', sondes: ['s-calculable'], explication: 'x-calculable', transferts: ['t-calculable'] },
    { id: 'si-logiciel', erreurId: 'informatique.merise.si-logiciel', libelle: 'tu réduis peut-être le système d’information au seul matériel ou logiciel', sondes: ['s-si'], explication: 'x-si', transferts: ['t-si'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-si',
      accompagnement: { nouveauxCas: ['v-niveaux', 'v-si'] },
      enonce: 'Qu’est-ce qu’un système d’information ?',
      format: { kind: 'choix', choix: ['L’ensemble organisé des ressources qui collectent, stockent, traitent et diffusent l’information', 'Le logiciel de gestion installé sur l’ordinateur', 'Le réseau Internet de l’organisation', 'Le disque dur du serveur'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definir-si', contexte: 'definition' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['si-logiciel'] }, { si: { choix: 3 }, hypotheses: ['si-logiciel'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le logiciel n’est qu’une des ressources ; il y a aussi les personnes et les procédures.' },
        { si: { choix: 2 }, texte: 'Le réseau est un outil du SI, pas le SI lui-même.' },
        { si: { choix: 3 }, texte: 'Un support de stockage n’est qu’un matériel.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Personnes, données, procédures, matériel, logiciels.',
    },
    {
      id: 'q-niveaux',
      accompagnement: { nouveauxCas: ['v-type', 'v-niveaux'] },
      enonce: 'Range les niveaux de Merise, du plus abstrait au plus concret.',
      format: { kind: 'ordre', etapes: ['Conceptuel (quoi ?)', 'Logique (comment organiser ?)', 'Physique (avec quel logiciel ?)'] },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'niveaux-merise', contexte: 'ordre' } },
      retourJuste: 'Oui.',
      retourFaux: 'Conceptuel, logique, physique.',
    },
    {
      id: 'q-type',
      accompagnement: { nouveauxCas: ['v-calculable', 'v-type'] },
      enonce: 'Dans le dictionnaire des données, quel type donner à « date_naissance » ?',
      format: { kind: 'choix', choix: ['Date', 'Nombre entier', 'Texte de 2 caractères', 'Booléen'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'dictionnaire', contexte: 'type' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Une date a son propre type, qui permet de calculer des durées.' },
        { si: { choix: 2 }, texte: 'Trop court et sans sens pour une date.' },
        { si: { choix: 3 }, texte: 'Un booléen ne vaut que vrai ou faux.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Type date.',
    },
    {
      id: 'q-calculable',
      accompagnement: { raisonnement: 'r-deduire', guidage: ['g-moyenne'], nouveauxCas: ['v-si', 'v-calculable'] },
      enonce: 'Pour gérer les notes, quelle donnée NE doit PAS figurer dans le dictionnaire ?',
      format: { kind: 'choix', choix: ['moyenne_trimestre', 'matricule', 'note', 'code_matière'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'donnee-calculable', contexte: 'notes' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['garder-calcul'] }, { si: { choix: 2 }, hypotheses: ['garder-calcul'] }, { si: { choix: 3 }, hypotheses: ['garder-calcul'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le matricule identifie l’élève : indispensable.' },
        { si: { choix: 2 }, texte: 'La note est une donnée de base : elle ne se calcule pas.' },
        { si: { choix: 3 }, texte: 'Le code identifie la matière : indispensable.' },
      ],
      retourJuste: 'Oui : elle se calcule à partir des notes.',
      retourFaux: 'La moyenne se calcule : on ne la stocke pas.',
    },

    // ─── Variantes ───
    {
      id: 'v-si',
      accompagnement: { nouveauxCas: ['v-niveaux', 'v-type'] },
      enonce: 'Lequel N’est PAS une ressource d’un système d’information ?',
      format: { kind: 'choix', choix: ['La couleur des murs du bureau', 'Le secrétaire', 'La procédure d’inscription', 'Le fichier des élèves'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definir-si', contexte: 'ressources' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['si-logiciel'] }, { si: { choix: 2 }, hypotheses: ['si-logiciel'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Personnes, procédures et données font partie du SI.',
    },
    {
      id: 'v-niveaux',
      accompagnement: { nouveauxCas: ['v-type', 'v-calculable'] },
      enonce: 'Merise sépare d’un côté les données, de l’autre :',
      format: { kind: 'choix', choix: ['les traitements', 'les ordinateurs', 'les utilisateurs', 'les réseaux'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'niveaux-merise', contexte: 'separation' } },
      retourJuste: 'Oui.',
      retourFaux: 'Données / traitements.',
    },
    {
      id: 'v-type',
      accompagnement: { nouveauxCas: ['v-calculable', 'v-si'] },
      enonce: '« nom_élève » et « nom_apprenant » figurent tous deux dans un dictionnaire. Que faire ?',
      format: { kind: 'choix', choix: ['N’en garder qu’un (synonymes)', 'Garder les deux', 'Les additionner', 'Les supprimer tous les deux'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'dictionnaire', contexte: 'synonymes' } },
      retourJuste: 'Oui.',
      retourFaux: 'Synonymes : une seule donnée.',
    },
    {
      id: 'v-calculable',
      accompagnement: { nouveauxCas: ['v-si', 'v-niveaux'] },
      enonce: 'Une boutique stocke prix_unitaire, quantité et montant_ligne. Laquelle est calculable ?',
      format: { kind: 'choix', choix: ['montant_ligne', 'prix_unitaire', 'quantité', 'Aucune'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'donnee-calculable', contexte: 'boutique' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['garder-calcul'] }],
      retourJuste: 'Oui : prix × quantité.',
      retourFaux: 'montant = prix × quantité.',
    },

    // ─── Transferts ───
    {
      id: 't-calculable',
      enonce: 'Pour une pharmacie, un élève propose : code_médicament, libellé, date_péremption, jours_avant_péremption. Laquelle retirer ?',
      format: { kind: 'choix', choix: ['jours_avant_péremption', 'code_médicament', 'libellé', 'date_péremption'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'donnee-calculable', contexte: 'pharmacie' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['garder-calcul'] }],
      retourJuste: 'Oui : elle se calcule depuis la date de péremption.',
      retourFaux: 'jours_avant_péremption se calcule.',
    },
    {
      id: 't-si',
      enonce: 'Un hôpital n’a qu’un registre papier et des infirmières qui notent les admissions. A-t-il un système d’information ?',
      format: { kind: 'choix', choix: ['Oui : personnes, données et procédures suffisent', 'Non : il faut un ordinateur', 'Non : il faut Internet', 'Oui, mais seulement s’il a un logiciel'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definir-si', contexte: 'hopital' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['si-logiciel'] }, { si: { choix: 3 }, hypotheses: ['si-logiciel'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Un SI peut être entièrement papier.',
    },

    // ─── Sondes ───
    {
      id: 's-calculable',
      enonce: 'Une donnée qu’on peut calculer à partir d’autres :',
      format: { kind: 'choix', choix: ['n’est pas stockée', 'est stockée'], bonne: 0 },
      sonde: { hypothese: 'garder-calcul', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Pas stockée.',
    },
    {
      id: 's-si',
      enonce: 'Les personnes font-elles partie du système d’information ?',
      format: { kind: 'choix', choix: ['Oui', 'Non'], bonne: 0 },
      sonde: { hypothese: 'si-logiciel', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Oui.',
    },

    // ─── Appui ───
    {
      id: 'r-deduire',
      appui: 'raisonnement',
      enonce: 'Si l’on connaît toutes les notes d’un élève, peut-on retrouver sa moyenne ?',
      format: { kind: 'choix', choix: ['Oui, par un calcul', 'Non'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['garder-calcul'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Moyenne = somme des notes ÷ nombre de notes (ou pondérée par les coefficients).' }],
      retourJuste: 'Exact : elle est calculable, on ne la stocke pas.',
      retourFaux: 'Oui : on la calcule.',
    },
    {
      id: 'g-moyenne',
      appui: 'guidage',
      enonce: 'Une note change ; la moyenne stockée n’est pas mise à jour. La base est-elle cohérente ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['garder-calcul'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'La moyenne enregistrée ne correspond plus aux notes.' }],
      retourJuste: 'Exact : d’où la règle.',
      retourFaux: 'Non : incohérente.',
    },
  ],
};
