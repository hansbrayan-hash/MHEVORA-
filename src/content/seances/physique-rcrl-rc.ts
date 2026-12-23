import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Dipôles RC et RL, sous-chapitre « charge et décharge d'un dipôle RC ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : loi d'additivité des tensions, loi d'Ohm u = R i, et l'exponentielle (mathématiques).
 */

export const SEANCE_PHYSIQUE_RCRL_RC: Seance = {
  id: 'seance-physique-rcrl-rc',
  titre: 'Charge et décharge d’un condensateur',
  subjectId: 'physique',
  objectif: 'Utiliser q = C u et i = C du/dt, calculer la constante de temps τ = R C, exploiter u_C(t) = E(1 − e^(−t/τ)) et l’énergie ½ C u².',
  objectifs: [
    'Savoir que q = C × u_C et que i = C × du_C/dt.',
    'Calculer la constante de temps τ = R × C.',
    'Savoir qu’à t = τ le condensateur est chargé à 63 %, et quasi complètement après 5τ.',
    'Calculer l’énergie stockée ½ C u².',
  ],
  chapterId: 'rc-rl',
  notions: ['dipole-rc'],
  competencyId: 'physique.rcrl.equation',
  sousChapitre: 'physique/rc-rl/charge-decharge-dipole-rc',
  review: 'pending',
  variantes: {
    'q-tau': ['v-tau'],
    'q-63': ['v-63'],
    'q-regime-final': ['v-regime-final'],
    'q-energie': ['v-energie'],
  },
  limite: 'Les équations différentielles sont données ; leur résolution complète se fait sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-condensateur' },
    { kind: 'question', id: 'q-tau' },
    { kind: 'question', id: 'q-63' },
    { kind: 'question', id: 'q-regime-final' },
    { kind: 'explication', id: 'e-energie' },
    { kind: 'question', id: 'q-energie' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-condensateur',
      titre: 'Le condensateur se charge peu à peu',
      approches: [
        {
          titre: 'De la loi d’Ohm à l’exponentielle',
          texte: 'Tu connais la loi d’Ohm u_R = R i et l’additivité des tensions. Un condensateur stocke une charge q = C × u_C (C : capacité, en farads F). Le courant est i = dq/dt = C × du_C/dt.\n\nCharge sous une tension E, à travers R : E = R i + u_C donne R C du_C/dt + u_C = E. Solution :\nu_C(t) = E (1 − e^(−t/τ)), avec τ = R × C (en secondes).\n\n• à t = τ : u_C = E (1 − e⁻¹) ≈ 0,63 E ;\n• après 5τ : u_C ≈ E (chargé), et i = 0.',
        },
        {
          titre: 'Plus simplement',
          texte: 'τ = R C donne la « vitesse » de charge : plus τ est grand, plus c’est lent.\n\nExemple : R = 1000 Ω, C = 100 µF = 100 × 10⁻⁶ F : τ = 1000 × 10⁻⁴ = 0,1 s.\n\nUne fois chargé, plus aucun courant ne passe : le condensateur se comporte comme un interrupteur ouvert.',
        },
      ],
      exemple: { enonce: 'R = 2 kΩ, C = 50 µF, E = 10 V. τ et u_C à t = τ ?', etapes: ['τ = 2000 × 50 × 10⁻⁶ = 0,1 s.', 'À t = τ : u_C ≈ 0,63 × 10 = 6,3 V.'] },
    },
    {
      id: 'e-energie',
      titre: 'L’énergie stockée',
      approches: [
        {
          titre: '½ C u²',
          texte: 'Tu as vu que le condensateur se charge jusqu’à u_C = E. Il stocke alors une énergie électrique :\nE_é = ½ × C × u_C²\n\nAttention aux unités : C en farads (1 µF = 10⁻⁶ F), u en volts.\n\nLors de la décharge dans une résistance, u_C(t) = E e^(−t/τ) : cette énergie est restituée (elle part en chaleur dans R, ou fait briller une lampe, comme le flash d’un appareil photo).',
        },
        {
          titre: 'Plus simplement',
          texte: 'C = 100 µF, u = 10 V : E_é = ½ × 10⁻⁴ × 100 = 5 × 10⁻³ J.\n\nLa tension est au carré : deux fois plus de tension, quatre fois plus d’énergie.',
        },
      ],
      exemple: { enonce: 'C = 1000 µF chargé sous 20 V. Énergie ?', etapes: ['C = 10⁻³ F ; u² = 400.', 'E_é = ½ × 10⁻³ × 400 = 0,2 J.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les relations',
          texte: 'q = C u_C ; i = C du_C/dt.\nτ = R C.\nCharge : u_C = E (1 − e^(−t/τ)) ; décharge : u_C = E e^(−t/τ).\nt = τ : 63 % ; t = 5τ : chargé, i = 0.\nE_é = ½ C u².',
        },
        {
          titre: 'Se vérifier',
          texte: 'Ω × F = s : τ est bien un temps. Pense à convertir les µF.',
        },
      ],
      exemple: { enonce: 'τ = 0,2 s.', etapes: ['Chargé après environ 5 × 0,2 = 1 s.'] },
    },
    {
      id: 'x-micro',
      titre: 'Les microfarads',
      approches: [
        {
          titre: '1 µF = 10⁻⁶ F',
          texte: 'Les capacités sont souvent en µF. Avant de calculer τ = R C ou ½ C u², on convertit : 100 µF = 100 × 10⁻⁶ F = 10⁻⁴ F. Sinon, on trouve un résultat un million de fois trop grand.',
        },
        {
          titre: 'Contrôle',
          texte: 'Au lycée, τ vaut en général quelques millisecondes à quelques secondes. Un τ de 100 000 s doit alerter.',
        },
      ],
      exemple: { enonce: 'R = 1000 Ω, C = 100 µF.', etapes: ['C = 10⁻⁴ F.', 'τ = 0,1 s (et non 100 000 s).'] },
    },
    {
      id: 'x-final',
      titre: 'Une fois chargé, plus de courant',
      approches: [
        {
          titre: 'u_C = E, donc u_R = 0',
          texte: 'Quand le condensateur est chargé, u_C = E. L’additivité donne u_R = E − u_C = 0, donc i = u_R / R = 0. Le courant s’arrête : un condensateur chargé bloque le courant continu.',
        },
        {
          titre: 'Repère',
          texte: 'Au tout début (condensateur vide), c’est l’inverse : u_C = 0 et i = E / R, maximal.',
        },
      ],
      exemple: { enonce: 'E = 12 V, R = 100 Ω, après 5τ.', etapes: ['u_C = 12 V.', 'i = 0.'] },
    },
  ],

  hypotheses: [
    { id: 'oubli-micro', erreurId: 'physique.rcrl.capacite-sans-conversion', libelle: 'tu as peut-être utilisé la capacité en µF sans la convertir en farads', sondes: ['s-micro'], explication: 'x-micro', transferts: ['t-tau'] },
    { id: 'courant-final', erreurId: 'physique.rcrl.courant-condensateur-charge', libelle: 'tu penses peut-être qu’un courant continue de passer une fois le condensateur chargé', sondes: ['s-final'], explication: 'x-final', transferts: ['t-final'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-tau',
      accompagnement: { raisonnement: 'r-tau', guidage: ['g-conversion'], nouveauxCas: ['v-63', 'v-tau'] },
      enonce: 'Un dipôle RC : R = 1000 Ω et C = 100 µF. Quelle est sa constante de temps τ, en s ?',
      format: { kind: 'nombre', attendu: '0.1' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-tau', contexte: '1k-100uF' } },
      indice: 'τ = R × C, avec C en farads : 100 µF = 100 × 10⁻⁶ F.',
      diagnostics: [{ si: { valeur: '100000' }, hypotheses: ['oubli-micro'] }],
      pourquoiFaux: [
        { si: { valeur: '100000' }, texte: 'Tu as pris C = 100 au lieu de 100 × 10⁻⁶ F. Il faut convertir les µF.' },
        { si: { valeur: '10' }, texte: 'Tu as divisé R par C. La constante de temps est le produit R × C.' },
      ],
      retourJuste: 'Oui : 1000 × 10⁻⁴ = 0,1 s.',
      retourFaux: 'C = 100 µF = 10⁻⁴ F ; τ = R C = 1000 × 10⁻⁴ = 0,1 s.',
    },
    {
      id: 'q-63',
      accompagnement: { nouveauxCas: ['v-regime-final', 'v-63'] },
      enonce: 'Un condensateur se charge sous E = 10 V. Quelle est la tension u_C à l’instant t = τ, en V, à 0,1 près ?',
      format: { kind: 'nombre', attendu: '6.3', tolerance: 0.1 },
      evaluation: { niveau: 'application', situation: { capacite: 'valeur-a-tau', contexte: '10V' } },
      indice: 'u_C(τ) = E (1 − e⁻¹) ≈ 0,63 E.',
      pourquoiFaux: [
        { si: { valeur: '10' }, texte: 'À t = τ, la charge n’est pas finie : il faut environ 5τ. À τ, on est à 63 % de E.' },
        { si: { valeur: '3.7' }, texte: '37 %, c’est ce qui reste en DÉCHARGE à t = τ. En charge, on atteint 63 %.' },
      ],
      retourJuste: 'Oui : 0,63 × 10 ≈ 6,3 V.',
      retourFaux: 'u_C(τ) = 10 × (1 − e⁻¹) ≈ 10 × 0,63 = 6,3 V.',
    },
    {
      id: 'q-regime-final',
      accompagnement: { nouveauxCas: ['v-energie', 'v-regime-final'] },
      enonce: 'Après une très longue durée (plus de 5τ), le condensateur est chargé sous E = 12 V. Que vaut alors l’intensité du courant dans le circuit, en A ?',
      format: { kind: 'nombre', attendu: '0' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'regime-permanent', contexte: '12V' } },
      diagnostics: [{ si: { valeur: '0.12' }, hypotheses: ['courant-final'] }],
      pourquoiFaux: [{ si: { valeur: '0.12' }, texte: 'E / R est le courant au tout DÉBUT. Une fois chargé, u_C = E, u_R = 0, donc i = 0.' }],
      retourJuste: 'Oui : i = 0, le condensateur chargé bloque le courant.',
      retourFaux: 'Chargé : u_C = E, donc u_R = 0 et i = 0.',
    },
    {
      id: 'q-energie',
      accompagnement: { nouveauxCas: ['v-tau', 'v-energie'] },
      enonce: 'Un condensateur de 100 µF est chargé sous 10 V. L’énergie stockée vaut ? × 10⁻³ J. Donne le nombre.',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'energie-condensateur', contexte: '100uF-10V' } },
      indice: 'E_é = ½ C u², avec C = 10⁻⁴ F et u² = 100.',
      pourquoiFaux: [
        { si: { valeur: '0.5' }, texte: 'Tu as oublié le carré de u : u² = 100, pas 10.' },
        { si: { valeur: '10' }, texte: 'Tu as oublié le ½ : C u² = 10⁻², mais E_é = ½ C u² = 5 × 10⁻³ J.' },
      ],
      retourJuste: 'Oui : ½ × 10⁻⁴ × 100 = 5 × 10⁻³ J.',
      retourFaux: 'E_é = ½ × 10⁻⁴ × 10² = ½ × 10⁻² = 5 × 10⁻³ J.',
    },

    // ─── Variantes ───
    {
      id: 'v-tau',
      accompagnement: { nouveauxCas: ['v-63', 't-tau'] },
      enonce: 'R = 2000 Ω, C = 50 µF. Constante de temps, en s ?',
      format: { kind: 'nombre', attendu: '0.1' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-tau', contexte: '2k-50uF' } },
      diagnostics: [{ si: { valeur: '100000' }, hypotheses: ['oubli-micro'] }],
      retourJuste: 'Oui : 2000 × 50 × 10⁻⁶ = 0,1 s.',
      retourFaux: 'τ = 2000 × 50 × 10⁻⁶ = 0,1 s.',
    },
    {
      id: 'v-63',
      accompagnement: { nouveauxCas: ['v-regime-final', 'v-energie'] },
      enonce: 'Un condensateur se charge sous 20 V. Tension u_C à t = τ, en V, à 0,1 près ?',
      format: { kind: 'nombre', attendu: '12.6', tolerance: 0.1 },
      evaluation: { niveau: 'application', situation: { capacite: 'valeur-a-tau', contexte: '20V' } },
      retourJuste: 'Oui : 0,63 × 20 ≈ 12,6 V.',
      retourFaux: 'u_C(τ) ≈ 0,63 × 20 = 12,6 V.',
    },
    {
      id: 'v-regime-final',
      accompagnement: { nouveauxCas: ['v-energie', 'v-tau'] },
      enonce: 'Au tout début de la charge (t = 0, condensateur vide), E = 12 V et R = 100 Ω. Intensité du courant, en A ?',
      format: { kind: 'nombre', attendu: '0.12' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'regime-permanent', contexte: 'debut' } },
      retourJuste: 'Oui : u_C = 0, donc i = E / R = 0,12 A.',
      retourFaux: 'À t = 0, u_C = 0 : toute la tension est sur R, i = 12 / 100 = 0,12 A.',
    },
    {
      id: 'v-energie',
      accompagnement: { nouveauxCas: ['v-tau', 'v-63'] },
      enonce: 'Un condensateur de 1000 µF chargé sous 20 V. Énergie stockée, en J ?',
      format: { kind: 'nombre', attendu: '0.2' },
      evaluation: { niveau: 'application', situation: { capacite: 'energie-condensateur', contexte: '1000uF-20V' } },
      retourJuste: 'Oui : ½ × 10⁻³ × 400 = 0,2 J.',
      retourFaux: 'E_é = ½ × 10⁻³ × 20² = ½ × 10⁻³ × 400 = 0,2 J.',
    },

    // ─── Transferts ───
    {
      id: 't-tau',
      enonce: 'Le flash d’un appareil photo se recharge à travers R = 500 Ω avec C = 400 µF. Au bout de combien de temps (5τ) est-il prêt, en s ?',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-tau', contexte: 'flash' } },
      diagnostics: [{ si: { valeur: '1000000' }, hypotheses: ['oubli-micro'] }],
      retourJuste: 'Oui : τ = 0,2 s, 5τ = 1 s.',
      retourFaux: 'τ = 500 × 400 × 10⁻⁶ = 0,2 s ; 5τ = 1 s.',
    },
    {
      id: 't-final',
      enonce: 'Dans un circuit en courant continu, une lampe est en série avec un condensateur. Une fois le condensateur chargé, la lampe :',
      format: { kind: 'choix', choix: ['est éteinte', 'brille au maximum', 'brille à moitié', 'clignote'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'regime-permanent', contexte: 'lampe' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['courant-final'] }],
      retourJuste: 'Oui : plus de courant une fois chargé.',
      retourFaux: 'Condensateur chargé : i = 0, la lampe s’éteint.',
    },

    // ─── Sondes ───
    {
      id: 's-micro',
      enonce: '100 µF, en farads, cela fait :',
      format: { kind: 'choix', choix: ['10⁻⁴ F', '100 F'], bonne: 0 },
      sonde: { hypothese: 'oubli-micro', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : 100 × 10⁻⁶.',
      retourFaux: '1 µF = 10⁻⁶ F : 100 µF = 10⁻⁴ F.',
    },
    {
      id: 's-final',
      enonce: 'Un condensateur complètement chargé, en courant continu, laisse-t-il passer le courant ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'courant-final', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : i = 0.',
      retourFaux: 'Non : u_C = E, u_R = 0, i = 0.',
    },

    // ─── Appui ───
    {
      id: 'r-tau',
      appui: 'raisonnement',
      enonce: 'Avant de calculer τ = R C, que faut-il faire avec C = 100 µF ?',
      format: { kind: 'choix', choix: ['La convertir en farads : 100 × 10⁻⁶ F', 'Rien, on garde 100', 'La convertir en kilofarads', 'La multiplier par 1000'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['oubli-micro'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'R est en ohms ; pour avoir τ en secondes, C doit être en farads.' },
        { si: { choix: 2 }, texte: 'Micro veut dire 10⁻⁶ : on passe aux farads, pas aux kilofarads.' },
        { si: { choix: 3 }, texte: 'Micro = 10⁻⁶ : on multiplie par 10⁻⁶, pas par 1000.' },
      ],
      retourJuste: 'Exact. Pourquoi : ohm × farad = seconde ; avec des µF, le résultat serait faux d’un facteur 10⁶.',
      retourFaux: 'On convertit : 100 µF = 100 × 10⁻⁶ F = 10⁻⁴ F, pour obtenir τ en secondes.',
    },
    {
      id: 'g-conversion',
      appui: 'guidage',
      enonce: 'C = 10⁻⁴ F et R = 1000 Ω = 10³ Ω. τ = R × C = 10^? s. Donne l’exposant.',
      format: { kind: 'nombre', attendu: '-1' },
      pourquoiFaux: [{ si: { valeur: '-12' }, texte: 'On additionne les exposants : 3 + (−4) = −1.' }],
      retourJuste: 'Exact : τ = 10⁻¹ = 0,1 s.',
      retourFaux: '10³ × 10⁻⁴ = 10⁻¹ : τ = 0,1 s.',
    },
  ],
};
