import { getLesson, listLessons } from '@/content';
import { DECKS, QUIZZES } from '@/content/practice';
import { findSubChapter } from '@/content/referentiel';
import { getSeance, SEANCES } from '@/content/seances';
import { itemInfo } from './objectives';
import { decisionDe, fondementDe, LIBELLE_DECISION, LIBELLE_FONDEMENT, orienter, prerequisIndispensablesDirects, type DecisionPedagogique, type Fondement, type Proposition } from './orientation';
import type { Activity } from './types';
import type { SubjectId } from '@/types/education';

/** Une activité proposée, telle que l'orientation la donne (sans lire le module des activités, réservé aux moteurs). */
type ActiviteProposee = Proposition['etape']['activites'][number];

/**
 * Présentation des propositions du moteur d'orientation (mission mathématiques, phase G).
 *
 * Couche de lecture pour les écrans, comme `objectives.ts` : les écrans ne lisent jamais un moteur directement
 * (architecture.test.ts) ; ils lisent ce module, qui ne dépend d'aucun écran.
 *
 * Ce module ne décide RIEN : l'ordre, la raison et la décision viennent de `orienter` (le seul professeur qui choisit
 * la prochaine activité). Il ne fait que traduire une proposition en ce que l'écran affiche : un titre, le type
 * d'activité, une icône et un lien vers un contenu qui existe. Une activité dont le contenu est introuvable est ignorée.
 */

export type IconeActivite = 'book-outline' | 'help-circle-outline' | 'albums-outline' | 'flask-outline' | 'school-outline';

export type Lien =
  | { pathname: '/lecon/[id]'; params: { id: string; section: string } }
  | { pathname: '/entrainement/[id]'; params: { id: string } }
  | { pathname: '/seance/[id]'; params: { id: string } }
  | { pathname: '/lab/[id]'; params: { id: string; mode: string } };

export interface ActiviteVue {
  titre: string;
  type: string;
  icone: IconeActivite;
  lien: Lien;
}

export interface PropositionVue {
  key: string;
  subjectId: SubjectId;
  /** Titre du sous-chapitre du programme. */
  sousChapitre: string;
  decision: DecisionPedagogique;
  /** Ce qui fonde une reprise (erreur confirmée, difficulté probable, information insuffisante…) ; `null` hors reprise. */
  fondement: Fondement | null;
  /** Libellé affiché : la nature exacte de la reprise quand il y en a une, sinon la décision (phase I). */
  libelleDecision: string;
  raison: string;
  /** Première activité réalisable ; les autres restent accessibles depuis le chapitre. */
  activite: ActiviteVue;
  /** Contenus rédigés par MHÉVORA, pas encore relus par un enseignant. */
  provisoire: boolean;
  priorite: Proposition['priorite'];
}

/** Sommaire d'un cours, comme l'écran du cours le numérote : parties et intertitres, dans l'ordre (voir lessonModel). */
const sommaireDu = (blocks: { type: string; title?: string; text?: string }[]) =>
  blocks.filter((b) => b.type === 'section' || b.type === 'heading').map((b) => ({ title: (b.type === 'section' ? b.title : b.text) ?? '' }));

