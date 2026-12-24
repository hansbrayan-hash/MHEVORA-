import type { Seance } from '@/tutor/types';

/**
 * SÉANCE SVTEEHB — Génétique, sous-chapitre « arbres généalogiques ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : dominant, récessif, hétérozygote et l'échiquier (séance précédente).
 */

export const SEANCE_SVT_ARBRES: Seance = {
  id: 'seance-svt-arbres',
  titre: 'Arbres généalogiques',
  subjectId: 'svt',
  objectif: 'Lire un arbre généalogique, déterminer si l’allèle d’une maladie est dominant ou récessif (et s’il est porté par le chromosome X), écrire les génotypes certains et calculer un risque.',
  objectifs: [
    'Lire les symboles d’un arbre.',
    'Reconnaître un allèle récessif ou dominant.',
    'Repérer une transmission liée à l’X.',
    'Calculer le risque pour un enfant.',
  ],
  chapterId: 'genetique',
  notions: ['genetique-humaine'],
  competencyId: 'svt.genetique.risque',
  sousChapitre: 'svt/genetique/arbres-genealogiques',
  review: 'pending',
  variantes: {
    'q-symboles': ['v-symboles'],
    'q-recessif': ['v-recessif'],
    'q-genotypes': ['v-genotypes'],
    'q-risque': ['v-risque'],
  },
  limite: 'Un seul gène, dominance complète ; transmission autosomale ou liée à l’X.',

  deroule: [
    { kind: 'explication', id: 'e-lire' },
    { kind: 'question', id: 'q-symboles' },
    { kind: 'question', id: 'q-recessif' },
    { kind: 'explication', id: 'e-risque' },
    { kind: 'question', id: 'q-genotypes' },
    { kind: 'question', id: 'q-risque' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-lire',
      titre: 'Lire un arbre et trouver le mode de transmission',
      approches: [
        {
          titre: 'Symboles et indices',
          texte: 'Tu sais qu’un allèle récessif peut être caché chez un hétérozygote. Dans un arbre : CARRÉ = homme, ROND = femme, symbole NOIRCI = malade ; un trait horizontal relie les parents, les enfants sont en dessous ; chaque génération a un chiffre romain (I, II, III).\n\nTrois indices :\n• deux parents SAINS ont un enfant MALADE ⇒ l’allèle de la maladie est RÉCESSIF (les parents le cachaient) ;\n• chaque malade a au moins un parent malade ⇒ allèle probablement DOMINANT ;\n• surtout des GARÇONS malades, nés de mères saines ⇒ gène probablement porté par le chromosome X.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Une maladie qui « saute » une génération est récessive.',
        },
      ],
      exemple: { enonce: 'Parents II-1 et II-2 sains, fille III-1 malade.', etapes: ['Allèle caché chez les parents.', 'Récessif.'] },
    },
    {
      id: 'e-risque',
      titre: 'Génotypes et risque',
      approches: [
        {
          titre: 'Méthode',
          texte: 'Tu sais reconnaître un allèle récessif. Pour une maladie récessive (allèle m, normal N) :\n• un malade est forcément m//m ;\n• un parent sain d’un enfant malade lui a transmis m : il est N//m (porteur sain).\n\nPour le risque, chaque hétérozygote transmet m avec la probabilité 1/2. Deux parents N//m : risque = 1/2 × 1/2 = 1/4 pour CHAQUE enfant, quel que soit le nombre d’enfants déjà nés.',
        },
        {
          titre: 'Drépanocytose',
          texte: 'Maladie récessive autosomale fréquente en Afrique centrale. Deux parents sains qui ont déjà un enfant drépanocytaire sont A//s : risque de 1/4 à chaque grossesse.',
        },
      ],
      exemple: { enonce: 'N//m × m//m.', etapes: ['1/2 × 1 = 1/2.', 'Risque 1/2.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Parents sains, enfant malade ⇒ allèle récessif ; parents N//m.\nMalade avec allèle récessif : m//m.\nGarçons malades nés de mères saines ⇒ gène probablement sur l’X.\nDeux hétérozygotes : risque 1/4 à chaque naissance.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Écris d’abord les génotypes certains, puis seulement les probabilités.',
        },
      ],
      exemple: { enonce: 'Troisième enfant d’un couple N//m × N//m qui a déjà deux enfants malades.', etapes: ['Risque toujours 1/4.'] },
    },
    {
      id: 'x-recessif',
      titre: 'Parents sains, enfant malade',
      approches: [
        {
          titre: 'L’allèle était caché',
          texte: 'Si l’allèle de la maladie était dominant, un parent qui le porte serait malade. Or ici les deux parents sont sains et leur enfant est malade : chacun portait l’allèle sans l’exprimer. Un allèle qui peut être présent sans s’exprimer est RÉCESSIF.',
        },
        {
          titre: 'Repère',
          texte: 'Sains + sains → malade : récessif.',
        },
      ],
      exemple: { enonce: 'Albinisme chez un enfant de parents non albinos.', etapes: ['Allèle récessif.'] },
    },
    {
      id: 'x-risque',
      titre: 'Le hasard n’a pas de mémoire',
      approches: [
        {
          titre: 'Chaque naissance est indépendante',
          texte: 'Chaque fécondation réunit deux gamètes au hasard. Avoir déjà eu un enfant malade ne change pas la probabilité pour le suivant : elle reste 1/4 pour deux parents hétérozygotes. Dire « ils ont déjà eu leur enfant malade, le risque est nul » est faux.',
        },
        {
          titre: 'Repère',
          texte: 'Comme une pièce : le résultat précédent ne compte pas.',
        },
      ],
      exemple: { enonce: 'Couple A//s × A//s avec un enfant SS.', etapes: ['Prochain enfant : 1/4.'] },
    },
  ],

  hypotheses: [
    { id: 'recessif-dominant', erreurId: 'svt.genetique.lecture-arbre', libelle: 'tu as peut-être conclu à un allèle dominant alors que des parents sains ont un enfant malade', sondes: ['s-recessif'], explication: 'x-recessif', transferts: ['t-recessif'] },
    { id: 'memoire-hasard', erreurId: 'svt.genetique.risque-independant', libelle: 'tu penses peut-être que le risque change selon les enfants déjà nés', sondes: ['s-risque'], explication: 'x-risque', transferts: ['t-risque'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-symboles',
      accompagnement: { nouveauxCas: ['v-recessif', 'v-symboles'] },
      enonce: 'Dans un arbre généalogique, un rond noirci représente :',
      format: { kind: 'choix', choix: ['une femme malade', 'un homme malade', 'une femme saine', 'un homme sain'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'symboles', contexte: 'rond' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’homme est un carré.' },
        { si: { choix: 2 }, texte: 'Noirci signifie malade.' },
        { si: { choix: 3 }, texte: 'Rond : femme ; noirci : malade.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Rond = femme, noirci = malade.',
    },
    {
      id: 'q-recessif',
      accompagnement: { raisonnement: 'r-cache', guidage: ['g-recessif'], nouveauxCas: ['v-genotypes', 'v-recessif'] },
      enonce: 'Dans une famille, deux parents sains ont un fils malade. L’allèle de la maladie est :',
      format: { kind: 'choix', choix: ['récessif', 'dominant', 'impossible à dire', 'sur le chromosome Y'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'mode-transmission', contexte: 'fils' } },
      indice: 'Un parent qui porte un allèle dominant est-il sain ?',
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['recessif-dominant'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Dominant, l’allèle rendrait malade le parent qui le porte.' },
        { si: { choix: 2 }, texte: 'Ce cas suffit : parents sains, enfant malade.' },
        { si: { choix: 3 }, texte: 'Le père est sain : rien n’indique le Y.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Allèle caché chez les parents : récessif.',
    },
    {
      id: 'q-genotypes',
      accompagnement: { nouveauxCas: ['v-risque', 'v-genotypes'] },
      enonce: 'Maladie récessive autosomale (allèle m). Un père sain a une fille malade. Le génotype du père est :',
      format: { kind: 'choix', choix: ['N//m', 'N//N', 'm//m', 'impossible à savoir'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'genotypes', contexte: 'pere' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Sa fille m//m a reçu un m de lui.' },
        { si: { choix: 2 }, texte: 'Il est sain : il a au moins un N.' },
        { si: { choix: 3 }, texte: 'Sain avec une fille malade : forcément N//m.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Sain et transmetteur : N//m.',
    },
    {
      id: 'q-risque',
      accompagnement: { nouveauxCas: ['v-symboles', 'v-risque'] },
      enonce: 'Deux parents A//s (drépanocytose récessive) ont déjà deux enfants malades. Quel est le risque que le troisième soit malade ?',
      format: { kind: 'choix', choix: ['1/4', '0', '1/2', '1'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'risque', contexte: 'drepanocytose' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['memoire-hasard'] }, { si: { choix: 3 }, hypotheses: ['memoire-hasard'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Les naissances précédentes ne changent pas le hasard.' },
        { si: { choix: 2 }, texte: '1/2 × 1/2 = 1/4.' },
        { si: { choix: 3 }, texte: 'Chaque enfant a sa propre probabilité : 1/4.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: '1/2 × 1/2 = 1/4 à chaque naissance.',
    },

    // ─── Variantes ───
    {
      id: 'v-symboles',
      accompagnement: { nouveauxCas: ['v-recessif', 'v-genotypes'] },
      enonce: 'Dans un arbre, les chiffres romains I, II, III désignent :',
      format: { kind: 'choix', choix: ['les générations', 'les malades', 'les frères', 'les chromosomes'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'symboles', contexte: 'generations' } },
      retourJuste: 'Oui.',
      retourFaux: 'Les générations.',
    },
    {
      id: 'v-recessif',
      accompagnement: { nouveauxCas: ['v-genotypes', 'v-risque'] },
      enonce: 'Une maladie touche surtout des garçons, nés de mères saines. Le gène est probablement :',
      format: { kind: 'choix', choix: ['porté par le chromosome X', 'dominant autosomal', 'porté par le Y', 'absent'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'mode-transmission', contexte: 'garcons' } },
      retourJuste: 'Oui : comme l’hémophilie.',
      retourFaux: 'Garçons via mères saines : chromosome X.',
    },
    {
      id: 'v-genotypes',
      accompagnement: { nouveauxCas: ['v-risque', 'v-symboles'] },
      enonce: 'Maladie récessive : quel est le génotype d’une personne malade ?',
      format: { kind: 'choix', choix: ['m//m', 'N//m', 'N//N', 'N ou m'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'genotypes', contexte: 'malade' } },
      retourJuste: 'Oui.',
      retourFaux: 'Récessif exprimé : homozygote m//m.',
    },
    {
      id: 'v-risque',
      accompagnement: { nouveauxCas: ['v-symboles', 'v-recessif'] },
      enonce: 'Maladie récessive. Un père malade (m//m) et une mère porteuse (N//m). Risque pour un enfant ?',
      format: { kind: 'choix', choix: ['1/2', '1/4', '0', '1'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'risque', contexte: 'pere-malade' } },
      retourJuste: 'Oui : 1 × 1/2.',
      retourFaux: 'Le père transmet toujours m ; la mère 1 fois sur 2 : 1/2.',
    },

    // ─── Transferts ───
    {
      id: 't-recessif',
      enonce: 'Dans une famille, l’albinisme apparaît chez un petit-fils alors que ses parents et grands-parents ne sont pas albinos. Que conclure ?',
      format: { kind: 'choix', choix: ['L’allèle de l’albinisme est récessif', 'Il est dominant', 'Il ne se transmet pas', 'Il vient d’une infection'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'mode-transmission', contexte: 'albinisme' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['recessif-dominant'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Il a « sauté » des générations : récessif.',
    },
    {
      id: 't-risque',
      enonce: 'Un couple AS × AS dit : « Notre premier enfant est AA, donc le prochain sera sûrement SS. » Qu’en penser ?',
      format: { kind: 'choix', choix: ['Faux : le risque reste 1/4 à chaque naissance', 'Vrai', 'Le risque est passé à 1/2', 'Le risque est nul'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'risque', contexte: 'couple-AS' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['memoire-hasard'] }, { si: { choix: 2 }, hypotheses: ['memoire-hasard'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Chaque naissance est indépendante : 1/4.',
    },

    // ─── Sondes ───
    {
      id: 's-recessif',
      enonce: 'Parents sains, enfant malade : l’allèle est',
      format: { kind: 'choix', choix: ['récessif', 'dominant'], bonne: 0 },
      sonde: { hypothese: 'recessif-dominant', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Récessif.',
    },
    {
      id: 's-risque',
      enonce: 'Un enfant déjà malade modifie-t-il le risque pour le suivant ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'memoire-hasard', pour: [{ choix: 1 }] },
      retourJuste: 'Oui, c’est ça.',
      retourFaux: 'Non.',
    },

    // ─── Appui ───
    {
      id: 'r-cache',
      appui: 'raisonnement',
      enonce: 'Les parents sont sains mais ont transmis l’allèle. Cet allèle s’exprimait-il chez eux ?',
      format: { kind: 'choix', choix: ['Non, il était caché', 'Oui'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['recessif-dominant'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'S’il s’exprimait, ils seraient malades.' }],
      retourJuste: 'Exact.',
      retourFaux: 'Il était caché.',
    },
    {
      id: 'g-recessif',
      appui: 'guidage',
      enonce: 'Un allèle présent mais caché chez un hétérozygote est :',
      format: { kind: 'choix', choix: ['récessif', 'dominant'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['recessif-dominant'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Le dominant s’exprime toujours chez l’hétérozygote.' }],
      retourJuste: 'Exact.',
      retourFaux: 'Récessif.',
    },
  ],
};
