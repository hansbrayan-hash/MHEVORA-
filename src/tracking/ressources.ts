import { listLessons } from '@/content';
import type { Dimension } from '@/content/objectives';
import { verificationDuContenu, type Verification } from '@/content/parcours';
import { listSubChapters } from '@/content/referentiel';
import { CORRESPONDANCES, familleDe, niveauCouverture, type NatureLien, type NiveauCouverture } from '@/content/referentiel/correspondances';
import type { LabMode } from '@/lab/core/types';
import { CURRICULUM as LAB_DOSAGE, SIMULATION_ID } from '@/lab/simulations/titration/content';
import type { SubjectId } from '@/types/education';
import { itemInfo, itemLevel } from './objectives';

/**
 * INDEX DES CONTENUS PAR SOUS-CHAPITRE — consolidation de l'architecture, étape 4, phase 4.0.
 *
 * Ce module est le SEUL lecteur de la cartographie de l'étape 2 (`content/referentiel/correspondances`).
 * Il répond à une seule question : « quel contenu MHÉVORA existe réellement pour tel sous-chapitre, et à quel lien ? ».
 * Il ne lit pas le journal de l'élève et ne juge rien : la progression reste dans `sousChapitres.ts`.
 *
 * Son contenu a été déplacé tel quel depuis `sousChapitres.ts` (phases C et E) ; aucune règle n'a changé :
 * - seuls les liens « directe » et « partielle » comptent ; un lien « prérequis », un approfondissement ou une évocation
 *   n'enseignent ni n'évaluent le sous-chapitre ;
 * - un niveau n'est « évaluable » que si une question, une carte ou une compétence du LAB l'évalue vraiment ;
 * - rien n'est créé ni supposé : un sous-chapitre sans ressource n'a pas de ressource.
 */

export type NatureEvaluative = Extract<NatureLien, 'directe' | 'partielle'>;
export type LienEvaluatif = { key: string; nature: NatureEvaluative };
/** Raisons pour lesquelles une référence de contenu n'évalue aucun sous-chapitre. */
export type MotifSansLien = 'element-sans-lien' | 'evalue-un-prerequis' | 'lien-non-evaluatif';
export type { NiveauCouverture };

const evaluatif = (nature: NatureLien): nature is NatureEvaluative => nature === 'directe' || nature === 'partielle';

/** Liens évaluatifs d'une référence de contenu, ou le motif pour lequel elle n'évalue aucun sous-chapitre. */
export function liensEvaluatifs(ref: string): LienEvaluatif[] | MotifSansLien {
  const liens = CORRESPONDANCES[ref];
  if (!liens) return 'element-sans-lien';
  const ok = liens.filter((l) => evaluatif(l.nature)).map((l) => ({ key: l.sousChapitre, nature: l.nature as NatureEvaluative }));
  if (ok.length) return ok;
  return liens.some((l) => l.nature === 'prerequis') ? 'evalue-un-prerequis' : 'lien-non-evaluatif';
}

/** Sous-chapitres qu'une référence de contenu enseigne ou évalue (liens directs ou partiels). */
export const sousChapitresDe = (ref: string): string[] => {
  const r = liensEvaluatifs(ref);
  return typeof r === 'string' ? [] : r.map((l) => l.key);
};

const MATIERES_AVEC_REFERENTIEL = new Set(listSubChapters().map((sc) => sc.subjectId));
/** La matière a-t-elle ses sous-chapitres enregistrés (étape 1) ? */
export const aUnReferentiel = (subjectId: SubjectId): boolean => MATIERES_AVEC_REFERENTIEL.has(subjectId);

/** Couverture d'un sous-chapitre par les contenus d'enseignement (cartographie de l'étape 2). */
export const couvertureDe = (key: string): NiveauCouverture => niveauCouverture(key);

/**
 * Identifiant de la simulation d'une activité LAB, quel que soit le format de `refId` :
 * - format réel du journal : `${simulationId}:${mode}` (voir `activityFromLabReport`, integrations.ts) ;
 * - format sans mode (anciennes données éventuelles) : `${simulationId}`.
 * Les identifiants de simulation ne contiennent pas « : ».
 */
export const simulationDeRefId = (refId: string): string => refId.split(':')[0];

