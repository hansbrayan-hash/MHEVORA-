import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Cinétique, sous-chapitre « facteurs cinétiques ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : la vitesse de réaction et le temps de demi-réaction (séances précédentes).
 */

export const SEANCE_CHIMIE_CINETIQUE_FACTEURS: Seance = {
  id: 'seance-chimie-cinetique-facteurs',
  titre: 'Les facteurs cinétiques',
  subjectId: 'chimie',
  objectif: 'Citer les facteurs cinétiques (température, concentration des réactifs, catalyseur), prévoir leur effet sur la vitesse et sur t½, et savoir qu’un catalyseur accélère sans être consommé ni modifier l’état final.',
  objectifs: [
    'Prévoir l’effet de la température sur la vitesse.',
    'Prévoir l’effet de la concentration des réactifs.',
    'Définir un catalyseur et ses types de catalyse.',
    'Relier ces effets à des situations de la vie courante (trempe, réfrigérateur, cocotte-minute).',
  ],
  chapterId: 'cinetique',
  notions: ['vitesse-reaction'],
  competencyId: 'chimie.cinetique.vitesse',
  sousChapitre: 'chimie/cinetique/facteurs-cinetiques',
  review: 'pending',
  variantes: {
    'q-temperature': ['v-temperature'],
    'q-concentration': ['v-concentration'],
    'q-catalyseur': ['v-catalyseur'],
    'q-classer': ['v-classer'],
  },
  limite: 'Approche qualitative ; la loi d’Arrhenius n’est pas étudiée.',

  deroule: [
    { kind: 'explication', id: 'e-facteurs' },
    { kind: 'question', id: 'q-temperature' },
    { kind: 'question', id: 'q-concentration' },
    { kind: 'explication', id: 'e-catalyseur' },
    { kind: 'question', id: 'q-catalyseur' },
    { kind: 'question', id: 'q-classer' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-facteurs',
      titre: 'Température et concentration',
      approches: [
        {
          titre: 'Plus de rencontres efficaces',
          texte: 'Tu sais lire une vitesse et un t½. Un FACTEUR CINÉTIQUE est un paramètre qui modifie la vitesse d’une réaction.\n• TEMPÉRATURE : plus elle est élevée, plus la réaction est rapide (t½ plus petit). Les entités bougent plus vite et se rencontrent plus souvent, avec plus d’énergie.\n• CONCENTRATION des réactifs : plus elle est grande, plus la réaction est rapide (plus de rencontres).\n\nApplications : le réfrigérateur ralentit la dégradation des aliments ; la cocotte-minute accélère la cuisson ; la TREMPE (dilution dans l’eau glacée) bloque presque une réaction avant un dosage.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Chaud et concentré : rapide. Froid et dilué : lent.',
        },
      ],
      exemple: { enonce: 'Même réaction à 20 °C puis à 50 °C.', etapes: ['À 50 °C : plus rapide.', 't½ plus petit.'] },
    },
    {
      id: 'e-catalyseur',
      titre: 'Le catalyseur',
      approches: [
        {
          titre: 'Accélérer sans être consommé',
          texte: 'Tu connais l’effet de la température. Un CATALYSEUR est une espèce qui ACCÉLÈRE une réaction sans être CONSOMMÉE (on le retrouve à la fin) et SANS MODIFIER L’ÉTAT FINAL (même x_f).\n\nTypes de catalyse :\n• HOMOGÈNE : catalyseur dans la même phase que les réactifs (ions Fe³⁺ en solution) ;\n• HÉTÉROGÈNE : phase différente (platine solide avec des réactifs en solution ou gazeux) ;\n• ENZYMATIQUE : catalyseur biologique (une enzyme, comme la catalase).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Avec catalyseur : on arrive au même endroit, mais plus vite. Exemple : la catalase décompose l’eau oxygénée.',
        },
      ],
      exemple: { enonce: 'Eau oxygénée + quelques gouttes de Fe³⁺.', etapes: ['Dégagement de O₂ plus rapide.', 'Catalyse homogène ; même quantité finale de O₂.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Température ↑ ou concentration ↑ : vitesse ↑, t½ ↓.\nCatalyseur : accélère, n’est pas consommé, ne change pas l’état final.\nCatalyse homogène, hétérogène, enzymatique.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Un facteur cinétique change la DURÉE, jamais la quantité finale de produit.',
        },
      ],
      exemple: { enonce: 'Aliments au réfrigérateur.', etapes: ['Température basse : dégradation ralentie.'] },
    },
    {
      id: 'x-catalyseur',
      titre: 'Même état final',
      approches: [
        {
          titre: 'Plus vite, pas plus',
          texte: 'Un catalyseur modifie le chemin de la réaction pour qu’elle aille plus vite. Il ne change pas les quantités de réactifs apportées, donc pas l’avancement final : on obtient la même quantité de produit, simplement plus tôt. Il n’est pas consommé : on le retrouve intact à la fin.',
        },
        {
          titre: 'Repère',
          texte: 'Courbe avec catalyseur : monte plus vite, même palier.',
        },
      ],
      exemple: { enonce: 'Sans catalyseur : 4 mmol de O₂ en 2 h. Avec : en 10 min.', etapes: ['Toujours 4 mmol de O₂.'] },
    },
    {
      id: 'x-temperature',
      titre: 'Chaud : plus rapide',
      approches: [
        {
          titre: 'Agitation des entités',
          texte: 'Quand la température augmente, les entités chimiques s’agitent davantage : les chocs entre réactifs sont plus nombreux et plus énergétiques, donc plus souvent efficaces. La réaction est plus rapide et t½ diminue. Refroidir produit l’effet inverse : c’est le principe de la trempe et du réfrigérateur.',
        },
        {
          titre: 'Repère',
          texte: 'Température ↑ ⇒ vitesse ↑ ⇒ t½ ↓.',
        },
      ],
      exemple: { enonce: 't½ = 12 min à 20 °C.', etapes: ['À 40 °C, t½ est plus petit.'] },
    },
  ],

  hypotheses: [
    { id: 'catalyseur-final', erreurId: 'chimie.cinetique.catalyseur-etat-final', libelle: 'tu penses peut-être qu’un catalyseur augmente la quantité finale de produit ou qu’il est consommé', sondes: ['s-catalyseur'], explication: 'x-catalyseur', transferts: ['t-catalyseur'] },
    { id: 'temperature-inverse', erreurId: 'chimie.cinetique.temperature-sens', libelle: 'tu as peut-être inversé l’effet de la température sur la vitesse ou sur t½', sondes: ['s-temperature'], explication: 'x-temperature', transferts: ['t-temperature'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-temperature',
      accompagnement: { raisonnement: 'r-chocs', guidage: ['g-sens'], nouveauxCas: ['v-concentration', 'v-temperature'] },
      enonce: 'On réalise la même réaction à 20 °C puis à 50 °C. À 50 °C, le temps de demi-réaction est :',
      format: { kind: 'choix', choix: ['plus petit', 'plus grand', 'identique', 'nul'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'effet-temperature', contexte: 't12' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['temperature-inverse'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'À plus haute température la réaction est plus rapide : la moitié de l’avancement est atteinte plus tôt.' },
        { si: { choix: 2 }, texte: 'La température est un facteur cinétique : t½ change.' },
        { si: { choix: 3 }, texte: 'La réaction prend toujours un certain temps.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Plus chaud : plus rapide, t½ plus petit.',
    },
    {
      id: 'q-concentration',
      accompagnement: { nouveauxCas: ['v-catalyseur', 'v-concentration'] },
      enonce: 'On double la concentration initiale d’un réactif, toutes choses égales par ailleurs. La vitesse initiale :',
      format: { kind: 'choix', choix: ['augmente', 'diminue', 'ne change pas', 'devient nulle'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'effet-concentration', contexte: 'doubler' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Plus de réactif : plus de rencontres, donc une réaction plus rapide.' },
        { si: { choix: 2 }, texte: 'La concentration des réactifs est un facteur cinétique.' },
        { si: { choix: 3 }, texte: 'La réaction a toujours lieu.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Concentration ↑ : vitesse ↑.',
    },
    {
      id: 'q-catalyseur',
      accompagnement: { nouveauxCas: ['v-classer', 'v-catalyseur'] },
      enonce: 'On ajoute un catalyseur à une réaction. Que devient la quantité finale de produit ?',
      format: { kind: 'choix', choix: ['Elle est la même, obtenue plus vite', 'Elle augmente', 'Elle diminue', 'Elle devient nulle'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'catalyseur', contexte: 'etat-final' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['catalyseur-final'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Un catalyseur ne modifie pas l’état final : même quantité de produit.' },
        { si: { choix: 2 }, texte: 'Il accélère la réaction, il ne la freine pas.' },
        { si: { choix: 3 }, texte: 'La réaction a lieu, plus vite.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Même état final, atteint plus vite.',
    },
    {
      id: 'q-classer',
      accompagnement: { nouveauxCas: ['v-temperature', 'v-classer'] },
      enonce: 'Range chaque situation selon son effet sur la vitesse de la réaction.',
      format: {
        kind: 'classement',
        elements: ['Placer au réfrigérateur', 'Ajouter un catalyseur', 'Diluer dans l’eau glacée (trempe)', 'Chauffer dans une cocotte-minute'],
        categories: [{ id: 'accelere', label: 'Accélère' }, { id: 'ralentit', label: 'Ralentit' }],
        attendu: ['ralentit', 'accelere', 'ralentit', 'accelere'],
      },
      evaluation: { niveau: 'application', situation: { capacite: 'situations-vie', contexte: 'quatre-situations' } },
      diagnostics: [{ si: { element: 0, categorie: 'accelere' }, hypotheses: ['temperature-inverse'] }, { si: { element: 3, categorie: 'ralentit' }, hypotheses: ['temperature-inverse'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 'accelere' }, texte: 'Le froid ralentit les réactions de dégradation.' },
        { si: { element: 1, categorie: 'ralentit' }, texte: 'Un catalyseur accélère.' },
        { si: { element: 2, categorie: 'accelere' }, texte: 'Froid et dilution : la réaction est presque stoppée.' },
        { si: { element: 3, categorie: 'ralentit' }, texte: 'La température plus élevée accélère la cuisson.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Froid et dilution ralentissent ; chaleur et catalyseur accélèrent.',
    },

    // ─── Variantes ───
    {
      id: 'v-temperature',
      accompagnement: { nouveauxCas: ['v-concentration', 'v-catalyseur'] },
      enonce: 'Une réaction a t½ = 12 min à 40 °C. À 10 °C, t½ sera plutôt :',
      format: { kind: 'choix', choix: ['plus grand que 12 min', 'plus petit que 12 min', 'égal à 12 min', 'nul'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'effet-temperature', contexte: 'refroidir' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['temperature-inverse'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Plus froid : plus lent, t½ plus grand.',
    },
    {
      id: 'v-concentration',
      accompagnement: { nouveauxCas: ['v-catalyseur', 'v-classer'] },
      enonce: 'Deux béchers contiennent le même réactif à 0,10 mol/L (A) et à 0,50 mol/L (B). Dans lequel la réaction démarre-t-elle le plus vite ?',
      format: { kind: 'choix', choix: ['B', 'A', 'Pareil', 'On ne peut pas savoir'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'effet-concentration', contexte: 'deux-bechers' } },
      retourJuste: 'Oui.',
      retourFaux: 'Plus concentré : plus rapide.',
    },
    {
      id: 'v-catalyseur',
      accompagnement: { nouveauxCas: ['v-classer', 'v-temperature'] },
      enonce: 'Du platine solide accélère une réaction entre gaz. C’est une catalyse :',
      format: { kind: 'choix', choix: ['hétérogène', 'homogène', 'enzymatique', 'thermique'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'catalyseur', contexte: 'type' } },
      retourJuste: 'Oui : phases différentes.',
      retourFaux: 'Solide et gaz : hétérogène.',
    },
    {
      id: 'v-classer',
      accompagnement: { nouveauxCas: ['v-temperature', 'v-concentration'] },
      enonce: 'Avant de doser un prélèvement, on le verse dans l’eau glacée. Pourquoi ?',
      format: { kind: 'choix', choix: ['Pour stopper pratiquement la réaction (trempe)', 'Pour l’accélérer', 'Pour changer l’état final', 'Pour catalyser'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'situations-vie', contexte: 'trempe' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['temperature-inverse'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Froid + dilution : réaction presque bloquée.',
    },

    // ─── Transferts ───
    {
      id: 't-catalyseur',
      enonce: 'La catalase (enzyme du sang) décompose l’eau oxygénée posée sur une plaie. Après la réaction, la catalase :',
      format: { kind: 'choix', choix: ['est retrouvée intacte', 'a été entièrement consommée', 's’est transformée en O₂', 'a augmenté la quantité de O₂ formée'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'catalyseur', contexte: 'catalase' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['catalyseur-final'] }, { si: { choix: 3 }, hypotheses: ['catalyseur-final'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Un catalyseur n’est pas consommé.',
    },
    {
      id: 't-temperature',
      enonce: 'Le lait se conserve 1 jour à 30 °C mais une semaine au réfrigérateur (4 °C). L’explication est :',
      format: { kind: 'choix', choix: ['le froid ralentit les réactions de dégradation', 'le froid accélère les réactions', 'le froid change l’état final', 'le réfrigérateur est un catalyseur'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'effet-temperature', contexte: 'lait' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['temperature-inverse'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Température basse : réactions plus lentes.',
    },

    // ─── Sondes ───
    {
      id: 's-catalyseur',
      enonce: 'Un catalyseur modifie :',
      format: { kind: 'choix', choix: ['la durée de la réaction seulement', 'la quantité finale de produit'], bonne: 0 },
      sonde: { hypothese: 'catalyseur-final', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'La durée seulement.',
    },
    {
      id: 's-temperature',
      enonce: 'Quand la température augmente, t½ :',
      format: { kind: 'choix', choix: ['diminue', 'augmente'], bonne: 0 },
      sonde: { hypothese: 'temperature-inverse', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Diminue.',
    },

    // ─── Appui ───
    {
      id: 'r-chocs',
      appui: 'raisonnement',
      enonce: 'À plus haute température, les chocs entre entités réactives sont :',
      format: { kind: 'choix', choix: ['plus nombreux et plus énergétiques', 'moins nombreux', 'inchangés'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['temperature-inverse'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’agitation augmente avec la température.' },
        { si: { choix: 2 }, texte: 'L’agitation thermique dépend de la température.' },
      ],
      retourJuste: 'Exact : la réaction va plus vite.',
      retourFaux: 'Plus nombreux et plus énergétiques.',
    },
    {
      id: 'g-sens',
      appui: 'guidage',
      enonce: 'Une réaction plus rapide atteint la moitié de son avancement final :',
      format: { kind: 'choix', choix: ['plus tôt (t½ plus petit)', 'plus tard (t½ plus grand)'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['temperature-inverse'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Rapide signifie moins de temps.' }],
      retourJuste: 'Exact.',
      retourFaux: 'Plus tôt.',
    },
  ],
};
