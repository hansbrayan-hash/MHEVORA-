import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonPhysiqueNucleaire: Lesson = {
  id: 'physique-nucleaire',
  subjectId: 'physique',
  chapterId: 'nucleaire',
  notionIds: ['radioactivite', 'energie-liaison'],
  chapter: 'Transformations nucléaires',
  notion: 'Stabilité du noyau, radioactivités α, β⁻, β⁺, γ, loi de décroissance, demi-vie, datation, défaut de masse, énergie de liaison, fission, fusion, radioprotection',
  title: 'Transformations nucléaires',
  minutes: 50,
  review: 'pending',
  objectives: [
    'écrire l’équation d’une désintégration en appliquant les lois de conservation',
    'utiliser la loi de décroissance radioactive et la demi-vie',
    'dater un échantillon',
    'calculer un défaut de masse, une énergie de liaison et l’énergie libérée par une réaction',
    'connaître les règles de radioprotection',
  ],
  blocks: [
    { type: 'section', title: 'Le noyau et les désintégrations' },
    { type: 'definition', term: 'Noyau atomique', text: 'Un noyau contient Z protons et A − Z neutrons (A nucléons). Des isotopes ont le même Z mais des A différents. On note le nombre de masse A en haut et le numéro atomique Z en bas, par exemple ²³⁵₉₂U.' },
    { type: 'property', kind: 'loi', title: 'Lois de conservation (lois de Soddy)', text: 'Au cours d’une réaction nucléaire, il y a conservation du nombre de nucléons A et de la charge électrique Z.' },
    {
      type: 'list', items: [
        'Radioactivité α : émission d’un noyau d’hélium ⁴₂He. Exemple : ²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He.',
        'Radioactivité β⁻ : émission d’un électron ⁰₋₁e (un neutron devient proton). Exemple : ⁶⁰₂₇Co → ⁶⁰₂₈Ni + ⁰₋₁e.',
        'Radioactivité β⁺ : émission d’un positon ⁰₁e (un proton devient neutron).',
        'Émission γ : le noyau fils, formé dans un état excité, libère un photon très énergétique.',
      ],
    },

    { type: 'section', title: 'Loi de décroissance radioactive' },
    { type: 'formula', formula: 'N(t) = N₀·e^(−λt)      A(t) = λ·N(t) = A₀·e^(−λt)', caption: 'Nombre de noyaux restants et activité (en becquerels, Bq) ; λ est la constante radioactive' },
    { type: 'formula', formula: 't½ = ln 2 / λ', caption: 'Demi-vie : durée au bout de laquelle la moitié des noyaux se sont désintégrés' },
    { type: 'note', kind: 'astuce', text: 'Après n demi-vies, il reste N₀/2ⁿ noyaux : 1/2 après une demi-vie, 1/4 après deux, 1/8 après trois.' },
    {
      type: 'example', title: 'Datation au carbone 14', statement: 'Un morceau de bois ancien a une activité en carbone 14 égale au quart de celle d’un bois récent. La demi-vie du carbone 14 est 5 730 ans. Quel est son âge ?',
      steps: ['A/A₀ = 1/4 = (1/2)², donc deux demi-vies se sont écoulées.', 't = 2 × 5 730.'],
      result: 't ≈ 11 460 ans.',
    },

    { type: 'section', title: 'Énergie de liaison' },
    { type: 'definition', term: 'Défaut de masse', text: 'La masse d’un noyau est inférieure à la somme des masses de ses nucléons séparés : Δm = Z·m_p + (A − Z)·m_n − m_noyau.' },
    { type: 'formula', formula: 'E_ℓ = Δm·c²      1 u ↔ 931,5 MeV', caption: 'Énergie de liaison (relation d’Einstein)' },
    { type: 'property', kind: 'propriete', title: 'Stabilité', text: 'Plus l’énergie de liaison par nucléon E_ℓ/A est grande, plus le noyau est stable. Elle est maximale (environ 8,8 MeV) vers le fer 56.' },
    {
      type: 'example', title: 'Noyau d’hélium 4', statement: 'm_p = 1,00728 u, m_n = 1,00866 u, m(⁴₂He) = 4,00151 u. Calcule l’énergie de liaison par nucléon.',
      steps: ['Δm = 2 × 1,00728 + 2 × 1,00866 − 4,00151 = 0,03037 u.', 'E_ℓ = 0,03037 × 931,5 ≈ 28,3 MeV.', 'E_ℓ / A = 28,3 / 4.'],
      result: 'Environ 7,1 MeV par nucléon.',
    },

    { type: 'section', title: 'Fission, fusion et radioprotection' },
    { type: 'list', items: ['Fission : un noyau lourd (uranium 235), frappé par un neutron, se scinde en deux noyaux plus légers et libère des neutrons : réaction en chaîne utilisée dans les centrales nucléaires.', 'Fusion : deux noyaux légers (isotopes de l’hydrogène) s’unissent pour former un noyau plus lourd : c’est la source d’énergie du Soleil.', 'Dans les deux cas, la masse des produits est inférieure à celle des réactifs : l’énergie libérée vaut |Δm|·c².'] },
    { type: 'note', kind: 'attention', text: 'Radioprotection : s’éloigner de la source, limiter la durée d’exposition, interposer des écrans (papier contre α, aluminium contre β, plomb ou béton épais contre γ).' },

    {
      type: 'summary', items: [
        'Conservation de A et de Z dans toute réaction nucléaire.',
        'N(t) = N₀e^(−λt) ; t½ = ln 2/λ ; A = λN.',
        'Défaut de masse Δm ; E_ℓ = Δm·c² ; 1 u ↔ 931,5 MeV.',
        'Fission et fusion libèrent de l’énergie car la masse diminue.',
        'Radioprotection : distance, durée, écrans.',
      ],
    },
  ],
};