const LAB_COMPETENCIES = new Set(LAB_DOSAGE.competencies.map((k) => k.id));
const LAB_DOSAGE_ID = SIMULATION_ID;

/** Simulation du LAB qui évalue une compétence, s'il y en a une (phase 4.2). */
export const simulationDeCompetence = (competencyId: string): string | undefined => (LAB_COMPETENCIES.has(competencyId) ? LAB_DOSAGE_ID : undefined);

/** Niveaux que les contenus MHÉVORA permettent d'évaluer, par sous-chapitre (questions, cartes, compétences du LAB). */
const NIVEAUX_EVALUABLES = (() => {
  const out = new Map<string, Set<Dimension>>();
  const ajouter = (key: string, d: Dimension) => out.set(key, (out.get(key) ?? new Set()).add(d));
  for (const [ref, liens] of Object.entries(CORRESPONDANCES)) {
    const famille = familleDe(ref);
    const id = ref.slice(ref.indexOf(':') + 1);
    let niveau: Dimension | undefined;
    if (famille === 'question' || famille === 'carte' || famille === 'tache') niveau = itemLevel(id);
    else if (famille === 'competence' && LAB_COMPETENCIES.has(id)) niveau = 'application'; // le LAB évalue l'application
    if (!niveau) continue;
    for (const l of liens) if (evaluatif(l.nature)) ajouter(l.sousChapitre, niveau);
  }
  return out;
})();

/** Niveaux qu'au moins un contenu MHÉVORA évalue pour ce sous-chapitre (copie). */
export const niveauxEvaluables = (key: string): Set<Dimension> => new Set(NIVEAUX_EVALUABLES.get(key) ?? []);

/** Sous-chapitres enseignés par chaque cours (liens directs ou partiels de ses parties). */
const SOUS_CHAPITRES_DU_COURS = (() => {
  const out = new Map<string, Set<string>>();
  for (const [ref, liens] of Object.entries(CORRESPONDANCES)) {
    if (familleDe(ref) !== 'section') continue;
    const lessonId = ref.slice('section:'.length, ref.indexOf('#'));
    for (const l of liens) if (evaluatif(l.nature)) out.set(lessonId, (out.get(lessonId) ?? new Set()).add(l.sousChapitre));
  }
  return out;
})();

/** Sous-chapitres enseignés par un cours, dans l'ordre de la cartographie (copie). */
export const sousChapitresDuCours = (lessonId: string): string[] => [...(SOUS_CHAPITRES_DU_COURS.get(lessonId) ?? [])];

// ─── Contenus réels d'un sous-chapitre ─────────────────────────────────────────

/**
 * Contenu MHÉVORA qui existe réellement pour un sous-chapitre, d'après la cartographie de l'étape 2.
 * Seuls les liens « directe » et « partielle » comptent. Rien n'est créé ni supposé : un sous-chapitre sans ressource
 * n'a pas de ressource.
 */
export type Ressource =
  | { kind: 'lesson'; lessonId: string; section: number; nature: NatureEvaluative; verification: Verification }
  | { kind: 'quiz'; quizId: string; itemIds: string[]; niveaux: Dimension[]; nature: NatureEvaluative; verification: Verification }
  | { kind: 'deck'; deckId: string; itemIds: string[]; niveaux: Dimension[]; nature: NatureEvaluative; verification: Verification }
  | { kind: 'lab'; simulationId: string; modes: LabMode[]; nature: NatureEvaluative; verification: Verification }
  /** Séance du professeur adaptatif (phase 1) : ses questions évaluées, regroupées comme celles d'un questionnaire. */
  | { kind: 'seance'; seanceId: string; itemIds: string[]; niveaux: Dimension[]; nature: NatureEvaluative; verification: Verification };

const LECONS = new Map(listLessons().map((l) => [l.id, l]));
/** Modes du LAB effectivement proposés par les cours pour chaque simulation (blocs « lab » des cours existants). */
const MODES_LAB = (() => {
  const out = new Map<string, Set<LabMode>>();
  for (const l of LECONS.values()) for (const b of l.blocks) if (b.type === 'lab') for (const m of b.modes) out.set(b.simulationId, (out.get(b.simulationId) ?? new Set()).add(m));
  return out;
})();

