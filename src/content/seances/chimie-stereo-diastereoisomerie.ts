import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Stéréochimie, sous-chapitre « diastéréoisomérie ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : isomérie Z/E et énantiomérie (séances précédentes).
 */

export const SEANCE_CHIMIE_STEREO_DIASTEREOISOMERIE: Seance = {
  id: 'seance-chimie-stereo-diastereoisomerie',
  titre: 'Les diastéréoisomères',
  subjectId: 'chimie',
  objectif: 'Reconnaître des diastéréoisomères (stéréoisomères non énantiomères : Z/E, molécules à deux C* dont un seul est inversé), savoir qu’ils ont des propriétés différentes et qu’une molécule à n C* a au plus 2ⁿ stéréoisomères.',
  objectifs: [
    'Définir des diastéréoisomères.',
    'Savoir que les isomères Z et E sont des diastéréoisomères.',
    'Classer des paires de stéréoisomères : énantiomères ou diastéréoisomères.',
    'Utiliser « au plus 2ⁿ stéréoisomères pour n C* ».',
  ],
  chapterId: 'stereochimie',
  notions: ['stereo'],
  competencyId: 'chimie.stereo.identifier',
  sousChapitre: 'chimie/stereochimie/diastereoisomerie',
  review: 'pending',
  variantes: {
    'q-ze': ['v-ze'],
    'q-paires': ['v-paires'],
    'q-nombre': ['v-nombre'],
    'q-proprietes': ['v-proprietes'],
  },
  limite: 'Les composés méso (moins de 2ⁿ stéréoisomères) sont seulement cités.',

  deroule: [
    { kind: 'explication', id: 'e-diastereo' },
    { kind: 'question', id: 'q-ze' },
    { kind: 'question', id: 'q-paires' },
    { kind: 'explication', id: 'e-deux-cstar' },
    { kind: 'question', id: 'q-nombre' },
    { kind: 'question', id: 'q-proprietes' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-diastereo',
      titre: 'Les stéréoisomères qui ne sont pas des images',
      approches: [
        {
          titre: 'Une définition par exclusion',
          texte: 'Tu connais deux familles de stéréoisomères : Z/E (double liaison) et les énantiomères (images non superposables). Des stéréoisomères qui NE SONT PAS images l’un de l’autre dans un miroir sont des DIASTÉRÉOISOMÈRES.\n\nExemple principal : les isomères Z et E du but-2-ène. Ils ne sont pas images l’un de l’autre : ce sont des diastéréoisomères.\n\nContrairement aux énantiomères, des diastéréoisomères ont des propriétés physiques et chimiques DIFFÉRENTES (températures de fusion, d’ébullition, solubilité).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Stéréoisomères = même formule développée, disposition spatiale différente.\n• images dans un miroir → énantiomères ;\n• sinon → diastéréoisomères.',
        },
      ],
      exemple: { enonce: '(Z)- et (E)-but-2-ène.', etapes: ['Stéréoisomères (même enchaînement).', 'Pas images l’un de l’autre : diastéréoisomères.', 'Températures d’ébullition différentes.'] },
    },
    {
      id: 'e-deux-cstar',
      titre: 'Molécules à deux carbones asymétriques',
      approches: [
        {
          titre: 'Jusqu’à 2ⁿ stéréoisomères',
          texte: 'Tu sais qu’un C* donne deux énantiomères. Chaque C* peut avoir deux configurations. Avec n carbones asymétriques, il y a AU PLUS 2ⁿ stéréoisomères : 4 pour deux C*.\n\nPour deux C* notés « droite/gauche » : (D,D), (G,G), (D,G), (G,D).\n• tout inverser : (D,D) et (G,G) sont énantiomères ;\n• n’inverser qu’un seul C* : (D,D) et (D,G) sont diastéréoisomères.\n\nParfois une forme symétrique (méso) réduit ce nombre : c’est pourquoi on dit « au plus ».',
        },
        {
          titre: 'Plus simplement',
          texte: 'Tout inverser → énantiomère.\nInverser une partie seulement → diastéréoisomère.\n\n3 C* → au plus 2³ = 8 stéréoisomères.',
        },
      ],
      exemple: { enonce: 'Une molécule à 2 C*.', etapes: ['Au plus 2² = 4 stéréoisomères.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Diastéréoisomères : stéréoisomères non énantiomères.\nZ et E sont des diastéréoisomères.\nDeux C* : tout inverser → énantiomères ; un seul inversé → diastéréoisomères.\nPropriétés différentes.\nn C* → au plus 2ⁿ stéréoisomères.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Énantiomères : propriétés physiques identiques. Diastéréoisomères : différentes.',
        },
      ],
      exemple: { enonce: '2 C*, on inverse les deux.', etapes: ['Énantiomère.'] },
    },
    {
      id: 'x-ze',
      titre: 'Z et E ne sont pas des énantiomères',
      approches: [
        {
          titre: 'Pas d’image miroir',
          texte: 'Le (Z)-but-2-ène est plan ; son image dans un miroir est encore du (Z)-but-2-ène, pas du E. Z et E ne sont donc pas images l’un de l’autre : ce sont des diastéréoisomères. D’ailleurs leurs températures d’ébullition diffèrent, ce qui est impossible pour des énantiomères.',
        },
        {
          titre: 'Repère',
          texte: 'Z/E → toujours diastéréoisomères.',
        },
      ],
      exemple: { enonce: 'Acides maléique (Z) et fumarique (E).', etapes: ['Diastéréoisomères : Tf 131 °C et 287 °C.'] },
    },
    {
      id: 'x-nombre',
      titre: 'Puissance de 2, pas multiplication par 2',
      approches: [
        {
          titre: 'Chaque C* double le nombre',
          texte: 'Chaque C* a deux configurations possibles. Avec 2 C* : 2 × 2 = 4 combinaisons. Avec 3 C* : 2 × 2 × 2 = 8. C’est 2ⁿ, pas 2 × n : pour 3 C*, 8 et non 6.',
        },
        {
          titre: 'Contrôle',
          texte: '1 C* → 2 ; 2 C* → 4 ; 3 C* → 8.',
        },
      ],
      exemple: { enonce: '4 C*.', etapes: ['Au plus 2⁴ = 16.'] },
    },
  ],

  hypotheses: [
    { id: 'ze-enantiomeres', erreurId: 'chimie.stereochimie.ze-enantiomeres', libelle: 'tu penses peut-être que les isomères Z et E sont des énantiomères', sondes: ['s-ze'], explication: 'x-ze', transferts: ['t-ze'] },
    { id: 'deux-fois-n', erreurId: 'chimie.stereochimie.stereoisomeres-2n-lineaire', libelle: 'tu as peut-être calculé 2 × n au lieu de 2ⁿ stéréoisomères', sondes: ['s-nombre'], explication: 'x-nombre', transferts: ['t-nombre'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-ze',
      accompagnement: { nouveauxCas: ['v-paires', 'v-ze'] },
      enonce: 'Le (Z)-but-2-ène et le (E)-but-2-ène sont :',
      format: { kind: 'choix', choix: ['des diastéréoisomères', 'des énantiomères', 'deux conformations', 'la même molécule'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre-diastereo', contexte: 'butene' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ze-enantiomeres'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Z et E ne sont pas images l’un de l’autre ; leurs températures d’ébullition diffèrent : ce sont des diastéréoisomères.' },
        { si: { choix: 2 }, texte: 'Passer de Z à E exige de rompre une liaison : ce n’est pas une conformation.' },
        { si: { choix: 3 }, texte: 'Ce sont deux espèces différentes.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Z et E : stéréoisomères non images l’un de l’autre, donc diastéréoisomères.',
    },
    {
      id: 'q-paires',
      accompagnement: { nouveauxCas: ['v-nombre', 'v-paires'] },
      enonce: 'Range chaque paire de stéréoisomères.',
      format: {
        kind: 'classement',
        elements: ['Deux molécules images non superposables', 'Isomères Z et E d’un alcène', 'Molécules à deux C* dont un seul a été inversé', 'Molécules à deux C* dont les deux ont été inversés'],
        categories: [{ id: 'enan', label: 'Énantiomères' }, { id: 'dia', label: 'Diastéréoisomères' }],
        attendu: ['enan', 'dia', 'dia', 'enan'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'classer-stereoisomeres', contexte: 'quatre-paires' } },
      diagnostics: [{ si: { element: 1, categorie: 'enan' }, hypotheses: ['ze-enantiomeres'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 'dia' }, texte: 'Images non superposables : c’est la définition des énantiomères.' },
        { si: { element: 1, categorie: 'enan' }, texte: 'Z et E ne sont pas images l’un de l’autre : diastéréoisomères.' },
        { si: { element: 2, categorie: 'enan' }, texte: 'N’inverser qu’un C* ne donne pas l’image miroir : diastéréoisomères.' },
        { si: { element: 3, categorie: 'dia' }, texte: 'Tout inverser donne l’image dans un miroir : énantiomères.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Images (tout inversé) : énantiomères. Z/E, ou un seul C* inversé : diastéréoisomères.',
    },
    {
      id: 'q-nombre',
      accompagnement: { raisonnement: 'r-nombre', guidage: ['g-produit'], nouveauxCas: ['v-proprietes', 'v-nombre'] },
      enonce: 'Une molécule possède 3 carbones asymétriques (et aucune symétrie particulière). Combien de stéréoisomères peut-elle avoir au plus ?',
      format: { kind: 'nombre', attendu: '8' },
      evaluation: { niveau: 'application', situation: { capacite: 'nombre-stereoisomeres', contexte: '3-cstar' } },
      indice: '2ⁿ avec n = 3.',
      diagnostics: [{ si: { valeur: '6' }, hypotheses: ['deux-fois-n'] }],
      pourquoiFaux: [
        { si: { valeur: '6' }, texte: 'Tu as calculé 2 × 3. Chaque C* double le nombre : 2 × 2 × 2 = 8.' },
        { si: { valeur: '9' }, texte: '3² = 9 : c’est 2³ qu’il faut, deux configurations par C*.' },
      ],
      retourJuste: 'Oui : 2³ = 8.',
      retourFaux: 'Au plus 2³ = 8 stéréoisomères.',
    },
    {
      id: 'q-proprietes',
      accompagnement: { nouveauxCas: ['v-ze', 'v-proprietes'] },
      enonce: 'L’acide maléique (Z) fond à 131 °C et l’acide fumarique (E) à 287 °C. Cette différence est :',
      format: { kind: 'choix', choix: ['normale : ce sont des diastéréoisomères', 'impossible : ce sont des énantiomères', 'une erreur de mesure', 'due à des formules brutes différentes'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'proprietes-diastereo', contexte: 'maleique' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ze-enantiomeres'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Z et E ne sont pas énantiomères ; diastéréoisomères, ils ont des propriétés différentes.' },
        { si: { choix: 2 }, texte: 'Les diastéréoisomères ont normalement des températures de fusion différentes.' },
        { si: { choix: 3 }, texte: 'Même formule brute C₄H₄O₄.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Diastéréoisomères : propriétés physiques différentes, c’est normal.',
    },

    // ─── Variantes ───
    {
      id: 'v-ze',
      accompagnement: { nouveauxCas: ['v-paires', 't-ze'] },
      enonce: 'Les isomères Z et E du 1,2-dichloroéthène ClCH=CHCl sont :',
      format: { kind: 'choix', choix: ['des diastéréoisomères', 'des énantiomères', 'identiques', 'des conformations'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre-diastereo', contexte: 'dichloroethene' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ze-enantiomeres'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Z/E : toujours diastéréoisomères.',
    },
    {
      id: 'v-paires',
      accompagnement: { nouveauxCas: ['v-nombre', 'v-proprietes'] },
      enonce: 'Une molécule a deux C*. On inverse la configuration d’un seul des deux. On obtient :',
      format: { kind: 'choix', choix: ['un diastéréoisomère', 'un énantiomère', 'la même molécule', 'une conformation'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'classer-stereoisomeres', contexte: 'un-inverse' } },
      retourJuste: 'Oui.',
      retourFaux: 'Un seul C* inversé : pas l’image miroir, diastéréoisomère.',
    },
    {
      id: 'v-nombre',
      accompagnement: { nouveauxCas: ['v-proprietes', 'v-ze'] },
      enonce: 'Combien de stéréoisomères, au plus, pour une molécule à 2 carbones asymétriques ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'nombre-stereoisomeres', contexte: '2-cstar' } },
      retourJuste: 'Oui : 2² = 4.',
      retourFaux: '2² = 4.',
    },
    {
      id: 'v-proprietes',
      accompagnement: { nouveauxCas: ['v-ze', 'v-paires'] },
      enonce: 'Peut-on séparer deux diastéréoisomères par distillation ?',
      format: { kind: 'choix', choix: ['Oui, leurs températures d’ébullition diffèrent', 'Non, elles sont identiques', 'Non, ce sont des énantiomères', 'Non, ils réagissent ensemble'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'proprietes-diastereo', contexte: 'distillation' } },
      retourJuste: 'Oui.',
      retourFaux: 'Diastéréoisomères : propriétés différentes, séparables par distillation.',
    },

    // ─── Transferts ───
    {
      id: 't-ze',
      enonce: 'Un élève dit : « Le (Z)-pent-2-ène et le (E)-pent-2-ène sont des énantiomères, car ce sont des stéréoisomères. » Qu’en penses-tu ?',
      format: { kind: 'choix', choix: ['Faux : ce sont des diastéréoisomères', 'Vrai : tous les stéréoisomères sont énantiomères', 'Vrai : ils ont un C*', 'Faux : ce sont des conformations'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'reconnaitre-diastereo', contexte: 'pentene' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ze-enantiomeres'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Z et E ne sont pas images l’un de l’autre : diastéréoisomères.',
    },
    {
      id: 't-nombre',
      enonce: 'Le glucose (forme ouverte) possède 4 carbones asymétriques. Combien de stéréoisomères au plus ?',
      format: { kind: 'nombre', attendu: '16' },
      evaluation: { niveau: 'application', situation: { capacite: 'nombre-stereoisomeres', contexte: 'glucose' } },
      diagnostics: [{ si: { valeur: '8' }, hypotheses: ['deux-fois-n'] }],
      retourJuste: 'Oui : 2⁴ = 16.',
      retourFaux: '2⁴ = 16 (et non 2 × 4 = 8).',
    },

    // ─── Sondes ───
    {
      id: 's-ze',
      enonce: 'Les isomères Z et E sont :',
      format: { kind: 'choix', choix: ['des diastéréoisomères', 'des énantiomères'], bonne: 0 },
      sonde: { hypothese: 'ze-enantiomeres', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Des diastéréoisomères.',
    },
    {
      id: 's-nombre',
      enonce: 'Pour 3 C*, le nombre maximal de stéréoisomères est :',
      format: { kind: 'choix', choix: ['2³ = 8', '2 × 3 = 6'], bonne: 0 },
      sonde: { hypothese: 'deux-fois-n', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '2³ = 8.',
    },

    // ─── Appui ───
    {
      id: 'r-nombre',
      appui: 'raisonnement',
      enonce: 'Chaque C* peut avoir 2 configurations. Avec deux C*, combien de combinaisons ?',
      format: { kind: 'choix', choix: ['2 × 2 = 4', '2 + 2 = 4, donc on additionne', '2', '3'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['deux-fois-n'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le résultat est le même ici, mais on MULTIPLIE : pour 3 C*, 2 + 2 + 2 = 6 serait faux, 2 × 2 × 2 = 8 est juste.' },
        { si: { choix: 2 }, texte: '2, c’est pour un seul C*.' },
        { si: { choix: 3 }, texte: 'Pour chaque configuration du premier, deux pour le second : 4.' },
      ],
      retourJuste: 'Exact : on multiplie, d’où 2ⁿ.',
      retourFaux: 'Pour chaque choix du premier C*, deux choix pour le second : 2 × 2. D’où 2ⁿ.',
    },
    {
      id: 'g-produit',
      appui: 'guidage',
      enonce: 'Combien vaut 2 × 2 × 2 ?',
      format: { kind: 'nombre', attendu: '8' },
      pourquoiFaux: [{ si: { valeur: '6' }, texte: '2 × 2 = 4, puis 4 × 2 = 8.' }],
      retourJuste: 'Exact : 8 stéréoisomères au plus.',
      retourFaux: '2 × 2 × 2 = 8.',
    },
  ],
};
