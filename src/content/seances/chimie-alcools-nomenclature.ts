import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Alcools, sous-chapitre « nomenclature et classes d'alcools ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : la nomenclature des alcanes (classe de première).
 */

export const SEANCE_CHIMIE_ALCOOLS_NOMENCLATURE: Seance = {
  id: 'seance-chimie-alcools-nomenclature',
  titre: 'Nommer un alcool et trouver sa classe',
  subjectId: 'chimie',
  objectif: 'Nommer un alcool (alcane → « -ol » avec l’indice le plus petit) et déterminer sa classe (primaire, secondaire, tertiaire) en comptant les carbones liés au carbone fonctionnel.',
  objectifs: [
    'Reconnaître le groupe hydroxyle –OH sur un carbone tétragonal.',
    'Nommer un alcool avec l’indice de position le plus petit.',
    'Déterminer la classe d’un alcool.',
    'Utiliser la formule générale CₙH₂ₙ₊₁OH.',
  ],
  chapterId: 'alcools',
  notions: ['alcools'],
  competencyId: 'chimie.alcools.oxydation',
  sousChapitre: 'chimie/alcools/nomenclature-classes-alcools',
  review: 'pending',
  variantes: {
    'q-nom': ['v-nom'],
    'q-classes': ['v-classes'],
    'q-indice': ['v-indice'],
    'q-formule': ['v-formule'],
  },
  limite: 'Alcools saturés à chaîne simple ou peu ramifiée ; les polyols se voient en lecture.',

  deroule: [
    { kind: 'explication', id: 'e-nom' },
    { kind: 'question', id: 'q-nom' },
    { kind: 'question', id: 'q-indice' },
    { kind: 'explication', id: 'e-classes' },
    { kind: 'question', id: 'q-classes' },
    { kind: 'question', id: 'q-formule' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-nom',
      titre: 'De l’alcane à l’alcool',
      approches: [
        {
          titre: 'Remplacer « e » par « ol »',
          texte: 'Tu sais nommer les alcanes : méthane, éthane, propane, butane… Un ALCOOL possède un groupe hydroxyle –OH porté par un carbone tétragonal (lié à quatre atomes).\n\nPour le nommer :\n1. trouver la chaîne carbonée la plus longue qui contient le carbone portant –OH ;\n2. la numéroter pour que ce carbone ait le plus PETIT indice possible ;\n3. remplacer le « e » final de l’alcane par « ol », précédé de cet indice.',
        },
        {
          titre: 'Plus simplement',
          texte: 'CH₃–CH₂OH : 2 carbones (éthane) → éthanol.\nCH₃–CH(OH)–CH₃ : propane, OH sur le carbone 2 → propan-2-ol.\nCH₃–CH₂–CH(OH)–CH₃ : on numérote depuis la droite → butan-2-ol (et non butan-3-ol).',
        },
      ],
      exemple: { enonce: 'Nommer CH₃–CH₂–CH₂–CH₂OH.', etapes: ['4 carbones : butane.', 'OH sur le carbone 1.', 'Butan-1-ol.'] },
    },
    {
      id: 'e-classes',
      titre: 'Primaire, secondaire, tertiaire',
      approches: [
        {
          titre: 'Compter les carbones voisins',
          texte: 'Tu sais repérer le carbone qui porte –OH (le carbone fonctionnel). La CLASSE d’un alcool dépend du nombre d’atomes de CARBONE liés à ce carbone fonctionnel :\n• 1 carbone voisin (ou 0, pour le méthanol) : alcool PRIMAIRE ;\n• 2 carbones voisins : alcool SECONDAIRE ;\n• 3 carbones voisins : alcool TERTIAIRE.\n\nLa classe est importante : elle décide du produit de l’oxydation ménagée.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Éthanol CH₃–CH₂OH : le carbone fonctionnel a 1 voisin carboné → primaire.\nPropan-2-ol : 2 voisins → secondaire.\n2-méthylpropan-2-ol (CH₃)₃C–OH : 3 voisins → tertiaire.',
        },
      ],
      exemple: { enonce: 'Butan-2-ol CH₃–CH(OH)–CH₂–CH₃.', etapes: ['Le carbone 2 est lié à CH₃ et à CH₂ : 2 carbones.', 'Alcool secondaire.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Alcool : –OH sur un carbone tétragonal ; CₙH₂ₙ₊₁OH.\nNom : alcane, « e » → « ol », indice le plus petit.\nClasse : nombre de carbones liés au carbone fonctionnel (1 : primaire ; 2 : secondaire ; 3 : tertiaire).',
        },
        {
          titre: 'Se vérifier',
          texte: 'On compte les CARBONES voisins, pas les hydrogènes.',
        },
      ],
      exemple: { enonce: 'Propan-1-ol.', etapes: ['Carbone 1 lié à un seul carbone.', 'Primaire.'] },
    },
    {
      id: 'x-classe',
      titre: 'On compte les carbones',
      approches: [
        {
          titre: 'Pas les hydrogènes',
          texte: 'La classe se lit en comptant les atomes de CARBONE liés au carbone qui porte –OH. Compter les hydrogènes donne l’inverse : un alcool primaire (–CH₂OH) a deux H sur ce carbone, un tertiaire n’en a aucun.',
        },
        {
          titre: 'Repère',
          texte: 'Primaire = 1 carbone voisin ; tertiaire = 3.',
        },
      ],
      exemple: { enonce: '(CH₃)₃C–OH.', etapes: ['3 carbones voisins, 0 H.', 'Tertiaire.'] },
    },
    {
      id: 'x-indice',
      titre: 'Le plus petit indice',
      approches: [
        {
          titre: 'Numéroter depuis le bon bout',
          texte: 'La chaîne peut se numéroter dans deux sens. On choisit celui qui donne au carbone portant –OH le plus PETIT numéro. CH₃–CH₂–CH(OH)–CH₃ : depuis la gauche, OH sur C3 ; depuis la droite, sur C2. On garde 2 : butan-2-ol.',
        },
        {
          titre: 'Contrôle',
          texte: 'Pour une chaîne de n carbones, l’indice ne dépasse jamais n/2 arrondi au-dessus.',
        },
      ],
      exemple: { enonce: 'Chaîne de 5 C, OH sur le 4ᵉ depuis la gauche.', etapes: ['Depuis la droite : 2ᵉ.', 'Pentan-2-ol.'] },
    },
  ],

  hypotheses: [
    { id: 'classe-hydrogenes', erreurId: 'chimie.alcools.classe-comptage-hydrogenes', libelle: 'tu as peut-être compté les hydrogènes au lieu des carbones liés au carbone fonctionnel', sondes: ['s-classe'], explication: 'x-classe', transferts: ['t-classe'] },
    { id: 'indice-grand', erreurId: 'chimie.alcools.indice-pas-minimal', libelle: 'tu as peut-être numéroté la chaîne depuis le mauvais bout', sondes: ['s-indice'], explication: 'x-indice', transferts: ['t-indice'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-nom',
      accompagnement: { nouveauxCas: ['v-indice', 'v-nom'] },
      enonce: 'Quel est le nom de CH₃–CH(OH)–CH₃ ?',
      format: { kind: 'choix', choix: ['Propan-2-ol', 'Propanol-2', 'Propan-1-ol', 'Éthanol'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nommer-alcool', contexte: 'propan-2-ol' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’indice se place juste avant « ol » : propan-2-ol.' },
        { si: { choix: 2 }, texte: 'Le OH est sur le carbone du milieu (n° 2), pas sur un bout.' },
        { si: { choix: 3 }, texte: 'La molécule a 3 carbones : propane, pas éthane.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: '3 carbones, OH sur le carbone 2 : propan-2-ol.',
    },
    {
      id: 'q-indice',
      accompagnement: { nouveauxCas: ['v-classes', 'v-indice'] },
      enonce: 'Dans CH₃–CH₂–CH(OH)–CH₃, quel indice de position porte le groupe OH dans le nom officiel ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'indice-position', contexte: 'butan-2-ol' } },
      indice: 'Numérote dans les deux sens et garde le plus petit numéro.',
      diagnostics: [{ si: { valeur: '3' }, hypotheses: ['indice-grand'] }],
      pourquoiFaux: [{ si: { valeur: '3' }, texte: 'Depuis la gauche on trouve 3, depuis la droite 2. On garde le plus petit : 2.' }],
      retourJuste: 'Oui : butan-2-ol.',
      retourFaux: 'Depuis la droite, OH est sur le carbone 2 : butan-2-ol.',
    },
    {
      id: 'q-classes',
      accompagnement: { raisonnement: 'r-classe', guidage: ['g-voisins'], nouveauxCas: ['v-formule', 'v-classes'] },
      enonce: 'Range chaque alcool selon sa classe.',
      format: {
        kind: 'classement',
        elements: ['Éthanol CH₃–CH₂OH', 'Propan-2-ol CH₃–CH(OH)–CH₃', '2-méthylpropan-2-ol (CH₃)₃C–OH'],
        categories: [{ id: 'p', label: 'Primaire' }, { id: 's', label: 'Secondaire' }, { id: 't', label: 'Tertiaire' }],
        attendu: ['p', 's', 't'],
      },
      evaluation: { niveau: 'application', situation: { capacite: 'classe-alcool', contexte: 'trois-alcools' } },
      diagnostics: [{ si: { element: 0, categorie: 's' }, hypotheses: ['classe-hydrogenes'] }, { si: { element: 2, categorie: 'p' }, hypotheses: ['classe-hydrogenes'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 's' }, texte: 'Le carbone de CH₂OH est lié à un seul carbone : primaire. (Il porte deux H, mais on compte les carbones.)' },
        { si: { element: 1, categorie: 'p' }, texte: 'Le carbone central est lié à deux CH₃ : secondaire.' },
        { si: { element: 2, categorie: 'p' }, texte: 'Le carbone fonctionnel est lié à trois CH₃ : tertiaire.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: '1 carbone voisin : primaire ; 2 : secondaire ; 3 : tertiaire.',
    },
    {
      id: 'q-formule',
      accompagnement: { nouveauxCas: ['v-nom', 'v-formule'] },
      enonce: 'Avec la formule générale CₙH₂ₙ₊₁OH, combien d’atomes d’hydrogène au total possède un alcool à 3 carbones ?',
      format: { kind: 'nombre', attendu: '8' },
      evaluation: { niveau: 'application', situation: { capacite: 'formule-generale', contexte: 'n3' } },
      indice: '2 × 3 + 1 = 7 hydrogènes sur la chaîne, plus celui du groupe OH.',
      pourquoiFaux: [{ si: { valeur: '7' }, texte: 'Tu as oublié l’hydrogène du groupe –OH : 7 + 1 = 8.' }],
      retourJuste: 'Oui : C₃H₇OH, soit C₃H₈O.',
      retourFaux: 'C₃H₇OH : 7 + 1 = 8 atomes d’hydrogène.',
    },

    // ─── Variantes ───
    {
      id: 'v-nom',
      accompagnement: { nouveauxCas: ['v-indice', 'v-classes'] },
      enonce: 'Quel est le nom de CH₃–CH₂–CH₂–CH₂OH ?',
      format: { kind: 'choix', choix: ['Butan-1-ol', 'Butan-4-ol', 'Propan-1-ol', 'Butanal'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nommer-alcool', contexte: 'butan-1-ol' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['indice-grand'] }],
      retourJuste: 'Oui.',
      retourFaux: '4 carbones, OH en bout de chaîne (indice 1) : butan-1-ol.',
    },
    {
      id: 'v-indice',
      accompagnement: { nouveauxCas: ['v-classes', 't-indice'] },
      enonce: 'Une chaîne de 5 carbones porte OH sur le 4ᵉ carbone en partant de la gauche. Quel indice figure dans le nom ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'indice-position', contexte: 'pentanol' } },
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['indice-grand'] }],
      retourJuste: 'Oui : pentan-2-ol.',
      retourFaux: 'Depuis la droite : carbone 2. Pentan-2-ol.',
    },
    {
      id: 'v-classes',
      accompagnement: { nouveauxCas: ['v-formule', 'v-nom'] },
      enonce: 'Le butan-2-ol CH₃–CH(OH)–CH₂–CH₃ est un alcool :',
      format: { kind: 'choix', choix: ['secondaire', 'primaire', 'tertiaire', 'quaternaire'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'classe-alcool', contexte: 'butan-2-ol' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['classe-hydrogenes'] }],
      retourJuste: 'Oui : 2 carbones voisins.',
      retourFaux: 'Le carbone 2 est lié à CH₃ et CH₂ : secondaire.',
    },
    {
      id: 'v-formule',
      accompagnement: { nouveauxCas: ['v-nom', 'v-indice'] },
      enonce: 'Un alcool saturé a pour formule CₙH₂ₙ₊₁OH avec n = 4. Combien d’atomes d’hydrogène au total ?',
      format: { kind: 'nombre', attendu: '10' },
      evaluation: { niveau: 'application', situation: { capacite: 'formule-generale', contexte: 'n4' } },
      retourJuste: 'Oui : C₄H₉OH.',
      retourFaux: '2 × 4 + 1 = 9, plus 1 (OH) : 10.',
    },

    // ─── Transferts ───
    {
      id: 't-classe',
      enonce: 'Le menthol (odeur de menthe) possède un groupe OH porté par un carbone lié à deux autres carbones et à un hydrogène. C’est un alcool :',
      format: { kind: 'choix', choix: ['secondaire', 'primaire', 'tertiaire', 'impossible à dire'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'classe-alcool', contexte: 'menthol' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['classe-hydrogenes'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Deux carbones voisins : secondaire.',
    },
    {
      id: 't-indice',
      enonce: 'Un élève écrit « hexan-5-ol » pour une chaîne de 6 carbones. Quel est le nom correct ?',
      format: { kind: 'choix', choix: ['Hexan-2-ol', 'Hexan-5-ol', 'Hexan-6-ol', 'Pentan-5-ol'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'indice-position', contexte: 'hexanol' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['indice-grand'] }],
      retourJuste: 'Oui : 6 + 1 − 5 = 2.',
      retourFaux: 'En numérotant depuis l’autre bout : carbone 2. Hexan-2-ol.',
    },

    // ─── Sondes ───
    {
      id: 's-classe',
      enonce: 'Pour trouver la classe d’un alcool, on compte les atomes liés au carbone fonctionnel qui sont des :',
      format: { kind: 'choix', choix: ['carbones', 'hydrogènes'], bonne: 0 },
      sonde: { hypothese: 'classe-hydrogenes', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Des carbones.',
    },
    {
      id: 's-indice',
      enonce: 'On numérote la chaîne pour que le carbone portant OH ait :',
      format: { kind: 'choix', choix: ['le plus petit indice', 'le plus grand indice'], bonne: 0 },
      sonde: { hypothese: 'indice-grand', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Le plus petit indice.',
    },

    // ─── Appui ───
    {
      id: 'r-classe',
      appui: 'raisonnement',
      enonce: 'Pour trouver la classe d’un alcool, que faut-il compter ?',
      format: { kind: 'choix', choix: ['Les carbones liés au carbone qui porte OH', 'Les hydrogènes du carbone qui porte OH', 'Tous les carbones de la molécule', 'Les groupes OH'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['classe-hydrogenes'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Compter les H donne l’inverse : un primaire en a 2, un tertiaire 0.' },
        { si: { choix: 2 }, texte: 'Seuls les voisins du carbone fonctionnel comptent.' },
        { si: { choix: 3 }, texte: 'Un alcool simple n’a qu’un groupe OH.' },
      ],
      retourJuste: 'Exact.',
      retourFaux: 'On compte les carbones liés au carbone fonctionnel.',
    },
    {
      id: 'g-voisins',
      appui: 'guidage',
      enonce: 'Dans (CH₃)₃C–OH, combien de carbones sont liés au carbone qui porte OH ?',
      format: { kind: 'nombre', attendu: '3' },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['classe-hydrogenes'] }],
      pourquoiFaux: [{ si: { valeur: '0' }, texte: '0, c’est le nombre d’hydrogènes. Les trois CH₃ sont des carbones voisins.' }],
      retourJuste: 'Exact : 3, donc tertiaire.',
      retourFaux: 'Trois CH₃ : 3 carbones voisins, tertiaire.',
    },
  ],
};
