import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonPhysiqueLumiere: Lesson = {
  id: 'physique-lumiere',
  subjectId: 'physique',
  chapterId: 'lumiere',
  notionIds: ['young', 'photoelectrique', 'niveaux-energie'],
  chapter: 'Nature ondulatoire et corpusculaire de la lumière',
  notion: 'Interférences lumineuses (fentes d’Young, interfrange), effet photoélectrique, photon, niveaux d’énergie de l’atome d’hydrogène, spectres',
  title: 'La lumière : onde et corpuscule',
  minutes: 50,
  review: 'pending',
  objectives: [
    'calculer l’interfrange dans l’expérience des fentes d’Young',
    'calculer l’énergie d’un photon',
    'interpréter l’effet photoélectrique avec le modèle du photon',
    'relier les raies d’un spectre aux niveaux d’énergie de l’atome d’hydrogène',
  ],
  blocks: [
    { type: 'section', title: 'Aspect ondulatoire : les interférences' },
    { type: 'text', text: 'Deux fentes fines, distantes de a et éclairées par une même source monochromatique, se comportent comme deux sources cohérentes. Sur un écran placé à la distance D, on observe des franges alternativement brillantes et sombres, régulièrement espacées.' },
    { type: 'formula', formula: 'i = λ·D / a', caption: 'Interfrange : distance entre deux franges brillantes consécutives' },
    { type: 'property', kind: 'propriete', title: 'Position des franges', text: 'Pour un point d’abscisse x sur l’écran, la différence de marche vaut δ = a·x/D. La frange est brillante si δ = k·λ et sombre si δ = (2k + 1)·λ/2.' },
    {
      type: 'example', title: 'Fentes d’Young', statement: 'λ = 600 nm, a = 0,50 mm, D = 2,0 m. Calcule l’interfrange.',
      steps: ['i = 600 × 10⁻⁹ × 2,0 / (0,50 × 10⁻³).', 'i = 1,2 × 10⁻⁶ / 5,0 × 10⁻⁴.'],
      result: 'i = 2,4 × 10⁻³ m = 2,4 mm.',
    },
    { type: 'note', kind: 'remarque', text: 'Les interférences ne s’expliquent que si la lumière est une onde. Le domaine visible va d’environ 400 nm (violet) à 800 nm (rouge).' },

    { type: 'section', title: 'Aspect corpusculaire : le photon' },
    { type: 'definition', term: 'Photon', text: 'La lumière est aussi formée de grains d’énergie, les photons, de masse nulle, qui se déplacent à la vitesse c.' },
    { type: 'formula', formula: 'E = h·ν = h·c / λ      h = 6,63 × 10⁻³⁴ J·s', caption: 'Énergie d’un photon (1 eV = 1,60 × 10⁻¹⁹ J)' },
    { type: 'note', kind: 'astuce', text: 'Raccourci utile : E (en eV) ≈ 1 240 / λ (en nm).' },
    { type: 'definition', term: 'Effet photoélectrique', text: 'Un métal éclairé peut émettre des électrons. Cela ne se produit que si la fréquence de la lumière dépasse une fréquence seuil ν₀, quelle que soit l’intensité lumineuse : un photon arrache un électron s’il apporte au moins le travail d’extraction W₀ = h·ν₀.' },
    { type: 'formula', formula: 'Ec,max = h·ν − W₀      λ₀ = h·c / W₀', caption: 'Énergie cinétique maximale des électrons émis et longueur d’onde seuil' },
    {
      type: 'example', title: 'Cellule au césium', statement: 'Le travail d’extraction du césium vaut 1,9 eV. On l’éclaire à 400 nm. Y a-t-il émission ? Calcule l’énergie cinétique maximale des électrons et la longueur d’onde seuil.',
      steps: ['E = 1 240 / 400 = 3,1 eV, supérieure à 1,9 eV : il y a émission.', 'Ec,max = 3,1 − 1,9 = 1,2 eV.', 'λ₀ = 1 240 / 1,9.'],
      result: 'Ec,max = 1,2 eV ; λ₀ ≈ 650 nm : il n’y a pas d’émission au-delà de cette longueur d’onde.',
    },

    { type: 'section', title: 'Niveaux d’énergie et spectres' },
    { type: 'property', kind: 'propriete', title: 'Atome d’hydrogène', text: 'Son énergie est quantifiée : elle ne prend que les valeurs', formula: 'Eₙ = −13,6 / n²  (en eV), n entier ≥ 1' },
    { type: 'text', text: 'n = 1 est l’état fondamental ; E = 0 correspond à l’atome ionisé. Lorsque l’atome passe d’un niveau p à un niveau n plus bas, il émet un photon d’énergie Eₚ − Eₙ = h·c/λ. Il peut absorber un photon seulement si son énergie correspond exactement à un écart entre deux niveaux.' },
    {
      type: 'example', title: 'Raie rouge de l’hydrogène', statement: 'Calcule la longueur d’onde émise lors de la transition du niveau 3 au niveau 2.',
      steps: ['E₃ − E₂ = 13,6 × (1/4 − 1/9) = 13,6 × 5/36 ≈ 1,89 eV.', 'λ = 1 240 / 1,89.'],
      result: 'λ ≈ 656 nm : la raie rouge du spectre de l’hydrogène.',
    },
    { type: 'note', kind: 'remarque', text: 'Un spectre de raies est la signature d’un élément chimique : on identifie ainsi la composition des étoiles.' },

    {
      type: 'summary', items: [
        'Interférences : i = λD/a, preuve du caractère ondulatoire.',
        'Photon : E = hν = hc/λ ; E (eV) ≈ 1 240/λ (nm).',
        'Effet photoélectrique : Ec,max = hν − W₀, seulement si ν > ν₀.',
        'Hydrogène : Eₙ = −13,6/n² eV ; une transition émet un photon d’énergie Eₚ − Eₙ.',
      ],
    },
  ],
};
