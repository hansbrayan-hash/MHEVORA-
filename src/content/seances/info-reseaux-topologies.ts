import type { Seance } from '@/tutor/types';

/**
 * SÉANCE INFORMATIQUE — Réseaux, sous-chapitre « topologies et équipements réseau ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : la carte réseau, composant de l'unité centrale (chapitre Architecture).
 */

export const SEANCE_INFO_RESEAUX_TOPOLOGIES: Seance = {
  id: 'seance-info-reseaux-topologies',
  titre: 'Topologies et équipements réseau',
  subjectId: 'informatique',
  objectif: 'Distinguer PAN, LAN, MAN et WAN, reconnaître les topologies (bus, anneau, étoile, maillée) et donner le rôle des équipements : carte réseau (adresse MAC), concentrateur, commutateur, routeur.',
  objectifs: [
    'Classer un réseau selon son étendue.',
    'Reconnaître une topologie.',
    'Distinguer concentrateur, commutateur et routeur.',
    'Citer le rôle de quelques protocoles (HTTP, DNS, DHCP).',
  ],
  chapterId: 'reseaux',
  notions: ['reseaux'],
  competencyId: 'info.reseaux.adressage',
  sousChapitre: 'informatique/reseaux/topologies-equipements-reseau',
  review: 'pending',
  variantes: {
    'q-etendue': ['v-etendue'],
    'q-topologie': ['v-topologie'],
    'q-equipement': ['v-equipement'],
    'q-protocole': ['v-protocole'],
  },
  limite: 'Description fonctionnelle ; le modèle OSI n’est pas détaillé.',

  deroule: [
    { kind: 'explication', id: 'e-reseaux' },
    { kind: 'question', id: 'q-etendue' },
    { kind: 'question', id: 'q-topologie' },
    { kind: 'explication', id: 'e-equipements' },
    { kind: 'question', id: 'q-equipement' },
    { kind: 'question', id: 'q-protocole' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-reseaux',
      titre: 'Étendue et forme d’un réseau',
      approches: [
        {
          titre: 'Types et topologies',
          texte: 'Tu connais la carte réseau de l’unité centrale. Un RÉSEAU relie des équipements pour échanger et partager (fichiers, imprimante, Internet). Selon l’étendue :\nPAN (quelques mètres, Bluetooth) ; LAN (une salle, un établissement) ; MAN (une ville) ; WAN (pays, continent ; Internet est le plus grand).\n\nLa TOPOLOGIE est la forme des liaisons :\n• bus : tous sur un même câble ;\n• anneau : chacun relié à deux voisins ;\n• étoile : tous reliés à un équipement central (la plus utilisée) ;\n• maillée : plusieurs chemins entre deux nœuds.',
        },
        {
          titre: 'Plus simplement',
          texte: 'La salle informatique du lycée, avec ses postes reliés à un commutateur : un LAN en étoile.',
        },
      ],
      exemple: { enonce: 'Écouteurs Bluetooth reliés au téléphone.', etapes: ['Quelques mètres.', 'PAN.'] },
    },
    {
      id: 'e-equipements',
      titre: 'Les équipements',
      approches: [
        {
          titre: 'Qui fait quoi',
          texte: 'Tu sais qu’une étoile a un équipement central. Lequel ?\n• CARTE RÉSEAU : dans chaque poste, avec une adresse physique unique (adresse MAC) ;\n• CONCENTRATEUR (hub) : renvoie les données vers TOUS les postes ;\n• COMMUTATEUR (switch) : envoie les données SEULEMENT au poste destinataire ;\n• ROUTEUR : relie des RÉSEAUX DIFFÉRENTS (le LAN et Internet) et choisit le chemin.\n\nPROTOCOLES (règles de communication) : TCP/IP pour Internet ; HTTP pour le web ; DNS traduit un nom de domaine en adresse IP ; DHCP attribue automatiquement les adresses IP.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Commutateur : à l’intérieur d’un réseau. Routeur : entre réseaux.',
        },
      ],
      exemple: { enonce: 'Relier le LAN du lycée à Internet.', etapes: ['Deux réseaux différents.', 'Routeur.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'PAN < LAN < MAN < WAN.\nTopologies : bus, anneau, étoile (la plus courante), maillée.\nHub : à tous ; switch : au destinataire ; routeur : entre réseaux.\nDNS : nom → IP ; DHCP : adresses automatiques ; HTTP : web.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Le routeur est l’équipement qui « sort » du réseau local.',
        },
      ],
      exemple: { enonce: 'Taper « www.exemple.cm ».', etapes: ['Le DNS donne l’adresse IP du serveur.'] },
    },
    {
      id: 'x-equipement',
      titre: 'Commutateur ou routeur ?',
      approches: [
        {
          titre: 'Dans le réseau ou entre réseaux',
          texte: 'Le commutateur relie les postes d’un MÊME réseau local et transmet chaque message au seul destinataire. Le routeur relie deux RÉSEAUX DIFFÉRENTS, par exemple le réseau du lycée et Internet. Brancher des postes entre eux dans une salle : commutateur. Sortir vers Internet : routeur.',
        },
        {
          titre: 'Repère',
          texte: 'Switch = intérieur ; routeur = frontière.',
        },
      ],
      exemple: { enonce: '20 postes d’une salle à relier ensemble.', etapes: ['Commutateur.'] },
    },
    {
      id: 'x-etendue',
      titre: 'L’étendue décide',
      approches: [
        {
          titre: 'Une échelle de distance',
          texte: 'On classe un réseau par la ZONE qu’il couvre, pas par le nombre de postes. Un établissement (même grand) : LAN. Une ville : MAN. Plusieurs villes ou pays : WAN. Un téléphone et ses accessoires : PAN.',
        },
        {
          titre: 'Repère',
          texte: 'Mètres : PAN ; bâtiment : LAN ; ville : MAN ; pays : WAN.',
        },
      ],
      exemple: { enonce: 'Agences d’une banque à Douala, Yaoundé et Garoua.', etapes: ['Plusieurs villes : WAN.'] },
    },
  ],

  hypotheses: [
    { id: 'switch-routeur', erreurId: 'informatique.reseaux.commutateur-routeur', libelle: 'tu as peut-être confondu le commutateur (dans un réseau) et le routeur (entre réseaux)', sondes: ['s-equipement'], explication: 'x-equipement', transferts: ['t-equipement'] },
    { id: 'etendue', erreurId: 'informatique.reseaux.type-etendue', libelle: 'tu as peut-être classé le réseau selon le nombre de postes au lieu de la zone couverte', sondes: ['s-etendue'], explication: 'x-etendue', transferts: ['t-etendue'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-etendue',
      accompagnement: { nouveauxCas: ['v-topologie', 'v-etendue'] },
      enonce: 'Le réseau qui relie les ordinateurs d’un même lycée est un :',
      format: { kind: 'choix', choix: ['LAN', 'WAN', 'MAN', 'PAN'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'type-reseau', contexte: 'lycee' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['etendue'] }, { si: { choix: 2 }, hypotheses: ['etendue'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Un WAN couvre un pays ou un continent.' },
        { si: { choix: 2 }, texte: 'Un MAN couvre une ville.' },
        { si: { choix: 3 }, texte: 'Un PAN ne couvre que quelques mètres.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Un établissement : LAN.',
    },
    {
      id: 'q-topologie',
      accompagnement: { nouveauxCas: ['v-equipement', 'v-topologie'] },
      enonce: 'Tous les postes d’une salle sont reliés à un commutateur central. Quelle topologie ?',
      format: { kind: 'choix', choix: ['Étoile', 'Bus', 'Anneau', 'Maillée'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'topologie', contexte: 'salle' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'En bus, tous partagent un même câble, sans équipement central.' },
        { si: { choix: 2 }, texte: 'En anneau, chaque poste est relié à deux voisins.' },
        { si: { choix: 3 }, texte: 'Maillée : plusieurs chemins entre les nœuds.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Un centre relié à chaque poste : étoile.',
    },
    {
      id: 'q-equipement',
      accompagnement: { raisonnement: 'r-frontiere', guidage: ['g-deux'], nouveauxCas: ['v-protocole', 'v-equipement'] },
      enonce: 'Quel équipement relie le réseau local d’une école à Internet ?',
      format: { kind: 'choix', choix: ['Le routeur', 'Le commutateur', 'Le concentrateur', 'La carte graphique'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'role-equipement', contexte: 'internet' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['switch-routeur'] }, { si: { choix: 2 }, hypotheses: ['switch-routeur'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le commutateur relie les postes d’un même réseau ; Internet est un autre réseau.' },
        { si: { choix: 2 }, texte: 'Le concentrateur répète les données dans le réseau local.' },
        { si: { choix: 3 }, texte: 'Ce n’est pas un équipement réseau.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Entre deux réseaux : routeur.',
    },
    {
      id: 'q-protocole',
      accompagnement: { nouveauxCas: ['v-etendue', 'v-protocole'] },
      enonce: 'Quel service traduit un nom de domaine (www.minesec.cm) en adresse IP ?',
      format: { kind: 'choix', choix: ['DNS', 'DHCP', 'HTTP', 'MAC'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'protocoles', contexte: 'dns' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'DHCP attribue les adresses IP aux postes.' },
        { si: { choix: 2 }, texte: 'HTTP transporte les pages web.' },
        { si: { choix: 3 }, texte: 'MAC est l’adresse physique d’une carte réseau.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'DNS : nom → adresse IP.',
    },

    // ─── Variantes ───
    {
      id: 'v-etendue',
      accompagnement: { nouveauxCas: ['v-topologie', 'v-equipement'] },
      enonce: 'Internet est :',
      format: { kind: 'choix', choix: ['un WAN', 'un LAN', 'un PAN', 'un MAN'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'type-reseau', contexte: 'internet' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['etendue'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Le plus grand WAN.',
    },
    {
      id: 'v-topologie',
      accompagnement: { nouveauxCas: ['v-equipement', 'v-protocole'] },
      enonce: 'Dans quelle topologie existe-t-il plusieurs chemins possibles entre deux nœuds ?',
      format: { kind: 'choix', choix: ['Maillée', 'Bus', 'Étoile', 'Anneau simple'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'topologie', contexte: 'maillee' } },
      retourJuste: 'Oui.',
      retourFaux: 'Maillée.',
    },
    {
      id: 'v-equipement',
      accompagnement: { nouveauxCas: ['v-protocole', 'v-etendue'] },
      enonce: 'Quel équipement envoie les données uniquement au poste destinataire, dans le réseau local ?',
      format: { kind: 'choix', choix: ['Le commutateur', 'Le concentrateur', 'Le routeur', 'Le modem'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'role-equipement', contexte: 'switch' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['switch-routeur'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Le commutateur (switch).',
    },
    {
      id: 'v-protocole',
      accompagnement: { nouveauxCas: ['v-etendue', 'v-topologie'] },
      enonce: 'Quel service donne automatiquement une adresse IP à un téléphone qui se connecte au Wi-Fi ?',
      format: { kind: 'choix', choix: ['DHCP', 'DNS', 'HTTP', 'FTP'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'protocoles', contexte: 'dhcp' } },
      retourJuste: 'Oui.',
      retourFaux: 'DHCP.',
    },

    // ─── Transferts ───
    {
      id: 't-equipement',
      enonce: 'Un cybercafé a 12 postes à relier entre eux, et une connexion à partager vers Internet. Quels équipements faut-il ?',
      format: { kind: 'choix', choix: ['Un commutateur pour les postes et un routeur vers Internet', 'Deux routeurs seulement', 'Un commutateur seulement', 'Une carte graphique par poste'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'role-equipement', contexte: 'cybercafe' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['switch-routeur'] }, { si: { choix: 2 }, hypotheses: ['switch-routeur'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Intérieur : commutateur ; vers Internet : routeur.',
    },
    {
      id: 't-etendue',
      enonce: 'Un très grand lycée de 600 ordinateurs, tous dans le même établissement. Son réseau est :',
      format: { kind: 'choix', choix: ['un LAN', 'un WAN, car il y a beaucoup de postes', 'un MAN', 'un PAN'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'type-reseau', contexte: 'grand-lycee' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['etendue'] }, { si: { choix: 2 }, hypotheses: ['etendue'] }],
      retourJuste: 'Oui : c’est la zone qui compte.',
      retourFaux: 'Un seul établissement : LAN.',
    },

    // ─── Sondes ───
    {
      id: 's-equipement',
      enonce: 'Pour relier deux réseaux différents, on utilise :',
      format: { kind: 'choix', choix: ['un routeur', 'un commutateur'], bonne: 0 },
      sonde: { hypothese: 'switch-routeur', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Un routeur.',
    },
    {
      id: 's-etendue',
      enonce: 'On classe un réseau (LAN, MAN, WAN) selon :',
      format: { kind: 'choix', choix: ['la zone couverte', 'le nombre de postes'], bonne: 0 },
      sonde: { hypothese: 'etendue', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'La zone couverte.',
    },

    // ─── Appui ───
    {
      id: 'r-frontiere',
      appui: 'raisonnement',
      enonce: 'Le réseau de l’école et Internet sont-ils un même réseau ?',
      format: { kind: 'choix', choix: ['Non, deux réseaux différents', 'Oui, un seul réseau'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['switch-routeur'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Le LAN est privé ; Internet est un réseau extérieur.' }],
      retourJuste: 'Exact : il faut donc un routeur.',
      retourFaux: 'Deux réseaux : routeur.',
    },
    {
      id: 'g-deux',
      appui: 'guidage',
      enonce: 'Le commutateur relie les postes :',
      format: { kind: 'choix', choix: ['d’un même réseau', 'de réseaux différents'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['switch-routeur'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'C’est le rôle du routeur.' }],
      retourJuste: 'Exact : pour sortir vers Internet, il faut le routeur.',
      retourFaux: 'D’un même réseau.',
    },
  ],
};
