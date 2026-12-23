import type { TexteErreur } from './erreurDeSeance';

/**
 * Textes d'analyse des erreurs fréquentes des séances de physique, rangés par séance puis par hypothèse
 * (identifiants de src/content/seances/physique-*.ts). Rédigés par MHÉVORA, à relire par un enseignant.
 * La détection, la preuve de correction et la source sont lues dans la séance (erreurDeSeance).
 */
export const TEXTES_ERREURS_PHYSIQUE: Record<string, Record<string, TexteErreur>> = {
  'seance-physique-champs-gravitation': {
    'inverse-lineaire': {
      categorie: 'application-loi', natures: ['conception-erronee'],
      description: 'Diviser la force de gravitation par 2 quand la distance double (au lieu de 4), en oubliant le carré de la distance.',
      raisonnementErrone: 'La force serait « inversement proportionnelle » à la distance, comme une simple proportion.',
      difficulte: 'La loi en 1/d² fait varier la force comme le carré de la distance, ce qui n’est pas intuitif.',
      bonneDemarche: 'Remplacer d par k·d dans d², puis diviser la force par k².',
      strategie: 'Calculer (2d)² = 4d² explicitement avant de conclure.',
      niveau: 'comprehension', critere: 'Les variations de force et de champ avec la distance suivent 1/d².',
      justification: 'Une force divisée par 2 (ou par 3) quand la distance double (ou triple) montre l’oubli du carré.',
    },
    'distance-sol': {
      categorie: 'mesure-grandeurs', natures: ['lacune'],
      description: 'Prendre l’altitude h comme distance dans la loi de gravitation, au lieu de la distance au centre R + h.',
      raisonnementErrone: 'La distance « à la Terre » serait mesurée depuis le sol.',
      difficulte: 'La loi porte sur la distance entre les centres des corps.',
      bonneDemarche: 'Écrire d = R + h, puis g(h) = g₀ R² / (R + h)².',
      strategie: 'Contrôler le cas h = 0 : la distance doit valoir R.',
      niveau: 'application', critere: 'Les distances utilisées en altitude valent R + h.',
      justification: 'Un résultat qui correspond à d = h montre que le rayon a été oublié.',
    },
  },
  'seance-physique-champs-electrostatique': {
    'signe-charge': {
      categorie: 'application-loi', natures: ['conception-erronee'],
      description: 'Donner à la force électrique le sens du champ pour une charge négative (électron).',
      raisonnementErrone: 'Une force aurait toujours le sens du champ qui la crée.',
      difficulte: 'F = qE dépend du signe de q : multiplier par un nombre négatif inverse le sens.',
      bonneDemarche: 'Regarder le signe de q : positif, même sens que E ; négatif, sens opposé.',
      strategie: 'Relier au fait qu’un électron est attiré par la plaque positive.',
      niveau: 'comprehension', critere: 'Le sens de la force électrique tient compte du signe de la charge.',
      justification: 'Choisir le sens du champ pour un électron révèle l’oubli du signe.',
    },
    'd-en-cm': {
      categorie: 'mesure-grandeurs', natures: ['inattention'],
      description: 'Calculer E = U / d avec d en centimètres : 200 V et 4 cm donnent 50 au lieu de 5000 V/m.',
      raisonnementErrone: 'La formule s’appliquerait avec les nombres donnés, quelle que soit l’unité.',
      difficulte: 'L’unité V/m impose la distance en mètres.',
      bonneDemarche: 'Convertir d en mètres, puis diviser.',
      strategie: 'Écrire l’unité de chaque grandeur avant le calcul.',
      niveau: 'application', critere: 'Les champs calculés sont en V/m avec d en mètres.',
      justification: 'Un résultat 100 fois trop petit montre d en centimètres.',
    },
  },
  'seance-physique-champs-magnetique': {
    'angle-oublie': {
      categorie: 'application-loi', natures: ['lacune'],
      description: 'Calculer une force de Laplace (ou de Lorentz) maximale alors que le fil (ou la vitesse) est parallèle au champ.',
      raisonnementErrone: 'La formule serait toujours F = I L B, quelle que soit l’orientation.',
      difficulte: 'Le facteur |sin α| traduit que seule la partie perpendiculaire au champ compte.',
      bonneDemarche: 'Repérer l’angle entre le fil (ou v) et B, puis multiplier par |sin α|.',
      strategie: 'Comparer les deux cas extrêmes : perpendiculaire (sin = 1) et parallèle (sin = 0).',
      niveau: 'comprehension', critere: 'Les forces calculées tiennent compte de l’angle avec le champ.',
      justification: 'Donner I L B pour un fil parallèle au champ montre l’oubli de sin α.',
    },
    'lorentz-accelere': {
      categorie: 'comprehension-notion', natures: ['conception-erronee'],
      description: 'Croire que la force de Lorentz fait accélérer ou freiner une particule chargée.',
      raisonnementErrone: 'Toute force changerait la valeur de la vitesse.',
      difficulte: 'Une force perpendiculaire à la vitesse change seulement la direction du mouvement.',
      bonneDemarche: 'Remarquer que la force de Lorentz est toujours perpendiculaire à v : la valeur de v reste constante.',
      strategie: 'Comparer au mouvement circulaire uniforme (rond-point à vitesse constante).',
      niveau: 'comprehension', critere: 'La valeur de la vitesse est jugée constante dans un champ magnétique seul.',
      justification: 'Répondre que la vitesse augmente ou s’annule révèle la confusion.',
    },
  },
  // FIN
};
