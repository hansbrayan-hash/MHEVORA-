import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — La lumière, sous-chapitre « effet photoélectrique ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : λ = c / ν (ondes) et l'énergie cinétique.
 */

export const SEANCE_PHYSIQUE_LUMIERE_PHOTOELECTRIQUE: Seance = {
  id: 'seance-physique-lumiere-photoelectrique',
  titre: 'Le photon et l’effet photoélectrique',
  subjectId: 'physique',
  objectif: 'Calculer l’énergie d’un photon E = h ν = h c / λ, et utiliser le seuil (ν > ν₀) et la relation Ec,max = h ν − W₀ de l’effet photoélectrique.',
  objectifs: [
    'Calculer l’énergie d’un photon E = h ν = h c / λ.',
    'Savoir qu’il existe une fréquence seuil ν₀ = W₀ / h.',
    'Savoir que l’intensité lumineuse ne remplace pas une fréquence suffisante.',
    'Calculer l’énergie cinétique maximale Ec,max = h ν − W₀.',
  ],
  chapterId: 'lumiere',
  notions: ['photoelectrique'],
  competencyId: 'physique.lumiere.photon',
  sousChapitre: 'physique/lumiere/effet-photoelectrique',
  review: 'pending',
  variantes: {
    'q-photon': ['v-photon'],
    'q-seuil': ['v-seuil'],
    'q-intensite': ['v-intensite'],
    'q-ec': ['v-ec'],
  },
  limite: 'Les énergies sont données en électronvolts (1 eV = 1,6 × 10⁻¹⁹ J) pour des calculs simples.',

  deroule: [
    { kind: 'explication', id: 'e-photon' },
    { kind: 'question', id: 'q-photon' },
    { kind: 'explication', id: 'e-effet' },
    { kind: 'question', id: 'q-seuil' },
    { kind: 'question', id: 'q-intensite' },
    { kind: 'question', id: 'q-ec' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-photon',
      titre: 'La lumière en paquets : le photon',
      approches: [
        {
          titre: 'Onde et corpuscule',
          texte: 'Tu as vu que la lumière interfère : c’est une onde, de fréquence ν (« nu ») et de longueur d’onde λ = c / ν (c = 3 × 10⁸ m/s). Mais elle échange aussi son énergie par paquets : les photons.\n\nÉnergie d’un photon :\nE = h × ν = h × c / λ\nh = 6,63 × 10⁻³⁴ J·s (constante de Planck).\n\nOn utilise souvent l’électronvolt : 1 eV = 1,6 × 10⁻¹⁹ J.\n\nPlus la fréquence est grande (λ petite, du rouge vers le violet), plus le photon est énergétique.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Photon de fréquence 5 × 10¹⁴ Hz : E = 6,63 × 10⁻³⁴ × 5 × 10¹⁴ ≈ 3,3 × 10⁻¹⁹ J.\n\nUn photon bleu a plus d’énergie qu’un photon rouge.',
        },
      ],
      exemple: { enonce: 'Photon de ν = 10¹⁵ Hz. Énergie ?', etapes: ['E = h ν = 6,63 × 10⁻³⁴ × 10¹⁵.', 'E = 6,63 × 10⁻¹⁹ J.'] },
    },
    {
      id: 'e-effet',
      titre: 'L’effet photoélectrique',
      approches: [
        {
          titre: 'Un photon arrache un électron',
          texte: 'Tu sais qu’un photon porte E = h ν. Éclairée, une plaque de métal peut émettre des électrons : c’est l’effet photoélectrique. Il faut pour cela que CHAQUE photon ait assez d’énergie pour arracher un électron : E ≥ W₀ (W₀ : travail d’extraction du métal).\n\n• Fréquence seuil : ν₀ = W₀ / h. Si ν < ν₀, AUCUN électron n’est émis, même avec une lumière très intense.\n• Si ν > ν₀, l’énergie en trop devient de l’énergie cinétique :\nEc,max = h ν − W₀.',
        },
        {
          titre: 'Plus simplement',
          texte: 'C’est photon par photon : un photon trop faible ne fait rien, même s’il y en a des milliards.\n\nPhoton de 3 eV sur un métal de W₀ = 2 eV : Ec,max = 3 − 2 = 1 eV.',
        },
      ],
      exemple: { enonce: 'Césium : W₀ = 1,9 eV. Photons de 2,5 eV.', etapes: ['2,5 > 1,9 : émission.', 'Ec,max = 2,5 − 1,9 = 0,6 eV.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'E = h ν = h c / λ ; 1 eV = 1,6 × 10⁻¹⁹ J.\nEffet photoélectrique si h ν ≥ W₀, soit ν ≥ ν₀ = W₀ / h.\nEc,max = h ν − W₀.\nL’intensité augmente le NOMBRE d’électrons (si ν > ν₀), pas leur énergie.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Ec,max ne peut pas être négative : si h ν < W₀, il n’y a simplement pas d’émission.',
        },
      ],
      exemple: { enonce: 'Photon de 1,5 eV, W₀ = 2 eV.', etapes: ['1,5 < 2 : aucune émission.'] },
    },
    {
      id: 'x-intensite',
      titre: 'Plus de lumière ne suffit pas',
      approches: [
        {
          titre: 'Photon par photon',
          texte: 'Chaque électron est arraché par UN photon. Si chaque photon est trop faible (ν < ν₀), en envoyer plus ne change rien : aucun ne peut arracher d’électron. Une lumière rouge très intense peut ne rien faire, alors qu’une faible lumière ultraviolette fonctionne.',
        },
        {
          titre: 'Image',
          texte: 'Mille enfants qui sautent ne franchiront pas un mur trop haut : il faut que chacun saute assez haut.',
        },
      ],
      exemple: { enonce: 'Zinc (seuil dans l’UV) éclairé par une forte lampe rouge.', etapes: ['Photons trop faibles.', 'Aucun électron émis.'] },
    },
    {
      id: 'x-ec',
      titre: 'Ec,max = h ν − W₀',
      approches: [
        {
          titre: 'On retire le coût d’extraction',
          texte: 'L’énergie du photon sert d’abord à arracher l’électron (W₀), le reste devient énergie cinétique. On SOUSTRAIT W₀ : avec un photon de 3 eV et W₀ = 2 eV, Ec,max = 1 eV, et non 5 eV.',
        },
        {
          titre: 'Contrôle',
          texte: 'Ec,max est toujours plus petite que l’énergie du photon.',
        },
      ],
      exemple: { enonce: 'Photon 4 eV, W₀ = 2,3 eV.', etapes: ['Ec,max = 1,7 eV.'] },
    },
  ],

  hypotheses: [
    { id: 'intensite-suffit', erreurId: 'physique.lumiere.intensite-remplace-frequence', libelle: 'tu penses peut-être qu’une lumière plus intense peut compenser une fréquence trop faible', sondes: ['s-intensite'], explication: 'x-intensite', transferts: ['t-intensite'] },
    { id: 'ec-somme', erreurId: 'physique.lumiere.ec-max-somme', libelle: 'tu as peut-être ajouté le travail d’extraction au lieu de le soustraire', sondes: ['s-ec'], explication: 'x-ec', transferts: ['t-ec'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-photon',
      accompagnement: { nouveauxCas: ['v-seuil', 'v-photon'] },
      enonce: 'Un photon a une fréquence ν = 10¹⁵ Hz (h = 6,63 × 10⁻³⁴ J·s). Son énergie vaut E = ? × 10⁻¹⁹ J. Donne le nombre.',
      format: { kind: 'nombre', attendu: '6.63' },
      evaluation: { niveau: 'application', situation: { capacite: 'energie-photon', contexte: '1e15' } },
      indice: 'E = h × ν ; −34 + 15 = −19.',
      retourJuste: 'Oui : 6,63 × 10⁻³⁴ × 10¹⁵ = 6,63 × 10⁻¹⁹ J.',
      retourFaux: 'E = h ν = 6,63 × 10⁻³⁴ × 10¹⁵ = 6,63 × 10⁻¹⁹ J.',
    },
    {
      id: 'q-seuil',
      accompagnement: { nouveauxCas: ['v-intensite', 'v-seuil'] },
      enonce: 'Un métal a un travail d’extraction W₀ = 2 eV. Range chaque photon selon qu’il provoque l’effet photoélectrique ou non.',
      format: {
        kind: 'classement',
        elements: ['Photon de 1,5 eV', 'Photon de 2,5 eV', 'Photon de 3 eV'],
        categories: [{ id: 'oui', label: 'Électron émis' }, { id: 'non', label: 'Aucun électron' }],
        attendu: ['non', 'oui', 'oui'],
      },
      evaluation: { niveau: 'application', situation: { capacite: 'condition-seuil', contexte: 'trois-photons' } },
      pourquoiFaux: [
        { si: { element: 0, categorie: 'oui' }, texte: '1,5 eV < 2 eV : le photon n’a pas assez d’énergie pour arracher un électron.' },
        { si: { element: 1, categorie: 'non' }, texte: '2,5 eV > 2 eV : assez d’énergie, un électron est émis.' },
        { si: { element: 2, categorie: 'non' }, texte: '3 eV > 2 eV : émission.' },
      ],
      retourJuste: 'Oui : il faut E ≥ W₀.',
      retourFaux: 'Émission seulement si l’énergie du photon dépasse W₀ = 2 eV.',
    },
    {
      id: 'q-intensite',
      accompagnement: { nouveauxCas: ['v-ec', 'v-intensite'] },
      enonce: 'Une plaque de zinc n’émet aucun électron sous une lampe rouge. On prend une lampe rouge dix fois plus puissante. Que se passe-t-il ?',
      format: { kind: 'choix', choix: ['Toujours aucun électron', 'Des électrons sont émis', 'Dix fois plus d’électrons', 'La plaque fond'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'role-intensite', contexte: 'zinc-rouge' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['intensite-suffit'] }, { si: { choix: 2 }, hypotheses: ['intensite-suffit'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Chaque photon rouge reste trop faible. Plus de photons faibles ne font pas un photon fort.' },
        { si: { choix: 2 }, texte: 'Dix fois zéro électron, c’est toujours zéro : la fréquence est sous le seuil.' },
        { si: { choix: 3 }, texte: 'On parle d’un éclairage, pas d’un chauffage intense.' },
      ],
      retourJuste: 'Oui : sous le seuil, l’intensité ne change rien.',
      retourFaux: 'Les photons rouges ont ν < ν₀ : même nombreux, aucun n’arrache d’électron.',
    },
    {
      id: 'q-ec',
      accompagnement: { raisonnement: 'r-ec', guidage: ['g-reste'], nouveauxCas: ['v-photon', 'v-ec'] },
      enonce: 'Des photons de 2,5 eV éclairent du césium (W₀ = 1,9 eV). Quelle est l’énergie cinétique maximale des électrons émis, en eV ?',
      format: { kind: 'nombre', attendu: '0.6' },
      evaluation: { niveau: 'application', situation: { capacite: 'ec-max', contexte: 'cesium' } },
      indice: 'Ec,max = h ν − W₀.',
      diagnostics: [{ si: { valeur: '4.4' }, hypotheses: ['ec-somme'] }],
      pourquoiFaux: [{ si: { valeur: '4.4' }, texte: 'Tu as additionné. Le travail d’extraction est « dépensé » : on le soustrait.' }],
      retourJuste: 'Oui : 2,5 − 1,9 = 0,6 eV.',
      retourFaux: 'Ec,max = 2,5 − 1,9 = 0,6 eV.',
    },

    // ─── Variantes ───
    {
      id: 'v-photon',
      accompagnement: { nouveauxCas: ['v-seuil', 'v-intensite'] },
      enonce: 'Un photon a une fréquence de 5 × 10¹⁴ Hz (h = 6,63 × 10⁻³⁴ J·s). E = ? × 10⁻¹⁹ J, à 0,01 près.',
      format: { kind: 'nombre', attendu: '3.32', tolerance: 0.01 },
      evaluation: { niveau: 'application', situation: { capacite: 'energie-photon', contexte: '5e14' } },
      retourJuste: 'Oui : 6,63 × 5 = 33,15, soit 3,32 × 10⁻¹⁹ J.',
      retourFaux: 'E = 6,63 × 10⁻³⁴ × 5 × 10¹⁴ = 33,15 × 10⁻²⁰ ≈ 3,32 × 10⁻¹⁹ J.',
    },
    {
      id: 'v-seuil',
      accompagnement: { nouveauxCas: ['v-intensite', 'v-ec'] },
      enonce: 'Un métal a W₀ = 2,3 eV. Un photon de 2 eV provoque-t-il l’émission d’un électron ?',
      format: { kind: 'choix', choix: ['Non', 'Oui', 'Seulement si la lumière est intense', 'Seulement la nuit'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'condition-seuil', contexte: '2eV' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['intensite-suffit'] }],
      retourJuste: 'Oui : 2 < 2,3.',
      retourFaux: '2 eV < 2,3 eV : pas d’émission, quelle que soit l’intensité.',
    },
    {
      id: 'v-intensite',
      accompagnement: { nouveauxCas: ['v-ec', 't-intensite'] },
      enonce: 'Une cellule émet des électrons sous lumière bleue. On double l’intensité (même couleur). L’énergie cinétique maximale des électrons :',
      format: { kind: 'choix', choix: ['ne change pas (mais il y a plus d’électrons)', 'double', 'est divisée par 2', 'devient nulle'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'role-intensite', contexte: 'bleu-double' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['intensite-suffit'] }],
      retourJuste: 'Oui : Ec,max = h ν − W₀ ne dépend que de ν.',
      retourFaux: 'Même fréquence → même Ec,max. L’intensité change seulement le nombre d’électrons.',
    },
    {
      id: 'v-ec',
      accompagnement: { nouveauxCas: ['v-photon', 'v-seuil'] },
      enonce: 'Photons de 4 eV sur un métal de W₀ = 2,3 eV. Ec,max, en eV ?',
      format: { kind: 'nombre', attendu: '1.7' },
      evaluation: { niveau: 'application', situation: { capacite: 'ec-max', contexte: '4eV' } },
      diagnostics: [{ si: { valeur: '6.3' }, hypotheses: ['ec-somme'] }],
      retourJuste: 'Oui : 4 − 2,3 = 1,7 eV.',
      retourFaux: 'Ec,max = 4 − 2,3 = 1,7 eV.',
    },

    // ─── Transferts ───
    {
      id: 't-intensite',
      enonce: 'Un panneau solaire fonctionne grâce à un effet du même type. Une lumière infrarouge très intense, dont les photons sont sous le seuil, permet-elle de produire du courant ?',
      format: { kind: 'choix', choix: ['Non', 'Oui, grâce à son intensité', 'Oui, la nuit seulement', 'Oui, si on la concentre'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'role-intensite', contexte: 'panneau' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['intensite-suffit'] }, { si: { choix: 3 }, hypotheses: ['intensite-suffit'] }],
      retourJuste: 'Oui : sous le seuil, chaque photon est trop faible.',
      retourFaux: 'Photons sous le seuil : même nombreux ou concentrés, ils ne libèrent pas d’électrons.',
    },
    {
      id: 't-ec',
      enonce: 'Un photon ultraviolet de 5 eV frappe une plaque de zinc (W₀ = 4,3 eV). Ec,max de l’électron émis, en eV ?',
      format: { kind: 'nombre', attendu: '0.7' },
      evaluation: { niveau: 'application', situation: { capacite: 'ec-max', contexte: 'zinc-uv' } },
      diagnostics: [{ si: { valeur: '9.3' }, hypotheses: ['ec-somme'] }],
      retourJuste: 'Oui : 5 − 4,3 = 0,7 eV.',
      retourFaux: 'Ec,max = 5 − 4,3 = 0,7 eV.',
    },

    // ─── Sondes ───
    {
      id: 's-intensite',
      enonce: 'Sous la fréquence seuil, une lumière beaucoup plus intense provoque-t-elle l’effet photoélectrique ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      sonde: { hypothese: 'intensite-suffit', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : jamais sous le seuil.',
      retourFaux: 'Non : chaque photon reste trop faible.',
    },
    {
      id: 's-ec',
      enonce: 'L’énergie cinétique maximale vaut :',
      format: { kind: 'choix', choix: ['h ν − W₀', 'h ν + W₀'], bonne: 0 },
      sonde: { hypothese: 'ec-somme', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Ec,max = h ν − W₀.',
    },

    // ─── Appui ───
    {
      id: 'r-ec',
      appui: 'raisonnement',
      enonce: 'Le photon apporte 2,5 eV. À quoi sert d’abord cette énergie ?',
      format: { kind: 'choix', choix: ['À arracher l’électron (W₀), le reste devient cinétique', 'Entièrement à faire bouger l’électron', 'À chauffer le métal uniquement', 'À créer un nouveau photon'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['ec-somme'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’électron est retenu dans le métal : il faut d’abord payer W₀ pour l’en sortir.' },
        { si: { choix: 2 }, texte: 'Dans l’effet photoélectrique, l’énergie sert à libérer l’électron et à le faire bouger.' },
        { si: { choix: 3 }, texte: 'Le photon est absorbé ; il ne se recrée pas.' },
      ],
      retourJuste: 'Exact. Pourquoi : on « paie » W₀, puis il reste h ν − W₀ en énergie cinétique.',
      retourFaux: 'D’abord W₀ pour extraire l’électron ; le reste, h ν − W₀, devient énergie cinétique.',
    },
    {
      id: 'g-reste',
      appui: 'guidage',
      enonce: 'Le photon apporte 2,5 eV et l’extraction coûte 1,9 eV. Combien reste-t-il, en eV ?',
      format: { kind: 'nombre', attendu: '0.6' },
      diagnostics: [{ si: { valeur: '4.4' }, hypotheses: ['ec-somme'] }],
      pourquoiFaux: [{ si: { valeur: '4.4' }, texte: 'Ce qui est dépensé se retire : 2,5 − 1,9.' }],
      retourJuste: 'Exact : 0,6 eV, c’est Ec,max.',
      retourFaux: '2,5 − 1,9 = 0,6 eV : c’est Ec,max.',
    },
  ],
};
