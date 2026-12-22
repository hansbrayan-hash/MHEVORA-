import type { Seance } from '@/tutor/types';
import type { Figure } from '@/math/figure';

/**
 * SÉANCE M-E — Terminale C, Barycentres, sous-chapitre « Lignes de niveau » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : objet géométrique. Ligne de niveau ; MA² + MB² = 2MI² + AB²/2 (cercle de centre I, point ou
 * vide) ; MA² − MB² = 2→IM·→AB (droite perpendiculaire à (AB)) ; →MA·→MB = MI² − AB²/4 (cercle de centre I) ;
 * MA/MB = k (médiatrice si k = 1, cercle sinon).
 * Erreurs suivies : nature de l'ensemble confondue (droite ↔ cercle) ; rayon pris égal à MI² au lieu de MI.
 * Vérifications : src/tutor/barycentres.test.ts (identités vérifiées sur des points tirés au hasard, rayons et
 * distances recalculés).
 */

const r = String.raw;

const FL: Figure = {
  description: 'Repère orthonormé. A(−2 ; 0) et B(2 ; 0), donc AB = 4, et I(0 ; 0) milieu de [AB]. Le cercle de centre I et de rayon 3 est l’ensemble des points M tels que MA² + MB² = 26. La droite d’équation x = 1, perpendiculaire à (AB), est l’ensemble des points M tels que MA² − MB² = 8.',
  cadre: { x: [-4, 4], y: [-3.6, 3.6] },
  orthonorme: true,
  elements: [
    { k: 'cercle', centre: [0, 0], rayon: 3, ton: 'principal' },
    { k: 'droite', par: [1, 0], vers: [1, 1], ton: 'accent' },
    { k: 'segment', de: [-2, 0], a: [2, 0], ton: 'gris' },
    { k: 'point', en: [-2, 0], nom: 'A' },
    { k: 'point', en: [2, 0], nom: 'B' },
    { k: 'point', en: [0, 0], nom: 'I' },
  ],
};

