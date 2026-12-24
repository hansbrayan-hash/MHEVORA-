import type { Seance } from '@/tutor/types';

/**
 * SÉANCE INFORMATIQUE — Architecture, sous-chapitre « composants internes de l'unité centrale ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : l'ordinateur vu de l'extérieur (écran, clavier, unité centrale), connu depuis le collège.
 */

export const SEANCE_INFO_ARCHI_COMPOSANTS: Seance = {
  id: 'seance-info-archi-composants',
  titre: 'Les composants de l’unité centrale',
  subjectId: 'informatique',
  objectif: 'Décrire le rôle des composants de l’unité centrale (carte mère, processeur, RAM, ROM, mémoires de masse), distinguer mémoire vive et mémoire morte, classer les périphériques et calculer une capacité de stockage.',
  objectifs: [
    'Donner le rôle de la carte mère et du processeur.',
    'Distinguer RAM (volatile) et ROM (démarrage).',
    'Classer un périphérique : entrée, sortie, entrée-sortie.',
    'Convertir et comparer des capacités (octet, Ko, Mo, Go).',
  ],
  chapterId: 'architecture',
  notions: ['materiel'],
  competencyId: 'info.archi.decrire',
  sousChapitre: 'informatique/architecture/composants-internes-unite-centrale',
  review: 'pending',
  variantes: {
    'q-role': ['v-role'],
    'q-memoire': ['v-memoire'],
    'q-peripheriques': ['v-peripheriques'],
    'q-capacite': ['v-capacite'],
  },
  limite: 'On utilise 1 Ko = 1 024 octets (convention du cours) ; le fonctionnement interne du processeur n’est pas détaillé.',

  deroule: [
    { kind: 'explication', id: 'e-composants' },
    { kind: 'question', id: 'q-role' },
    { kind: 'question', id: 'q-memoire' },
    { kind: 'explication', id: 'e-peripheriques' },
    { kind: 'question', id: 'q-peripheriques' },
    { kind: 'question', id: 'q-capacite' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-composants',
      titre: 'Dans l’unité centrale',
      approches: [
        {
          titre: 'Chaque pièce a un rôle',
          texte: 'Tu connais l’ordinateur de l’extérieur : écran, clavier, et le boîtier appelé UNITÉ CENTRALE. À l’intérieur :\n\n• la CARTE MÈRE relie tous les composants par ses bus et connecteurs ;\n• le PROCESSEUR (CPU) exécute les instructions ; sa fréquence se mesure en GHz ;\n• la MÉMOIRE VIVE (RAM) garde les programmes et données en cours d’utilisation. Elle est rapide mais VOLATILE : effacée à l’extinction.\n\n• La MÉMOIRE MORTE (ROM) contient le programme de démarrage (BIOS/UEFI), conservé hors tension ;\n• les MÉMOIRES DE MASSE (disque dur, SSD) gardent durablement les fichiers.',
        },
        {
          titre: 'Plus simplement',
          texte: 'CPU : il calcule. RAM : le bureau de travail, vidé le soir. Disque : l’armoire où l’on range. ROM : la notice de démarrage.',
        },
      ],
      exemple: { enonce: 'On écrit un devoir sans l’enregistrer, puis coupure de courant.', etapes: ['Le texte était seulement en RAM.', 'RAM volatile : le texte est perdu.'] },
    },
    {
      id: 'e-peripheriques',
      titre: 'Périphériques et capacités',
      approches: [
        {
          titre: 'Ce qui est branché autour',
          texte: 'Tu connais maintenant l’intérieur. Un PÉRIPHÉRIQUE est un matériel relié à l’unité centrale :\n• d’ENTRÉE (il envoie des données vers l’ordinateur) : clavier, souris, scanner, microphone ;\n• de SORTIE (il reçoit des données) : écran, imprimante, haut-parleurs ;\n• d’ENTRÉE-SORTIE : clé USB, écran tactile, modem.\n\nCapacités : 1 octet = 8 bits ; 1 Ko = 1 024 octets ; 1 Mo = 1 024 Ko ; 1 Go = 1 024 Mo.\nPour comparer, on met tout dans la MÊME unité.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Clé de 8 Go = 8 × 1 024 = 8 192 Mo. 1 500 photos de 4 Mo = 6 000 Mo : ça tient.',
        },
      ],
      exemple: { enonce: 'Un fichier de 3 Mo, en Ko ?', etapes: ['3 × 1 024.', '3 072 Ko.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Carte mère : relie. CPU : exécute. RAM : travail en cours, volatile. ROM : démarrage, non volatile. Disques : stockage durable.\nPériphériques : entrée, sortie, entrée-sortie.\n1 octet = 8 bits ; ×1 024 pour passer à l’unité suivante.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Pour comparer deux capacités, convertis d’abord dans la même unité.',
        },
      ],
      exemple: { enonce: '2 Go en Mo.', etapes: ['2 048 Mo.'] },
    },
    {
      id: 'x-memoire',
      titre: 'RAM volatile, ROM permanente',
      approches: [
        {
          titre: 'Que se passe-t-il à l’extinction ?',
          texte: 'La RAM perd son contenu quand on coupe le courant : on dit qu’elle est volatile. C’est pourquoi il faut ENREGISTRER son travail sur un disque. La ROM, elle, garde son contenu (le programme de démarrage) même éteinte. Les deux ne sont donc pas interchangeables.',
        },
        {
          titre: 'Repère',
          texte: 'RAM = Rapide mais Amnésique. ROM = Reste.',
        },
      ],
      exemple: { enonce: 'Où est le BIOS ?', etapes: ['Dans la ROM, conservé hors tension.'] },
    },
    {
      id: 'x-capacite',
      titre: 'Multiplier par 1 024',
      approches: [
        {
          titre: 'Une unité plus grande vaut 1 024 fois plus',
          texte: 'Pour passer d’une unité à la suivante plus petite, on MULTIPLIE par 1 024 : 1 Go = 1 024 Mo. Pour passer à une unité plus grande, on DIVISE par 1 024. Comparer 8 Go et 6 000 Mo sans conversion, ou diviser au lieu de multiplier, fausse la conclusion.',
        },
        {
          titre: 'Repère',
          texte: 'Go → Mo → Ko → octets : × 1 024 à chaque marche.',
        },
      ],
      exemple: { enonce: '4 Go en Mo.', etapes: ['4 × 1 024 = 4 096 Mo.'] },
    },
  ],

  hypotheses: [
    { id: 'ram-rom', erreurId: 'informatique.architecture.ram-rom-confondues', libelle: 'tu as peut-être confondu la mémoire vive (volatile) et la mémoire morte (démarrage)', sondes: ['s-memoire'], explication: 'x-memoire', transferts: ['t-memoire'] },
    { id: 'conversion', erreurId: 'informatique.architecture.conversion-capacite', libelle: 'tu as peut-être mal converti les capacités (Go, Mo, Ko) avant de comparer', sondes: ['s-capacite'], explication: 'x-capacite', transferts: ['t-capacite'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-role',
      accompagnement: { nouveauxCas: ['v-memoire', 'v-role'] },
      enonce: 'Quel composant exécute les instructions des programmes ?',
      format: { kind: 'choix', choix: ['Le processeur (CPU)', 'La carte mère', 'La mémoire morte', 'Le disque dur'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'role-composant', contexte: 'cpu' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La carte mère relie les composants, elle ne calcule pas.' },
        { si: { choix: 2 }, texte: 'La ROM contient le programme de démarrage.' },
        { si: { choix: 3 }, texte: 'Le disque dur stocke les fichiers.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Le processeur exécute les instructions.',
    },
    {
      id: 'q-memoire',
      accompagnement: { raisonnement: 'r-extinction', guidage: ['g-volatile'], nouveauxCas: ['v-peripheriques', 'v-memoire'] },
      enonce: 'Un élève tape un exposé sans l’enregistrer ; le courant est coupé. Pourquoi perd-il son texte ?',
      format: { kind: 'choix', choix: ['Le texte était en RAM, qui est volatile', 'La ROM s’est effacée', 'Le disque dur est volatile', 'Le processeur a supprimé le fichier'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'distinguer-memoires', contexte: 'coupure' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ram-rom'] }, { si: { choix: 2 }, hypotheses: ['ram-rom'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La ROM n’est pas effacée à l’extinction ; c’est la RAM qui l’est.' },
        { si: { choix: 2 }, texte: 'Le disque conserve les fichiers : le texte n’y avait pas été enregistré.' },
        { si: { choix: 3 }, texte: 'Le processeur ne supprime rien de lui-même.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Non enregistré : il n’était qu’en RAM, volatile.',
    },
    {
      id: 'q-peripheriques',
      accompagnement: { nouveauxCas: ['v-capacite', 'v-peripheriques'] },
      enonce: 'Range chaque périphérique dans sa catégorie.',
      format: {
        kind: 'classement',
        elements: ['Clavier', 'Imprimante', 'Clé USB', 'Microphone', 'Haut-parleurs'],
        categories: [{ id: 'entree', label: 'Entrée' }, { id: 'sortie', label: 'Sortie' }, { id: 'es', label: 'Entrée-sortie' }],
        attendu: ['entree', 'sortie', 'es', 'entree', 'sortie'],
      },
      evaluation: { niveau: 'application', situation: { capacite: 'classer-peripheriques', contexte: 'cinq' } },
      pourquoiFaux: [
        { si: { element: 0, categorie: 'sortie' }, texte: 'Le clavier envoie des données à l’ordinateur : entrée.' },
        { si: { element: 1, categorie: 'entree' }, texte: 'L’imprimante reçoit des données : sortie.' },
        { si: { element: 2, categorie: 'entree' }, texte: 'On lit ET on écrit sur une clé USB : entrée-sortie.' },
        { si: { element: 3, categorie: 'sortie' }, texte: 'Le microphone envoie le son vers l’ordinateur : entrée.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Entrée : vers l’ordinateur ; sortie : depuis l’ordinateur ; clé USB : les deux.',
    },
    {
      id: 'q-capacite',
      accompagnement: { nouveauxCas: ['v-role', 'v-capacite'] },
      enonce: 'Combien de Mo contient une clé USB de 8 Go (1 Go = 1 024 Mo) ?',
      format: { kind: 'nombre', attendu: '8192' },
      evaluation: { niveau: 'application', situation: { capacite: 'convertir-capacite', contexte: 'cle-8go' } },
      indice: 'On multiplie par 1 024.',
      diagnostics: [{ si: { valeur: '8000' }, hypotheses: ['conversion'] }],
      pourquoiFaux: [{ si: { valeur: '8000' }, texte: 'Le cours utilise 1 Go = 1 024 Mo : 8 × 1 024 = 8 192.' }, { si: { valeur: '128' }, texte: 'On multiplie par 1 024, on ne divise pas.' }],
      retourJuste: 'Oui.',
      retourFaux: '8 × 1 024 = 8 192 Mo.',
    },

    // ─── Variantes ───
    {
      id: 'v-role',
      accompagnement: { nouveauxCas: ['v-memoire', 'v-peripheriques'] },
      enonce: 'Quel composant relie tous les autres grâce à ses bus et connecteurs ?',
      format: { kind: 'choix', choix: ['La carte mère', 'Le processeur', 'La RAM', 'L’alimentation'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'role-composant', contexte: 'carte-mere' } },
      retourJuste: 'Oui.',
      retourFaux: 'La carte mère.',
    },
    {
      id: 'v-memoire',
      accompagnement: { nouveauxCas: ['v-peripheriques', 'v-capacite'] },
      enonce: 'Où est stocké le programme de démarrage (BIOS/UEFI), conservé même ordinateur éteint ?',
      format: { kind: 'choix', choix: ['Dans la ROM', 'Dans la RAM', 'Dans le processeur', 'Dans l’imprimante'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'distinguer-memoires', contexte: 'bios' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ram-rom'] }],
      retourJuste: 'Oui.',
      retourFaux: 'ROM : non volatile, programme de démarrage.',
    },
    {
      id: 'v-peripheriques',
      accompagnement: { nouveauxCas: ['v-capacite', 'v-role'] },
      enonce: 'Un écran tactile est un périphérique :',
      format: { kind: 'choix', choix: ['d’entrée-sortie', 'd’entrée seulement', 'de sortie seulement', 'de stockage'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'classer-peripheriques', contexte: 'tactile' } },
      retourJuste: 'Oui : il affiche et reçoit le toucher.',
      retourFaux: 'Il affiche (sortie) et capte le toucher (entrée).',
    },
    {
      id: 'v-capacite',
      accompagnement: { nouveauxCas: ['v-role', 'v-memoire'] },
      enonce: 'Un fichier fait 3 Mo. Combien de Ko (1 Mo = 1 024 Ko) ?',
      format: { kind: 'nombre', attendu: '3072' },
      evaluation: { niveau: 'application', situation: { capacite: 'convertir-capacite', contexte: 'fichier-3mo' } },
      diagnostics: [{ si: { valeur: '3000' }, hypotheses: ['conversion'] }],
      retourJuste: 'Oui.',
      retourFaux: '3 × 1 024 = 3 072 Ko.',
    },

    // ─── Transferts ───
    {
      id: 't-memoire',
      enonce: 'Un vendeur dit : « Avec plus de mémoire vive, vos photos seront gardées pour toujours. » A-t-il raison ?',
      format: { kind: 'choix', choix: ['Non : la RAM est volatile, il faut un disque pour stocker', 'Oui : la RAM garde tout', 'Oui : la RAM est une mémoire morte', 'Non : la RAM ne sert à rien'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'distinguer-memoires', contexte: 'vendeur' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ram-rom'] }, { si: { choix: 2 }, hypotheses: ['ram-rom'] }],
      retourJuste: 'Oui.',
      retourFaux: 'La RAM s’efface : le stockage durable est sur disque.',
    },
    {
      id: 't-capacite',
      enonce: 'Une clé USB de 4 Go contient déjà 3 000 Mo. Combien de Mo restent libres (1 Go = 1 024 Mo) ?',
      format: { kind: 'nombre', attendu: '1096' },
      evaluation: { niveau: 'application', situation: { capacite: 'convertir-capacite', contexte: 'espace-libre' } },
      diagnostics: [{ si: { valeur: '1000' }, hypotheses: ['conversion'] }],
      retourJuste: 'Oui.',
      retourFaux: '4 × 1 024 = 4 096 ; 4 096 − 3 000 = 1 096 Mo.',
    },

    // ─── Sondes ───
    {
      id: 's-memoire',
      enonce: 'La mémoire effacée quand on éteint l’ordinateur est :',
      format: { kind: 'choix', choix: ['la RAM', 'la ROM'], bonne: 0 },
      sonde: { hypothese: 'ram-rom', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'La RAM.',
    },
    {
      id: 's-capacite',
      enonce: 'Pour passer des Go aux Mo, on :',
      format: { kind: 'choix', choix: ['multiplie par 1 024', 'divise par 1 024'], bonne: 0 },
      sonde: { hypothese: 'conversion', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'On multiplie par 1 024.',
    },

    // ─── Appui ───
    {
      id: 'r-extinction',
      appui: 'raisonnement',
      enonce: 'Un texte non enregistré se trouve seulement :',
      format: { kind: 'choix', choix: ['dans la mémoire vive', 'sur le disque dur', 'dans la ROM'], bonne: 0 },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['ram-rom'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Enregistrer, c’est justement l’écrire sur le disque.' },
        { si: { choix: 2 }, texte: 'La ROM ne contient que le programme de démarrage.' },
      ],
      retourJuste: 'Exact : et la RAM s’efface à la coupure.',
      retourFaux: 'Dans la RAM.',
    },
    {
      id: 'g-volatile',
      appui: 'guidage',
      enonce: 'La RAM garde-t-elle son contenu quand le courant est coupé ?',
      format: { kind: 'choix', choix: ['Non, elle est volatile', 'Oui'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ram-rom'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'C’est la ROM qui garde son contenu.' }],
      retourJuste: 'Exact.',
      retourFaux: 'Non : volatile.',
    },
  ],
};