export function vueDActivite(a: ActiviteProposee): ActiviteVue | null {
  switch (a.kind) {
    case 'lesson': {
      const l = getLesson(a.lessonId);
      if (!l) return null;
      // Le moteur numérote les parties d'un cours à partir de 1 (« section:cours#1 », correspondances du référentiel) ;
      // le sommaire et l'écran du cours, à partir de 0, en comptant aussi les intertitres. On retrouve la partie par son titre.
      const parties = l.blocks.filter((b) => b.type === 'section');
      const visee = parties[a.section - 1];
      const sommaire = sommaireDu(l.blocks);
      const index = visee && visee.type === 'section' ? sommaire.findIndex((o) => o.title === visee.title) : -1;
      if (index < 0) return { titre: l.title, type: 'cours', icone: 'book-outline', lien: { pathname: '/lecon/[id]', params: { id: a.lessonId, section: '0' } } };
      return {
        titre: sommaire[index].title,
        type: `cours, partie\u00a0${index + 1}`,
        icone: 'book-outline',
        lien: { pathname: '/lecon/[id]', params: { id: a.lessonId, section: String(index) } },
      };
    }
    case 'quiz': {
      const q = QUIZZES.find((x) => x.id === a.quizId);
      return q ? { titre: q.title, type: 'questionnaire', icone: 'help-circle-outline', lien: { pathname: '/entrainement/[id]', params: { id: q.id } } } : null;
    }
    case 'deck': {
      const d = DECKS.find((x) => x.id === a.deckId);
      return d ? { titre: d.title, type: 'flashcards', icone: 'albums-outline', lien: { pathname: '/entrainement/[id]', params: { id: d.id } } } : null;
    }
    case 'seance': {
      const s = getSeance(a.seanceId);
      return s ? { titre: s.titre, type: 'séance guidée', icone: 'school-outline', lien: { pathname: '/seance/[id]', params: { id: s.id } } } : null;
    }
    case 'lab': {
      // Titre donné par le cours qui propose la simulation (le registre du LAB charge des composants d'écran).
      const s = listLessons().flatMap((l) => l.blocks).find((b) => b.type === 'lab' && b.simulationId === a.simulationId);
      if (!s || s.type !== 'lab') return null;
      const mode = a.mode === 'practice' ? 'mode pratique' : a.mode === 'guided' ? 'mode guidé' : 'démonstration';
      return { titre: s.title, type: `MHÉVORA LAB, ${mode}`, icone: 'flask-outline', lien: { pathname: '/lab/[id]', params: { id: a.simulationId, mode: a.mode } } };
    }
  }
}

/** Le journal tel que les moteurs le lisent : sans les activités supprimées ni celles dont la matière reste à confirmer. */
export const journalRetenu = (activities: readonly Activity[]) => activities.filter((a) => !a.deleted && a.classification.status === 'confirmed');

/**
 * Propositions du moteur, dans son ordre, prêtes à afficher.
 * - `matieres` : les matières de l'élève (accueil) ;
 * - `subjectId` + `chapterId` : un chapitre (page de suivi du chapitre).
 * `aujourdhui` : la date du jour (les révisions deviennent dues avec le temps).
 */
export function propositionsAAfficher(
  activities: readonly Activity[],
  filtre: { matieres?: readonly SubjectId[]; subjectId?: SubjectId; chapterId?: string },
  aujourdhui: number,
): PropositionVue[] {
  const journal = journalRetenu(activities);
  const o = orienter(journal, filtre.subjectId, Math.max(aujourdhui, ...journal.map((a) => a.endedAt ?? a.startedAt)));
  const out: PropositionVue[] = [];
  for (const p of o.propositions) {
    const sc = findSubChapter(p.key);
    if (!sc) continue;
    if (filtre.matieres && !filtre.matieres.includes(sc.subjectId)) continue;
    if (filtre.chapterId && sc.chapterId !== filtre.chapterId) continue;
    const activite = p.etape.activites.map(vueDActivite).find((v): v is ActiviteVue => !!v);
    if (!activite) continue;
    const decision = decisionDe(p);
    const fondement = fondementDe(p);
    out.push({
      key: p.key,
      subjectId: sc.subjectId,
      // Le titre du programme, tel quel, avec une majuscule initiale pour l'affichage.
      sousChapitre: sc.title.charAt(0).toUpperCase() + sc.title.slice(1),
      decision,
      fondement,
      libelleDecision: fondement ? LIBELLE_FONDEMENT[fondement] : LIBELLE_DECISION[decision],
      raison: p.raison,
      activite,
      provisoire: p.etape.contenuProvisoire,
      priorite: p.priorite,
    });
  }
  return out;
}

/**
 * Prérequis indispensables encore non acquis des sous-chapitres d'un chapitre, hors de ce chapitre : ce sont des
 * CONSEILS (PARTIE X : jamais de blocage arbitraire). L'élève reste libre d'ouvrir le chapitre.
 */
