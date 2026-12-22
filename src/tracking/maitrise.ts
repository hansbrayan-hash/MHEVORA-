import { CATALOGUE_ERREURS } from '@/content/parcours/catalogueErreurs';
import { erreur as erreurDuCatalogue, erreursParRegleLab, PREFIXE_CODE_CATALOGUE } from '@/content/parcours/erreurs';
import { DECKS, QUIZZES } from '@/content/practice';
import { liensDe } from '@/content/referentiel/correspondances';
import { SEANCES } from '@/content/seances';
import type { SubjectId } from '@/types/education';
import type { Activity } from './types';

/**
 * Ce qu'une preuve doit porter pour être qualifiée (PreuveBase de `objectives.ts` en est un cas) : défini ici
 * pour que chaque moteur d'unité puisse l'utiliser sans dépendance circulaire.
 */
export interface PreuveBase {
  activityId: string;
  kind: Activity['kind'];
  competencyId: string;
  itemId?: string;
  outcome: 'success' | 'partial' | 'failure';
  /** Autonome et constatée par MHÉVORA. */
  verified: boolean;
  selfReported: boolean;
  /** Situation (activité, précisée par « capacité/contexte » dans une séance : `contexteDePreuve`). */
  context: string;
  at: number;
}

/**
 * ÉTATS DE MAÎTRISE APRÈS L'ACQUISITION — mission « professeur de mathématiques », phase B.
 *
 * Ce module ne juge PAS l'acquisition : chaque unité (sous-chapitre, compétence, objectif, notion) garde son propre
 * jugement existant (seuils inchangés : 2 réussites / 2 jours pour la connaissance et la compréhension ; 3 réussites
 * autonomes, 2 situations, 2 jours pour l'application). Il ajoute deux choses, recalculées à partir du journal, sans
 * rien y écrire :
 *
 * 1. la QUALIFICATION de chaque preuve (R1 à R4, R11) — rien n'est supprimé, chaque preuve reçoit des qualités :
 *    - nouveauté : question nouvelle, variante (question posée À LA PLACE d'une autre lors d'un nouveau passage d'une
 *      séance ; le contenu garantit qu'elle change la situation, jamais seulement les nombres), ou déjà rencontrée ;
 *    - une réussite sur une question déjà rencontrée n'est JAMAIS une preuve d'acquisition (R2) ;
 *    - rétention : réussite autonome sur une question déjà rencontrée, au moins `retentionJours` jours après la
 *      précédente réponse à cette question (R3) ; elle entretient un acquis établi, sans jamais l'établir ni lever un
 *      doute ;
 *    - répétition rapprochée : moins de `retentionJours` jours après : ni maîtrise, ni rétention (R4). Si l'on ne sait
 *      pas si la correction avait été montrée (questionnaire, cartes), le contexte est marqué incomplet ;
 *    - raisonnement (capacité), situation (contexte) et épisode d'échec (énoncé dans une activité) ;
 *    - erreurs du catalogue CONFIRMÉES dans la même activité qui peuvent expliquer l'échec ;
 *    - la vitesse de réponse et l'absence de réponse ne sont jamais lues (R11).
 *
 * 2. le SUIVI après l'acquisition (R5 à R10) : établi → à revérifier → fragilisé, et les retours :
 *    - R5 : un échec pertinent sur un acquis établi ouvre « à revérifier » ; l'acquis historique reste ;
 *    - R6 : le doute est levé par une réussite autonome sur une question nouvelle ou une variante, un jour ULTÉRIEUR à
 *      l'échec. Jamais par une question déjà vue, même quand tout le contenu a été parcouru ;
 *    - R7 (Pc1) : fragilisé quand deux épisodes indépendants, dans deux raisonnements différents, deux situations
 *      distinctes et deux jours différents, tiennent dans la fenêtre glissante (`fenetreJours`). Deux échecs d'un même
 *      énoncé dans une activité, ou expliqués le même jour par la même erreur confirmée, forment un seul épisode ; deux
 *      échecs expliqués tous deux par la même erreur confirmée ne sont jamais deux difficultés distinctes ;
 *    - R8 (Pd-B) : accélérateur — une erreur confirmée (hors calcul et hors prérequis) et un AUTRE échec indépendant
 *      (autre épisode, autre énoncé, autre question, autre raisonnement, qui ne peut pas être expliqué par la même
 *      erreur), dans la fenêtre ;
 *    - R9 : retour de « fragilisé » à « établi » : 2 réussites autonomes, questions nouvelles ou variantes, 2 jours,
 *      2 situations, toutes après le dernier échec pertinent ;
 *    - R10 : une unité composée de plusieurs parties n'est fragilisée que si les deux échecs touchent deux parties
 *      distinctes ; sinon la partie concernée est signalée et l'unité reste « à revérifier ».
 *
 * Les preuves auto-déclarées (cartes « je savais ») ne changent jamais l'état : ni acquisition (déjà la règle
 * existante pour les niveaux exigeants), ni doute, ni retour.
 *
 * Ces règles sont propres à la pédagogie des MATHÉMATIQUES : elles ne s'appliquent qu'aux matières listées dans
 * `PARAMETRES_MAITRISE`. Pour les autres matières, rien ne change (le module n'est pas appelé).
 */

