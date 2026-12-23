import { correspond, lireClassement, PHRASE_PAS_ATTENDUE, PHRASE_A_TOI, PHRASE_REPONSE_NOTEE, PHRASE_REPRENDRE, statut, verifier } from './diagnostic';
import type { Action, Diagnostic, EtatSeance, Hypothese, Moment, ObservationHypothese, Question, Role, Seance } from './types';

/**
 * MOTEUR DE SÉANCE — pur, sans horloge, sans écran.
 *
 * L'état est une fonction des seules ACTIONS de l'élève (réponses, « continuer », « je n'ai pas compris », « montre-moi
 * un exemple », « aide », « je ne sais pas »), rejouées dans l'ordre. Les instants (`at`) ne servent qu'à dater les
 * preuves et les observations : ni le temps de réponse ni la vitesse n'interviennent dans le choix du moment suivant,
 * du niveau ou de la difficulté.
 *
 * Après une réponse fausse à une question du parcours :
 *  1. les hypothèses suggérées par la réponse reçoivent un premier indice (statut « possible ») ;
 *     si AUCUNE erreur connue ne correspond, une question courte sur le raisonnement est posée (M1) ; sa réponse peut
 *     suggérer une hypothèse, sinon la cause reste inconnue — rien n'est inventé ;
 *  2. des sondes vérifient chaque hypothèse, une à une, tant qu'elle n'est ni écartée ni suffisamment confirmée ;
 *  3. une hypothèse renforcée (ou confirmée) reçoit une explication ciblée puis une question de transfert ;
 *     un transfert raté relance une autre approche et un autre transfert (2 cycles au plus) ;
 *     une réussite fait passer la difficulté « en cours de résolution », sans l'effacer (D2) ;
 *  4. sans hypothèse retenue, le message dit exactement ce qui s'est passé (non reconnue, non vérifiée, écartée,
 *     vérifications sans conclusion — D1), puis le professeur accompagne quand même : démarche guidée et nouveau cas (M1).
 * « Je ne sais pas » (M2) n'est ni une réussite ni une erreur : vérification d'un prérequis ou démarche guidée, puis la
 * question est reposée (réponse alors comptée « avec aide »). Une réussite avec aide est suivie, quand la séance en a
 * un, d'un nouveau cas sans indice dans une autre situation (M3).
 */

export class ActionRefusee extends Error {}

type MomentQuestion = Extract<Moment, { kind: 'question' }>;

const question = (s: Seance, id: string): Question => {
  const q = s.questions.find((x) => x.id === id);
  if (!q) throw new Error(`question inconnue : ${id}`);
  return q;
};
const hypothese = (s: Seance, id: string): Hypothese => {
  const h = s.hypotheses.find((x) => x.id === id);
  if (!h) throw new Error(`hypothèse inconnue : ${id}`);
  return h;
};
const explication = (s: Seance, id: string) => {
  const e = s.explications.find((x) => x.id === id);
  if (!e) throw new Error(`explication inconnue : ${id}`);
  return e;
};

const dire = (e: EtatSeance, texte: string) => {
  e.fil.push({ kind: 'diagnostic', texte });
};

/** Le moment devient le moment courant : il s'inscrit dans le fil. */
function lancer(e: EtatSeance, m: Moment) {
  e.courant = m;
  if (m.kind === 'explication') {
    e.fil.push({ kind: 'explication', id: m.id, approche: m.approche, ...(m.ciblee ? { ciblee: m.ciblee } : {}), ...(m.guidee ? { guidee: m.guidee } : {}), ...(m.rappel ? { rappel: true } : {}) });
    e.approches[m.id] = Math.max(e.approches[m.id] ?? 0, m.approche);
    // Démarche guidée : l'exemple résolu est montré d'office.
    if (m.guidee && m.exemple) e.fil.push({ kind: 'exemple', id: m.id });
  } else if (m.kind === 'question') e.fil.push({ kind: 'question', id: m.id, role: m.role, ...(m.reprise ? { reprise: true } : {}) });
}

