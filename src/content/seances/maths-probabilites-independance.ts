import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Probabilités, sous-chapitre « Indépendance » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. P(A ∩ B) = P(A)P(B), lien avec P_B(A) = P(A), tester l'indépendance,
 * indépendant n'est pas incompatible, tirages avec ou sans remise.
 * TOUTES LES DONNÉES SONT FICTIVES.
 * Erreurs suivies : indépendance confondue avec incompatibilité ; indépendance supposée sans raison (sans remise).
 * Vérifications : src/tutor/probabilites.test.ts.
 */

export const SEANCE_MATHS_PROBABILITES_INDEPENDANCE: Seance = {
  id: 'seance-maths-probabilites-independance',
  titre: 'Événements indépendants',
  subjectId: 'maths',
  objectif: 'Reconnaître et utiliser l’indépendance de deux événements, sans la confondre avec l’incompatibilité.',
  objectifs: [
    'Savoir ce que signifie l’indépendance de deux événements.',
    'Tester l’indépendance par un calcul.',
    'Ne pas confondre indépendant et incompatible ; avec ou sans remise.',
  ],
  chapterId: 'probabilites',
  notions: ['variable-aleatoire'],
  competencyId: 'maths.proba.loi',
  sousChapitre: 'maths/probabilites/independance',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-conditionnelle': ['v-conditionnelle'],
    'q-incompatibles': ['v-incompatibles'],
    'q-remise': ['v-remise'],
    'q-tester': ['v-tester'],
    'q-calcul': ['v-calcul'],
    'q-pb-inter': ['v-pb-inter'],
    'q-pb-union': ['v-pb-union'],
  },
  limite: 'Justifier une indépendance se rédige sur papier : ici on vérifie le test et les calculs.',

  deroule: [
    { kind: 'explication', id: 'e-definition' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'question', id: 'q-conditionnelle' },
    { kind: 'question', id: 'q-tester' },
    { kind: 'question', id: 'q-calcul' },
    { kind: 'explication', id: 'e-pieges' },
    { kind: 'question', id: 'q-incompatibles' },
    { kind: 'question', id: 'q-remise' },
    { kind: 'question', id: 'q-pb-inter' },
    { kind: 'question', id: 'q-pb-union' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-d', titre: 'Un dé et une pièce', texte: 'On lance un dé équilibré à six faces et une pièce équilibrée. Les deux lancers n’ont aucune influence l’un sur l’autre.\n\nS : « le dé donne 6 » ; P : « la pièce donne pile ».' },
    { id: 'c-e', titre: 'Deux tirages sans remise', texte: 'Une urne contient 3 boules rouges et 2 noires. On tire une boule, on ne la remet pas, puis on en tire une seconde.\n\nR₁ : « la première est rouge » ; R₂ : « la seconde est rouge ».' },
  ],

  explications: [
    {
      id: 'e-definition',
      titre: 'L’indépendance',
      approches: [
        {
          titre: 'La définition, et comment tester',
          texte: 'A et B sont indépendants si P(A ∩ B) = P(A) × P(B).\nSi P(B) ≠ 0, cela revient à $P_{B}(A)$ = P(A) : savoir que B est réalisé ne change pas la probabilité de A.\n\nPour tester : on calcule P(A) × P(B) et on compare à P(A ∩ B). Égalité : indépendants. Sinon : non.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Deux événements sont indépendants si l’un ne donne aucune information sur l’autre, comme le résultat d’un dé et celui d’une pièce.',
        },
      ],
      exemple: { enonce: 'P(A) = 0,4, P(B) = 0,5, P(A ∩ B) = 0,2 : indépendants ?', etapes: ['P(A) × P(B) = 0,4 × 0,5 = 0,2.', 'On compare à P(A ∩ B) = 0,2 : c’est égal.', 'A et B sont indépendants.'] },
    },
    {
      id: 'e-pieges',
      titre: 'Deux confusions à éviter',
      approches: [
        {
          titre: 'Incompatible, et sans remise',
          texte: 'Incompatibles : A ∩ B est impossible, P(A ∩ B) = 0.\nIndépendants : P(A ∩ B) = P(A)P(B).\nSi P(A) et P(B) sont non nulles, des événements incompatibles ne sont JAMAIS indépendants : si A est réalisé, B ne peut plus l’être (c’est une information forte).\n\nAvec remise, l’urne est la même à chaque tirage : les tirages sont indépendants. Sans remise, la composition change : le second tirage dépend du premier.\n\nRappel : P(A ∪ B) = P(A) + P(B) − P(A ∩ B).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Incompatibles, c’est « jamais ensemble ». Indépendants, c’est « l’un ne renseigne pas sur l’autre ». Si on sait qu’ils ne sont jamais ensemble, l’un renseigne beaucoup sur l’autre.',
        },
      ],
      exemple: { enonce: 'Sans remise, 3 rouges et 2 noires : P(R₁ ∩ R₂).', etapes: ['P(R₁) = 3/5.', 'Après une rouge, il reste 2 rouges sur 4 : $P_{R₁}(R₂)$ = 2/4.', 'P(R₁ ∩ R₂) = 3/5 × 2/4 = 3/10 (et non 3/5 × 3/5).'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'La définition',
          texte: 'Indépendants : P(A ∩ B) = P(A)P(B). On ne multiplie les probabilités que si l’indépendance est donnée ou justifiée.',
        },
        {
          titre: 'Les pièges',
          texte: 'Incompatible ≠ indépendant. Sans remise : pas d’indépendance, on passe par les conditionnelles.',
        },
      ],
      exemple: { enonce: 'Dé et pièce : P(S ∪ P).', etapes: ['P(S ∩ P) = $\\frac{1}{6} × \\frac{1}{2} = \\frac{1}{12}$.', 'P(S ∪ P) = $\\frac{1}{6} + \\frac{1}{2} − \\frac{1}{12} = \\frac{7}{12}$.'] },
    },
    {
      id: 'x-incompatibles',
      titre: 'Incompatibles et indépendants : deux idées opposées',
      approches: [
        {
          titre: 'Comparer',
          texte: 'P(A) = 0,3, P(B) = 0,2, A et B incompatibles : P(A ∩ B) = 0, mais P(A)P(B) = 0,06. Pas d’indépendance.\n\nIndépendants, P(A) = 0,5 et P(B) = 0,4 : P(A ∩ B) = 0,2 ≠ 0. Ils ne sont pas incompatibles.',
        },
        {
          titre: 'Le sens',
          texte: 'Incompatibles : savoir A réalisé rend B impossible, donc l’information change tout. Indépendants : l’information ne change rien.',
        },
      ],
      exemple: { enonce: 'Dé : « pair » et « 1 ».', etapes: ['Incompatibles.', 'P(pair ∩ {1}) = 0 ≠ $\\frac{1}{2} × \\frac{1}{6}$ : non indépendants.'] },
    },
    {
      id: 'x-supposee',
      titre: 'Multiplier seulement si l’indépendance est justifiée',
      approches: [
        {
          titre: 'Sans remise',
          texte: 'Urne de 3 rouges et 2 noires, sans remise. $(\\frac{3}{5})^{2}$ = $\\frac{9}{25}$ suppose qu’on remet la boule. En réalité, après une rouge, il reste 2 rouges sur 4 : P(R₁ ∩ R₂) = $\\frac{3}{5} × \\frac{2}{4} = \\frac{3}{10}$.',
        },
        {
          titre: 'La question à se poser',
          texte: 'Le premier résultat change-t-il les conditions du second ? Si oui, on utilise P(A) × $P_{A}(B)$.',
        },
      ],
      exemple: { enonce: '4 cartes dont 2 as, deux tirages sans remise.', etapes: ['$\\frac{2}{4} × \\frac{1}{3}$.', '= $\\frac{1}{6}$, pas $\\frac{1}{4}$.'] },
    },
  ],

  hypotheses: [
    { id: 'incompatibles', erreurId: 'maths.probabilites.independant-incompatible', libelle: 'tu as peut-être confondu événements indépendants et événements incompatibles', sondes: ['s-incompatibles'], explication: 'x-incompatibles', transferts: ['t-incompatibles'] },
    { id: 'supposee', erreurId: 'maths.probabilites.independance-supposee', libelle: 'tu as peut-être multiplié les probabilités alors que les tirages ne sont pas indépendants', sondes: ['s-supposee'], explication: 'x-supposee', transferts: ['t-supposee'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-conditionnelle', 'v-definition'] },
      enonce: 'A et B sont indépendants si :',
      format: { kind: 'choix', choix: ['P(A ∩ B) = P(A) × P(B)', 'P(A ∩ B) = 0', 'P(A) + P(B) = 1', 'P(A) = P(B)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'formule' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['incompatibles'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'P(A ∩ B) = 0, c’est « incompatibles », pas « indépendants ».' },
        { si: { choix: 2 }, texte: 'P(A) + P(B) = 1 ne dit rien sur leur lien.' },
        { si: { choix: 3 }, texte: 'Des probabilités égales ne rendent pas indépendants.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Indépendants : P(A ∩ B) = P(A)P(B). (P(A ∩ B) = 0 définit des événements incompatibles.)',
    },
    {
      id: 'q-conditionnelle',
      accompagnement: { nouveauxCas: ['v-definition', 'v-conditionnelle'] },
      enonce: 'P(B) ≠ 0. A et B sont indépendants si et seulement si :',
      format: { kind: 'choix', choix: ['$P_{B}(A)$ = P(A)', '$P_{B}(A)$ = 0', '$P_{B}(A)$ = P(B)', '$P_{B}(A)$ = 1'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'conditionnelle', contexte: 'formule' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['incompatibles'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '$P_{B}(A)$ = 0 voudrait dire que B empêche A : c’est le contraire de l’indépendance.' },
        { si: { choix: 2 }, texte: 'On compare à P(A), la probabilité de A sans condition.' },
        { si: { choix: 3 }, texte: '$P_{B}(A)$ = 1 voudrait dire que B entraîne A : B renseigne sur A.' },
      ],
      retourJuste: 'Oui : savoir B ne change rien pour A.',
      retourFaux: '$P_{B}(A) = \\frac{P(A)P(B)}{P(B)}$ = P(A).',
    },
    {
      id: 'q-tester',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-tester'] },
      enonce: 'P(A) = 0,4, P(B) = 0,5 et P(A ∩ B) = 0,2. A et B sont-ils indépendants ?',
      format: { kind: 'choix', choix: ['Oui, car 0,4 × 0,5 = 0,2', 'Non, car P(A ∩ B) ≠ 0', 'Non, car 0,4 ≠ 0,5', 'On ne peut pas savoir'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'tester', contexte: 'nombres' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['incompatibles'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'P(A ∩ B) ≠ 0 ne prouve rien : on compare à P(A) × P(B).' },
        { si: { choix: 2 }, texte: 'P(A) et P(B) n’ont pas à être égales.' },
        { si: { choix: 3 }, texte: 'On peut savoir : il suffit de comparer P(A) × P(B) et P(A ∩ B).' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'On compare P(A) × P(B) = 0,2 et P(A ∩ B) = 0,2 : égalité, donc indépendants.',
    },
    {
      id: 'q-calcul',
      accompagnement: { nouveauxCas: ['v-tester', 'v-calcul'] },
      enonce: 'A et B sont indépendants, P(A) = 0,3 et P(B) = 0,6. Calcule P(A ∩ B).',
      format: { kind: 'nombre', attendu: '9/50' },
      evaluation: { niveau: 'application', situation: { capacite: 'produit', contexte: 'nombres' } },
      aide: 'Tu peux écrire un décimal ou une fraction.',
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['incompatibles'] }],
      retourJuste: 'Oui : 0,3 × 0,6 = 0,18.',
      retourFaux: 'Indépendants : P(A ∩ B) = 0,3 × 0,6 = 0,18.',
    },
    {
      id: 'q-incompatibles',
      accompagnement: { nouveauxCas: ['v-remise', 'v-incompatibles'] },
      enonce: 'A et B sont incompatibles, avec P(A) = 0,3 et P(B) = 0,2. Sont-ils indépendants ?',
      format: { kind: 'choix', choix: ['Non : P(A ∩ B) = 0 alors que P(A)P(B) = 0,06', 'Oui : ils n’ont rien en commun', 'Oui : c’est la même chose', 'On ne peut pas savoir'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'incompatibles', contexte: 'nombres' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['incompatibles'] }, { si: { choix: 2 }, hypotheses: ['incompatibles'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '« Rien en commun » veut dire incompatibles. Si A arrive, B ne peut plus arriver : A renseigne sur B.' },
        { si: { choix: 2 }, texte: 'Ce ne sont pas les mêmes notions : 0 ≠ 0,3 × 0,2.' },
        { si: { choix: 3 }, texte: 'On peut savoir : P(A ∩ B) = 0 et P(A)P(B) = 0,06.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Incompatibles : P(A ∩ B) = 0. Or P(A)P(B) = 0,06 ≠ 0 : pas indépendants.',
    },
    {
      id: 'q-remise',
      accompagnement: { nouveauxCas: ['v-incompatibles', 'v-remise'] },
      enonce: 'On tire deux boules successivement dans une urne. Dans quel cas les deux tirages sont-ils indépendants ?',
      format: { kind: 'choix', choix: ['Avec remise', 'Sans remise', 'Dans les deux cas', 'Jamais'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'remise', contexte: 'urne' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['supposee'] }, { si: { choix: 2 }, hypotheses: ['supposee'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Sans remise, l’urne change après le premier tirage : le second en dépend.' },
        { si: { choix: 2 }, texte: 'Sans remise, la composition change : pas d’indépendance.' },
        { si: { choix: 3 }, texte: 'Avec remise, l’urne est identique à chaque tirage : indépendants.' },
      ],
      retourJuste: 'Oui : l’urne est la même à chaque tirage.',
      retourFaux: 'Sans remise, la composition de l’urne change après le premier tirage.',
    },
    {
      id: 'q-pb-inter',
      contexte: 'c-d',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-pb-inter'] },
      enonce: 'Calcule P(S ∩ P).',
      format: { kind: 'nombre', attendu: '1/12' },
      evaluation: { niveau: 'application', situation: { capacite: 'intersection', contexte: 'd' } },
      aide: 'Écris une fraction, par exemple 3/8.',
      retourJuste: 'Oui : $\\frac{1}{6} × \\frac{1}{2}$.',
      retourFaux: 'Lancers indépendants : $\\frac{1}{6} × \\frac{1}{2} = \\frac{1}{12}$.',
    },
    {
      id: 'q-pb-union',
      contexte: 'c-d',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-pb-union'] },
      enonce: 'Calcule P(S ∪ P).',
      format: { kind: 'nombre', attendu: '7/12' },
      evaluation: { niveau: 'application', situation: { capacite: 'union', contexte: 'd' } },
      aide: 'Écris une fraction, par exemple 3/8.',
      diagnostics: [{ si: { valeur: '2/3' }, hypotheses: ['incompatibles'] }],
      retourJuste: 'Oui.',
      retourFaux: 'P(S ∪ P) = P(S) + P(P) − P(S ∩ P) = $\\frac{1}{6} + \\frac{1}{2} − \\frac{1}{12} = \\frac{7}{12}$.',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-conditionnelle', 't-incompatibles'] },
      enonce: 'A et B sont indépendants, P(A) = 0,5 et P(B) = 0,4. Que vaut P(A ∩ B) ?',
      format: { kind: 'choix', choix: ['0,2', '0', '0,9', '0,1'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'nombres' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['incompatibles'] }],
      retourJuste: 'Oui : 0,5 × 0,4.',
      retourFaux: 'Indépendants : on multiplie, 0,5 × 0,4 = 0,2.',
    },
    {
      id: 'v-conditionnelle',
      accompagnement: { nouveauxCas: ['v-definition', 't-supposee'] },
      enonce: 'A et B sont indépendants et P(A) = 0,7. Que vaut $P_{B}(A)$ ?',
      format: { kind: 'choix', choix: ['0,7', '0', '0,3', '1'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'conditionnelle', contexte: 'nombres' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['incompatibles'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Indépendants : $P_{B}(A)$ = P(A) = 0,7.',
    },
    {
      id: 'v-tester',
      accompagnement: { nouveauxCas: ['v-calcul', 't-incompatibles'] },
      enonce: 'P(A) = 0,3, P(B) = 0,5 et P(A ∩ B) = 0,1. A et B sont-ils indépendants ?',
      format: { kind: 'choix', choix: ['Non, car 0,3 × 0,5 = 0,15 ≠ 0,1', 'Oui, car P(A ∩ B) ≠ 0', 'Oui, car 0,1 < 0,3', 'On ne peut pas savoir'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'tester', contexte: 'nombres-b' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['incompatibles'] }],
      retourJuste: 'Oui.',
      retourFaux: 'P(A)P(B) = 0,15 et P(A ∩ B) = 0,1 : pas d’égalité.',
    },
    {
      id: 'v-calcul',
      accompagnement: { nouveauxCas: ['v-tester', 't-supposee'] },
      enonce: 'A et B sont indépendants, P(A) = 0,25 et P(B) = 0,8. Calcule P(A ∩ B).',
      format: { kind: 'nombre', attendu: '1/5' },
      evaluation: { niveau: 'application', situation: { capacite: 'produit', contexte: 'nombres-b' } },
      aide: 'Tu peux écrire un décimal ou une fraction.',
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['incompatibles'] }],
      retourJuste: 'Oui : 0,2.',
      retourFaux: '0,25 × 0,8 = 0,2.',
    },
    {
      id: 'v-incompatibles',
      accompagnement: { nouveauxCas: ['v-remise', 't-supposee'] },
      enonce: 'A et B sont indépendants, P(A) = 0,5 et P(B) = 0,4. Sont-ils incompatibles ?',
      format: { kind: 'choix', choix: ['Non : P(A ∩ B) = 0,2 ≠ 0', 'Oui : indépendants veut dire incompatibles', 'Oui : ils ne s’influencent pas', 'On ne peut pas savoir'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'incompatibles', contexte: 'reciproque' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['incompatibles'] }, { si: { choix: 2 }, hypotheses: ['incompatibles'] }],
      retourJuste: 'Oui.',
      retourFaux: 'P(A ∩ B) = 0,2 : A et B peuvent se réaliser ensemble.',
    },
    {
      id: 'v-remise',
      accompagnement: { nouveauxCas: ['v-incompatibles', 't-incompatibles'] },
      enonce: 'On tire deux cartes successivement SANS remise. La probabilité d’obtenir un as au second tirage :',
      format: { kind: 'choix', choix: ['dépend du résultat du premier tirage', 'est toujours la même', 'est nulle', 'vaut 1'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'remise', contexte: 'cartes' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['supposee'] }],
      retourJuste: 'Oui : le paquet a changé.',
      retourFaux: 'Sans remise, il reste un as de moins (ou non) selon le premier tirage.',
    },
    {
      id: 'v-pb-inter',
      contexte: 'c-e',
      accompagnement: { nouveauxCas: ['v-calcul', 't-supposee'] },
      enonce: 'Calcule P(R₁ ∩ R₂).',
      format: { kind: 'nombre', attendu: '3/10' },
      evaluation: { niveau: 'application', situation: { capacite: 'intersection', contexte: 'e' } },
      aide: 'Écris une fraction, par exemple 3/8.',
      diagnostics: [{ si: { valeur: '9/25' }, hypotheses: ['supposee'] }],
      retourJuste: 'Oui : $\\frac{3}{5} × \\frac{2}{4}$.',
      retourFaux: 'Sans remise : $\\frac{3}{5} × \\frac{2}{4} = \\frac{3}{10}$.',
    },
    {
      id: 'v-pb-union',
      contexte: 'c-e',
      accompagnement: { nouveauxCas: ['v-calcul', 't-incompatibles'] },
      enonce: 'Calcule la probabilité d’obtenir au moins une boule rouge.',
      format: { kind: 'nombre', attendu: '9/10' },
      evaluation: { niveau: 'application', situation: { capacite: 'union', contexte: 'e' } },
      aide: 'Écris une fraction, par exemple 3/8.',
      diagnostics: [{ si: { valeur: '21/25' }, hypotheses: ['supposee'] }],
      retourJuste: 'Oui : 1 − $\\frac{2}{5} × \\frac{1}{4}$.',
      retourFaux: 'Contraire : deux noires, $\\frac{2}{5} × \\frac{1}{4} = \\frac{1}{10}$. Donc 1 − $\\frac{1}{10} = \\frac{9}{10}$.',
    },

    // ─── Transferts ───
    {
      id: 't-incompatibles',
      enonce: 'On tire une carte. A : « c’est un cœur », B : « c’est un pique ». A et B sont :',
      format: { kind: 'choix', choix: ['incompatibles, donc pas indépendants', 'indépendants, car incompatibles'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'incompatibles', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['incompatibles'] }],
      retourJuste: 'Oui : savoir que c’est un cœur rend « pique » impossible.',
      retourFaux: 'P(A ∩ B) = 0 ≠ P(A)P(B) : incompatibles, pas indépendants.',
    },
    {
      id: 't-supposee',
      enonce: 'Un paquet de 4 cartes contient 2 as. On tire deux cartes sans remise. La probabilité d’obtenir deux as est :',
      format: { kind: 'choix', choix: ['$\\frac{1}{6}$', '$\\frac{1}{4}$'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'intersection', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['supposee'] }],
      retourJuste: 'Oui : $\\frac{2}{4} × \\frac{1}{3}$.',
      retourFaux: 'Après un as, il reste 1 as sur 3 cartes : $\\frac{2}{4} × \\frac{1}{3} = \\frac{1}{6}$.',
    },

    // ─── Sondes ───
    {
      id: 's-incompatibles',
      enonce: 'Deux événements incompatibles sont des événements qui :',
      format: { kind: 'choix', choix: ['ne peuvent pas se réaliser en même temps', 'ne s’influencent pas'], bonne: 0 },
      sonde: { hypothese: 'incompatibles', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Incompatibles : A ∩ B est impossible. « Ne s’influencent pas », c’est indépendants.',
    },
    {
      id: 's-supposee',
      enonce: 'Après avoir tiré une boule rouge sans la remettre, la proportion de rouges dans l’urne :',
      format: { kind: 'choix', choix: ['diminue', 'ne change pas'], bonne: 0 },
      sonde: { hypothese: 'supposee', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Il y a une rouge de moins : la proportion change.',
    },
  ],
};
