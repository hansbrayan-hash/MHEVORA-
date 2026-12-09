/**
 * Données pédagogiques du dosage (textes, matériel, protocole, explications).
 * Aucune logique ici : uniquement du contenu, modifiable par un enseignant.
 */
import type { CurriculumLink } from '../../core/types';

export const SIMULATION_ID = 'pct-dosage-acide-fort-base-forte';

export const CURRICULUM: CurriculumLink = {
  subjectId: 'chimie',
  classLevels: ['Première', 'Terminale'],
  series: ['C', 'D', 'TI'],
  chapter: 'Réactions acido-basiques',
  notion: 'Dosage d’un acide fort par une base forte',
  chapterId: 'acide-base',
  notionIds: ['dosage', 'ph'],
  competencies: [
    { id: 'pct.dosage.materiel', label: 'Choisir le matériel adapté' },
    { id: 'pct.dosage.montage', label: 'Réaliser le montage' },
    { id: 'pct.dosage.protocole', label: 'Préparer les solutions selon le protocole' },
    { id: 'pct.dosage.indicateur', label: 'Choisir un indicateur coloré' },
    { id: 'pct.dosage.equivalence', label: 'Repérer l’équivalence' },
    { id: 'pct.dosage.lecture', label: 'Lire un volume à la burette' },
    { id: 'pct.dosage.calcul', label: 'Exploiter l’équivalence (calcul de Ca)' },
  ],
};

export type StepId = 'materiel' | 'montage' | 'solutions' | 'preparation' | 'titrage' | 'lecture' | 'calcul' | 'bilan';

export const STEPS: { id: StepId; title: string; goal: string; hint: string }[] = [
  { id: 'materiel', title: 'Matériel', goal: 'Sélectionne le matériel nécessaire au dosage.', hint: 'Il faut mesurer précisément un volume d’acide, verser la soude progressivement et mélanger en continu.' },
  { id: 'montage', title: 'Montage', goal: 'Installe le montage : touche un élément puis son emplacement.', hint: 'La burette se fixe dans la pince, l’agitateur se pose sur le socle, l’erlenmeyer sur l’agitateur.' },
  { id: 'solutions', title: 'Solutions', goal: 'Choisis le contenu de la burette, de l’erlenmeyer et l’indicateur coloré.', hint: 'La solution de concentration connue (titrante) va dans la burette. Le pH à l’équivalence vaut 7 : choisis un indicateur dont la zone de virage contient 7.' },
  { id: 'preparation', title: 'Préparation', goal: 'Touche les opérations dans l’ordre où tu les réalises.', hint: 'On rince toujours un récipient de mesure avec la solution qu’il va contenir. Le zéro se fait après le remplissage.' },
  { id: 'titrage', title: 'Titrage', goal: 'Fais glisser le robinet pour verser la soude. Arrête-toi au changement de couleur persistant.', hint: 'Verse rapidement au début, puis goutte à goutte quand la couleur met du temps à disparaître.' },
  { id: 'lecture', title: 'Lecture', goal: 'Lis le volume versé à la burette.', hint: 'Œil au niveau du liquide, on lit le bas du ménisque. Une petite graduation vaut 0,1 mL.' },
  { id: 'calcul', title: 'Calcul', goal: 'Exploite l’équivalence pour déterminer la concentration de l’acide.', hint: 'À l’équivalence, les quantités de matière d’ions H3O+ et HO- sont égales.' },
  { id: 'bilan', title: 'Bilan', goal: 'Analyse ta manipulation.', hint: '' },
];

/* ---------- Matériel ---------- */

export type EquipmentId = 'burette' | 'pipette' | 'propipette' | 'erlenmeyer' | 'support' | 'agitateur' | 'becher' | 'eprouvette' | 'fiole' | 'bunsen';

export interface Equipment {
  id: EquipmentId;
  name: string;
  role: 'required' | 'optional' | 'unneeded';
  /** Rôle si nécessaire, ou raison pour laquelle il ne convient pas. */
  explanation: string;
}