function suivant(s: Seance, e: EtatSeance) {
  const m = e.file.shift();
  if (m) return lancer(e, m);
  const etape = s.deroule[e.position];
  if (!etape) return lancer(e, { kind: 'fin' });
  e.position++;
  if (etape.kind === 'explication') return lancer(e, { kind: 'explication', id: etape.id, approche: e.approches[etape.id] ?? 0, exemple: false });
  const id = choisirQuestion(s, e, etape.id);
  if (id !== etape.id) (e.remplacees ??= {})[etape.id] = id;
  lancer(e, { kind: 'question', id, role: 'principale', aide: false, repondu: false });
}

/**
 * Question posée pour une étape du parcours. Premier passage (ou séance sans variantes) : la question elle-même.
 * Passages suivants : la première des questions (elle-même, puis ses variantes) que l'élève n'a pas encore vue lors des
 * passages précédents ; si toutes ont été vues, la question elle-même (elle ne comptera alors qu'une fois pour la
 * maîtrise : voir l'objectif de la séance).
 */
function choisirQuestion(s: Seance, e: EtatSeance, id: string): string {
  const variantes = s.variantes?.[id];
  if (!variantes?.length || !e.dejaPosees?.length) return id;
  const vues = new Set(e.dejaPosees);
  return [id, ...variantes].find((c) => !vues.has(c) && !posee(e, c)) ?? id;
}

/** Question du parcours dont `id` est une variante (sinon `id` lui-même). */
export function etapeDe(s: Seance, id: string): string {
  return Object.entries(s.variantes ?? {}).find(([, vs]) => vs.includes(id))?.[0] ?? id;
}

/**
 * Démarre une séance. `dejaPosees` : questions évaluées déjà posées lors des passages précédents (l'écran les lit dans
 * le journal) ; elles ne servent qu'à choisir des variantes, jamais à juger l'élève.
 */
export function demarrer(s: Seance, opts: { dejaPosees?: readonly string[] } = {}): EtatSeance {
  const e: EtatSeance = { seanceId: s.id, actions: [], courant: { kind: 'fin' }, position: 0, file: [], fil: [], reponses: {}, indices: {}, diagnostics: [], approches: {}, redemandees: {}, neSaitPas: [] };
  if (opts.dejaPosees?.length) e.dejaPosees = [...opts.dejaPosees];
  suivant(s, e);
  return e;
}

const posee = (e: EtatSeance, id: string) => e.fil.some((x) => x.kind === 'question' && x.id === id);

/** Observation d'une hypothèse : toujours ajoutée à l'historique ; seuls « pour » et « contre » comptent dans le statut. */
function observer(e: EtatSeance, h: string, sens: ObservationHypothese['sens'], questionId: string, role: Role, at: number) {
  const ih = (e.indices[h] ??= { pour: [], contre: [] });
  (ih.historique ??= []).push({ questionId, role, sens, at });
  if ((sens === 'pour' || sens === 'contre') && !ih[sens].includes(questionId)) ih[sens].push(questionId);
}

/** Au moins une question de vérification de cette hypothèse a reçu une réponse (sinon, on ne dit pas « vérifiée »). */
export const verifiee = (e: EtatSeance, h: string) => !!e.indices[h]?.historique?.some((o) => o.role === 'sonde' && o.sens !== 'sans-reponse');

/** Moment d'explication : l'approche suivante de celle déjà vue (on ne répète pas la même façon d'expliquer). */
function expliquer(s: Seance, e: EtatSeance, id: string, extra: { ciblee?: string; guidee?: string; exemple?: boolean } = {}): Moment {
  const ex = explication(s, id);
  const deja = e.approches[ex.id];
  const approche = deja === undefined ? 0 : Math.min(deja + 1, ex.approches.length - 1);
  return { kind: 'explication', id: ex.id, approche, exemple: !!extra.exemple, ...(extra.ciblee ? { ciblee: extra.ciblee } : {}), ...(extra.guidee ? { guidee: extra.guidee } : {}) };
}