// ─── Paramètres (provisoires) ──────────────────────────────────────────────────

export interface ParametresMaitrise {
  /** Délai minimal (jours) entre deux réponses à la même question pour parler de rétention. Valeur provisoire. */
  retentionJours: number;
  /** Fenêtre glissante (jours) dans laquelle deux épisodes d'échec peuvent fragiliser un acquis. Valeur provisoire. */
  fenetreJours: number;
}

/**
 * Valeurs PROVISOIRES, à ajuster après les premiers retours d'élèves et les observations pédagogiques : ce ne sont pas
 * des vérités pédagogiques. Une matière absente de cette table garde exactement ses règles antérieures.
 */
export const PARAMETRES_MAITRISE: Partial<Record<SubjectId, ParametresMaitrise>> = {
  maths: { retentionJours: 3, fenetreJours: 30 },
};

export const parametresDe = (subjectId: SubjectId | null | undefined): ParametresMaitrise | null => (subjectId ? (PARAMETRES_MAITRISE[subjectId] ?? null) : null);

// ─── Dates ─────────────────────────────────────────────────────────────────────

const JOUR_MS = 86_400_000;
/** Numéro du jour local (même convention que le module des révisions). */
export const jourDe = (t: number) => {
  const d = new Date(t);
  return Math.round(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / JOUR_MS);
};

// ─── Index du contenu ──────────────────────────────────────────────────────────

/** Énoncé partagé (contexte) de chaque question de séance : « <séance>.<question> » → identifiant de l'énoncé. */
const ENONCE = new Map<string, string>();
/** Questions posées à la place d'une autre lors d'un nouveau passage (variantes déclarées par le contenu). */
const VARIANTES = new Set<string>();
/** Questions de séance qu'un nouveau passage pose à coup sûr (parcours et variantes) ; les autres n'y sont posées qu'après une erreur. */
const POSEES_A_CHAQUE_PASSAGE = new Set<string>();
const QUESTIONS_DE_SEANCE = new Set<string>();
for (const s of SEANCES) {
  for (const q of s.questions) {
    QUESTIONS_DE_SEANCE.add(`${s.id}.${q.id}`);
    if (q.contexte) ENONCE.set(`${s.id}.${q.id}`, `${s.id}#${q.contexte}`);
  }
  for (const liste of Object.values(s.variantes ?? {}))
    for (const v of liste) {
      VARIANTES.add(`${s.id}.${v}`);
      POSEES_A_CHAQUE_PASSAGE.add(`${s.id}.${v}`);
    }
  for (const e of s.deroule) if (e.kind === 'question') POSEES_A_CHAQUE_PASSAGE.add(`${s.id}.${e.id}`);
}

/**
 * Une activité refaite peut-elle poser cet élément sans qu'une erreur soit nécessaire ? Vrai pour une question de
 * questionnaire ; pour une séance, seulement pour ses questions de parcours et ses variantes.
 */
export const poseSansErreur = (itemId: string): boolean => !QUESTIONS_DE_SEANCE.has(itemId) || POSEES_A_CHAQUE_PASSAGE.has(itemId);

