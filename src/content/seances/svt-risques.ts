import type { Seance } from '@/tutor/types';

/**
 * SÉANCE SVTEEHB — Géologie, sous-chapitre « risques géologiques et climatiques au Cameroun ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : le CO₂, gaz plus dense que l'air (chimie) ; les fortes pluies de la saison humide.
 */

export const SEANCE_SVT_RISQUES: Seance = {
  id: 'seance-svt-risques',
  titre: 'Risques géologiques et climatiques au Cameroun',
  subjectId: 'svt',
  objectif: 'Distinguer aléa, enjeux vulnérables et risque, et expliquer l’origine des principaux risques naturels au Cameroun : volcanisme du mont Cameroun, émanations de gaz des lacs de cratère (Nyos), glissements de terrain, inondations, sécheresses.',
  objectifs: [
    'Définir aléa, vulnérabilité et risque.',
    'Expliquer la catastrophe du lac Nyos.',
    'Expliquer les glissements de terrain.',
    'Relier inondations urbaines et activités humaines.',
  ],
  chapterId: 'geologie',
  notions: ['risques-naturels'],
  competencyId: 'svt.risques.prevention',
  sousChapitre: 'svt/geologie/risques-geologiques-climatiques-cameroun',
  review: 'pending',
  variantes: {
    'q-risque': ['v-risque'],
    'q-nyos': ['v-nyos'],
    'q-glissement': ['v-glissement'],
    'q-inondation': ['v-inondation'],
  },
  limite: 'Approche qualitative des risques ; pas de calcul de probabilité.',

  deroule: [
    { kind: 'explication', id: 'e-risque' },
    { kind: 'question', id: 'q-risque' },
    { kind: 'question', id: 'q-nyos' },
    { kind: 'explication', id: 'e-climat' },
    { kind: 'question', id: 'q-glissement' },
    { kind: 'question', id: 'q-inondation' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-risque',
      titre: 'Aléa, enjeux, risque',
      approches: [
        {
          titre: 'Une rencontre',
          texte: 'Tu as déjà entendu parler d’éruptions et de pluies violentes. Un ALÉA est un phénomène naturel possible (éruption, pluie extrême). Les ENJEUX sont ce qui peut être touché (populations, habitations, cultures, routes), plus ou moins VULNÉRABLES. Le RISQUE naît de la RENCONTRE d’un aléa et d’enjeux vulnérables : un aléa dans une zone vide n’est pas une catastrophe.\n\nAu Cameroun, la « Ligne du Cameroun » est une chaîne de volcans ; le MONT CAMEROUN, actif, a connu plusieurs éruptions récentes (laves, cendres, séismes).',
        },
        {
          titre: 'Le lac Nyos',
          texte: 'Certains lacs de cratère accumulent du CO₂ dissous en profondeur. Une libération brutale forme un nuage de CO₂, plus DENSE que l’air, qui descend les vallées et ASPHYXIE. En 1986, le lac Nyos a tué environ 1 700 personnes. Depuis 2001, des colonnes de dégazage libèrent le gaz progressivement.',
        },
      ],
      exemple: { enonce: 'Éruption sur une île déserte.', etapes: ['Aléa, mais aucun enjeu.', 'Pas de catastrophe.'] },
    },
    {
      id: 'e-climat',
      titre: 'Pluies, pentes et villes',
      approches: [
        {
          titre: 'Glissements et inondations',
          texte: 'Tu sais qu’un aléa devient dangereux quand il rencontre des enjeux vulnérables. Un GLISSEMENT DE TERRAIN est le déplacement d’une masse de sol sur une pente, souvent après de FORTES PLUIES qui gorgent le sol d’eau. L’Ouest et le Nord-Ouest y sont exposés, surtout sur les pentes DÉBOISÉES ou construites.\n\nLes INONDATIONS urbaines (Douala, Yaoundé) sont aggravées par l’IMPERMÉABILISATION des sols, les DRAINS BOUCHÉS par les déchets et les constructions en zones marécageuses. Dans le Nord : crues, sécheresses et désertification.',
        },
        {
          titre: 'Plus simplement',
          texte: 'La pluie est l’aléa ; le déboisement, le béton et les déchets aggravent le danger.',
        },
      ],
      exemple: { enonce: 'Caniveau bouché par des sachets plastiques.', etapes: ['L’eau ne s’écoule plus.', 'Inondation du quartier.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Risque = rencontre d’un aléa et d’enjeux vulnérables.\nCameroun : volcanisme (mont Cameroun), gaz des lacs de cratère (Nyos, 1986), glissements de terrain (pentes déboisées, fortes pluies), inondations (sols imperméabilisés, drains bouchés), sécheresses au Nord.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Cherche toujours l’aléa ET ce qui est exposé.',
        },
      ],
      exemple: { enonce: 'Quartier sur pente déboisée en saison des pluies.', etapes: ['Risque de glissement élevé.'] },
    },
    {
      id: 'x-risque',
      titre: 'Pas d’enjeu, pas de risque',
      approches: [
        {
          titre: 'L’aléa seul ne suffit pas',
          texte: 'Le risque n’est pas le phénomène naturel lui-même. Une même pluie extrême est sans conséquence sur une forêt inhabitée, mais catastrophique sur un quartier construit dans un lit de rivière. On peut donc réduire le risque en réduisant la vulnérabilité, même sans empêcher l’aléa.',
        },
        {
          titre: 'Repère',
          texte: 'Risque = aléa + enjeux vulnérables.',
        },
      ],
      exemple: { enonce: 'Volcan actif loin de toute habitation.', etapes: ['Aléa fort, risque faible.'] },
    },
    {
      id: 'x-nyos',
      titre: 'Pourquoi le gaz a tué en contrebas',
      approches: [
        {
          titre: 'Un gaz plus lourd que l’air',
          texte: 'Le CO₂ n’est pas un poison comme un venin : il tue par ASPHYXIE, en remplaçant le dioxygène. Plus dense que l’air, il ne s’est pas dispersé vers le ciel : il s’est écoulé le long des vallées, comme un liquide, et a recouvert les villages situés en contrebas.',
        },
        {
          titre: 'Repère',
          texte: 'CO₂ dense → reste au sol → asphyxie dans les vallées.',
        },
      ],
      exemple: { enonce: 'Village sur une colline au-dessus du lac.', etapes: ['Moins exposé que les vallées.'] },
    },
  ],

  hypotheses: [
    { id: 'alea-risque', erreurId: 'svt.risques.alea-risque', libelle: 'tu as peut-être confondu l’aléa (le phénomène naturel) avec le risque', sondes: ['s-risque'], explication: 'x-risque', transferts: ['t-risque'] },
    { id: 'nyos-gaz', erreurId: 'svt.risques.nyos', libelle: 'tu ignores peut-être que le nuage de CO₂ du lac Nyos a tué par asphyxie en s’écoulant dans les vallées', sondes: ['s-nyos'], explication: 'x-nyos', transferts: ['t-nyos'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-risque',
      accompagnement: { nouveauxCas: ['v-nyos', 'v-risque'] },
      enonce: 'Classe chaque élément.',
      format: {
        kind: 'classement',
        elements: ['Pluie extrême', 'Habitations au pied d’une pente', 'Éruption du mont Cameroun', 'Champs et routes d’une vallée'],
        categories: [{ id: 'alea', label: 'Aléa' }, { id: 'enjeu', label: 'Enjeu' }],
        attendu: ['alea', 'enjeu', 'alea', 'enjeu'],
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'alea-risque', contexte: 'classer' } },
      diagnostics: [{ si: { element: 1, categorie: 'alea' }, hypotheses: ['alea-risque'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 'enjeu' }, texte: 'La pluie est le phénomène naturel : l’aléa.' },
        { si: { element: 1, categorie: 'alea' }, texte: 'Les habitations sont exposées : ce sont des enjeux.' },
        { si: { element: 2, categorie: 'enjeu' }, texte: 'L’éruption est le phénomène naturel.' },
        { si: { element: 3, categorie: 'alea' }, texte: 'Champs et routes peuvent être touchés : enjeux.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Phénomène naturel : aléa ; ce qui est exposé : enjeu.',
    },
    {
      id: 'q-nyos',
      accompagnement: { raisonnement: 'r-dense', guidage: ['g-vallee'], nouveauxCas: ['v-glissement', 'v-nyos'] },
      enonce: 'En 1986, comment le nuage du lac Nyos a-t-il tué les habitants des villages voisins ?',
      format: { kind: 'choix', choix: ['Le CO₂, plus dense que l’air, a envahi les vallées et provoqué une asphyxie', 'Une coulée de lave a brûlé les villages', 'Le lac a débordé et noyé les habitants', 'Un séisme a détruit les maisons'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'nyos', contexte: 'mecanisme' } },
      indice: 'Le CO₂ est plus lourd que l’air : où va-t-il ?',
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nyos-gaz'] }, { si: { choix: 2 }, hypotheses: ['nyos-gaz'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Il n’y a pas eu d’éruption de lave.' },
        { si: { choix: 2 }, texte: 'C’est un gaz qui a tué, pas l’eau.' },
        { si: { choix: 3 }, texte: 'Les maisons sont restées debout.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Asphyxie par le CO₂ dense.',
    },
    {
      id: 'q-glissement',
      accompagnement: { nouveauxCas: ['v-inondation', 'v-glissement'] },
      enonce: 'Quels facteurs favorisent un glissement de terrain ?',
      format: { kind: 'choix', choix: ['Fortes pluies, pente raide et déboisement', 'Sécheresse sur un terrain plat', 'Forêt dense sur un plateau', 'Vent faible'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'glissement', contexte: 'facteurs' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Sans pente ni eau, le sol ne glisse pas.' },
        { si: { choix: 2 }, texte: 'Les racines retiennent le sol.' },
        { si: { choix: 3 }, texte: 'Le vent n’est pas en cause.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Pluie, pente, déboisement.',
    },
    {
      id: 'q-inondation',
      accompagnement: { nouveauxCas: ['v-risque', 'v-inondation'] },
      enonce: 'Pourquoi les inondations sont-elles aggravées à Douala ?',
      format: { kind: 'choix', choix: ['Sols bétonnés, drains bouchés par les déchets, constructions en zones marécageuses', 'Absence totale de pluie', 'Trop d’arbres en ville', 'Altitude trop élevée'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'inondation', contexte: 'douala' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['alea-risque'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Sans pluie, pas d’inondation.' },
        { si: { choix: 2 }, texte: 'Les arbres favorisent l’infiltration.' },
        { si: { choix: 3 }, texte: 'Douala est une ville côtière, basse.' },
      ],
      retourJuste: 'Oui : les activités humaines augmentent la vulnérabilité.',
      retourFaux: 'Béton, déchets, zones marécageuses.',
    },

    // ─── Variantes ───
    {
      id: 'v-risque',
      accompagnement: { nouveauxCas: ['v-nyos', 'v-glissement'] },
      enonce: 'Un risque naturel naît :',
      format: { kind: 'choix', choix: ['de la rencontre d’un aléa et d’enjeux vulnérables', 'de l’aléa seul', 'des enjeux seuls', 'du hasard'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'alea-risque', contexte: 'definition' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['alea-risque'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Aléa + enjeux vulnérables.',
    },
    {
      id: 'v-nyos',
      accompagnement: { nouveauxCas: ['v-glissement', 'v-inondation'] },
      enonce: 'Quelle mesure a été prise au lac Nyos pour éviter une nouvelle catastrophe ?',
      format: { kind: 'choix', choix: ['Des colonnes de dégazage', 'Un barrage contre la lave', 'Le remplissage du lac', 'Un mur autour du lac'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'nyos', contexte: 'degazage' } },
      retourJuste: 'Oui : le gaz est libéré peu à peu.',
      retourFaux: 'Colonnes de dégazage.',
    },
    {
      id: 'v-glissement',
      accompagnement: { nouveauxCas: ['v-inondation', 'v-risque'] },
      enonce: 'Quelles régions du Cameroun sont les plus exposées aux glissements de terrain ?',
      format: { kind: 'choix', choix: ['Les régions montagneuses de l’Ouest et du Nord-Ouest', 'Les plaines du Nord', 'Le littoral sableux', 'La forêt du Sud, sur plateau'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'glissement', contexte: 'regions' } },
      retourJuste: 'Oui : relief et fortes pluies.',
      retourFaux: 'Les régions montagneuses de l’Ouest.',
    },
    {
      id: 'v-inondation',
      accompagnement: { nouveauxCas: ['v-risque', 'v-nyos'] },
      enonce: 'Jeter ses déchets dans les caniveaux :',
      format: { kind: 'choix', choix: ['aggrave les inondations', 'protège des inondations', 'n’a aucun effet', 'fait baisser les pluies'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'inondation', contexte: 'dechets' } },
      retourJuste: 'Oui : l’eau ne s’écoule plus.',
      retourFaux: 'Drains bouchés : inondations aggravées.',
    },

    // ─── Transferts ───
    {
      id: 't-risque',
      enonce: 'Deux pluies identiques tombent : l’une sur une forêt inhabitée, l’autre sur un quartier construit dans un lit de rivière. Laquelle présente le risque le plus élevé ?',
      format: { kind: 'choix', choix: ['Celle sur le quartier, car il y a des enjeux vulnérables', 'Celle sur la forêt', 'Les deux, car l’aléa est le même', 'Aucune'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'alea-risque', contexte: 'deux-pluies' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['alea-risque'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Même aléa ; seuls les enjeux font le risque.',
    },
    {
      id: 't-nyos',
      enonce: 'Lors d’un dégagement de CO₂ d’un lac de cratère, où vaut-il mieux se réfugier ?',
      format: { kind: 'choix', choix: ['Sur les hauteurs', 'Au fond de la vallée', 'Dans une cave', 'Au bord du lac'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'nyos', contexte: 'refuge' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nyos-gaz'] }, { si: { choix: 2 }, hypotheses: ['nyos-gaz'] }],
      retourJuste: 'Oui : le CO₂ dense reste en bas.',
      retourFaux: 'Le CO₂ dense s’accumule en bas : les hauteurs.',
    },

    // ─── Sondes ───
    {
      id: 's-risque',
      enonce: 'Une éruption dans une région totalement inhabitée est :',
      format: { kind: 'choix', choix: ['un aléa sans risque important', 'un risque majeur'], bonne: 0 },
      sonde: { hypothese: 'alea-risque', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Un aléa sans enjeu.',
    },
    {
      id: 's-nyos',
      enonce: 'Le gaz du lac Nyos a tué par :',
      format: { kind: 'choix', choix: ['asphyxie', 'brûlure'], bonne: 0 },
      sonde: { hypothese: 'nyos-gaz', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Asphyxie.',
    },

    // ─── Appui ───
    {
      id: 'r-dense',
      appui: 'raisonnement',
      enonce: 'Le CO₂ est plus dense que l’air. Libéré en masse, il :',
      format: { kind: 'choix', choix: ['reste près du sol et s’écoule vers le bas', 'monte vers le ciel'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nyos-gaz'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Un gaz plus lourd que l’air descend.' }],
      retourJuste: 'Exact.',
      retourFaux: 'Il reste près du sol.',
    },
    {
      id: 'g-vallee',
      appui: 'guidage',
      enonce: 'Un nuage de CO₂ qui recouvre un village prive les habitants de :',
      format: { kind: 'choix', choix: ['dioxygène', 'lumière'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nyos-gaz'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Le CO₂ remplace l’air respirable.' }],
      retourJuste: 'Exact : asphyxie.',
      retourFaux: 'Dioxygène.',
    },
  ],
};
