import type { TexteErreur } from './erreurDeSeance';

/**
 * Textes d'analyse des erreurs fréquentes des séances d'informatique, rangés par séance puis par hypothèse
 * (identifiants de src/content/seances/info-*.ts). Rédigés par MHÉVORA, à relire par un enseignant.
 * La détection, la preuve de correction et la source sont lues dans la séance (erreurDeSeance).
 */
export const TEXTES_ERREURS_INFORMATIQUE: Record<string, Record<string, TexteErreur>> = {
  'seance-info-archi-composants': {
    'ram-rom': {
      categorie: 'comprehension-notion', natures: ['conception-erronee'],
      description: 'Confondre la mémoire vive, volatile, et la mémoire morte, qui contient le programme de démarrage.',
      raisonnementErrone: 'Toute mémoire garderait son contenu une fois l’ordinateur éteint.',
      difficulte: 'Les deux mémoires portent un nom proche mais ont des rôles opposés.',
      bonneDemarche: 'RAM : travail en cours, effacée à l’extinction ; ROM : démarrage, conservée.',
      strategie: 'Se demander ce qui reste quand on coupe le courant.',
      niveau: 'comprehension', critere: 'La perte d’un travail non enregistré est expliquée par la RAM.',
      justification: 'Attribuer la perte d’un texte non enregistré à la ROM révèle la confusion.',
    },
    'conversion': {
      categorie: 'mesure-grandeurs', natures: ['procedure'],
      description: 'Mal convertir les capacités de stockage entre Go, Mo et Ko avant de les comparer.',
      raisonnementErrone: 'On passerait d’une unité à l’autre en multipliant par 1 000 ou en divisant.',
      difficulte: 'La convention du cours utilise 1 024 et le sens de conversion doit être choisi.',
      bonneDemarche: 'Vers une unité plus petite, multiplier par 1 024 ; comparer dans la même unité.',
      strategie: 'Écrire la chaîne Go → Mo → Ko → octets avant de calculer.',
      niveau: 'application', critere: 'La capacité convertie est exacte et comparée dans une seule unité.',
      justification: 'Trouver 8 000 Mo pour 8 Go révèle l’erreur de convention.',
    },
  },
  'seance-info-archi-logiciels': {
    'systeme-application': {
      categorie: 'comprehension-notion', natures: ['lacune'],
      description: 'Confondre un logiciel système avec un logiciel d’application.',
      raisonnementErrone: 'Tout programme installé serait une application.',
      difficulte: 'Le système d’exploitation et les pilotes sont peu visibles pour l’utilisateur.',
      bonneDemarche: 'Gérer la machine : système ; réaliser une tâche : application.',
      strategie: 'Se demander si le logiciel fonctionne sans système d’exploitation.',
      niveau: 'application', critere: 'Chaque logiciel est rangé dans la bonne famille.',
      justification: 'Ranger Windows parmi les applications révèle la lacune.',
    },
    'libre-gratuit': {
      categorie: 'comprehension-notion', natures: ['conception-erronee'],
      description: 'Penser qu’un logiciel libre est simplement un logiciel gratuit.',
      raisonnementErrone: 'Le mot « libre » désignerait le prix.',
      difficulte: 'La notion de licence et de droits d’usage est abstraite.',
      bonneDemarche: 'Libre : utiliser, étudier, modifier et redistribuer.',
      strategie: 'Regarder ce que la licence permet, pas le prix.',
      niveau: 'connaissance', critere: 'Le logiciel libre est défini par ses droits.',
      justification: 'Choisir un logiciel gratuit à licence fermée comme libre révèle la conception.',
    },
  },
  'seance-info-archi-securite': {
    'antivirus-parefeu': {
      categorie: 'comprehension-notion', natures: ['interference'],
      description: 'Confondre le rôle de l’antivirus et celui du pare-feu.',
      raisonnementErrone: 'Les deux logiciels feraient la même chose contre « les virus ».',
      difficulte: 'Les deux sont des outils de sécurité installés sur le même poste.',
      bonneDemarche: 'Antivirus : fichiers et programmes malveillants ; pare-feu : connexions réseau.',
      strategie: 'Se demander si la menace est un fichier ou une connexion.',
      niveau: 'connaissance', critere: 'Chaque outil est associé à la bonne menace.',
      justification: 'Attribuer au pare-feu la suppression des virus révèle la confusion.',
    },
    'meme-support': {
      categorie: 'methode-demarche', natures: ['conception-erronee'],
      description: 'Croire qu’une copie sur le même disque constitue une sauvegarde suffisante.',
      raisonnementErrone: 'Deux copies protégeraient toujours, où qu’elles soient.',
      difficulte: 'Le risque principal touche le support lui-même : panne, vol, perte.',
      bonneDemarche: 'Copier régulièrement sur un autre support (disque externe, cloud).',
      strategie: 'Imaginer la perte du support et vérifier ce qui reste.',
      niveau: 'comprehension', critere: 'La sauvegarde proposée survit à la perte du support principal.',
      justification: 'Proposer un second dossier du même disque révèle la conception.',
    },
  },
  'seance-info-tableur-references': {
    'recopie-fixe': {
      categorie: 'comprehension-notion', natures: ['conception-erronee'],
      description: 'Penser qu’une référence relative reste identique quand on recopie la formule.',
      raisonnementErrone: 'Une formule recopiée serait une copie exacte du texte.',
      difficulte: 'Le tableur mémorise la position relative des cellules, pas leur adresse.',
      bonneDemarche: 'Décaler chaque référence sans $ du même nombre de lignes et de colonnes que la formule.',
      strategie: 'Recopier mentalement la formule une ligne plus bas.',
      niveau: 'comprehension', critere: 'La formule recopiée est prévue correctement.',
      justification: 'Prévoir =B2+C2 en D3 révèle la conception.',
    },
    'oubli-dollar': {
      categorie: 'notation-formalisme', natures: ['procedure'],
      description: 'Oublier de bloquer avec $ une cellule commune à toutes les lignes.',
      raisonnementErrone: 'La cellule du taux resterait visée sans précaution.',
      difficulte: 'L’erreur n’apparaît qu’après la recopie, souvent sous forme de zéros.',
      bonneDemarche: 'Écrire la cellule commune en référence absolue ($E$1).',
      strategie: 'Repérer les valeurs écrites une seule fois et utilisées partout.',
      niveau: 'application', critere: 'La cellule commune est bloquée et les données de ligne restent relatives.',
      justification: 'Écrire =B2*(1+E1) puis recopier révèle l’oubli.',
    },
  },
  'seance-info-tableur-fonctions': {
    'ordre-si': {
      categorie: 'methode-demarche', natures: ['procedure'],
      description: 'Mal ordonner les tests d’un SI imbriqué, si bien qu’un cas n’est jamais atteint.',
      raisonnementErrone: 'L’ordre des conditions n’aurait pas d’importance.',
      difficulte: 'Le second test n’est lu que si le premier est faux.',
      bonneDemarche: 'Tester d’abord le seuil le plus bas, puis placer le second SI dans la partie si faux.',
      strategie: 'Essayer la formule avec une valeur de chaque catégorie.',
      niveau: 'application', critere: 'Chaque valeur test tombe dans la bonne catégorie.',
      justification: 'Commencer par D2<12 révèle l’erreur d’ordre.',
    },
    'colonne-recherche': {
      categorie: 'methode-demarche', natures: ['procedure'],
      description: 'Compter le numéro de colonne de RECHERCHEV à partir de la colonne A de la feuille.',
      raisonnementErrone: 'Le numéro de colonne serait celui de la feuille.',
      difficulte: 'Le comptage commence à la première colonne du tableau choisi.',
      bonneDemarche: 'Numéroter les colonnes du tableau à partir de 1.',
      strategie: 'Écrire au-dessus de chaque colonne du tableau son numéro.',
      niveau: 'application', critere: 'Le numéro de colonne renvoie la bonne information.',
      justification: 'Donner 10 pour la colonne J d’un tableau H:J révèle l’erreur.',
    },
  },
  'seance-info-tableur-graphiques': {
    'graphique-inadapte': {
      categorie: 'interpretation', natures: ['lacune'],
      description: 'Choisir un graphique d’après son allure plutôt que d’après le message à montrer.',
      raisonnementErrone: 'Tous les graphiques montreraient la même chose.',
      difficulte: 'Chaque type de graphique répond à une question précise.',
      bonneDemarche: 'Évolution : courbe ; comparaison : histogramme ; parts : secteurs ; lien : nuage.',
      strategie: 'Formuler le message en une phrase avant de choisir.',
      niveau: 'application', critere: 'Le graphique choisi correspond au message.',
      justification: 'Proposer un camembert pour une évolution sur plusieurs années révèle la lacune.',
    },
    'filtre-supprime': {
      categorie: 'comprehension-notion', natures: ['conception-erronee'],
      description: 'Croire qu’un filtre supprime les lignes qu’il masque.',
      raisonnementErrone: 'Ce qui n’est plus affiché aurait disparu.',
      difficulte: 'L’affichage change sans que les données changent.',
      bonneDemarche: 'Un filtre masque ; retirer le filtre réaffiche toutes les lignes.',
      strategie: 'Retirer le filtre pour vérifier que les données sont intactes.',
      niveau: 'comprehension', critere: 'Le filtre est distingué de la suppression.',
      justification: 'Craindre d’avoir effacé des élèves après un filtre révèle la conception.',
    },
  },
  // FIN
};