/** Éléments capables de révéler chaque erreur du catalogue (questions de séance, transferts, distracteurs). */
const REVELATRICES = new Map<string, Set<string>>();
const ajouter = (erreurId: string, itemId: string) => {
  let s = REVELATRICES.get(erreurId);
  if (!s) REVELATRICES.set(erreurId, (s = new Set()));
  s.add(itemId);
};
for (const e of CATALOGUE_ERREURS)
  for (const d of e.detection) {
    if (d.kind === 'seance') for (const q of d.questionIds) ajouter(e.id, `${d.seanceId}.${q}`);
    if (d.kind === 'distracteur') ajouter(e.id, d.itemId);
  }
for (const s of SEANCES)
  for (const h of s.hypotheses) {
    for (const q of s.questions) if (q.diagnostics?.some((x) => x.hypotheses.includes(h.id))) ajouter(h.erreurId, `${s.id}.${q.id}`);
    for (const t of h.transferts) ajouter(h.erreurId, `${s.id}.${t}`);
  }

/** L'élément peut-il révéler cette erreur du catalogue ? */
export const peutReveler = (erreurId: string, itemId: string | undefined): boolean => !!itemId && !!REVELATRICES.get(erreurId)?.has(itemId);

/** Éléments évalués du contenu : matière, compétence et sous-chapitres évalués (liens directs ou partiels). */
const ELEMENTS = new Map<string, { subjectId: SubjectId; competencyId: string; sousChapitres: string[] }>();
const evalues = (ref: string) => liensDe(ref).filter((l) => l.nature === 'directe' || l.nature === 'partielle').map((l) => l.sousChapitre);
for (const q of QUIZZES) for (const x of q.questions) ELEMENTS.set(`${q.id}.${x.id}`, { subjectId: q.subjectId, competencyId: x.competencyId, sousChapitres: evalues(`question:${q.id}.${x.id}`) });
for (const d of DECKS) for (const c of d.cards) ELEMENTS.set(`${d.id}.${c.id}`, { subjectId: d.subjectId, competencyId: c.competencyId, sousChapitres: evalues(`carte:${d.id}.${c.id}`) });
for (const s of SEANCES)
  for (const q of s.questions) if (q.evaluation) ELEMENTS.set(`${s.id}.${q.id}`, { subjectId: s.subjectId, competencyId: s.competencyId, sousChapitres: evalues(`tache:${s.id}.${q.id}`) });

/** L'élément relève-t-il d'une matière soumise à ces règles (mathématiques) ? */
export const elementSoumisAuxRegles = (itemId: string | undefined): boolean => !!itemId && !!parametresDe(ELEMENTS.get(itemId)?.subjectId);

/** Partie d'une unité composée que l'élément évalue : son sous-chapitre, s'il est unique ; sinon `null`. */
export const partieDeLElement = (itemId: string | undefined): string | null => {
  const scs = itemId ? ELEMENTS.get(itemId)?.sousChapitres : undefined;
  return scs?.length === 1 ? scs[0] : null;
};

/** Sous-chapitres évalués (liens directs ou partiels) par un élément. */
export const sousChapitresDeLElement = (itemId: string | undefined): string[] => (itemId ? [...(ELEMENTS.get(itemId)?.sousChapitres ?? [])] : []);

/** Sous-chapitres qu'au moins un élément du contenu évalue (directement ou partiellement). */
export const SOUS_CHAPITRES_EVALUES: ReadonlySet<string> = new Set([...ELEMENTS.values()].flatMap((v) => v.sousChapitres));

/** Éléments du contenu qui évaluent une compétence. */
export const elementsDeLaCompetence = (competencyId: string): string[] => [...ELEMENTS.entries()].filter(([, v]) => v.competencyId === competencyId).map(([k]) => k);

/**
 * Parties d'une unité : sous-chapitres distincts réellement évalués par ses éléments. Une unité n'est « composée »
 * (R10) que si au moins deux de ses parties sont évaluées par du contenu.
 */
export const partiesDuPerimetre = (itemIds: readonly string[]): string[] => [...new Set(itemIds.map(partieDeLElement).filter((x): x is string => !!x))].sort();

/**
 * Erreurs du catalogue IDENTIFIÉES dans une activité : code « erreur:<id> » (séance du professeur, après vérification)
 * ou règle du LAB qui constate exactement l'erreur. Les hypothèses (« hypothese:… », distracteurs) n'y sont jamais.
 */
