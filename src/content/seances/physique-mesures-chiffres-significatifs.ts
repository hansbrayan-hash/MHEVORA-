import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Mesures et incertitudes, sous-chapitre « chiffres significatifs ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Les réponses écrites comme 1,48 sont comparées comme des nombres : la séance demande donc le nombre de chiffres, ou
 * un choix entre écritures, quand c'est l'écriture elle-même qui est évaluée.
 */

export const SEANCE_PHYSIQUE_MESURES_CHIFFRES_SIGNIFICATIFS: Seance = {
  id: 'seance-physique-mesures-chiffres-significatifs',
  titre: 'Les chiffres significatifs',
  subjectId: 'physique',
  objectif: 'Compter les chiffres significatifs d’une valeur, arrondir un résultat en accord avec son incertitude et garder la bonne précision dans un calcul.',
  objectifs: [
    'Compter les chiffres significatifs d’une valeur.',
    'Arrondir un résultat à la position du dernier chiffre de son incertitude.',
    'Donner le bon nombre de chiffres significatifs au résultat d’un calcul.',
  ],
  chapterId: 'mesures',
  notions: ['incertitudes'],
  competencyId: 'physique.mesures.resultat',
  sousChapitre: 'physique/mesures/chiffres-significatifs',
  review: 'pending',
  variantes: {
    'q-compter': ['v-compter'],
    'q-zero-final': ['v-zero-final'],
    'q-arrondir': ['v-arrondir'],
    'q-calcul': ['v-calcul'],
  },
  limite: 'La séance évalue le compte des chiffres et le choix de l’écriture ; la rédaction complète d’un résultat se fait sur la copie.',

  deroule: [
    { kind: 'explication', id: 'e-compter' },
    { kind: 'question', id: 'q-compter' },
    { kind: 'question', id: 'q-zero-final' },
    { kind: 'explication', id: 'e-arrondir' },
    { kind: 'question', id: 'q-arrondir' },
    { kind: 'question', id: 'q-calcul' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-compter',
      titre: 'Quels chiffres comptent ?',
      approches: [
        {
          titre: 'Ce qu’un chiffre raconte',
          texte: 'Tu sais qu’une mesure a une incertitude. Les chiffres qu’on écrit doivent dire jusqu’où la mesure est sûre : ce sont les chiffres significatifs.\n\nRègle : on compte à partir du PREMIER chiffre non nul, en lisant de gauche à droite, jusqu’au dernier chiffre écrit.\n• Les zéros à GAUCHE ne comptent pas : ils servent seulement à placer la virgule. 0,0350 → on commence au 3.\n• Les zéros à DROITE comptent : 0,0350 a trois chiffres significatifs (3, 5 et 0).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Barre les zéros du début. Compte tout le reste.\n\n0,0350 → 350 → 3 chiffres. 2,40 → 3 chiffres. 0,007 → 1 chiffre.',
        },
      ],
      exemple: { enonce: 'Combien de chiffres significatifs dans 0,0204 ?', etapes: ['On barre les zéros du début : 0,0 → il reste 204.', 'Le zéro entre 2 et 4 compte (il est après le premier chiffre non nul).', 'Réponse : 3 chiffres significatifs.'] },
    },
    {
      id: 'e-arrondir',
      titre: 'Arrondir un résultat',
      approches: [
        {
          titre: 'Deux règles',
          texte: 'Tu sais écrire un résultat (valeur ± U). Il reste à choisir combien de chiffres garder.\n\n1. L’incertitude U se garde avec 1 ou 2 chiffres significatifs, arrondie par excès (vers le haut).\n2. Le dernier chiffre de la valeur est à la MÊME position que le dernier chiffre de U.\n\nExemple : valeur calculée 1,4836 s et U = 0,02 s. U s’arrête aux centièmes, donc la valeur aussi : T = (1,48 ± 0,02) s.',
        },
        {
          titre: 'Dans un calcul',
          texte: 'Quand on multiplie ou divise des données, le résultat garde autant de chiffres significatifs que la donnée qui en a le MOINS.\n\n2,5 × 3,14159 = 7,853… → 2,5 n’a que 2 chiffres → on écrit 7,9.',
        },
      ],
      exemple: { enonce: 'Valeur calculée 9,8127 m/s², U = 0,05 m/s². Écris le résultat.', etapes: ['U s’arrête aux centièmes.', 'On arrondit la valeur aux centièmes : 9,81.', 'g = (9,81 ± 0,05) m/s².'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les trois règles',
          texte: 'Compter : à partir du premier chiffre non nul ; zéros du début exclus, zéros de fin inclus.\n\nRésultat : même position finale que l’incertitude (1 ou 2 chiffres pour U).\n\nCalcul (× ou ÷) : autant de chiffres que la donnée la moins précise.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Écrire trop de chiffres, c’est prétendre une précision qu’on n’a pas. 7,853981 pour un calcul avec 2,5, c’est mentir sur la mesure.',
        },
      ],
      exemple: { enonce: 'Combien de chiffres pour 4,0 × 1,23 ?', etapes: ['4,0 a 2 chiffres, 1,23 en a 3.', '4,0 × 1,23 = 4,92 → on garde 2 chiffres : 4,9.'] },
    },
    {
      id: 'x-zeros',
      titre: 'Les zéros du début ne comptent pas',
      approches: [
        {
          titre: 'Ils placent la virgule',
          texte: '0,0350 m = 3,50 cm : en changeant d’unité, les zéros du début disparaissent, mais la précision ne change pas. Ils ne sont donc pas significatifs : 0,0350 a 3 chiffres significatifs, pas 5.',
        },
        {
          titre: 'Méthode',
          texte: 'Cherche le premier chiffre différent de 0, et compte à partir de lui.',
        },
      ],
      exemple: { enonce: '0,00072', etapes: ['Premier chiffre non nul : 7.', 'Il reste 72 : 2 chiffres significatifs.'] },
    },
    {
      id: 'x-position',
      titre: 'Arrondir à la position de l’incertitude',
      approches: [
        {
          titre: 'Pas plus précis que U',
          texte: 'Si U = 0,02 (centièmes), écrire 1,4836 laisse croire qu’on connaît les dix-millièmes. Or on se trompe déjà de 0,02 ! On s’arrête aux centièmes : 1,48.',
        },
        {
          titre: 'Repère',
          texte: 'Aligne les dernières décimales : la valeur et l’incertitude finissent au même rang.',
        },
      ],
      exemple: { enonce: 'Valeur 25,437, U = 0,3.', etapes: ['U finit aux dixièmes.', 'Valeur : 25,4. Résultat (25,4 ± 0,3).'] },
    },
  ],

  hypotheses: [
    { id: 'zeros-gauche', erreurId: 'physique.mesures.zeros-gauche-significatifs', libelle: 'tu as peut-être compté les zéros du début comme des chiffres significatifs', sondes: ['s-zeros'], explication: 'x-zeros', transferts: ['t-compter'] },
    { id: 'trop-de-chiffres', erreurId: 'physique.mesures.resultat-plus-precis-que-incertitude', libelle: 'tu as peut-être gardé plus de chiffres que ne le permet l’incertitude', sondes: ['s-position'], explication: 'x-position', transferts: ['t-arrondir'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-compter',
      accompagnement: { raisonnement: 'r-compter', guidage: ['g-premier-chiffre'], nouveauxCas: ['v-arrondir', 'v-compter'] },
      enonce: 'Combien de chiffres significatifs compte la valeur 0,0350 m ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'compter-chiffres', contexte: 'zeros-gauche-droite' } },
      diagnostics: [{ si: { valeur: '5' }, hypotheses: ['zeros-gauche'] }, { si: { valeur: '4' }, hypotheses: ['zeros-gauche'] }],
      pourquoiFaux: [
        { si: { valeur: '5' }, texte: 'Tu as compté tous les chiffres. Les zéros du début (0,0) ne servent qu’à placer la virgule : ils ne comptent pas.' },
        { si: { valeur: '2' }, texte: 'Tu as oublié le zéro final : écrit après le 5, il dit qu’on connaît aussi ce rang. Il compte.' },
      ],
      retourJuste: 'Oui : on commence au 3 ; 3, 5 et le 0 final : 3 chiffres.',
      retourFaux: 'On barre les zéros du début : il reste 350, donc 3 chiffres significatifs (le zéro final compte).',
    },
    {
      id: 'q-zero-final',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-zero-final'] },
      enonce: 'Deux élèves écrivent la même longueur : 2,4 m et 2,40 m. Que dit le second de plus ?',
      format: { kind: 'choix', choix: ['Qu’il connaît aussi les centièmes : sa mesure est plus précise', 'Rien : c’est la même valeur', 'Que la longueur est plus grande', 'Qu’il s’est trompé : le zéro est inutile'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sens-du-zero-final', contexte: 'longueur' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Même valeur pour un mathématicien, oui. Mais en physique, le zéro final annonce une précision au centième.' },
        { si: { choix: 2 }, texte: '2,40 et 2,4 sont égaux en valeur : seule la précision annoncée change.' },
        { si: { choix: 3 }, texte: 'Un zéro écrit à droite est significatif : il donne une information sur la précision.' },
      ],
      retourJuste: 'Oui : 2,40 (3 chiffres) annonce une précision au centième.',
      retourFaux: '2,40 a 3 chiffres significatifs, 2,4 en a 2 : le zéro final dit « je connais aussi les centièmes ».',
    },
    {
      id: 'q-arrondir',
      accompagnement: { nouveauxCas: ['v-zero-final', 'v-arrondir'] },
      enonce: 'Le calcul donne T = 1,4836 s et l’incertitude élargie vaut U = 0,02 s. Quelle écriture est correcte ?',
      format: { kind: 'choix', choix: ['T = (1,48 ± 0,02) s', 'T = (1,4836 ± 0,02) s', 'T = (1,5 ± 0,02) s', 'T = (1,483 ± 0,02) s'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'arrondir-resultat', contexte: 'periode' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['trop-de-chiffres'] }, { si: { choix: 3 }, hypotheses: ['trop-de-chiffres'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu gardes les dix-millièmes alors qu’on se trompe déjà de 0,02 : ces chiffres ne veulent rien dire.' },
        { si: { choix: 2 }, texte: 'Tu as trop arrondi : U finit aux centièmes, la valeur doit donc finir aux centièmes aussi.' },
        { si: { choix: 3 }, texte: 'Encore un chiffre de trop : la valeur et U doivent finir au même rang (les centièmes).' },
      ],
      retourJuste: 'Oui : U finit aux centièmes, la valeur aussi.',
      retourFaux: 'U = 0,02 finit aux centièmes : on arrondit 1,4836 aux centièmes, soit 1,48. T = (1,48 ± 0,02) s.',
    },
    {
      id: 'q-calcul',
      accompagnement: { nouveauxCas: ['v-compter', 'v-calcul'] },
      enonce: 'Une vitesse vaut v = 2,5 m/s (2 chiffres significatifs) et une durée t = 3,14 s (3 chiffres). On calcule d = v × t. Combien de chiffres significatifs faut-il garder pour d ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'chiffres-calcul', contexte: 'produit' } },
      indice: 'Le résultat n’est pas plus précis que la donnée la MOINS précise.',
      pourquoiFaux: [
        { si: { valeur: '3' }, texte: 'On ne prend pas la donnée la plus précise : le résultat est limité par la moins précise, 2,5.' },
        { si: { valeur: '5' }, texte: 'La calculatrice affiche 7,85 : ces chiffres ne sont pas tous sûrs. On garde autant de chiffres que la donnée la moins précise.' },
      ],
      retourJuste: 'Oui : 2,5 n’a que 2 chiffres, donc d ≈ 7,9 m.',
      retourFaux: 'La donnée la moins précise (2,5) a 2 chiffres : d = 7,85 → 7,9 m (2 chiffres).',
    },

    // ─── Variantes ───
    {
      id: 'v-compter',
      accompagnement: { nouveauxCas: ['v-arrondir', 't-compter'] },
      enonce: 'Combien de chiffres significatifs compte 0,00480 kg ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'compter-chiffres', contexte: 'masse' } },
      diagnostics: [{ si: { valeur: '6' }, hypotheses: ['zeros-gauche'] }],
      retourJuste: 'Oui : 4, 8 et 0 : 3 chiffres.',
      retourFaux: 'Les zéros du début ne comptent pas : il reste 480, soit 3 chiffres significatifs.',
    },
    {
      id: 'v-zero-final',
      accompagnement: { nouveauxCas: ['v-calcul', 'v-compter'] },
      enonce: 'Laquelle de ces écritures annonce la mesure la plus précise ?',
      format: { kind: 'choix', choix: ['5,000 V', '5,0 V', '5 V', '5,00 V'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'sens-du-zero-final', contexte: 'tension' } },
      retourJuste: 'Oui : 5,000 V annonce une précision au millième.',
      retourFaux: '5,000 V a 4 chiffres significatifs : c’est la précision la plus fine (au millième de volt).',
    },
    {
      id: 'v-arrondir',
      accompagnement: { nouveauxCas: ['v-zero-final', 't-arrondir'] },
      enonce: 'Le calcul donne m = 25,437 g et U = 0,3 g. Quelle écriture est correcte ?',
      format: { kind: 'choix', choix: ['m = (25,4 ± 0,3) g', 'm = (25,437 ± 0,3) g', 'm = (25 ± 0,3) g', 'm = (25,44 ± 0,3) g'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'arrondir-resultat', contexte: 'masse' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['trop-de-chiffres'] }, { si: { choix: 3 }, hypotheses: ['trop-de-chiffres'] }],
      retourJuste: 'Oui : U finit aux dixièmes.',
      retourFaux: 'U = 0,3 finit aux dixièmes : m = (25,4 ± 0,3) g.',
    },
    {
      id: 'v-calcul',
      accompagnement: { nouveauxCas: ['v-compter', 'v-arrondir'] },
      enonce: 'On calcule une masse volumique ρ = m / V avec m = 12,35 g (4 chiffres) et V = 4,1 cm³ (2 chiffres). Combien de chiffres significatifs pour ρ ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'chiffres-calcul', contexte: 'quotient' } },
      retourJuste: 'Oui : V n’a que 2 chiffres, ρ ≈ 3,0 g/cm³.',
      retourFaux: 'La donnée la moins précise (4,1) a 2 chiffres : ρ = 3,012… → 3,0 g/cm³.',
    },

    // ─── Transferts ───
    {
      id: 't-compter',
      enonce: 'Combien de chiffres significatifs compte 0,0072 A ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'compter-chiffres', contexte: 'intensite' } },
      diagnostics: [{ si: { valeur: '5' }, hypotheses: ['zeros-gauche'] }, { si: { valeur: '4' }, hypotheses: ['zeros-gauche'] }],
      retourJuste: 'Oui : 7 et 2.',
      retourFaux: 'On commence au 7 : 7 et 2, soit 2 chiffres significatifs.',
    },
    {
      id: 't-arrondir',
      enonce: 'Le calcul donne c = 342,68 m/s et U = 4 m/s. Quelle écriture est correcte ?',
      format: { kind: 'choix', choix: ['c = (343 ± 4) m/s', 'c = (342,68 ± 4) m/s', 'c = (340 ± 4) m/s', 'c = (342,7 ± 4) m/s'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'arrondir-resultat', contexte: 'son' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['trop-de-chiffres'] }, { si: { choix: 3 }, hypotheses: ['trop-de-chiffres'] }],
      retourJuste: 'Oui : U finit aux unités, on arrondit 342,68 à 343.',
      retourFaux: 'U = 4 finit aux unités : 342,68 s’arrondit à 343. c = (343 ± 4) m/s.',
    },

    // ─── Sondes ───
    {
      id: 's-zeros',
      enonce: 'Dans 0,035, les deux zéros du début sont-ils significatifs ?',
      format: { kind: 'choix', choix: ['Non : ils placent seulement la virgule', 'Oui : tous les chiffres comptent'], bonne: 0 },
      sonde: { hypothese: 'zeros-gauche', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : 0,035 m = 3,5 cm, les zéros disparaissent.',
      retourFaux: 'Non : 0,035 m = 3,5 cm. Les zéros du début ne servent qu’à placer la virgule.',
    },
    {
      id: 's-position',
      enonce: 'Si U = 0,02, la valeur doit s’arrêter :',
      format: { kind: 'choix', choix: ['aux centièmes', 'aux dix-millièmes, pour être précis'], bonne: 0 },
      sonde: { hypothese: 'trop-de-chiffres', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : au même rang que U.',
      retourFaux: 'Au même rang que U : les centièmes. Plus de chiffres n’aurait pas de sens.',
    },

    // ─── Appui ───
    {
      id: 'r-compter',
      appui: 'raisonnement',
      enonce: 'Pour compter les chiffres significatifs de 0,0350, par où commence-t-on ?',
      format: { kind: 'choix', choix: ['Au premier chiffre différent de 0 (le 3)', 'Au tout premier chiffre (le 0)', 'À la virgule', 'Au dernier chiffre (le 0 final)'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['zeros-gauche'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Les zéros du début ne disent rien sur la précision : ils disparaissent si on écrit 3,50 cm.' },
        { si: { choix: 2 }, texte: 'La virgule n’est pas un chiffre ; et les zéros qui la suivent ne comptent pas encore.' },
        { si: { choix: 3 }, texte: 'On lit de gauche à droite, en partant du premier chiffre non nul.' },
      ],
      retourJuste: 'Exact. Pourquoi : 0,0350 m = 3,50 cm ; les zéros du début ne font que placer la virgule.',
      retourFaux: 'On part du premier chiffre non nul, le 3 : les zéros du début ne font que placer la virgule.',
    },
    {
      id: 'g-premier-chiffre',
      appui: 'guidage',
      enonce: 'À partir du 3, il reste les chiffres 3, 5 et 0. Combien sont-ils ?',
      format: { kind: 'nombre', attendu: '3' },
      pourquoiFaux: [{ si: { valeur: '2' }, texte: 'Le 0 final compte : écrit après le 5, il annonce un rang connu.' }],
      retourJuste: 'Exact : 3 chiffres significatifs (le 0 final compte).',
      retourFaux: '3, 5 et 0 : trois chiffres. Le 0 final compte.',
    },
  ],
};
