import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Probabilités, sous-chapitre « Probabilité conditionnelle » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. P_B(A) = P(A ∩ B)/P(B), univers restreint à B, P(A ∩ B) = P(B) × P_B(A),
 * lecture d'un arbre et d'un tableau d'effectifs.
 * TOUTES LES DONNÉES SONT FICTIVES.
 * Erreurs suivies : P_A(B) pris pour P_B(A) ; probabilité conditionnelle confondue avec P(A ∩ B).
 * Vérifications : src/tutor/probabilites.test.ts (recalcul à partir des effectifs).
 */

export const SEANCE_MATHS_PROBABILITES_CONDITIONNELLE: Seance = {
  id: 'seance-maths-probabilites-conditionnelle',
  titre: 'Probabilité conditionnelle',
  subjectId: 'maths',
  objectif: 'Calculer la probabilité d’un événement sachant qu’un autre est réalisé, et la distinguer de la probabilité de l’intersection.',
  objectifs: [
    'Calculer une probabilité conditionnelle P_B(A).',
    'La distinguer de la probabilité de l’intersection.',
    'Utiliser un arbre pondéré et la formule du produit.',
  ],
  chapterId: 'probabilites',
  notions: ['variable-aleatoire'],
  competencyId: 'maths.proba.loi',
  sousChapitre: 'maths/probabilites/probabilite-conditionnelle',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-produit': ['v-produit'],
    'q-univers': ['v-univers'],
    'q-arbre': ['v-arbre'],
    'q-calcul': ['v-calcul'],
    'q-quotient': ['v-quotient'],
    'q-pb-inter': ['v-pb-inter'],
    'q-pb-cond': ['v-pb-cond'],
  },
  limite: 'L’arbre se construit sur papier ; ici on lit les tableaux et on vérifie les probabilités qu’on en tire.',

  deroule: [
    { kind: 'explication', id: 'e-definition' },
    { kind: 'question', id: 'q-univers' },
    { kind: 'question', id: 'q-pb-cond' },
    { kind: 'question', id: 'q-pb-inter' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'explication', id: 'e-arbre' },
    { kind: 'question', id: 'q-produit' },
    { kind: 'question', id: 'q-arbre' },
    { kind: 'question', id: 'q-calcul' },
    { kind: 'question', id: 'q-quotient' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-t', titre: 'Sport au lycée (données fictives)', texte: 'Un lycée compte 200 élèves : 120 filles et 80 garçons. 90 filles et 40 garçons pratiquent un sport. On choisit un élève au hasard.\n\nF : « l’élève est une fille » ; S : « l’élève pratique un sport ».', tableau: { entetes: ['', 'Sport (S)', 'Pas de sport', 'Total'], lignes: [['Filles (F)', '90', '30', '120'], ['Garçons', '40', '40', '80'], ['Total', '130', '70', '200']] } },
    { id: 'c-u', titre: 'Un test de dépistage (données fictives)', texte: 'Sur 500 personnes, 100 sont malades. Le test est positif pour 80 malades et pour 40 personnes non malades. On choisit une personne au hasard.\n\nM : « la personne est malade » ; T : « le test est positif ».', tableau: { entetes: ['', 'Test positif (T)', 'Test négatif', 'Total'], lignes: [['Malades (M)', '80', '20', '100'], ['Non malades', '40', '360', '400'], ['Total', '120', '380', '500']] } },
  ],

  explications: [
    {
      id: 'e-definition',
      titre: 'Sachant que B est réalisé',
      approches: [
        {
          titre: 'Du « combien sur combien » au « sachant que »',
          texte: 'Tu connais déjà la probabilité : elle dit « combien de fois sur combien ». Dans un lycée de 200 élèves dont 120 filles, la probabilité de choisir une fille au hasard est $\\frac{120}{200}$, soit 3 élèves sur 5.\n\nOn note F : « l’élève est une fille » et S : « l’élève fait du sport ». Maintenant, on APPREND que l’élève choisi est une fille. On ne regarde plus les 200 élèves, seulement les 120 filles. Parmi elles, 90 font du sport : $\\frac{90}{120} = \\frac{3}{4}$, c’est-à-dire 3 filles sur 4.\n\nC’est la probabilité de S SACHANT F, notée $P_{F}(S)$ (on lit « P de S sachant F »). On compte dans le groupe qu’on connaît, pas dans tout le monde : dans le tableau, on lit seulement la ligne Filles.\n\nFormule générale, si P(B) ≠ 0 : $P_{B}(A) = \\frac{P(A ∩ B)}{P(B)}$. C’est le même calcul écrit avec des probabilités : les 200 se simplifient et il reste $\\frac{90}{120}$.\n\nAttention : $P(F ∩ S) = \\frac{90}{200}$ compte les filles sportives parmi TOUS les élèves. Ce n’est pas la même question.',
          tableau: { entetes: ['', 'Sport (S)', 'Pas de sport', 'Total'], lignes: [['Filles (F)', '90', '30', '120'], ['Garçons', '40', '40', '80'], ['Total', '130', '70', '200']] },
        },
        {
          titre: 'Plus simplement',
          texte: '« Sachant que » veut dire : on ne regarde plus que ce groupe-là. On compte dans ce groupe, pas dans tout le monde.',
        },
      ],
      exemple: { enonce: 'Même lycée, 40 garçons sportifs : calcule $P_{S}(F)$.', etapes: ['La condition est S : on se place parmi les sportifs, 90 + 40 = 130.', 'Parmi eux, il y a 90 filles.', '$P_{S}(F) = \\frac{90}{130} = \\frac{9}{13}$.'] },
    },
    {
      id: 'e-arbre',
      titre: 'Arbre pondéré et produit',
      approches: [
        {
          titre: 'La formule du produit, et l’ordre',
          texte: 'De la définition : $P(A ∩ B) = P(A) × P_{A}(B)$.\n\nSur un arbre, la branche qui va de A vers B porte $P_{A}(B)$. On multiplie le long d’un chemin pour obtenir la probabilité de l’intersection.\n\nL’ordre compte : $P_{A}(B)$ et $P_{B}(A)$ sont en général DIFFÉRENTES. « Malade sachant test positif » n’est pas « test positif sachant malade ».',
        },
        {
          titre: 'Plus simplement',
          texte: 'Sur un arbre, on suit un chemin et on multiplie les nombres rencontrés. Chaque branche du second niveau est « sachant » le nœud d’où elle part.',
        },
      ],
      exemple: { enonce: 'P(A) = 0,6 et $P_{A}(B)$ = 0,5 : calcule P(A ∩ B).', etapes: ['Chemin : d’abord A (0,6), puis B sachant A (0,5).', 'On multiplie : 0,6 × 0,5.', 'P(A ∩ B) = 0,3.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les formules',
          texte: '$P_{B}(A) = \\frac{P(A ∩ B)}{P(B)}$ et $P(A ∩ B) = P(B) × P_{B}(A)$.',
        },
        {
          titre: 'Les questions à se poser',
          texte: 'Que sait-on déjà (la condition) ? C’est elle qui va au dénominateur. Cherche-t-on « A et B » ou « A sachant B » ?',
        },
      ],
      exemple: { enonce: 'Test : $P_{T}(M)$.', etapes: ['Tests positifs : 80 + 40 = 120.', '$P_{T}(M) = \\frac{80}{120} = \\frac{2}{3}$.'] },
    },
    {
      id: 'x-inversion',
      titre: 'Sachant quoi ?',
      approches: [
        {
          titre: 'La condition au dénominateur',
          texte: '$P_{T}(M)$ : on SAIT que le test est positif. On divise par le nombre de tests positifs (120) : $\\frac{80}{120}$.\n\n$P_{M}(T)$ : on SAIT que la personne est malade. On divise par le nombre de malades (100) : $\\frac{80}{100}$. Ce n’est pas la même question.',
        },
        {
          titre: 'Une phrase-test',
          texte: 'Reformuler : « parmi les …, quelle part est … ? ». Le premier groupe est la condition.',
        },
      ],
      exemple: { enonce: 'Lycée : « parmi les sportifs, part des filles ».', etapes: ['Condition : S.', '$P_{S}(F) = \\frac{90}{130}$.'] },
    },
    {
      id: 'x-intersection',
      titre: '« Et » ou « sachant » ?',
      approches: [
        {
          titre: 'Deux univers différents',
          texte: 'P(F ∩ S) se calcule sur TOUS les élèves : $\\frac{90}{200}$. $P_{F}(S)$ se calcule sur les filles seulement : $\\frac{90}{120}$.\n\nLe numérateur est le même ; c’est le dénominateur qui change.',
        },
        {
          titre: 'Sur un arbre',
          texte: 'La branche porte la conditionnelle $P_{A}(B)$ ; l’intersection s’obtient en MULTIPLIANT le long du chemin.',
        },
      ],
      exemple: { enonce: 'P(A) = 0,6, $P_{A}(B)$ = 0,5.', etapes: ['La branche porte 0,5.', 'P(A ∩ B) = 0,3, pas 0,5.'] },
    },
  ],

  hypotheses: [
    { id: 'inversion', erreurId: 'maths.probabilites.inversion-conditionnelle', libelle: 'tu as peut-être échangé l’événement connu et l’événement cherché', sondes: ['s-inversion'], explication: 'x-inversion', transferts: ['t-inversion'] },
    { id: 'intersection', erreurId: 'maths.probabilites.conditionnelle-intersection', libelle: 'tu as peut-être confondu la probabilité sachant un événement et celle de l’intersection', sondes: ['s-intersection'], explication: 'x-intersection', transferts: ['t-intersection'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-produit', 'v-definition'] },
      enonce: 'Si P(B) ≠ 0, la probabilité de A sachant B est :',
      format: { kind: 'choix', choix: ['$\\frac{P(A ∩ B)}{P(B)}$', '$\\frac{P(A ∩ B)}{P(A)}$', 'P(A ∩ B)', 'P(A) × P(B)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'formule' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['inversion'] }, { si: { choix: 2 }, hypotheses: ['intersection'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as divisé par P(A) : c’est $P_{A}(B)$. La condition (B) va au dénominateur.' },
        { si: { choix: 2 }, texte: 'P(A ∩ B) est la part dans TOUT l’univers. « Sachant B », on divise par P(B).' },
        { si: { choix: 3 }, texte: 'P(A) × P(B) ne vaut P(A ∩ B) que pour des événements indépendants.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: '$P_{B}(A) = \\frac{P(A ∩ B)}{P(B)}$ : la condition B est au dénominateur.',
    },
    {
      id: 'q-univers',
      accompagnement: { nouveauxCas: ['v-arbre', 'v-univers'] },
      enonce: 'Quand on calcule $P_{B}(A)$, on raisonne :',
      format: { kind: 'choix', choix: ['à l’intérieur de B, devenu le nouvel univers', 'sur tout l’univers', 'à l’intérieur de A', 'en dehors de B'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'univers', contexte: 'general' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['inversion'] }, { si: { choix: 1 }, hypotheses: ['intersection'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '« Sachant B » : on ne regarde plus tout l’univers, seulement B.' },
        { si: { choix: 2 }, texte: 'Le groupe de référence est B (la condition), pas A.' },
        { si: { choix: 3 }, texte: 'On sait que B est réalisé : on se place dedans, pas dehors.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'On sait que B est réalisé : on ne regarde plus que B.',
    },
    {
      id: 'q-pb-inter',
      contexte: 'c-t',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-pb-inter'] },
      enonce: 'Calcule P(F ∩ S).',
      format: { kind: 'nombre', attendu: '9/20' },
      evaluation: { niveau: 'application', situation: { capacite: 'intersection', contexte: 't' } },
      aide: 'Écris une fraction, par exemple 3/8.',
      diagnostics: [{ si: { valeur: '3/4' }, hypotheses: ['intersection'] }],
      retourJuste: 'Oui : $\\frac{90}{200}$.',
      retourFaux: 'Filles sportives parmi TOUS les élèves : $\\frac{90}{200} = \\frac{9}{20}$.',
    },
    {
      id: 'q-pb-cond',
      contexte: 'c-t',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-pb-cond'] },
      enonce: 'Calcule $P_{F}(S)$.',
      format: { kind: 'nombre', attendu: '3/4' },
      evaluation: { niveau: 'application', situation: { capacite: 'conditionnelle', contexte: 't' } },
      aide: 'Écris une fraction, par exemple 3/8.',
      diagnostics: [{ si: { valeur: '9/13' }, hypotheses: ['inversion'] }, { si: { valeur: '9/20' }, hypotheses: ['intersection'] }],
      retourJuste: 'Oui : $\\frac{90}{120}$.',
      retourFaux: 'Parmi les 120 filles, 90 font du sport : $\\frac{90}{120} = \\frac{3}{4}$.',
    },
    {
      id: 'q-produit',
      accompagnement: { nouveauxCas: ['v-definition', 'v-produit'] },
      enonce: 'P(A ∩ B) est égale à :',
      format: { kind: 'choix', choix: ['P(A) × $P_{A}(B)$', 'P(A) × $P_{B}(A)$', '$P_{A}(B)$', 'P(A) + $P_{A}(B)$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'produit', contexte: 'formule' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['inversion'] }, { si: { choix: 2 }, hypotheses: ['intersection'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as mélangé : P(A) va avec $P_{A}(B)$ (même événement en condition).' },
        { si: { choix: 2 }, texte: 'Il manque P(A) : il faut d’abord arriver en A.' },
        { si: { choix: 3 }, texte: 'Le long d’un chemin on MULTIPLIE, on n’additionne pas.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'P(A ∩ B) = P(A) × $P_{A}(B)$ (ou P(B) × $P_{B}(A)$).',
    },
    {
      id: 'q-arbre',
      accompagnement: { nouveauxCas: ['v-univers', 'v-arbre'] },
      enonce: 'Sur un arbre pondéré, la branche qui va du nœud A vers B porte :',
      format: { kind: 'choix', choix: ['$P_{A}(B)$', 'P(A ∩ B)', '$P_{B}(A)$', 'P(B)'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'arbre', contexte: 'branche' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['intersection'] }, { si: { choix: 2 }, hypotheses: ['inversion'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'P(A ∩ B) est le produit le long du chemin, pas la valeur d’une branche.' },
        { si: { choix: 2 }, texte: 'La branche part de A : c’est « B sachant A », $P_{A}(B)$.' },
        { si: { choix: 3 }, texte: 'Au second niveau, les branches portent des probabilités conditionnelles.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Au deuxième niveau, on sait que A est réalisé : la branche porte $P_{A}(B)$.',
    },
    {
      id: 'q-calcul',
      accompagnement: { nouveauxCas: ['v-quotient', 'v-calcul'] },
      enonce: 'P(A) = 0,6 et $P_{A}(B)$ = 0,5. Calcule P(A ∩ B).',
      format: { kind: 'nombre', attendu: '3/10' },
      evaluation: { niveau: 'application', situation: { capacite: 'produit', contexte: 'nombres' } },
      aide: 'Tu peux écrire un décimal ou une fraction.',
      diagnostics: [{ si: { valeur: '1/2' }, hypotheses: ['intersection'] }],
      retourJuste: 'Oui : 0,6 × 0,5.',
      retourFaux: 'P(A ∩ B) = P(A) × $P_{A}(B)$ = 0,6 × 0,5 = 0,3.',
    },
    {
      id: 'q-quotient',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-quotient'] },
      enonce: 'P(A) = 0,2, P(B) = 0,4 et P(A ∩ B) = 0,1. Calcule $P_{B}(A)$.',
      format: { kind: 'nombre', attendu: '1/4' },
      evaluation: { niveau: 'application', situation: { capacite: 'conditionnelle', contexte: 'nombres' } },
      aide: 'Tu peux écrire un décimal ou une fraction.',
      diagnostics: [{ si: { valeur: '1/2' }, hypotheses: ['inversion'] }],
      retourJuste: 'Oui : $\\frac{0,1}{0,4}$.',
      retourFaux: 'On sait que B est réalisé : $\\frac{P(A ∩ B)}{P(B)} = \\frac{0,1}{0,4}$ = 0,25.',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-produit', 't-inversion'] },
      enonce: 'La formule $P_{B}(A) = \\frac{P(A ∩ B)}{P(B)}$ n’a de sens que si :',
      format: { kind: 'choix', choix: ['P(B) ≠ 0', 'P(A) ≠ 0', 'A et B sont incompatibles', 'P(A) = P(B)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'condition' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['inversion'] }],
      retourJuste: 'Oui : on divise par P(B).',
      retourFaux: 'On divise par P(B) : il faut P(B) ≠ 0.',
    },
    {
      id: 'v-univers',
      accompagnement: { nouveauxCas: ['v-arbre', 't-intersection'] },
      enonce: 'On sait que B est réalisé. Que vaut $P_{B}(B)$ ?',
      format: { kind: 'choix', choix: ['1', 'P(B)', '0', '$P(B)^{2}$'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'univers', contexte: 'certain' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['intersection'] }],
      retourJuste: 'Oui : dans B, B est certain.',
      retourFaux: '$\\frac{P(B ∩ B)}{P(B)} = \\frac{P(B)}{P(B)}$ = 1.',
    },
    {
      id: 'v-pb-inter',
      contexte: 'c-u',
      accompagnement: { nouveauxCas: ['v-calcul', 't-intersection'] },
      enonce: 'Calcule P(M ∩ T).',
      format: { kind: 'nombre', attendu: '4/25' },
      evaluation: { niveau: 'application', situation: { capacite: 'intersection', contexte: 'u' } },
      aide: 'Écris une fraction, par exemple 3/8.',
      diagnostics: [{ si: { valeur: '4/5' }, hypotheses: ['intersection'] }],
      retourJuste: 'Oui : $\\frac{80}{500}$.',
      retourFaux: 'Malades positifs parmi les 500 personnes : $\\frac{80}{500} = \\frac{4}{25}$.',
    },
    {
      id: 'v-pb-cond',
      contexte: 'c-u',
      accompagnement: { nouveauxCas: ['v-calcul', 't-inversion'] },
      enonce: 'Le test d’une personne est positif. Quelle est la probabilité qu’elle soit malade ?',
      format: { kind: 'nombre', attendu: '2/3' },
      evaluation: { niveau: 'application', situation: { capacite: 'conditionnelle', contexte: 'u' } },
      aide: 'Écris une fraction, par exemple 3/8.',
      diagnostics: [{ si: { valeur: '4/5' }, hypotheses: ['inversion'] }, { si: { valeur: '4/25' }, hypotheses: ['intersection'] }],
      retourJuste: 'Oui : $\\frac{80}{120}$.',
      retourFaux: 'Tests positifs : 120, dont 80 malades : $P_{T}(M) = \\frac{80}{120} = \\frac{2}{3}$.',
    },
    {
      id: 'v-produit',
      accompagnement: { nouveauxCas: ['v-definition', 't-intersection'] },
      enonce: 'On connaît P(B) et $P_{B}(A)$. Pour obtenir P(A ∩ B), on :',
      format: { kind: 'choix', choix: ['multiplie P(B) par $P_{B}(A)$', 'divise $P_{B}(A)$ par P(B)', 'garde $P_{B}(A)$', 'additionne P(B) et $P_{B}(A)$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'produit', contexte: 'methode' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['intersection'] }],
      retourJuste: 'Oui.',
      retourFaux: 'P(A ∩ B) = P(B) × $P_{B}(A)$.',
    },
    {
      id: 'v-arbre',
      accompagnement: { nouveauxCas: ['v-univers', 't-inversion'] },
      enonce: 'Sur un arbre, on multiplie les probabilités le long du chemin A puis B. On obtient :',
      format: { kind: 'choix', choix: ['P(A ∩ B)', '$P_{A}(B)$', '$P_{B}(A)$', 'P(A) + P(B)'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'arbre', contexte: 'chemin' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['intersection'] }],
      retourJuste: 'Oui.',
      retourFaux: 'P(A) × $P_{A}(B)$ = P(A ∩ B).',
    },
    {
      id: 'v-calcul',
      accompagnement: { nouveauxCas: ['v-quotient', 't-intersection'] },
      enonce: 'P(B) = 0,3 et $P_{B}(A)$ = 0,6. Calcule P(A ∩ B).',
      format: { kind: 'nombre', attendu: '9/50' },
      evaluation: { niveau: 'application', situation: { capacite: 'produit', contexte: 'nombres-b' } },
      aide: 'Tu peux écrire un décimal ou une fraction.',
      diagnostics: [{ si: { valeur: '3/5' }, hypotheses: ['intersection'] }],
      retourJuste: 'Oui : 0,3 × 0,6 = 0,18.',
      retourFaux: 'P(A ∩ B) = P(B) × $P_{B}(A)$ = 0,18.',
    },
    {
      id: 'v-quotient',
      accompagnement: { nouveauxCas: ['v-calcul', 't-inversion'] },
      enonce: 'P(A) = 0,5, P(B) = 0,25 et P(A ∩ B) = 0,2. Calcule $P_{B}(A)$.',
      format: { kind: 'nombre', attendu: '4/5' },
      evaluation: { niveau: 'application', situation: { capacite: 'conditionnelle', contexte: 'nombres-b' } },
      aide: 'Tu peux écrire un décimal ou une fraction.',
      diagnostics: [{ si: { valeur: '2/5' }, hypotheses: ['inversion'] }],
      retourJuste: 'Oui : $\\frac{0,2}{0,25}$.',
      retourFaux: '$\\frac{0,2}{0,25}$ = 0,8.',
    },

    // ─── Transferts ───
    {
      id: 't-inversion',
      enonce: 'Dans un club, 15 membres sont gauchers ; 10 membres jouent au tennis, dont 4 gauchers. On choisit un joueur de tennis. La probabilité qu’il soit gaucher est :',
      format: { kind: 'choix', choix: ['$\\frac{4}{10}$', '$\\frac{4}{15}$'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'conditionnelle', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['inversion'] }],
      retourJuste: 'Oui : parmi les 10 joueurs.',
      retourFaux: 'On sait que c’est un joueur de tennis : on divise par 10.',
    },
    {
      id: 't-intersection',
      enonce: 'Sur 50 candidats, 20 sont des filles et 15 filles sont admises. La probabilité qu’un candidat choisi au hasard soit une fille admise est :',
      format: { kind: 'choix', choix: ['$\\frac{15}{50}$', '$\\frac{15}{20}$'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'intersection', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['intersection'] }],
      retourJuste: 'Oui : parmi tous les candidats.',
      retourFaux: '« Fille ET admise » se calcule sur les 50 candidats.',
    },

    // ─── Sondes ───
    {
      id: 's-inversion',
      enonce: 'Dans $P_{B}(A)$, l’événement qu’on sait déjà réalisé est :',
      format: { kind: 'choix', choix: ['B', 'A'], bonne: 0 },
      sonde: { hypothese: 'inversion', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'L’événement en indice, B, est la condition.',
    },
    {
      id: 's-intersection',
      enonce: 'P(A ∩ B) et $P_{B}(A)$ ont-elles le même dénominateur dans un calcul avec effectifs ?',
      format: { kind: 'choix', choix: ['Non : effectif total pour l’une, effectif de B pour l’autre', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'intersection', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'P(A ∩ B) se calcule sur tout l’univers, $P_{B}(A)$ sur B seulement.',
    },
  ],
};