export const EQUIPMENT: Equipment[] = [
  { id: 'burette', name: 'Burette graduée 25 mL', role: 'required', explanation: 'La burette permet de verser la solution titrante progressivement et de lire le volume versé au 0,05 mL près.' },
  { id: 'pipette', name: 'Pipette jaugée 10,0 mL', role: 'required', explanation: 'La pipette jaugée prélève le volume d’acide avec une grande précision (±0,02 mL).' },
  { id: 'propipette', name: 'Propipette', role: 'required', explanation: 'La propipette permet d’aspirer sans danger : on ne pipette jamais à la bouche.' },
  { id: 'erlenmeyer', name: 'Erlenmeyer 100 mL', role: 'required', explanation: 'L’erlenmeyer contient la solution titrée ; sa forme évite les projections pendant l’agitation.' },
  { id: 'support', name: 'Support et pince', role: 'required', explanation: 'Le support et la pince maintiennent la burette verticale au-dessus de l’erlenmeyer.' },
  { id: 'agitateur', name: 'Agitateur magnétique', role: 'required', explanation: 'L’agitation homogénéise le mélange : sans elle, la couleur observée ne correspond pas à toute la solution.' },
  { id: 'becher', name: 'Bécher 100 mL', role: 'optional', explanation: 'Le bécher sert d’intermédiaire pour transvaser les solutions ; il n’est pas un instrument de mesure.' },
  { id: 'eprouvette', name: 'Éprouvette graduée', role: 'unneeded', explanation: 'L’éprouvette n’est pas assez précise (±0,2 mL) pour prélever la solution titrée : on utilise la pipette jaugée.' },
  { id: 'fiole', name: 'Fiole jaugée 100 mL', role: 'unneeded', explanation: 'La fiole jaugée sert à préparer une solution par dissolution ou dilution, pas à doser.' },
  { id: 'bunsen', name: 'Bec Bunsen', role: 'unneeded', explanation: 'Ce dosage se fait à température ambiante : chauffer est inutile et dangereux.' },
];

/* ---------- Montage ---------- */

export type MountItem = 'burette' | 'agitateur' | 'erlenmeyer';
export type MountSlot = 'pince' | 'socle' | 'plateau';

export const MOUNT_ITEMS: { id: MountItem; name: string }[] = [
  { id: 'burette', name: 'Burette' },
  { id: 'agitateur', name: 'Agitateur' },
  { id: 'erlenmeyer', name: 'Erlenmeyer' },
];

export const MOUNT_SLOTS: { id: MountSlot; name: string }[] = [
  { id: 'pince', name: 'Pince du support' },
  { id: 'socle', name: 'Socle, sous la burette' },
  { id: 'plateau', name: 'Plateau de l’agitateur' },
];

export const MOUNT_TARGET: Record<MountItem, MountSlot> = { burette: 'pince', agitateur: 'socle', erlenmeyer: 'plateau' };

export const MOUNT_EXPLANATIONS: Record<MountItem, string> = {
  burette: 'La burette se fixe verticalement dans la pince, robinet en bas, juste au-dessus de l’erlenmeyer.',
  agitateur: 'L’agitateur magnétique se pose sur le socle du support, à l’aplomb de la burette.',
  erlenmeyer: 'L’erlenmeyer se pose sur le plateau de l’agitateur, sous la pointe de la burette.',
};

/* ---------- Solutions ---------- */

export type SolutionId = 'soude' | 'acide' | 'eau';

export const SOLUTIONS: { id: SolutionId; name: string; detail: string }[] = [
  { id: 'soude', name: 'Hydroxyde de sodium', detail: 'Na⁺ + HO⁻ — Cb = 0,100 mol/L (connue)' },
  { id: 'acide', name: 'Acide chlorhydrique', detail: 'H₃O⁺ + Cl⁻ — Ca inconnue' },
  { id: 'eau', name: 'Eau distillée', detail: 'Pour rincer' },
];

/* ---------- Préparation ---------- */

export type TaskId =
  | 'rincer-burette'
  | 'remplir-zero'
  | 'rincer-pipette'
  | 'prelever'
  | 'verser-indicateur'
  | 'agiter'
  | 'rincer-erlen-acide'
  | 'burette-eau-seule'
  | 'pipette-bouche';