export function erreursConfirmeesDe(a: Pick<Activity, 'errors' | 'refId'>): string[] {
  const out = new Set<string>();
  for (const err of a.errors) {
    if (err.code.startsWith(PREFIXE_CODE_CATALOGUE)) {
      const e = erreurDuCatalogue(err.code.slice(PREFIXE_CODE_CATALOGUE.length));
      if (e) out.add(e.id);
    } else if (err.code.startsWith('lab.') && a.refId) {
      const simulationId = a.refId.split(':')[0];
      for (const t of erreursParRegleLab(simulationId, err.code.slice('lab.'.length))) if (t.certitude === 'identifiee') out.add(t.erreur.id);
    }
  }
  return [...out];
}

/** Index des erreurs confirmées par activité d'un journal. */
export function indexDesErreursConfirmees(activities: readonly Activity[]): (activityId: string) => readonly string[] {
  const m = new Map<string, string[]>();
  for (const a of activities) {
    if (a.deleted || !a.errors.length) continue;
    const ids = erreursConfirmeesDe(a);
    if (ids.length) m.set(a.id, ids);
  }
  return (id) => m.get(id) ?? [];
}

/**
 * R2 pour des preuves déjà ramenées à l'essentiel (compétences, notions, objectifs) : pour un élément soumis aux règles,
 * seule la PREMIÈRE réponse peut être une preuve d'acquisition ; une réussite sur un élément déjà rencontré reste une
 * tentative réussie, mais n'est plus vérifiée. Les autres preuves sont rendues telles quelles. Copie triée par date.
 */
export function premiereReponseSeulement<T extends { itemId?: string; outcome: string; verified: boolean; at: number }>(items: readonly T[]): T[] {
  const vus = new Set<string>();
  return [...items]
    .sort((x, y) => x.at - y.at)
    .map((it) => {
      if (!elementSoumisAuxRegles(it.itemId)) return it;
      const deja = vus.has(it.itemId!);
      vus.add(it.itemId!);
      return deja && it.verified && it.outcome === 'success' ? { ...it, verified: false } : it;
    });
}

const CATEGORIE = new Map(CATALOGUE_ERREURS.map((e) => [e.id, e]));
/**
 * Une erreur de calcul, ou une erreur qui relève d'un prérequis à revoir, n'accélère jamais la fragilisation (R8) :
 * elle est localisée et oriente vers la remédiation du prérequis.
 */
export const accelereLaFragilisation = (erreurId: string): boolean => {
  const e = CATEGORIE.get(erreurId);
  return !!e && e.categorie !== 'calcul-manipulation' && !e.remediation.prerequisARevoir?.length;
};

// ─── Qualification ─────────────────────────────────────────────────────────────

export type Nouveaute = 'nouvelle' | 'variante' | 'deja-vue' | 'sans-element';

export interface PreuveQualifiee<P extends PreuveBase = PreuveBase> {
  preuve: P;
  /** Rang dans la liste triée (ordre du temps, puis ordre d'origine). */
  rang: number;
  jour: number;
  nouveaute: Nouveaute;
  /** Réussite ou échec autonome, constaté par MHÉVORA. */
  autonome: boolean;
  reussite: boolean;
  /** Peut fournir une preuve d'ACQUISITION (R2) : question nouvelle ou variante, ou preuve sans élément précis. */
  acquisition: boolean;
  /** Réussite de rétention (R3). */
  retention: boolean;
  /** Réponse à une question déjà rencontrée moins de `retentionJours` jours avant (R4). */
  repetitionRapprochee: boolean;
  /** Une information nécessaire à la qualification n'est pas enregistrée (rien n'est supposé). */
  contexteIncomplet: boolean;
  /** Échec qui compte pour le suivi (non auto-déclaré). */
  echecPertinent: boolean;
  raisonnement: string;
  situation: string;
  enonce: string | null;
  /** Épisode d'échec (identique pour deux échecs qui ne sont qu'une seule difficulté). */
  episode: string;
  /** Erreurs du catalogue confirmées dans la même activité et que cet élément peut révéler. */
  erreurs: string[];
}

/** Raisonnement et situation d'une preuve : capacité / contexte d'une séance, sinon l'élément et l'activité. */
function raisonnementEtSituation(p: PreuveBase): { raisonnement: string; situation: string } {
  const k = p.context.indexOf('#');
  if (k > 0) {
    const [capacite, contexte] = p.context.slice(k + 1).split('/');
    if (capacite && contexte) return { raisonnement: `capacite:${capacite}`, situation: `contexte:${contexte}` };
  }
  return { raisonnement: p.itemId ? `element:${p.itemId}` : `competence:${p.competencyId}`, situation: p.context };
}