/** Explication du parcours qui précède la question (la notion qu'elle travaille). */
export function section(s: Seance, questionId: string): string | null {
  const etape = etapeDe(s, questionId);
  const k = s.deroule.findIndex((d) => d.kind === 'question' && d.id === etape);
  for (let j = k - 1; j >= 0; j--) if (s.deroule[j].kind === 'explication') return s.deroule[j].id;
  return null;
}

/**
 * Retour du propriétaire (23 décembre 2026) : « quand tu rates, on clarifie d'abord le point d'où l'on part, et
 * seulement ensuite on te pose une question ». Avant la première question qui suit une erreur, l'explication
 * principale de la notion est remontrée (rappel du cours, approche 0).
 */
function rappelerAvant(s: Seance, e: EtatSeance, questionId: string) {
  const id = section(s, questionId);
  if (id) e.file.unshift({ kind: 'explication', id, approche: 0, exemple: false, rappel: true });
}

/** Démarche guidée pour une question du parcours : une autre approche de sa notion, avec l'exemple résolu. */
function demarche(s: Seance, e: EtatSeance, questionId: string): Moment | null {
  const id = section(s, questionId);
  return id ? expliquer(s, e, id, { guidee: questionId, exemple: true }) : null;
}

/** Prochain nouveau cas (autre situation) d'une question du parcours, pas encore posé. */
function nouveauCas(s: Seance, e: EtatSeance, questionId: string, role: 'nouveau-cas' | 'autonomie'): MomentQuestion | null {
  const id = question(s, questionId).accompagnement?.nouveauxCas.find((t) => !posee(e, t));
  return id ? { kind: 'question', id, role, aide: false, repondu: false, origine: questionId } : null;
}

const reprise = (questionId: string): MomentQuestion => ({ kind: 'question', id: questionId, role: 'principale', aide: true, repondu: false, reprise: true });

/**
 * Correction différée : montrée une seule fois, dès que les questions de diagnostic sont finies (analyse faite),
 * avant toute explication. D'abord la question fausse, puis les questions de diagnostic ratées.
 */
function corriger(s: Seance, e: EtatSeance, d: Diagnostic) {
  if (d.corrige || !d.aMontrer) return;
  d.corrige = true;
  for (const id of d.aMontrer) e.fil.push({ kind: 'retour', id, texte: question(s, id).retourFaux, ton: 'neutre', correction: true });
}

/** Cause inconnue (M1) : on n'abandonne pas l'élève — démarche guidée, puis un nouveau cas dans une autre situation. */
function accompagner(s: Seance, e: EtatSeance, d: Diagnostic) {
  corriger(s, e, d);
  const cas = nouveauCas(s, e, d.questionId, 'nouveau-cas');
  if (!cas) return dire(e, 'Je note ce point dans ton suivi : on le reverra lors d’une prochaine séance.');
  const guide = demarche(s, e, d.questionId);
  d.accompagnement = 'propose';
  dire(e, 'Voici la démarche pas à pas. Ensuite, essaie seul sur un autre cas.');
  e.file.unshift(...(guide ? [guide] : []), cas);
}

/**
 * Erreur non reconnue, après la question de raisonnement : on continue la méthode du cours avec l'élève, une étape à la
 * fois (questions de guidage, chacune expliquée aussitôt), puis on lui repose la question du départ pour qu'il arrive
 * lui-même au résultat. La correction complète ne vient que s'il se trompe encore.
 */
/** Dernière étape guidée faite : on annonce que l'élève reprend lui-même la question du départ. */
function annoncerReprise(e: EtatSeance, m: MomentQuestion) {
  const suivant = e.file[0];
  if (m.origine && suivant?.kind === 'question' && suivant.id === m.origine && suivant.reprise) dire(e, PHRASE_A_TOI);
}

function guider(s: Seance, e: EtatSeance, d: Diagnostic) {
  const etapes = (question(s, d.questionId).accompagnement?.guidage ?? []).filter((id) => !posee(e, id));
  d.corrige = true;
  if (!etapes.length) dire(e, PHRASE_A_TOI);
  e.file.unshift(
    ...etapes.map((id): MomentQuestion => ({ kind: 'question', id, role: 'raisonnement', aide: false, repondu: false, origine: d.questionId })),
    reprise(d.questionId),
  );
}

