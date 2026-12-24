import type { Seance } from '@/tutor/types';

/**
 * SÉANCE INFORMATIQUE — Réseaux, sous-chapitre « configuration d'un réseau local ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : adresse IPv4, masque et adresse réseau (séance précédente).
 */

export const SEANCE_INFO_RESEAUX_CONFIGURATION: Seance = {
  id: 'seance-info-reseaux-configuration',
  titre: 'Configurer et tester un réseau local',
  subjectId: 'informatique',
  objectif: 'Configurer un poste d’un LAN (adresse IP unique dans le même réseau, masque, passerelle, DNS, ou DHCP), reconnaître les plages d’adresses privées et tester la connexion avec ipconfig et ping.',
  objectifs: [
    'Ordonner les étapes de mise en place d’un LAN.',
    'Choisir une adresse IP valide pour un nouveau poste.',
    'Donner le rôle de la passerelle.',
    'Tester avec ipconfig et ping.',
  ],
  chapterId: 'reseaux',
  notions: ['reseaux'],
  competencyId: 'info.reseaux.adressage',
  sousChapitre: 'informatique/reseaux/configuration-reseau-local',
  review: 'pending',
  variantes: {
    'q-etapes': ['v-etapes'],
    'q-adresse': ['v-adresse'],
    'q-passerelle': ['v-passerelle'],
    'q-test': ['v-test'],
  },
  limite: 'Petit réseau local en IPv4 ; le Wi-Fi sécurisé et le routage avancé ne sont pas traités.',

  deroule: [
    { kind: 'explication', id: 'e-configurer' },
    { kind: 'question', id: 'q-etapes' },
    { kind: 'question', id: 'q-adresse' },
    { kind: 'explication', id: 'e-tester' },
    { kind: 'question', id: 'q-passerelle' },
    { kind: 'question', id: 'q-test' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-configurer',
      titre: 'Mettre un poste dans le réseau',
      approches: [
        {
          titre: 'Les réglages d’un poste',
          texte: 'Tu sais trouver l’adresse réseau avec le masque. Pour monter un LAN :\n1. relier chaque poste au commutateur (câble RJ45) ;\n2. donner à chaque poste une adresse IP UNIQUE dans le MÊME réseau, le même masque, la PASSERELLE (adresse du routeur, pour sortir du réseau) et un serveur DNS — ou activer le DHCP qui fait tout automatiquement ;\n3. vérifier, puis tester.\n\nLes plages 10.0.0.0/8, 172.16.0.0/12 et 192.168.0.0/16 sont PRIVÉES : utilisées dans les LAN, elles ne circulent pas directement sur Internet.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Réseau 192.168.1.0/24, routeur en .1 : un nouveau poste peut prendre 192.168.1.20, masque 255.255.255.0, passerelle 192.168.1.1.',
        },
      ],
      exemple: { enonce: 'Deux postes en 192.168.1.20 : que se passe-t-il ?', etapes: ['Conflit d’adresses.', 'Chaque adresse doit être unique.'] },
    },
    {
      id: 'e-tester',
      titre: 'Vérifier et tester',
      approches: [
        {
          titre: 'ipconfig et ping',
          texte: 'Tu sais configurer un poste. Pour vérifier :\n• ipconfig (Windows ; ifconfig ou ip a sous Linux) AFFICHE la configuration : adresse IP, masque, passerelle ;\n• ping suivi d’une adresse VÉRIFIE qu’un autre équipement répond.\n\nMéthode : ping de la passerelle d’abord (le réseau local fonctionne-t-il ?), puis d’une adresse extérieure (la sortie vers Internet fonctionne-t-elle ?).',
        },
        {
          titre: 'Plus simplement',
          texte: 'ipconfig : « qui suis-je ? ». ping : « es-tu là ? ».',
        },
      ],
      exemple: { enonce: 'ping 192.168.1.1 répond, ping vers Internet ne répond pas.', etapes: ['Le LAN marche.', 'Le problème est après la passerelle (routeur, connexion).'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Câbler → configurer (IP unique, même réseau, masque, passerelle, DNS ou DHCP) → tester.\nPasserelle : routeur, pour sortir du LAN.\nipconfig affiche ; ping teste.\nPlages privées : 10/8, 172.16/12, 192.168/16.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Une adresse de poste n’est ni l’adresse réseau, ni la diffusion, ni celle d’un autre poste.',
        },
      ],
      exemple: { enonce: 'Réseau 192.168.1.0/24.', etapes: ['Postes possibles : .1 à .254.'] },
    },
    {
      id: 'x-adresse',
      titre: 'Même réseau, adresse libre',
      approches: [
        {
          titre: 'Trois conditions',
          texte: 'L’adresse d’un nouveau poste doit : avoir la MÊME partie réseau que les autres (sinon il ne les voit pas sans routeur) ; ne pas être déjà utilisée (sinon conflit) ; ne pas être l’adresse réseau ni la diffusion (réservées).',
        },
        {
          titre: 'Repère',
          texte: 'Avec /24 : mêmes trois premiers octets, dernier entre 1 et 254, libre.',
        },
      ],
      exemple: { enonce: 'LAN 192.168.1.0/24 ; 192.168.2.15 ?', etapes: ['Troisième octet différent : autre réseau.', 'Refusé.'] },
    },
    {
      id: 'x-outil',
      titre: 'Afficher ou tester',
      approches: [
        {
          titre: 'Deux commandes, deux rôles',
          texte: 'ipconfig ne contacte personne : il montre seulement les réglages du poste. Pour savoir si un autre équipement répond, il faut ping. Inversement, ping ne montre pas l’adresse de son propre poste.',
        },
        {
          titre: 'Repère',
          texte: 'Lire sa configuration : ipconfig. Tester une liaison : ping.',
        },
      ],
      exemple: { enonce: 'Connaître sa passerelle.', etapes: ['ipconfig.'] },
    },
  ],

  hypotheses: [
    { id: 'adresse-hors-reseau', erreurId: 'informatique.reseaux.adresse-hors-reseau', libelle: 'tu as peut-être choisi une adresse hors du réseau, déjà prise ou réservée', sondes: ['s-adresse'], explication: 'x-adresse', transferts: ['t-adresse'] },
    { id: 'ipconfig-ping', erreurId: 'informatique.reseaux.ipconfig-ping', libelle: 'tu as peut-être confondu ipconfig (afficher) et ping (tester)', sondes: ['s-test'], explication: 'x-outil', transferts: ['t-test'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-etapes',
      accompagnement: { nouveauxCas: ['v-adresse', 'v-etapes'] },
      enonce: 'Range dans l’ordre les étapes de mise en place d’un petit LAN.',
      format: { kind: 'ordre', etapes: ['Relier chaque poste au commutateur', 'Configurer l’adresse IP, le masque et la passerelle', 'Vérifier avec ipconfig', 'Tester avec ping'] },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'etapes-lan', contexte: 'salle' } },
      retourJuste: 'Oui.',
      retourFaux: 'Câbler, configurer, vérifier, tester.',
    },
    {
      id: 'q-adresse',
      accompagnement: { raisonnement: 'r-reseau', guidage: ['g-octet'], nouveauxCas: ['v-passerelle', 'v-adresse'] },
      enonce: 'LAN 192.168.1.0/24 ; le routeur est en 192.168.1.1 et un poste en 192.168.1.10. Quelle adresse donner à un nouveau poste ?',
      format: { kind: 'choix', choix: ['192.168.1.25', '192.168.2.25', '192.168.1.10', '192.168.1.255'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'choisir-adresse', contexte: 'nouveau-poste' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['adresse-hors-reseau'] }, { si: { choix: 2 }, hypotheses: ['adresse-hors-reseau'] }, { si: { choix: 3 }, hypotheses: ['adresse-hors-reseau'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le troisième octet change : c’est un autre réseau.' },
        { si: { choix: 2 }, texte: 'Déjà utilisée : conflit d’adresses.' },
        { si: { choix: 3 }, texte: '.255 est l’adresse de diffusion, réservée.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Même réseau, libre, non réservée : 192.168.1.25.',
    },
    {
      id: 'q-passerelle',
      accompagnement: { nouveauxCas: ['v-test', 'v-passerelle'] },
      enonce: 'À quoi sert la passerelle configurée sur un poste ?',
      format: { kind: 'choix', choix: ['À sortir du réseau local (vers Internet) par le routeur', 'À donner un nom au poste', 'À relier les postes d’une même salle', 'À protéger contre les virus'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'passerelle', contexte: 'role' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le nom du poste se règle ailleurs.' },
        { si: { choix: 2 }, texte: 'C’est le rôle du commutateur.' },
        { si: { choix: 3 }, texte: 'C’est le rôle de l’antivirus.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'La passerelle est l’adresse du routeur.',
    },
    {
      id: 'q-test',
      accompagnement: { nouveauxCas: ['v-etapes', 'v-test'] },
      enonce: 'Quelle commande vérifie que le poste 192.168.1.30 répond ?',
      format: { kind: 'choix', choix: ['ping 192.168.1.30', 'ipconfig', 'dir', 'format'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'tester-reseau', contexte: 'ping' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ipconfig-ping'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'ipconfig affiche ta propre configuration ; il ne contacte pas l’autre poste.' },
        { si: { choix: 2 }, texte: 'dir liste des fichiers.' },
        { si: { choix: 3 }, texte: 'format efface un disque !' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'ping teste une liaison.',
    },

    // ─── Variantes ───
    {
      id: 'v-etapes',
      accompagnement: { nouveauxCas: ['v-adresse', 'v-passerelle'] },
      enonce: 'Quel service évite de configurer l’adresse IP de chaque poste à la main ?',
      format: { kind: 'choix', choix: ['DHCP', 'DNS', 'HTTP', 'ping'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'etapes-lan', contexte: 'dhcp' } },
      retourJuste: 'Oui.',
      retourFaux: 'DHCP.',
    },
    {
      id: 'v-adresse',
      accompagnement: { nouveauxCas: ['v-passerelle', 'v-test'] },
      enonce: 'Laquelle est une adresse PRIVÉE, utilisable dans un LAN ?',
      format: { kind: 'choix', choix: ['192.168.0.12', '8.8.8.8', '41.202.1.5', '200.1.1.1'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'choisir-adresse', contexte: 'privee' } },
      retourJuste: 'Oui : plage 192.168.0.0/16.',
      retourFaux: '192.168.x.x est privée.',
    },
    {
      id: 'v-passerelle',
      accompagnement: { nouveauxCas: ['v-test', 'v-etapes'] },
      enonce: 'Dans un LAN, la passerelle par défaut est en général l’adresse :',
      format: { kind: 'choix', choix: ['du routeur', 'du commutateur', 'de l’imprimante', 'du serveur DNS public'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'passerelle', contexte: 'routeur' } },
      retourJuste: 'Oui.',
      retourFaux: 'Du routeur.',
    },
    {
      id: 'v-test',
      accompagnement: { nouveauxCas: ['v-etapes', 'v-adresse'] },
      enonce: 'Quelle commande affiche l’adresse IP et la passerelle de son propre poste sous Windows ?',
      format: { kind: 'choix', choix: ['ipconfig', 'ping', 'cd', 'copy'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'tester-reseau', contexte: 'ipconfig' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ipconfig-ping'] }],
      retourJuste: 'Oui.',
      retourFaux: 'ipconfig.',
    },

    // ─── Transferts ───
    {
      id: 't-adresse',
      enonce: 'Dans le LAN 10.0.0.0/8 d’une entreprise, un technicien donne 192.168.1.5 à un nouvel ordinateur. Celui-ci ne voit aucun autre poste. Pourquoi ?',
      format: { kind: 'choix', choix: ['Son adresse n’est pas dans le même réseau', 'Le câble est trop neuf', 'Il manque un antivirus', 'L’écran est éteint'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'choisir-adresse', contexte: 'entreprise' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['adresse-hors-reseau'] }],
      retourJuste: 'Oui.',
      retourFaux: '192.168… n’appartient pas au réseau 10.0.0.0/8.',
    },
    {
      id: 't-test',
      enonce: 'Un élève veut savoir si l’imprimante réseau (192.168.1.50) est joignable. Il tape ipconfig. Bon choix ?',
      format: { kind: 'choix', choix: ['Non : il faut ping 192.168.1.50', 'Oui : ipconfig contacte l’imprimante', 'Oui : ipconfig suffit toujours', 'Non : il faut redémarrer'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'tester-reseau', contexte: 'imprimante' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ipconfig-ping'] }, { si: { choix: 2 }, hypotheses: ['ipconfig-ping'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Tester un équipement : ping.',
    },

    // ─── Sondes ───
    {
      id: 's-adresse',
      enonce: 'LAN 192.168.1.0/24. L’adresse 192.168.3.8 est-elle dans ce réseau ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'adresse-hors-reseau', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Non : troisième octet différent.',
    },
    {
      id: 's-test',
      enonce: 'Pour savoir si un autre poste répond, on utilise :',
      format: { kind: 'choix', choix: ['ping', 'ipconfig'], bonne: 0 },
      sonde: { hypothese: 'ipconfig-ping', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'ping.',
    },

    // ─── Appui ───
    {
      id: 'r-reseau',
      appui: 'raisonnement',
      enonce: 'Avec /24, quels octets doivent être identiques pour tous les postes du LAN ?',
      format: { kind: 'choix', choix: ['Les trois premiers', 'Seulement le premier', 'Les quatre'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['adresse-hors-reseau'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '/24 = 24 bits = trois octets pour le réseau.' },
        { si: { choix: 2 }, texte: 'Quatre octets identiques : même adresse, conflit.' },
      ],
      retourJuste: 'Exact : 192.168.1.x.',
      retourFaux: 'Les trois premiers.',
    },
    {
      id: 'g-octet',
      appui: 'guidage',
      enonce: 'Le dernier octet du nouveau poste doit être compris entre 1 et 254 et :',
      format: { kind: 'choix', choix: ['différent de 1 et de 10', 'égal à 10'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['adresse-hors-reseau'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: '.10 est déjà pris : conflit.' }],
      retourJuste: 'Exact : 192.168.1.25 convient.',
      retourFaux: 'Libre : ni .1 ni .10.',
    },
  ],
};