/**
 * Qualifie les preuves d'une unité (R1 à R4). `erreursConfirmees(activityId)` : erreurs du catalogue identifiées dans
 * l'activité (jamais les simples hypothèses). Les preuves reçues ne sont jamais modifiées.
 */
export function qualifierPreuves<P extends PreuveBase>(
  preuves: readonly P[],
  params: ParametresMaitrise,
  erreursConfirmees: (activityId: string) => readonly string[] = () => [],
): PreuveQualifiee<P>[] {
  const triees = preuves.map((p, i) => ({ p, i })).sort((a, b) => a.p.at - b.p.at || a.i - b.i);
  const derniere = new Map<string, { at: number; kind: PreuveBase['kind'] }>();
  const out: PreuveQualifiee<P>[] = [];
  for (const [rang, { p }] of triees.entries()) {
    const jour = jourDe(p.at);
    const avant = p.itemId ? derniere.get(p.itemId) : undefined;
    const nouveaute: Nouveaute = !p.itemId ? 'sans-element' : avant ? 'deja-vue' : VARIANTES.has(p.itemId) ? 'variante' : 'nouvelle';
    const reussite = p.outcome === 'success';
    const autonome = p.verified && !p.selfReported;
    const ecart = avant ? jour - jourDe(avant.at) : null;
    const rapprochee = ecart !== null && ecart < params.retentionJours;
    // Une séance montre toujours la correction après une réponse : l'exposition est connue. Ailleurs, elle ne l'est pas.
    const correctionInconnue = !!avant && avant.kind !== 'exercise';
    const { raisonnement, situation } = raisonnementEtSituation(p);
    const enonce = p.itemId ? (ENONCE.get(p.itemId) ?? null) : null;
    const erreurs = reussite ? [] : erreursConfirmees(p.activityId).filter((e) => peutReveler(e, p.itemId));
    out.push({
      preuve: p,
      rang,
      jour,
      nouveaute,
      autonome,
      reussite,
      acquisition: nouveaute !== 'deja-vue',
      retention: reussite && autonome && nouveaute === 'deja-vue' && !rapprochee,
      repetitionRapprochee: rapprochee,
      contexteIncomplet: rapprochee && correctionInconnue,
      echecPertinent: !reussite && !p.selfReported,
      raisonnement,
      situation,
      enonce,
      episode: `${p.activityId}|${enonce ?? p.itemId ?? p.competencyId}`,
      erreurs,
    });
    if (p.itemId) derniere.set(p.itemId, { at: p.at, kind: p.kind });
  }
  // Deux échecs expliqués le même jour par la même erreur confirmée : un seul épisode (R7).
  const parent = new Map<string, string>();
  const racine = (x: string): string => {
    const y = parent.get(x) ?? x;
    return y === x ? x : racine(y);
  };
  const echecs = out.filter((q) => q.echecPertinent);
  for (const a of echecs)
    for (const b of echecs)
      if (a.rang < b.rang && a.jour === b.jour && a.erreurs.some((e) => b.erreurs.includes(e))) parent.set(racine(b.episode), racine(a.episode));
  for (const q of out) q.episode = racine(q.episode);
  return out;
}

/**
 * Preuves prêtes pour le jugement d'ACQUISITION de l'unité (R2) : une réussite sur une question déjà rencontrée reste
 * une tentative réussie, mais n'est plus vérifiée (ni réussite comptée, ni situation, ni jour). Copies ; ordre du temps.
 */
export function preuvesPourAcquisition<P extends PreuveBase>(qualifiees: readonly PreuveQualifiee<P>[]): P[] {
  return qualifiees.map((q) => (q.reussite && q.preuve.verified && !q.acquisition ? { ...q.preuve, verified: false } : q.preuve));
}

// ─── Suivi après l'acquisition ─────────────────────────────────────────────────

export type StatutMaitrise = 'non-etabli' | 'etabli' | 'a-reverifier' | 'fragilise';

export type Regle = 'acquisition' | 'R5-echec-isole' | 'R6-doute-leve' | 'R7-Pc1' | 'R8-Pd-B' | 'R9-retour' | 'R10-partie-locale';