export interface Task {
  id: TaskId;
  label: string;
  /** Tâches devant être faites avant celle-ci. */
  after?: TaskId[];
  trap?: { severity: 'major' | 'critical'; explanation: string };
}

export const TASKS: Task[] = [
  { id: 'rincer-burette', label: 'Rincer la burette à l’eau distillée puis avec un peu de soude' },
  { id: 'burette-eau-seule', label: 'Rincer la burette uniquement à l’eau distillée', trap: { severity: 'major', explanation: 'Les gouttes d’eau restantes diluent la soude : sa concentration réelle devient inférieure à 0,100 mol/L et le résultat est faux. Il faut terminer le rinçage avec la soude.' } },
  { id: 'remplir-zero', label: 'Remplir la burette de soude et ajuster au zéro, sans bulle d’air', after: ['rincer-burette'] },
  { id: 'rincer-pipette', label: 'Rincer la pipette jaugée avec un peu d’acide' },
  { id: 'pipette-bouche', label: 'Aspirer l’acide en pipetant à la bouche', trap: { severity: 'critical', explanation: 'Danger ! On ne pipette jamais à la bouche : l’acide est corrosif. On utilise toujours une propipette.' } },
  { id: 'prelever', label: 'Prélever 10,0 mL d’acide avec la pipette jaugée et la propipette', after: ['rincer-pipette'] },
  { id: 'rincer-erlen-acide', label: 'Rincer l’erlenmeyer avec la solution d’acide', trap: { severity: 'major', explanation: 'Rincer l’erlenmeyer avec l’acide y laisse une quantité inconnue d’acide : le volume équivalent serait trop grand. L’erlenmeyer se rince à l’eau distillée ; l’eau restante ne change pas la quantité d’acide.' } },
  { id: 'verser-indicateur', label: 'Verser l’acide dans l’erlenmeyer et ajouter 2 à 3 gouttes d’indicateur', after: ['prelever'] },
  { id: 'agiter', label: 'Placer le barreau aimanté et lancer une agitation douce', after: ['verser-indicateur'] },
];

export const REQUIRED_TASKS: TaskId[] = TASKS.filter((t) => !t.trap).map((t) => t.id);

/* ---------- Calcul ---------- */

export const RELATIONS = [
  { id: 'ok', text: 'Ca·Va = Cb·VE', correct: true },
  { id: 'inv', text: 'Ca·VE = Cb·Va', correct: false },
  { id: 'sum', text: 'Ca + Cb = Va + VE', correct: false },
] as const;

export const INTERPRETATIONS = [
  { id: 'stoechio', text: 'À l’équivalence, les réactifs ont été mélangés dans les proportions stœchiométriques : n(H₃O⁺) initial = n(HO⁻) versé.', correct: true },
  { id: 'ph7-toujours', text: 'À l’équivalence, le pH vaut toujours 7, quel que soit le dosage.', correct: false },
  { id: 'reste-acide', text: 'À l’équivalence, toute la soude a réagi mais il reste encore de l’acide.', correct: false },
] as const;

/* ---------- Mode démonstration : commentaires ---------- */

export const DEMO_CAPTIONS: Record<StepId, string> = {
  materiel: 'On choisit des instruments précis : burette pour verser, pipette jaugée et propipette pour prélever, erlenmeyer, support et agitateur.',
  montage: 'La burette est fixée verticalement dans la pince, l’agitateur sur le socle, l’erlenmeyer sur l’agitateur, sous la burette.',
  solutions: 'La soude de concentration connue va dans la burette ; 10,0 mL d’acide dans l’erlenmeyer. Le BBT vire autour de pH 7 : il convient.',
  preparation: 'On rince chaque instrument avec la solution qu’il va contenir, puis on ajuste le zéro et on prélève l’acide à la pipette.',
  titrage: 'On verse vite au début. Quand la couleur bleue locale persiste plus longtemps, on passe au goutte à goutte jusqu’au virage au vert.',
  lecture: 'L’œil à hauteur du liquide, on lit le bas du ménisque, au 0,05 mL près.',
  calcul: 'À l’équivalence : Ca·Va = Cb·VE, donc Ca = Cb·VE / Va.',
  bilan: 'La courbe calculée montre le saut de pH autour de l’équivalence (pH = 7).',
};
