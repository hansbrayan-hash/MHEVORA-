import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonInfoArchitecture: Lesson = {
  id: 'info-architecture',
  subjectId: 'informatique',
  chapterId: 'architecture',
  notionIds: ['materiel'],
  chapter: 'Architecture matérielle, logicielle et maintenance',
  notion: 'Composants de l’unité centrale, mémoires, périphériques, logiciels système et d’application, sécurité informatique, sauvegarde',
  title: 'Architecture d’un ordinateur et sécurité',
  minutes: 35,
  review: 'pending',
  objectives: [
    'décrire les principaux composants de l’unité centrale et leur rôle',
    'distinguer les types de mémoires et calculer une capacité',
    'distinguer logiciel système et logiciel d’application',
    'proposer des mesures de sécurité et de maintenance d’un poste de travail',
  ],
  blocks: [
    { type: 'section', title: 'Le matériel' },
    {
      type: 'list', items: [
        'Carte mère : relie tous les composants grâce à ses bus et connecteurs.',
        'Processeur (CPU) : exécute les instructions ; il contient l’unité arithmétique et logique (UAL), l’unité de commande et des registres. Sa fréquence s’exprime en GHz.',
        'Mémoire vive (RAM) : stocke les programmes et données en cours d’utilisation ; elle est rapide mais volatile (effacée à l’extinction).',
        'Mémoire morte (ROM) : contient le programme de démarrage (BIOS ou UEFI) ; elle n’est pas effacée à l’extinction.',
        'Mémoires de masse : disque dur (HDD), disque SSD, clé USB ; elles conservent durablement les fichiers.',
        'Alimentation, carte graphique, carte réseau, ventilation.',
      ],
    },
    { type: 'definition', term: 'Périphérique', text: 'Matériel relié à l’unité centrale. Périphériques d’entrée : clavier, souris, scanner, microphone. De sortie : écran, imprimante, haut-parleurs. D’entrée-sortie : clé USB, écran tactile, modem.' },
    { type: 'formula', formula: '1 octet = 8 bits\n1 Ko = 1 024 octets\n1 Mo = 1 024 Ko      1 Go = 1 024 Mo', caption: 'Unités de capacité (les fabricants utilisent souvent 1 Ko = 1 000 octets)' },
    {
      type: 'example', title: 'Capacité de stockage', statement: 'Une clé USB de 8 Go peut-elle contenir 1 500 photos de 4 Mo chacune ?',
      steps: ['Taille totale des photos : 1 500 × 4 = 6 000 Mo.', '8 Go = 8 × 1 024 = 8 192 Mo.'],
      result: 'Oui : 6 000 Mo < 8 192 Mo ; il restera environ 2 Go de libre.',
    },

    { type: 'section', title: 'Les logiciels' },
    { type: 'definition', term: 'Logiciel système', text: 'Il gère le matériel et sert d’intermédiaire avec l’utilisateur. Le principal est le système d’exploitation (Windows, Linux, Android, macOS) : il gère les fichiers, la mémoire, les processus et les périphériques (grâce aux pilotes).' },
    { type: 'definition', term: 'Logiciel d’application', text: 'Il permet de réaliser une tâche précise : traitement de texte, tableur, navigateur web, logiciel de dessin, jeu.' },
    { type: 'note', kind: 'remarque', text: 'Un logiciel libre peut être utilisé, étudié, modifié et redistribué (LibreOffice, Linux) ; un logiciel propriétaire est soumis à une licence restrictive.' },

    { type: 'section', title: 'Sécurité et maintenance' },
    { type: 'list', items: ['Virus, vers, chevaux de Troie, rançongiciels, logiciels espions : les logiciels malveillants.', 'Hameçonnage (phishing) : faux messages qui cherchent à voler mots de passe ou codes.', 'Pannes matérielles, coupures de courant, vol ou perte de l’appareil.'] },
    {
      type: 'method', title: 'Sécuriser un poste de travail', steps: [
        'Installer un antivirus et le mettre à jour régulièrement.',
        'Activer le pare-feu, qui filtre les connexions réseau.',
        'Mettre à jour le système d’exploitation et les logiciels.',
        'Utiliser des mots de passe longs et différents pour chaque compte.',
        'Sauvegarder régulièrement ses fichiers sur un autre support (disque externe, cloud).',
        'Protéger le matériel des surtensions (onduleur, parafoudre) et de la poussière.',
      ],
    },
    { type: 'note', kind: 'attention', text: 'Ne jamais ouvrir une pièce jointe ou un lien reçu d’un expéditeur inconnu, et ne jamais communiquer un mot de passe, même à une personne qui prétend être un technicien.' },

    {
      type: 'summary', items: [
        'CPU : exécute ; RAM : volatile ; ROM : démarrage ; disques : stockage durable.',
        '1 octet = 8 bits ; 1 Go = 1 024 Mo.',
        'Système d’exploitation (logiciel système) et logiciels d’application.',
        'Sécurité : antivirus, pare-feu, mises à jour, mots de passe solides, sauvegardes.',
      ],
    },
  ],
};
