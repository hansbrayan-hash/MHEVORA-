import type { Seance } from '@/tutor/types';

/**
 * SÉANCE INFORMATIQUE — Réseaux, sous-chapitre « adressage IPv4 (classes, masque) ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : 1 octet = 8 bits (chapitre Architecture) et les puissances de 2.
 */

export const SEANCE_INFO_RESEAUX_IPV4: Seance = {
  id: 'seance-info-reseaux-ipv4',
  titre: 'Adressage IPv4 : classes et masque',
  subjectId: 'informatique',
  objectif: 'Lire une adresse IPv4 (4 octets, 32 bits), trouver sa classe et son masque par défaut, déterminer l’adresse réseau et l’adresse de diffusion, et calculer le nombre d’hôtes 2ⁿ − 2.',
  objectifs: [
    'Reconnaître une adresse IPv4 valide.',
    'Trouver la classe et le masque par défaut.',
    'Déterminer l’adresse réseau et l’adresse de diffusion.',
    'Calculer le nombre d’hôtes : 2ⁿ − 2.',
  ],
  chapterId: 'reseaux',
  notions: ['reseaux'],
  competencyId: 'info.reseaux.adressage',
  sousChapitre: 'informatique/reseaux/adressage-ipv4',
  review: 'pending',
  variantes: {
    'q-classe': ['v-classe'],
    'q-reseau': ['v-reseau'],
    'q-hotes': ['v-hotes'],
    'q-valide': ['v-valide'],
  },
  limite: 'IPv4 seulement ; découpage en sous-réseaux limité au dernier octet.',

  deroule: [
    { kind: 'explication', id: 'e-adresse' },
    { kind: 'question', id: 'q-valide' },
    { kind: 'question', id: 'q-classe' },
    { kind: 'explication', id: 'e-calculs' },
    { kind: 'question', id: 'q-reseau' },
    { kind: 'question', id: 'q-hotes' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-adresse',
      titre: 'Quatre octets et un masque',
      approches: [
        {
          titre: 'Adresse, classe, masque',
          texte: 'Tu sais qu’un octet vaut 8 bits. Une adresse IPv4 fait 32 bits, écrite en QUATRE octets décimaux de 0 à 255 séparés par des points : 192.168.1.10.\nElle a une partie RÉSEAU et une partie HÔTE (le poste), séparées par le MASQUE.\n\nClasse d’après le premier octet :\n• A : 1 à 126, masque 255.0.0.0 (/8) ;\n• B : 128 à 191, masque 255.255.0.0 (/16) ;\n• C : 192 à 223, masque 255.255.255.0 (/24).\n/24 signifie : 24 bits pour le réseau.',
        },
        {
          titre: 'Plus simplement',
          texte: '192.168.1.10 : premier octet 192 → classe C, masque 255.255.255.0 ; réseau 192.168.1, poste n° 10.',
        },
      ],
      exemple: { enonce: 'Classe de 10.5.3.2 ?', etapes: ['Premier octet 10, entre 1 et 126.', 'Classe A, masque 255.0.0.0.'] },
    },
    {
      id: 'e-calculs',
      titre: 'Réseau, diffusion, nombre d’hôtes',
      approches: [
        {
          titre: 'Trois calculs',
          texte: 'Tu sais lire le masque. Ensuite :\n• ADRESSE RÉSEAU : bits d’hôte mis à 0 (ET logique avec le masque) ;\n• ADRESSE DE DIFFUSION : bits d’hôte mis à 1 ;\n• NOMBRE D’HÔTES : 2ⁿ − 2, n = nombre de bits d’hôte (on retire l’adresse réseau et la diffusion).\n\nAvec /24 : n = 32 − 24 = 8 ; 192.168.1.10 a pour réseau 192.168.1.0, pour diffusion 192.168.1.255, et 2⁸ − 2 = 254 hôtes.',
        },
        {
          titre: 'Avec un masque /26',
          texte: '192.168.1.70 /26 : 6 bits d’hôte, blocs de 2⁶ = 64 (0, 64, 128, 192). 70 est dans 64–127 : réseau .64, diffusion .127, 62 hôtes.',
        },
      ],
      exemple: { enonce: '172.16.5.9 /16.', etapes: ['Réseau 172.16.0.0.', 'Diffusion 172.16.255.255.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'IPv4 : 4 octets de 0 à 255 (32 bits).\nA : 1–126 (/8) ; B : 128–191 (/16) ; C : 192–223 (/24).\nRéseau : bits d’hôte à 0 ; diffusion : bits d’hôte à 1 ; hôtes : 2ⁿ − 2.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Un poste ne peut pas avoir l’adresse réseau ni l’adresse de diffusion.',
        },
      ],
      exemple: { enonce: '/24.', etapes: ['254 hôtes.'] },
    },
    {
      id: 'x-hotes',
      titre: 'Retirer deux adresses',
      approches: [
        {
          titre: '2ⁿ − 2',
          texte: 'Avec n bits d’hôte, il existe 2ⁿ combinaisons. Deux sont réservées : tous les bits à 0 (adresse réseau) et tous à 1 (diffusion). Il reste 2ⁿ − 2 adresses pour les postes. Oublier le « − 2 » donne un poste de trop ; prendre les bits réseau au lieu des bits d’hôte donne un résultat absurde.',
        },
        {
          titre: 'Repère',
          texte: 'n = 32 − longueur du masque.',
        },
      ],
      exemple: { enonce: '/27.', etapes: ['n = 5.', '2⁵ − 2 = 30 hôtes.'] },
    },
    {
      id: 'x-reseau',
      titre: 'Bits d’hôte à zéro',
      approches: [
        {
          titre: 'Garder la partie réseau',
          texte: 'L’adresse réseau garde la partie réseau de l’adresse et met la partie hôte à 0. Avec /24, on garde les trois premiers octets et le dernier devient 0. Mettre le dernier octet à 255 donne l’adresse de DIFFUSION, pas l’adresse réseau.',
        },
        {
          titre: 'Repère',
          texte: 'Réseau : fin à 0. Diffusion : fin à 255 (avec /24).',
        },
      ],
      exemple: { enonce: '192.168.10.37 /24.', etapes: ['Réseau 192.168.10.0.'] },
    },
  ],

  hypotheses: [
    { id: 'hotes-oubli', erreurId: 'informatique.reseaux.nombre-hotes', libelle: 'tu as peut-être oublié de retirer les deux adresses réservées, ou compté les bits réseau', sondes: ['s-hotes'], explication: 'x-hotes', transferts: ['t-hotes'] },
    { id: 'reseau-diffusion', erreurId: 'informatique.reseaux.reseau-diffusion', libelle: 'tu as peut-être confondu l’adresse réseau (bits d’hôte à 0) et l’adresse de diffusion (bits d’hôte à 1)', sondes: ['s-reseau'], explication: 'x-reseau', transferts: ['t-reseau'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-valide',
      accompagnement: { nouveauxCas: ['v-classe', 'v-valide'] },
      enonce: 'Laquelle est une adresse IPv4 valide ?',
      format: { kind: 'choix', choix: ['192.168.1.25', '192.168.1.256', '192.168.1', '300.10.2.1'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'adresse-valide', contexte: 'quatre' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Un octet ne dépasse pas 255.' },
        { si: { choix: 2 }, texte: 'Il faut quatre octets.' },
        { si: { choix: 3 }, texte: '300 dépasse 255.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Quatre octets de 0 à 255.',
    },
    {
      id: 'q-classe',
      accompagnement: { nouveauxCas: ['v-reseau', 'v-classe'] },
      enonce: 'Quelle est la classe de l’adresse 172.20.4.8 ?',
      format: { kind: 'choix', choix: ['B', 'A', 'C', 'D'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'classe-masque', contexte: '172' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Classe A : premier octet de 1 à 126.' },
        { si: { choix: 2 }, texte: 'Classe C : de 192 à 223.' },
        { si: { choix: 3 }, texte: '172 est entre 128 et 191.' },
      ],
      retourJuste: 'Oui : masque 255.255.0.0.',
      retourFaux: '172 ∈ [128 ; 191] : classe B.',
    },
    {
      id: 'q-reseau',
      accompagnement: { nouveauxCas: ['v-hotes', 'v-reseau'] },
      enonce: 'Un poste a l’adresse 192.168.10.37 avec le masque 255.255.255.0. Quelle est l’adresse du réseau ?',
      format: { kind: 'choix', choix: ['192.168.10.0', '192.168.10.255', '192.168.0.0', '192.168.10.37'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'adresse-reseau', contexte: 'slash24' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['reseau-diffusion'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '.255 : bits d’hôte à 1, c’est l’adresse de diffusion.' },
        { si: { choix: 2 }, texte: 'Avec /24, on garde trois octets, pas deux.' },
        { si: { choix: 3 }, texte: 'C’est l’adresse du poste lui-même.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Dernier octet à 0 : 192.168.10.0.',
    },
    {
      id: 'q-hotes',
      accompagnement: { raisonnement: 'r-bits', guidage: ['g-puissance'], nouveauxCas: ['v-valide', 'v-hotes'] },
      enonce: 'Combien de postes peut-on adresser dans un réseau /24 ?',
      format: { kind: 'nombre', attendu: '254' },
      evaluation: { niveau: 'application', situation: { capacite: 'nombre-hotes', contexte: 'slash24' } },
      indice: 'n = 32 − 24 bits d’hôte ; on calcule 2ⁿ − 2.',
      diagnostics: [{ si: { valeur: '256' }, hypotheses: ['hotes-oubli'] }, { si: { valeur: '255' }, hypotheses: ['hotes-oubli'] }],
      pourquoiFaux: [{ si: { valeur: '256' }, texte: '2⁸ = 256, mais l’adresse réseau et la diffusion sont réservées : 254.' }, { si: { valeur: '24' }, texte: '24 est le nombre de bits réseau.' }],
      retourJuste: 'Oui.',
      retourFaux: '2⁸ − 2 = 254.',
    },

    // ─── Variantes ───
    {
      id: 'v-valide',
      accompagnement: { nouveauxCas: ['v-classe', 'v-reseau'] },
      enonce: 'Combien de bits compte une adresse IPv4 ?',
      format: { kind: 'nombre', attendu: '32' },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'adresse-valide', contexte: 'bits' } },
      retourJuste: 'Oui.',
      retourFaux: '4 octets × 8 bits = 32.',
    },
    {
      id: 'v-classe',
      accompagnement: { nouveauxCas: ['v-reseau', 'v-hotes'] },
      enonce: 'Quel est le masque par défaut de l’adresse 10.0.5.1 ?',
      format: { kind: 'choix', choix: ['255.0.0.0', '255.255.0.0', '255.255.255.0', '255.255.255.255'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'classe-masque', contexte: '10' } },
      retourJuste: 'Oui : classe A.',
      retourFaux: '10 : classe A, masque 255.0.0.0.',
    },
    {
      id: 'v-reseau',
      accompagnement: { nouveauxCas: ['v-hotes', 'v-valide'] },
      enonce: 'Adresse 192.168.1.70, masque /24. Quelle est l’adresse de diffusion ?',
      format: { kind: 'choix', choix: ['192.168.1.255', '192.168.1.0', '192.168.255.255', '192.168.1.70'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'adresse-reseau', contexte: 'diffusion' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['reseau-diffusion'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Bits d’hôte à 1 : .255.',
    },
    {
      id: 'v-hotes',
      accompagnement: { nouveauxCas: ['v-valide', 'v-classe'] },
      enonce: 'Combien d’hôtes dans un réseau /26 ?',
      format: { kind: 'nombre', attendu: '62' },
      evaluation: { niveau: 'application', situation: { capacite: 'nombre-hotes', contexte: 'slash26' } },
      diagnostics: [{ si: { valeur: '64' }, hypotheses: ['hotes-oubli'] }],
      retourJuste: 'Oui.',
      retourFaux: 'n = 6 ; 2⁶ − 2 = 62.',
    },

    // ─── Transferts ───
    {
      id: 't-hotes',
      enonce: 'Un lycée veut un sous-réseau de 25 postes pour sa salle informatique. Un masque /27 suffit-il ? Combien d’hôtes offre-t-il ?',
      format: { kind: 'nombre', attendu: '30' },
      evaluation: { niveau: 'application', situation: { capacite: 'nombre-hotes', contexte: 'salle' } },
      diagnostics: [{ si: { valeur: '32' }, hypotheses: ['hotes-oubli'] }],
      retourJuste: 'Oui : 30 ≥ 25, il suffit.',
      retourFaux: 'n = 5 ; 2⁵ − 2 = 30 : suffisant.',
    },
    {
      id: 't-reseau',
      enonce: 'Le technicien veut donner l’adresse 192.168.5.255 (masque /24) à une imprimante. Est-ce possible ?',
      format: { kind: 'choix', choix: ['Non : c’est l’adresse de diffusion', 'Oui, c’est une adresse comme les autres', 'Non : c’est l’adresse du routeur', 'Oui, si l’imprimante est neuve'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'adresse-reseau', contexte: 'imprimante' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['reseau-diffusion'] }],
      retourJuste: 'Oui.',
      retourFaux: '.255 avec /24 : diffusion, réservée.',
    },

    // ─── Sondes ───
    {
      id: 's-hotes',
      enonce: 'Avec n bits d’hôte, le nombre de postes est :',
      format: { kind: 'choix', choix: ['2ⁿ − 2', '2ⁿ'], bonne: 0 },
      sonde: { hypothese: 'hotes-oubli', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '2ⁿ − 2.',
    },
    {
      id: 's-reseau',
      enonce: 'L’adresse réseau a ses bits d’hôte :',
      format: { kind: 'choix', choix: ['tous à 0', 'tous à 1'], bonne: 0 },
      sonde: { hypothese: 'reseau-diffusion', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Tous à 0.',
    },

    // ─── Appui ───
    {
      id: 'r-bits',
      appui: 'raisonnement',
      enonce: 'Avec un masque /24, combien de bits reste-t-il pour les hôtes ?',
      format: { kind: 'nombre', attendu: '8' },
      diagnostics: [{ si: { valeur: '24' }, hypotheses: ['hotes-oubli'] }],
      pourquoiFaux: [{ si: { valeur: '24' }, texte: '24 bits sont pour le réseau ; 32 − 24 = 8.' }],
      retourJuste: 'Exact : n = 8.',
      retourFaux: '32 − 24 = 8.',
    },
    {
      id: 'g-puissance',
      appui: 'guidage',
      enonce: 'Calcule 2⁸.',
      format: { kind: 'nombre', attendu: '256' },
      pourquoiFaux: [{ si: { valeur: '16' }, texte: '2⁸ = 2 × 2 × … (8 fois) = 256.' }],
      retourJuste: 'Exact : on retire 2 adresses réservées, 254.',
      retourFaux: '256 ; puis 256 − 2 = 254.',
    },
  ],
};
