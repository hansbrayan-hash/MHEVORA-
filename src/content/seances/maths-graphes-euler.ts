import type { Seance } from '@/tutor/types';
import { grapheSimple } from './maths-graphes-vocabulaire';

/**
 * SÉANCE M-E — Terminale C, Théorie des graphes, sous-chapitre « Chaînes et cycles eulériens » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. Chaîne et cycle eulériens, théorème d'Euler (graphe connexe : 0 sommet
 * impair ⇔ cycle ; exactement 2 ⇔ chaîne non fermée entre eux), rôle de la connexité, arête à ajouter.
 * Erreurs suivies : eulérien confondu avec « passer une fois par chaque sommet » ; cas du théorème inversés
 * (2 sommets impairs → cycle, ou 4 → chaîne).
 * Vérifications : src/tutor/graphes.test.ts (degrés recalculés, chaînes eulériennes cherchées par exploration).
 */

export const ARETES_EULER = {
  E: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'E'], ['E', 'A'], ['A', 'F'], ['F', 'C']] as [string, string][],
  F: [['P', 'Q'], ['Q', 'R'], ['R', 'P'], ['R', 'S'], ['S', 'T'], ['T', 'R']] as [string, string][],
};

const GE = grapheSimple('Graphe à six sommets A, B, C, D, E, F. Arêtes : A–B, B–C, C–D, D–E, E–A, A–F, F–C.', { A: [0, 1], B: [1.5, 2.2], C: [3, 1], D: [2.2, -0.3], E: [0.8, -0.3], F: [1.5, 1] }, ARETES_EULER.E, { x: [-0.5, 3.5], y: [-0.7, 2.6] });
const GF = grapheSimple('Graphe en forme de nœud papillon : deux triangles P, Q, R et R, S, T qui partagent le sommet R. Arêtes : P–Q, Q–R, R–P, R–S, S–T, T–R.', { P: [0, 2], Q: [0, 0], R: [2, 1], S: [4, 2], T: [4, 0] }, ARETES_EULER.F, { x: [-0.5, 4.5], y: [-0.5, 2.5] });

