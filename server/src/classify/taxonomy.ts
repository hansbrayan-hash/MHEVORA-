/**
 * Référentiel du secondaire général camerounais (francophone).
 * Les listes de chapitres sont INDICATIVES : elles servent à repérer des notions dans un texte.
 * Elles seront remplacées par les programmes officiels APC une fois ceux-ci collectés et validés.
 */
export const CLASSES = ['6e', '5e', '4e', '3e', '2nde', '1ere', 'Tle'] as const;
export type ClassLevel = (typeof CLASSES)[number];
export const CLASS_LABEL: Record<ClassLevel, string> = { '6e': 'Sixième', '5e': 'Cinquième', '4e': 'Quatrième', '3e': 'Troisième', '2nde': 'Seconde', '1ere': 'Première', Tle: 'Terminale' };

export const SERIES = ['A', 'C', 'D', 'E', 'TI'] as const;
export type Series = (typeof SERIES)[number];

export const SUBJECTS = {
  mathematiques: { label: 'Mathématiques', patterns: [/math[ée]matiques?/i, /\bmaths?\b/i] },
  physique: { label: 'Physique', patterns: [/\bphysiques?\b/i, /\bPCT\b/, /sciences physiques/i] },
  chimie: { label: 'Chimie', patterns: [/\bchimie\b/i] },
  svt: { label: 'SVT (SVTEEHB)', patterns: [/\bSVT(EEHB)?\b/i, /sciences de la vie/i, /biologie/i] },
  informatique: { label: 'Informatique', patterns: [/informatique/i] },
  'langue-francaise': { label: 'Langue française', patterns: [/\bfran[çc]ais\b/i, /\blangue fran[çc]aise\b/i] },
  litterature: { label: 'Littérature', patterns: [/\blitt[ée]rature\b/i, /\blitt[ée]raire\b/i] },
  anglais: { label: 'Anglais', patterns: [/\banglais\b/i, /\benglish\b/i] },
  philosophie: { label: 'Philosophie', patterns: [/philosophie/i, /\bphilo\b/i] },
  histoire: { label: 'Histoire', patterns: [/\bhistoire\b/i] },
  geographie: { label: 'Géographie', patterns: [/g[ée]ographie/i] },
  ecm: { label: 'Éducation à la citoyenneté', patterns: [/\bECM\b/i, /citoyennet[ée]/i] },
} as const;
export type SubjectId = keyof typeof SUBJECTS;

export const DOC_TYPES = {
  programme_officiel: 'Programme officiel',
  progression: 'Progression pédagogique',
  cours: 'Cours / fascicule',
  fiche_td: 'Fiche de travaux dirigés',
  epreuve_sequence: 'Épreuve de séquence',
  composition_trimestrielle: 'Composition périodique (trimestrielle)',
  examen_blanc: 'Examen blanc',
  epreuve_zero: 'Épreuve zéro',
  epreuve_officielle: 'Épreuve d’examen officiel',
  corrige: 'Corrigé (document séparé)',
  autre: 'Autre',
} as const;
export type DocType = keyof typeof DOC_TYPES;

export const EXAMS = { bac: 'Baccalauréat', probatoire: 'Probatoire', bepc: 'BEPC' } as const;
export type Exam = keyof typeof EXAMS;

/** Séquences 1 à 6 ; trimestre 1 = séquences 1-2, trimestre 2 = 3-4, trimestre 3 = 5-6. */
export const trimesterOfSequence = (s: number) => Math.ceil(s / 2);

export const CHAPTERS: Partial<Record<SubjectId, { id: string; label: string; patterns: RegExp[] }[]>> = {
  mathematiques: [
    { id: 'complexes', label: 'Nombres complexes', patterns: [/nombres? complexes?/i, /\bcomplexes?\b/i] },
    { id: 'arithmetique', label: 'Arithmétique', patterns: [/arithm[ée]tique/i, /\bPGCD\b/i, /congruence/i] },
    { id: 'suites', label: 'Suites numériques', patterns: [/\bsuites?\b/i] },
    { id: 'limites', label: 'Limites et continuité', patterns: [/\blimites?\b/i, /continuit[ée]/i] },
    { id: 'derivation', label: 'Dérivation et étude de fonctions', patterns: [/d[ée]riv[ée]/i, /[ée]tude de fonctions?/i] },
    { id: 'log-exp', label: 'Fonctions logarithme et exponentielle', patterns: [/logarithme/i, /exponentielle/i, /\bln\b/] },
    { id: 'integrales', label: 'Calcul intégral', patterns: [/int[ée]grale?s?/i, /primitives?/i] },
    { id: 'equa-diff', label: 'Équations différentielles', patterns: [/[ée]quations? diff[ée]rentielles?/i] },
    { id: 'probabilites', label: 'Probabilités', patterns: [/probabilit[ée]s?/i, /d[ée]nombrement/i] },
    { id: 'statistiques', label: 'Statistiques', patterns: [/statistiques?/i] },
    { id: 'geometrie-espace', label: 'Géométrie dans l’espace', patterns: [/g[ée]om[ée]trie dans l.espace/i, /produit vectoriel/i] },
    { id: 'similitudes', label: 'Transformations du plan / similitudes', patterns: [/similitudes?/i, /isom[ée]tries?/i] },
    { id: 'coniques', label: 'Coniques', patterns: [/coniques?/i, /paraboles?|ellipses?|hyperboles?/i] },
  ],
  physique: [
    { id: 'cinematique', label: 'Cinématique', patterns: [/cin[ée]matique/i] },
    { id: 'dynamique', label: 'Lois de Newton / dynamique', patterns: [/lois? de newton/i, /dynamique/i] },
    { id: 'champs', label: 'Champs (gravitationnel, électrique, magnétique)', patterns: [/champ (gravitationnel|[ée]lectrique|magn[ée]tique)/i] },
    { id: 'oscillations', label: 'Oscillations', patterns: [/oscillat(eur|ions?)/i, /pendule/i] },
    { id: 'ondes', label: 'Ondes et interférences', patterns: [/\bondes?\b/i, /interf[ée]rences?/i] },
    { id: 'nucleaire', label: 'Radioactivité / physique nucléaire', patterns: [/radioactivit[ée]/i, /nucl[ée]aire/i] },
    { id: 'photoelectrique', label: 'Effet photoélectrique', patterns: [/photo[ée]lectrique/i] },
  ],
  chimie: [
    { id: 'alcools', label: 'Alcools', patterns: [/\balcools?\b/i] },
    { id: 'acides-carboxyliques', label: 'Acides carboxyliques et dérivés', patterns: [/acides? carboxyliques?/i, /\besters?\b/i] },
    { id: 'amines', label: 'Amines et acides α-aminés', patterns: [/\bamines?\b/i, /amin[ée]s?/i] },
    { id: 'cinetique', label: 'Cinétique chimique', patterns: [/cin[ée]tique/i] },
    { id: 'acide-base', label: 'Acides, bases et pH', patterns: [/\bpH\b/, /acides? (fort|faible)/i, /bases? (forte|faible)/i] },
    { id: 'dosage', label: 'Dosages acido-basiques', patterns: [/dosage/i, /titrage/i, /[ée]quivalence/i] },
  ],
};
