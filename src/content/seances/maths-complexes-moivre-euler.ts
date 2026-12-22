import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Nombres complexes, sous-chapitre « Formules de Moivre et d'Euler (linéarisation) » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : technique de calcul. La séance fait choisir la méthode (Euler pour linéariser), vérifie une étape
 * (le développement du binôme), puis fait CALCULER des linéarisations, saisies comme expressions en x et comparées
 * en plusieurs points (toute écriture équivalente est acceptée).
 * Erreurs suivies : sin θ = (e^(iθ) − e^(−iθ))/2 sans le i ; binôme développé sans les termes du milieu.
 * Vérifications : src/tutor/complexes.test.ts (chaque linéarisation comparée numériquement à la puissance de départ).
 */

export const SEANCE_MATHS_CPLX_MOIVRE_EULER: Seance = {
  id: 'seance-maths-cplx-moivre-euler',
  titre: 'Moivre, Euler et la linéarisation',
  subjectId: 'maths',
  objectif: 'Connaître les formules de Moivre et d’Euler, et s’en servir pour linéariser cos²x, sin²x, cos³x ou sin³x.',
  objectifs: [
    'Connaître la formule de Moivre.',
    'Connaître les formules d’Euler.',
    'Linéariser cos²x, sin²x, cos³x pour pouvoir les intégrer.',
  ],
  chapterId: 'complexes',
  notions: ['forme-exponentielle'],
  competencyId: 'maths.complexes.forme',
  sousChapitre: 'maths/complexes/formules-moivre-euler',
  review: 'pending',
  variantes: {
    'q-euler': ['v-euler'],
    'q-moivre': ['v-moivre'],
    'q-methode': ['v-methode'],
    'q-cos2': ['v-cos2'],
    'q-sin2': ['v-sin2'],
    'q-etape': ['v-etape'],
    'q-cos3': ['v-cos3'],
  },
  limite: 'Le développement complet s’écrit sur papier ; la séance vérifie le choix de la méthode, une étape et le résultat.',

  deroule: [
    { kind: 'explication', id: 'e-formules' },
    { kind: 'question', id: 'q-moivre' },
    { kind: 'explication', id: 'e-euler' },
    { kind: 'question', id: 'q-euler' },
    { kind: 'question', id: 'q-methode' },
    { kind: 'explication', id: 'e-lineariser' },
    { kind: 'question', id: 'q-cos2' },
    { kind: 'question', id: 'q-sin2' },
    { kind: 'question', id: 'q-etape' },
    { kind: 'question', id: 'q-cos3' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [],

  explications: [
    {
      id: 'e-formules',
      titre: 'La formule de Moivre',
      approches: [
        {
          titre: 'L’énoncé, et d’où il vient',
          texte: 'Comme $e^{iθ}$ = cos θ + i sin θ, et ($e^{iθ}$)ⁿ = $e^{inθ}$, on obtient la formule de Moivre :\n(cos θ + i sin θ)ⁿ = cos(nθ) + i sin(nθ).\n\nAttention : ce n’est PAS cosⁿθ + i sinⁿθ. La puissance passe DANS l’angle.\n\nElle sert à exprimer cos(nθ) et sin(nθ) avec des puissances de cos θ et sin θ.',
        },
        {
          titre: 'Plus simplement',
          texte: '$e^{iθ}$ est un quart de tour, un demi-tour… selon θ. L’élever à la puissance n, c’est tourner n fois de θ, donc de nθ.',
        },
      ],
      exemple: { enonce: 'Avec n = 2, que donne Moivre ?', etapes: ['(cos θ + i sin θ)² = cos(2θ) + i sin(2θ).', 'En développant à gauche : cos²θ − sin²θ + 2i cos θ sin θ.', 'On identifie : cos(2θ) = cos²θ − sin²θ et sin(2θ) = 2 sin θ cos θ.'] },
    },
    {
      id: 'e-euler',
      titre: 'Les formules d’Euler',
      approches: [
        {
          titre: 'Les deux formules, et à quoi elles servent',
          texte: 'En ajoutant et en soustrayant $e^{iθ}$ = cos θ + i sin θ et $e^{−iθ}$ = cos θ − i sin θ :\ncos θ = ($e^{iθ}$ + $e^{−iθ}$) / 2 ;\nsin θ = ($e^{iθ}$ − $e^{−iθ}$) / (2i).\nAttention au i au dénominateur du sinus.\n\nElles servent à LINÉARISER : écrire cos³x ou sin²x comme une somme de cos(kx) et sin(kx), sans puissance. On sait alors en trouver une primitive.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Les deux nombres $e^{iθ}$ et $e^{−iθ}$ sont symétriques. Leur moyenne donne la partie réelle, cos θ. Leur demi-différence donne i sin θ.',
        },
      ],
      exemple: { enonce: 'Vérifie la formule d’Euler pour cos θ.', etapes: ['$e^{iθ}$ = cos θ + i sin θ et $e^{−iθ}$ = cos θ − i sin θ.', 'En les ajoutant, les i sin θ s’annulent : 2 cos θ.', 'On divise par 2 : cos θ = ($e^{iθ}$ + $e^{−iθ}$)/2.'] },
    },
    {
      id: 'e-lineariser',
      titre: 'Linéariser : supprimer les puissances',
      approches: [
        {
          titre: 'La méthode en 3 gestes',
          texte: '1. On remplace cos x (ou sin x) par sa formule d’Euler.\n2. On développe la puissance (identité remarquable ou binôme).\n3. On regroupe $e^{ikx}$ et $e^{−ikx}$ pour retrouver des cos(kx), avec Euler à l’envers.\n\nExemple : cos²x = ($e^{ix}$ + $e^{−ix}$)²/4 = ($e^{2ix}$ + 2 + $e^{−2ix}$)/4 = (2cos 2x + 2)/4 = (1 + cos 2x)/2.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On traduit en exponentielles, on calcule comme avec des puissances ordinaires, puis on retraduit en cosinus. Les puissances de cos disparaissent, il ne reste que des cos(kx).',
        },
      ],
      exemple: { enonce: 'Linéarise sin²x.', etapes: ['sin x = ($e^{ix}$ − $e^{−ix}$)/(2i), et (2i)² = −4.', 'sin²x = ($e^{2ix}$ − 2 + $e^{−2ix}$)/(−4).', 'On regroupe : $e^{2ix}$ + $e^{−2ix}$ = 2cos 2x, donc sin²x = (2cos 2x − 2)/(−4).', 'sin²x = (1 − cos 2x)/2. Contrôle en x = 0 : 0 = (1 − 1)/2.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Résultats utiles',
          texte: 'cos²x = (1 + cos 2x)/2 ; sin²x = (1 − cos 2x)/2 ; cos³x = (cos 3x + 3cos x)/4 ; sin³x = (3sin x − sin 3x)/4.',
        },
        {
          titre: 'Contrôle rapide',
          texte: 'Tester x = 0 : cos²0 = 1 et (1 + 1)/2 = 1. sin²0 = 0 et (1 − 1)/2 = 0. Une formule qui donne un nombre négatif pour sin²x est fausse.',
        },
      ],
      exemple: { enonce: 'Primitive de cos²x.', etapes: ['cos²x = 1/2 + cos(2x)/2.', 'Primitive : x/2 + sin(2x)/4.'] },
    },
    {
      id: 'x-euler',
      titre: 'Le i du sinus',
      approches: [
        {
          titre: 'D’où il vient',
          texte: '$e^{iθ}$ − $e^{−iθ}$ = 2i sin θ. Donc sin θ = ($e^{iθ}$ − $e^{−iθ}$) / (2i), avec un i.\n\nAu carré, (2i)² = −4 : c’est ce signe moins qui donne sin²x = (1 − cos 2x)/2.',
        },
        {
          titre: 'Contrôle',
          texte: 'Sans le i, on trouve sin²x = (cos 2x − 1)/2, qui est négatif : impossible pour un carré.',
        },
      ],
      exemple: { enonce: 'Linéarise sin²(3x).', etapes: ['Même calcul avec 3x : (1 − cos 6x)/2.'] },
    },
    {
      id: 'x-binome',
      titre: 'Les termes du milieu',
      approches: [
        {
          titre: 'Le binôme',
          texte: '(a + b)³ = a³ + 3a²b + 3ab² + b³, pas a³ + b³.\n\nAvec a = $e^{ix}$ et b = $e^{−ix}$ : ab = 1, donc (a + b)³ = $e^{3ix}$ + $3e^{ix}$ + $3e^{−ix}$ + $e^{−3ix}$.',
        },
        {
          titre: 'Le résultat',
          texte: 'cos³x = (2cos 3x + 6cos x)/8 = (cos 3x + 3cos x)/4. Oublier les termes du milieu donne cos(3x)/4, faux (en x = 0 : 1/4 au lieu de 1).',
        },
      ],
      exemple: { enonce: '($e^{ix}$ − $e^{−ix}$)³ ?', etapes: ['a³ − 3a²b + 3ab² − b³ avec ab = 1.', '= $e^{3ix}$ − $3e^{ix}$ + $3e^{−ix}$ − $e^{−3ix}$.'] },
    },
  ],

  hypotheses: [
    { id: 'euler', erreurId: 'maths.complexes.euler-sinus-sans-i', libelle: 'tu as peut-être oublié le i au dénominateur de la formule d’Euler du sinus', sondes: ['s-euler'], explication: 'x-euler', transferts: ['t-euler'] },
    { id: 'binome', erreurId: 'maths.complexes.linearisation-binome-incomplet', libelle: 'tu as peut-être développé (a + b)³ en a³ + b³, sans les termes du milieu', sondes: ['s-binome'], explication: 'x-binome', transferts: ['t-binome'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-euler',
      accompagnement: { nouveauxCas: ['v-moivre', 'v-euler'] },
      enonce: 'Quelle est la formule d’Euler pour cos θ ?',
      format: { kind: 'choix', choix: ['($e^{iθ}$ + $e^{−iθ}$) / 2', '($e^{iθ}$ − $e^{−iθ}$) / 2', '($e^{iθ}$ + $e^{−iθ}$) / (2i)', '$e^{iθ}$ + $e^{−iθ}$'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule-euler', contexte: 'cos' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as mis un signe moins : la différence donne 2i sin θ. Pour cos θ, on AJOUTE.' },
        { si: { choix: 2 }, texte: 'Tu as mis 2i au dénominateur : le i va avec la formule du sinus, pas du cosinus.' },
        { si: { choix: 3 }, texte: 'Tu as oublié de diviser par 2 : la somme vaut 2 cos θ.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: '$e^{iθ}$ + $e^{−iθ}$ = 2 cos θ, donc cos θ = ($e^{iθ}$ + $e^{−iθ}$) / 2.',
    },
    {
      id: 'q-moivre',
      accompagnement: { nouveauxCas: ['v-methode', 'v-moivre'] },
      enonce: 'Que dit la formule de Moivre ?',
      format: { kind: 'choix', choix: ['(cos θ + i sin θ)ⁿ = cos(nθ) + i sin(nθ)', '(cos θ + i sin θ)ⁿ = cosⁿθ + i sinⁿθ', '(cos θ + i sin θ)ⁿ = n cos θ + i n sin θ', 'cos(nθ) = n cos θ'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule-moivre', contexte: 'enonce' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['binome'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as élevé cos et sin à la puissance n : c’est l’erreur classique. La puissance passe dans l’angle : cos(nθ).' },
        { si: { choix: 2 }, texte: 'Tu as multiplié par n : la puissance ne se transforme pas en produit. Elle passe dans l’angle.' },
        { si: { choix: 3 }, texte: 'Tu as écrit cos(nθ) = n cos θ : c’est faux, par exemple cos(2 × π/2) = −1, alors que 2 cos(π/2) = 0.' },
      ],
      retourJuste: 'Oui : c’est ($e^{iθ}$)ⁿ = $e^{inθ}$.',
      retourFaux: '($e^{iθ}$)ⁿ = $e^{inθ}$ : (cos θ + i sin θ)ⁿ = cos(nθ) + i sin(nθ). La puissance ne se distribue pas sur la somme.',
    },
    {
      id: 'q-methode',
      accompagnement: { nouveauxCas: ['v-cos2', 'v-methode'] },
      enonce: 'Pour trouver une primitive de cos³x, que fait-on d’abord ?',
      format: { kind: 'choix', choix: ['On linéarise cos³x avec les formules d’Euler', 'On remplace cos³x par cos(3x)', 'On intègre par parties', 'On dérive cos³x'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'choisir-methode', contexte: 'primitive-cos3' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as remplacé cos³x par cos(3x) : ce sont deux fonctions différentes. En x = π/3 : cos³ = 1/8, cos(π) = −1.' },
        { si: { choix: 2 }, texte: 'Tu as choisi l’intégration par parties : on peut tourner en rond. La linéarisation donne directement une somme facile à intégrer.' },
        { si: { choix: 3 }, texte: 'Tu as choisi de dériver : on cherche une primitive, il faut aller dans l’autre sens.' },
      ],
      retourJuste: 'Oui : une somme de cos(kx) s’intègre directement.',
      retourFaux: 'On linéarise : cos³x = (cos 3x + 3cos x)/4, dont une primitive est sin(3x)/12 + 3sin(x)/4. cos³x n’est pas cos(3x).',
    },
    {
      id: 'q-cos2',
      accompagnement: { nouveauxCas: ['v-etape', 'v-cos2'] },
      enonce: 'Linéarise cos²x (écris une expression en x, par exemple (1 + cos(4x))/3).',
      format: { kind: 'expression', attendu: '(1+cos(2x))/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'lineariser', contexte: 'cos2' } },
      retourJuste: 'Oui : ($e^{2ix}$ + 2 + $e^{−2ix}$)/4 = (1 + cos 2x)/2.',
      retourFaux: 'cos²x = ($e^{ix}$ + $e^{−ix}$)²/4 = ($e^{2ix}$ + 2 + $e^{−2ix}$)/4 = (2cos 2x + 2)/4 = (1 + cos(2x))/2.',
    },
    {
      id: 'q-sin2',
      accompagnement: { nouveauxCas: ['v-etape', 't-euler'] },
      enonce: 'Linéarise sin²x (écris une expression en x).',
      format: { kind: 'expression', attendu: '(1-cos(2x))/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'lineariser', contexte: 'sin2' } },
      diagnostics: [{ si: { valeur: '(cos(2x)-1)/2' }, hypotheses: ['euler'] }],
      retourJuste: 'Oui : en divisant par (2i)² = −4.',
      retourFaux: 'sin²x = ($e^{ix}$ − $e^{−ix}$)²/(2i)² = ($e^{2ix}$ − 2 + $e^{−2ix}$)/(−4) = (2cos 2x − 2)/(−4) = (1 − cos(2x))/2.',
    },
    {
      id: 'q-etape',
      accompagnement: { nouveauxCas: ['v-cos3', 'v-etape'] },
      enonce: 'Dans le calcul de cos³x, on développe ($e^{ix}$ + $e^{−ix}$)³. On obtient :',
      format: { kind: 'choix', choix: ['$e^{3ix}$ + $3e^{ix}$ + $3e^{−ix}$ + $e^{−3ix}$', '$e^{3ix}$ + $e^{−3ix}$', '$e^{3ix}$ + 3 + $e^{−3ix}$', '$3e^{ix}$ + $3e^{−ix}$'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'etape-binome', contexte: 'plus' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['binome'] }],
      retourJuste: 'Oui : a³ + 3a²b + 3ab² + b³ avec ab = 1.',
      retourFaux: '(a + b)³ = a³ + 3a²b + 3ab² + b³. Avec a = $e^{ix}$, b = $e^{−ix}$ : a²b = $e^{ix}$ et ab² = $e^{−ix}$.',
    },
    {
      id: 'q-cos3',
      accompagnement: { nouveauxCas: ['v-etape', 't-binome'] },
      enonce: 'Linéarise cos³x (écris une expression en x).',
      format: { kind: 'expression', attendu: '(cos(3x)+3cos(x))/4' },
      evaluation: { niveau: 'application', situation: { capacite: 'lineariser', contexte: 'cos3' } },
      diagnostics: [{ si: { valeur: 'cos(3x)/4' }, hypotheses: ['binome'] }],
      retourJuste: 'Oui : (2cos 3x + 6cos x)/8.',
      retourFaux: 'cos³x = ($e^{3ix}$ + $3e^{ix}$ + $3e^{−ix}$ + $e^{−3ix}$)/8 = (2cos 3x + 6cos x)/8 = (cos(3x) + 3cos(x))/4.',
    },

    // ─── Variantes ───
    {
      id: 'v-euler',
      accompagnement: { nouveauxCas: ['v-moivre', 't-euler'] },
      enonce: 'Quelle est la formule d’Euler pour sin θ ?',
      format: { kind: 'choix', choix: ['($e^{iθ}$ − $e^{−iθ}$) / (2i)', '($e^{iθ}$ − $e^{−iθ}$) / 2', '($e^{iθ}$ + $e^{−iθ}$) / (2i)', '($e^{−iθ}$ − $e^{iθ}$) / (2i)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule-euler', contexte: 'sin' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['euler'] }],
      retourJuste: 'Oui : $e^{iθ}$ − $e^{−iθ}$ = 2i sin θ.',
      retourFaux: '$e^{iθ}$ − $e^{−iθ}$ = (cos θ + i sin θ) − (cos θ − i sin θ) = 2i sin θ. D’où sin θ = ($e^{iθ}$ − $e^{−iθ}$)/(2i).',
    },
    {
      id: 'v-moivre',
      accompagnement: { nouveauxCas: ['v-methode', 't-binome'] },
      enonce: '(cos θ + i sin θ)³ est égal à :',
      format: { kind: 'choix', choix: ['$e^{3iθ}$', '$e^{iθ³}$', '$3e^{iθ}$', 'cos³θ + i sin³θ'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'formule-moivre', contexte: 'cube' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['binome'] }],
      retourJuste: 'Oui : ($e^{iθ}$)³ = $e^{3iθ}$.',
      retourFaux: 'cos θ + i sin θ = $e^{iθ}$, donc son cube vaut $e^{3iθ}$ = cos 3θ + i sin 3θ.',
    },
    {
      id: 'v-methode',
      accompagnement: { nouveauxCas: ['v-cos2', 't-euler'] },
      enonce: 'Pour exprimer cos(3θ) en fonction de cos θ, quelle formule utilise-t-on ?',
      format: { kind: 'choix', choix: ['Moivre : on développe (cos θ + i sin θ)³ et on prend la partie réelle', 'Euler : on remplace cos(3θ) par ($e^{3iθ}$ + $e^{−3iθ}$)/2 et on s’arrête', 'On écrit cos(3θ) = 3cos θ', 'On dérive cos θ trois fois'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'choisir-methode', contexte: 'cos3theta' } },
      retourJuste: 'Oui : on obtient cos 3θ = 4cos³θ − 3cos θ.',
      retourFaux: 'C’est le sens inverse de la linéarisation : Moivre. La partie réelle de (cos θ + i sin θ)³ donne cos 3θ = 4cos³θ − 3cos θ.',
    },
    {
      id: 'v-cos2',
      accompagnement: { nouveauxCas: ['v-etape', 't-binome'] },
      enonce: 'Linéarise cos²(2x) (écris une expression en x).',
      format: { kind: 'expression', attendu: '(1+cos(4x))/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'lineariser', contexte: 'cos2-2x' } },
      retourJuste: 'Oui : même formule avec 2x.',
      retourFaux: 'cos²X = (1 + cos 2X)/2 avec X = 2x : (1 + cos(4x))/2.',
    },
    {
      id: 'v-sin2',
      accompagnement: { nouveauxCas: ['v-etape', 't-euler'] },
      enonce: 'Linéarise sin²(2x) (écris une expression en x).',
      format: { kind: 'expression', attendu: '(1-cos(4x))/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'lineariser', contexte: 'sin2-2x' } },
      diagnostics: [{ si: { valeur: '(cos(4x)-1)/2' }, hypotheses: ['euler'] }],
      retourJuste: 'Oui.',
      retourFaux: 'sin²X = (1 − cos 2X)/2 avec X = 2x : (1 − cos(4x))/2. (Le signe vient de (2i)² = −4.)',
    },
    {
      id: 'v-etape',
      accompagnement: { nouveauxCas: ['v-cos3', 't-binome'] },
      enonce: 'Dans le calcul de sin³x, on développe ($e^{ix}$ − $e^{−ix}$)³. On obtient :',
      format: { kind: 'choix', choix: ['$e^{3ix}$ − $3e^{ix}$ + $3e^{−ix}$ − $e^{−3ix}$', '$e^{3ix}$ − $e^{−3ix}$', '$e^{3ix}$ + $3e^{ix}$ + $3e^{−ix}$ + $e^{−3ix}$', '$e^{3ix}$ − 3 + $e^{−3ix}$'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'etape-binome', contexte: 'moins' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['binome'] }],
      retourJuste: 'Oui : a³ − 3a²b + 3ab² − b³ avec ab = 1.',
      retourFaux: '(a − b)³ = a³ − 3a²b + 3ab² − b³ : $e^{3ix}$ − $3e^{ix}$ + $3e^{−ix}$ − $e^{−3ix}$.',
    },
    {
      id: 'v-cos3',
      accompagnement: { nouveauxCas: ['v-etape', 't-binome'] },
      enonce: 'Linéarise sin³x (écris une expression en x).',
      format: { kind: 'expression', attendu: '(3sin(x)-sin(3x))/4' },
      evaluation: { niveau: 'application', situation: { capacite: 'lineariser', contexte: 'sin3' } },
      diagnostics: [{ si: { valeur: '-sin(3x)/4' }, hypotheses: ['binome'] }],
      retourJuste: 'Oui.',
      retourFaux: 'sin³x = ($e^{3ix}$ − $3e^{ix}$ + $3e^{−ix}$ − $e^{−3ix}$)/(2i)³ = (2i sin 3x − 6i sin x)/(−8i) = (3sin(x) − sin(3x))/4.',
    },

    // ─── Transferts ───
    {
      id: 't-euler',
      enonce: 'Linéarise sin²(3x) (écris une expression en x).',
      format: { kind: 'expression', attendu: '(1-cos(6x))/2' },
      evaluation: { niveau: 'application', situation: { capacite: 'lineariser', contexte: 'sin2-3x' } },
      diagnostics: [{ si: { valeur: '(cos(6x)-1)/2' }, hypotheses: ['euler'] }],
      retourJuste: 'Oui.',
      retourFaux: 'sin²X = (1 − cos 2X)/2 avec X = 3x : (1 − cos(6x))/2.',
    },
    {
      id: 't-binome',
      enonce: 'Linéarise cos³(2x) (écris une expression en x).',
      format: { kind: 'expression', attendu: '(cos(6x)+3cos(2x))/4' },
      evaluation: { niveau: 'application', situation: { capacite: 'lineariser', contexte: 'cos3-2x' } },
      diagnostics: [{ si: { valeur: 'cos(6x)/4' }, hypotheses: ['binome'] }],
      retourJuste: 'Oui.',
      retourFaux: 'cos³X = (cos 3X + 3cos X)/4 avec X = 2x : (cos(6x) + 3cos(2x))/4.',
    },

    // ─── Sondes ───
    {
      id: 's-euler',
      enonce: '$e^{iθ}$ − $e^{−iθ}$ est égal à :',
      format: { kind: 'choix', choix: ['2i sin θ', '2 sin θ'], bonne: 0 },
      sonde: { hypothese: 'euler', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '(cos θ + i sin θ) − (cos θ − i sin θ) = 2i sin θ.',
    },
    {
      id: 's-binome',
      enonce: '(a + b)³ est égal à :',
      format: { kind: 'choix', choix: ['a³ + 3a²b + 3ab² + b³', 'a³ + b³'], bonne: 0 },
      sonde: { hypothese: 'binome', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '(a + b)³ = a³ + 3a²b + 3ab² + b³ : il y a deux termes au milieu.',
    },
  ],
};
