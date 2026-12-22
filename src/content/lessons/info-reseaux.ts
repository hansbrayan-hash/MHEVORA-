import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonInfoReseaux: Lesson = {
  id: 'info-reseaux',
  subjectId: 'informatique',
  chapterId: 'reseaux',
  notionIds: ['reseaux'],
  chapter: 'Réseaux informatiques',
  notion: 'Types et topologies de réseaux, équipements, adressage IPv4, classes, masque, adresse réseau et de diffusion, configuration d’un LAN',
  title: 'Réseaux informatiques',
  minutes: 45,
  review: 'pending',
  objectives: [
    'distinguer les types de réseaux et les topologies',
    'connaître le rôle des équipements réseau',
    'déterminer la classe, le masque, l’adresse réseau et l’adresse de diffusion d’une adresse IPv4',
    'calculer le nombre d’hôtes d’un réseau',
    'configurer et tester un petit réseau local',
  ],
  blocks: [
    { type: 'section', title: 'Généralités' },
    { type: 'definition', term: 'Réseau informatique', text: 'Ensemble d’équipements reliés entre eux pour échanger des informations et partager des ressources (fichiers, imprimante, connexion Internet).' },
    { type: 'list', items: ['PAN : réseau personnel (quelques mètres, Bluetooth).', 'LAN : réseau local (une salle, un établissement).', 'MAN : réseau métropolitain (une ville).', 'WAN : réseau étendu (pays, continent ; Internet est le plus grand).'] },
    { type: 'list', items: ['Topologie en bus : tous les postes sur un même câble.', 'Topologie en anneau : chaque poste relié à deux voisins.', 'Topologie en étoile : tous les postes reliés à un équipement central (la plus utilisée).', 'Topologie maillée : plusieurs chemins possibles entre deux nœuds.'] },

    { type: 'section', title: 'Les équipements' },
    {
      type: 'list', items: [
        'Carte réseau : identifiée par une adresse physique unique (adresse MAC).',
        'Concentrateur (hub) : renvoie les données vers tous les postes.',
        'Commutateur (switch) : envoie les données seulement au poste destinataire.',
        'Routeur : relie des réseaux différents (par exemple le LAN et Internet) et choisit le chemin.',
        'Point d’accès Wi-Fi, modem, câbles à paires torsadées (RJ45), fibre optique.',
      ],
    },
    { type: 'definition', term: 'Protocole', text: 'Ensemble de règles de communication. TCP/IP est la famille de protocoles d’Internet ; HTTP sert au web, DNS traduit les noms de domaine en adresses IP, DHCP attribue automatiquement les adresses IP.' },

    { type: 'section', title: 'Adressage IPv4' },
    { type: 'text', text: 'Une adresse IPv4 est codée sur 32 bits, écrite en quatre octets décimaux séparés par des points (de 0 à 255) : 192.168.1.10. Elle comprend une partie réseau et une partie hôte, séparées grâce au masque de sous-réseau.' },
    {
      type: 'list', items: [
        'Classe A : premier octet de 1 à 126, masque par défaut 255.0.0.0 (/8).',
        'Classe B : premier octet de 128 à 191, masque 255.255.0.0 (/16).',
        'Classe C : premier octet de 192 à 223, masque 255.255.255.0 (/24).',
      ],
    },
    {
      type: 'method', title: 'Analyser une adresse', steps: [
        'Adresse réseau : ET logique bit à bit entre l’adresse et le masque (les bits d’hôte à 0).',
        'Adresse de diffusion (broadcast) : tous les bits d’hôte à 1.',
        'Nombre d’hôtes : 2ⁿ − 2, où n est le nombre de bits d’hôte (on retire l’adresse réseau et l’adresse de diffusion).',
      ],
    },
    {
      type: 'example', title: 'Adresse avec un masque /26', statement: 'Un poste a l’adresse 192.168.1.70 avec le masque 255.255.255.192 (/26). Détermine l’adresse réseau, l’adresse de diffusion et le nombre d’hôtes possibles.',
      steps: ['/26 : 26 bits pour le réseau, 32 − 26 = 6 bits pour les hôtes.', 'Le dernier octet avance par blocs de 2⁶ = 64 : 0, 64, 128, 192. 70 est dans le bloc 64 à 127.', 'Nombre d’hôtes : 2⁶ − 2 = 62.'],
      result: 'Réseau 192.168.1.64 ; diffusion 192.168.1.127 ; 62 hôtes (de .65 à .126).',
    },
    { type: 'note', kind: 'remarque', text: 'Les plages 10.0.0.0/8, 172.16.0.0/12 et 192.168.0.0/16 sont privées : utilisées dans les LAN, elles ne circulent pas directement sur Internet.' },

    { type: 'section', title: 'Configurer et tester un LAN' },
    { type: 'method', title: 'Étapes', steps: ['Relier chaque poste au commutateur avec un câble RJ45.', 'Donner à chaque poste une adresse IP unique dans le même réseau, le même masque et, si besoin, la passerelle (l’adresse du routeur) et un serveur DNS ; ou activer le DHCP.', 'Vérifier la configuration, puis tester la connexion.'] },
    { type: 'code', language: 'Invite de commandes', code: 'ipconfig\nping 192.168.1.1', caption: 'ipconfig (ifconfig ou ip a sous Linux) affiche la configuration ; ping vérifie qu’un poste répond.' },

    {
      type: 'summary', items: [
        'LAN, MAN, WAN ; topologie en étoile la plus courante.',
        'Commutateur : à l’intérieur d’un réseau ; routeur : entre réseaux.',
        'IPv4 : 32 bits ; classes A (/8), B (/16), C (/24).',
        'Réseau = adresse ET masque ; hôtes = 2ⁿ − 2.',
        'Tester avec ipconfig et ping.',
      ],
    },
  ],
};
