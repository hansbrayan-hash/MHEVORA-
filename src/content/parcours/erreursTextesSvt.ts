import type { TexteErreur } from './erreurDeSeance';

/**
 * Textes d'analyse des erreurs fréquentes des séances de SVTEEHB, rangés par séance puis par hypothèse
 * (identifiants de src/content/seances/svt-*.ts). Rédigés par MHÉVORA, à relire par un enseignant.
 * La détection, la preuve de correction et la source sont lues dans la séance (erreurDeSeance).
 */
export const TEXTES_ERREURS_SVT: Record<string, Record<string, TexteErreur>> = {
  'seance-svt-osmose': {
    'sens-inverse': {
      categorie: 'comprehension-notion', natures: ['conception-erronee'],
      description: 'Penser que l’eau va vers le milieu le moins concentré, ou que ce sont les solutés qui traversent la membrane.',
      raisonnementErrone: 'Le sel ou le sucre passerait d’un côté à l’autre pour égaliser.',
      difficulte: 'La membrane semi-perméable retient les solutés ; seule l’eau se déplace.',
      bonneDemarche: 'Repérer le milieu hypertonique : l’eau va vers lui.',
      strategie: 'Écrire la concentration de chaque milieu avant de prévoir le sens.',
      niveau: 'application', critere: 'Le sens du passage de l’eau est correctement prévu.',
      justification: 'Dire que le sucre sort du tube révèle la conception.',
    },
    'hypo-hyper': {
      categorie: 'notation-formalisme', natures: ['interference'],
      description: 'Inverser les termes hypotonique et hypertonique.',
      raisonnementErrone: 'Hypotonique désignerait le milieu le plus concentré.',
      difficulte: 'Les deux mots se ressemblent et se définissent l’un par rapport à l’autre.',
      bonneDemarche: 'Hyper : plus de solutés ; hypo : moins de solutés que l’autre milieu.',
      strategie: 'Associer « hyper » à « plus », comme dans hypermarché.',
      niveau: 'comprehension', critere: 'Chaque milieu est correctement nommé.',
      justification: 'Appeler hypertonique la solution la moins sucrée révèle l’inversion.',
    },
  },
  'seance-svt-plasmolyse': {
    'milieu-plasmolyse': {
      categorie: 'application-loi', natures: ['conception-erronee'],
      description: 'Associer la plasmolyse à un milieu hypotonique au lieu d’hypertonique.',
      raisonnementErrone: 'La cellule perdrait son eau dans l’eau pure.',
      difficulte: 'Il faut appliquer le sens de l’osmose à la cellule et à son milieu.',
      bonneDemarche: 'Plasmolyse : milieu extérieur hypertonique, sortie d’eau de la vacuole.',
      strategie: 'Comparer la concentration du milieu à celle de la vacuole.',
      niveau: 'comprehension', critere: 'Le milieu provoquant la plasmolyse est identifié.',
      justification: 'Prévoir une plasmolyse dans l’eau distillée révèle la conception.',
    },
    'paroi-retractee': {
      categorie: 'interpretation', natures: ['lacune'],
      description: 'Penser que la paroi se rétracte lors de la plasmolyse.',
      raisonnementErrone: 'Toute la cellule rétrécirait en perdant son eau.',
      difficulte: 'Distinguer au microscope la paroi rigide de la membrane qui se décolle.',
      bonneDemarche: 'La paroi garde sa forme ; la vacuole se rétracte et la membrane se décolle.',
      strategie: 'Repérer le contour de la cellule avant et après.',
      niveau: 'comprehension', critere: 'L’aspect d’une cellule plasmolysée est correctement décrit.',
      justification: 'Dessiner une paroi rétrécie révèle la lacune.',
    },
  },
  'seance-svt-turgescence': {
    'milieu-turgescence': {
      categorie: 'application-loi', natures: ['conception-erronee'],
      description: 'Associer la turgescence à un milieu hypertonique au lieu d’hypotonique.',
      raisonnementErrone: 'Une cellule gonflerait dans une solution très concentrée.',
      difficulte: 'Il faut appliquer le sens de l’osmose : l’eau entre si le milieu est plus dilué.',
      bonneDemarche: 'Turgescence : milieu hypotonique, entrée d’eau dans la vacuole.',
      strategie: 'Comparer la concentration du milieu à celle de la vacuole.',
      niveau: 'connaissance', critere: 'Le milieu provoquant la turgescence est identifié.',
      justification: 'Prévoir une turgescence dans l’eau salée révèle la conception.',
    },
    'vegetale-eclate': {
      categorie: 'comprehension-notion', natures: ['lacune'],
      description: 'Penser qu’une cellule végétale éclate en milieu hypotonique, comme un globule rouge.',
      raisonnementErrone: 'Toute cellule qui se gorge d’eau finirait par éclater.',
      difficulte: 'Le rôle mécanique de la paroi n’est pas pris en compte.',
      bonneDemarche: 'La paroi rigide résiste à la pression : seule une cellule sans paroi éclate.',
      strategie: 'Se demander d’abord si la cellule possède une paroi.',
      niveau: 'comprehension', critere: 'Le rôle de la paroi est correctement expliqué.',
      justification: 'Dire qu’une cellule de feuille éclate dans l’eau pure révèle la lacune.',
    },
  },
  'seance-svt-transport': {
    'proteine-actif': {
      categorie: 'comprehension-notion', natures: ['conception-erronee'],
      description: 'Considérer qu’un transport est actif dès qu’il utilise une protéine, sans regarder le sens du gradient.',
      raisonnementErrone: 'Passer par un transporteur demanderait de l’énergie.',
      difficulte: 'La diffusion facilitée utilise aussi des protéines, sans énergie.',
      bonneDemarche: 'Regarder le sens : contre le gradient, le transport est actif et consomme de l’ATP.',
      strategie: 'Comparer d’abord les concentrations des deux côtés de la membrane.',
      niveau: 'application', critere: 'Le transport actif est reconnu par son sens.',
      justification: 'Classer en transport actif un glucose qui suit son gradient révèle la conception.',
    },
    'diffusion-atp': {
      categorie: 'comprehension-notion', natures: ['lacune'],
      description: 'Penser que la diffusion consomme de l’ATP.',
      raisonnementErrone: 'Tout passage à travers la membrane coûterait de l’énergie.',
      difficulte: 'La diffusion est spontanée dans le sens du gradient.',
      bonneDemarche: 'Seul le transport actif, contre le gradient, consomme de l’ATP.',
      strategie: 'Se demander si la substance descend ou remonte son gradient.',
      niveau: 'comprehension', critere: 'Le caractère passif de la diffusion est reconnu.',
      justification: 'Dire que l’entrée d’O₂ dans le sang consomme de l’ATP révèle la lacune.',
    },
  },
  'seance-svt-respiration': {
    'tout-mitochondrie': {
      categorie: 'comprehension-notion', natures: ['conception-erronee'],
      description: 'Penser que toute la respiration, glycolyse comprise, a lieu dans la mitochondrie.',
      raisonnementErrone: 'La mitochondrie étant la centrale énergétique, toutes les étapes s’y dérouleraient.',
      difficulte: 'La glycolyse, commune à la respiration et à la fermentation, est cytoplasmique.',
      bonneDemarche: 'Glycolyse : cytoplasme ; Krebs : matrice ; chaîne respiratoire : membrane interne.',
      strategie: 'Se rappeler que la fermentation, sans mitochondrie, commence aussi par la glycolyse.',
      niveau: 'comprehension', critere: 'Chaque étape est située dans son compartiment.',
      justification: 'Placer la glycolyse dans la matrice révèle la conception.',
    },
    'fermentation-rentable': {
      categorie: 'application-loi', natures: ['interference'],
      description: 'Confondre les rendements en ATP de la respiration et de la fermentation.',
      raisonnementErrone: 'Utiliser 36 ATP par glucose pour une fermentation, ou soustraire au lieu de diviser.',
      difficulte: 'Associer chaque processus à son rendement et choisir la bonne opération.',
      bonneDemarche: 'Respiration : environ 36 ATP ; fermentation : 2 ATP par glucose.',
      strategie: 'Écrire le rendement de chaque processus avant de calculer.',
      niveau: 'application', critere: 'Le nombre d’ATP est correctement calculé.',
      justification: 'Trouver 180 ATP pour 5 glucoses fermentés révèle la confusion.',
    },
  },
  // FIN
};