/** Fin d'un diagnostic sans hypothèse retenue : la conclusion dit exactement ce qui s'est passé (D1), puis on accompagne. */
function conclureSansCause(s: Seance, e: EtatSeance, d: Diagnostic) {
  const actives = d.hypotheses.filter((id) => statut(e.indices[id]) !== 'peu-probable');
  d.conclusion = !d.hypotheses.length ? 'non-reconnue' : !actives.length ? 'ecartee' : actives.some((id) => !verifiee(e, id)) ? 'non-verifiee' : 'indeterminee';
  accompagner(s, e, d);
}

/** Pose la prochaine sonde utile ; sinon conclut le diagnostic. */
function avancerDiagnostic(s: Seance, e: EtatSeance, d: Diagnostic) {
  while (d.aSonder.length) {
    const h = hypothese(s, d.aSonder[0]);
    const st = statut(e.indices[h.id]);
    const prochaine = h.sondes.find((id) => !posee(e, id));
    if (st === 'peu-probable' || st === 'confirmee' || !prochaine) {
      d.aSonder.shift();
      continue;
    }
    e.file.unshift({ kind: 'question', id: prochaine, role: 'sonde', aide: false, repondu: false, hypothese: h.id });
    return;
  }
  // Vérifications terminées : bilan prudent de chaque piste, sans annoncer une vérification qui n'a pas eu lieu.
  corriger(s, e, d);
  const retenues = d.hypotheses.filter((id) => ['renforcee', 'confirmee'].includes(statut(e.indices[id])));
  if (!retenues.length) return conclureSansCause(s, e, d);
  const insere: Moment[] = [];
  for (const id of retenues) {
    const h = hypothese(s, id);
    const transfert = h.transferts.find((t) => !posee(e, t));
    if (!transfert) {
      dire(e, 'Je n’ai plus de nouveau cas à te proposer sur ce point aujourd’hui : il sera réévalué lors d’une prochaine séance.');
      continue;
    }
    d.cycles[id] = 1;
    insere.push(expliquer(s, e, h.explication, { ciblee: h.id }), { kind: 'question', id: transfert, role: 'transfert', aide: false, repondu: false, hypothese: id });
  }
  e.file.unshift(...insere);
}

const hypothesesDe = (q: Question, valeur: string) => [...new Set((q.diagnostics ?? []).filter((dg) => correspond(q, valeur, dg.si)).flatMap((dg) => dg.hypotheses))];

/** Réponse fausse à une question du parcours : hypothèses connues, sinon question de raisonnement (M1). */
function diagnostiquer(s: Seance, e: EtatSeance, q: Question, valeur: string, at: number) {
  const hyps = hypothesesDe(q, valeur);
  const d: Diagnostic = { questionId: q.id, hypotheses: hyps, aSonder: [...hyps], cycles: {}, aMontrer: [q.id] };
  e.diagnostics.push(d);
  if (!hyps.length) {
    const r = q.accompagnement?.raisonnement;
    if (r && !posee(e, r)) {
      d.raisonnement = r;
      dire(e, PHRASE_REPRENDRE);
      e.file.unshift({ kind: 'question', id: r, role: 'raisonnement', aide: false, repondu: false, origine: q.id });
      rappelerAvant(s, e, q.id);
      return;
    }
    return conclureSansCause(s, e, d);
  }
  for (const h of hyps) observer(e, h, 'pour', q.id, 'principale', at);
  avancerDiagnostic(s, e, d);
  const prochain = e.file[0];
  if (prochain?.kind === 'question' && prochain.role === 'sonde') rappelerAvant(s, e, q.id);
}