export const SEANCE_MATHS_BARYCENTRES_LIGNES_NIVEAU: Seance = {
  id: 'seance-maths-barycentres-lignes-niveau',
  titre: 'Les lignes de niveau',
  subjectId: 'maths',
  objectif: 'Déterminer et caractériser les lignes de niveau usuelles.',
  chapterId: 'barycentres',
  notions: ['barycentre'],
  competencyId: 'maths.barycentre.reduction',
  sousChapitre: 'maths/barycentres/lignes-niveau',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-natures': ['v-natures'],
    'q-rapport': ['v-rapport'],
    'q-vide': ['v-vide'],
    'q-pb-rayon': ['v-pb-rayon'],
    'q-pb-scalaire': ['v-pb-scalaire'],
    'q-pb-droite': ['v-pb-droite'],
    'q-pb-nature': ['v-pb-nature'],
  },
  limite: 'Le tracé de l’ensemble se fait sur papier : ici on vérifie la nature, le centre, le rayon ou la position.',

  deroule: [
    { kind: 'explication', id: 'e-definition' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'question', id: 'q-natures' },
    { kind: 'question', id: 'q-rapport' },
    { kind: 'question', id: 'q-vide' },
    { kind: 'explication', id: 'e-methode' },
    { kind: 'question', id: 'q-pb-rayon' },
    { kind: 'question', id: 'q-pb-scalaire' },
    { kind: 'question', id: 'q-pb-droite' },
    { kind: 'question', id: 'q-pb-nature' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-l', titre: 'Le segment [AB]', texte: 'AB = 4 et I est le milieu de [AB].' },
    { id: 'c-m', titre: 'Un autre segment', texte: 'AB = 6 et I est le milieu de [AB].' },
  ],

  explications: [
    {
      id: 'e-definition',
      titre: 'Les quatre lignes de niveau usuelles',
      approches: [
        {
          titre: 'La définition',
          texte: 'La ligne de niveau k d’une fonction f est l’ensemble des points M tels que f(M) = k.\n\nOn réduit d’abord l’expression avec le milieu I de [AB] : la nature de l’ensemble apparaît.',
          figure: FL,
        },
        {
          titre: 'Les résultats',
          texte: r`$MA^{2} + MB^{2} = 2MI^{2} + \frac{AB^{2}}{2}$ : cercle de centre I, point ou vide.` + '\n' + r`$MA^{2} - MB^{2} = 2\vec{IM} \cdot \vec{AB}$ : droite perpendiculaire à (AB).` + '\n' + r`$\vec{MA} \cdot \vec{MB} = MI^{2} - \frac{AB^{2}}{4}$ : cercle de centre I, point ou vide.` + '\n' + 'MA/MB = k : médiatrice si k = 1, cercle sinon.',
        },
      ],
      exemple: { enonce: 'AB = 4 : MA² + MB² = 26.', etapes: ['2MI² + 8 = 26.', 'MI² = 9, donc MI = 3.', 'Cercle de centre I, de rayon 3.'] },
    },
    {
      id: 'e-methode',
      titre: 'La méthode',
      approches: [
        {
          titre: 'Les cercles',
          texte: 'On isole MI² = c. Si c > 0 : cercle de centre I et de rayon √c. Si c = 0 : le point I. Si c < 0 : ensemble vide.\n\nLe rayon est la RACINE de c.',
        },
        {
          titre: 'La droite',
          texte: r`$MA^{2} - MB^{2} = k$ donne $\vec{IM} \cdot \vec{AB} = \frac{k}{2}$. Si H est le projeté de M sur (AB), IH × AB = k/2 : H est fixe, et l’ensemble est la perpendiculaire à (AB) en H.`,
        },
      ],
      exemple: { enonce: 'AB = 4 : MA² − MB² = 8.', etapes: ['IH × 4 = 4, donc IH = 1.', 'Droite perpendiculaire à (AB), à 1 de I, du côté de B.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Natures',
          texte: 'Somme de carrés, produit scalaire $\\vec{MA}$·$\\vec{MB}$, rapport k ≠ 1 : des cercles. Différence de carrés : une droite perpendiculaire à (AB). Rapport 1 : la médiatrice.',
        },
        {
          titre: 'Calculs',
          texte: 'Isoler MI² = c, puis rayon √c (ou point, ou vide). Pour la droite, IH = k / (2AB).',
        },
      ],
      exemple: { enonce: 'AB = 6 : $\\vec{MA}$·$\\vec{MB}$ = 27.', etapes: ['MI² − 9 = 27, MI² = 36.', 'Cercle de centre I, de rayon 6.'] },
    },
    {
      id: 'x-nature',
      titre: 'Différence de carrés : une droite',
      approches: [
        {
          titre: 'Pourquoi',
          texte: r`$MA^{2} - MB^{2} = (\vec{MA} - \vec{MB}) \cdot (\vec{MA} + \vec{MB})$` + '\n' + r`$= \vec{BA} \cdot 2\vec{MI}$.` + '\n\n' + 'Les termes en MI² se sont annulés : il ne reste qu’un produit scalaire avec un vecteur fixe, donc une droite perpendiculaire à (AB).',
        },
        {
          titre: 'Repère',
          texte: 'Somme de carrés (coefficients de somme non nulle) : cercle. Différence MA² − MB² : droite. MA = MB : médiatrice, qui est une droite.',
        },
      ],
      exemple: { enonce: 'MA² − MB² = 0.', etapes: ['MA = MB.', 'La médiatrice de [AB] : une droite.'] },
    },
    {
      id: 'x-racine',
      titre: 'Le rayon est MI, pas MI²',
      approches: [
        {
          titre: 'Le piège',
          texte: 'De 2MI² + 8 = 26, on tire MI² = 9. Le rayon est MI = 3, pas 9.',
        },
        {
          titre: 'Le contrôle',
          texte: 'Remplacer : un point à 3 de I donne 2 × 9 + 8 = 26. Avec un rayon 9, on obtiendrait 2 × 81 + 8.',
        },
      ],
      exemple: { enonce: 'MI² = 49.', etapes: ['MI = 7.', 'Cercle de rayon 7.'] },
    },
  ],

  hypotheses: [
    { id: 'nature', erreurId: 'maths.barycentres.ligne-niveau-nature', libelle: 'tu as peut-être confondu la droite et le cercle selon la forme de l’expression', sondes: ['s-nature'], explication: 'x-nature', transferts: ['t-nature'] },
    { id: 'racine', erreurId: 'maths.barycentres.rayon-sans-racine', libelle: 'tu as peut-être pris MI² pour le rayon au lieu de MI', sondes: ['s-racine'], explication: 'x-racine', transferts: ['t-racine'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-natures', 'v-definition'] },
      enonce: 'La ligne de niveau k d’une fonction f qui à un point M associe un nombre est :',
      format: { kind: 'choix', choix: ['l’ensemble des points M tels que f(M) = k', 'le point où f vaut k', 'la valeur maximale de f', 'la droite d’équation y = k'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'general' } },
      retourJuste: 'Oui.',
      retourFaux: 'C’est un ensemble de points : tous les M pour lesquels f(M) = k.',
    },
    {
      id: 'q-natures',
      accompagnement: { nouveauxCas: ['v-definition', 'v-natures'] },
      enonce: 'A et B sont distincts. L’ensemble des points M tels que MA² − MB² = k est :',
      format: { kind: 'choix', choix: ['une droite perpendiculaire à (AB)', 'un cercle de centre I, milieu de [AB]', 'la droite (AB)', 'un cercle de diamètre [AB]'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'nature', contexte: 'difference' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nature'] }, { si: { choix: 3 }, hypotheses: ['nature'] }],
      retourJuste: 'Oui.',
      retourFaux: r`$MA^{2} - MB^{2} = 2\vec{IM} \cdot \vec{AB}$ : une droite perpendiculaire à (AB).`,
    },
    {
      id: 'q-rapport',
      accompagnement: { nouveauxCas: ['v-vide', 'v-rapport'] },
      enonce: 'L’ensemble des points M tels que MA / MB = 1 est :',
      format: { kind: 'choix', choix: ['la médiatrice de [AB]', 'un cercle de centre I', 'le segment [AB]', 'le point I'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'rapport', contexte: 'un' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nature'] }],
      retourJuste: 'Oui : MA = MB.',
      retourFaux: 'MA / MB = 1 signifie MA = MB : les points équidistants de A et B forment la médiatrice.',
    },
    {
      id: 'q-vide',
      accompagnement: { nouveauxCas: ['v-rapport', 'v-vide'] },
      enonce: 'AB = 4 et I est le milieu de [AB]. L’ensemble des points M tels que MA² + MB² = 4 est :',
      format: { kind: 'choix', choix: ['l’ensemble vide', 'le cercle de centre I de rayon 2', 'le point I', 'la médiatrice de [AB]'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'cas', contexte: 'vide' } },
      retourJuste: 'Oui : MI² = −2 est impossible.',
      retourFaux: '2MI² + 8 = 4 donne MI² = −2 : aucun point.',
    },
    {
      id: 'q-pb-rayon',
      contexte: 'c-l',
      accompagnement: { nouveauxCas: ['v-pb-droite', 'v-pb-rayon'] },
      enonce: 'L’ensemble des points M tels que MA² + MB² = 26 est un cercle de centre I. Quel est son rayon ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'rayon-somme', contexte: 'l' } },
      diagnostics: [{ si: { valeur: '9' }, hypotheses: ['racine'] }],
      retourJuste: 'Oui.',
      retourFaux: '2MI² + 8 = 26, MI² = 9, rayon MI = 3.',
    },
    {
      id: 'q-pb-scalaire',
      contexte: 'c-l',
      accompagnement: { nouveauxCas: ['v-pb-droite', 'v-pb-scalaire'] },
      enonce: r`L’ensemble des points M tels que $\vec{MA} \cdot \vec{MB} = 12$ est un cercle de centre I. Quel est son rayon ?`,
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'application', situation: { capacite: 'rayon-scalaire', contexte: 'l' } },
      diagnostics: [{ si: { valeur: '16' }, hypotheses: ['racine'] }],
      retourJuste: 'Oui.',
      retourFaux: 'MI² − 4 = 12, MI² = 16, rayon 4.',
    },
    {
      id: 'q-pb-droite',
      contexte: 'c-l',
      accompagnement: { nouveauxCas: ['v-pb-rayon', 'v-pb-droite'] },
      enonce: 'L’ensemble des points M tels que MA² − MB² = 16 est une droite perpendiculaire à (AB) en un point H. Que vaut IH ?',
      format: { kind: 'nombre', attendu: '2' },
      evaluation: { niveau: 'application', situation: { capacite: 'droite', contexte: 'l' } },
      retourJuste: 'Oui : H est du côté de B.',
      retourFaux: r`$2\vec{IM} \cdot \vec{AB} = 16$, donc IH × 4 = 8 et IH = 2.`,
    },
    {
      id: 'q-pb-nature',
      contexte: 'c-l',
      accompagnement: { nouveauxCas: ['v-pb-rayon', 'v-pb-nature'] },
      enonce: 'L’ensemble des points M tels que MA² − MB² = 6 est :',
      format: { kind: 'choix', choix: ['une droite perpendiculaire à (AB)', 'un cercle de centre I', 'un cercle de centre A', 'l’ensemble vide'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nature-calcul', contexte: 'l' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nature'] }],
      retourJuste: 'Oui : IH = 6 / 8 = 3/4.',
      retourFaux: 'Différence de carrés : droite perpendiculaire à (AB), avec IH = 6 / (2 × 4).',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-natures', 't-nature'] },
      enonce: 'La ligne de niveau 5 de la fonction M ↦ MA est :',
      format: { kind: 'choix', choix: ['le cercle de centre A et de rayon 5', 'le point A', 'une droite passant par A', 'le disque de centre A et de rayon 5'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition', contexte: 'distance' } },
      retourJuste: 'Oui : les points à 5 de A.',
      retourFaux: 'MA = 5 : les points à distance 5 de A, c’est-à-dire un cercle.',
    },
    {
      id: 'v-natures',
      accompagnement: { nouveauxCas: ['v-definition', 't-racine'] },
      enonce: r`A et B sont distincts. L’ensemble des points M tels que $\vec{MA} \cdot \vec{MB} = k$ est, lorsqu’il contient plusieurs points :`,
      format: { kind: 'choix', choix: ['un cercle de centre I, milieu de [AB]', 'une droite perpendiculaire à (AB)', 'la droite (AB)', 'la médiatrice de [AB]'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'nature', contexte: 'produit-scalaire' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nature'] }],
      retourJuste: 'Oui.',
      retourFaux: r`$\vec{MA} \cdot \vec{MB} = MI^{2} - \frac{AB^{2}}{4}$ : un cercle de centre I.`,
    },
    {
      id: 'v-rapport',
      accompagnement: { nouveauxCas: ['v-vide', 't-nature'] },
      enonce: 'L’ensemble des points M tels que MA / MB = 2 est :',
      format: { kind: 'choix', choix: ['un cercle', 'la médiatrice de [AB]', 'une droite perpendiculaire à (AB)', 'le segment [AB]'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'rapport', contexte: 'deux' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nature'] }, { si: { choix: 2 }, hypotheses: ['nature'] }],
      retourJuste: 'Oui : un cercle dont un diamètre joint deux barycentres de A et B.',
      retourFaux: 'Pour k ≠ 1, l’ensemble MA / MB = k est un cercle ; la médiatrice correspond seulement à k = 1.',
    },
    {
      id: 'v-vide',
      accompagnement: { nouveauxCas: ['v-rapport', 't-racine'] },
      enonce: r`AB = 4 et I est le milieu de [AB]. L’ensemble des points M tels que $\vec{MA} \cdot \vec{MB} = -4$ est :`,
      format: { kind: 'choix', choix: ['le point I', 'l’ensemble vide', 'le cercle de centre I de rayon 2', 'la médiatrice de [AB]'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'cas', contexte: 'point' } },
      retourJuste: 'Oui : MI² = 0.',
      retourFaux: 'MI² − 4 = −4 donne MI² = 0 : seul le point I convient.',
    },
    {
      id: 'v-pb-rayon',
      contexte: 'c-m',
      accompagnement: { nouveauxCas: ['v-pb-droite', 't-racine'] },
      enonce: 'L’ensemble des points M tels que MA² + MB² = 68 est un cercle de centre I. Quel est son rayon ?',
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'rayon-somme', contexte: 'm' } },
      diagnostics: [{ si: { valeur: '25' }, hypotheses: ['racine'] }],
      retourJuste: 'Oui.',
      retourFaux: '2MI² + 18 = 68, MI² = 25, rayon 5.',
    },
    {
      id: 'v-pb-scalaire',
      contexte: 'c-m',
      accompagnement: { nouveauxCas: ['v-pb-droite', 't-nature'] },
      enonce: r`L’ensemble des points M tels que $\vec{MA} \cdot \vec{MB} = 27$ est un cercle de centre I. Quel est son rayon ?`,
      format: { kind: 'nombre', attendu: '6' },
      evaluation: { niveau: 'application', situation: { capacite: 'rayon-scalaire', contexte: 'm' } },
      diagnostics: [{ si: { valeur: '36' }, hypotheses: ['racine'] }],
      retourJuste: 'Oui.',
      retourFaux: 'MI² − 9 = 27, MI² = 36, rayon 6.',
    },
    {
      id: 'v-pb-droite',
      contexte: 'c-m',
      accompagnement: { nouveauxCas: ['v-pb-rayon', 't-nature'] },
      enonce: 'L’ensemble des points M tels que MA² − MB² = 36 est une droite perpendiculaire à (AB) en un point H. Que vaut IH ?',
      format: { kind: 'nombre', attendu: '3' },
      evaluation: { niveau: 'application', situation: { capacite: 'droite', contexte: 'm' } },
      retourJuste: 'Oui : H est en B.',
      retourFaux: 'IH × 6 = 18, donc IH = 3 : la droite passe par B.',
    },
    {
      id: 'v-pb-nature',
      contexte: 'c-m',
      accompagnement: { nouveauxCas: ['v-pb-rayon', 't-racine'] },
      enonce: 'L’ensemble des points M tels que MA² + MB² = 50 est :',
      format: { kind: 'choix', choix: ['un cercle de centre I', 'une droite perpendiculaire à (AB)', 'la médiatrice de [AB]', 'l’ensemble vide'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nature-calcul', contexte: 'm' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nature'] }],
      retourJuste: 'Oui : MI² = 16, rayon 4.',
      retourFaux: 'Somme de carrés : 2MI² + 18 = 50, MI² = 16 : cercle de centre I et de rayon 4.',
    },

    // ─── Transferts ───
    {
      id: 't-nature',
      enonce: 'L’ensemble des points M tels que MA² − MB² = 0 est :',
      format: { kind: 'choix', choix: ['la médiatrice de [AB]', 'le cercle de diamètre [AB]'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'nature', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['nature'] }],
      retourJuste: 'Oui : MA = MB.',
      retourFaux: 'MA² = MB² donne MA = MB : la médiatrice, une droite.',
    },
    {
      id: 't-racine',
      enonce: 'Un calcul aboutit à MI² = 49. L’ensemble est le cercle de centre I et de rayon :',
      format: { kind: 'choix', choix: ['7', '49'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'rayon-somme', contexte: 'transfert' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['racine'] }],
      retourJuste: 'Oui.',
      retourFaux: 'MI = √49 = 7.',
    },

    // ─── Sondes ───
    {
      id: 's-nature',
      enonce: r`Pour un vecteur fixe non nul $\vec{u}$ et un point fixe I, l’ensemble des points M tels que $\vec{IM} \cdot \vec{u} = c$ est :`,
      format: { kind: 'choix', choix: [r`une droite perpendiculaire à $\vec{u}$`, 'un cercle de centre I'], bonne: 0 },
      sonde: { hypothese: 'nature', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Un produit scalaire avec un vecteur fixe définit une droite perpendiculaire à ce vecteur.',
    },
    {
      id: 's-racine',
      enonce: 'MI² = 16 signifie :',
      format: { kind: 'choix', choix: ['MI = 4', 'MI = 16'], bonne: 0 },
      sonde: { hypothese: 'racine', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Une distance est positive : MI = √16 = 4.',
    },
  ],
};
