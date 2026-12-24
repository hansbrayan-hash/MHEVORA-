import type { Seance } from '@/tutor/types';

/**
 * SÉANCE INFORMATIQUE — Architecture, sous-chapitre « logiciels système et d'application ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : le matériel de l'unité centrale (séance précédente), que le logiciel fait fonctionner.
 */

export const SEANCE_INFO_ARCHI_LOGICIELS: Seance = {
  id: 'seance-info-archi-logiciels',
  titre: 'Logiciels système et logiciels d’application',
  subjectId: 'informatique',
  objectif: 'Distinguer le logiciel système (système d’exploitation, pilotes) du logiciel d’application, citer les rôles du système d’exploitation et distinguer logiciel libre et logiciel propriétaire.',
  objectifs: [
    'Définir logiciel système et logiciel d’application.',
    'Citer les rôles du système d’exploitation.',
    'Expliquer le rôle d’un pilote.',
    'Distinguer logiciel libre et propriétaire.',
  ],
  chapterId: 'architecture',
  notions: ['materiel'],
  competencyId: 'info.archi.decrire',
  sousChapitre: 'informatique/architecture/logiciels-systeme-application',
  review: 'pending',
  variantes: {
    'q-classer': ['v-classer'],
    'q-os': ['v-os'],
    'q-pilote': ['v-pilote'],
    'q-libre': ['v-libre'],
  },
  limite: 'Notions générales ; l’installation détaillée d’un système n’est pas traitée.',

  deroule: [
    { kind: 'explication', id: 'e-types' },
    { kind: 'question', id: 'q-classer' },
    { kind: 'question', id: 'q-os' },
    { kind: 'explication', id: 'e-pilotes' },
    { kind: 'question', id: 'q-pilote' },
    { kind: 'question', id: 'q-libre' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-types',
      titre: 'Deux familles de logiciels',
      approches: [
        {
          titre: 'Système ou application',
          texte: 'Tu connais le matériel : processeur, mémoire, disques. Seul, il ne fait rien : il faut des LOGICIELS.\n\n• Le LOGICIEL SYSTÈME gère le matériel et sert d’intermédiaire avec l’utilisateur. Le principal est le SYSTÈME D’EXPLOITATION (Windows, Linux, Android, macOS) : il gère les fichiers, la mémoire, les processus (programmes en cours) et les périphériques.\n• Le LOGICIEL D’APPLICATION sert à une tâche précise : traitement de texte, tableur, navigateur, dessin, jeu.\n\nUne application fonctionne AU-DESSUS du système d’exploitation.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Le système d’exploitation est le chef d’orchestre ; les applications sont les musiciens.',
        },
      ],
      exemple: { enonce: 'Android et WhatsApp sur un téléphone.', etapes: ['Android : logiciel système.', 'WhatsApp : application.'] },
    },
    {
      id: 'e-pilotes',
      titre: 'Pilotes et licences',
      approches: [
        {
          titre: 'Pilotes, libre et propriétaire',
          texte: 'Tu sais que le système d’exploitation gère les périphériques. Il le fait grâce aux PILOTES (drivers) : de petits logiciels système qui lui apprennent à « parler » à un matériel précis (imprimante, carte graphique). Sans le bon pilote, le périphérique ne fonctionne pas correctement.\n\nLicences :\n• un logiciel LIBRE peut être utilisé, étudié, modifié et redistribué (Linux, LibreOffice) ;\n• un logiciel PROPRIÉTAIRE est soumis à une licence restrictive (on n’a pas le droit de le modifier ni de le redistribuer).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Nouvelle imprimante qui n’imprime pas : il manque souvent son pilote.',
        },
      ],
      exemple: { enonce: 'LibreOffice.', etapes: ['On peut le copier et l’étudier librement.', 'Logiciel libre.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Logiciel système : gère le matériel (système d’exploitation, pilotes).\nLogiciel d’application : une tâche précise.\nSystème d’exploitation : fichiers, mémoire, processus, périphériques.\nLibre : utiliser, étudier, modifier, redistribuer ; propriétaire : licence restrictive.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Gratuit ne veut pas dire libre.',
        },
      ],
      exemple: { enonce: 'Linux.', etapes: ['Système d’exploitation libre.'] },
    },
    {
      id: 'x-classer',
      titre: 'Gérer la machine ou faire une tâche ?',
      approches: [
        {
          titre: 'Le bon critère',
          texte: 'La question à se poser : ce logiciel gère-t-il l’ordinateur lui-même (fichiers, mémoire, matériel) ou sert-il à faire un travail pour l’utilisateur ? Windows, Linux, Android et les pilotes gèrent la machine : système. Un traitement de texte, un navigateur ou un jeu font une tâche : application.',
        },
        {
          titre: 'Repère',
          texte: 'Sans système d’exploitation, aucune application ne démarre.',
        },
      ],
      exemple: { enonce: 'Le navigateur Chrome.', etapes: ['Il affiche des pages web : application.'] },
    },
    {
      id: 'x-libre',
      titre: 'Libre ≠ gratuit',
      approches: [
        {
          titre: 'Ce qui compte : les droits',
          texte: 'Un logiciel libre se définit par les DROITS qu’il donne : l’utiliser, l’étudier, le modifier et le redistribuer. Un logiciel peut être gratuit et pourtant propriétaire, si sa licence interdit de le modifier ou de le redistribuer.',
        },
        {
          titre: 'Repère',
          texte: 'Libre : on peut voir et changer son code.',
        },
      ],
      exemple: { enonce: 'Jeu gratuit dont la licence interdit toute modification.', etapes: ['Gratuit mais propriétaire.'] },
    },
  ],

  hypotheses: [
    { id: 'systeme-application', erreurId: 'informatique.architecture.systeme-application-confondus', libelle: 'tu as peut-être confondu logiciel système et logiciel d’application', sondes: ['s-classer'], explication: 'x-classer', transferts: ['t-classer'] },
    { id: 'libre-gratuit', erreurId: 'informatique.architecture.libre-gratuit', libelle: 'tu penses peut-être qu’un logiciel libre est simplement un logiciel gratuit', sondes: ['s-libre'], explication: 'x-libre', transferts: ['t-libre'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-classer',
      accompagnement: { raisonnement: 'r-critere', guidage: ['g-windows'], nouveauxCas: ['v-os', 'v-classer'] },
      enonce: 'Range chaque logiciel dans sa famille.',
      format: {
        kind: 'classement',
        elements: ['Windows', 'Traitement de texte', 'Pilote d’imprimante', 'Navigateur web', 'Linux'],
        categories: [{ id: 'systeme', label: 'Logiciel système' }, { id: 'application', label: 'Logiciel d’application' }],
        attendu: ['systeme', 'application', 'systeme', 'application', 'systeme'],
      },
      evaluation: { niveau: 'application', situation: { capacite: 'classer-logiciels', contexte: 'cinq' } },
      diagnostics: [{ si: { element: 0, categorie: 'application' }, hypotheses: ['systeme-application'] }, { si: { element: 2, categorie: 'application' }, hypotheses: ['systeme-application'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 'application' }, texte: 'Windows gère l’ordinateur : c’est un système d’exploitation.' },
        { si: { element: 1, categorie: 'systeme' }, texte: 'Un traitement de texte sert à écrire : application.' },
        { si: { element: 2, categorie: 'application' }, texte: 'Un pilote fait fonctionner un matériel : logiciel système.' },
        { si: { element: 3, categorie: 'systeme' }, texte: 'Le navigateur affiche des pages : application.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Gérer la machine : système ; faire une tâche : application.',
    },
    {
      id: 'q-os',
      accompagnement: { nouveauxCas: ['v-pilote', 'v-os'] },
      enonce: 'Lequel N’EST PAS un rôle du système d’exploitation ?',
      format: { kind: 'choix', choix: ['Rédiger une lettre', 'Gérer les fichiers', 'Gérer la mémoire', 'Gérer les périphériques'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'roles-os', contexte: 'intrus' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Gérer les fichiers est bien un rôle du système.' },
        { si: { choix: 2 }, texte: 'Gérer la mémoire est bien un rôle du système.' },
        { si: { choix: 3 }, texte: 'Gérer les périphériques est bien un rôle du système.' },
      ],
      retourJuste: 'Oui : c’est le travail d’une application.',
      retourFaux: 'Rédiger une lettre : traitement de texte (application).',
    },
    {
      id: 'q-pilote',
      accompagnement: { nouveauxCas: ['v-libre', 'v-pilote'] },
      enonce: 'On branche une nouvelle imprimante, mais elle n’imprime pas. Que manque-t-il le plus probablement ?',
      format: { kind: 'choix', choix: ['Son pilote', 'Un traitement de texte', 'De la mémoire morte', 'Un antivirus'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'role-pilote', contexte: 'imprimante' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’application envoie le document, mais le système doit savoir parler à l’imprimante.' },
        { si: { choix: 2 }, texte: 'La ROM ne concerne que le démarrage.' },
        { si: { choix: 3 }, texte: 'L’antivirus protège, il ne fait pas fonctionner le matériel.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Le pilote permet au système de commander l’imprimante.',
    },
    {
      id: 'q-libre',
      accompagnement: { nouveauxCas: ['v-classer', 'v-libre'] },
      enonce: 'Un logiciel libre est un logiciel que l’on peut :',
      format: { kind: 'choix', choix: ['utiliser, étudier, modifier et redistribuer', 'seulement télécharger gratuitement', 'utiliser sans pouvoir le modifier', 'utiliser 30 jours'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'libre-proprietaire', contexte: 'definition' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['libre-gratuit'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Gratuit ne suffit pas : libre donne le droit de modifier et redistribuer.' },
        { si: { choix: 2 }, texte: 'Interdire la modification, c’est une licence propriétaire.' },
        { si: { choix: 3 }, texte: 'C’est une version d’essai.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Utiliser, étudier, modifier, redistribuer.',
    },

    // ─── Variantes ───
    {
      id: 'v-classer',
      accompagnement: { nouveauxCas: ['v-os', 'v-pilote'] },
      enonce: 'Android, sur un téléphone, est :',
      format: { kind: 'choix', choix: ['un système d’exploitation (logiciel système)', 'un logiciel d’application', 'un périphérique', 'un pilote d’imprimante'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'classer-logiciels', contexte: 'android' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['systeme-application'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Android gère le téléphone : système d’exploitation.',
    },
    {
      id: 'v-os',
      accompagnement: { nouveauxCas: ['v-pilote', 'v-libre'] },
      enonce: 'Quand plusieurs programmes tournent en même temps, qui partage le processeur et la mémoire entre eux ?',
      format: { kind: 'choix', choix: ['Le système d’exploitation', 'Le tableur', 'Le clavier', 'L’écran'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'roles-os', contexte: 'processus' } },
      retourJuste: 'Oui.',
      retourFaux: 'Le système d’exploitation gère les processus.',
    },
    {
      id: 'v-pilote',
      accompagnement: { nouveauxCas: ['v-libre', 'v-classer'] },
      enonce: 'Un pilote (driver) est :',
      format: { kind: 'choix', choix: ['un logiciel qui permet au système de commander un matériel', 'un composant de la carte mère', 'une application de dessin', 'un type de virus'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'role-pilote', contexte: 'definition' } },
      retourJuste: 'Oui.',
      retourFaux: 'Un logiciel système propre à un matériel.',
    },
    {
      id: 'v-libre',
      accompagnement: { nouveauxCas: ['v-classer', 'v-os'] },
      enonce: 'Parmi ces logiciels, lequel est libre ?',
      format: { kind: 'choix', choix: ['LibreOffice', 'Un jeu gratuit à licence fermée', 'Une version d’essai payante', 'Un logiciel « gratuit » interdit à la copie'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'libre-proprietaire', contexte: 'exemples' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['libre-gratuit'] }, { si: { choix: 3 }, hypotheses: ['libre-gratuit'] }],
      retourJuste: 'Oui.',
      retourFaux: 'LibreOffice peut être modifié et redistribué.',
    },

    // ─── Transferts ───
    {
      id: 't-classer',
      enonce: 'Dans un cybercafé, on installe Linux puis le navigateur Firefox. Lequel des deux est indispensable pour que l’autre fonctionne ?',
      format: { kind: 'choix', choix: ['Linux, le système d’exploitation', 'Firefox, l’application', 'Aucun des deux', 'Les deux sont des applications'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'classer-logiciels', contexte: 'cybercafe' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['systeme-application'] }, { si: { choix: 3 }, hypotheses: ['systeme-application'] }],
      retourJuste: 'Oui.',
      retourFaux: 'L’application tourne au-dessus du système d’exploitation.',
    },
    {
      id: 't-libre',
      enonce: 'Un club informatique veut traduire un logiciel en ewondo et partager sa version. Quel type de logiciel le permet ?',
      format: { kind: 'choix', choix: ['Un logiciel libre', 'Un logiciel propriétaire gratuit', 'N’importe quel logiciel gratuit', 'Aucun logiciel'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'libre-proprietaire', contexte: 'traduction' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['libre-gratuit'] }, { si: { choix: 2 }, hypotheses: ['libre-gratuit'] }],
      retourJuste: 'Oui : modifier et redistribuer sont permis.',
      retourFaux: 'Seul le libre autorise modification et redistribution.',
    },

    // ─── Sondes ───
    {
      id: 's-classer',
      enonce: 'Un logiciel qui gère les fichiers et la mémoire est un logiciel :',
      format: { kind: 'choix', choix: ['système', 'd’application'], bonne: 0 },
      sonde: { hypothese: 'systeme-application', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Système.',
    },
    {
      id: 's-libre',
      enonce: 'Un logiciel gratuit est-il toujours libre ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'libre-gratuit', pour: [{ choix: 1 }] },
      retourJuste: 'Oui, bien vu.',
      retourFaux: 'Non : libre dépend des droits, pas du prix.',
    },

    // ─── Appui ───
    {
      id: 'r-critere',
      appui: 'raisonnement',
      enonce: 'Pour classer un logiciel, quelle question se pose-t-on ?',
      format: { kind: 'choix', choix: ['Gère-t-il l’ordinateur ou fait-il une tâche pour l’utilisateur ?', 'Est-il gratuit ?', 'Est-il récent ?'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['systeme-application'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le prix ne dit rien de son rôle.' },
        { si: { choix: 2 }, texte: 'L’âge ne dit rien de son rôle.' },
      ],
      retourJuste: 'Exact.',
      retourFaux: 'Gérer la machine ou faire une tâche.',
    },
    {
      id: 'g-windows',
      appui: 'guidage',
      enonce: 'Windows gère les fichiers, la mémoire et les périphériques. C’est donc :',
      format: { kind: 'choix', choix: ['un logiciel système', 'un logiciel d’application'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['systeme-application'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Gérer la machine, c’est le rôle du système.' }],
      retourJuste: 'Exact.',
      retourFaux: 'Logiciel système.',
    },
  ],
};
