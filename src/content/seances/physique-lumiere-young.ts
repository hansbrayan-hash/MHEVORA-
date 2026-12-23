import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — La lumière, sous-chapitre « interférences lumineuses ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : les interférences mécaniques (δ = k λ : maximum ; δ = (2k + 1) λ/2 : minimum).
 */

export const SEANCE_PHYSIQUE_LUMIERE_YOUNG: Seance = {
  id: 'seance-physique-lumiere-young',
  titre: 'Les interférences lumineuses (fentes d’Young)',
  subjectId: 'physique',
  objectif: 'Expliquer les franges brillantes et sombres par les interférences, et utiliser l’interfrange i = λ D / a.',
  objectifs: [
    'Savoir que les interférences lumineuses prouvent l’aspect ondulatoire de la lumière.',
    'Associer franges brillantes et sombres aux conditions d’interférence.',
    'Calculer l’interfrange i = λ D / a.',
    'Prévoir l’effet de a, D ou λ sur l’interfrange.',
  ],
  chapterId: 'lumiere',
  notions: ['young'],
  competencyId: 'physique.lumiere.photon',
  sousChapitre: 'physique/lumiere/interferences-lumineuses',
  review: 'pending',
  variantes: {
    'q-franges': ['v-franges'],
    'q-interfrange': ['v-interfrange'],
    'q-effet-a': ['v-effet-a'],
    'q-lambda': ['v-lambda'],
  },
  limite: 'Dispositif des fentes d’Young avec D grand devant a ; la démonstration de δ = a x / D se fait sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-young' },
    { kind: 'question', id: 'q-franges' },
    { kind: 'explication', id: 'e-interfrange' },
    { kind: 'question', id: 'q-interfrange' },
    { kind: 'question', id: 'q-effet-a' },
    { kind: 'question', id: 'q-lambda' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-young',
      titre: 'La lumière aussi interfère',
      approches: [
        {
          titre: 'Des franges comme sur l’eau',
          texte: 'Tu as vu les interférences de deux ondes à la surface de l’eau : certains points vibrent au maximum, d’autres restent immobiles. Avec la lumière, on éclaire deux fentes fines très proches (fentes d’Young) avec un laser. Sur un écran, on voit une alternance de bandes :\n• franges BRILLANTES : δ = k λ (les deux ondes s’ajoutent) ;\n• franges SOMBRES : δ = (2k + 1) λ/2 (les deux ondes s’annulent).\n\nDe la lumière + de la lumière peut donner de l’obscurité ! Seule une onde peut faire cela : c’est la preuve de l’aspect ondulatoire de la lumière.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Mêmes règles que pour l’eau : entier de λ → brillant ; demi-entier → sombre.\n\nAu centre de l’écran, δ = 0 : c’est toujours une frange brillante.',
        },
      ],
      exemple: { enonce: 'λ = 600 nm. En un point, δ = 1800 nm.', etapes: ['δ / λ = 3, entier.', 'Frange brillante.'] },
    },
    {
      id: 'e-interfrange',
      titre: 'L’interfrange',
      approches: [
        {
          titre: 'i = λ D / a',
          texte: 'Tu sais où sont les franges. La distance entre deux franges brillantes consécutives s’appelle l’interfrange :\ni = λ × D / a\n• λ : longueur d’onde de la lumière ;\n• D : distance entre les fentes et l’écran ;\n• a : distance entre les deux fentes.\n\nTout doit être en mètres. Plus a est petit, plus les franges sont espacées.',
        },
        {
          titre: 'Plus simplement',
          texte: 'λ = 600 nm = 6 × 10⁻⁷ m, D = 2 m, a = 1 mm = 10⁻³ m.\ni = 6 × 10⁻⁷ × 2 / 10⁻³ = 1,2 × 10⁻³ m = 1,2 mm.',
        },
      ],
      exemple: { enonce: 'λ = 500 nm, D = 1 m, a = 0,5 mm. Interfrange ?', etapes: ['i = 5 × 10⁻⁷ × 1 / (5 × 10⁻⁴).', 'i = 10⁻³ m = 1 mm.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Interférences lumineuses : preuve de l’aspect ondulatoire.\nδ = k λ : brillant ; δ = (2k + 1) λ/2 : sombre.\ni = λ D / a (tout en mètres).\na plus petit, D plus grand ou λ plus grande → franges plus espacées.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Un interfrange vaut en général de l’ordre du millimètre.',
        },
      ],
      exemple: { enonce: 'Laser rouge remplacé par un laser bleu (λ plus petite).', etapes: ['i diminue.', 'Franges plus serrées.'] },
    },
    {
      id: 'x-a',
      titre: 'a au dénominateur',
      approches: [
        {
          titre: 'Fentes plus proches, franges plus écartées',
          texte: 'Dans i = λ D / a, la distance a entre les fentes est au dénominateur. Si on rapproche les fentes (a plus petit), l’interfrange AUGMENTE. C’est l’inverse de ce qu’on pourrait croire.',
        },
        {
          titre: 'Repère',
          texte: 'Comme pour la diffraction : plus c’est petit côté fentes, plus c’est grand sur l’écran.',
        },
      ],
      exemple: { enonce: 'a divisée par 2.', etapes: ['i multiplié par 2.'] },
    },
    {
      id: 'x-unites',
      titre: 'Tout en mètres',
      approches: [
        {
          titre: 'Convertir nm et mm',
          texte: 'λ en nanomètres (1 nm = 10⁻⁹ m) et a en millimètres (1 mm = 10⁻³ m) doivent être convertis en mètres avant le calcul. 600 nm = 6 × 10⁻⁷ m ; 1 mm = 10⁻³ m.',
        },
        {
          titre: 'Contrôle',
          texte: 'Avec les bonnes unités, i est de l’ordre du millimètre.',
        },
      ],
      exemple: { enonce: 'λ = 600 nm, D = 2 m, a = 1 mm.', etapes: ['i = 1,2 × 10⁻³ m.'] },
    },
  ],

  hypotheses: [
    { id: 'a-numerateur', erreurId: 'physique.lumiere.interfrange-a-numerateur', libelle: 'tu penses peut-être que rapprocher les fentes rapproche les franges', sondes: ['s-a'], explication: 'x-a', transferts: ['t-effet-a'] },
    { id: 'unites', erreurId: 'physique.lumiere.interfrange-unites', libelle: 'tu as peut-être mélangé nanomètres, millimètres et mètres dans i = λ D / a', sondes: ['s-unites'], explication: 'x-unites', transferts: ['t-interfrange'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-franges',
      accompagnement: { nouveauxCas: ['v-interfrange', 'v-franges'] },
      enonce: 'Laser de λ = 600 nm. Range chaque point de l’écran selon la frange observée.',
      format: {
        kind: 'classement',
        elements: ['δ = 0 (centre)', 'δ = 900 nm', 'δ = 1200 nm', 'δ = 300 nm'],
        categories: [{ id: 'brillante', label: 'Frange brillante' }, { id: 'sombre', label: 'Frange sombre' }],
        attendu: ['brillante', 'sombre', 'brillante', 'sombre'],
      },
      evaluation: { niveau: 'application', situation: { capacite: 'nature-frange', contexte: 'quatre-points' } },
      pourquoiFaux: [
        { si: { element: 1, categorie: 'brillante' }, texte: '900 / 600 = 1,5 : demi-entier, les ondes s’annulent. Frange sombre.' },
        { si: { element: 2, categorie: 'sombre' }, texte: '1200 / 600 = 2 : entier, les ondes s’ajoutent. Frange brillante.' },
        { si: { element: 0, categorie: 'sombre' }, texte: 'δ = 0 = 0 × λ : les deux ondes arrivent en phase, frange brillante.' },
      ],
      retourJuste: 'Oui : δ / λ entier → brillante ; demi-entier → sombre.',
      retourFaux: 'δ / λ : 0 et 2 (entiers) → brillantes ; 1,5 et 0,5 → sombres.',
    },
    {
      id: 'q-interfrange',
      accompagnement: { raisonnement: 'r-interfrange', guidage: ['g-conversion'], nouveauxCas: ['v-effet-a', 'v-interfrange'] },
      enonce: 'Fentes d’Young : λ = 600 nm, D = 2 m, a = 1 mm. L’interfrange vaut i = ? mm. Donne le nombre.',
      format: { kind: 'nombre', attendu: '1.2' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-interfrange', contexte: '600-2-1' } },
      indice: 'i = λ D / a avec λ = 6 × 10⁻⁷ m et a = 10⁻³ m. Puis convertis en mm.',
      diagnostics: [{ si: { valeur: '1200' }, hypotheses: ['unites'] }],
      pourquoiFaux: [
        { si: { valeur: '1200' }, texte: 'Tu as calculé avec λ en nm et a en mm : les unités ne sont pas cohérentes. Passe tout en mètres.' },
        { si: { valeur: '0.0012' }, texte: '0,0012 m est juste, mais la réponse est demandée en millimètres : 1,2 mm.' },
      ],
      retourJuste: 'Oui : i = 1,2 × 10⁻³ m = 1,2 mm.',
      retourFaux: 'i = 6 × 10⁻⁷ × 2 / 10⁻³ = 1,2 × 10⁻³ m = 1,2 mm.',
    },
    {
      id: 'q-effet-a',
      accompagnement: { nouveauxCas: ['v-lambda', 'v-effet-a'] },
      enonce: 'On rapproche les deux fentes : a passe de 1 mm à 0,5 mm (même laser, même D). L’interfrange :',
      format: { kind: 'choix', choix: ['double', 'est divisé par 2', 'ne change pas', 'est multiplié par 4'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'effet-parametres', contexte: 'a-div2' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['a-numerateur'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'a est au dénominateur de i = λ D / a : a divisé par 2 donne i multiplié par 2.' },
        { si: { choix: 2 }, texte: 'i dépend de a.' },
        { si: { choix: 3 }, texte: 'a n’est pas au carré : facteur 2, pas 4.' },
      ],
      retourJuste: 'Oui : a ÷ 2 → i × 2.',
      retourFaux: 'i = λ D / a : a ÷ 2 → i × 2, les franges s’écartent.',
    },
    {
      id: 'q-lambda',
      accompagnement: { nouveauxCas: ['v-franges', 'v-lambda'] },
      enonce: 'Avec un laser inconnu, D = 1 m, a = 0,5 mm, on mesure i = 1,3 mm. Quelle est la longueur d’onde, en nm ?',
      format: { kind: 'nombre', attendu: '650' },
      evaluation: { niveau: 'application', situation: { capacite: 'mesure-lambda', contexte: 'laser-inconnu' } },
      indice: 'λ = i × a / D, tout en mètres, puis conversion en nm.',
      pourquoiFaux: [{ si: { valeur: '2600' }, texte: 'Tu as calculé i × D / a. La longueur d’onde vaut λ = i a / D.' }],
      retourJuste: 'Oui : 1,3 × 10⁻³ × 5 × 10⁻⁴ / 1 = 6,5 × 10⁻⁷ m = 650 nm.',
      retourFaux: 'λ = i a / D = 1,3 × 10⁻³ × 5 × 10⁻⁴ = 6,5 × 10⁻⁷ m = 650 nm.',
    },

    // ─── Variantes ───
    {
      id: 'v-franges',
      accompagnement: { nouveauxCas: ['v-interfrange', 'v-effet-a'] },
      enonce: 'λ = 500 nm. En un point de l’écran, δ = 1250 nm. La frange est :',
      format: { kind: 'choix', choix: ['sombre', 'brillante', 'colorée', 'impossible à dire'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nature-frange', contexte: 'delta-1250' } },
      retourJuste: 'Oui : 1250 / 500 = 2,5.',
      retourFaux: 'δ / λ = 2,5, demi-entier : frange sombre.',
    },
    {
      id: 'v-interfrange',
      accompagnement: { nouveauxCas: ['v-effet-a', 't-interfrange'] },
      enonce: 'λ = 500 nm, D = 1 m, a = 0,5 mm. Interfrange i = ? mm.',
      format: { kind: 'nombre', attendu: '1' },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-interfrange', contexte: '500-1-0.5' } },
      diagnostics: [{ si: { valeur: '1000' }, hypotheses: ['unites'] }],
      retourJuste: 'Oui : 10⁻³ m = 1 mm.',
      retourFaux: 'i = 5 × 10⁻⁷ × 1 / (5 × 10⁻⁴) = 10⁻³ m = 1 mm.',
    },
    {
      id: 'v-effet-a',
      accompagnement: { nouveauxCas: ['v-lambda', 'v-franges'] },
      enonce: 'On éloigne l’écran : D passe de 1 m à 3 m. L’interfrange est multiplié par :',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'effet-parametres', contexte: 'd-x3' } },
      retourJuste: 'Oui : D au numérateur.',
      retourFaux: 'i = λ D / a : D × 3 → i × 3.',
    },
    {
      id: 'v-lambda',
      accompagnement: { nouveauxCas: ['v-franges', 'v-interfrange'] },
      enonce: 'D = 2 m, a = 1 mm, i = 1 mm. Longueur d’onde, en nm ?',
      format: { kind: 'nombre', attendu: '500' },
      evaluation: { niveau: 'application', situation: { capacite: 'mesure-lambda', contexte: 'i-1mm' } },
      retourJuste: 'Oui : 10⁻³ × 10⁻³ / 2 = 5 × 10⁻⁷ m.',
      retourFaux: 'λ = i a / D = 10⁻⁶ / 2 = 5 × 10⁻⁷ m = 500 nm.',
    },

    // ─── Transferts ───
    {
      id: 't-interfrange',
      enonce: 'Un élève éclaire des fentes séparées de 0,2 mm avec un laser vert (λ = 532 nm), écran à 1 m. Interfrange, en mm, à 0,01 près ?',
      format: { kind: 'nombre', attendu: '2.66', tolerance: 0.01 },
      evaluation: { niveau: 'application', situation: { capacite: 'calculer-interfrange', contexte: 'laser-vert' } },
      diagnostics: [{ si: { valeur: '2660' }, hypotheses: ['unites'] }],
      retourJuste: 'Oui : 5,32 × 10⁻⁷ / 2 × 10⁻⁴ = 2,66 × 10⁻³ m.',
      retourFaux: 'i = 5,32 × 10⁻⁷ × 1 / (2 × 10⁻⁴) = 2,66 × 10⁻³ m = 2,66 mm.',
    },
    {
      id: 't-effet-a',
      enonce: 'Pour obtenir des franges plus espacées, plus faciles à mesurer, il faut des fentes :',
      format: { kind: 'choix', choix: ['plus rapprochées', 'plus écartées', 'plus larges', 'peu importe'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'effet-parametres', contexte: 'choix-fentes' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['a-numerateur'] }],
      retourJuste: 'Oui : a plus petit, i plus grand.',
      retourFaux: 'i = λ D / a : pour augmenter i, on diminue a.',
    },

    // ─── Sondes ───
    {
      id: 's-a',
      enonce: 'Si on rapproche les deux fentes, l’interfrange :',
      format: { kind: 'choix', choix: ['augmente', 'diminue'], bonne: 0 },
      sonde: { hypothese: 'a-numerateur', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Il augmente : a est au dénominateur.',
    },
    {
      id: 's-unites',
      enonce: '600 nm, en mètres, cela fait :',
      format: { kind: 'choix', choix: ['6 × 10⁻⁷ m', '600 m'], bonne: 0 },
      sonde: { hypothese: 'unites', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '1 nm = 10⁻⁹ m : 600 nm = 6 × 10⁻⁷ m.',
    },

    // ─── Appui ───
    {
      id: 'r-interfrange',
      appui: 'raisonnement',
      enonce: 'Avant de calculer i = λ D / a, que faut-il faire ?',
      format: { kind: 'choix', choix: ['Mettre λ, D et a en mètres', 'Rien, on garde les unités de l’énoncé', 'Mettre tout en millimètres sauf λ', 'Diviser λ par 2'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['unites'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'λ en nm et a en mm : les unités se mélangent, le résultat est faux d’un facteur 1000 ou plus.' },
        { si: { choix: 2 }, texte: 'λ doit être dans la même unité que les autres longueurs.' },
        { si: { choix: 3 }, texte: 'λ se met telle quelle, en mètres ; on ne la divise pas.' },
      ],
      retourJuste: 'Exact. Pourquoi : la formule mélange trois longueurs, elles doivent avoir la même unité.',
      retourFaux: 'On convertit tout en mètres : λ = 6 × 10⁻⁷ m, D = 2 m, a = 10⁻³ m.',
    },
    {
      id: 'g-conversion',
      appui: 'guidage',
      enonce: 'λ × D = 6 × 10⁻⁷ × 2 = 1,2 × 10⁻⁶. On divise par a = 10⁻³. i = 1,2 × 10^? m. Donne l’exposant.',
      format: { kind: 'nombre', attendu: '-3' },
      pourquoiFaux: [{ si: { valeur: '-9' }, texte: 'Diviser par 10⁻³, c’est multiplier par 10³ : −6 + 3 = −3.' }],
      retourJuste: 'Exact : i = 1,2 × 10⁻³ m = 1,2 mm.',
      retourFaux: '−6 − (−3) = −3 : i = 1,2 × 10⁻³ m = 1,2 mm.',
    },
  ],
};