export function prerequisConseilles(activities: readonly Activity[], subjectId: SubjectId, chapterId: string, aujourdhui: number): { key: string; titre: string }[] {
  const journal = journalRetenu(activities);
  const o = orienter(journal, undefined, Math.max(aujourdhui, ...journal.map((a) => a.endedAt ?? a.startedAt)));
  const vus = new Set<string>();
  const out: { key: string; titre: string }[] = [];
  for (const s of o.sousChapitres) {
    const sc = findSubChapter(s.key);
    if (!sc || sc.subjectId !== subjectId || sc.chapterId !== chapterId || s.etat === 'mastered') continue;
    for (const k of s.prerequisManquants) {
      const p = findSubChapter(k);
      if (!p || vus.has(k) || (p.subjectId === subjectId && p.chapterId === chapterId)) continue;
      vus.add(k);
      out.push({ key: k, titre: p.title });
    }
  }
  return out;
}

/**
 * Sous-chapitres travaillés par les questions d'un objectif (par les séances qui les posent). Sert à montrer, dans le
 * détail d'un objectif, les seules propositions du moteur qui le concernent (phase H : aucune recommandation parallèle).
 */
export function sousChapitresDesElements(items: readonly string[]): Set<string> {
  const out = new Set<string>();
  for (const id of items) {
    const info = itemInfo(id);
    const s = info?.kind === 'seance' ? getSeance(info.parentId) : undefined;
    if (s) out.add(s.sousChapitre);
  }
  return out;
}

/** Un prérequis important qui semble manquer, au moment d'ouvrir une séance (phase I). */
export interface ConseilDePrerequis {
  key: string;
  titre: string;
  /** Jamais travaillé, ou travaillé sans être acquis. */
  situation: 'a-decouvrir' | 'a-consolider';
  /** Séance guidée de ce prérequis, s'il y en a une. */
  seance: { id: string; titre: string } | null;
}

/**
 * Conseil affiché à l'ouverture d'une séance (phase I) : les prérequis INDISPENSABLES du sous-chapitre qui semblent
 * manquer, d'abord les directs (les plus proches), deux au plus. Seulement quand c'est pertinent : sous-chapitre pas
 * encore commencé alors qu'un prérequis manque (situation « bloqué » du moteur), ou commencé avec des difficultés.
 * Ce n'est qu'une information : la séance s'ouvre et se déroule exactement de la même façon, rien n'est écrit dans le
 * journal, aucun état de maîtrise ne change (fonction de lecture seule). Un prérequis travaillé mais impossible à
 * vérifier dans MHÉVORA n'est jamais signalé comme manquant.
 */
export function conseilAvantSeance(activities: readonly Activity[], sousChapitre: string, aujourdhui: number): ConseilDePrerequis[] {
  const journal = journalRetenu(activities);
  const o = orienter(journal, undefined, Math.max(aujourdhui, ...journal.map((a) => a.endedAt ?? a.startedAt)));
  const s = o.sousChapitres.find((x) => x.key === sousChapitre);
  if (!s || !(s.situation === 'bloque' || (s.situation === 'a-consolider' && s.difficulte))) return [];
  const manquants = s.prerequis.filter((p): p is { key: string; situation: 'a-decouvrir' | 'a-consolider' } => p.situation === 'a-decouvrir' || p.situation === 'a-consolider');
  if (!manquants.length) return [];
  const directs = new Set(prerequisIndispensablesDirects(sousChapitre));
  // Les directs d'abord ; sinon le plus proche dans la chaîne (la liste va du plus fondamental au plus proche).
  const choisis = manquants.some((p) => directs.has(p.key)) ? manquants.filter((p) => directs.has(p.key)) : manquants.slice(-1);
  return choisis.slice(0, 2).flatMap((p) => {
    const sc = findSubChapter(p.key);
    if (!sc) return [];
    const seance = SEANCES.find((x) => x.sousChapitre === p.key);
    return [{ key: p.key, titre: sc.title.charAt(0).toUpperCase() + sc.title.slice(1), situation: p.situation, seance: seance ? { id: seance.id, titre: seance.titre } : null }];
  });
}
