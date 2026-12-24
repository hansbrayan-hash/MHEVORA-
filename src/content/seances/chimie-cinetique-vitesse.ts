import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Cinétique, sous-chapitre « vitesse volumique de formation et de disparition ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : la concentration [X] = n/V et le coefficient directeur d'une tangente (dérivée).
 */

export const SEANCE_CHIMIE_CINETIQUE_VITESSE: Seance = {
  id: 'seance-chimie-cinetique-vitesse',
  titre: 'Vitesse de formation et de disparition',
  subjectId: 'chimie',
  objectif: 'Définir la vitesse volumique de formation d’un produit (v = d[P]/dt) et de disparition d’un réactif (v = −d[R]/dt), la déterminer graphiquement par la pente d’une tangente, et savoir qu’elle diminue au cours du temps.',
  objectifs: [
    'Distinguer réaction rapide et réaction lente.',
    'Définir la vitesse de formation et la vitesse de disparition.',
    'Lire une vitesse comme la pente d’une tangente.',
    'Expliquer pourquoi la vitesse diminue au cours du temps.',
  ],
  chapterId: 'cinetique',
  notions: ['vitesse-reaction'],
  competencyId: 'chimie.cinetique.vitesse',
  sousChapitre: 'chimie/cinetique/vitesse-volumique-formation-disparition',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-tangente': ['v-tangente'],
    'q-evolution': ['v-evolution'],
    'q-signe': ['v-signe'],
  },
  limite: 'Volume constant ; la vitesse de réaction v = (1/V)·dx/dt est citée, sans étude des lois de vitesse.',

  deroule: [
    { kind: 'explication', id: 'e-vitesse' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'question', id: 'q-signe' },
    { kind: 'explication', id: 'e-tangente' },
    { kind: 'question', id: 'q-tangente' },
    { kind: 'question', id: 'q-evolution' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-vitesse',
      titre: 'À quelle vitesse se forme un produit ?',
      approches: [
        {
          titre: 'Définitions',
          texte: 'Certaines réactions sont quasi instantanées (acide-base, précipitation) ; d’autres sont LENTES et durent des minutes ou des heures. Pour les suivre, on mesure une concentration à différentes dates.\n\nTu connais [X] = n/V. À volume constant :\n• vitesse volumique de FORMATION d’un produit P : v = d[P]/dt ;\n• vitesse volumique de DISPARITION d’un réactif R : v = −d[R]/dt.\n\nLe signe « − » rend la vitesse positive, car [R] diminue. Unité : mol·L⁻¹·min⁻¹ (ou ·s⁻¹).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Vitesse = de combien la concentration change par unité de temps. Elle est toujours positive.',
        },
      ],
      exemple: { enonce: '[P] passe de 0 à 0,020 mol/L en 10 min (vitesse moyenne).', etapes: ['Δ[P]/Δt = 0,020 / 10.', '2,0 × 10⁻³ mol·L⁻¹·min⁻¹.'] },
    },
    {
      id: 'e-tangente',
      titre: 'La pente de la tangente',
      approches: [
        {
          titre: 'Lecture graphique',
          texte: 'Tu sais que la dérivée d’une fonction en un point est le coefficient directeur de la tangente. Donc la vitesse à la date t se lit sur la courbe [P] = f(t) :\n1. on trace la tangente à la courbe au point d’abscisse t ;\n2. on prend deux points de cette tangente ;\n3. v = Δ[P]/Δt sur la tangente.\n\nEn général, la vitesse est MAXIMALE au début (tangente très pentue) puis DIMINUE, car les réactifs se raréfient. Elle s’annule quand la réaction est terminée (tangente horizontale).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Tangente raide : réaction rapide. Tangente plate : réaction presque finie.',
        },
      ],
      exemple: { enonce: 'Tangente à t = 0 passant par (0 ; 0) et (5 min ; 0,030 mol/L).', etapes: ['v₀ = 0,030 / 5.', 'v₀ = 6,0 × 10⁻³ mol·L⁻¹·min⁻¹.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Formation : v = d[P]/dt. Disparition : v = −d[R]/dt. Toujours positives.\nVitesse à t : pente de la tangente à la courbe.\nLa vitesse diminue au cours du temps (réactifs consommés) et s’annule à la fin.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Une vitesse négative signale l’oubli du signe « − » pour un réactif.',
        },
      ],
      exemple: { enonce: 'Pente de [R] = f(t) : −4,0 × 10⁻³.', etapes: ['v = +4,0 × 10⁻³ mol·L⁻¹·min⁻¹.'] },
    },
    {
      id: 'x-signe',
      titre: 'Le signe « − » pour un réactif',
      approches: [
        {
          titre: 'Une vitesse est positive',
          texte: 'La concentration d’un réactif diminue : la pente de [R] = f(t) est négative. Pour obtenir une vitesse positive, on écrit v = −d[R]/dt. Pour un produit, [P] augmente : v = d[P]/dt, sans signe moins.',
        },
        {
          titre: 'Repère',
          texte: 'Réactif : « − » ; produit : rien.',
        },
      ],
      exemple: { enonce: '[R] : 0,10 → 0,06 mol/L en 10 min.', etapes: ['Δ[R]/Δt = −0,004.', 'v = 4,0 × 10⁻³ mol·L⁻¹·min⁻¹.'] },
    },
    {
      id: 'x-evolution',
      titre: 'Pourquoi la vitesse diminue',
      approches: [
        {
          titre: 'Moins de réactifs',
          texte: 'La vitesse dépend de la concentration des réactifs. Au fil du temps, les réactifs sont consommés : leur concentration baisse, les rencontres entre réactifs sont moins fréquentes, la vitesse diminue. Sur la courbe, la tangente devient de moins en moins pentue.',
        },
        {
          titre: 'Repère',
          texte: 'Maximale au début, nulle à la fin.',
        },
      ],
      exemple: { enonce: 'v(0) = 6 × 10⁻³ ; v(20 min) = 1 × 10⁻³.', etapes: ['La vitesse a diminué.'] },
    },
  ],

  hypotheses: [
    { id: 'signe-oublie', erreurId: 'chimie.cinetique.signe-disparition', libelle: 'tu as peut-être oublié le signe « − » dans la vitesse de disparition d’un réactif', sondes: ['s-signe'], explication: 'x-signe', transferts: ['t-signe'] },
    { id: 'vitesse-constante', erreurId: 'chimie.cinetique.vitesse-constante', libelle: 'tu penses peut-être que la vitesse reste constante ou augmente au cours de la réaction', sondes: ['s-evolution'], explication: 'x-evolution', transferts: ['t-evolution'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-signe', 'v-definition'] },
      enonce: 'La vitesse volumique de formation d’un produit P, à volume constant, s’écrit :',
      format: { kind: 'choix', choix: ['v = d[P]/dt', 'v = −d[P]/dt', 'v = [P] × t', 'v = dt/d[P]'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-vitesse', contexte: 'formation' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '[P] augmente : sa dérivée est déjà positive, pas de signe moins.' },
        { si: { choix: 2 }, texte: 'Une vitesse est une variation par unité de temps, pas un produit.' },
        { si: { choix: 3 }, texte: 'C’est l’inverse : variation de concentration divisée par la durée.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'v = d[P]/dt.',
    },
    {
      id: 'q-signe',
      accompagnement: { nouveauxCas: ['v-tangente', 'v-signe'] },
      enonce: 'La concentration d’un réactif passe de 0,10 à 0,06 mol/L en 10 min. Quelle est sa vitesse moyenne de disparition, en 10⁻³ mol·L⁻¹·min⁻¹ ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'vitesse-disparition', contexte: 'moyenne' } },
      indice: 'v = −Δ[R]/Δt, avec Δ[R] = 0,06 − 0,10.',
      diagnostics: [{ si: { valeur: '-4' }, hypotheses: ['signe-oublie'] }],
      pourquoiFaux: [{ si: { valeur: '-4' }, texte: 'Pour un réactif, v = −Δ[R]/Δt : le signe moins rend la vitesse positive, 4.' }, { si: { valeur: '40' }, texte: '0,04 / 10 = 0,004 = 4 × 10⁻³.' }],
      retourJuste: 'Oui.',
      retourFaux: 'v = −(0,06 − 0,10)/10 = 4,0 × 10⁻³.',
    },
    {
      id: 'q-tangente',
      accompagnement: { raisonnement: 'r-pente', guidage: ['g-pente'], nouveauxCas: ['v-evolution', 'v-tangente'] },
      enonce: 'La tangente à la courbe [P] = f(t) à t = 0 passe par (0 ; 0) et (5 min ; 0,030 mol/L). Quelle est la vitesse initiale de formation, en 10⁻³ mol·L⁻¹·min⁻¹ ?',
      format: { kind: 'nombre', attendu: '6' },
      evaluation: { niveau: 'application', situation: { capacite: 'lecture-tangente', contexte: 'v0' } },
      pourquoiFaux: [{ si: { valeur: '0.15' }, texte: 'Tu as divisé 5 par 0,030 ? On calcule Δ[P]/Δt = 0,030/5 = 0,006.' }, { si: { valeur: '30' }, texte: 'Il faut diviser par Δt = 5 min.' }],
      retourJuste: 'Oui : 6,0 × 10⁻³.',
      retourFaux: 'v₀ = 0,030 / 5 = 6,0 × 10⁻³ mol·L⁻¹·min⁻¹.',
    },
    {
      id: 'q-evolution',
      accompagnement: { nouveauxCas: ['v-definition', 'v-evolution'] },
      enonce: 'Au cours d’une réaction lente, la vitesse de formation d’un produit, en général :',
      format: { kind: 'choix', choix: ['diminue, puis s’annule à la fin', 'reste constante', 'augmente jusqu’à la fin', 'est nulle au début'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'evolution-vitesse', contexte: 'general' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['vitesse-constante'] }, { si: { choix: 2 }, hypotheses: ['vitesse-constante'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Les réactifs sont consommés : la vitesse baisse.' },
        { si: { choix: 2 }, texte: 'Elle est maximale au début, quand les réactifs sont les plus concentrés.' },
        { si: { choix: 3 }, texte: 'Au début, la tangente est la plus pentue.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Maximale au début, puis diminue jusqu’à 0.',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-signe', 'v-tangente'] },
      enonce: 'La vitesse de disparition d’un réactif R s’écrit :',
      format: { kind: 'choix', choix: ['v = −d[R]/dt', 'v = d[R]/dt', 'v = [R]/t', 'v = −[R]'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-vitesse', contexte: 'disparition' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe-oublie'] }],
      retourJuste: 'Oui.',
      retourFaux: 'v = −d[R]/dt.',
    },
    {
      id: 'v-signe',
      accompagnement: { nouveauxCas: ['v-tangente', 't-signe'] },
      enonce: 'La pente de la tangente à [R] = f(t) vaut −2,0 × 10⁻³ mol·L⁻¹·min⁻¹. Vitesse de disparition, en 10⁻³ mol·L⁻¹·min⁻¹ ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'vitesse-disparition', contexte: 'pente' } },
      diagnostics: [{ si: { valeur: '-2' }, hypotheses: ['signe-oublie'] }],
      retourJuste: 'Oui.',
      retourFaux: 'v = −(−2,0 × 10⁻³) = 2,0 × 10⁻³.',
    },
    {
      id: 'v-tangente',
      accompagnement: { nouveauxCas: ['v-evolution', 'v-definition'] },
      enonce: 'À t = 10 min, la tangente à [P] = f(t) passe par (0 ; 0,020) et (20 min ; 0,060). Vitesse, en 10⁻³ mol·L⁻¹·min⁻¹ ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'lecture-tangente', contexte: 't10' } },
      retourJuste: 'Oui.',
      retourFaux: '(0,060 − 0,020)/20 = 2,0 × 10⁻³.',
    },
    {
      id: 'v-evolution',
      accompagnement: { nouveauxCas: ['v-definition', 'v-signe'] },
      enonce: 'Sur la courbe [P] = f(t), la tangente est horizontale à la fin. Cela signifie :',
      format: { kind: 'choix', choix: ['la vitesse est nulle : la réaction est terminée', 'la vitesse est maximale', 'le produit disparaît', 'la réaction s’accélère'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'evolution-vitesse', contexte: 'fin' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['vitesse-constante'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Pente nulle : vitesse nulle.',
    },

    // ─── Transferts ───
    {
      id: 't-signe',
      enonce: 'On suit la décomposition de l’eau oxygénée : [H₂O₂] passe de 0,080 à 0,050 mol/L en 15 min. Vitesse moyenne de disparition, en 10⁻³ mol·L⁻¹·min⁻¹ ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'vitesse-disparition', contexte: 'eau-oxygenee' } },
      diagnostics: [{ si: { valeur: '-2' }, hypotheses: ['signe-oublie'] }],
      retourJuste: 'Oui.',
      retourFaux: '−(0,050 − 0,080)/15 = 2,0 × 10⁻³.',
    },
    {
      id: 't-evolution',
      enonce: 'Un élève lit v(0) = 5 × 10⁻³ et v(30 min) = 1 × 10⁻³ mol·L⁻¹·min⁻¹ et pense s’être trompé, car « la vitesse devrait rester la même ». A-t-il raison ?',
      format: { kind: 'choix', choix: ['Non : la vitesse diminue car les réactifs se raréfient', 'Oui : la vitesse est constante', 'Oui : elle devrait augmenter', 'Non : la vitesse est toujours nulle'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'evolution-vitesse', contexte: 'mesures' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['vitesse-constante'] }, { si: { choix: 2 }, hypotheses: ['vitesse-constante'] }],
      retourJuste: 'Oui.',
      retourFaux: 'La baisse de la vitesse est normale.',
    },

    // ─── Sondes ───
    {
      id: 's-signe',
      enonce: 'Pour un réactif, la vitesse de disparition s’écrit :',
      format: { kind: 'choix', choix: ['−d[R]/dt', 'd[R]/dt'], bonne: 0 },
      sonde: { hypothese: 'signe-oublie', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '−d[R]/dt.',
    },
    {
      id: 's-evolution',
      enonce: 'Au cours d’une réaction, la vitesse :',
      format: { kind: 'choix', choix: ['diminue', 'reste constante'], bonne: 0 },
      sonde: { hypothese: 'vitesse-constante', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Diminue.',
    },

    // ─── Appui ───
    {
      id: 'r-pente',
      appui: 'raisonnement',
      enonce: 'La pente d’une droite passant par deux points se calcule par :',
      format: { kind: 'choix', choix: ['Δ(ordonnée) / Δ(abscisse)', 'Δ(abscisse) / Δ(ordonnée)', 'ordonnée × abscisse'], bonne: 0 },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'C’est l’inverse : on divise par la variation d’abscisse (le temps).' },
        { si: { choix: 2 }, texte: 'Une pente est un quotient de variations.' },
      ],
      retourJuste: 'Exact : Δ[P]/Δt.',
      retourFaux: 'Δ[P] / Δt.',
    },
    {
      id: 'g-pente',
      appui: 'guidage',
      enonce: 'Entre (0 ; 0) et (5 ; 0,030) : Δ[P] = 0,030 et Δt = 5. Calcule Δ[P]/Δt.',
      format: { kind: 'nombre', attendu: '0.006' },
      pourquoiFaux: [{ si: { valeur: '0.15' }, texte: '0,030 / 5 = 0,006.' }],
      retourJuste: 'Exact : 6,0 × 10⁻³.',
      retourFaux: '0,006.',
    },
  ],
};
