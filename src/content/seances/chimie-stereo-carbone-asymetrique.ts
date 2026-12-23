import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Stéréochimie, sous-chapitre « carbone asymétrique ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : la chiralité (séance précédente).
 */

export const SEANCE_CHIMIE_STEREO_CARBONE_ASYMETRIQUE: Seance = {
  id: 'seance-chimie-stereo-carbone-asymetrique',
  titre: 'Le carbone asymétrique',
  subjectId: 'chimie',
  objectif: 'Reconnaître un carbone asymétrique C* (lié à quatre groupes tous différents, en comparant les groupes entiers) et savoir qu’une molécule à un seul C* est chirale.',
  objectifs: [
    'Définir un carbone asymétrique : quatre groupes tous différents.',
    'Comparer des groupes entiers, pas seulement le premier atome.',
    'Compter les carbones asymétriques d’une molécule.',
    'Savoir qu’une molécule avec un seul C* est chirale.',
  ],
  chapterId: 'stereochimie',
  notions: ['stereo'],
  competencyId: 'chimie.stereo.identifier',
  sousChapitre: 'chimie/stereochimie/carbone-asymetrique',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-butanol': ['v-butanol'],
    'q-compter': ['v-compter'],
    'q-chirale': ['v-chirale'],
  },
  limite: 'Molécules acycliques simples ; les molécules à plusieurs C* et leurs formes méso se voient à la séance « diastéréoisomérie ».',

  deroule: [
    { kind: 'explication', id: 'e-cstar' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'question', id: 'q-butanol' },
    { kind: 'explication', id: 'e-compter' },
    { kind: 'question', id: 'q-compter' },
    { kind: 'question', id: 'q-chirale' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-cstar',
      titre: 'Quatre groupes tous différents',
      approches: [
        {
          titre: 'Un critère pratique de chiralité',
          texte: 'Tu sais qu’une molécule est chirale si elle n’est pas superposable à son image. Un critère simple : le CARBONE ASYMÉTRIQUE, noté C*. C’est un carbone lié à QUATRE atomes ou groupes d’atomes TOUS DIFFÉRENTS.\n\nAttention : on compare les GROUPES ENTIERS, pas seulement l’atome directement lié. CH₃ et CH₂–CH₃ commencent tous deux par C, mais ce sont deux groupes différents.\n\nUne molécule qui possède UN SEUL carbone asymétrique est CHIRALE.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Butan-2-ol CH₃–CH(OH)–CH₂–CH₃ : le carbone 2 porte H, OH, CH₃, C₂H₅. Quatre groupes différents → C*.\nPropan-2-ol CH₃–CH(OH)–CH₃ : deux CH₃ identiques → pas de C*.',
        },
      ],
      exemple: { enonce: 'Acide lactique CH₃–CH(OH)–COOH.', etapes: ['Carbone central : H, OH, CH₃, COOH.', 'Quatre groupes différents : C*, la molécule est chirale.'] },
    },
    {
      id: 'e-compter',
      titre: 'Compter les C*',
      approches: [
        {
          titre: 'Examiner chaque carbone',
          texte: 'Tu sais reconnaître un C*. Pour les compter, on passe en revue chaque carbone :\n• un carbone qui porte deux H (CH₂) ou trois H (CH₃) n’est jamais asymétrique ;\n• un carbone engagé dans une double liaison n’a que trois voisins : jamais asymétrique ;\n• il reste à vérifier les autres un par un.\n\nExemple : 2,3-dichlorobutane CH₃–CHCl–CHCl–CH₃ : les carbones 2 et 3 portent chacun H, Cl, CH₃ et le reste de la chaîne → 2 C*.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On élimine vite les CH₃, CH₂ et les carbones à double liaison, puis on teste ceux qui restent.',
        },
      ],
      exemple: { enonce: '2-chlorobutane CH₃–CHCl–CH₂–CH₃.', etapes: ['C1 (CH₃), C3 (CH₂), C4 (CH₃) : éliminés.', 'C2 : H, Cl, CH₃, C₂H₅ : C*.', 'Un seul C*.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'C* : carbone lié à quatre groupes tous différents (groupes entiers).\nCH₃, CH₂, C= : jamais C*.\nUn seul C* → molécule chirale.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Écris les quatre groupes du carbone testé, puis compare-les deux à deux.',
        },
      ],
      exemple: { enonce: 'CHFClBr.', etapes: ['H, F, Cl, Br : tous différents.', 'C* : molécule chirale.'] },
    },
    {
      id: 'x-identiques',
      titre: 'Deux groupes identiques suffisent à exclure',
      approches: [
        {
          titre: 'TOUS différents',
          texte: 'Il faut que les QUATRE groupes soient différents. Si deux d’entre eux sont identiques (deux CH₃, deux H…), le carbone n’est pas asymétrique. Propan-2-ol : H, OH, CH₃, CH₃ → deux CH₃ identiques, pas de C*.',
        },
        {
          titre: 'Repère',
          texte: 'Trois groupes différents ne suffisent pas.',
        },
      ],
      exemple: { enonce: 'CH₃–CHCl–CH₃.', etapes: ['Deux CH₃.', 'Pas de C*.'] },
    },
    {
      id: 'x-groupes',
      titre: 'Comparer les groupes entiers',
      approches: [
        {
          titre: 'Ne pas s’arrêter au premier atome',
          texte: 'Dans le butan-2-ol, le carbone 2 est lié à deux atomes de carbone. Mais l’un appartient à CH₃, l’autre à CH₂–CH₃ : ces groupes sont différents. Il faut regarder le groupe en entier, jusqu’à trouver une différence.',
        },
        {
          titre: 'Exemple',
          texte: 'CH₃ ≠ C₂H₅ ≠ COOH, même s’ils commencent tous par C.',
        },
      ],
      exemple: { enonce: 'Carbone portant H, OH, CH₃, C₂H₅.', etapes: ['CH₃ et C₂H₅ sont différents.', 'C*.'] },
    },
  ],

  hypotheses: [
    { id: 'deux-identiques', erreurId: 'chimie.stereochimie.cstar-groupes-identiques', libelle: 'tu as peut-être compté comme asymétrique un carbone qui porte deux groupes identiques', sondes: ['s-definition'], explication: 'x-identiques', transferts: ['t-definition'] },
    { id: 'premier-atome', erreurId: 'chimie.stereochimie.cstar-premier-atome', libelle: 'tu as peut-être comparé seulement les atomes directement liés, au lieu des groupes entiers', sondes: ['s-groupes'], explication: 'x-groupes', transferts: ['t-groupes'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-compter', 'v-definition'] },
      enonce: 'Le carbone central du propan-2-ol CH₃–CH(OH)–CH₃ est-il asymétrique ?',
      format: { kind: 'choix', choix: ['Non, il porte deux CH₃ identiques', 'Oui, il porte un OH', 'Oui, il porte quatre groupes', 'Oui, il porte un H'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'reconnaitre-cstar', contexte: 'propanol' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['deux-identiques'] }, { si: { choix: 2 }, hypotheses: ['deux-identiques'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le OH ne suffit pas : il faut quatre groupes TOUS différents. Ici, deux CH₃.' },
        { si: { choix: 2 }, texte: 'Tout carbone a quatre liaisons ; il faut qu’elles mènent à quatre groupes différents.' },
        { si: { choix: 3 }, texte: 'Le H est un groupe parmi d’autres ; les deux CH₃ identiques excluent le C*.' },
      ],
      retourJuste: 'Oui : H, OH, CH₃, CH₃ ne sont pas tous différents.',
      retourFaux: 'Groupes : H, OH, CH₃, CH₃. Deux identiques : pas de C*.',
    },
    {
      id: 'q-butanol',
      accompagnement: { raisonnement: 'r-groupes', guidage: ['g-liste'], nouveauxCas: ['v-compter', 'v-butanol'] },
      enonce: 'Le carbone 2 du butan-2-ol CH₃–CH(OH)–CH₂–CH₃ est-il asymétrique ?',
      format: { kind: 'choix', choix: ['Oui : H, OH, CH₃ et C₂H₅ sont différents', 'Non : il est lié à deux atomes de carbone', 'Non : il porte un H', 'Non : il est au milieu de la chaîne'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'reconnaitre-cstar', contexte: 'butanol' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['premier-atome'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Les deux carbones voisins appartiennent à CH₃ et à C₂H₅ : ces groupes sont différents. On compare les groupes entiers.' },
        { si: { choix: 2 }, texte: 'Porter un H n’empêche rien : H compte comme l’un des quatre groupes.' },
        { si: { choix: 3 }, texte: 'La position dans la chaîne n’est pas le critère.' },
      ],
      retourJuste: 'Oui : C*, donc le butan-2-ol est chiral.',
      retourFaux: 'H, OH, CH₃, C₂H₅ : quatre groupes différents. C’est un C*.',
    },
    {
      id: 'q-compter',
      accompagnement: { nouveauxCas: ['v-chirale', 'v-compter'] },
      enonce: 'Combien de carbones asymétriques possède le 2,3-dichlorobutane CH₃–CHCl–CHCl–CH₃ ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'compter-cstar', contexte: 'dichlorobutane' } },
      indice: 'Élimine les CH₃, puis teste les carbones 2 et 3.',
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['premier-atome'] }, { si: { valeur: '4' }, hypotheses: ['deux-identiques'] }],
      pourquoiFaux: [
        { si: { valeur: '0' }, texte: 'Le carbone 2 porte H, Cl, CH₃ et CHCl–CH₃ : quatre groupes différents. Idem pour le carbone 3.' },
        { si: { valeur: '4' }, texte: 'Les CH₃ portent trois H identiques : jamais asymétriques.' },
        { si: { valeur: '1' }, texte: 'La molécule est symétrique : si le carbone 2 est C*, le carbone 3 l’est aussi.' },
      ],
      retourJuste: 'Oui : les carbones 2 et 3.',
      retourFaux: 'C2 et C3 portent chacun H, Cl, CH₃ et le reste de la chaîne : 2 C*.',
    },
    {
      id: 'q-chirale',
      accompagnement: { nouveauxCas: ['v-definition', 'v-chirale'] },
      enonce: 'L’acide lactique CH₃–CH(OH)–COOH possède un seul carbone asymétrique. Cette molécule est :',
      format: { kind: 'choix', choix: ['chirale', 'achirale', 'chirale seulement à chaud', 'impossible à dire'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'cstar-chiralite', contexte: 'lactique' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Une molécule à un seul C* n’est jamais superposable à son image : elle est chirale.' },
        { si: { choix: 2 }, texte: 'La chiralité ne dépend pas de la température.' },
        { si: { choix: 3 }, texte: 'Un seul C* suffit pour conclure : chirale.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Un seul C* → molécule chirale.',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-compter', 't-definition'] },
      enonce: 'Le carbone de CH₃–CHCl–CH₃ (2-chloropropane) qui porte le chlore est-il asymétrique ?',
      format: { kind: 'choix', choix: ['Non', 'Oui, car il porte un Cl', 'Oui, car il porte un H', 'Oui, il a quatre liaisons'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'reconnaitre-cstar', contexte: 'chloropropane' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['deux-identiques'] }, { si: { choix: 3 }, hypotheses: ['deux-identiques'] }],
      retourJuste: 'Oui : deux CH₃ identiques.',
      retourFaux: 'H, Cl, CH₃, CH₃ : deux identiques, pas de C*.',
    },
    {
      id: 'v-butanol',
      accompagnement: { nouveauxCas: ['v-compter', 'v-chirale'] },
      enonce: 'Le carbone central de CHFClBr est-il asymétrique ?',
      format: { kind: 'choix', choix: ['Oui', 'Non, il porte un H', 'Non, il n’a pas de carbone voisin', 'Non, il porte des halogènes'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'reconnaitre-cstar', contexte: 'chfclbr' } },
      retourJuste: 'Oui : H, F, Cl, Br tous différents.',
      retourFaux: 'H, F, Cl, Br : quatre groupes différents, C*.',
    },
    {
      id: 'v-compter',
      accompagnement: { nouveauxCas: ['v-chirale', 'v-definition'] },
      enonce: 'Combien de carbones asymétriques possède le 2-chlorobutane CH₃–CHCl–CH₂–CH₃ ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'compter-cstar', contexte: 'chlorobutane' } },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['premier-atome'] }],
      retourJuste: 'Oui : le carbone 2.',
      retourFaux: 'Seul C2 porte H, Cl, CH₃, C₂H₅ : 1 C*.',
    },
    {
      id: 'v-chirale',
      accompagnement: { nouveauxCas: ['v-definition', 'v-butanol'] },
      enonce: 'Le butan-2-ol possède un seul C*. Est-il superposable à son image dans un miroir ?',
      format: { kind: 'choix', choix: ['Non, il est chiral', 'Oui, il est achiral', 'Oui, car il contient OH', 'Cela dépend du solvant'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'cstar-chiralite', contexte: 'butanol' } },
      retourJuste: 'Oui.',
      retourFaux: 'Un seul C* : non superposable à son image, chiral.',
    },

    // ─── Transferts ───
    {
      id: 't-definition',
      enonce: 'L’éthanol CH₃–CH₂–OH a-t-il un carbone asymétrique ?',
      format: { kind: 'choix', choix: ['Non', 'Oui, le carbone qui porte OH', 'Oui, les deux carbones', 'Oui, le carbone du CH₃'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'reconnaitre-cstar', contexte: 'ethanol' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['deux-identiques'] }, { si: { choix: 2 }, hypotheses: ['deux-identiques'] }],
      retourJuste: 'Oui : CH₂ porte deux H.',
      retourFaux: 'Le carbone du CH₂OH porte deux H identiques : pas de C*.',
    },
    {
      id: 't-groupes',
      enonce: 'L’alanine, un acide aminé, a pour formule CH₃–CH(NH₂)–COOH. Son carbone central porte H, NH₂, CH₃ et COOH. Est-il asymétrique ?',
      format: { kind: 'choix', choix: ['Oui', 'Non, il est lié à deux atomes de carbone', 'Non, il porte un azote', 'Non, il porte un H'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'reconnaitre-cstar', contexte: 'alanine' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['premier-atome'] }],
      retourJuste: 'Oui : CH₃ et COOH sont des groupes différents.',
      retourFaux: 'CH₃ ≠ COOH : quatre groupes différents, C*.',
    },

    // ─── Sondes ───
    {
      id: 's-definition',
      enonce: 'Un carbone lié à H, OH, CH₃, CH₃ est-il asymétrique ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'deux-identiques', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : il ne l’est pas.',
      retourFaux: 'Non : deux CH₃ identiques.',
    },
    {
      id: 's-groupes',
      enonce: 'Les groupes CH₃ et CH₂–CH₃ sont-ils identiques ?',
      format: { kind: 'choix', choix: ['Non', 'Oui, ils commencent par C'], bonne: 0 },
      sonde: { hypothese: 'premier-atome', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : ils sont différents.',
      retourFaux: 'Non : on compare les groupes entiers.',
    },

    // ─── Appui ───
    {
      id: 'r-groupes',
      appui: 'raisonnement',
      enonce: 'Pour comparer deux groupes liés à un carbone, que faut-il regarder ?',
      format: { kind: 'choix', choix: ['Le groupe entier, jusqu’à trouver une différence', 'Seulement l’atome directement lié', 'Seulement la masse du groupe', 'Seulement le nombre d’hydrogènes'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['premier-atome'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'CH₃ et C₂H₅ commencent tous deux par C ; pourtant ce sont des groupes différents.' },
        { si: { choix: 2 }, texte: 'La masse est une conséquence : on compare la composition du groupe.' },
        { si: { choix: 3 }, texte: 'Le nombre d’H seul ne suffit pas à décrire un groupe.' },
      ],
      retourJuste: 'Exact : on compare les groupes entiers.',
      retourFaux: 'On compare les groupes entiers, pas seulement le premier atome.',
    },
    {
      id: 'g-liste',
      appui: 'guidage',
      enonce: 'Dans le butan-2-ol, les deux groupes carbonés liés au carbone 2 sont :',
      format: { kind: 'choix', choix: ['CH₃ et CH₂–CH₃', 'CH₃ et CH₃', 'CH₂ et CH₂'], bonne: 0 },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'D’un côté CH₃, de l’autre CH₂–CH₃ (la fin de la chaîne).' },
        { si: { choix: 2 }, texte: 'Le groupe de droite est CH₂–CH₃ en entier.' },
      ],
      retourJuste: 'Exact : deux groupes différents. Avec H et OH, cela fait 4 groupes différents : C*.',
      retourFaux: 'CH₃ et CH₂–CH₃ : différents. Avec H et OH, le carbone 2 est un C*.',
    },
  ],
};
