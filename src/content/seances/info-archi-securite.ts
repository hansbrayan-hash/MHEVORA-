import type { Seance } from '@/tutor/types';

/**
 * SÉANCE INFORMATIQUE — Architecture, sous-chapitre « sécurité informatique (antivirus, pare-feu, sauvegarde) ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : le système d'exploitation et les applications (séance précédente), qu'il faut protéger.
 */

export const SEANCE_INFO_ARCHI_SECURITE: Seance = {
  id: 'seance-info-archi-securite',
  titre: 'Sécuriser un poste de travail',
  subjectId: 'informatique',
  objectif: 'Identifier les menaces (logiciels malveillants, hameçonnage, pannes) et associer à chacune la protection adaptée : antivirus, pare-feu, mises à jour, mots de passe solides et sauvegarde sur un autre support.',
  objectifs: [
    'Citer les principales menaces.',
    'Distinguer le rôle de l’antivirus et celui du pare-feu.',
    'Reconnaître un hameçonnage.',
    'Organiser une sauvegarde sur un autre support.',
  ],
  chapterId: 'architecture',
  notions: ['materiel'],
  competencyId: 'info.archi.decrire',
  sousChapitre: 'informatique/architecture/securite-informatique',
  review: 'pending',
  variantes: {
    'q-associer': ['v-associer'],
    'q-parefeu': ['v-parefeu'],
    'q-phishing': ['v-phishing'],
    'q-sauvegarde': ['v-sauvegarde'],
  },
  limite: 'Bonnes pratiques d’un utilisateur ; l’administration d’un réseau d’entreprise n’est pas traitée.',

  deroule: [
    { kind: 'explication', id: 'e-menaces' },
    { kind: 'question', id: 'q-associer' },
    { kind: 'question', id: 'q-parefeu' },
    { kind: 'explication', id: 'e-sauvegarde' },
    { kind: 'question', id: 'q-phishing' },
    { kind: 'question', id: 'q-sauvegarde' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-menaces',
      titre: 'Menaces et protections',
      approches: [
        {
          titre: 'À chaque menace sa parade',
          texte: 'Tu sais que le système d’exploitation gère fichiers et réseau. Ils peuvent être attaqués :\n\n• LOGICIELS MALVEILLANTS : virus, vers, chevaux de Troie, rançongiciels, espions → ANTIVIRUS à jour, qui détecte et supprime ces programmes ;\n• CONNEXIONS NON AUTORISÉES depuis le réseau → PARE-FEU, qui FILTRE les connexions entrantes et sortantes.\n\n• FAILLES des logiciels → MISES À JOUR du système et des applications ;\n• vol de compte → mots de passe LONGS et DIFFÉRENTS pour chaque compte.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Antivirus : le médecin qui soigne les fichiers infectés. Pare-feu : le gardien à la porte du réseau.',
        },
      ],
      exemple: { enonce: 'Un programme inconnu tente de se connecter à Internet.', etapes: ['Le pare-feu peut bloquer la connexion.'] },
    },
    {
      id: 'e-sauvegarde',
      titre: 'Hameçonnage et sauvegarde',
      approches: [
        {
          titre: 'Se méfier et copier ailleurs',
          texte: 'Tu connais les protections logicielles. Deux autres risques :\n\n• l’HAMEÇONNAGE (phishing) : un faux message (SMS, courriel) imite une banque ou un opérateur pour voler un mot de passe ou un code. On ne clique pas sur le lien et on ne donne JAMAIS son code, même à un prétendu technicien ;\n• les PANNES, vols, pertes ou rançongiciels : la seule parade est une SAUVEGARDE régulière sur un AUTRE support (disque externe, cloud).\n\nUne copie sur le même disque ne protège pas d’une panne de ce disque.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Message urgent qui demande ton code : arnaque. Fichiers importants : au moins une copie ailleurs.',
        },
      ],
      exemple: { enonce: 'Le disque dur tombe en panne.', etapes: ['Fichiers copiés sur un disque externe : récupérables.', 'Copiés sur le même disque : perdus.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Antivirus : logiciels malveillants. Pare-feu : filtre les connexions réseau. Mises à jour : corrigent les failles. Mots de passe longs et différents.\nHameçonnage : ne jamais donner son code.\nSauvegarde régulière sur un autre support.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Aucune protection ne remplace une sauvegarde.',
        },
      ],
      exemple: { enonce: 'Rançongiciel qui chiffre les fichiers.', etapes: ['Restaurer depuis la sauvegarde.'] },
    },
    {
      id: 'x-parefeu',
      titre: 'Antivirus ≠ pare-feu',
      approches: [
        {
          titre: 'Deux rôles différents',
          texte: 'L’antivirus examine les FICHIERS et programmes présents sur l’ordinateur pour détecter les logiciels malveillants. Le pare-feu surveille les CONNEXIONS RÉSEAU et bloque celles qui ne sont pas autorisées. L’un ne remplace pas l’autre : on active les deux.',
        },
        {
          titre: 'Repère',
          texte: 'Fichiers → antivirus ; réseau → pare-feu.',
        },
      ],
      exemple: { enonce: 'Clé USB infectée.', etapes: ['L’antivirus la détecte.'] },
    },
    {
      id: 'x-sauvegarde',
      titre: 'Un autre support',
      approches: [
        {
          titre: 'Ne pas tout mettre au même endroit',
          texte: 'Une sauvegarde sert quand le support principal est perdu, volé ou en panne. Si la copie est sur le même disque, elle disparaît avec lui. Il faut donc copier sur un autre support (disque externe, clé, cloud), et régulièrement.',
        },
        {
          titre: 'Repère',
          texte: 'Sauvegarde = copie ailleurs + récente.',
        },
      ],
      exemple: { enonce: 'Copier « mémoire.docx » dans un autre dossier du même disque.', etapes: ['Pas une vraie sauvegarde.'] },
    },
  ],

  hypotheses: [
    { id: 'antivirus-parefeu', erreurId: 'informatique.architecture.antivirus-parefeu', libelle: 'tu as peut-être confondu le rôle de l’antivirus et celui du pare-feu', sondes: ['s-parefeu'], explication: 'x-parefeu', transferts: ['t-parefeu'] },
    { id: 'meme-support', erreurId: 'informatique.architecture.sauvegarde-meme-support', libelle: 'tu penses peut-être qu’une copie sur le même disque est une sauvegarde suffisante', sondes: ['s-sauvegarde'], explication: 'x-sauvegarde', transferts: ['t-sauvegarde'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-associer',
      accompagnement: { nouveauxCas: ['v-parefeu', 'v-associer'] },
      enonce: 'Associe chaque menace à la protection adaptée.',
      format: {
        kind: 'classement',
        elements: ['Virus sur une clé USB', 'Connexion suspecte depuis Internet', 'Faille découverte dans le système', 'Disque dur en panne'],
        categories: [{ id: 'antivirus', label: 'Antivirus' }, { id: 'parefeu', label: 'Pare-feu' }, { id: 'maj', label: 'Mise à jour' }, { id: 'sauvegarde', label: 'Sauvegarde' }],
        attendu: ['antivirus', 'parefeu', 'maj', 'sauvegarde'],
      },
      evaluation: { niveau: 'application', situation: { capacite: 'associer-protection', contexte: 'quatre-menaces' } },
      diagnostics: [{ si: { element: 0, categorie: 'parefeu' }, hypotheses: ['antivirus-parefeu'] }, { si: { element: 1, categorie: 'antivirus' }, hypotheses: ['antivirus-parefeu'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 'parefeu' }, texte: 'Un fichier infecté se traite avec l’antivirus.' },
        { si: { element: 1, categorie: 'antivirus' }, texte: 'Filtrer les connexions réseau, c’est le rôle du pare-feu.' },
        { si: { element: 2, categorie: 'antivirus' }, texte: 'Une faille se corrige par une mise à jour.' },
        { si: { element: 3, categorie: 'antivirus' }, texte: 'Contre une panne, seule une sauvegarde ailleurs aide.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Fichiers : antivirus ; réseau : pare-feu ; faille : mise à jour ; panne : sauvegarde.',
    },
    {
      id: 'q-parefeu',
      accompagnement: { raisonnement: 'r-reseau', guidage: ['g-reseau'], nouveauxCas: ['v-phishing', 'v-parefeu'] },
      enonce: 'Quel est le rôle principal d’un pare-feu ?',
      format: { kind: 'choix', choix: ['Filtrer les connexions réseau', 'Supprimer les virus des fichiers', 'Sauvegarder les fichiers', 'Accélérer le processeur'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'role-parefeu', contexte: 'definition' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['antivirus-parefeu'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Supprimer les virus, c’est l’antivirus.' },
        { si: { choix: 2 }, texte: 'La sauvegarde est une autre mesure.' },
        { si: { choix: 3 }, texte: 'Il ne touche pas aux performances du processeur.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Pare-feu : filtre les connexions réseau.',
    },
    {
      id: 'q-phishing',
      accompagnement: { nouveauxCas: ['v-sauvegarde', 'v-phishing'] },
      enonce: 'Tu reçois un SMS : « Votre compte Mobile Money sera bloqué. Envoyez votre code secret à ce numéro. » Que fais-tu ?',
      format: { kind: 'choix', choix: ['Je n’envoie rien : c’est de l’hameçonnage', 'J’envoie le code pour éviter le blocage', 'J’envoie seulement la moitié du code', 'Je clique sur le lien pour vérifier'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'reconnaitre-phishing', contexte: 'mobile-money' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Un opérateur ne demande jamais ton code secret.' },
        { si: { choix: 2 }, texte: 'Une partie du code aide déjà l’escroc.' },
        { si: { choix: 3 }, texte: 'Le lien mène souvent à une fausse page.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Urgence + demande de code : hameçonnage.',
    },
    {
      id: 'q-sauvegarde',
      accompagnement: { nouveauxCas: ['v-associer', 'v-sauvegarde'] },
      enonce: 'Quelle est la meilleure sauvegarde de ton mémoire de fin d’année ?',
      format: { kind: 'choix', choix: ['Une copie régulière sur un disque externe ou dans le cloud', 'Une copie dans un autre dossier du même disque', 'Garder le fichier ouvert', 'Renommer le fichier'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sauvegarde', contexte: 'memoire' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['meme-support'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Si le disque tombe en panne, la copie disparaît aussi.' },
        { si: { choix: 2 }, texte: 'Un fichier ouvert n’est pas une copie.' },
        { si: { choix: 3 }, texte: 'Renommer ne crée aucune copie.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Une copie sur un autre support, régulièrement.',
    },

    // ─── Variantes ───
    {
      id: 'v-associer',
      accompagnement: { nouveauxCas: ['v-parefeu', 'v-phishing'] },
      enonce: 'Un rançongiciel a chiffré tous tes fichiers. Quelle mesure, prise AVANT, permet de les récupérer ?',
      format: { kind: 'choix', choix: ['Une sauvegarde sur un autre support', 'Un fond d’écran neuf', 'Un écran plus grand', 'Un mot de passe court'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'associer-protection', contexte: 'rancongiciel' } },
      retourJuste: 'Oui.',
      retourFaux: 'On restaure depuis une sauvegarde.',
    },
    {
      id: 'v-parefeu',
      accompagnement: { nouveauxCas: ['v-phishing', 'v-sauvegarde'] },
      enonce: 'Quel logiciel analyse les fichiers pour détecter les virus ?',
      format: { kind: 'choix', choix: ['L’antivirus', 'Le pare-feu', 'Le tableur', 'Le pilote d’écran'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'role-parefeu', contexte: 'antivirus' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['antivirus-parefeu'] }],
      retourJuste: 'Oui.',
      retourFaux: 'L’antivirus.',
    },
    {
      id: 'v-phishing',
      accompagnement: { nouveauxCas: ['v-sauvegarde', 'v-associer'] },
      enonce: 'Quel signe trahit le plus souvent un message d’hameçonnage ?',
      format: { kind: 'choix', choix: ['Il presse d’agir vite et demande un mot de passe ou un code', 'Il contient une photo', 'Il est écrit en français', 'Il vient d’un ami connu en personne'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'reconnaitre-phishing', contexte: 'signe' } },
      retourJuste: 'Oui.',
      retourFaux: 'Urgence + demande d’identifiants.',
    },
    {
      id: 'v-sauvegarde',
      accompagnement: { nouveauxCas: ['v-associer', 'v-parefeu'] },
      enonce: 'Copier ses photos dans un second dossier du même téléphone protège-t-il contre la perte du téléphone ?',
      format: { kind: 'choix', choix: ['Non : il faut un autre support', 'Oui : il y a deux copies', 'Oui, si le dossier est caché', 'Oui, si le téléphone est neuf'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sauvegarde', contexte: 'telephone' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['meme-support'] }, { si: { choix: 2 }, hypotheses: ['meme-support'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Téléphone perdu = les deux copies perdues.',
    },

    // ─── Transferts ───
    {
      id: 't-parefeu',
      enonce: 'Un secrétariat d’école a un antivirus à jour. Le directeur pense qu’il est inutile d’activer le pare-feu. A-t-il raison ?',
      format: { kind: 'choix', choix: ['Non : le pare-feu filtre les connexions réseau, ce que l’antivirus ne fait pas', 'Oui : l’antivirus fait tout', 'Oui : le pare-feu sert à sauvegarder', 'Non : le pare-feu remplace l’antivirus'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'role-parefeu', contexte: 'secretariat' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['antivirus-parefeu'] }, { si: { choix: 3 }, hypotheses: ['antivirus-parefeu'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Les deux sont complémentaires.',
    },
    {
      id: 't-sauvegarde',
      enonce: 'Un cybercafé copie chaque soir ses fichiers clients dans un dossier « sauvegarde » du même disque. Après une panne du disque, que reste-t-il ?',
      format: { kind: 'choix', choix: ['Rien : la copie était sur le disque en panne', 'Tout, grâce au dossier « sauvegarde »', 'La moitié', 'Seulement les fichiers récents'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sauvegarde', contexte: 'cybercafe' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['meme-support'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Même support : tout est perdu.',
    },

    // ─── Sondes ───
    {
      id: 's-parefeu',
      enonce: 'Le pare-feu surveille :',
      format: { kind: 'choix', choix: ['les connexions réseau', 'les fichiers infectés'], bonne: 0 },
      sonde: { hypothese: 'antivirus-parefeu', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Les connexions réseau.',
    },
    {
      id: 's-sauvegarde',
      enonce: 'Une vraie sauvegarde est placée :',
      format: { kind: 'choix', choix: ['sur un autre support', 'sur le même disque'], bonne: 0 },
      sonde: { hypothese: 'meme-support', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Sur un autre support.',
    },

    // ─── Appui ───
    {
      id: 'r-reseau',
      appui: 'raisonnement',
      enonce: '« Pare-feu » : il se place entre l’ordinateur et :',
      format: { kind: 'choix', choix: ['le réseau (Internet)', 'le clavier', 'la mémoire vive'], bonne: 0 },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['antivirus-parefeu'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le clavier est un périphérique local, pas un risque réseau.' },
        { si: { choix: 2 }, texte: 'La mémoire est interne à l’ordinateur.' },
      ],
      retourJuste: 'Exact : il filtre ce qui entre et sort par le réseau.',
      retourFaux: 'Entre l’ordinateur et le réseau.',
    },
    {
      id: 'g-reseau',
      appui: 'guidage',
      enonce: 'Supprimer un virus d’un fichier, c’est le rôle de :',
      format: { kind: 'choix', choix: ['l’antivirus', 'le pare-feu'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['antivirus-parefeu'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Le pare-feu filtre le réseau, pas les fichiers.' }],
      retourJuste: 'Exact : le pare-feu, lui, filtre le réseau.',
      retourFaux: 'L’antivirus ; le pare-feu filtre le réseau.',
    },
  ],
};
