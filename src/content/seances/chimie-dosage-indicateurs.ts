import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Dosages acido-basiques, sous-chapitre « indicateurs colorés ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : l'indicateur, couple dont la teinte change autour du pKa, et le pH à l'équivalence.
 */

export const SEANCE_CHIMIE_DOSAGE_INDICATEURS: Seance = {
  id: 'seance-chimie-dosage-indicateurs',
  titre: 'Choisir un indicateur coloré',
  subjectId: 'chimie',
  objectif: 'Choisir un indicateur coloré dont la zone de virage contient le pH à l’équivalence (BBT, phénolphtaléine, hélianthine) et réaliser un dosage colorimétrique en repérant le virage.',
  objectifs: [
    'Définir la zone de virage d’un indicateur.',
    'Choisir l’indicateur adapté au type de dosage.',
    'Repérer l’équivalence par le changement de teinte.',
  ],
  chapterId: 'acide-base',
  notions: ['dosage', 'ph'],
  competencyId: 'pct.dosage.equivalence',
  sousChapitre: 'chimie/acide-base/indicateurs-colores',
  review: 'pending',
  variantes: {
    'q-zone': ['v-zone'],
    'q-choix': ['v-choix'],
    'q-virage': ['v-virage'],
    'q-classer': ['v-classer'],
  },
  limite: 'Trois indicateurs usuels ; les teintes sensibles intermédiaires ne sont pas détaillées.',

  deroule: [
    { kind: 'explication', id: 'e-zone' },
    { kind: 'question', id: 'q-zone' },
    { kind: 'question', id: 'q-classer' },
    { kind: 'explication', id: 'e-choix' },
    { kind: 'question', id: 'q-choix' },
    { kind: 'question', id: 'q-virage' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-zone',
      titre: 'La zone de virage',
      approches: [
        {
          titre: 'Deux teintes, une zone',
          texte: 'Tu sais qu’un indicateur coloré est un couple HInd/Ind⁻ dont l’acide et la base n’ont pas la même couleur. Sa ZONE DE VIRAGE est l’intervalle de pH (≈ pKa ± 1) où l’on voit la teinte changer.\n\nTrois indicateurs à connaître :\n• hélianthine : 3,1 à 4,4 (rouge → jaune) ;\n• bleu de bromothymol (BBT) : 6,0 à 7,6 (jaune → bleu) ;\n• phénolphtaléine : 8,2 à 10 (incolore → rose).',
        },
        {
          titre: 'Plus simplement',
          texte: 'BBT à pH 5 : jaune ; à pH 9 : bleu ; entre 6,0 et 7,6 : vert (teinte sensible).',
        },
      ],
      exemple: { enonce: 'Phénolphtaléine dans une solution de pH 11.', etapes: ['11 > 10.', 'Rose.'] },
    },
    {
      id: 'e-choix',
      titre: 'Quel indicateur pour quel dosage ?',
      approches: [
        {
          titre: 'La zone doit contenir pHE',
          texte: 'Tu connais le pH à l’équivalence de chaque type de dosage. On choisit l’indicateur dont la ZONE DE VIRAGE CONTIENT pHE (ou est comprise dans le saut de pH) :\n• acide fort / base forte (pHE = 7) : BBT ;\n• acide faible / base forte (pHE > 7) : phénolphtaléine ;\n• base faible / acide fort (pHE < 7) : hélianthine.\n\nDosage colorimétrique : on verse jusqu’au changement de teinte persistant, à la goutte près. Le volume versé est alors VE.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Acide éthanoïque + soude : pHE ≈ 8,5 → phénolphtaléine (8,2–10).',
        },
      ],
      exemple: { enonce: 'HCl titré par la soude.', etapes: ['pHE = 7.', 'BBT (6,0–7,6).'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Zone de virage ≈ pKa ± 1.\nChoix : zone de virage contenant pHE.\nFort/fort : BBT ; acide faible/base forte : phénolphtaléine ; base faible/acide fort : hélianthine.\nVirage persistant ⇒ VE.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Ne pas choisir un indicateur qui vire avant le saut de pH.',
        },
      ],
      exemple: { enonce: 'NH₃ titré par HCl.', etapes: ['pHE < 7 : hélianthine.'] },
    },
    {
      id: 'x-choix',
      titre: 'La zone doit contenir pHE',
      approches: [
        {
          titre: 'Virer au bon moment',
          texte: 'Un indicateur change de teinte dans sa zone de virage. S’il vire loin de pHE, la couleur change trop tôt ou trop tard et le volume lu n’est pas VE. Pour un acide faible titré par la soude (pHE ≈ 8 à 9), le BBT virerait vers 7, avant l’équivalence : on prend la phénolphtaléine.',
        },
        {
          titre: 'Repère',
          texte: 'Comparer pHE aux trois zones : 3,1–4,4 ; 6,0–7,6 ; 8,2–10.',
        },
      ],
      exemple: { enonce: 'pHE = 8,7.', etapes: ['Dans 8,2–10 : phénolphtaléine.'] },
    },
    {
      id: 'x-virage',
      titre: 'Lire la teinte avec la zone',
      approches: [
        {
          titre: 'Avant, dans, après',
          texte: 'Si le pH est inférieur à la zone de virage, on voit la teinte de la forme acide ; s’il est supérieur, la teinte de la forme basique ; dans la zone, un mélange. Pour la phénolphtaléine : incolore sous 8,2, rose au-dessus de 10.',
        },
        {
          titre: 'Repère',
          texte: 'Comme pour la prédominance : acide à gauche, base à droite.',
        },
      ],
      exemple: { enonce: 'Hélianthine à pH 2.', etapes: ['2 < 3,1 : rouge.'] },
    },
  ],

  hypotheses: [
    { id: 'mauvais-indicateur', erreurId: 'chimie.acide-base.indicateur-inadapte', libelle: 'tu as peut-être choisi un indicateur dont la zone de virage ne contient pas le pH à l’équivalence', sondes: ['s-choix'], explication: 'x-choix', transferts: ['t-choix'] },
    { id: 'teinte-inverse', erreurId: 'chimie.acide-base.teinte-indicateur-inversee', libelle: 'tu as peut-être attribué la mauvaise teinte selon que le pH est sous ou au-dessus de la zone de virage', sondes: ['s-virage'], explication: 'x-virage', transferts: ['t-virage'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-zone',
      accompagnement: { nouveauxCas: ['v-classer', 'v-zone'] },
      enonce: 'La zone de virage d’un indicateur coloré est :',
      format: { kind: 'choix', choix: ['l’intervalle de pH où sa teinte change', 'le pH où il se décolore définitivement', 'le volume où l’on doit l’ajouter', 'toujours centrée sur pH 7'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'zone-virage', contexte: 'definition' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La teinte change de façon réversible dans un intervalle.' },
        { si: { choix: 2 }, texte: 'C’est un intervalle de pH, pas un volume.' },
        { si: { choix: 3 }, texte: 'Elle est centrée sur le pKa de l’indicateur, qui varie.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Intervalle de pH où la teinte change.',
    },
    {
      id: 'q-classer',
      accompagnement: { nouveauxCas: ['v-virage', 'v-classer'] },
      enonce: 'Associe chaque dosage à l’indicateur adapté.',
      format: {
        kind: 'classement',
        elements: ['HCl par la soude', 'Acide éthanoïque par la soude', 'Ammoniac par HCl', 'HNO₃ par la potasse'],
        categories: [{ id: 'bbt', label: 'BBT (6,0–7,6)' }, { id: 'phenol', label: 'Phénolphtaléine (8,2–10)' }, { id: 'helia', label: 'Hélianthine (3,1–4,4)' }],
        attendu: ['bbt', 'phenol', 'helia', 'bbt'],
      },
      evaluation: { niveau: 'application', situation: { capacite: 'choisir-indicateur', contexte: 'quatre-dosages' } },
      diagnostics: [{ si: { element: 1, categorie: 'bbt' }, hypotheses: ['mauvais-indicateur'] }, { si: { element: 2, categorie: 'bbt' }, hypotheses: ['mauvais-indicateur'] }],
      pourquoiFaux: [
        { si: { element: 1, categorie: 'bbt' }, texte: 'Acide faible / base forte : pHE > 7, le BBT virerait trop tôt. Phénolphtaléine.' },
        { si: { element: 2, categorie: 'bbt' }, texte: 'Base faible / acide fort : pHE < 7. Hélianthine.' },
        { si: { element: 0, categorie: 'phenol' }, texte: 'Fort / fort : pHE = 7, BBT.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'La zone de virage doit contenir pHE.',
    },
    {
      id: 'q-choix',
      accompagnement: { raisonnement: 'r-phe', guidage: ['g-zone'], nouveauxCas: ['v-virage', 'v-choix'] },
      enonce: 'On titre de l’acide méthanoïque par la soude. Le pH à l’équivalence vaut 8,3. Quel indicateur choisir ?',
      format: { kind: 'choix', choix: ['Phénolphtaléine (8,2–10)', 'BBT (6,0–7,6)', 'Hélianthine (3,1–4,4)', 'Aucun ne convient'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'choisir-indicateur', contexte: 'methanoique' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['mauvais-indicateur'] }, { si: { choix: 2 }, hypotheses: ['mauvais-indicateur'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '8,3 n’est pas dans 6,0–7,6 : le BBT virerait avant l’équivalence.' },
        { si: { choix: 2 }, texte: '8,3 est loin de 3,1–4,4.' },
        { si: { choix: 3 }, texte: '8,3 est dans la zone de la phénolphtaléine.' },
      ],
      retourJuste: 'Oui : 8,3 est dans 8,2–10.',
      retourFaux: 'pHE = 8,3 ∈ [8,2 ; 10] : phénolphtaléine.',
    },
    {
      id: 'q-virage',
      accompagnement: { nouveauxCas: ['v-zone', 'v-virage'] },
      enonce: 'On titre l’acide chlorhydrique par la soude avec du BBT (jaune en milieu acide, bleu en milieu basique). Quelle teinte au début du dosage ?',
      format: { kind: 'choix', choix: ['Jaune', 'Bleu', 'Vert', 'Incolore'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-teinte', contexte: 'bbt-debut' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['teinte-inverse'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Au début, le bécher est acide (pH < 6,0) : forme acide, jaune.' },
        { si: { choix: 2 }, texte: 'Le vert apparaît à l’équivalence, dans la zone de virage.' },
        { si: { choix: 3 }, texte: 'Le BBT est toujours coloré.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Milieu acide : jaune.',
    },

    // ─── Variantes ───
    {
      id: 'v-zone',
      accompagnement: { nouveauxCas: ['v-classer', 'v-choix'] },
      enonce: 'Un indicateur a pKa = 5,0. Sa zone de virage est environ :',
      format: { kind: 'choix', choix: ['4,0 à 6,0', '0 à 5,0', '5,0 à 14', '6,0 à 8,0'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'zone-virage', contexte: 'pka-5' } },
      retourJuste: 'Oui : pKa ± 1.',
      retourFaux: 'Zone ≈ pKa ± 1 : 4,0 à 6,0.',
    },
    {
      id: 'v-classer',
      accompagnement: { nouveauxCas: ['v-virage', 'v-choix'] },
      enonce: 'Pour doser l’ammoniac par l’acide chlorhydrique (pHE ≈ 5), on choisit plutôt :',
      format: { kind: 'choix', choix: ['l’hélianthine ou un indicateur virant vers 5', 'la phénolphtaléine', 'aucun indicateur', 'n’importe lequel'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'choisir-indicateur', contexte: 'ammoniac' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['mauvais-indicateur'] }, { si: { choix: 3 }, hypotheses: ['mauvais-indicateur'] }],
      retourJuste: 'Oui.',
      retourFaux: 'pHE < 7 : hélianthine.',
    },
    {
      id: 'v-choix',
      accompagnement: { nouveauxCas: ['v-virage', 't-choix'] },
      enonce: 'Le pH à l’équivalence d’un dosage vaut 7,0. Quel indicateur choisir ?',
      format: { kind: 'choix', choix: ['BBT (6,0–7,6)', 'Phénolphtaléine (8,2–10)', 'Hélianthine (3,1–4,4)', 'Aucun'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'choisir-indicateur', contexte: 'phe-7' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['mauvais-indicateur'] }, { si: { choix: 2 }, hypotheses: ['mauvais-indicateur'] }],
      retourJuste: 'Oui.',
      retourFaux: '7,0 ∈ [6,0 ; 7,6] : BBT.',
    },
    {
      id: 'v-virage',
      accompagnement: { nouveauxCas: ['v-zone', 'v-classer'] },
      enonce: 'On ajoute de la phénolphtaléine (incolore sous 8,2, rose au-dessus de 10) à une solution de pH 4. Teinte ?',
      format: { kind: 'choix', choix: ['Incolore', 'Rose', 'Bleu', 'Jaune'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-teinte', contexte: 'phenol-ph4' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['teinte-inverse'] }],
      retourJuste: 'Oui.',
      retourFaux: '4 < 8,2 : incolore.',
    },

    // ─── Transferts ───
    {
      id: 't-choix',
      enonce: 'Pour doser l’acide lactique d’un lait (acide faible) par la soude, un laboratoire laitier hésite entre BBT et phénolphtaléine. Lequel choisir ?',
      format: { kind: 'choix', choix: ['La phénolphtaléine', 'Le BBT', 'Les deux conviennent également', 'Ni l’un ni l’autre'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'choisir-indicateur', contexte: 'lait' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['mauvais-indicateur'] }, { si: { choix: 2 }, hypotheses: ['mauvais-indicateur'] }],
      retourJuste: 'Oui : pHE > 7.',
      retourFaux: 'Acide faible / soude : pHE > 7, phénolphtaléine.',
    },
    {
      id: 't-virage',
      enonce: 'Dosage de l’ammoniac par HCl avec l’hélianthine (jaune au-dessus de 4,4, rouge sous 3,1). Quelle teinte au début, quand le bécher ne contient que l’ammoniac ?',
      format: { kind: 'choix', choix: ['Jaune', 'Rouge', 'Orange', 'Incolore'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'lire-teinte', contexte: 'helianthine' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['teinte-inverse'] }],
      retourJuste: 'Oui : pH basique, au-dessus de 4,4.',
      retourFaux: 'Ammoniac : pH ≈ 11 > 4,4, jaune.',
    },

    // ─── Sondes ───
    {
      id: 's-choix',
      enonce: 'On choisit un indicateur dont la zone de virage :',
      format: { kind: 'choix', choix: ['contient le pH à l’équivalence', 'contient toujours 7'], bonne: 0 },
      sonde: { hypothese: 'mauvais-indicateur', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Contient pHE.',
    },
    {
      id: 's-virage',
      enonce: 'Si le pH est inférieur à la zone de virage, on voit la teinte de :',
      format: { kind: 'choix', choix: ['la forme acide', 'la forme basique'], bonne: 0 },
      sonde: { hypothese: 'teinte-inverse', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'La forme acide.',
    },

    // ─── Appui ───
    {
      id: 'r-phe',
      appui: 'raisonnement',
      enonce: 'L’indicateur doit changer de teinte exactement à l’équivalence. Sa zone de virage doit donc contenir :',
      format: { kind: 'choix', choix: ['le pH à l’équivalence', 'le pH initial', 'pH 7 dans tous les cas'], bonne: 0 },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['mauvais-indicateur'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Il virerait dès le début.' },
        { si: { choix: 2 }, texte: 'pHE vaut 7 seulement pour un dosage fort / fort.' },
      ],
      retourJuste: 'Exact.',
      retourFaux: 'pHE.',
    },
    {
      id: 'g-zone',
      appui: 'guidage',
      enonce: 'pHE = 8,3. Dans quelle zone se trouve-t-il ?',
      format: { kind: 'choix', choix: ['8,2–10', '6,0–7,6', '3,1–4,4'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['mauvais-indicateur'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: '8,3 > 7,6.' }, { si: { choix: 2 }, texte: '8,3 > 4,4.' }],
      retourJuste: 'Exact : phénolphtaléine.',
      retourFaux: '8,2–10 : phénolphtaléine.',
    },
  ],
};