export const SEANCE_MATHS_GRAPHES_EULER: Seance = {
  id: 'seance-maths-graphes-euler',
  titre: 'Chaînes et cycles eulériens',
  subjectId: 'maths',
  objectif: 'Décider, à l’aide des degrés, si un graphe admet une chaîne ou un cycle eulérien.',
  objectifs: [
    'Savoir ce qu’est une chaîne ou un cycle eulérien.',
    'Utiliser le théorème d’Euler (degrés pairs ou impairs).',
    'Vérifier la connexité, et rendre un graphe eulérien.',
  ],
  chapterId: 'graphes',
  notions: ['graphes'],
  competencyId: 'maths.graphes.euler',
  sousChapitre: 'maths/graphes/chaines-cycles-euleriens',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-theoreme': ['v-theoreme'],
    'q-extremites': ['v-extremites'],
    'q-connexe': ['v-connexe'],
    'q-liste': ['v-liste'],
    'q-ajout': ['v-ajout'],
    'q-pb-impairs': ['v-pb-impairs'],
    'q-pb-conclusion': ['v-pb-conclusion'],
  },
  limite: 'Écrire une chaîne eulérienne complète se fait sur papier : ici on vérifie le raisonnement sur les degrés.',

  deroule: [
    { kind: 'explication', id: 'e-definition' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'question', id: 'q-theoreme' },
    { kind: 'question', id: 'q-pb-impairs' },
    { kind: 'question', id: 'q-pb-conclusion' },
    { kind: 'question', id: 'q-extremites' },
    { kind: 'explication', id: 'e-usage' },
    { kind: 'question', id: 'q-connexe' },
    { kind: 'question', id: 'q-liste' },
    { kind: 'question', id: 'q-ajout' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-e', titre: 'Le graphe G', texte: 'Le graphe G ci-dessous est connexe.', figure: GE },
    { id: 'c-f', titre: 'Le graphe H', texte: 'Le graphe H ci-dessous est connexe.', figure: GF },
  ],

  explications: [
    {
      id: 'e-definition',
      titre: 'Passer une fois par chaque arête',
      approches: [
        {
          titre: 'Définitions et théorème d’Euler',
          texte: 'Une chaîne eulérienne passe une fois et une seule par chaque ARÊTE. Si elle revient à son point de départ, c’est un cycle eulérien. Les sommets, eux, peuvent être visités plusieurs fois.\n\nThéorème d’Euler, pour un graphe CONNEXE :\ncycle eulérien ⇔ tous les degrés sont pairs ;\nchaîne eulérienne non fermée ⇔ exactement deux sommets de degré impair, et la chaîne va de l’un à l’autre ;\n4 sommets impairs ou plus : ni l’un ni l’autre.',
          figure: GE,
        },
        {
          titre: 'Plus simplement',
          texte: 'Peut-on dessiner le graphe sans lever le crayon ni repasser sur un trait ? Chaque fois qu’on traverse un sommet, on entre et on sort : il faut un nombre pair de traits, sauf au départ et à l’arrivée.',
        },
      ],
      exemple: { enonce: 'Graphe G : degrés A 3, B 2, C 3, D 2, E 2, F 2.', etapes: ['Sommets de degré impair : A et C, soit deux.', 'Le graphe est connexe : il a une chaîne eulérienne.', 'Elle va de A à C ; il n’y a pas de cycle eulérien.'] },
    },
    {
      id: 'e-usage',
      titre: 'Utiliser le théorème',
      approches: [
        {
          titre: 'La connexité d’abord',
          texte: 'Le théorème suppose le graphe connexe. Un graphe en deux morceaux n’a pas de chaîne eulérienne, même si tous ses degrés sont pairs : on ne peut pas passer d’un morceau à l’autre.',
        },
        {
          titre: 'Ajouter une arête',
          texte: 'Ajouter une arête entre les deux sommets impairs les rend pairs : le graphe admet alors un cycle eulérien. Dans G, on ajoute A–C.',
          figure: GE,
        },
      ],
      exemple: { enonce: 'Graphe H.', etapes: ['Degrés : P 2, Q 2, R 4, S 2, T 2.', 'Tous pairs : cycle eulérien, par exemple P–Q–R–S–T–R–P.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'La méthode',
          texte: 'Vérifier la connexité, compter les sommets de degré impair : 0 → cycle ; 2 → chaîne entre eux ; 4 ou plus → aucun.',
        },
        {
          titre: 'Le piège',
          texte: 'Eulérien concerne les ARÊTES (chacune une fois), pas les sommets.',
        },
      ],
      exemple: { enonce: 'Degrés 2, 4, 3, 3, 2.', etapes: ['Deux sommets impairs.', 'Chaîne eulérienne non fermée.'] },
    },
    {
      id: 'x-aretes',
      titre: 'Eulérien : chaque arête une fois',
      approches: [
        {
          titre: 'La différence',
          texte: 'Un facteur qui veut parcourir chaque RUE une seule fois cherche une chaîne eulérienne (les rues sont les arêtes). Il peut repasser par un même carrefour.\n\nPasser une fois par chaque SOMMET est un autre problème, qui n’est pas celui d’Euler.',
        },
        {
          titre: 'Sur le graphe H',
          texte: 'Le cycle P–Q–R–S–T–R–P passe deux fois par R : c’est permis, chaque arête n’est utilisée qu’une fois.',
        },
      ],
      exemple: { enonce: 'Graphe H.', etapes: ['R est visité deux fois.', 'Les 6 arêtes une fois chacune : cycle eulérien.'] },
    },
    {
      id: 'x-cas',
      titre: '0 impair → cycle ; 2 impairs → chaîne',
      approches: [
        {
          titre: 'Pourquoi',
          texte: 'Dans un cycle, on entre et on sort de chaque sommet autant de fois : tous les degrés sont pairs. Dans une chaîne non fermée, seuls le départ et l’arrivée ont une arête « de trop » : exactement 2 sommets impairs.\n\nAvec 4 sommets impairs, il faudrait 4 extrémités : impossible pour une seule chaîne.',
        },
        {
          titre: 'Le contrôle',
          texte: 'Compter les sommets impairs avant de conclure, puis vérifier l’extrémité de la chaîne proposée.',
        },
      ],
      exemple: { enonce: 'Graphe G.', etapes: ['2 sommets impairs : pas de cycle.', 'Chaîne de A à C.'] },
    },
  ],

  hypotheses: [
    { id: 'aretes', erreurId: 'maths.graphes.euler-sommets', libelle: 'tu as peut-être pensé qu’il fallait passer une fois par chaque sommet', sondes: ['s-aretes'], explication: 'x-aretes', transferts: ['t-aretes'] },
    { id: 'cas', erreurId: 'maths.graphes.euler-cas-inverses', libelle: 'tu as peut-être échangé les cas du théorème selon le nombre de sommets impairs', sondes: ['s-cas'], explication: 'x-cas', transferts: ['t-cas'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-theoreme', 'v-definition'] },
      enonce: 'Une chaîne eulérienne est une chaîne qui :',
      format: { kind: 'choix', choix: ['passe une fois et une seule par chaque arête', 'passe une fois et une seule par chaque sommet', 'est la plus courte du graphe', 'revient toujours à son point de départ'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'chaine' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['aretes'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Une fois par chaque SOMMET, c’est une autre notion. Eulérien concerne les arêtes.' },
        { si: { choix: 2 }, texte: 'La longueur n’a rien à voir : on passe par TOUTES les arêtes.' },
        { si: { choix: 3 }, texte: 'Revenir au départ, c’est le cas du cycle eulérien seulement.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Eulérienne : chaque ARÊTE exactement une fois. Les sommets peuvent être revisités.',
    },
    {
      id: 'q-theoreme',
      accompagnement: { nouveauxCas: ['v-definition', 'v-theoreme'] },
      enonce: 'Un graphe connexe admet un cycle eulérien si et seulement si :',
      format: { kind: 'choix', choix: ['tous ses sommets sont de degré pair', 'exactement deux sommets sont de degré impair', 'tous ses sommets sont de degré impair', 'il a un nombre pair d’arêtes'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'theoreme', contexte: 'cycle' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['cas'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Deux sommets impairs donnent une chaîne, pas un cycle.' },
        { si: { choix: 2 }, texte: 'Tous impairs : il y en a au moins deux, donc pas de cycle.' },
        { si: { choix: 3 }, texte: 'Le nombre d’arêtes ne suffit pas : ce sont les degrés qui comptent.' },
      ],
      retourJuste: 'Oui : théorème d’Euler.',
      retourFaux: 'Cycle eulérien ⇔ tous les degrés pairs. Deux sommets impairs donnent une chaîne non fermée.',
    },
    {
      id: 'q-pb-impairs',
      contexte: 'c-e',
      accompagnement: { nouveauxCas: ['v-liste', 'v-pb-impairs'] },
      enonce: 'Combien de sommets de G ont un degré impair ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'degres', contexte: 'e' } },
      retourJuste: 'Oui : A et C.',
      retourFaux: 'Degrés : A 3, B 2, C 3, D 2, E 2, F 2. Deux sommets impairs : A et C.',
    },
    {
      id: 'q-pb-conclusion',
      contexte: 'c-e',
      accompagnement: { nouveauxCas: ['v-ajout', 'v-pb-conclusion'] },
      enonce: 'Que peut-on dire de G ?',
      format: { kind: 'choix', choix: ['Il admet une chaîne eulérienne de A à C, mais pas de cycle eulérien', 'Il admet un cycle eulérien', 'Il n’admet ni chaîne ni cycle eulérien', 'Il admet une chaîne eulérienne de B à D'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'conclure', contexte: 'e' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['cas'] }, { si: { choix: 2 }, hypotheses: ['cas'] }],
      retourJuste: 'Oui.',
      retourFaux: 'G est connexe avec exactement deux sommets impairs, A et C : chaîne eulérienne de A à C.',
    },
    {
      id: 'q-extremites',
      accompagnement: { nouveauxCas: ['v-connexe', 'v-extremites'] },
      enonce: 'Un graphe connexe a exactement deux sommets de degré impair, X et Y. Une chaîne eulérienne :',
      format: { kind: 'choix', choix: ['commence en X et finit en Y (ou l’inverse)', 'peut commencer n’importe où', 'commence et finit au même sommet', 'évite X et Y'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'extremites', contexte: 'general' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['cas'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Avec deux sommets impairs, la chaîne doit partir de l’un et finir à l’autre.' },
        { si: { choix: 2 }, texte: 'Commencer et finir au même endroit, c’est un cycle : il faudrait tous les degrés pairs.' },
        { si: { choix: 3 }, texte: 'Elle ne peut pas les éviter : elle passe par toutes les arêtes.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Seuls le départ et l’arrivée ont un degré impair : ce sont X et Y.',
    },
    {
      id: 'q-connexe',
      accompagnement: { nouveauxCas: ['v-extremites', 'v-connexe'] },
      enonce: 'Un graphe est formé de deux triangles séparés (aucune arête entre eux). Tous ses degrés valent 2. Admet-il un cycle eulérien ?',
      format: { kind: 'choix', choix: ['Non : il n’est pas connexe', 'Oui : tous les degrés sont pairs', 'Oui : chaque triangle est un cycle', 'Non : il a trop d’arêtes'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'connexite', contexte: 'deux-triangles' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le théorème suppose le graphe connexe : on ne peut pas passer d’un triangle à l’autre.' },
        { si: { choix: 2 }, texte: 'Chaque triangle est un cycle, mais un cycle eulérien doit passer par TOUTES les arêtes.' },
        { si: { choix: 3 }, texte: 'Le nombre d’arêtes n’est pas en cause : c’est la connexité.' },
      ],
      retourJuste: 'Oui : on ne peut pas passer d’un triangle à l’autre.',
      retourFaux: 'Le théorème suppose le graphe connexe. Ici, aucune chaîne ne relie les deux triangles.',
    },
    {
      id: 'q-liste',
      accompagnement: { nouveauxCas: ['v-ajout', 'v-liste'] },
      enonce: 'Un graphe connexe a des sommets de degrés 2, 4, 3, 3, 2. Il admet :',
      format: { kind: 'choix', choix: ['une chaîne eulérienne non fermée', 'un cycle eulérien', 'ni chaîne ni cycle eulérien', 'une chaîne et un cycle eulériens'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'conclure', contexte: 'liste' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['cas'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Il y a deux sommets impairs (les deux 3) : pas de cycle.' },
        { si: { choix: 2 }, texte: 'Deux sommets impairs : il y a une chaîne eulérienne.' },
        { si: { choix: 3 }, texte: 'Une chaîne non fermée et un cycle ne peuvent pas exister ensemble.' },
      ],
      retourJuste: 'Oui : deux sommets impairs.',
      retourFaux: 'Deux sommets de degré impair (3 et 3) : chaîne eulérienne non fermée entre eux.',
    },
    {
      id: 'q-ajout',
      contexte: 'c-e',
      accompagnement: { nouveauxCas: ['v-liste', 'v-ajout'] },
      enonce: 'Quelle arête faut-il ajouter à G pour qu’il admette un cycle eulérien ?',
      format: { kind: 'choix', choix: ['A–C', 'B–D', 'B–E', 'D–F'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'ajout', contexte: 'e' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['cas'] }],
      retourJuste: 'Oui : A et C deviennent de degré 4.',
      retourFaux: 'Il faut rendre pairs les deux sommets impairs, A et C : on ajoute A–C.',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-theoreme', 't-aretes'] },
      enonce: 'Dans une chaîne eulérienne, un même sommet :',
      format: { kind: 'choix', choix: ['peut être visité plusieurs fois', 'est visité exactement une fois', 'ne peut pas être visité', 'est toujours le départ'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'sommets' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['aretes'] }],
      retourJuste: 'Oui : seules les arêtes sont utilisées une fois.',
      retourFaux: 'La contrainte porte sur les arêtes ; on peut repasser par un sommet.',
    },
    {
      id: 'v-theoreme',
      accompagnement: { nouveauxCas: ['v-definition', 't-cas'] },
      enonce: 'Un graphe connexe admet une chaîne eulérienne NON fermée si et seulement si :',
      format: { kind: 'choix', choix: ['exactement deux sommets sont de degré impair', 'tous ses sommets sont de degré pair', 'au moins deux sommets sont de degré impair', 'aucun sommet n’est de degré 1'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'theoreme', contexte: 'chaine' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['cas'] }, { si: { choix: 2 }, hypotheses: ['cas'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Exactement deux sommets impairs : ce sont les extrémités de la chaîne.',
    },
    {
      id: 'v-pb-impairs',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-liste', 't-aretes'] },
      enonce: 'Combien de sommets de H ont un degré impair ?',
      format: { kind: 'nombre', attendu: '0' },
      evaluation: { niveau: 'application', situation: { capacite: 'degres', contexte: 'f' } },
      retourJuste: 'Oui : P 2, Q 2, R 4, S 2, T 2.',
      retourFaux: 'Degrés : P 2, Q 2, R 4, S 2, T 2. Aucun impair.',
    },
    {
      id: 'v-pb-conclusion',
      contexte: 'c-f',
      accompagnement: { nouveauxCas: ['v-ajout', 't-cas'] },
      enonce: 'Que peut-on dire de H ?',
      format: { kind: 'choix', choix: ['Il admet un cycle eulérien', 'Il admet seulement une chaîne eulérienne non fermée', 'Il n’admet aucune chaîne eulérienne, car R est visité deux fois', 'On ne peut pas conclure'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'conclure', contexte: 'f' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['cas'] }, { si: { choix: 2 }, hypotheses: ['aretes'] }],
      retourJuste: 'Oui : P–Q–R–S–T–R–P.',
      retourFaux: 'H est connexe et tous ses degrés sont pairs : cycle eulérien, par exemple P–Q–R–S–T–R–P.',
    },
    {
      id: 'v-extremites',
      accompagnement: { nouveauxCas: ['v-connexe', 't-aretes'] },
      enonce: 'Dans un graphe connexe, D et F sont les seuls sommets de degré impair. Par quel sommet une chaîne eulérienne peut-elle commencer ?',
      format: { kind: 'choix', choix: ['D ou F', 'n’importe quel sommet', 'un sommet de degré pair', 'aucun'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'extremites', contexte: 'nommes' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['cas'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Les extrémités sont les deux sommets impairs : D et F.',
    },
    {
      id: 'v-connexe',
      accompagnement: { nouveauxCas: ['v-extremites', 't-cas'] },
      enonce: 'Avant d’appliquer le théorème d’Euler, il faut vérifier que le graphe est :',
      format: { kind: 'choix', choix: ['connexe', 'complet', 'orienté', 'pondéré'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'connexite', contexte: 'hypothese' } },
      retourJuste: 'Oui.',
      retourFaux: 'Le théorème porte sur les graphes connexes.',
    },
    {
      id: 'v-liste',
      accompagnement: { nouveauxCas: ['v-ajout', 't-aretes'] },
      enonce: 'Un graphe connexe a des sommets de degrés 3, 3, 3, 3, 2. Il admet :',
      format: { kind: 'choix', choix: ['ni chaîne ni cycle eulérien', 'une chaîne eulérienne non fermée', 'un cycle eulérien', 'deux chaînes eulériennes'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'conclure', contexte: 'liste-b' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['cas'] }],
      retourJuste: 'Oui : quatre sommets impairs.',
      retourFaux: 'Quatre sommets impairs : une seule chaîne ne peut pas avoir quatre extrémités.',
    },
    {
      id: 'v-ajout',
      accompagnement: { nouveauxCas: ['v-liste', 't-cas'] },
      enonce: 'Un graphe connexe a exactement deux sommets impairs, X et Y, non adjacents. Pour obtenir un cycle eulérien, on peut ajouter l’arête :',
      format: { kind: 'choix', choix: ['X–Y', 'entre deux sommets pairs', 'entre X et un sommet pair', 'aucune : c’est impossible'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'ajout', contexte: 'general' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['cas'] }],
      retourJuste: 'Oui : X et Y deviennent pairs.',
      retourFaux: 'L’arête X–Y augmente de 1 les degrés de X et Y : tous les degrés deviennent pairs.',
    },

    // ─── Transferts ───
    {
      id: 't-aretes',
      enonce: 'Un facteur veut passer une seule fois dans chaque rue d’un quartier. Il cherche :',
      format: { kind: 'choix', choix: ['une chaîne eulérienne (rues = arêtes)', 'un trajet qui passe une seule fois à chaque carrefour'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'definition', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['aretes'] }],
      retourJuste: 'Oui : il peut repasser par un carrefour.',
      retourFaux: 'Les rues sont les arêtes : chacune une fois, c’est une chaîne eulérienne.',
    },
    {
      id: 't-cas',
      enonce: 'Un graphe connexe a des sommets de degrés 1, 3, 2, 2. Il admet :',
      format: { kind: 'choix', choix: ['une chaîne eulérienne non fermée', 'un cycle eulérien'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'conclure', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['cas'] }],
      retourJuste: 'Oui : deux sommets impairs (1 et 3).',
      retourFaux: 'Deux degrés impairs : chaîne non fermée, pas de cycle.',
    },

    // ─── Sondes ───
    {
      id: 's-aretes',
      enonce: 'Dans le problème d’Euler, ce qu’on doit utiliser exactement une fois, ce sont :',
      format: { kind: 'choix', choix: ['les arêtes', 'les sommets'], bonne: 0 },
      sonde: { hypothese: 'aretes', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Les arêtes, chacune une fois.',
    },
    {
      id: 's-cas',
      enonce: 'Dans un cycle, on entre dans chaque sommet autant de fois qu’on en sort. Les degrés sont donc :',
      format: { kind: 'choix', choix: ['tous pairs', 'tous impairs'], bonne: 0 },
      sonde: { hypothese: 'cas', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Entrées et sorties vont par paires : degrés pairs.',
    },
  ],
};
