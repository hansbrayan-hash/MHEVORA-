import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Nucléaire, sous-chapitre « radioactivités α, β⁻, β⁺, γ ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : la notation ᴬ_Z X (séance « stabilité du noyau »).
 */

export const SEANCE_PHYSIQUE_NUCLEAIRE_RADIOACTIVITES: Seance = {
  id: 'seance-physique-nucleaire-radioactivites',
  titre: 'Les radioactivités α, β⁻, β⁺ et γ',
  subjectId: 'physique',
  objectif: 'Reconnaître les particules émises (⁴₂He, ⁰₋₁e, ⁰₁e, photon γ) et compléter une équation de désintégration grâce aux lois de Soddy (conservation de A et de Z).',
  objectifs: [
    'Connaître la particule émise dans chaque radioactivité.',
    'Énoncer les lois de Soddy : conservation de A et de Z.',
    'Trouver A et Z du noyau fils.',
    'Identifier le type de radioactivité à partir d’une équation.',
  ],
  chapterId: 'nucleaire',
  notions: ['radioactivite'],
  competencyId: 'physique.nucleaire.decroissance',
  sousChapitre: 'physique/nucleaire/radioactivites',
  review: 'pending',
  variantes: {
    'q-particules': ['v-particules'],
    'q-alpha': ['v-alpha'],
    'q-beta': ['v-beta'],
    'q-type': ['v-type'],
  },
  limite: 'L’identification du noyau fils se fait avec un extrait de classification fourni ; ici on calcule A et Z.',

  deroule: [
    { kind: 'explication', id: 'e-types' },
    { kind: 'question', id: 'q-particules' },
    { kind: 'explication', id: 'e-soddy' },
    { kind: 'question', id: 'q-alpha' },
    { kind: 'question', id: 'q-beta' },
    { kind: 'question', id: 'q-type' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-types',
      titre: 'Quatre façons de se désintégrer',
      approches: [
        {
          titre: 'La particule émise',
          texte: 'Tu sais lire ᴬ_Z X. Un noyau instable se transforme en un noyau « fils » en émettant :\n• α : un noyau d’hélium ⁴₂He ;\n• β⁻ : un électron ⁰₋₁e (un neutron se change en proton) ;\n• β⁺ : un positon ⁰₁e, l’anti-électron de charge +1 (un proton se change en neutron) ;\n• γ : un photon très énergétique, sans charge ni masse ; il accompagne souvent α ou β quand le noyau fils est formé dans un état excité.',
        },
        {
          titre: 'Plus simplement',
          texte: 'α = hélium (A = 4, Z = 2).\nβ⁻ = électron (A = 0, Z = −1).\nβ⁺ = positon (A = 0, Z = +1).\nγ = lumière (A = 0, Z = 0).',
        },
      ],
      exemple: { enonce: '²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He.', etapes: ['La particule émise est ⁴₂He.', 'C’est une radioactivité α.'] },
    },
    {
      id: 'e-soddy',
      titre: 'Les lois de Soddy',
      approches: [
        {
          titre: 'Conserver A et Z',
          texte: 'Tu connais les particules émises. Dans toute réaction nucléaire, on conserve :\n• le nombre de nucléons A (somme des nombres du haut) ;\n• la charge Z (somme des nombres du bas).\n\nPour ᴬ_Z X → ᴬ′_Z′ Y + particule :\nA = A′ + A(particule) et Z = Z′ + Z(particule).\n\nAttention en β⁻ : Z(électron) = −1, donc Z′ = Z + 1.',
        },
        {
          titre: 'Plus simplement',
          texte: 'α : le fils a A − 4 et Z − 2.\nβ⁻ : même A, Z + 1.\nβ⁺ : même A, Z − 1.\n\n⁶⁰₂₇Co → ⁶⁰₂₈Ni + ⁰₋₁e : 27 = 28 + (−1). ✔',
        },
      ],
      exemple: { enonce: '²³⁸₉₂U se désintègre par α. A et Z du fils ?', etapes: ['A′ = 238 − 4 = 234.', 'Z′ = 92 − 2 = 90.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'α : ⁴₂He → fils (A − 4, Z − 2).\nβ⁻ : ⁰₋₁e → fils (A, Z + 1).\nβ⁺ : ⁰₁e → fils (A, Z − 1).\nγ : photon, A et Z inchangés.\nLois de Soddy : conservation de A et de Z.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Additionne en haut, puis en bas, de chaque côté de la flèche : les sommes doivent être égales.',
        },
      ],
      exemple: { enonce: '¹⁴₆C → ¹⁴₇N + ⁰₋₁e.', etapes: ['Haut : 14 = 14 + 0.', 'Bas : 6 = 7 − 1.'] },
    },
    {
      id: 'x-beta',
      titre: 'En β⁻, Z augmente',
      approches: [
        {
          titre: 'La charge −1 de l’électron',
          texte: 'L’électron émis a Z = −1. Conservation de la charge : Z = Z′ + (−1), donc Z′ = Z + 1. Le noyau fils a UN PROTON DE PLUS : un neutron s’est changé en proton. A ne change pas.',
        },
        {
          titre: 'Contrôle',
          texte: '¹⁴₆C → ¹⁴₇N + ⁰₋₁e : 6 = 7 − 1.',
        },
      ],
      exemple: { enonce: '⁹⁰₃₈Sr, β⁻.', etapes: ['Fils : A = 90, Z = 39.'] },
    },
    {
      id: 'x-alpha',
      titre: 'En α, on retire 4 et 2',
      approches: [
        {
          titre: 'Le noyau d’hélium emporte 4 nucléons et 2 protons',
          texte: 'La particule α est ⁴₂He : elle emporte 4 nucléons dont 2 protons. Le fils a donc A − 4 et Z − 2. Inverser (A − 2, Z − 4) ou oublier l’un des deux conduit à un noyau faux.',
        },
        {
          titre: 'Repère',
          texte: '4 en haut, 2 en bas, comme dans ⁴₂He.',
        },
      ],
      exemple: { enonce: '²¹⁰₈₄Po, α.', etapes: ['Fils : A = 206, Z = 82 (plomb).'] },
    },
  ],

  hypotheses: [
    { id: 'beta-z-diminue', erreurId: 'physique.nucleaire.beta-moins-z-diminue', libelle: 'tu as peut-être diminué Z en β⁻, alors qu’il augmente de 1', sondes: ['s-beta'], explication: 'x-beta', transferts: ['t-beta'] },
    { id: 'alpha-inverse', erreurId: 'physique.nucleaire.alpha-a-z-inverses', libelle: 'tu as peut-être mal retiré A et Z en α (il faut A − 4 et Z − 2)', sondes: ['s-alpha'], explication: 'x-alpha', transferts: ['t-alpha'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-particules',
      accompagnement: { nouveauxCas: ['v-alpha', 'v-particules'] },
      enonce: 'Range chaque particule selon la radioactivité qui l’émet.',
      format: {
        kind: 'classement',
        elements: ['⁴₂He', '⁰₋₁e', '⁰₁e'],
        categories: [{ id: 'alpha', label: 'α' }, { id: 'bm', label: 'β⁻' }, { id: 'bp', label: 'β⁺' }],
        attendu: ['alpha', 'bm', 'bp'],
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'particule-emise', contexte: 'trois-particules' } },
      pourquoiFaux: [
        { si: { element: 0, categorie: 'bm' }, texte: '⁴₂He est un noyau d’hélium : c’est la particule α.' },
        { si: { element: 1, categorie: 'bp' }, texte: 'Z = −1 : c’est un électron, émis en β⁻.' },
        { si: { element: 2, categorie: 'bm' }, texte: 'Z = +1 : c’est un positon, émis en β⁺.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'α : ⁴₂He ; β⁻ : électron ⁰₋₁e ; β⁺ : positon ⁰₁e.',
    },
    {
      id: 'q-alpha',
      accompagnement: { nouveauxCas: ['v-beta', 'v-alpha'] },
      enonce: 'L’uranium ²³⁸₉₂U se désintègre par radioactivité α. Quel est le nombre de masse A du noyau fils ?',
      format: { kind: 'nombre', attendu: '234' },
      evaluation: { niveau: 'application', situation: { capacite: 'soddy-alpha', contexte: 'u238' } },
      indice: 'La particule α est ⁴₂He : elle emporte 4 nucléons.',
      diagnostics: [{ si: { valeur: '236' }, hypotheses: ['alpha-inverse'] }],
      pourquoiFaux: [
        { si: { valeur: '236' }, texte: 'Tu as retiré 2 : c’est Z qui diminue de 2. A diminue de 4 (⁴₂He).' },
        { si: { valeur: '238' }, texte: 'En α, A change : le noyau perd 4 nucléons.' },
      ],
      retourJuste: 'Oui : 238 − 4 = 234.',
      retourFaux: 'A′ = 238 − 4 = 234 (et Z′ = 90).',
    },
    {
      id: 'q-beta',
      accompagnement: { raisonnement: 'r-beta', guidage: ['g-charge'], nouveauxCas: ['v-type', 'v-beta'] },
      enonce: 'Le cobalt ⁶⁰₂₇Co est radioactif β⁻. Quel est le numéro atomique Z du noyau fils ?',
      format: { kind: 'nombre', attendu: '28' },
      evaluation: { niveau: 'application', situation: { capacite: 'soddy-beta', contexte: 'cobalt' } },
      indice: '27 = Z′ + (−1).',
      diagnostics: [{ si: { valeur: '26' }, hypotheses: ['beta-z-diminue'] }],
      pourquoiFaux: [
        { si: { valeur: '26' }, texte: 'L’électron a une charge −1 : pour conserver la charge, Z′ = 27 + 1 = 28.' },
        { si: { valeur: '27' }, texte: 'En β⁻, un neutron devient proton : Z augmente de 1.' },
      ],
      retourJuste: 'Oui : 27 = 28 − 1 (c’est le nickel).',
      retourFaux: '27 = Z′ + (−1), donc Z′ = 28.',
    },
    {
      id: 'q-type',
      accompagnement: { nouveauxCas: ['v-particules', 'v-type'] },
      enonce: 'Quelle radioactivité correspond à : ³⁰₁₅P → ³⁰₁₄Si + ⁰₁e ?',
      format: { kind: 'choix', choix: ['β⁺', 'β⁻', 'α', 'γ'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'identifier-type', contexte: 'phosphore' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['beta-z-diminue'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La particule émise ⁰₁e a une charge +1 : c’est un positon, donc β⁺. En β⁻, Z augmenterait.' },
        { si: { choix: 2 }, texte: 'Pas de ⁴₂He émis : ce n’est pas α.' },
        { si: { choix: 3 }, texte: 'En γ, A et Z ne changent pas ; ici Z passe de 15 à 14.' },
      ],
      retourJuste: 'Oui : positon émis, Z diminue de 1.',
      retourFaux: 'Positon ⁰₁e émis, Z : 15 → 14 : radioactivité β⁺.',
    },

    // ─── Variantes ───
    {
      id: 'v-particules',
      accompagnement: { nouveauxCas: ['v-alpha', 'v-beta'] },
      enonce: 'Quelle émission ne modifie ni A ni Z du noyau ?',
      format: { kind: 'choix', choix: ['γ', 'α', 'β⁻', 'β⁺'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'particule-emise', contexte: 'gamma' } },
      retourJuste: 'Oui : un photon, sans masse ni charge.',
      retourFaux: 'γ est un photon : A = 0, Z = 0.',
    },
    {
      id: 'v-alpha',
      accompagnement: { nouveauxCas: ['v-beta', 't-alpha'] },
      enonce: 'Le polonium ²¹⁰₈₄Po est émetteur α. Numéro atomique Z du fils ?',
      format: { kind: 'nombre', attendu: '82' },
      evaluation: { niveau: 'application', situation: { capacite: 'soddy-alpha', contexte: 'polonium' } },
      diagnostics: [{ si: { valeur: '80' }, hypotheses: ['alpha-inverse'] }],
      retourJuste: 'Oui : 84 − 2 = 82 (plomb).',
      retourFaux: 'Z′ = 84 − 2 = 82.',
    },
    {
      id: 'v-beta',
      accompagnement: { nouveauxCas: ['v-type', 'v-particules'] },
      enonce: 'Le carbone ¹⁴₆C est émetteur β⁻. Z du fils ?',
      format: { kind: 'nombre', attendu: '7' },
      evaluation: { niveau: 'application', situation: { capacite: 'soddy-beta', contexte: 'carbone14' } },
      diagnostics: [{ si: { valeur: '5' }, hypotheses: ['beta-z-diminue'] }],
      retourJuste: 'Oui : azote 14.',
      retourFaux: '6 = Z′ − 1, donc Z′ = 7 (azote).',
    },
    {
      id: 'v-type',
      accompagnement: { nouveauxCas: ['v-particules', 'v-alpha'] },
      enonce: 'Quelle radioactivité correspond à : ²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He ?',
      format: { kind: 'choix', choix: ['α', 'β⁻', 'β⁺', 'γ'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'identifier-type', contexte: 'radium' } },
      retourJuste: 'Oui.',
      retourFaux: 'Un noyau ⁴₂He est émis : α.',
    },

    // ─── Transferts ───
    {
      id: 't-beta',
      enonce: 'Le strontium ⁹⁰₃₈Sr, présent dans les retombées nucléaires, est émetteur β⁻. Z du noyau fils ?',
      format: { kind: 'nombre', attendu: '39' },
      evaluation: { niveau: 'application', situation: { capacite: 'soddy-beta', contexte: 'strontium' } },
      diagnostics: [{ si: { valeur: '37' }, hypotheses: ['beta-z-diminue'] }],
      retourJuste: 'Oui : yttrium 90.',
      retourFaux: '38 = Z′ − 1, donc Z′ = 39.',
    },
    {
      id: 't-alpha',
      enonce: 'Le radon ²²²₈₆Rn, gaz radioactif des sous-sols, est émetteur α. Nombre de masse du fils ?',
      format: { kind: 'nombre', attendu: '218' },
      evaluation: { niveau: 'application', situation: { capacite: 'soddy-alpha', contexte: 'radon' } },
      diagnostics: [{ si: { valeur: '220' }, hypotheses: ['alpha-inverse'] }],
      retourJuste: 'Oui : 222 − 4 = 218.',
      retourFaux: 'A′ = 222 − 4 = 218.',
    },

    // ─── Sondes ───
    {
      id: 's-beta',
      enonce: 'En radioactivité β⁻, le numéro atomique Z du noyau :',
      format: { kind: 'choix', choix: ['augmente de 1', 'diminue de 1'], bonne: 0 },
      sonde: { hypothese: 'beta-z-diminue', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Il augmente de 1 : un neutron devient proton.',
    },
    {
      id: 's-alpha',
      enonce: 'En radioactivité α, le noyau fils a :',
      format: { kind: 'choix', choix: ['A − 4 et Z − 2', 'A − 2 et Z − 4'], bonne: 0 },
      sonde: { hypothese: 'alpha-inverse', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'A − 4 et Z − 2, comme ⁴₂He.',
    },

    // ─── Appui ───
    {
      id: 'r-beta',
      appui: 'raisonnement',
      enonce: 'Quelle est la charge (nombre du bas) de l’électron ⁰₋₁e émis en β⁻ ?',
      format: { kind: 'choix', choix: ['−1', '+1', '0', '−2'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['beta-z-diminue'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '+1, c’est le positon de β⁺. L’électron porte −1.' },
        { si: { choix: 2 }, texte: '0 est le nombre du HAUT (masse quasi nulle). En bas : −1.' },
        { si: { choix: 3 }, texte: 'Un électron porte une seule charge élémentaire.' },
      ],
      retourJuste: 'Exact. Donc Z = Z′ + (−1) : le fils a un proton de plus.',
      retourFaux: 'L’électron a Z = −1 : Z = Z′ − 1, donc Z′ = Z + 1.',
    },
    {
      id: 'g-charge',
      appui: 'guidage',
      enonce: 'Conservation de la charge : 27 = Z′ + (−1). Combien vaut Z′ ?',
      format: { kind: 'nombre', attendu: '28' },
      diagnostics: [{ si: { valeur: '26' }, hypotheses: ['beta-z-diminue'] }],
      pourquoiFaux: [{ si: { valeur: '26' }, texte: 'Z′ − 1 = 27, donc Z′ = 27 + 1.' }],
      retourJuste: 'Exact : 28.',
      retourFaux: 'Z′ = 27 + 1 = 28.',
    },
  ],
};
