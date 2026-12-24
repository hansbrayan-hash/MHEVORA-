import type { Seance } from '@/tutor/types';

/**
 * SÉANCE SVTEEHB — Échanges cellulaires, sous-chapitre « respiration cellulaire et fermentations ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : le transport actif consomme de l'ATP (séance précédente) ; le pain qui lève.
 */

export const SEANCE_SVT_RESPIRATION: Seance = {
  id: 'seance-svt-respiration',
  titre: 'Respiration cellulaire et fermentations',
  subjectId: 'svt',
  objectif: 'Expliquer le rôle de l’ATP, situer les étapes de la respiration cellulaire (glycolyse, cycle de Krebs, chaîne respiratoire) et comparer respiration et fermentations (conditions, produits, rendement en ATP).',
  objectifs: [
    'Expliquer pourquoi l’ATP doit être régénéré.',
    'Situer les trois étapes de la respiration.',
    'Comparer respiration et fermentation.',
    'Calculer un rapport de rendement.',
  ],
  chapterId: 'echanges-cellulaires',
  notions: ['atp'],
  competencyId: 'svt.cellule.atp',
  sousChapitre: 'svt/echanges-cellulaires/respiration-cellulaire-fermentations',
  review: 'pending',
  variantes: {
    'q-atp': ['v-atp'],
    'q-etapes': ['v-etapes'],
    'q-comparer': ['v-comparer'],
    'q-rendement': ['v-rendement'],
  },
  limite: 'Bilans globaux ; on retient environ 36 ATP par glucose pour la respiration et 2 pour la fermentation.',

  deroule: [
    { kind: 'explication', id: 'e-respiration' },
    { kind: 'question', id: 'q-atp' },
    { kind: 'question', id: 'q-etapes' },
    { kind: 'explication', id: 'e-fermentation' },
    { kind: 'question', id: 'q-comparer' },
    { kind: 'question', id: 'q-rendement' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-respiration',
      titre: 'Fabriquer l’ATP avec du dioxygène',
      approches: [
        {
          titre: 'L’ATP et la respiration',
          texte: 'Tu sais que le transport actif consomme de l’ATP. L’ATP (adénosine triphosphate) est la « monnaie énergétique » : ATP + H₂O → ADP + Pi + énergie. La cellule en contient très peu : elle doit la RÉGÉNÉRER sans arrêt.\n\nAvec du dioxygène, elle le fait par la RESPIRATION CELLULAIRE, qui oxyde complètement le glucose :\n• GLYCOLYSE dans le CYTOPLASME : glucose → 2 pyruvates ;\n• CYCLE DE KREBS dans la MATRICE de la mitochondrie ;\n• CHAÎNE RESPIRATOIRE dans la MEMBRANE INTERNE de la mitochondrie : elle consomme l’O₂.',
        },
        {
          titre: 'Bilan',
          texte: 'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O, avec environ 36 ATP par glucose.',
        },
      ],
      exemple: { enonce: 'Où le glucose commence-t-il à être dégradé ?', etapes: ['Dans le cytoplasme : glycolyse.', 'La suite se passe dans la mitochondrie.'] },
    },
    {
      id: 'e-fermentation',
      titre: 'Sans dioxygène : les fermentations',
      approches: [
        {
          titre: 'Glycolyse seulement',
          texte: 'Tu sais que la respiration a besoin de dioxygène. SANS O₂, après la glycolyse, le pyruvate est transformé dans le CYTOPLASME sans être complètement oxydé : c’est une FERMENTATION. Le rendement est faible : 2 ATP par glucose.\n\n• Fermentation ALCOOLIQUE (levures) : C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂ (vin de palme, pain, bière).\n• Fermentation LACTIQUE (muscle très sollicité, yaourt) : glucose → 2 acides lactiques.',
        },
        {
          titre: 'Comparer les rendements',
          texte: 'Respiration : environ 36 ATP ; fermentation : 2 ATP. Rapport : 36 ÷ 2 = 18. La respiration est environ 18 fois plus rentable.',
        },
      ],
      exemple: { enonce: 'Pâte à pain qui lève.', etapes: ['Les levures fermentent le sucre.', 'Le CO₂ produit fait gonfler la pâte.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'ATP → ADP + Pi + énergie ; il faut le régénérer en continu.\nRespiration (avec O₂) : glycolyse (cytoplasme), Krebs (matrice), chaîne respiratoire (membrane interne) ; environ 36 ATP par glucose ; produits CO₂ et H₂O.\nFermentation (sans O₂) : dans le cytoplasme, 2 ATP ; alcoolique (éthanol + CO₂) ou lactique.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Présence d’O₂ et mitochondries actives ⇒ respiration.',
        },
      ],
      exemple: { enonce: 'Coureur qui sprinte longtemps.', etapes: ['Manque d’O₂ dans le muscle.', 'Fermentation lactique.'] },
    },
    {
      id: 'x-lieu',
      titre: 'La glycolyse est dans le cytoplasme',
      approches: [
        {
          titre: 'Seule la suite est mitochondriale',
          texte: 'On croit souvent que toute la respiration a lieu dans la mitochondrie. La GLYCOLYSE se fait dans le CYTOPLASME ; seuls le cycle de Krebs (matrice) et la chaîne respiratoire (membrane interne) sont dans la mitochondrie. C’est pourquoi la fermentation, qui n’utilise que la glycolyse, se passe entièrement dans le cytoplasme.',
        },
        {
          titre: 'Repère',
          texte: 'Glycolyse : cytoplasme, commune à la respiration et à la fermentation.',
        },
      ],
      exemple: { enonce: 'Levure privée d’O₂.', etapes: ['Ses mitochondries ne servent plus ; la glycolyse continue.'] },
    },
    {
      id: 'x-rendement',
      titre: 'Qui rapporte le plus d’ATP ?',
      approches: [
        {
          titre: 'Oxydation complète ou non',
          texte: 'La respiration oxyde COMPLÈTEMENT le glucose jusqu’à CO₂ et H₂O : elle en tire environ 36 ATP. La fermentation s’arrête en route (éthanol ou acide lactique gardent de l’énergie) : 2 ATP seulement. La fermentation n’est donc pas « plus efficace » : elle permet de survivre sans O₂.',
        },
        {
          titre: 'Repère',
          texte: '36 contre 2 : respiration environ 18 fois plus rentable.',
        },
      ],
      exemple: { enonce: 'Éthanol produit par fermentation.', etapes: ['Il contient encore de l’énergie (il brûle).'] },
    },
  ],

  hypotheses: [
    { id: 'tout-mitochondrie', erreurId: 'svt.echanges.lieu-glycolyse', libelle: 'tu penses peut-être que toute la respiration, glycolyse comprise, a lieu dans la mitochondrie', sondes: ['s-lieu'], explication: 'x-lieu', transferts: ['t-lieu'] },
    { id: 'fermentation-rentable', erreurId: 'svt.echanges.rendement-fermentation', libelle: 'tu as peut-être confondu les rendements de la respiration et de la fermentation', sondes: ['s-rendement'], explication: 'x-rendement', transferts: ['t-rendement'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-atp',
      accompagnement: { nouveauxCas: ['v-etapes', 'v-atp'] },
      enonce: 'Pourquoi la cellule doit-elle régénérer l’ATP en permanence ?',
      format: { kind: 'choix', choix: ['Elle en contient peu et l’utilise sans cesse', 'L’ATP est toxique', 'L’ATP sort de la cellule', 'L’ATP ne sert qu’une fois par jour'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'role-atp', contexte: 'regeneration' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’ATP n’est pas toxique : c’est la monnaie énergétique.' },
        { si: { choix: 2 }, texte: 'Il est utilisé dans la cellule.' },
        { si: { choix: 3 }, texte: 'Il est consommé en continu (contraction, transports, synthèses).' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Petit stock, forte consommation.',
    },
    {
      id: 'q-etapes',
      accompagnement: { raisonnement: 'r-glycolyse', guidage: ['g-fermentation'], nouveauxCas: ['v-comparer', 'v-etapes'] },
      enonce: 'Associe chaque étape de la respiration à son lieu.',
      format: {
        kind: 'classement',
        elements: ['Glycolyse', 'Cycle de Krebs', 'Chaîne respiratoire'],
        categories: [{ id: 'cyto', label: 'Cytoplasme' }, { id: 'matrice', label: 'Matrice mitochondriale' }, { id: 'membrane', label: 'Membrane interne' }],
        attendu: ['cyto', 'matrice', 'membrane'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'etapes-respiration', contexte: 'lieux' } },
      indice: 'La fermentation, qui se fait hors de la mitochondrie, commence par la même étape.',
      diagnostics: [{ si: { element: 0, categorie: 'matrice' }, hypotheses: ['tout-mitochondrie'] }, { si: { element: 0, categorie: 'membrane' }, hypotheses: ['tout-mitochondrie'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 'matrice' }, texte: 'La glycolyse se fait dans le cytoplasme.' },
        { si: { element: 0, categorie: 'membrane' }, texte: 'La glycolyse se fait dans le cytoplasme.' },
        { si: { element: 1, categorie: 'membrane' }, texte: 'Krebs : dans la matrice.' },
        { si: { element: 2, categorie: 'matrice' }, texte: 'La chaîne respiratoire est portée par la membrane interne.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Cytoplasme, matrice, membrane interne.',
    },
    {
      id: 'q-comparer',
      accompagnement: { nouveauxCas: ['v-rendement', 'v-comparer'] },
      enonce: 'Classe chaque caractéristique.',
      format: {
        kind: 'classement',
        elements: ['A besoin de dioxygène', 'Produit de l’éthanol ou de l’acide lactique', 'Environ 36 ATP par glucose', '2 ATP par glucose'],
        categories: [{ id: 'resp', label: 'Respiration' }, { id: 'ferm', label: 'Fermentation' }],
        attendu: ['resp', 'ferm', 'resp', 'ferm'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'comparer', contexte: 'caracteristiques' } },
      diagnostics: [{ si: { element: 2, categorie: 'ferm' }, hypotheses: ['fermentation-rentable'] }, { si: { element: 3, categorie: 'resp' }, hypotheses: ['fermentation-rentable'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 'ferm' }, texte: 'La fermentation se fait sans O₂.' },
        { si: { element: 1, categorie: 'resp' }, texte: 'La respiration produit CO₂ et H₂O.' },
        { si: { element: 2, categorie: 'ferm' }, texte: 'L’oxydation complète rapporte environ 36 ATP : respiration.' },
        { si: { element: 3, categorie: 'resp' }, texte: '2 ATP : rendement faible de la fermentation.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'O₂ et 36 ATP : respiration ; sans O₂ et 2 ATP : fermentation.',
    },
    {
      id: 'q-rendement',
      accompagnement: { nouveauxCas: ['v-atp', 'v-rendement'] },
      enonce: 'Une cellule dégrade 5 molécules de glucose par fermentation. Combien d’ATP produit-elle ?',
      format: { kind: 'nombre', attendu: '10' },
      evaluation: { niveau: 'application', situation: { capacite: 'rendement', contexte: 'fermentation' } },
      diagnostics: [{ si: { valeur: '180' }, hypotheses: ['fermentation-rentable'] }],
      pourquoiFaux: [{ si: { valeur: '180' }, texte: '36 ATP, c’est la respiration ; la fermentation donne 2 ATP par glucose.' }],
      retourJuste: 'Oui : 5 × 2 = 10.',
      retourFaux: '2 ATP par glucose : 5 × 2 = 10.',
    },

    // ─── Variantes ───
    {
      id: 'v-atp',
      accompagnement: { nouveauxCas: ['v-etapes', 'v-comparer'] },
      enonce: 'L’hydrolyse de l’ATP donne :',
      format: { kind: 'choix', choix: ['ADP + Pi + énergie', 'glucose + O₂', 'CO₂ + H₂O', 'éthanol'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'role-atp', contexte: 'hydrolyse' } },
      retourJuste: 'Oui.',
      retourFaux: 'ADP + Pi + énergie.',
    },
    {
      id: 'v-etapes',
      accompagnement: { nouveauxCas: ['v-comparer', 'v-rendement'] },
      enonce: 'Quelle étape consomme le dioxygène ?',
      format: { kind: 'choix', choix: ['La chaîne respiratoire', 'La glycolyse', 'La fermentation', 'L’hydrolyse de l’ATP'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'etapes-respiration', contexte: 'oxygene' } },
      retourJuste: 'Oui : dans la membrane interne de la mitochondrie.',
      retourFaux: 'La chaîne respiratoire.',
    },
    {
      id: 'v-comparer',
      accompagnement: { nouveauxCas: ['v-rendement', 'v-atp'] },
      enonce: 'Des levures en cuve fermée, sans dioxygène, produisent :',
      format: { kind: 'choix', choix: ['de l’éthanol et du CO₂', 'du CO₂ et de l’eau seulement', 'de l’acide lactique', 'du dioxygène'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'comparer', contexte: 'levures' } },
      retourJuste: 'Oui : fermentation alcoolique.',
      retourFaux: 'Éthanol + CO₂.',
    },
    {
      id: 'v-rendement',
      accompagnement: { nouveauxCas: ['v-atp', 'v-etapes'] },
      enonce: 'Combien de fois la respiration (36 ATP par glucose) est-elle plus rentable que la fermentation (2 ATP) ?',
      format: { kind: 'nombre', attendu: '18' },
      evaluation: { niveau: 'application', situation: { capacite: 'rendement', contexte: 'rapport' } },
      diagnostics: [{ si: { valeur: '34' }, hypotheses: ['fermentation-rentable'] }],
      pourquoiFaux: [{ si: { valeur: '34' }, texte: '« Combien de fois » : c’est une division, 36 ÷ 2.' }],
      retourJuste: 'Oui.',
      retourFaux: '36 ÷ 2 = 18.',
    },

    // ─── Transferts ───
    {
      id: 't-lieu',
      enonce: 'Des globules rouges humains n’ont pas de mitochondries. Comment produisent-ils leur ATP ?',
      format: { kind: 'choix', choix: ['Par glycolyse puis fermentation, dans le cytoplasme', 'Par le cycle de Krebs', 'Par la chaîne respiratoire', 'Ils n’en produisent pas'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'etapes-respiration', contexte: 'globules' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['tout-mitochondrie'] }, { si: { choix: 1 }, hypotheses: ['tout-mitochondrie'] }],
      retourJuste: 'Oui.',
      retourFaux: 'La glycolyse se fait dans le cytoplasme.',
    },
    {
      id: 't-rendement',
      enonce: 'Pour obtenir 36 ATP par fermentation, combien de molécules de glucose faut-il ?',
      format: { kind: 'nombre', attendu: '18' },
      evaluation: { niveau: 'application', situation: { capacite: 'rendement', contexte: 'glucose' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['fermentation-rentable'] }],
      retourJuste: 'Oui : 36 ÷ 2.',
      retourFaux: '2 ATP par glucose : 36 ÷ 2 = 18.',
    },

    // ─── Sondes ───
    {
      id: 's-lieu',
      enonce: 'La glycolyse a lieu :',
      format: { kind: 'choix', choix: ['dans le cytoplasme', 'dans la mitochondrie'], bonne: 0 },
      sonde: { hypothese: 'tout-mitochondrie', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Dans le cytoplasme.',
    },
    {
      id: 's-rendement',
      enonce: 'Le processus qui fournit le plus d’ATP par glucose est :',
      format: { kind: 'choix', choix: ['la respiration', 'la fermentation'], bonne: 0 },
      sonde: { hypothese: 'fermentation-rentable', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'La respiration.',
    },

    // ─── Appui ───
    {
      id: 'r-glycolyse',
      appui: 'raisonnement',
      enonce: 'La glycolyse est commune à la respiration et à la fermentation. La fermentation se passe-t-elle dans la mitochondrie ?',
      format: { kind: 'choix', choix: ['Non, dans le cytoplasme', 'Oui'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['tout-mitochondrie'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Sans O₂, la mitochondrie ne fonctionne pas ; la fermentation est cytoplasmique.' }],
      retourJuste: 'Exact.',
      retourFaux: 'Dans le cytoplasme.',
    },
    {
      id: 'g-fermentation',
      appui: 'guidage',
      enonce: 'Donc la glycolyse se fait :',
      format: { kind: 'choix', choix: ['dans le cytoplasme', 'dans la matrice'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['tout-mitochondrie'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Commune à la fermentation, elle est cytoplasmique.' }],
      retourJuste: 'Exact ; Krebs est dans la matrice, la chaîne dans la membrane interne.',
      retourFaux: 'Dans le cytoplasme.',
    },
  ],
};
