import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Barycentres, sous-chapitre « Réduction de sommes pondérées » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : technique de calcul. α→MA + β→MB + γ→MC = (α + β + γ)→MG si la somme n'est pas nulle ;
 * vecteur constant si elle est nulle ; fonction scalaire de Leibniz αMA² + βMB² = (α + β)MG² + αGA² + βGB².
 * Erreurs suivies : facteur (α + β + γ) oublié ; somme de coefficients nulle traitée comme un vecteur nul
 * ou dépendant de M.
 * Vérifications : src/tutor/barycentres.test.ts (relations vérifiées sur des points tirés au hasard).
 */

const r = String.raw;

export const SEANCE_MATHS_BARYCENTRES_REDUCTION: Seance = {
  id: 'seance-maths-barycentres-reduction',
  titre: 'Réduire une somme pondérée',
  subjectId: 'maths',
  objectif: 'Réduire une somme vectorielle pondérée et la fonction de Leibniz à l’aide d’un barycentre.',
  objectifs: [
    'Réduire une somme pondérée de vecteurs avec un barycentre.',
    'Traiter le cas où la somme des coefficients est nulle.',
    'Utiliser la fonction de Leibniz.',
  ],
  chapterId: 'barycentres',
  notions: ['barycentre'],
  competencyId: 'maths.barycentre.reduction',
  sousChapitre: 'maths/barycentres/reduction-sommes-ponderees',
  review: 'pending',
  variantes: {
    'q-reduction': ['v-reduction'],
    'q-constant': ['v-constant'],
    'q-chasles': ['v-chasles'],
    'q-choix-g': ['v-choix-g'],
    'q-centre': ['v-centre'],
    'q-pb-norme': ['v-pb-norme'],
    'q-pb-constant': ['v-pb-constant'],
    'q-pb-leibniz': ['v-pb-leibniz'],
  },
  limite: 'Les démonstrations par la relation de Chasles se rédigent sur papier : ici on vérifie les réductions et les calculs.',

  deroule: [
    { kind: 'explication', id: 'e-vectorielle' },
    { kind: 'question', id: 'q-reduction' },
    { kind: 'explication', id: 'e-nul' },
    { kind: 'question', id: 'q-constant' },
    { kind: 'question', id: 'q-chasles' },
    { kind: 'question', id: 'q-choix-g' },
    { kind: 'question', id: 'q-centre' },
    { kind: 'explication', id: 'e-leibniz' },
    { kind: 'question', id: 'q-pb-norme' },
    { kind: 'question', id: 'q-pb-constant' },
    { kind: 'question', id: 'q-pb-leibniz' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-r', titre: 'Deux points', texte: 'AB = 6. G est le barycentre de {(A, 1) ; (B, 2)}, donc AG = 4 et GB = 2. M est un point du plan.' },
    { id: 'c-s', titre: 'Deux autres points', texte: 'AB = 4. G est le barycentre de {(A, 3) ; (B, 1)}, donc AG = 1 et GB = 3. M est un point du plan.' },
  ],

  explications: [
    {
      id: 'e-vectorielle',
      titre: 'Remplacer une somme par un seul vecteur',
      approches: [
        {
          titre: 'Somme des coefficients non nulle',
          texte: 'Si α + β + γ ≠ 0 et G est le barycentre :\n$\\alpha\\vec{MA} + \\beta\\vec{MB} + \\gamma\\vec{MC} = (\\alpha + \\beta + \\gamma)\\vec{MG}$.\nNe pas oublier le facteur α + β + γ.\n\nPourquoi : on écrit $\\vec{MA} = \\vec{MG} + \\vec{GA}$ (Chasles) pour chaque point ; les $\\vec{GA}$ pondérés font $\\vec{0}$ par définition de G.\n\nExemple : G centre de gravité de ABC, $\\vec{MA} + \\vec{MB} + \\vec{MC} = 3\\vec{MG}$.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Trois flèches de M vers A, B, C se remplacent par une seule flèche de M vers G, multipliée par la somme des poids.',
        },
      ],
      exemple: { enonce: 'Réduis $2\\vec{MA} + 3\\vec{MB}$.', etapes: ['2 + 3 = 5, non nul : il y a un barycentre.', 'G barycentre de {(A, 2) ; (B, 3)}.', '$2\\vec{MA} + 3\\vec{MB} = 5\\vec{MG}$.'] },
    },
    {
      id: 'e-nul',
      titre: 'Quand la somme des coefficients est nulle',
      approches: [
        {
          titre: 'Un vecteur constant',
          texte: 'Si α + β + γ = 0, il n’y a pas de barycentre, et le vecteur ne dépend pas de M. On le calcule en choisissant un M commode (souvent l’un des points).\n\nExemple : $\\vec{MA} − \\vec{MB}$ = $\\vec{MA} + \\vec{BM}$ = $\\vec{BM} + \\vec{MA}$ = $\\vec{BA}$ (Chasles), pour tout M.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Quand les poids s’annulent, il n’y a pas de point d’équilibre : la somme est une flèche fixe. On la calcule en plaçant M à l’endroit le plus pratique.',
        },
      ],
      exemple: { enonce: 'Réduis $\\vec{MA} + \\vec{MB} − 2\\vec{MC}$.', etapes: ['1 + 1 − 2 = 0 : vecteur constant.', 'On choisit M = C : $\\vec{CA} + \\vec{CB} − 2\\vec{CC}$.', 'Le vecteur vaut $\\vec{CA} + \\vec{CB}$, pour tout M.'] },
    },
    {
      id: 'e-leibniz',
      titre: 'La fonction de Leibniz',
      approches: [
        {
          titre: 'La formule, et ce qu’elle dit',
          texte: 'Si α + β ≠ 0 et G est le barycentre de {(A, α) ; (B, β)} :\n$\\alpha MA^{2} + \\beta MB^{2} = (\\alpha + \\beta)MG^{2} + \\alpha GA^{2} + \\beta GB^{2}$.\n\nAvec α + β > 0, la quantité est la plus petite quand M = G ; elle vaut alors αGA² + βGB².\nElle ne dépend que de la distance MG : ses lignes de niveau sont des cercles de centre G.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Une somme de carrés de distances se ramène à une seule distance, MG. Elle est la plus petite quand M est au point d’équilibre G.',
        },
      ],
      exemple: { enonce: 'AB = 6, G barycentre de {(A, 1) ; (B, 2)} : minimum de MA² + 2MB².', etapes: ['$\\vec{AG}$ = 2/3 $\\vec{AB}$ : AG = 4 et GB = 2.', 'MA² + 2MB² = 3MG² + 1 × 16 + 2 × 4 = 3MG² + 24.', 'Minimum 24, atteint pour M = G.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Vecteurs',
          texte: 'Somme des coefficients s ≠ 0 : la somme vaut s$\\vec{MG}$. Somme nulle : vecteur constant, calculé avec un point M commode.',
        },
        {
          titre: 'Carrés',
          texte: 'αMA² + βMB² = (α + β)MG² + αGA² + βGB² : tout se ramène à la distance MG.',
        },
      ],
      exemple: { enonce: r`$\vec{MA} + \vec{MB} - 2\vec{MC}$.`, etapes: ['1 + 1 − 2 = 0 : vecteur constant.', r`M = C : $\vec{CA} + \vec{CB}$.`] },
    },
    {
      id: 'x-facteur',
      titre: 'Le facteur α + β + γ',
      approches: [
        {
          titre: 'Le piège',
          texte: r`$2\vec{MA} + 3\vec{MB}$ n’est pas $\vec{MG}$ : c’est $5\vec{MG}$.` + '\n\n' + 'Si MG = 2, la norme vaut 5 × 2 = 10, pas 2.',
        },
        {
          titre: 'Le contrôle',
          texte: r`Prendre M = A : $3\vec{AB}$ d’un côté, $5\vec{AG}$ de l’autre. Avec $\vec{AG} = \frac{3}{5}\vec{AB}$, les deux sont égaux.`,
        },
      ],
      exemple: { enonce: 'G centre de gravité de ABC, MG = 4.', etapes: [r`$\vec{MA} + \vec{MB} + \vec{MC} = 3\vec{MG}$.`, 'Norme : 12.'] },
    },
    {
      id: 'x-nulle',
      titre: 'Somme nulle : un vecteur constant, pas nul',
      approches: [
        {
          titre: 'Le piège',
          texte: r`Quand les coefficients ont une somme nulle, on ne peut pas introduire de barycentre. Mais le vecteur n’est pas nul pour autant : $2\vec{MA} - 2\vec{MB} = 2\vec{BA}$.` + '\n\n' + 'Sa norme vaut 2AB, quel que soit M.',
        },
        {
          titre: 'La méthode',
          texte: 'Chasles, ou bien un point M commode : pour M = B, on lit directement le vecteur.',
        },
      ],
      exemple: { enonce: r`$3\vec{MA} - 3\vec{MB}$ avec AB = 4.`, etapes: [r`$= 3\vec{BA}$.`, 'Norme 12, pour tout M.'] },
    },
  ],

  hypotheses: [
    { id: 'facteur', erreurId: 'maths.barycentres.reduction-sans-somme', libelle: 'tu as peut-être oublié le facteur égal à la somme des coefficients', sondes: ['s-facteur'], explication: 'x-facteur', transferts: ['t-facteur'] },
    { id: 'nulle', erreurId: 'maths.barycentres.somme-nulle-vecteur-nul', libelle: 'tu as peut-être pensé que le vecteur est nul ou dépend de M quand la somme des coefficients est nulle', sondes: ['s-nulle'], explication: 'x-nulle', transferts: ['t-nulle'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-reduction',
      accompagnement: { nouveauxCas: ['v-constant', 'v-reduction'] },
      enonce: r`α + β + γ ≠ 0 et G est le barycentre de {(A, α) ; (B, β) ; (C, γ)}. Pour tout M, $\alpha\vec{MA} + \beta\vec{MB} + \gamma\vec{MC}$ est égal à :`,
      format: { kind: 'choix', choix: [r`$(\alpha + \beta + \gamma)\vec{MG}$`, r`$\vec{MG}$`, r`$3\vec{MG}$`, r`$\vec{0}$`], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reduction', contexte: 'formule' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['facteur'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as oublié le facteur α + β + γ.' },
        { si: { choix: 2 }, texte: '3 est le nombre de points, pas la somme des coefficients.' },
        { si: { choix: 3 }, texte: 'C’est $\\vec{0}$ seulement si M = G.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: r`La somme vaut $(\alpha + \beta + \gamma)\vec{MG}$.`,
    },
    {
      id: 'q-constant',
      accompagnement: { nouveauxCas: ['v-reduction', 'v-constant'] },
      enonce: r`Si α + β + γ = 0, le vecteur $\alpha\vec{MA} + \beta\vec{MB} + \gamma\vec{MC}$ :`,
      format: { kind: 'choix', choix: ['ne dépend pas du point M', 'est toujours nul', 'est égal à (α + β + γ)$\\vec{MG}$', 'dépend du point M'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'constant', contexte: 'propriete' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nulle'] }, { si: { choix: 3 }, hypotheses: ['nulle'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Constant ne veut pas dire nul : $\\vec{MA} − \\vec{MB} = \\vec{BA}$.' },
        { si: { choix: 2 }, texte: 'Il n’y a pas de barycentre G quand la somme est nulle.' },
        { si: { choix: 3 }, texte: 'Quand la somme est nulle, M disparaît du calcul.' },
      ],
      retourJuste: 'Oui : c’est un vecteur constant.',
      retourFaux: 'Somme des coefficients nulle : le vecteur est le même pour tous les points M (et pas forcément nul).',
    },
    {
      id: 'q-chasles',
      accompagnement: { nouveauxCas: ['v-choix-g', 'v-chasles'] },
      enonce: r`Pourquoi a-t-on $\vec{MA} - \vec{MB} = \vec{BA}$ pour tout point M ?`,
      format: { kind: 'choix', choix: [r`Par Chasles : $\vec{MA} + \vec{BM} = \vec{BM} + \vec{MA} = \vec{BA}$`, 'Parce que M est le milieu de [AB]', 'Parce que A et B ont le même coefficient', 'C’est faux : le vecteur dépend de M'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'constant', contexte: 'chasles' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['nulle'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'C’est vrai pour TOUT point M, pas seulement le milieu.' },
        { si: { choix: 2 }, texte: 'Les coefficients sont 1 et −1, de somme nulle : c’est ça qui compte.' },
        { si: { choix: 3 }, texte: 'C’est vrai : par Chasles, M disparaît.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: r`$-\vec{MB} = \vec{BM}$, puis Chasles : $\vec{BM} + \vec{MA} = \vec{BA}$.`,
    },
    {
      id: 'q-choix-g',
      accompagnement: { nouveauxCas: ['v-chasles', 'v-choix-g'] },
      enonce: r`Pour réduire $3\vec{MA} - \vec{MB}$, on introduit :`,
      format: { kind: 'choix', choix: [r`G barycentre de {(A, 3) ; (B, −1)}, et la somme vaut $2\vec{MG}$`, r`G barycentre de {(A, 3) ; (B, 1)}, et la somme vaut $4\vec{MG}$`, r`le milieu I de [AB], et la somme vaut $2\vec{MI}$`, 'rien : la somme est constante'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'choisir', contexte: 'signe' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['nulle'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le coefficient de B est −1 (signe moins), pas 1.' },
        { si: { choix: 2 }, texte: 'Les coefficients 3 et −1 ne sont pas égaux : pas le milieu.' },
        { si: { choix: 3 }, texte: '3 − 1 = 2 ≠ 0 : il y a un barycentre, la somme n’est pas constante.' },
      ],
      retourJuste: 'Oui : 3 + (−1) = 2.',
      retourFaux: 'On garde les coefficients avec leur signe : 3 et −1, de somme 2.',
    },
    {
      id: 'q-centre',
      accompagnement: { nouveauxCas: ['v-pb-constant', 'v-centre'] },
      enonce: r`G est le centre de gravité du triangle ABC et MG = 4. Que vaut la norme de $\vec{MA} + \vec{MB} + \vec{MC}$ ?`,
      format: { kind: 'nombre', attendu: '12' },
      evaluation: { niveau: 'application', situation: { capacite: 'reduire', contexte: 'centre-gravite' } },
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['facteur'] }],
      retourJuste: 'Oui : 3 × 4.',
      retourFaux: r`$\vec{MA} + \vec{MB} + \vec{MC} = 3\vec{MG}$, de norme 3 × 4 = 12.`,
    },
    {
      id: 'q-pb-norme',
      contexte: 'c-r',
      accompagnement: { nouveauxCas: ['v-pb-constant', 'v-pb-norme'] },
      enonce: r`On suppose MG = 3. Que vaut la norme de $\vec{MA} + 2\vec{MB}$ ?`,
      format: { kind: 'nombre', attendu: '9' },
      evaluation: { niveau: 'application', situation: { capacite: 'reduire', contexte: 'r' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['facteur'] }],
      retourJuste: 'Oui.',
      retourFaux: r`$\vec{MA} + 2\vec{MB} = 3\vec{MG}$, de norme 3 × 3 = 9.`,
    },
    {
      id: 'q-pb-constant',
      contexte: 'c-r',
      accompagnement: { nouveauxCas: ['v-pb-norme', 'v-pb-constant'] },
      enonce: r`Que vaut la norme de $2\vec{MA} - 2\vec{MB}$ ?`,
      format: { kind: 'nombre', attendu: '12' },
      evaluation: { niveau: 'application', situation: { capacite: 'constant-calcul', contexte: 'r' } },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['nulle'] }],
      retourJuste: 'Oui : 2AB, pour tout M.',
      retourFaux: r`$2\vec{MA} - 2\vec{MB} = 2\vec{BA}$, de norme 2 × 6 = 12.`,
    },
    {
      id: 'q-pb-leibniz',
      contexte: 'c-r',
      accompagnement: { nouveauxCas: ['v-pb-norme', 'v-pb-leibniz'] },
      enonce: 'Quelle est la plus petite valeur de MA² + 2MB² quand M parcourt le plan ?',
      format: { kind: 'nombre', attendu: '24' },
      evaluation: { niveau: 'application', situation: { capacite: 'leibniz', contexte: 'r' } },
      retourJuste: 'Oui : atteinte en M = G.',
      retourFaux: 'MA² + 2MB² = 3MG² + GA² + 2GB² = 3MG² + 16 + 8. Minimum 24 en M = G.',
    },

    // ─── Variantes ───
    {
      id: 'v-reduction',
      accompagnement: { nouveauxCas: ['v-constant', 't-facteur'] },
      enonce: r`G est le barycentre de {(A, 2) ; (B, 3)}. Pour tout M, $2\vec{MA} + 3\vec{MB}$ est égal à :`,
      format: { kind: 'choix', choix: [r`$5\vec{MG}$`, r`$\vec{MG}$`, r`$6\vec{MG}$`, r`$\vec{AB}$`], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reduction', contexte: 'deux-points' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['facteur'] }],
      retourJuste: 'Oui.',
      retourFaux: r`2 + 3 = 5 : $5\vec{MG}$.`,
    },
    {
      id: 'v-constant',
      accompagnement: { nouveauxCas: ['v-reduction', 't-nulle'] },
      enonce: r`Le vecteur $\vec{MA} + \vec{MB} - 2\vec{MC}$ :`,
      format: { kind: 'choix', choix: ['ne dépend pas de M', 'est nul pour tout M', 'vaut 0$\\vec{MG}$', 'dépend de M'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'constant', contexte: 'trois-points' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nulle'] }, { si: { choix: 3 }, hypotheses: ['nulle'] }],
      retourJuste: 'Oui : 1 + 1 − 2 = 0.',
      retourFaux: 'Somme des coefficients nulle : vecteur constant, égal à $\\vec{CA}$ + $\\vec{CB}$ (pas nul en général).',
    },
    {
      id: 'v-chasles',
      accompagnement: { nouveauxCas: ['v-choix-g', 't-facteur'] },
      enonce: r`Pour calculer le vecteur constant $\vec{MA} + \vec{MB} - 2\vec{MC}$, on peut prendre :`,
      format: { kind: 'choix', choix: ['n’importe quel point M, par exemple M = C', 'seulement M égal au barycentre', 'seulement M milieu de [AB]', 'aucun point : il n’existe pas'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'constant', contexte: 'point-commode' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nulle'] }],
      retourJuste: 'Oui : on obtient $\\vec{CA}$ + $\\vec{CB}$.',
      retourFaux: 'Le vecteur ne dépend pas de M : on prend un point commode, ici C.',
    },
    {
      id: 'v-choix-g',
      accompagnement: { nouveauxCas: ['v-chasles', 't-nulle'] },
      enonce: r`Pour réduire $\vec{MA} - 3\vec{MB}$, on introduit :`,
      format: { kind: 'choix', choix: [r`G barycentre de {(A, 1) ; (B, −3)}, et la somme vaut $-2\vec{MG}$`, r`G barycentre de {(A, 1) ; (B, 3)}, et la somme vaut $4\vec{MG}$`, r`G barycentre de {(A, 1) ; (B, −3)}, et la somme vaut $\vec{MG}$`, 'rien : la somme est constante'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'choisir', contexte: 'somme-negative' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['facteur'] }],
      retourJuste: 'Oui : 1 − 3 = −2.',
      retourFaux: 'Somme des coefficients : 1 + (−3) = −2, d’où −2$\\vec{MG}$.',
    },
    {
      id: 'v-centre',
      accompagnement: { nouveauxCas: ['v-pb-constant', 't-nulle'] },
      enonce: r`G est le barycentre de {(A, 1) ; (B, 1) ; (C, 2)} et MG = 3. Que vaut la norme de $\vec{MA} + \vec{MB} + 2\vec{MC}$ ?`,
      format: { kind: 'nombre', attendu: '12' },
      evaluation: { niveau: 'application', situation: { capacite: 'reduire', contexte: 'trois-points' } },
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['facteur'] }],
      retourJuste: 'Oui : 4 × 3.',
      retourFaux: r`La somme vaut $4\vec{MG}$, de norme 12.`,
    },
    {
      id: 'v-pb-norme',
      contexte: 'c-s',
      accompagnement: { nouveauxCas: ['v-pb-constant', 't-facteur'] },
      enonce: r`On suppose MG = 2. Que vaut la norme de $3\vec{MA} + \vec{MB}$ ?`,
      format: { kind: 'nombre', attendu: '8' },
      evaluation: { niveau: 'application', situation: { capacite: 'reduire', contexte: 's' } },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['facteur'] }],
      retourJuste: 'Oui.',
      retourFaux: r`$3\vec{MA} + \vec{MB} = 4\vec{MG}$, de norme 8.`,
    },
    {
      id: 'v-pb-constant',
      contexte: 'c-s',
      accompagnement: { nouveauxCas: ['v-pb-norme', 't-nulle'] },
      enonce: r`Que vaut la norme de $3\vec{MA} - 3\vec{MB}$ ?`,
      format: { kind: 'nombre', attendu: '12' },
      evaluation: { niveau: 'application', situation: { capacite: 'constant-calcul', contexte: 's' } },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['nulle'] }],
      retourJuste: 'Oui : 3AB.',
      retourFaux: r`$3\vec{MA} - 3\vec{MB} = 3\vec{BA}$, de norme 3 × 4 = 12.`,
    },
    {
      id: 'v-pb-leibniz',
      contexte: 'c-s',
      accompagnement: { nouveauxCas: ['v-pb-norme', 't-facteur'] },
      enonce: 'Quelle est la plus petite valeur de 3MA² + MB² quand M parcourt le plan ?',
      format: { kind: 'nombre', attendu: '12' },
      evaluation: { niveau: 'application', situation: { capacite: 'leibniz', contexte: 's' } },
      retourJuste: 'Oui : atteinte en M = G.',
      retourFaux: '3MA² + MB² = 4MG² + 3GA² + GB² = 4MG² + 3 + 9. Minimum 12.',
    },

    // ─── Transferts ───
    {
      id: 't-facteur',
      enonce: r`G est le centre de gravité de ABC et MG = 1. La norme de $\vec{MA} + \vec{MB} + \vec{MC}$ vaut :`,
      format: { kind: 'choix', choix: ['3', '1'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'reduire', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['facteur'] }],
      retourJuste: 'Oui.',
      retourFaux: r`$3\vec{MG}$ : norme 3.`,
    },
    {
      id: 't-nulle',
      enonce: r`AB = 5. Quand M se déplace, la norme de $\vec{MA} - \vec{MB}$ :`,
      format: { kind: 'choix', choix: ['reste égale à 5', 'change avec M'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'constant-calcul', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nulle'] }],
      retourJuste: 'Oui : c’est la norme de $\\vec{BA}$.',
      retourFaux: r`$\vec{MA} - \vec{MB} = \vec{BA}$ : norme AB = 5, pour tout M.`,
    },

    // ─── Sondes ───
    {
      id: 's-facteur',
      enonce: r`Dans $\alpha\vec{MA} + \beta\vec{MB} = k\vec{MG}$ (G barycentre), le nombre k vaut :`,
      format: { kind: 'choix', choix: ['α + β', '1'], bonne: 0 },
      sonde: { hypothese: 'facteur', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'k = α + β.',
    },
    {
      id: 's-nulle',
      enonce: r`$\vec{MA} - \vec{MB}$ est égal à :`,
      format: { kind: 'choix', choix: [r`$\vec{BA}$`, r`$\vec{0}$`], bonne: 0 },
      sonde: { hypothese: 'nulle', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: r`Chasles : $\vec{BA}$, qui n’est pas nul si A ≠ B.`,
    },
  ],
};