export interface Transition {
  de: StatutMaitrise;
  vers: StatutMaitrise;
  at: number;
  regle: Regle;
  /** Rangs des preuves qui justifient la transition (traçabilité). */
  preuves: number[];
}

export interface SuiviMaitrise {
  statut: StatutMaitrise;
  /** Moment de la première acquisition (l'acquis historique ; il n'est jamais effacé). */
  etabliLe: number | null;
  /** Moment de la dernière transition vers « établi » (acquisition, doute levé ou retour). */
  retabliLe: number | null;
  /** Moment du dernier échec pertinent après l'acquisition. */
  dernierEchec: number | null;
  /** Parties de l'unité touchées par un échec qui n'a pas suffi à fragiliser l'unité entière (R10). */
  partiesFragiles: string[];
  /** Réussites de rétention observées depuis l'ouverture du doute : signal favorable, sans effet sur l'état (R3, R6). */
  signauxFavorables: number;
  /** Preuves dont le contexte est incomplet (correction non enregistrée). */
  contextesIncomplets: number;
  historique: Transition[];
}

export interface OptionsSuivi<P extends PreuveBase> {
  params: ParametresMaitrise;
  /**
   * L'unité est-elle acquise d'après son propre jugement, avec les preuves d'acquisition des `k + 1` premières preuves
   * qualifiées ? Appelé seulement tant que l'unité n'a jamais été établie.
   */
  acquiseApres: (k: number) => boolean;
  /** Partie de l'unité qu'une preuve concerne (unité composée, R10) ; absent : unité d'un seul tenant. */
  partie?: (q: PreuveQualifiee<P>) => string | null;
}

/** Deux échecs sont-ils deux difficultés réellement distinctes (règle commune à Pc1 et Pd-B) ? */
const distincts = (a: PreuveQualifiee, b: PreuveQualifiee) =>
  a.episode !== b.episode &&
  a.raisonnement !== b.raisonnement &&
  (a.preuve.itemId === undefined || a.preuve.itemId !== b.preuve.itemId) &&
  (a.enonce === null || a.enonce !== b.enonce) &&
  // Deux manifestations d'une même erreur confirmée ne sont pas deux difficultés.
  !a.erreurs.some((e) => b.erreurs.includes(e));

/** Pc1 (R7) : deux épisodes indépendants, raisonnements, situations et jours différents, dans la fenêtre. */
const pc1 = (a: PreuveQualifiee, b: PreuveQualifiee, fenetre: number) =>
  distincts(a, b) && a.situation !== b.situation && a.jour !== b.jour && Math.abs(a.jour - b.jour) <= fenetre;

/** Pd-B (R8) : `a` porte une erreur confirmée qui accélère, `b` est un autre échec indépendant qu'elle n'explique pas. */
const pdb = (a: PreuveQualifiee, b: PreuveQualifiee, fenetre: number) =>
  Math.abs(a.jour - b.jour) <= fenetre &&
  distincts(a, b) &&
  a.erreurs.some((e) => accelereLaFragilisation(e) && !peutReveler(e, b.preuve.itemId));

/**
 * Suit l'état d'une unité preuve après preuve (déterministe : mêmes preuves → même suivi). Rien n'est supprimé : le
 * moment de la première acquisition reste connu quel que soit l'état actuel.
 */
