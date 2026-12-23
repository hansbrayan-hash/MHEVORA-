import type { Seance } from '@/tutor/types';

/**
 * SÉANCE PHYSIQUE — Nucléaire, sous-chapitre « défaut de masse, énergie de liaison ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : la composition du noyau (Z protons, A − Z neutrons).
 */

export const SEANCE_PHYSIQUE_NUCLEAIRE_ENERGIE_LIAISON: Seance = {
  id: 'seance-physique-nucleaire-energie-liaison',
  titre: 'Défaut de masse et énergie de liaison',
  subjectId: 'physique',
  objectif: 'Calculer un défaut de masse Δm = Z m_p + (A − Z) m_n − m_noyau, l’énergie de liaison E_ℓ = Δm c² (1 u ↔ 931,5 MeV) et comparer la stabilité par E_ℓ / A.',
  objectifs: [
    'Savoir que la masse d’un noyau est inférieure à celle de ses nucléons séparés.',
    'Calculer le défaut de masse Δm.',
    'Calculer l’énergie de liaison E_ℓ = Δm c², avec 1 u ↔ 931,5 MeV.',
    'Comparer la stabilité de deux noyaux par E_ℓ / A.',
  ],
  chapterId: 'nucleaire',
  notions: ['energie-liaison'],
  competencyId: 'physique.nucleaire.bilan',
  sousChapitre: 'physique/nucleaire/defaut-masse-energie-liaison',
  review: 'pending',
  variantes: {
    'q-signe': ['v-signe'],
    'q-energie': ['v-energie'],
    'q-par-nucleon': ['v-par-nucleon'],
    'q-stabilite': ['v-stabilite'],
  },
  limite: 'Les masses sont données en unité de masse atomique u ; les calculs en joules (c² en m²/s²) se font sur papier.',

  deroule: [
    { kind: 'explication', id: 'e-defaut' },
    { kind: 'question', id: 'q-signe' },
    { kind: 'question', id: 'q-energie' },
    { kind: 'explication', id: 'e-stabilite' },
    { kind: 'question', id: 'q-par-nucleon' },
    { kind: 'question', id: 'q-stabilite' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-defaut',
      titre: 'Le noyau pèse moins que ses morceaux',
      approches: [
        {
          titre: 'Défaut de masse et relation d’Einstein',
          texte: 'Tu sais qu’un noyau contient Z protons et A − Z neutrons. Surprise : la masse du noyau est PLUS PETITE que la somme des masses de ses nucléons séparés. La différence est le défaut de masse :\nΔm = Z × m_p + (A − Z) × m_n − m_noyau  (toujours positif)\n\nCette masse « manquante » correspond à l’énergie de liaison, l’énergie qu’il faudrait fournir pour séparer tous les nucléons :\nE_ℓ = Δm × c²\n\nEn pratique : 1 u (unité de masse atomique) correspond à 931,5 MeV.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Si Δm = 0,03 u, alors E_ℓ = 0,03 × 931,5 ≈ 27,9 MeV.\n\nOn retire la masse du noyau à la masse des nucléons, pas l’inverse.',
        },
      ],
      exemple: { enonce: 'Hélium 4 : m_p = 1,00728 u, m_n = 1,00866 u, m(⁴₂He) = 4,00151 u.', etapes: ['Δm = 2 × 1,00728 + 2 × 1,00866 − 4,00151 = 0,03037 u.', 'E_ℓ = 0,03037 × 931,5 ≈ 28,3 MeV.'] },
    },
    {
      id: 'e-stabilite',
      titre: 'Comparer la stabilité',
      approches: [
        {
          titre: 'L’énergie de liaison par nucléon',
          texte: 'Tu sais calculer E_ℓ. Pour comparer deux noyaux de tailles différentes, on utilise l’énergie de liaison PAR NUCLÉON :\nE_ℓ / A\n\nPlus E_ℓ / A est grande, plus le noyau est STABLE (ses nucléons sont plus fortement liés). Elle est maximale (environ 8,8 MeV) vers le fer 56.\n\nAttention : un gros noyau a souvent une grande E_ℓ totale, mais cela ne veut pas dire qu’il est plus stable.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Hélium 4 : 28,3 / 4 ≈ 7,1 MeV par nucléon.\nUranium 235 : 1784 / 235 ≈ 7,6 MeV.\nFer 56 : 492 / 56 ≈ 8,8 MeV : le plus stable des trois.',
        },
      ],
      exemple: { enonce: 'E_ℓ = 160 MeV pour A = 20.', etapes: ['E_ℓ / A = 160 / 20 = 8 MeV par nucléon.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Δm = Z m_p + (A − Z) m_n − m_noyau > 0.\nE_ℓ = Δm c² ; 1 u ↔ 931,5 MeV.\nStabilité : on compare E_ℓ / A (pas E_ℓ).\nMaximum vers le fer 56.',
        },
        {
          titre: 'Se vérifier',
          texte: 'E_ℓ / A est de l’ordre de 7 à 9 MeV pour la plupart des noyaux.',
        },
      ],
      exemple: { enonce: 'Δm = 0,1 u.', etapes: ['E_ℓ = 93,15 MeV.'] },
    },
    {
      id: 'x-signe',
      titre: 'Nucléons séparés moins noyau',
      approches: [
        {
          titre: 'Le défaut de masse est positif',
          texte: 'Les nucléons séparés pèsent PLUS que le noyau. On calcule donc : (masse des nucléons) − (masse du noyau). Si tu trouves un nombre négatif, tu as soustrait dans le mauvais sens.',
        },
        {
          titre: 'Repère',
          texte: '« Défaut » = ce qui manque au noyau par rapport à ses morceaux.',
        },
      ],
      exemple: { enonce: 'Nucléons : 4,03188 u ; noyau : 4,00151 u.', etapes: ['Δm = 0,03037 u (positif).'] },
    },
    {
      id: 'x-par-nucleon',
      titre: 'Diviser par A pour comparer',
      approches: [
        {
          titre: 'Total ou par nucléon',
          texte: 'L’uranium a une énergie de liaison totale énorme (environ 1784 MeV) simplement parce qu’il a beaucoup de nucléons. Pour juger la stabilité, on divise par A : c’est la « solidité » de chaque lien, qui compte.',
        },
        {
          titre: 'Image',
          texte: 'Une grande équipe gagne plus d’argent au total, mais ce qui compte pour chacun, c’est le salaire par personne.',
        },
      ],
      exemple: { enonce: 'U 235 : 1784 MeV ; Fe 56 : 492 MeV.', etapes: ['Par nucléon : 7,6 contre 8,8.', 'Le fer est plus stable.'] },
    },
  ],

  hypotheses: [
    { id: 'signe-defaut', erreurId: 'physique.nucleaire.defaut-masse-signe', libelle: 'tu as peut-être soustrait dans le mauvais sens (noyau moins nucléons)', sondes: ['s-signe'], explication: 'x-signe', transferts: ['t-signe'] },
    { id: 'total-stabilite', erreurId: 'physique.nucleaire.stabilite-energie-totale', libelle: 'tu as peut-être comparé les énergies de liaison totales au lieu des énergies par nucléon', sondes: ['s-par-nucleon'], explication: 'x-par-nucleon', transferts: ['t-stabilite'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-signe',
      accompagnement: { nouveauxCas: ['v-energie', 'v-signe'] },
      enonce: 'Pour l’hélium 4, la masse des 4 nucléons séparés vaut 4,03188 u et la masse du noyau 4,00151 u. Quel est le défaut de masse, en u ?',
      format: { kind: 'nombre', attendu: '0.03037' },
      evaluation: { niveau: 'application', situation: { capacite: 'defaut-masse', contexte: 'helium' } },
      indice: 'Δm = masse des nucléons − masse du noyau.',
      diagnostics: [{ si: { valeur: '-0.03037' }, hypotheses: ['signe-defaut'] }],
      pourquoiFaux: [{ si: { valeur: '-0.03037' }, texte: 'Le noyau pèse MOINS que ses nucléons : Δm = nucléons − noyau, positif.' }],
      retourJuste: 'Oui : 4,03188 − 4,00151 = 0,03037 u.',
      retourFaux: 'Δm = 4,03188 − 4,00151 = 0,03037 u.',
    },
    {
      id: 'q-energie',
      accompagnement: { raisonnement: 'r-energie', guidage: ['g-conversion'], nouveauxCas: ['v-par-nucleon', 'v-energie'] },
      enonce: 'Un noyau a un défaut de masse Δm = 0,1 u. Sachant que 1 u correspond à 931,5 MeV, quelle est son énergie de liaison, en MeV, à 0,01 près ?',
      format: { kind: 'nombre', attendu: '93.15', tolerance: 0.01 },
      evaluation: { niveau: 'application', situation: { capacite: 'energie-liaison', contexte: 'delta-0.1' } },
      indice: 'E_ℓ = Δm × 931,5.',
      pourquoiFaux: [{ si: { valeur: '9315' }, texte: '0,1 × 931,5 = 93,15, pas 9315 : vérifie la virgule.' }],
      retourJuste: 'Oui : 0,1 × 931,5 = 93,15 MeV.',
      retourFaux: 'E_ℓ = 0,1 × 931,5 = 93,15 MeV.',
    },
    {
      id: 'q-par-nucleon',
      accompagnement: { nouveauxCas: ['v-stabilite', 'v-par-nucleon'] },
      enonce: 'Le noyau d’hélium 4 a une énergie de liaison de 28,4 MeV. Quelle est son énergie de liaison par nucléon, en MeV ?',
      format: { kind: 'nombre', attendu: '7.1' },
      evaluation: { niveau: 'application', situation: { capacite: 'energie-par-nucleon', contexte: 'helium' } },
      pourquoiFaux: [
        { si: { valeur: '14.2' }, texte: 'Tu as divisé par Z = 2. On divise par A = 4 nucléons.' },
        { si: { valeur: '113.6' }, texte: 'On divise par A, on ne multiplie pas.' },
      ],
      retourJuste: 'Oui : 28,4 / 4 = 7,1 MeV.',
      retourFaux: 'E_ℓ / A = 28,4 / 4 = 7,1 MeV par nucléon.',
    },
    {
      id: 'q-stabilite',
      accompagnement: { nouveauxCas: ['v-signe', 'v-stabilite'] },
      enonce: 'Uranium 235 : E_ℓ = 1784 MeV. Fer 56 : E_ℓ = 492 MeV. Lequel est le plus stable ?',
      format: { kind: 'choix', choix: ['Le fer 56 (environ 8,8 MeV par nucléon contre 7,6)', 'L’uranium 235, car son E_ℓ est plus grande', 'Ils sont aussi stables', 'On ne peut pas comparer'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'comparer-stabilite', contexte: 'u-fe' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['total-stabilite'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’uranium a plus de nucléons, donc une E_ℓ totale plus grande. On compare E_ℓ / A : 7,6 pour U, 8,8 pour Fe.' },
        { si: { choix: 2 }, texte: 'Leurs énergies par nucléon sont différentes : 7,6 et 8,8 MeV.' },
        { si: { choix: 3 }, texte: 'On peut comparer : on divise chaque E_ℓ par A.' },
      ],
      retourJuste: 'Oui : on compare E_ℓ / A.',
      retourFaux: 'E_ℓ / A : 1784 / 235 ≈ 7,6 ; 492 / 56 ≈ 8,8. Le fer est plus stable.',
    },

    // ─── Variantes ───
    {
      id: 'v-signe',
      accompagnement: { nouveauxCas: ['v-energie', 't-signe'] },
      enonce: 'Deutérium : masse du proton + masse du neutron = 2,01594 u ; masse du noyau = 2,01355 u. Défaut de masse, en u ?',
      format: { kind: 'nombre', attendu: '0.00239' },
      evaluation: { niveau: 'application', situation: { capacite: 'defaut-masse', contexte: 'deuterium' } },
      diagnostics: [{ si: { valeur: '-0.00239' }, hypotheses: ['signe-defaut'] }],
      retourJuste: 'Oui : 2,01594 − 2,01355 = 0,00239 u.',
      retourFaux: 'Δm = 2,01594 − 2,01355 = 0,00239 u.',
    },
    {
      id: 'v-energie',
      accompagnement: { nouveauxCas: ['v-par-nucleon', 'v-stabilite'] },
      enonce: 'Δm = 0,2 u (1 u ↔ 931,5 MeV). Énergie de liaison, en MeV, à 0,1 près ?',
      format: { kind: 'nombre', attendu: '186.3', tolerance: 0.1 },
      evaluation: { niveau: 'application', situation: { capacite: 'energie-liaison', contexte: 'delta-0.2' } },
      retourJuste: 'Oui : 0,2 × 931,5 = 186,3 MeV.',
      retourFaux: 'E_ℓ = 0,2 × 931,5 = 186,3 MeV.',
    },
    {
      id: 'v-par-nucleon',
      accompagnement: { nouveauxCas: ['v-stabilite', 'v-signe'] },
      enonce: 'Un noyau de A = 20 a une énergie de liaison de 160 MeV. Énergie par nucléon, en MeV ?',
      format: { kind: 'nombre', attendu: '8' },
      evaluation: { niveau: 'application', situation: { capacite: 'energie-par-nucleon', contexte: 'a20' } },
      retourJuste: 'Oui : 160 / 20 = 8 MeV.',
      retourFaux: '160 / 20 = 8 MeV par nucléon.',
    },
    {
      id: 'v-stabilite',
      accompagnement: { nouveauxCas: ['v-signe', 'v-energie'] },
      enonce: 'Noyau X : E_ℓ = 200 MeV, A = 25. Noyau Y : E_ℓ = 300 MeV, A = 40. Lequel est le plus stable ?',
      format: { kind: 'choix', choix: ['X (8 MeV par nucléon contre 7,5)', 'Y, car son E_ℓ est plus grande', 'Ils sont aussi stables', 'Impossible à dire'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'comparer-stabilite', contexte: 'x-y' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['total-stabilite'] }],
      retourJuste: 'Oui.',
      retourFaux: '200 / 25 = 8 ; 300 / 40 = 7,5 : X est plus stable.',
    },

    // ─── Transferts ───
    {
      id: 't-signe',
      enonce: 'Un élève trouve Δm = −0,0304 u pour l’hélium 4. Quelle est son erreur ?',
      format: { kind: 'choix', choix: ['Il a calculé masse du noyau − masse des nucléons', 'Il a oublié les électrons', 'Il a pris A au lieu de Z', 'Aucune, Δm est toujours négatif'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'defaut-masse', contexte: 'erreur-eleve' } },
      diagnostics: [{ si: { choix: 3 }, hypotheses: ['signe-defaut'] }],
      retourJuste: 'Oui : Δm est toujours positif.',
      retourFaux: 'Δm = nucléons − noyau > 0 ; il a inversé la soustraction.',
    },
    {
      id: 't-stabilite',
      enonce: 'Pourquoi les noyaux proches du fer 56 ne libèrent-ils d’énergie ni par fission ni par fusion ?',
      format: { kind: 'choix', choix: ['Ils ont la plus grande énergie de liaison par nucléon', 'Ils ont la plus grande énergie de liaison totale', 'Ils n’ont pas de neutrons', 'Ils sont radioactifs'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'comparer-stabilite', contexte: 'fer' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['total-stabilite'] }],
      retourJuste: 'Oui : ils sont déjà les plus stables.',
      retourFaux: 'C’est l’énergie PAR NUCLÉON qui est maximale vers le fer : ils sont les plus stables.',
    },

    // ─── Sondes ───
    {
      id: 's-signe',
      enonce: 'La masse d’un noyau est :',
      format: { kind: 'choix', choix: ['inférieure à celle de ses nucléons séparés', 'supérieure à celle de ses nucléons séparés'], bonne: 0 },
      sonde: { hypothese: 'signe-defaut', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Inférieure : c’est le défaut de masse.',
    },
    {
      id: 's-par-nucleon',
      enonce: 'Pour comparer la stabilité de deux noyaux, on compare :',
      format: { kind: 'choix', choix: ['E_ℓ / A', 'E_ℓ'], bonne: 0 },
      sonde: { hypothese: 'total-stabilite', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'L’énergie de liaison par nucléon, E_ℓ / A.',
    },

    // ─── Appui ───
    {
      id: 'r-energie',
      appui: 'raisonnement',
      enonce: 'Δm est en unités de masse atomique (u). Comment obtenir directement E_ℓ en MeV ?',
      format: { kind: 'choix', choix: ['Multiplier Δm (en u) par 931,5', 'Diviser Δm par 931,5', 'Multiplier Δm par 3 × 10⁸', 'Ajouter 931,5 à Δm'], bonne: 0 },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '1 u vaut 931,5 MeV : 0,1 u vaut 0,1 × 931,5.' },
        { si: { choix: 2 }, texte: 'E = m c² fait intervenir c², et avec Δm en u il faudrait d’abord le convertir en kg.' },
        { si: { choix: 3 }, texte: 'On convertit par multiplication, pas par addition.' },
      ],
      retourJuste: 'Exact. Pourquoi : 1 u correspond à 931,5 MeV, c’est une simple proportionnalité.',
      retourFaux: '1 u ↔ 931,5 MeV : E_ℓ = Δm × 931,5.',
    },
    {
      id: 'g-conversion',
      appui: 'guidage',
      enonce: '1 u ↔ 931,5 MeV. Donc 0,1 u ↔ ? MeV.',
      format: { kind: 'nombre', attendu: '93.15' },
      pourquoiFaux: [{ si: { valeur: '9315' }, texte: '0,1 × 931,5 : on divise 931,5 par 10.' }],
      retourJuste: 'Exact : 93,15 MeV.',
      retourFaux: '931,5 / 10 = 93,15 MeV.',
    },
  ],
};
