import type { Seance } from '@/tutor/types';

/**
 * SÉANCE SVTEEHB — Glycémie et reproduction, sous-chapitre « régulation des fonctions sexuelles et maîtrise de la reproduction ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : la boucle de régulation hormonale de la glycémie (séance précédente).
 */

export const SEANCE_SVT_REPRODUCTION: Seance = {
  id: 'seance-svt-reproduction',
  titre: 'Fonctions sexuelles et maîtrise de la reproduction',
  subjectId: 'svt',
  objectif: 'Décrire l’axe hypothalamus (GnRH) → hypophyse (LH, FSH) → gonades et ses rétrocontrôles, situer l’ovulation dans le cycle, et expliquer le principe de la pilule, du préservatif et de la procréation médicalement assistée.',
  objectifs: [
    'Ordonner l’axe hypothalamo-hypophysaire.',
    'Distinguer rétrocontrôle négatif et positif.',
    'Situer l’ovulation dans le cycle.',
    'Expliquer le principe des méthodes contraceptives.',
  ],
  chapterId: 'glycemie-reproduction',
  notions: ['reproduction'],
  competencyId: 'svt.regulation.glycemie',
  sousChapitre: 'svt/glycemie-reproduction/regulation-fonctions-sexuelles-maitrise-reproduction',
  review: 'pending',
  variantes: {
    'q-axe': ['v-axe'],
    'q-retro': ['v-retro'],
    'q-cycle': ['v-cycle'],
    'q-contraception': ['v-contraception'],
  },
  limite: 'Cycle de référence de 28 jours ; les méthodes se choisissent avec un professionnel de santé.',

  deroule: [
    { kind: 'explication', id: 'e-axe' },
    { kind: 'question', id: 'q-axe' },
    { kind: 'question', id: 'q-retro' },
    { kind: 'explication', id: 'e-cycle' },
    { kind: 'question', id: 'q-cycle' },
    { kind: 'question', id: 'q-contraception' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-axe',
      titre: 'Une commande à trois étages',
      approches: [
        {
          titre: 'Hypothalamus, hypophyse, gonades',
          texte: 'Tu sais que la glycémie est réglée par une boucle hormonale. Les fonctions sexuelles aussi :\n• l’HYPOTHALAMUS (dans le cerveau) sécrète la GnRH ;\n• la GnRH stimule l’HYPOPHYSE, qui libère la LH et la FSH ;\n• chez l’homme, la LH fait sécréter la TESTOSTÉRONE par les testicules et la FSH agit sur la production des spermatozoïdes.\n\nLa testostérone exerce un RÉTROCONTRÔLE NÉGATIF : quand elle est abondante, elle freine l’hypothalamus et l’hypophyse, ce qui maintient son taux à peu près constant.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Comme un thermostat : trop d’hormone, la commande ralentit.',
        },
      ],
      exemple: { enonce: 'Injection de testostérone chez un homme.', etapes: ['Rétrocontrôle négatif.', 'LH et FSH diminuent.'] },
    },
    {
      id: 'e-cycle',
      titre: 'Le cycle féminin et la contraception',
      approches: [
        {
          titre: 'Ovulation et pilule',
          texte: 'Tu sais qu’une hormone peut freiner sa propre commande. Chez la femme, le fonctionnement est CYCLIQUE (environ 28 jours). La FSH fait croître un follicule qui sécrète des ŒSTROGÈNES. Quand leur taux devient très élevé, ils STIMULENT l’hypophyse (RÉTROCONTRÔLE POSITIF) : un PIC de LH déclenche l’OVULATION vers le 14ᵉ jour.\n\nLa PILULE apporte des hormones de synthèse qui exercent un rétrocontrôle NÉGATIF : pas de pic de LH, donc pas d’ovulation.',
        },
        {
          titre: 'Autres méthodes',
          texte: 'Le PRÉSERVATIF est une barrière mécanique : seul il protège à la fois des grossesses et des IST, dont le VIH. La procréation médicalement assistée (stimulation, insémination, fécondation in vitro) aide les couples infertiles.',
        },
      ],
      exemple: { enonce: 'Cycle de 28 jours.', etapes: ['Pic de LH vers le 13ᵉ-14ᵉ jour.', 'Ovulation vers le 14ᵉ jour.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Hypothalamus (GnRH) → hypophyse (LH, FSH) → gonades (testostérone, œstrogènes).\nRétrocontrôle négatif : l’hormone freine sa commande (testostérone ; pilule).\nRétrocontrôle positif : œstrogènes élevés → pic de LH → ovulation vers le 14ᵉ jour.\nPréservatif : seule méthode qui protège aussi des IST.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Freine : négatif. Stimule : positif.',
        },
      ],
      exemple: { enonce: 'Pilule prise régulièrement.', etapes: ['Pas de pic de LH, pas d’ovulation.'] },
    },
    {
      id: 'x-retro',
      titre: 'Négatif ou positif ?',
      approches: [
        {
          titre: 'Freiner ou amplifier',
          texte: 'Un rétrocontrôle est NÉGATIF quand l’hormone produite FREINE l’hypothalamus et l’hypophyse : c’est le cas habituel (testostérone, et hormones de la pilule). Il est POSITIF quand elle les STIMULE : c’est le cas exceptionnel des œstrogènes très élevés juste avant l’ovulation, qui déclenchent le pic de LH.',
        },
        {
          titre: 'Repère',
          texte: 'Négatif = frein ; positif = accélérateur (avant l’ovulation).',
        },
      ],
      exemple: { enonce: 'Testostérone élevée.', etapes: ['Freine LH et FSH : négatif.'] },
    },
    {
      id: 'x-contraception',
      titre: 'Ce que fait chaque méthode',
      approches: [
        {
          titre: 'Hormonal ou barrière',
          texte: 'La pilule agit sur les HORMONES : elle bloque l’ovulation, mais ne forme aucune barrière contre les microbes. Le préservatif est une BARRIÈRE : il empêche le contact entre sperme et voies génitales, et donc aussi le passage des IST. Seul le préservatif protège à la fois de la grossesse et des IST.',
        },
        {
          titre: 'Repère',
          texte: 'Pilule : pas d’ovulation. Préservatif : pas de contact.',
        },
      ],
      exemple: { enonce: 'Couple qui veut éviter le VIH.', etapes: ['Préservatif indispensable.'] },
    },
  ],

  hypotheses: [
    { id: 'retro-inverse', erreurId: 'svt.reproduction.retrocontrole', libelle: 'tu as peut-être confondu rétrocontrôle négatif et rétrocontrôle positif', sondes: ['s-retro'], explication: 'x-retro', transferts: ['t-retro'] },
    { id: 'pilule-ist', erreurId: 'svt.reproduction.contraception-ist', libelle: 'tu penses peut-être que la pilule protège aussi des infections sexuellement transmissibles', sondes: ['s-contraception'], explication: 'x-contraception', transferts: ['t-contraception'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-axe',
      accompagnement: { nouveauxCas: ['v-retro', 'v-axe'] },
      enonce: 'Range la commande hormonale de la production de testostérone.',
      format: { kind: 'ordre', etapes: ['Hypothalamus : sécrétion de GnRH', 'Hypophyse : sécrétion de LH', 'Testicules : sécrétion de testostérone'] },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'axe', contexte: 'homme' } },
      retourJuste: 'Oui.',
      retourFaux: 'Hypothalamus, hypophyse, testicules.',
    },
    {
      id: 'q-retro',
      accompagnement: { raisonnement: 'r-frein', guidage: ['g-negatif'], nouveauxCas: ['v-cycle', 'v-retro'] },
      enonce: 'Quand le taux de testostérone augmente, la sécrétion de LH diminue. C’est un :',
      format: { kind: 'choix', choix: ['rétrocontrôle négatif', 'rétrocontrôle positif', 'pic de LH', 'phénomène sans lien'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'retrocontrole', contexte: 'testosterone' } },
      indice: 'La testostérone freine-t-elle ou stimule-t-elle sa commande ?',
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['retro-inverse'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Positif : l’hormone stimulerait sa commande.' },
        { si: { choix: 2 }, texte: 'La LH baisse, elle ne fait pas de pic.' },
        { si: { choix: 3 }, texte: 'Les deux taux sont liés par la boucle.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Elle freine sa commande : négatif.',
    },
    {
      id: 'q-cycle',
      accompagnement: { nouveauxCas: ['v-contraception', 'v-cycle'] },
      enonce: 'Dans un cycle de 28 jours, l’ovulation a lieu vers le jour :',
      format: { kind: 'nombre', attendu: '14' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'cycle', contexte: 'jour' } },
      retourJuste: 'Oui : après le pic de LH.',
      retourFaux: 'Vers le 14ᵉ jour.',
    },
    {
      id: 'q-contraception',
      accompagnement: { nouveauxCas: ['v-axe', 'v-contraception'] },
      enonce: 'Classe chaque affirmation.',
      format: {
        kind: 'classement',
        elements: ['Bloque l’ovulation par rétrocontrôle négatif', 'Barrière mécanique', 'Protège aussi des IST', 'Agit sur l’hypophyse'],
        categories: [{ id: 'pilule', label: 'Pilule' }, { id: 'preservatif', label: 'Préservatif' }],
        attendu: ['pilule', 'preservatif', 'preservatif', 'pilule'],
      },
      evaluation: { niveau: 'application', situation: { capacite: 'contraception', contexte: 'classer' } },
      diagnostics: [{ si: { element: 2, categorie: 'pilule' }, hypotheses: ['pilule-ist'] }],
      pourquoiFaux: [
        { si: { element: 2, categorie: 'pilule' }, texte: 'La pilule n’arrête pas les microbes.' },
        { si: { element: 0, categorie: 'preservatif' }, texte: 'Le préservatif n’agit pas sur les hormones.' },
        { si: { element: 1, categorie: 'pilule' }, texte: 'La pilule est hormonale.' },
        { si: { element: 3, categorie: 'preservatif' }, texte: 'Seule la pilule agit sur les hormones.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Pilule : hormones ; préservatif : barrière, IST.',
    },

    // ─── Variantes ───
    {
      id: 'v-axe',
      accompagnement: { nouveauxCas: ['v-retro', 'v-cycle'] },
      enonce: 'Quelle glande sécrète la LH et la FSH ?',
      format: { kind: 'choix', choix: ['L’hypophyse', 'L’hypothalamus', 'Le pancréas', 'Les testicules'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'axe', contexte: 'hypophyse' } },
      retourJuste: 'Oui.',
      retourFaux: 'L’hypophyse.',
    },
    {
      id: 'v-retro',
      accompagnement: { nouveauxCas: ['v-cycle', 'v-contraception'] },
      enonce: 'Juste avant l’ovulation, un taux très élevé d’œstrogènes déclenche un pic de LH. C’est un :',
      format: { kind: 'choix', choix: ['rétrocontrôle positif', 'rétrocontrôle négatif', 'blocage de l’hypophyse', 'effet de la pilule'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'retrocontrole', contexte: 'oestrogenes' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['retro-inverse'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Ils stimulent : positif.',
    },
    {
      id: 'v-cycle',
      accompagnement: { nouveauxCas: ['v-contraception', 'v-axe'] },
      enonce: 'L’ovulation est déclenchée par :',
      format: { kind: 'choix', choix: ['un pic de LH', 'une baisse de FSH', 'l’insuline', 'la testostérone'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'cycle', contexte: 'declencheur' } },
      retourJuste: 'Oui.',
      retourFaux: 'Un pic de LH.',
    },
    {
      id: 'v-contraception',
      accompagnement: { nouveauxCas: ['v-axe', 'v-retro'] },
      enonce: 'Comment la pilule empêche-t-elle une grossesse ?',
      format: { kind: 'choix', choix: ['En bloquant l’ovulation par rétrocontrôle négatif', 'En tuant les spermatozoïdes', 'En formant une barrière', 'En détruisant les ovaires'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'contraception', contexte: 'pilule' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['pilule-ist'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Pas de pic de LH, pas d’ovulation.',
    },

    // ─── Transferts ───
    {
      id: 't-retro',
      enonce: 'On retire les testicules d’un animal (castration). Ses taux de LH et de FSH augmentent fortement. Pourquoi ?',
      format: { kind: 'choix', choix: ['La testostérone ne freine plus l’hypothalamus et l’hypophyse', 'La testostérone stimulait la LH', 'Les testicules fabriquaient la LH', 'Sans lien'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'retrocontrole', contexte: 'castration' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['retro-inverse'] }],
      retourJuste: 'Oui : le frein a disparu.',
      retourFaux: 'Plus de rétrocontrôle négatif.',
    },
    {
      id: 't-contraception',
      enonce: 'Une jeune femme sous pilule pense qu’elle n’a plus besoin de préservatif avec un nouveau partenaire. Qu’en penser ?',
      format: { kind: 'choix', choix: ['La pilule ne protège pas des IST : le préservatif reste nécessaire', 'Elle a raison', 'La pilule protège du VIH', 'Le préservatif empêche la pilule d’agir'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'contraception', contexte: 'partenaire' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['pilule-ist'] }, { si: { choix: 2 }, hypotheses: ['pilule-ist'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Seul le préservatif protège des IST.',
    },

    // ─── Sondes ───
    {
      id: 's-retro',
      enonce: 'Une hormone qui freine sa propre commande exerce un rétrocontrôle :',
      format: { kind: 'choix', choix: ['négatif', 'positif'], bonne: 0 },
      sonde: { hypothese: 'retro-inverse', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Négatif.',
    },
    {
      id: 's-contraception',
      enonce: 'La pilule protège-t-elle des IST ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'pilule-ist', pour: [{ choix: 1 }] },
      retourJuste: 'Oui, c’est ça.',
      retourFaux: 'Non.',
    },

    // ─── Appui ───
    {
      id: 'r-frein',
      appui: 'raisonnement',
      enonce: 'Quand la testostérone monte, la LH baisse. La testostérone agit-elle comme un frein ou un accélérateur ?',
      format: { kind: 'choix', choix: ['Un frein', 'Un accélérateur'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['retro-inverse'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Un accélérateur ferait monter la LH.' }],
      retourJuste: 'Exact.',
      retourFaux: 'Un frein.',
    },
    {
      id: 'g-negatif',
      appui: 'guidage',
      enonce: 'Un rétrocontrôle qui freine est dit :',
      format: { kind: 'choix', choix: ['négatif', 'positif'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['retro-inverse'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Positif = stimuler.' }],
      retourJuste: 'Exact.',
      retourFaux: 'Négatif.',
    },
  ],
};