export function suivreMaitrise<P extends PreuveBase>(qualifiees: readonly PreuveQualifiee<P>[], opts: OptionsSuivi<P>): SuiviMaitrise {
  const { fenetreJours } = opts.params;
  const partie = opts.partie ?? (() => null);
  const s: SuiviMaitrise = { statut: 'non-etabli', etabliLe: null, retabliLe: null, dernierEchec: null, partiesFragiles: [], signauxFavorables: 0, contextesIncomplets: 0, historique: [] };
  /** Échecs pertinents depuis le dernier passage à « établi » (ceux d'avant ont été surmontés). */
  let echecs: PreuveQualifiee<P>[] = [];
  /** Réussites recevables pour le retour depuis « fragilisé » (après le dernier échec). */
  let retour: PreuveQualifiee<P>[] = [];
  const passer = (vers: StatutMaitrise, q: PreuveQualifiee<P>, regle: Regle, preuves: number[]) => {
    s.historique.push({ de: s.statut, vers, at: q.preuve.at, regle, preuves });
    s.statut = vers;
    if (vers === 'etabli') {
      s.retabliLe = q.preuve.at;
      s.etabliLe ??= q.preuve.at;
      echecs = [];
      retour = [];
      s.partiesFragiles = [];
      s.signauxFavorables = 0;
    }
  };

  for (const [k, q] of qualifiees.entries()) {
    if (q.contexteIncomplet) s.contextesIncomplets++;
    if (s.statut === 'non-etabli') {
      if (q.reussite && opts.acquiseApres(k)) passer('etabli', q, 'acquisition', [q.rang]);
      continue;
    }
    if (q.preuve.selfReported) continue; // une auto-déclaration ne change jamais l'état

    if (q.echecPertinent) {
      s.dernierEchec = q.preuve.at;
      retour = [];
      if (s.statut === 'fragilise') {
        echecs.push(q);
        continue;
      }
      // Fenêtre glissante : seuls les échecs récents comptent avec celui-ci.
      const recents = echecs.filter((x) => q.jour - x.jour <= fenetreJours);
      let fragilise: { regle: Regle; avec: PreuveQualifiee<P> } | null = null;
      let local: string | null = null;
      for (const x of recents) {
        const regle: Regle | null = pdb(q, x, fenetreJours) || pdb(x, q, fenetreJours) ? 'R8-Pd-B' : pc1(x, q, fenetreJours) ? 'R7-Pc1' : null;
        if (!regle) continue;
        const pa = partie(x);
        const pb = partie(q);
        // Unité composée : deux parties distinctes sont nécessaires (R10).
        if (opts.partie && (pa === null || pb === null || pa === pb)) {
          local = pb ?? pa;
          continue;
        }
        fragilise = { regle, avec: x };
        break;
      }
      echecs.push(q);
      if (fragilise) passer('fragilise', q, fragilise.regle, [fragilise.avec.rang, q.rang]);
      else {
        if (local && !s.partiesFragiles.includes(local)) s.partiesFragiles.push(local);
        if (s.statut === 'etabli') passer('a-reverifier', q, local ? 'R10-partie-locale' : 'R5-echec-isole', [q.rang]);
      }
      continue;
    }

    if (!q.reussite) continue;
    if (q.retention) {
      if (s.statut !== 'etabli') s.signauxFavorables++;
      continue;
    }
    const recevable = q.autonome && q.acquisition && (s.dernierEchec === null || q.jour > jourDe(s.dernierEchec));
    if (s.statut === 'a-reverifier') {
      if (recevable) passer('etabli', q, 'R6-doute-leve', [q.rang]);
      continue;
    }
    if (s.statut === 'fragilise') {
      if (!(q.autonome && q.acquisition) || (s.dernierEchec !== null && q.preuve.at <= s.dernierEchec)) continue;
      retour.push(q);
      const paire = retour.find((x) => x.jour !== q.jour && x.situation !== q.situation);
      if (paire) passer('etabli', q, 'R9-retour', [paire.rang, q.rang]);
    }
  }
  return s;
}

/**
 * Suivi d'une unité quelconque (compétence, notion, objectif) : qualification, puis suivi. `acquise(preuves)` : le
 * jugement d'acquisition propre à l'unité, appliqué aux preuves d'acquisition (R2 déjà appliquée). `parties` : parties
 * évaluées de l'unité (R10) ; une seule ou aucune : unité d'un seul tenant.
 */
export function suivreUnite<P extends PreuveBase>(
  preuves: readonly P[],
  params: ParametresMaitrise,
  acquise: (preuves: P[]) => boolean,
  erreursConfirmees: (activityId: string) => readonly string[],
  parties: readonly string[] = [],
): SuiviMaitrise {
  const qualifiees = qualifierPreuves(preuves, params, erreursConfirmees);
  const pourAcquisition = preuvesPourAcquisition(qualifiees);
  return suivreMaitrise(qualifiees, {
    params,
    acquiseApres: (k) => acquise(pourAcquisition.slice(0, k + 1)),
    ...(parties.length > 1 ? { partie: (q: PreuveQualifiee<P>) => partieDeLElement(q.preuve.itemId) } : {}),
  });
}

/** L'unité compte comme acquise pour les prérequis et l'affichage : établie, même avec un doute à lever. */
export const estAcquis = (s: SuiviMaitrise | null | undefined): boolean => !!s && (s.statut === 'etabli' || s.statut === 'a-reverifier');
