import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonMathsStatistiques: Lesson = {
  id: 'maths-statistiques',
  subjectId: 'maths',
  chapterId: 'statistiques',
  notionIds: ['serie-double', 'ajustement'],
  chapter: 'Statistique à deux variables',
  notion: 'Séries statistiques doubles, nuage de points, point moyen, covariance, droites de régression, coefficient de corrélation linéaire',
  title: 'Statistique à deux variables',
  minutes: 40,
  review: 'pending',
  objectives: [
    'représenter une série double par un nuage de points',
    'calculer le point moyen, les variances et la covariance',
    'déterminer une droite de régression par la méthode des moindres carrés',
    'interpréter le coefficient de corrélation linéaire',
    'faire une estimation à partir d’un ajustement',
  ],
  blocks: [
    { type: 'section', title: 'Série double et nuage de points' },
    { type: 'definition', term: 'Série statistique double', text: 'On étudie deux caractères x et y sur une même population de n individus. On obtient n couples (xᵢ ; yᵢ), représentés dans un repère par n points : c’est le nuage de points.' },
    { type: 'definition', term: 'Point moyen', text: 'Le point moyen G a pour coordonnées les moyennes des deux caractères :' },
    { type: 'formula', formula: 'x̄ = (1/n) Σ xᵢ      ȳ = (1/n) Σ yᵢ', caption: 'G(x̄ ; ȳ)' },

    { type: 'section', title: 'Variance et covariance' },
    { type: 'formula', formula: 'V(x) = (1/n) Σ xᵢ² − x̄²      σ(x) = √V(x)', caption: 'Variance et écart type de x' },
    { type: 'formula', formula: 'cov(x, y) = (1/n) Σ xᵢyᵢ − x̄ ȳ', caption: 'Covariance de x et y' },
    { type: 'note', kind: 'remarque', text: 'Si la série est donnée par un tableau à double entrée avec des effectifs nᵢⱼ, chaque produit est pondéré par son effectif et on divise par l’effectif total N.' },

    { type: 'section', title: 'Ajustement linéaire' },
    { type: 'text', text: 'Quand le nuage a une forme allongée, on cherche une droite qui le résume. La méthode des moindres carrés choisit la droite qui rend minimale la somme des carrés des écarts verticaux entre les points et la droite.' },
    { type: 'property', kind: 'propriete', title: 'Droite de régression de y en x', text: 'Elle a pour équation y = ax + b avec :', formula: 'a = cov(x, y) / V(x)      b = ȳ − a x̄' },
    { type: 'property', kind: 'propriete', title: 'Droite de régression de x en y', text: 'Elle a pour équation x = a′y + b′ avec :', formula: 'a′ = cov(x, y) / V(y)      b′ = x̄ − a′ ȳ' },
    { type: 'note', kind: 'astuce', text: 'Les deux droites de régression passent toujours par le point moyen G : c’est une bonne vérification de tes calculs.' },
    { type: 'property', kind: 'propriete', title: 'Coefficient de corrélation linéaire', text: 'Il est compris entre −1 et 1 et a le signe de la covariance :', formula: 'r = cov(x, y) / (σ(x) σ(y))' },
    { type: 'list', items: ['Plus |r| est proche de 1, plus les points sont proches d’une droite.', 'On considère souvent l’ajustement linéaire justifié quand |r| ≥ 0,87 (soit r² ≥ 0,75), mais ce seuil dépend de l’énoncé.', 'r > 0 : les deux caractères varient dans le même sens ; r < 0 : en sens contraires.'] },

    { type: 'section', title: 'Un exemple complet' },
    {
      type: 'example', title: 'Ventes et publicité',
      statement: 'Une boutique note ses dépenses de publicité x (en dizaines de milliers de FCFA) et ses ventes y (en centaines de milliers de FCFA) sur 5 mois : (1 ; 3), (2 ; 5), (3 ; 6), (4 ; 8), (5 ; 13).',
      steps: [
        'Point moyen : x̄ = 15/5 = 3 et ȳ = 35/5 = 7, donc G(3 ; 7).',
        'V(x) = (1 + 4 + 9 + 16 + 25)/5 − 3² = 11 − 9 = 2.',
        'cov(x, y) = (3 + 10 + 18 + 32 + 65)/5 − 3 × 7 = 25,6 − 21 = 4,6.',
        'a = 4,6/2 = 2,3 et b = 7 − 2,3 × 3 = 0,1 : y = 2,3x + 0,1.',
        'V(y) = (9 + 25 + 36 + 64 + 169)/5 − 49 = 11,6, donc r = 4,6/√(2 × 11,6) ≈ 0,955.',
        'Estimation pour x = 7 : y ≈ 2,3 × 7 + 0,1 = 16,2.',
      ],
      result: 'r ≈ 0,955 : l’ajustement linéaire est justifié ; on peut espérer environ 1 620 000 FCFA de ventes pour 70 000 FCFA de publicité.',
    },
    { type: 'note', kind: 'attention', text: 'Une estimation loin des valeurs observées (extrapolation) est moins fiable. Une forte corrélation ne prouve pas qu’un caractère est la cause de l’autre.' },

    {
      type: 'summary', items: [
        'Point moyen G(x̄ ; ȳ).',
        'V(x) = moyenne des carrés − carré de la moyenne ; cov = moyenne des produits − produit des moyennes.',
        'Régression de y en x : a = cov/V(x), b = ȳ − a x̄ ; la droite passe par G.',
        'r = cov/(σ(x)σ(y)), entre −1 et 1 ; |r| proche de 1 ⇒ bon ajustement.',
      ],
    },
  ],
};