const diagnosticEnCours = (e: EtatSeance, h: string) => [...e.diagnostics].reverse().find((x) => x.hypotheses.includes(h) && !x.conclusion);
const diagnosticDuTransfert = (e: EtatSeance, h: string) => [...e.diagnostics].reverse().find((x) => h in x.cycles)!;
const diagnosticDuRaisonnement = (e: EtatSeance, id: string) => [...e.diagnostics].reverse().find((x) => x.raisonnement === id && !x.conclusion);
/** Accompagnement d'une erreur inconnue : diagnostic dont c'est le nouveau cas. */
const diagnosticAccompagne = (e: EtatSeance, origine: string) => [...e.diagnostics].reverse().find((x) => x.questionId === origine && x.accompagnement === 'propose');

/** Transfert raté (ou « je ne sais pas ») : autre approche et autre cas, 2 cycles au plus. */
function apresTransfertRate(s: Seance, e: EtatSeance, d: Diagnostic, h: Hypothese) {
  if (d.suivi?.[h.id] !== 'reussi') (d.suivi ??= {})[h.id] = 'echoue';
  const cycles = d.cycles[h.id] ?? 1;
  const autre = h.transferts.find((t) => !posee(e, t));
  if (cycles < 2 && autre) {
    d.cycles[h.id] = cycles + 1;
    dire(e, 'Ce n’est pas encore ça. Je te l’explique autrement, puis on réessaie sur un autre cas.');
    e.file.unshift(expliquer(s, e, h.explication, { ciblee: h.id }), { kind: 'question', id: autre, role: 'transfert', aide: false, repondu: false, hypothese: h.id });
  } else {
    d.conclusion = 'travaillee';
    dire(e, 'Cette difficulté persiste aujourd’hui. Je la note dans ton suivi et on y reviendra lors d’une prochaine séance : on n’insiste pas davantage.');
  }
}

/** Réussite avec aide (M3) : un nouveau cas sans indice, dans une autre situation, quand la séance en a un. */
function verifierAutonomie(s: Seance, e: EtatSeance, q: Question) {
  const cas = nouveauCas(s, e, q.id, 'autonomie');
  if (!cas) return;
  dire(e, 'Réussi avec de l’aide : c’est noté comme une réussite aidée. Essaie maintenant seul, sur un cas différent, sans indice.');
  e.file.unshift(cas);
}

/** Après la question de prérequis : démarche guidée si la base est là, sinon la base est réexpliquée ; puis la question est reposée. */
function apresPrerequis(s: Seance, e: EtatSeance, m: MomentQuestion, base: boolean) {
  const origine = m.origine!;
  const p = question(s, origine).accompagnement?.prerequis;
  if (base || !p) {
    dire(e, 'Tu as la base. Voici la démarche pas à pas, puis je te repose la question.');
    const guide = demarche(s, e, origine);
    e.file.unshift(...(guide ? [guide] : []), reprise(origine));
  } else {
    dire(e, 'Il manque une base dont cette question a besoin : je te la réexplique, puis je te repose la question.');
    e.file.unshift(expliquer(s, e, p.explication), reprise(origine));
  }
}

/**
 * Classement faux : dire d'abord ce qui est bien placé, puis ce qui est à revoir (retour du propriétaire, 22/12),
 * sans dire encore où va l'élément mal placé (la correction vient après l'analyse).
 */
function bilanClassement(q: Question, valeur: string): string | undefined {
  if (q.format.kind !== 'classement') return undefined;
  const f = q.format;
  const v = lireClassement(valeur, f.elements.length, f.categories.map((c) => c.id));
  if (!v) return undefined;
  const bien = f.elements.filter((_, k) => v[k] === f.attendu[k]);
  const revoir = f.elements.filter((_, k) => v[k] !== f.attendu[k]);
  if (!revoir.length) return undefined;
  const liste = (l: string[]) => l.map((x) => `« ${x} »`).join(', ');
  return bien.length
    ? `Tu as bien placé ${liste(bien)}. ${revoir.length > 1 ? 'Sont à revoir' : 'Est à revoir'} : ${liste(revoir)}.`
    : `Aucun élément n’est encore à sa place. À revoir : ${liste(revoir)}.`;
}

