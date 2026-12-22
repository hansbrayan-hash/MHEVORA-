import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Espaces vectoriels, sous-chapitre « Sous-espaces vectoriels » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. F est un sous-espace s'il contient 0 et est stable par combinaisons
 * linéaires : la séance fait reconnaître des sous-espaces de ℝ² et ℝ³ (équations homogènes), décrire un plan par
 * deux vecteurs qui l'engendrent, et calculer dans un sous-espace.
 * Erreurs suivies : prendre la réunion de deux sous-espaces pour un sous-espace ; « prouver » sur un exemple.
 * Vérifications : src/tutor/espacesVectoriels.test.ts.
 */

export const SEANCE_MATHS_EV_SOUS_ESPACES: Seance = {
  id: 'seance-maths-ev-sous-espaces',
  titre: 'Les sous-espaces vectoriels',
  subjectId: 'maths',
  objectif: 'Reconnaître et démontrer qu’un ensemble est un sous-espace vectoriel, et le décrire par des vecteurs qui l’engendrent.',
  objectifs: [
    'Savoir ce qu’est un sous-espace vectoriel.',
    'Démontrer qu’un ensemble en est un, ou le refuser.',
    'Décrire un sous-espace par des vecteurs qui l’engendrent.',
  ],
  chapterId: 'espaces-vectoriels',
  notions: ['espace-vectoriel'],
  competencyId: 'maths.ev.base',
  sousChapitre: 'maths/espaces-vectoriels/sous-espaces-vectoriels',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-reconnaitre': ['v-reconnaitre'],
    'q-preuve': ['v-preuve'],
    'q-reunion': ['v-reunion'],
    'q-parametre': ['v-parametre'],
    'q-appartient': ['v-appartient'],
    'q-pb-engendre': ['v-pb-engendre'],
    'q-pb-somme': ['v-pb-somme'],
  },
  limite: 'La démonstration complète s’écrit sur papier ; la séance vérifie ce qu’il faut démontrer et les calculs.',

  deroule: [
    { kind: 'explication', id: 'e-sens' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'question', id: 'q-reconnaitre' },
    { kind: 'explication', id: 'e-refuser' },
    { kind: 'question', id: 'q-preuve' },
    { kind: 'question', id: 'q-reunion' },
    { kind: 'explication', id: 'e-calculer' },
    { kind: 'question', id: 'q-parametre' },
    { kind: 'question', id: 'q-appartient' },
    { kind: 'question', id: 'q-pb-engendre' },
    { kind: 'question', id: 'q-pb-somme' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-f', titre: 'Le plan F', texte: 'Dans ℝ³, F = {(x ; y ; z) : x + y − z = 0}. On admet que F est un sous-espace vectoriel de ℝ³.' },
    { id: 'c-g', titre: 'Le plan G', texte: 'Dans ℝ³, G = {(x ; y ; z) : x = 2y}. On admet que G est un sous-espace vectoriel de ℝ³.' },
  ],

  explications: [
    {
      id: 'e-sens',
      titre: 'Un espace vectoriel dans un autre',
      approches: [
        {
          titre: 'La définition, et les cas à connaître',
          texte: 'F ⊂ E est un sous-espace vectoriel de E si :\n1. F contient le vecteur nul ;\n2. pour TOUS u, v de F et TOUS réels α, β, le vecteur αu + βv est encore dans F.\n\nDans ℝ² et ℝ³, ce sont {0}, les droites et les plans PASSANT PAR L’ORIGINE, et l’espace entier.\n\nUne équation sans constante, comme x + y − z = 0, définit un sous-espace. Avec une constante (= 1), non : (0 ; 0 ; 0) n’y est pas.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Un sous-espace, c’est un « morceau » de E qui forme lui-même un espace vectoriel : il passe par 0, et on ne peut pas en sortir en ajoutant ou en multipliant.',
        },
      ],
      exemple: { enonce: 'F = {(x ; y ; z) : x + y − z = 0} est-il un sous-espace de ℝ³ ?', etapes: ['(0 ; 0 ; 0) vérifie 0 + 0 − 0 = 0 : 0 est dans F.', 'Si u et v vérifient l’équation, αu + βv donne α × 0 + β × 0 = 0 : il la vérifie aussi.', 'Donc F est un sous-espace de ℝ³ (un plan qui passe par l’origine).'] },
    },
    {
      id: 'e-refuser',
      titre: 'Démontrer ou refuser',
      approches: [
        {
          titre: 'Quelconques, ou un contre-exemple',
          texte: 'Pour DÉMONTRER : il faut vérifier les deux conditions pour des u, v QUELCONQUES de F et des réels QUELCONQUES. Deux exemples ne suffisent pas.\n\nPour REFUSER : un seul contre-exemple suffit.\n\nPiège classique : la réunion de deux sous-espaces n’en est pas un en général. Les deux axes de ℝ² : (1 ; 0) + (0 ; 1) = (1 ; 1) n’est sur aucun des deux. (L’intersection, elle, est toujours un sous-espace.)',
        },
        {
          titre: 'Plus simplement',
          texte: 'Pour dire « toujours », il faut une preuve générale. Pour dire « pas toujours », un seul cas qui ne marche pas suffit.',
        },
      ],
      exemple: { enonce: 'D₁ ∪ D₂ avec D₁ : y = 0 et D₂ : x = 0.', etapes: ['On prend (1 ; 0) dans D₁ et (0 ; 1) dans D₂.', 'Leur somme (1 ; 1) n’est ni sur D₁ (y ≠ 0) ni sur D₂ (x ≠ 0).', 'Un contre-exemple suffit : D₁ ∪ D₂ n’est pas un sous-espace.'] },
    },
    {
      id: 'e-calculer',
      titre: 'Calculer dans un sous-espace',
      approches: [
        {
          titre: 'Appartenir, puis engendrer',
          texte: 'Appartenir : un vecteur est dans F s’il vérifie l’équation de F.\n(2 ; a ; 1) est dans F = {x + y − z = 0} si 2 + a − 1 = 0, donc a = −1.\n\nEngendrer : on exprime une coordonnée avec les autres, puis on « sépare ».\nDans F, z = x + y, donc (x ; y ; z) = (x ; y ; x + y) = x(1 ; 0 ; 1) + y(0 ; 1 ; 1).\nF est engendré par (1 ; 0 ; 1) et (0 ; 1 ; 1).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Pour engendrer, on écrit un vecteur général de F avec ses inconnues libres, puis on met chaque inconnue en facteur : les vecteurs qui apparaissent engendrent F.',
        },
      ],
      exemple: { enonce: 'G = {(x ; y ; z) : x = 2y} : vecteurs qui l’engendrent.', etapes: ['Dans G, x = 2y : un vecteur s’écrit (2y ; y ; z).', 'On sépare y et z : (2y ; y ; z) = y(2 ; 1 ; 0) + z(0 ; 0 ; 1).', 'G est engendré par (2 ; 1 ; 0) et (0 ; 0 ; 1).'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Démontrer',
          texte: '1. 0 ∈ F. 2. Pour u, v QUELCONQUES de F et α, β réels QUELCONQUES, $αu + βv ∈ F$.\n\nRefuser : un contre-exemple suffit.',
        },
        {
          titre: 'Opérations',
          texte: 'L’intersection de deux sous-espaces est un sous-espace. La réunion, en général, non.',
        },
      ],
      exemple: { enonce: 'G = {(x ; y ; z) : x = 2y} : vecteurs qui l’engendrent.', etapes: ['(x ; y ; z) = (2y ; y ; z) = y(2 ; 1 ; 0) + z(0 ; 0 ; 1).', 'G est engendré par (2 ; 1 ; 0) et (0 ; 0 ; 1).'] },
    },
    {
      id: 'x-reunion',
      titre: 'La réunion n’est pas un sous-espace',
      approches: [
        {
          titre: 'Contre-exemple',
          texte: 'Dans ℝ², l’axe des abscisses et l’axe des ordonnées sont des sous-espaces. (1 ; 0) et (0 ; 1) sont dans leur réunion, mais leur somme (1 ; 1) n’est sur aucun des deux axes.',
        },
        {
          titre: 'Ce qui marche',
          texte: 'L’intersection F ∩ G est toujours un sous-espace. La réunion ne l’est que si l’un est contenu dans l’autre.',
        },
      ],
      exemple: { enonce: '{(x ; y) : xy = 0} ?', etapes: ['C’est la réunion des deux axes.', '(1 ; 0) + (0 ; 1) = (1 ; 1) : xy = 1 ≠ 0. Non.'] },
    },
    {
      id: 'x-exemple',
      titre: 'Un exemple ne prouve rien',
      approches: [
        {
          titre: 'Quelconques',
          texte: 'Vérifier que (1 ; 1 ; 2) et (0 ; 3 ; 3) ont une somme dans F ne montre rien pour les autres vecteurs.\n\nIl faut prendre u = (x ; y ; z) et v = (x′ ; y′ ; z′) QUELCONQUES dans F, et des réels α, β QUELCONQUES.',
        },
        {
          titre: 'Exemple et contre-exemple',
          texte: 'Un exemple ne suffit pas pour dire « oui ». Un contre-exemple suffit pour dire « non ».',
        },
      ],
      exemple: { enonce: 'H = {(x ; y ; z) : x = y}.', etapes: ['u = (a ; a ; b), v = (c ; c ; d) quelconques dans H.', '$αu + βv$ = (αa + βc ; αa + βc ; αb + βd) : première et deuxième coordonnées égales, donc dans H.'] },
    },
  ],

  hypotheses: [
    { id: 'reunion', erreurId: 'maths.ev.reunion-sous-espaces', libelle: 'tu as peut-être pensé que la réunion de deux sous-espaces est un sous-espace', sondes: ['s-reunion'], explication: 'x-reunion', transferts: ['t-reunion'] },
    { id: 'exemple', erreurId: 'maths.ev.preuve-sur-exemple', libelle: 'tu as peut-être pensé qu’une vérification sur des vecteurs particuliers suffit à démontrer', sondes: ['s-exemple'], explication: 'x-exemple', transferts: ['t-exemple'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-reconnaitre', 'v-definition'] },
      enonce: 'Une partie F de E est un sous-espace vectoriel de E si :',
      format: { kind: 'choix', choix: ['F contient 0 et $αu + βv ∈ F$ pour tous u, v de F et tous réels α, β', 'F contient 0', 'deux vecteurs particuliers de F ont leur somme dans F', 'F contient une base de E'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-sev', contexte: 'definition' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['exemple'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi « contient 0 » seulement : c’est nécessaire, pas suffisant. {x ≥ 0} contient 0 et n’est pas un sous-espace.' },
        { si: { choix: 2 }, texte: 'Tu as choisi deux vecteurs particuliers : il faut TOUS les vecteurs de F, pas deux exemples.' },
        { si: { choix: 3 }, texte: 'Tu as choisi « contient une base de E » : alors F serait E tout entier.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Il faut 0 ∈ F ET la stabilité par combinaisons linéaires, pour tous vecteurs de F et tous réels.',
    },
    {
      id: 'q-reconnaitre',
      accompagnement: { nouveauxCas: ['v-preuve', 'v-reconnaitre'] },
      enonce: 'Lequel de ces ensembles est un sous-espace vectoriel de ℝ³ ?',
      format: { kind: 'choix', choix: ['{(x ; y ; z) : x + y − z = 0}', '{(x ; y ; z) : x + y − z = 1}', '{(x ; y ; z) : x = 0} ∪ {(x ; y ; z) : y = 0}', '{(x ; y ; z) : z ≥ 0}'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reconnaitre-sev', contexte: 'R3' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['reunion'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi « = 1 » : (0 ; 0 ; 0) donne 0, pas 1. Le vecteur nul n’y est pas.' },
        { si: { choix: 2 }, texte: 'Tu as choisi une réunion de deux plans : la somme d’un vecteur de chaque plan peut en sortir, par exemple (0 ; 1 ; 0) + (1 ; 0 ; 0).' },
        { si: { choix: 3 }, texte: 'Tu as choisi z ≥ 0 : (−1)·(0 ; 0 ; 1) = (0 ; 0 ; −1) en sort.' },
      ],
      retourJuste: 'Oui : équation homogène, plan passant par l’origine.',
      retourFaux: '= 1 : pas de vecteur nul. La réunion de deux plans n’est pas stable par addition. z ≥ 0 : pas stable par −1. Seul x + y − z = 0 convient.',
    },
    {
      id: 'q-preuve',
      accompagnement: { nouveauxCas: ['v-reunion', 'v-preuve'] },
      enonce: 'Pour démontrer que F = {(x ; y) : x + 2y = 0} est un sous-espace de ℝ², que faut-il vérifier ?',
      format: { kind: 'choix', choix: ['0 ∈ F, et $αu + βv ∈ F$ pour des u, v QUELCONQUES de F et des réels QUELCONQUES', 'Que (2 ; −1) et (4 ; −2) sont dans F, ainsi que leur somme', 'Que F contient une infinité de vecteurs', 'Que F n’est pas vide'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'demarche-preuve', contexte: 'x+2y' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['exemple'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi de vérifier deux vecteurs : deux exemples ne prouvent rien pour tous les vecteurs.' },
        { si: { choix: 2 }, texte: 'Tu as choisi « une infinité de vecteurs » : une droite qui ne passe pas par l’origine en a une infinité, et n’est pas un sous-espace.' },
        { si: { choix: 3 }, texte: 'Tu as choisi « non vide » : c’est loin de suffire.' },
      ],
      retourJuste: 'Oui : une preuve porte sur tous les vecteurs.',
      retourFaux: 'Des vecteurs particuliers ne prouvent rien pour les autres : on prend u, v quelconques dans F et α, β quelconques.',
    },
    {
      id: 'q-reunion',
      accompagnement: { nouveauxCas: ['v-parametre', 't-reunion'] },
      enonce: 'Dans ℝ², D₁ est l’axe des abscisses et D₂ l’axe des ordonnées. D₁ ∪ D₂ est-il un sous-espace vectoriel ?',
      format: { kind: 'choix', choix: ['Non : (1 ; 0) + (0 ; 1) = (1 ; 1) n’est ni sur D₁ ni sur D₂', 'Oui : c’est la réunion de deux sous-espaces', 'Oui : il contient (0 ; 0)', 'Non : il ne contient pas (0 ; 0)'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'operations-sev', contexte: 'axes' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['reunion'] }, { si: { choix: 2 }, hypotheses: ['reunion'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as répondu oui car ce sont deux sous-espaces : la réunion n’hérite pas de cette propriété. (1 ; 0) + (0 ; 1) = (1 ; 1) en sort.' },
        { si: { choix: 2 }, texte: 'Tu as répondu oui car il contient 0 : il faut aussi la stabilité, qui échoue ici.' },
        { si: { choix: 3 }, texte: 'Tu as répondu qu’il ne contient pas (0 ; 0) : il le contient (c’est l’intersection des deux axes). Le problème est ailleurs.' },
      ],
      retourJuste: 'Oui : la réunion n’est pas stable par addition.',
      retourFaux: 'Contenir 0 ne suffit pas : (1 ; 0) + (0 ; 1) = (1 ; 1) sort de la réunion. Ce n’est pas un sous-espace.',
    },
    {
      id: 'q-parametre',
      accompagnement: { nouveauxCas: ['v-pb-engendre', 'v-parametre'] },
      enonce: 'Pour quelle valeur du réel k l’ensemble {(x ; y) ∈ ℝ² : x + 3y = k} est-il un sous-espace vectoriel de ℝ² ?',
      format: { kind: 'nombre', attendu: '0' },
      evaluation: { niveau: 'application', situation: { capacite: 'parametre-sev', contexte: 'x+3y=k' } },
      retourJuste: 'Oui : il faut que (0 ; 0) en fasse partie.',
      retourFaux: '(0 ; 0) doit vérifier l’équation : 0 + 0 = k, donc k = 0.',
    },
    {
      id: 'q-appartient',
      accompagnement: { nouveauxCas: ['v-pb-engendre', 'v-appartient'] },
      enonce: 'F = {(x ; y ; z) : x + y − z = 0}. Pour quelle valeur de a le vecteur (2 ; a ; 1) est-il dans F ?',
      format: { kind: 'nombre', attendu: '-1' },
      evaluation: { niveau: 'application', situation: { capacite: 'appartenance', contexte: 'F' } },
      retourJuste: 'Oui : 2 + a − 1 = 0.',
      retourFaux: 'On remplace : 2 + a − 1 = 0, donc a = −1.',
    },
    {
      id: 'q-pb-engendre',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-pb-somme', 'v-pb-engendre'] },
      enonce: 'Par quels vecteurs F est-il engendré ?',
      format: { kind: 'choix', choix: ['(1 ; 0 ; 1) et (0 ; 1 ; 1)', '(1 ; 1 ; −1) seul', '(1 ; 0 ; 0) et (0 ; 1 ; 0)', '(1 ; 1 ; 1) et (1 ; 0 ; 0)'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'engendrer', contexte: 'F' } },
      retourJuste: 'Oui : z = x + y, donc (x ; y ; z) = x(1 ; 0 ; 1) + y(0 ; 1 ; 1).',
      retourFaux: 'Dans F, z = x + y : (x ; y ; z) = x(1 ; 0 ; 1) + y(0 ; 1 ; 1). (1 ; 1 ; −1) n’est même pas dans F.',
    },
    {
      id: 'q-pb-somme',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-appartient', 't-exemple'] },
      enonce: 'u = (1 ; 2 ; 3) et v = (2 ; −1 ; 1) sont dans F. Quelle est la troisième coordonnée de 2u − v ?',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'combinaison-sev', contexte: 'F' } },
      retourJuste: 'Oui : 2u − v = (0 ; 5 ; 5), qui est bien dans F.',
      retourFaux: '2u − v = (2 − 2 ; 4 + 1 ; 6 − 1) = (0 ; 5 ; 5). Vérification : 0 + 5 − 5 = 0, il est dans F.',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-reconnaitre', 't-exemple'] },
      enonce: 'Tout sous-espace vectoriel F de E contient :',
      format: { kind: 'choix', choix: ['le vecteur nul de E', 'tous les vecteurs de E', 'au moins deux vecteurs non nuls', 'une base de E'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-sev', contexte: 'nul' } },
      retourJuste: 'Oui.',
      retourFaux: 'Avec α = β = 0, $αu + βv$ = 0 : F contient le vecteur nul. {0} est un sous-espace sans vecteur non nul.',
    },
    {
      id: 'v-reconnaitre',
      accompagnement: { nouveauxCas: ['v-preuve', 't-reunion'] },
      enonce: 'Lequel de ces ensembles est un sous-espace vectoriel de ℝ² ?',
      format: { kind: 'choix', choix: ['{(x ; y) : y = 3x}', '{(x ; y) : y = 3x + 1}', '{(x ; y) : xy = 0}', '{(x ; y) : y ≥ 3x}'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reconnaitre-sev', contexte: 'R2' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['reunion'] }],
      retourJuste: 'Oui : une droite passant par l’origine.',
      retourFaux: 'y = 3x + 1 ne passe pas par l’origine ; xy = 0 est la réunion des deux axes ; y ≥ 3x n’est pas stable par −1.',
    },
    {
      id: 'v-preuve',
      accompagnement: { nouveauxCas: ['v-reunion', 't-exemple'] },
      enonce: 'Un élève vérifie que (1 ; 1 ; 2) et (0 ; 3 ; 3) sont dans F = {x + y − z = 0}, ainsi que leur somme, et conclut que F est un sous-espace. Sa preuve est-elle complète ?',
      format: { kind: 'choix', choix: ['Non : il faut le montrer pour tous vecteurs de F et tous réels', 'Oui : la somme est bien dans F', 'Oui : il a aussi vérifié que F n’est pas vide'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'demarche-preuve', contexte: 'eleve-F' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['exemple'] }, { si: { choix: 2 }, hypotheses: ['exemple'] }],
      retourJuste: 'Oui : un exemple ne prouve pas une propriété générale.',
      retourFaux: 'Deux vecteurs particuliers ne disent rien des autres. Il faut u, v quelconques et α, β quelconques.',
    },
    {
      id: 'v-reunion',
      accompagnement: { nouveauxCas: ['v-parametre', 't-reunion'] },
      enonce: 'F et G sont deux sous-espaces vectoriels de E. Laquelle de ces affirmations est toujours vraie ?',
      format: { kind: 'choix', choix: ['F ∩ G est un sous-espace vectoriel de E', 'F ∪ G est un sous-espace vectoriel de E', 'F ∪ G = E', 'F ∩ G = {0}'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'operations-sev', contexte: 'general' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['reunion'] }],
      retourJuste: 'Oui : 0 est dans les deux, et une combinaison de vecteurs des deux y reste.',
      retourFaux: 'L’intersection est toujours un sous-espace. La réunion non : deux droites distinctes en sont un contre-exemple.',
    },
    {
      id: 'v-parametre',
      accompagnement: { nouveauxCas: ['v-pb-engendre', 't-exemple'] },
      enonce: 'Pour quelle valeur du réel m l’ensemble {(x ; y ; z) : 2x − y + z = m − 3} est-il un sous-espace vectoriel de ℝ³ ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'parametre-sev', contexte: '2x-y+z' } },
      retourJuste: 'Oui : m − 3 = 0.',
      retourFaux: '(0 ; 0 ; 0) doit vérifier l’équation : 0 = m − 3, donc m = 3.',
    },
    {
      id: 'v-appartient',
      accompagnement: { nouveauxCas: ['v-pb-engendre', 't-reunion'] },
      enonce: 'G = {(x ; y ; z) : x = 2y}. Pour quelle valeur de a le vecteur (a ; 3 ; −2) est-il dans G ?',
      format: { kind: 'nombre', attendu: '6' },
      evaluation: { niveau: 'application', situation: { capacite: 'appartenance', contexte: 'G' } },
      retourJuste: 'Oui : a = 2 × 3.',
      retourFaux: 'Il faut x = 2y : a = 2 × 3 = 6.',
    },
    {
      id: 'v-pb-engendre',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-pb-somme', 't-exemple'] },
      enonce: 'Par quels vecteurs G est-il engendré ?',
      format: { kind: 'choix', choix: ['(2 ; 1 ; 0) et (0 ; 0 ; 1)', '(1 ; 2 ; 0) et (0 ; 0 ; 1)', '(1 ; −2 ; 0) seul', '(1 ; 0 ; 0) et (0 ; 1 ; 0)'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'engendrer', contexte: 'G' } },
      retourJuste: 'Oui : (2y ; y ; z) = y(2 ; 1 ; 0) + z(0 ; 0 ; 1).',
      retourFaux: 'Dans G, x = 2y : (x ; y ; z) = (2y ; y ; z) = y(2 ; 1 ; 0) + z(0 ; 0 ; 1). (1 ; 2 ; 0) n’est pas dans G.',
    },
    {
      id: 'v-pb-somme',
      contexte: 'c-g',
      accompagnement: { nouveauxCas: ['v-appartient', 't-reunion'] },
      enonce: 'u = (2 ; 1 ; 5) et v = (4 ; 2 ; −1) sont dans G. Quelle est la deuxième coordonnée de u − 3v ?',
      format: { kind: 'nombre', attendu: '-5' },
      evaluation: { niveau: 'application', situation: { capacite: 'combinaison-sev', contexte: 'G' } },
      retourJuste: 'Oui : u − 3v = (−10 ; −5 ; 8), bien dans G.',
      retourFaux: 'u − 3v = (2 − 12 ; 1 − 6 ; 5 + 3) = (−10 ; −5 ; 8). Vérification : −10 = 2 × (−5).',
    },

    // ─── Transferts ───
    {
      id: 't-reunion',
      enonce: 'Dans ℝ², F = {(x ; 0)} et G = {(x ; x)}. F ∪ G est-il un sous-espace vectoriel ?',
      format: { kind: 'choix', choix: ['Non : (1 ; 0) + (1 ; 1) = (2 ; 1) n’est dans aucun des deux', 'Oui : F et G sont des sous-espaces'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'operations-sev', contexte: 'deux-droites' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['reunion'] }],
      retourJuste: 'Oui.',
      retourFaux: '(2 ; 1) n’est ni de la forme (x ; 0) ni de la forme (x ; x) : la réunion n’est pas stable par addition.',
    },
    {
      id: 't-exemple',
      enonce: 'Pour démontrer que H = {(x ; y ; z) : x = y} est un sous-espace, un élève vérifie avec u = (1 ; 1 ; 0) et v = (2 ; 2 ; 5). Sa preuve est-elle complète ?',
      format: { kind: 'choix', choix: ['Non : il faut des vecteurs et des réels quelconques', 'Oui'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'demarche-preuve', contexte: 'eleve-H' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['exemple'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Avec u = (a ; a ; b) et v = (c ; c ; d) quelconques, $αu + βv$ a ses deux premières coordonnées égales : c’est cela qu’il faut écrire.',
    },

    // ─── Sondes ───
    {
      id: 's-reunion',
      enonce: 'Dans ℝ², (1 ; 0) est sur l’axe des abscisses, (0 ; 1) sur l’axe des ordonnées. Leur somme est-elle sur l’un des deux axes ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'reunion', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : (1 ; 1) n’est sur aucun axe.',
      retourFaux: '(1 ; 1) n’est sur aucun des deux axes.',
    },
    {
      id: 's-exemple',
      enonce: 'Vérifier une propriété sur deux vecteurs particuliers permet-il de la démontrer pour tous ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'exemple', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Non : un exemple ne prouve pas une propriété générale (un contre-exemple, lui, suffit à la réfuter).',
    },
  ],
};
