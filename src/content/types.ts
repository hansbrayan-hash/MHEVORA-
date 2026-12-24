import type { Tableau } from '@/math/tableau';
import type { LabMode } from '@/lab/core/types';
import type { SubjectId } from '@/types/education';

export type FigureId = 'suite-vers-2' | 'mruv-vitesse' | 'ph-dosage';

/** Un cours est une suite de blocs : texte, points clés… et simulations MHÉVORA LAB intégrées. */
export type LessonBlock =
  | { type: 'heading'; text: string }
  | { type: 'text'; text: string }
  | { type: 'keypoint'; title: string; text: string }
  | { type: 'formula'; formula: string; caption?: string; /** Signification de chaque symbole. */ legend?: [string, string][] }
  /** Partie numérotée du cours (apparaît dans le sommaire). */
  | { type: 'section'; title: string }
  | { type: 'definition'; term: string; text: string }
  /** Propriété, théorème ou loi : énoncé, formule facultative. */
  | { type: 'property'; kind: 'propriete' | 'theoreme' | 'loi'; title: string; text?: string; formula?: string }
  /** Exemple : énoncé visible, solution dévoilée à la demande (l'élève cherche d'abord). */
  | { type: 'example'; title: string; statement: string; steps: string[]; result?: string }
  | { type: 'note'; kind: 'attention' | 'remarque' | 'astuce'; text: string }
  | { type: 'method'; title: string; steps: string[] }
  /** Illustration calculée à partir de données (src/features/learn/figures). */
  | { type: 'figure'; figure: FigureId; caption: string }
  | { type: 'list'; items: string[] }
  /** Tableau (méthode vue en lignes et colonnes : Dijkstra, signes, croisements, avancement…). */
  | { type: 'table'; table: Tableau }
  /** Code informatique (C, SQL, pseudo-code, formule de tableur) : affiché tel quel, en police à chasse fixe. */
  | { type: 'code'; code: string; language?: string; caption?: string }
  /** « À retenir » : fin de cours. */
  | { type: 'summary'; items: string[] }
  | {
      type: 'lab';
      simulationId: string;
      /** « notion » : observer et manipuler pendant le cours ; « exercice » : activité pratique évaluée. */
      purpose: 'notion' | 'exercice';
      title: string;
      description: string;
      modes: LabMode[];
    };

export interface Lesson {
  id: string;
  subjectId: SubjectId;
  chapter: string;
  notion: string;
  /** Identifiants du programme pour le suivi (src/content/programme.ts). */
  chapterId?: string;
  notionIds?: string[];
  title: string;
  minutes: number;
  /** « À la fin de ce cours, tu sauras… » */
  objectives?: string[];
  /** Rédaction MHÉVORA : 'pending' tant qu'aucun enseignant ne l'a relue (affiché honnêtement à l'élève). */
  review?: 'pending' | 'reviewed';
  blocks: LessonBlock[];
}