function repondre(s: Seance, e: EtatSeance, m: MomentQuestion, valeur: string, at: number) {
  const q = question(s, m.id);
  const v = verifier(q, valeur);
  e.fil.push({ kind: 'reponse', id: q.id, valeur, affichage: v.affichage, verdict: v.verdict });
  if (v.verdict === 'a-reecrire') {
    // Saisie illisible ou non terminée : on redemande, rien n'est compté (mais c'est noté pour le bilan).
    e.redemandees[q.id] = (e.redemandees[q.id] ?? 0) + 1;
    e.fil.push({ kind: 'retour', id: q.id, texte: v.message, ton: 'neutre' });
    return;
  }
  m.repondu = true;
  const juste = v.verdict === 'juste';
  if (q.evaluation && !e.reponses[q.id]) e.reponses[q.id] = { premier: v.verdict, affichage: v.affichage, aide: m.aide, at, role: m.role, ...(m.origine ? { origine: m.origine } : {}) };
  // Ordre correction / diagnostic : une réponse fausse du parcours est signalée sans la solution ; une question de
  // diagnostic (vérification, raisonnement) est seulement notée. Les corrections viennent après l'analyse (corriger).
  const enDiagnostic = m.role === 'sonde' ? diagnosticEnCours(e, m.hypothese!) : undefined;
  if (m.role === 'raisonnement') {
    // Étape de la méthode (raisonnement, puis guidage) : l'élève reçoit tout de suite l'explication de l'étape, avec le
    // pourquoi de sa réponse si elle est fausse ; c'est la transition vers l'étape suivante.
    const pourquoi = juste ? '' : ((q.pourquoiFaux ?? []).find((p) => correspond(q, valeur, p.si))?.texte ?? '');
    e.fil.push({ kind: 'retour', id: q.id, texte: juste ? q.retourJuste : [pourquoi, q.retourFaux].filter(Boolean).join(' '), ton: juste ? 'juste' : 'faux' });
  } else if (enDiagnostic) {
    e.fil.push({ kind: 'retour', id: q.id, texte: PHRASE_REPONSE_NOTEE, ton: 'neutre' });
    if (!juste) enDiagnostic.aMontrer = [...(enDiagnostic.aMontrer ?? []), q.id];
  } else if (m.role === 'principale' && !juste) {
    // Classement : un « pourquoi » par élément mal placé ; sinon le premier qui correspond.
    const touches = (q.pourquoiFaux ?? []).filter((p) => correspond(q, valeur, p.si)).map((p) => p.texte);
    const pourquoi = (q.format.kind === 'classement' ? touches : touches.slice(0, 1)).join(' ');
    const bilan = bilanClassement(q, valeur);
    e.fil.push({ kind: 'retour', id: q.id, texte: [bilan ?? PHRASE_PAS_ATTENDUE, pourquoi].filter(Boolean).join(' '), ton: 'faux' });
  }
  else e.fil.push({ kind: 'retour', id: q.id, texte: juste ? q.retourJuste : q.retourFaux, ton: juste ? 'juste' : 'faux' });

  switch (m.role) {
    case 'sonde': {
      const h = m.hypothese!;
      const pour = !juste && !!q.sonde?.pour.some((p) => correspond(q, valeur, p));
      observer(e, h, juste ? 'contre' : pour ? 'pour' : 'neutre', q.id, 'sonde', at);
      const d = diagnosticEnCours(e, h);
      if (d) avancerDiagnostic(s, e, d);
      return;
    }
    case 'raisonnement': {
      const d = diagnosticDuRaisonnement(e, q.id);
      if (!d) return annoncerReprise(e, m);
      const hyps = juste ? [] : hypothesesDe(q, valeur);
      if (!hyps.length) {
        d.conclusion = 'non-reconnue';
        return guider(s, e, d);
      }
      d.hypotheses = hyps;
      d.aSonder = [...hyps];
      for (const h of hyps) observer(e, h, 'pour', q.id, 'raisonnement', at);
      return avancerDiagnostic(s, e, d);
    }
    case 'prerequis':
      return apresPrerequis(s, e, m, juste);
    case 'transfert': {
      const h = hypothese(s, m.hypothese!);
      const d = diagnosticDuTransfert(e, h.id);
      if (juste) {
        (d.suivi ??= {})[h.id] = 'reussi';
        observer(e, h.id, 'reussite', q.id, 'transfert', at);
        d.conclusion = 'travaillee';
        dire(e, 'Cette fois, c’est juste : cette difficulté est en cours de résolution. Une seule réussite ne l’efface pas : il faudra la réussir encore un autre jour.');
        return;
      }
      observer(e, h.id, 'echec', q.id, 'transfert', at);
      for (const dg of q.diagnostics ?? []) if (dg.hypotheses.includes(h.id) && correspond(q, valeur, dg.si)) observer(e, h.id, 'pour', q.id, 'transfert', at);
      return apresTransfertRate(s, e, d, h);
    }
    case 'nouveau-cas': {
      const d = diagnosticAccompagne(e, m.origine!);
      if (d) d.accompagnement = juste ? 'reussi' : 'echoue';
      return dire(e, juste ? 'Réussi sur un autre cas : c’est encourageant. Il faudra le confirmer un autre jour.' : 'Pas encore : je note ce point dans ton suivi, on le reverra lors d’une prochaine séance.');
    }
    case 'autonomie':
      return dire(
        e,
        juste
          ? 'Réussi seul, sans indice : c’est une preuve de plus. Pour dire que c’est acquis, il faudra encore le réussir un autre jour, dans d’autres situations.'
          : 'Pas encore tout seul : ce point reste à consolider. Je le note ; on le reverra lors d’une prochaine séance.',
      );
    case 'principale':
      if (!juste) return diagnostiquer(s, e, q, valeur, at);
      if (m.aide) verifierAutonomie(s, e, q);
      return;
  }
}

