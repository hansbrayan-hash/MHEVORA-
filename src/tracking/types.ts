import type { Dimension } from '@/content/objectives';
import type { SubjectId } from '@/types/education';

/**
 * Journal pédagogique unique de MHÉVORA.
 * Toute activité scolaire de l'élève (question, document, leçon, exercice, LAB…) devient UNE entrée de ce journal :
 * c'est la seule source des statistiques, des compétences et de l'historique.
 */
export type ActivityKind =
  | 'question' // question libre écrite ou photographiée
  | 'document' // PDF, épreuve complète ou photo importés par l'élève
  | 'lesson' // consultation d'un cours
  | 'exercise' // exercice réalisé et évalué
  | 'correction' // reprise d'un travail après correction
  | 'flashcards'
  | 'quiz'
  | 'lab'; // simulation MHÉVORA LAB

export const ACTIVITY_KIND_LABEL: Record<ActivityKind, string> = {
  question: 'Question',
  document: 'Document importé',
  lesson: 'Cours',
  exercise: 'Exercice',
  correction: 'Correction',
  flashcards: 'Flashcards',
  quiz: 'Questionnaire',
  lab: 'MHÉVORA LAB',
};

export type ActivityStatus = 'in_progress' | 'paused' | 'completed' | 'abandoned';

/** Origine d'une pièce envoyée par l'élève. */
export type AttachmentKind = 'text' | 'exercise_photo' | 'draft_photo' | 'pdf' | 'exam';

export interface Attachment {
  kind: AttachmentKind;
  /** Identifiant du fichier sur le serveur (une fois envoyé). */
  serverId?: string;
  name?: string;
  mime?: string;
  /** Empreinte du contenu (évite les doublons). */
  sha256?: string;
  /** Texte lu (saisie, OCR ou extraction PDF). */
  text?: string;
  /** Qualité de lecture signalée par le serveur. */
  quality?: { readable: boolean; illegiblePages?: number[]; incomplete?: string[]; ocr?: boolean };
  /** Classement de l'épreuve par le serveur (séquence, type d'évaluation…). */
  exam?: { docType: string | null; sequence: number | null; classLevel: string | null; series: string[] };
}

/** Comment la matière / le chapitre ont été déterminés. */
export interface Classification {
  /** catalog : activité interne déjà rattachée au programme ; auto : reconnaissance automatique ; student : confirmé par l'élève. */
  source: 'catalog' | 'auto' | 'student';
  confidence: number; // 0 → 1
  /** pending : l'élève doit confirmer (identification incertaine) ; confirmed : classement retenu. */
  status: 'pending' | 'confirmed';
  /** Propositions présentées à l'élève quand l'identification est incertaine. */
  candidates?: { subjectId: SubjectId; chapterId: string | null; score: number }[];
}

/** Une preuve (ou absence de preuve) de maîtrise d'une compétence. */
export interface Evidence {
  competencyId: string;
  label: string;
  outcome: 'success' | 'partial' | 'failure';
  /** Réussi sans aide (sans indice, sans correction préalable, hors démonstration). */
  independent: boolean;
  /** Déclaré par l'élève lui-même (non vérifié par MHÉVORA) : preuve faible. */
  selfReported?: boolean;
  at: number;
  /**
   * Élément précis évalué (« quiz-id.q3 », « cards-id.c2 ») : relie la preuve à un objectif du chapitre.
   * Absent dans les anciennes données et pour le LAB (rattaché par sa compétence).
   */
  itemId?: string;
  /** Niveau démontré (connaissance, compréhension, application…), voir content/objectives.ts. Absent = déduit à la lecture. */
  level?: Dimension;
  /**
   * Situation précise dans une activité qui en contient plusieurs (séance du professeur adaptatif : « capacité/contexte »).
   * Deux preuves d'une même activité ne comptent pour deux situations que si leurs situations diffèrent. Absent : la
   * situation est l'activité elle-même (règle inchangée pour les questionnaires, le LAB et les anciennes données).
   */
  situation?: string;
}

export interface DetectedError {
  code: string;
  label: string;
  competencyId?: string;
  severity?: 'minor' | 'major' | 'critical';
  /**
   * Moment où l'erreur a été observée dans l'activité (facultatif). Absent : la fin de l'activité, comme avant.
   * Sert aux séances du professeur, où un nouveau cas réussi APRÈS l'erreur, dans la même activité, compte pour sa
   * correction (la règle de correction elle-même ne change pas).
   */
  at?: number;
}

export interface Activity {
  /** Identifiant unique créé sur le téléphone (sert aussi à éviter les doublons lors de la synchronisation). */
  id: string;
  studentId: string;
  kind: ActivityKind;
  /** null uniquement tant que l'élève n'a pas confirmé une identification incertaine. */
  subjectId: SubjectId | null;
  chapterId: string | null;
  notions: string[];
  title: string;
  /** Référence de l'objet travaillé (leçon, simulation, quiz…). */
  refId?: string;
  startedAt: number;
  endedAt: number | null;
  /** Temps réellement actif (application au premier plan, élève présent), en millisecondes. */
  activeMs: number;
  status: ActivityStatus;
  classification: Classification;
  /** Réponses et résultats pertinents. */
  result?: { score?: number; correct?: number; total?: number; answers?: { prompt: string; answer: string; correct?: boolean }[]; note?: string };
  errors: DetectedError[];
  evidence: Evidence[];
  attachments?: Attachment[];
  /** Pour une correction : activité d'origine (permet de mesurer l'évolution après correction). */
  followUpOf?: string;
  /** État nécessaire pour reprendre une activité interrompue (question en cours, position dans un quiz…). */
  resume?: Record<string, unknown>;
  updatedAt: number;
  /** Suppression demandée par l'élève (conservée pour la synchronisation). */
  deleted?: boolean;
}
