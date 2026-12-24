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
  // FIN
};