/** « Je ne sais pas » (M2) : ni réussite ni erreur ; aucune preuve, aucun indice sur une cause. */
function neSaitPas(s: Seance, e: EtatSeance, m: MomentQuestion, at: number) {
  const q = question(s, m.id);
  e.fil.push({ kind: 'ne-sait-pas', id: q.id });
  if (!e.neSaitPas.includes(q.id)) e.neSaitPas.push(q.id);
  m.repondu = true;
  const montrer = () => e.fil.push({ kind: 'retour', id: q.id, texte: q.retourFaux, ton: 'neutre' });
  switch (m.role) {
    case 'principale': {
      if (m.reprise) {
        montrer();
        return dire(e, 'Ce n’est pas une erreur. Voici la démarche complète ; on reverra ce point lors d’une prochaine séance.');
      }
      const p = q.accompagnement?.prerequis;
      if (p && !posee(e, p.question)) {
        dire(e, 'D’accord, ce n’est pas une erreur. Vérifions d’abord la base dont cette question a besoin.');
        e.file.unshift({ kind: 'question', id: p.question, role: 'prerequis', aide: false, repondu: false, origine: q.id });
        return;
      }
      dire(e, 'D’accord, ce n’est pas une erreur. Voici une autre façon de faire, avec un exemple, puis je te repose la question.');
      const guide = demarche(s, e, q.id);
      e.file.unshift(...(guide ? [guide] : []), reprise(q.id));
      return;
    }
    case 'sonde': {
      observer(e, m.hypothese!, 'sans-reponse', q.id, 'sonde', at);
      dire(e, 'D’accord : je ne compte rien pour cette vérification.');
      const d = diagnosticEnCours(e, m.hypothese!);
      if (d) avancerDiagnostic(s, e, d);
      return;
    }
    case 'raisonnement': {
      // Étape de la méthode : on montre l'étape expliquée, et on continue ensemble.
      montrer();
      const d = diagnosticDuRaisonnement(e, q.id);
      if (!d) return annoncerReprise(e, m);
      d.conclusion = 'non-reconnue';
      return guider(s, e, d);
    }
    case 'prerequis':
      return apresPrerequis(s, e, m, false);
    case 'transfert': {
      montrer();
      const h = hypothese(s, m.hypothese!);
      observer(e, h.id, 'echec', q.id, 'transfert', at);
      return apresTransfertRate(s, e, diagnosticDuTransfert(e, h.id), h);
    }
    case 'nouveau-cas': {
      montrer();
      const d = diagnosticAccompagne(e, m.origine!);
      if (d) d.accompagnement = 'echoue';
      return dire(e, 'D’accord : voici la démarche. Je note ce point dans ton suivi, on le reverra.');
    }
    case 'autonomie':
      montrer();
      return dire(e, 'D’accord : pas encore tout seul. Voici la démarche ; on le reverra lors d’une prochaine séance.');
  }
}

