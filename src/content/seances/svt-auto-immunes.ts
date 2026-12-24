import type { Seance } from '@/tutor/types';

/**
 * SÉANCE SVTEEHB — Immunologie, sous-chapitre « maladies auto-immunes ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : le soi est normalement toléré (soi et non-soi) ; lymphocytes et anticorps.
 */

export const SEANCE_SVT_AUTO_IMMUNES: Seance = {
  id: 'seance-svt-auto-immunes',
  titre: 'Les maladies auto-immunes',
  subjectId: 'svt',
  objectif: 'Définir une maladie auto-immune (perte de la tolérance du soi), la distinguer d’une allergie et d’une immunodéficience, et expliquer l’exemple du diabète de type 1.',
  objectifs: [
    'Définir une maladie auto-immune.',
    'La distinguer d’une allergie.',
    'Expliquer le diabète de type 1.',
    'Comprendre le principe du traitement.',
  ],
  chapterId: 'immunologie',
  notions: ['dysfonctionnements'],
  competencyId: 'svt.immunite.reponse',
  sousChapitre: 'svt/immunologie/maladies-auto-immunes',
  review: 'pending',
  variantes: {
    'q-definir': ['v-definir'],
    'q-distinguer': ['v-distinguer'],
    'q-diabete': ['v-diabete'],
    'q-traiter': ['v-traiter'],
  },
  limite: 'Principe général ; les causes (génétiques, environnementales) ne sont pas détaillées.',

  deroule: [
    { kind: 'explication', id: 'e-auto' },
    { kind: 'question', id: 'q-definir' },
    { kind: 'question', id: 'q-distinguer' },
    { kind: 'explication', id: 'e-exemple' },
    { kind: 'question', id: 'q-diabete' },
    { kind: 'question', id: 'q-traiter' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-auto',
      titre: 'Quand le système immunitaire attaque le soi',
      approches: [
        {
          titre: 'Perte de tolérance',
          texte: 'Tu sais que le système immunitaire TOLÈRE normalement le soi. Dans une MALADIE AUTO-IMMUNE, cette tolérance est perdue : des lymphocytes et des anticorps s’attaquent aux cellules saines de l’organisme (« auto » = soi-même).\n\nNe pas confondre :\n• ALLERGIE : réaction excessive contre un allergène EXTÉRIEUR inoffensif ;\n• AUTO-IMMUNITÉ : attaque du SOI ;\n• IMMUNODÉFICIENCE (comme le sida) : système immunitaire AFFAIBLI.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Les gardiens se trompent de cible et attaquent la maison qu’ils devaient protéger.',
        },
      ],
      exemple: { enonce: 'Polyarthrite rhumatoïde.', etapes: ['Les articulations sont attaquées.', 'Maladie auto-immune.'] },
    },
    {
      id: 'e-exemple',
      titre: 'L’exemple du diabète de type 1',
      approches: [
        {
          titre: 'Les cellules de l’insuline détruites',
          texte: 'Tu sais qu’une maladie auto-immune attaque le soi. Dans le DIABÈTE DE TYPE 1, des lymphocytes détruisent les cellules du pancréas qui fabriquent l’INSULINE, l’hormone qui fait baisser le taux de sucre dans le sang. Sans insuline, la glycémie reste trop élevée.\n\nLe traitement compense ce qui manque : des INJECTIONS d’insuline, à vie. D’autres maladies auto-immunes sont soignées par des médicaments qui FREINENT la réponse immunitaire.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Les cellules à insuline sont détruites : on apporte l’insuline de l’extérieur.',
        },
      ],
      exemple: { enonce: 'Jeune diabétique de type 1.', etapes: ['Cellules à insuline détruites.', 'Injections d’insuline.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Maladie auto-immune : le système immunitaire attaque le soi (perte de tolérance).\nAllergie : réaction excessive contre un allergène extérieur ; immunodéficience : défenses affaiblies.\nDiabète de type 1 : destruction des cellules productrices d’insuline ; traitement par insuline.',
        },
        {
          titre: 'Se vérifier',
          texte: 'La cible est-elle une cellule saine de l’organisme ? Alors c’est auto-immun.',
        },
      ],
      exemple: { enonce: 'Anticorps dirigés contre la thyroïde du patient.', etapes: ['Auto-immunité.'] },
    },
    {
      id: 'x-distinguer',
      titre: 'Auto-immunité, allergie, immunodéficience',
      approches: [
        {
          titre: 'Regarder la cible et la force',
          texte: 'Dans l’allergie, la cible vient de l’EXTÉRIEUR (pollen, aliment). Dans l’auto-immunité, la cible est le SOI sain. Dans l’immunodéficience, le système immunitaire est FAIBLE et laisse passer les infections. Ce sont trois dysfonctionnements différents.',
        },
        {
          titre: 'Repère',
          texte: 'Extérieur inoffensif : allergie ; soi : auto-immune ; défenses faibles : immunodéficience.',
        },
      ],
      exemple: { enonce: 'Lymphocytes qui attaquent la myéline des neurones.', etapes: ['Soi attaqué : auto-immune.'] },
    },
    {
      id: 'x-diabete',
      titre: 'Ce qui manque dans le diabète de type 1',
      approches: [
        {
          titre: 'Une production détruite',
          texte: 'Dans le diabète de type 1, ce ne sont pas les cellules du corps qui refusent l’insuline : ce sont les cellules qui la FABRIQUENT qui ont été détruites par le système immunitaire. L’insuline manque, donc on l’apporte par injection. Un antibiotique ou un régime seul ne remplacent pas cette production perdue.',
        },
        {
          titre: 'Repère',
          texte: 'Type 1 : plus d’insuline produite → injections d’insuline.',
        },
      ],
      exemple: { enonce: 'Pancréas d’un diabétique de type 1.', etapes: ['Peu ou pas de cellules à insuline.'] },
    },
  ],

  hypotheses: [
    { id: 'confusion-dysfonctionnements', erreurId: 'svt.immunite.auto-immune', libelle: 'tu as peut-être confondu maladie auto-immune, allergie et immunodéficience', sondes: ['s-distinguer'], explication: 'x-distinguer', transferts: ['t-distinguer'] },
    { id: 'diabete-cause', erreurId: 'svt.immunite.diabete-type1', libelle: 'tu ignores peut-être que le diabète de type 1 vient de la destruction des cellules qui produisent l’insuline', sondes: ['s-diabete'], explication: 'x-diabete', transferts: ['t-diabete'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definir',
      accompagnement: { nouveauxCas: ['v-distinguer', 'v-definir'] },
      enonce: 'Dans une maladie auto-immune, le système immunitaire :',
      format: { kind: 'choix', choix: ['attaque des cellules saines de l’organisme', 'ne fonctionne plus du tout', 'réagit trop contre le pollen', 'attaque seulement les microbes'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definir', contexte: 'auto-immune' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['confusion-dysfonctionnements'] }, { si: { choix: 2 }, hypotheses: ['confusion-dysfonctionnements'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Un système affaibli : immunodéficience.' },
        { si: { choix: 2 }, texte: 'Réaction au pollen : allergie.' },
        { si: { choix: 3 }, texte: 'C’est le fonctionnement normal.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Il attaque le soi.',
    },
    {
      id: 'q-distinguer',
      accompagnement: { raisonnement: 'r-cible', guidage: ['g-classer'], nouveauxCas: ['v-diabete', 'v-distinguer'] },
      enonce: 'Classe chaque situation.',
      format: {
        kind: 'classement',
        elements: ['Éternuements à chaque saison des pollens', 'Destruction des articulations par les lymphocytes', 'Infections à répétition après destruction des T4', 'Anticorps contre la thyroïde du patient'],
        categories: [{ id: 'allergie', label: 'Allergie' }, { id: 'auto', label: 'Auto-immunité' }, { id: 'deficience', label: 'Immunodéficience' }],
        attendu: ['allergie', 'auto', 'deficience', 'auto'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'distinguer', contexte: 'situations' } },
      indice: 'Demande-toi : la cible est-elle extérieure, le soi, ou les défenses sont-elles affaiblies ?',
      diagnostics: [{ si: { element: 1, categorie: 'allergie' }, hypotheses: ['confusion-dysfonctionnements'] }, { si: { element: 3, categorie: 'allergie' }, hypotheses: ['confusion-dysfonctionnements'] }, { si: { element: 2, categorie: 'auto' }, hypotheses: ['confusion-dysfonctionnements'] }],
      pourquoiFaux: [
        { si: { element: 1, categorie: 'allergie' }, texte: 'Les articulations font partie du soi.' },
        { si: { element: 3, categorie: 'allergie' }, texte: 'La thyroïde fait partie du soi.' },
        { si: { element: 2, categorie: 'auto' }, texte: 'Défenses détruites : immunodéficience.' },
        { si: { element: 0, categorie: 'auto' }, texte: 'Le pollen vient de l’extérieur : allergie.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Extérieur : allergie ; soi : auto-immunité ; T4 détruits : immunodéficience.',
    },
    {
      id: 'q-diabete',
      accompagnement: { nouveauxCas: ['v-traiter', 'v-diabete'] },
      enonce: 'Dans le diabète de type 1, le système immunitaire détruit :',
      format: { kind: 'choix', choix: ['les cellules du pancréas qui fabriquent l’insuline', 'les globules rouges', 'les neurones', 'le sucre du sang'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'diabete', contexte: 'cible' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['diabete-cause'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Ce sont les cellules productrices d’insuline.' },
        { si: { choix: 2 }, texte: 'Ce n’est pas le système nerveux qui est visé.' },
        { si: { choix: 3 }, texte: 'Le sucre n’est pas une cellule ; c’est l’insuline qui manque.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Les cellules à insuline.',
    },
    {
      id: 'q-traiter',
      accompagnement: { nouveauxCas: ['v-definir', 'v-traiter'] },
      enonce: 'Quel est le traitement du diabète de type 1 ?',
      format: { kind: 'choix', choix: ['Des injections d’insuline', 'Des antibiotiques', 'Un vaccin contre le sucre', 'Aucun traitement n’existe'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'traitement', contexte: 'diabete' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['diabete-cause'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Pas de bactérie en cause.' },
        { si: { choix: 2 }, texte: 'Cela n’existe pas.' },
        { si: { choix: 3 }, texte: 'L’insuline compense le manque.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Injections d’insuline.',
    },

    // ─── Variantes ───
    {
      id: 'v-definir',
      accompagnement: { nouveauxCas: ['v-distinguer', 'v-diabete'] },
      enonce: 'Le préfixe « auto » dans « auto-immune » signifie :',
      format: { kind: 'choix', choix: ['soi-même', 'automatique', 'extérieur', 'voiture'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definir', contexte: 'prefixe' } },
      retourJuste: 'Oui.',
      retourFaux: 'Soi-même.',
    },
    {
      id: 'v-distinguer',
      accompagnement: { nouveauxCas: ['v-diabete', 'v-traiter'] },
      enonce: 'Le sida est :',
      format: { kind: 'choix', choix: ['une immunodéficience', 'une maladie auto-immune', 'une allergie', 'une maladie génétique'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'distinguer', contexte: 'sida' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['confusion-dysfonctionnements'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Immunodéficience.',
    },
    {
      id: 'v-diabete',
      accompagnement: { nouveauxCas: ['v-traiter', 'v-definir'] },
      enonce: 'Sans insuline, la glycémie d’un diabétique de type 1 :',
      format: { kind: 'choix', choix: ['reste trop élevée', 'devient nulle', 'est normale', 'baisse trop'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'diabete', contexte: 'glycemie' } },
      retourJuste: 'Oui.',
      retourFaux: 'Trop élevée.',
    },
    {
      id: 'v-traiter',
      accompagnement: { nouveauxCas: ['v-definir', 'v-distinguer'] },
      enonce: 'Pour certaines maladies auto-immunes, on prescrit des médicaments qui :',
      format: { kind: 'choix', choix: ['freinent la réponse immunitaire', 'stimulent la réponse immunitaire', 'tuent les bactéries', 'augmentent le sucre'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'traitement', contexte: 'immunosuppresseurs' } },
      retourJuste: 'Oui.',
      retourFaux: 'Ils freinent la réponse.',
    },

    // ─── Transferts ───
    {
      id: 't-distinguer',
      enonce: 'Dans la sclérose en plaques, des lymphocytes détruisent la gaine de myéline des neurones du patient. De quel type de maladie s’agit-il ?',
      format: { kind: 'choix', choix: ['Auto-immune', 'Allergique', 'Immunodéficience', 'Infectieuse'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'distinguer', contexte: 'sclerose' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['confusion-dysfonctionnements'] }, { si: { choix: 2 }, hypotheses: ['confusion-dysfonctionnements'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Le soi est attaqué : auto-immune.',
    },
    {
      id: 't-diabete',
      enonce: 'On analyse le pancréas d’un enfant diabétique de type 1 : il y trouve beaucoup de lymphocytes et très peu de cellules productrices d’insuline. Que conclure ?',
      format: { kind: 'choix', choix: ['Ses lymphocytes ont détruit les cellules à insuline', 'Il mange trop de sucre', 'Une bactérie a envahi le pancréas', 'Son insuline est trop abondante'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'diabete', contexte: 'analyse' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['diabete-cause'] }, { si: { choix: 3 }, hypotheses: ['diabete-cause'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Destruction auto-immune des cellules à insuline.',
    },

    // ─── Sondes ───
    {
      id: 's-distinguer',
      enonce: 'Une attaque du système immunitaire contre le soi est :',
      format: { kind: 'choix', choix: ['une maladie auto-immune', 'une allergie'], bonne: 0 },
      sonde: { hypothese: 'confusion-dysfonctionnements', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Une maladie auto-immune.',
    },
    {
      id: 's-diabete',
      enonce: 'Le diabète de type 1 est dû :',
      format: { kind: 'choix', choix: ['à la destruction des cellules à insuline', 'à un excès de sucre mangé'], bonne: 0 },
      sonde: { hypothese: 'diabete-cause', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'À la destruction des cellules à insuline.',
    },

    // ─── Appui ───
    {
      id: 'r-cible',
      appui: 'raisonnement',
      enonce: 'Les articulations et la thyroïde du patient font-elles partie du soi ?',
      format: { kind: 'choix', choix: ['Oui', 'Non'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['confusion-dysfonctionnements'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Ce sont ses propres organes.' }],
      retourJuste: 'Exact : les attaquer relève de l’auto-immunité.',
      retourFaux: 'Oui.',
    },
    {
      id: 'g-classer',
      appui: 'guidage',
      enonce: 'Le pollen vient de l’extérieur et est inoffensif. Une réaction contre lui est :',
      format: { kind: 'choix', choix: ['une allergie', 'une auto-immunité'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['confusion-dysfonctionnements'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'L’auto-immunité vise le soi.' }],
      retourJuste: 'Exact ; et des T4 détruits : immunodéficience.',
      retourFaux: 'Une allergie.',
    },
  ],
};