const RESSOURCES = (() => {
  const out = new Map<string, Ressource[]>();
  const ajouter = (key: string, r: Ressource) => out.set(key, [...(out.get(key) ?? []), r]);
  // Une ressource regroupée (questionnaire, paquet, simulation) garde le lien le plus fort.
  const fusion = (key: string, kind: 'quiz' | 'deck' | 'lab' | 'seance', id: string, nature: NatureEvaluative, maj: (r: Ressource) => void, creer: () => Ressource) => {
    const ex = (out.get(key) ?? []).find((r) => r.kind === kind && (r.kind === 'quiz' ? r.quizId : r.kind === 'deck' ? r.deckId : r.kind === 'lab' ? r.simulationId : r.kind === 'seance' ? r.seanceId : '') === id);
    if (!ex) return ajouter(key, creer());
    if (nature === 'directe') ex.nature = 'directe';
    maj(ex);
  };
  for (const [ref, liens] of Object.entries(CORRESPONDANCES)) {
    const famille = familleDe(ref);
    const id = ref.slice(ref.indexOf(':') + 1);
    for (const l of liens) {
      if (!evaluatif(l.nature)) continue;
      const nature = l.nature;
      if (famille === 'section') {
        const [lessonId, num] = id.split('#');
        const lecon = LECONS.get(lessonId);
        if (lecon) ajouter(l.sousChapitre, { kind: 'lesson', lessonId, section: Number(num), nature, verification: verificationDuContenu(lecon.review) });
      } else if (famille === 'question' || famille === 'carte') {
        const info = itemInfo(id);
        const niveau = itemLevel(id);
        if (!info || !niveau) continue;
        const kind = info.kind === 'quiz' ? 'quiz' : 'deck';
        fusion(
          l.sousChapitre, kind, info.parentId, nature,
          (r) => {
            if (r.kind !== 'quiz' && r.kind !== 'deck') return;
            r.itemIds.push(id);
            if (!r.niveaux.includes(niveau)) r.niveaux.push(niveau);
          },
          // Questionnaires et paquets n'ont pas de relecture enregistrée : rédigés par MHÉVORA, non validés.
          () => (kind === 'quiz'
            ? { kind, quizId: info.parentId, itemIds: [id], niveaux: [niveau], nature, verification: 'redige-mhevora' }
            : { kind, deckId: info.parentId, itemIds: [id], niveaux: [niveau], nature, verification: 'redige-mhevora' }),
        );
      } else if (famille === 'tache') {
        const info = itemInfo(id);
        const niveau = itemLevel(id);
        if (!info || !niveau || info.kind !== 'seance') continue;
        fusion(
          l.sousChapitre, 'seance', info.parentId, nature,
          (r) => {
            if (r.kind !== 'seance') return;
            r.itemIds.push(id);
            if (!r.niveaux.includes(niveau)) r.niveaux.push(niveau);
          },
          // Contenu provisoire de la séance pilote, rédigé par MHÉVORA, non relu.
          () => ({ kind: 'seance', seanceId: info.parentId, itemIds: [id], niveaux: [niveau], nature, verification: 'redige-mhevora' }),
        );
      } else if (famille === 'simulation' || (famille === 'competence' && LAB_COMPETENCIES.has(id))) {
        const simulationId = famille === 'simulation' ? id : LAB_DOSAGE_ID;
        const modes = [...(MODES_LAB.get(simulationId) ?? [])];
        if (!modes.length) continue;
        fusion(l.sousChapitre, 'lab', simulationId, nature, () => {}, () => ({ kind: 'lab', simulationId, modes, nature, verification: 'redige-mhevora' }));
      }
    }
  }
  for (const list of out.values()) list.sort((a, b) => (a.kind === 'lesson' && b.kind === 'lesson' ? a.lessonId.localeCompare(b.lessonId) || a.section - b.section : 0));
  return out;
})();

/** Contenus réels qui enseignent ou évaluent un sous-chapitre (copie : l'appelant ne peut pas modifier l'index). */
export const ressourcesDe = (key: string): Ressource[] => (RESSOURCES.get(key) ?? []).map((r) => ({ ...r, ...('itemIds' in r ? { itemIds: [...r.itemIds], niveaux: [...r.niveaux] } : {}), ...(r.kind === 'lab' ? { modes: [...r.modes] } : {}) }) as Ressource);