/** Applique une action (sans modifier l'état reçu). Refuse une action impossible dans le moment courant. */
export function appliquer(s: Seance, etat: EtatSeance, a: Action): EtatSeance {
  const e: EtatSeance = structuredClone(etat);
  e.redemandees ??= {};
  e.neSaitPas ??= [];
  const m = e.courant;
  switch (a.t) {
    case 'continuer':
      if (m.kind === 'fin' || (m.kind === 'question' && !m.repondu)) throw new ActionRefusee('rien à continuer');
      suivant(s, e);
      break;
    case 'pas-compris': {
      if (m.kind !== 'explication') throw new ActionRefusee('pas d’explication en cours');
      const ex = explication(s, m.id);
      if (m.approche + 1 < ex.approches.length) {
        m.approche++;
        e.approches[m.id] = m.approche;
        e.fil.push({ kind: 'explication', id: m.id, approche: m.approche, ...(m.ciblee ? { ciblee: m.ciblee } : {}), ...(m.guidee ? { guidee: m.guidee } : {}) });
      } else {
        e.fil.push({ kind: 'retour', id: m.id, texte: 'C’était la dernière façon que j’ai préparée pour ce point. Regarde l’exemple, puis continue : les questions qui suivent vont nous montrer précisément ce qui bloque.', ton: 'neutre' });
      }
      break;
    }
    case 'exemple':
      if (m.kind !== 'explication' || m.exemple) throw new ActionRefusee('pas d’exemple à montrer');
      m.exemple = true;
      e.fil.push({ kind: 'exemple', id: m.id });
      break;
    case 'aide':
      if (m.kind !== 'question' || m.role !== 'principale' || m.repondu || m.aide || !question(s, m.id).aide) throw new ActionRefusee('pas d’aide disponible');
      m.aide = true;
      e.fil.push({ kind: 'aide', id: m.id });
      break;
    case 'ne-sait-pas':
      if (m.kind !== 'question' || m.repondu) throw new ActionRefusee('pas de question en attente');
      neSaitPas(s, e, m, a.at);
      break;
    case 'repondre':
      if (m.kind !== 'question' || m.repondu) throw new ActionRefusee('pas de question en attente');
      repondre(s, e, m, a.valeur, a.at);
      break;
  }
  e.actions.push(a);
  return e;
}

/** Reconstruit l'état à partir des actions enregistrées (reprise). Les actions devenues impossibles sont ignorées. */
export function rejouer(s: Seance, actions: readonly Action[], opts: { dejaPosees?: readonly string[] } = {}): EtatSeance {
  let e = demarrer(s, opts);
  for (const a of actions) {
    try {
      e = appliquer(s, e, a);
    } catch (err) {
      if (!(err instanceof ActionRefusee)) throw err;
    }
  }
  return e;
}

/** Actions possibles dans le moment courant (l'écran n'affiche que celles-ci). L'indice n'existe que sur le parcours. */
export function actionsPossibles(s: Seance, e: EtatSeance): Action['t'][] {
  const m = e.courant;
  if (m.kind === 'fin') return [];
  if (m.kind === 'explication') return ['continuer', 'pas-compris', ...(m.exemple ? [] : (['exemple'] as const))];
  if (m.repondu) return ['continuer'];
  return ['repondre', 'ne-sait-pas', ...(m.role === 'principale' && question(s, m.id).aide && !m.aide ? (['aide'] as const) : [])];
}
