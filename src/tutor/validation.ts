import { comparer, lireExpression } from '@/math/expression';
import { problemesDeFigure, type Figure } from '@/math/figure';
import { problemesTableau } from '@/math/tableau';
import { analyser } from '@/math/parse';
import { protegerDollars } from '@/math/dollar';
import { optionsExpression } from './diagnostic';
import { lire, valeurDe, egaux } from './reponses/complexe';
import type { Motif, Question, Seance } from './types';

/**
 * VALIDATION GÉNÉRALE D'UNE SÉANCE (phase M0 du programme de mathématiques).
 *
 * Les contrôles que les tests faisaient pour la seule séance « Le nombre i » sont réunis ici, pour toute séance :
 *  1. cohérence (identifiants, références, rôle unique de chaque question) ;
 *  2. réponses attendues lisibles et vérifiables par le moteur ; motifs de diagnostic toujours FAUX ;
 *  3. formules bien écrites (analyseur mathématique) et figures valides ;
 *  4. diversité (nouveaux cas et transferts dans une autre situation) ;
 *  5. ALLÈGEMENT : pas de blocs de texte trop longs, pas d'explications enchaînées sans question.
 *
 * Renvoie une liste de problèmes lisibles (vide : la séance est valide). Ne juge pas la justesse scientifique :
 * celle-ci relève de la relecture par un enseignant (docs/maths/verification-scientifique.md).
 */

/** Seuils d'allègement (docs/maths/criteres-validation.md). Un écran de téléphone de 360 px affiche ~45 caractères par ligne. */
export const SEUILS_ALLEGEMENT = {
  /** Paragraphe d'explication : environ 8 lignes à 360 px. */
  paragraphe: 420,
  /** Paragraphes par approche : au-delà, l'explication doit être coupée par une question. */
  paragraphesParApproche: 5,
  /** Énoncé d'une question (hors énoncé partagé). */
  enonce: 360,
  /** Énoncé partagé (problème, preuve à compléter). */
  contexte: 900,
  /** Retour après une réponse. */
  retour: 520,
  /** Étapes d'un exemple résolu. */
  etapesExemple: 7,
  /** Propositions d'une question à choix. */
  choix: 5,
  /** Explications consécutives dans le parcours, sans question entre elles. */
  explicationsConsecutives: 2,
  /**
   * Largeur d'une formule (caractères visibles, estimation) : une formule ne se coupe pas en fin de ligne. Mesuré à
   * 360 px (pilote M1-1) : 29 caractères tiennent dans une bulle de retour, 32 en sortent. Au-delà, couper la formule.
   */
  largeurFormule: 29,
} as const;

/**
 * Largeur visible approximative d'une formule : commandes réduites à leur symbole, fraction comptée comme la plus
 * longue de ses deux lignes, accolades et espaces ignorés. Une estimation, volontairement simple.
 */
export function largeurFormule(src: string): number {
  // Une matrice compte pour sa ligne la plus longue, plus ses deux délimiteurs.
  let t = src.replace(/\\begin\{([pbvV]?matrix)\}([\s\S]*?)\\end\{\1\}/g, (_, _env: string, corps: string) => {
    const lignes = corps.split('\\\\').map((l) => l.replace(/&/g, ' ').trim());
    return '()' + lignes.reduce((m, l) => (l.length > m.length ? l : m), '');
  });
  for (let k = 0; k < 4 && /\\frac/.test(t); k++) t = t.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, (_, a: string, b: string) => (a.length >= b.length ? a : b));
  t = t.replace(/\\(left|right)/g, '').replace(/\\[a-zA-Z]+/g, '·').replace(/[{}^_\s]/g, '');
  return [...t].length;
}

const paragraphes = (t: string) => t.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

/** Formules entre $…$ : nombre pair de $ et chaque formule lue sans erreur par l'analyseur. */
function problemesDeFormules(brut: string, ou: string): string[] {
  // « \$ » est un signe dollar littéral (références de tableur) : il ne délimite pas de formule.
  const texte = protegerDollars(brut);
  const n = (texte.match(/\$/g) ?? []).length;
  if (n % 2) return [`${ou} : formule mal fermée (« $ » impair)`];
  const out: string[] = [];
  for (const m of texte.matchAll(/\$([^$]+)\$/g)) {
    const r = analyser(m[1]);
    if (r.erreurs.length) out.push(`${ou} : formule illisible « ${m[1]} » (${r.erreurs.map((e) => e.message).join(' ; ')})`);
    else if (largeurFormule(m[1]) > SEUILS_ALLEGEMENT.largeurFormule) out.push(`${ou} : formule trop large pour un téléphone « ${m[1]} » — la couper`);
  }
  return out;
}

function motifFaux(q: Question, m: Motif): boolean {
  const f = q.format;
  if ('choix' in m) return f.kind === 'choix' && m.choix !== f.bonne && m.choix < f.choix.length;
  if ('vf' in m) return f.kind === 'vrai-faux' && m.vf !== f.bonne;
  if ('element' in m) return f.kind === 'classement' && m.element < f.elements.length && f.attendu[m.element] !== m.categorie && f.categories.some((c) => c.id === m.categorie);
  if ('avant' in m) return f.kind === 'ordre' && m.avant > m.apres && m.avant < f.etapes.length && m.apres >= 0;
  if (f.kind === 'complexe' || f.kind === 'nombre') {
    const l = lire(m.valeur);
    return l.ok && !egaux(l.valeur, valeurDe(f.attendu));
  }
  if (f.kind === 'expression') {
    const a = lireExpression(m.valeur, f.variable ?? 'x');
    const b = lireExpression(f.attendu, f.variable ?? 'x');
    if (!a.ok || !b.ok) return false;
    const c = comparer(a.arbre, b.arbre, optionsExpression(f));
    return c === 'differentes' || c === 'partielle' || c === 'domaine-different';
  }
  return false;
}

/** L'énoncé dit à quelle précision répondre (« arrondi au centième », « à 0,1 près »…). */
const PRECISION_ANNONCEE = /arrondi|à [0-9][0-9,.]* près|au (dixième|centième|millième)|valeur approchée/i;

function problemesDeFormat(q: Question): string[] {
  const f = q.format;
  const p: string[] = [];
  switch (f.kind) {
    case 'choix':
      if (!(f.bonne >= 0 && f.bonne < f.choix.length && f.choix.length >= 2)) p.push(`${q.id} : bonne réponse hors des propositions`);
      if (f.choix.length > SEUILS_ALLEGEMENT.choix) p.push(`${q.id} : trop de propositions (${f.choix.length})`);
      if (new Set(f.choix).size !== f.choix.length) p.push(`${q.id} : propositions en double`);
      f.choix.forEach((c, k) => p.push(...problemesDeFormules(c, `${q.id} proposition ${k + 1}`)));
      break;
    case 'classement':
      if (!(f.attendu.length === f.elements.length && f.attendu.every((c) => f.categories.some((x) => x.id === c)))) p.push(`${q.id} : classement attendu incohérent`);
      break;
    case 'complexe': {
      const l = lire(f.attendu);
      if (!l.ok) p.push(`${q.id} : réponse attendue illisible`);
      else if (f.forme && !l.simplifiee) p.push(`${q.id} : la réponse attendue doit être sous forme a + bi`);
      break;
    }
    case 'nombre': {
      const l = lire(f.attendu);
      if (!l.ok || /i/.test(f.attendu)) p.push(`${q.id} : nombre attendu illisible`);
      else if (f.forme && !l.simplifiee) p.push(`${q.id} : le nombre attendu doit être simplifié`);
      if (f.tolerance !== undefined && !(f.tolerance > 0)) p.push(`${q.id} : tolérance invalide`);
      // Cahier des charges M1 : une valeur approchée n'est acceptée que si l'énoncé annonce la précision demandée.
      if (f.tolerance !== undefined && !PRECISION_ANNONCEE.test(q.enonce)) p.push(`${q.id} : tolérance non annoncée dans l'énoncé (préciser l'arrondi demandé)`);
      break;
    }
    case 'expression': {
      const a = lireExpression(f.attendu, f.variable ?? 'x');
      if (!a.ok) p.push(`${q.id} : expression attendue illisible`);
      else if (comparer(a.arbre, a.arbre, { domaine: f.domaine }) !== 'egales') p.push(`${q.id} : expression attendue non vérifiable sur le domaine (préciser « domaine »)`);
      break;
    }
    case 'ordre':
      if (f.etapes.length < 3) p.push(`${q.id} : au moins 3 étapes à ordonner`);
      if (new Set(f.etapes).size !== f.etapes.length) p.push(`${q.id} : étapes en double`);
      f.etapes.forEach((e, k) => p.push(...problemesDeFormules(e, `${q.id} étape ${k + 1}`)));
      break;
    case 'vrai-faux':
      break;
  }
  return p;
}

export interface OptionsValidation {
  /** L'erreur existe-t-elle dans le catalogue ? (fourni par l'appelant : le moteur ne lit pas le modèle de parcours). */
  erreurExiste?: (id: string) => boolean;
}

export function problemesDeSeance(S: Seance, opts: OptionsValidation = {}): string[] {
  const p: string[] = [];
  const question = (id: string) => S.questions.find((q) => q.id === id);
  const A = SEUILS_ALLEGEMENT;

  // 1. Identifiants et références.
  for (const [nom, ids] of [
    ['question', S.questions.map((q) => q.id)],
    ['explication', S.explications.map((x) => x.id)],
    ['hypothèse', S.hypotheses.map((h) => h.id)],
    ['contexte', (S.contextes ?? []).map((c) => c.id)],
  ] as const)
    for (const id of ids.filter((x, k) => ids.indexOf(x) !== k)) p.push(`${nom} en double : ${id}`);
  if (S.review !== 'pending' && S.review !== 'approved') p.push('statut de relecture manquant');
  for (const e of S.deroule) {
    if (e.kind === 'question' && !question(e.id)?.evaluation) p.push(`parcours : ${e.id} doit être une question évaluée`);
    if (e.kind === 'explication' && !S.explications.some((x) => x.id === e.id)) p.push(`parcours : explication ${e.id} introuvable`);
  }
  if (!S.deroule.some((e) => e.kind === 'question')) p.push('parcours sans question');

  // 2–3. Questions : rôle, format, motifs, formules, figures, longueurs.
  for (const q of S.questions) {
    if ([!!q.evaluation, !!q.sonde, !!q.appui].filter(Boolean).length !== 1) p.push(`${q.id} : une question est soit évaluée, soit une sonde, soit un appui`);
    p.push(...problemesDeFormat(q));
    for (const m of [...(q.diagnostics ?? []).map((d) => d.si), ...(q.sonde?.pour ?? [])]) if (!motifFaux(q, m)) p.push(`${q.id} : un motif de diagnostic doit être une réponse fausse et lisible`);
    for (const d of q.diagnostics ?? []) for (const h of d.hypotheses) if (!S.hypotheses.some((x) => x.id === h)) p.push(`${q.id} : hypothèse ${h} introuvable`);
    if (q.contexte && !(S.contextes ?? []).some((c) => c.id === q.contexte)) p.push(`${q.id} : contexte ${q.contexte} introuvable`);
    for (const [t, ou] of [[q.enonce, 'énoncé'], [q.retourJuste, 'retour juste'], [q.retourFaux, 'retour faux'], [q.aide ?? '', 'indice']] as const) p.push(...problemesDeFormules(t, `${q.id} ${ou}`));
    if (q.enonce.length > A.enonce) p.push(`${q.id} : énoncé trop long (${q.enonce.length} > ${A.enonce}) — utiliser un énoncé partagé`);
    for (const pf of q.pourquoiFaux ?? []) {
      if (!motifFaux(q, pf.si)) p.push(`${q.id} : « pourquoi faux » sur une réponse qui n’est pas fausse`);
      p.push(...problemesDeFormules(pf.texte, `${q.id} pourquoi faux`));
      if (pf.texte.length > A.retour) p.push(`${q.id} : « pourquoi faux » trop long (${pf.texte.length} > ${A.retour})`);
    }
    for (const t of [q.retourJuste, q.retourFaux]) if (t.length > A.retour) p.push(`${q.id} : retour trop long (${t.length} > ${A.retour})`);
    if (q.figure) for (const e of problemesDeFigure(q.figure)) p.push(`${q.id} figure : ${e}`);
    if (q.tableau) for (const e of problemesTableau(q.tableau)) p.push(`${q.id} tableau : ${e}`);
  }
  for (const c of S.contextes ?? []) {
    p.push(...problemesDeFormules(c.texte, `contexte ${c.id}`));
    if (c.texte.length > A.contexte) p.push(`contexte ${c.id} : trop long (${c.texte.length} > ${A.contexte})`);
    if (c.figure) for (const e of problemesDeFigure(c.figure)) p.push(`contexte ${c.id} figure : ${e}`);
    if (c.tableau) for (const e of problemesTableau(c.tableau)) p.push(`contexte ${c.id} tableau : ${e}`);
    if (!S.questions.some((q) => q.contexte === c.id)) p.push(`contexte ${c.id} : aucune question ne l'utilise`);
  }

  // Explications : au moins deux approches, exemple court, paragraphes courts.
  for (const ex of S.explications) {
    if (ex.approches.length < 2) p.push(`${ex.id} : au moins deux façons d'expliquer`);
    if (!ex.exemple.etapes.length) p.push(`${ex.id} : exemple résolu sans étape`);
    if (ex.exemple.etapes.length > A.etapesExemple) p.push(`${ex.id} : exemple trop long (${ex.exemple.etapes.length} étapes > ${A.etapesExemple})`);
    p.push(...problemesDeFormules(ex.exemple.enonce, `${ex.id} exemple`));
    ex.exemple.etapes.forEach((t, k) => p.push(...problemesDeFormules(t, `${ex.id} exemple étape ${k + 1}`)));
    for (const a of ex.approches) {
      p.push(...problemesDeFormules(a.texte, `${ex.id} « ${a.titre} »`));
      const ps = paragraphes(a.texte);
      if (ps.length > A.paragraphesParApproche) p.push(`${ex.id} « ${a.titre} » : ${ps.length} paragraphes (> ${A.paragraphesParApproche})`);
      for (const x of ps) if (x.length > A.paragraphe) p.push(`${ex.id} « ${a.titre} » : paragraphe trop long (${x.length} > ${A.paragraphe})`);
      if (a.figure) for (const e of problemesDeFigure(a.figure)) p.push(`${ex.id} figure : ${e}`);
      if (a.tableau) for (const e of problemesTableau(a.tableau)) p.push(`${ex.id} tableau : ${e}`);
    }
  }
  let suite = 0;
  for (const e of S.deroule) {
    suite = e.kind === 'explication' ? suite + 1 : 0;
    if (suite > A.explicationsConsecutives) {
      p.push(`parcours : plus de ${A.explicationsConsecutives} explications à la suite sans question (${e.id})`);
      break;
    }
  }

  // Hypothèses : erreur du catalogue, formulation prudente, sondes, transferts dans une autre situation.
  for (const h of S.hypotheses) {
    if (opts.erreurExiste && !opts.erreurExiste(h.erreurId)) p.push(`${h.id} : erreur ${h.erreurId} absente du catalogue`);
    if (!/peut-être/.test(h.libelle)) p.push(`${h.id} : formulation non prudente (« peut-être » attendu)`);
    // Le libellé est inséré au milieu d'une phrase (« … : <libellé>. C'est probable ») : pas de point final.
    if (/[.!?]\s*$/.test(h.libelle)) p.push(`${h.id} : libellé terminé par une ponctuation (il est inséré dans une phrase)`);
    for (const s of h.sondes) if (question(s)?.sonde?.hypothese !== h.id) p.push(`${h.id} : sonde ${s} incohérente`);
    if (!S.explications.some((x) => x.id === h.explication)) p.push(`${h.id} : explication ${h.explication} introuvable`);
    const declencheurs = S.questions.filter((q) => S.deroule.some((d) => d.id === q.id) && q.diagnostics?.some((d) => d.hypotheses.includes(h.id)));
    for (const t of h.transferts) {
      const tq = question(t);
      if (!tq?.evaluation || S.deroule.some((d) => d.id === t)) p.push(`${h.id} : ${t} doit être un transfert évalué hors du parcours principal`);
      else for (const d of declencheurs) if (JSON.stringify(tq.evaluation.situation) === JSON.stringify(d.evaluation!.situation)) p.push(`${h.id} : ${t} répète la situation de ${d.id}`);
    }
  }

  // Variantes (passages suivants) : question du parcours → questions évaluées hors parcours, même niveau, AUTRE situation.
  const variantes = Object.entries(S.variantes ?? {});
  for (const [id, vs] of variantes) {
    const q = question(id);
    if (!q || !S.deroule.some((d) => d.kind === 'question' && d.id === id)) {
      p.push(`variantes : ${id} n'est pas une question du parcours`);
      continue;
    }
    const vues = [q];
    for (const v of vs) {
      const vq = question(v);
      if (!vq?.evaluation || vq.retiree || S.deroule.some((d) => d.id === v)) p.push(`${id} : variante ${v} doit être une question évaluée hors parcours`);
      else if (vq.evaluation.niveau !== q.evaluation?.niveau) p.push(`${id} : variante ${v} d'un autre niveau (${vq.evaluation.niveau})`);
      else if (vues.some((x) => JSON.stringify(x.evaluation?.situation) === JSON.stringify(vq.evaluation!.situation))) p.push(`${id} : variante ${v} répète une situation déjà posée`);
      if (vq) vues.push(vq);
    }
  }

  // 4. Accompagnement et diversité.
  const referencees = new Set([
    ...S.deroule.map((d) => d.id),
    ...variantes.flatMap(([, vs]) => vs),
    ...S.hypotheses.flatMap((h) => [...h.sondes, ...h.transferts]),
    ...S.questions.flatMap((q) => (q.accompagnement ? [q.accompagnement.raisonnement, ...(q.accompagnement.guidage ?? []), q.accompagnement.prerequis?.question, ...q.accompagnement.nouveauxCas] : [])),
  ]);
  for (const q of S.questions) {
    if (q.retiree && referencees.has(q.id)) p.push(`${q.id} : question retirée encore utilisée`);
    if (!q.retiree && q.format.kind === 'vrai-faux') p.push(`${q.id} : vrai/faux en usage (réussite par hasard trop probable)`);
    if (q.appui && !q.retiree && !referencees.has(q.id)) p.push(`${q.id} : appui inutilisé`);
  }
  // Questions du parcours et leurs variantes : même accompagnement exigé.
  for (const d of [...S.deroule.filter((x) => x.kind === 'question'), ...variantes.flatMap(([, vs]) => vs.map((id) => ({ id })))]) {
    const q = question(d.id);
    const acc = q?.accompagnement;
    if (!q || !acc || !acc.nouveauxCas.length) {
      p.push(`${d.id} : accompagnement manquant (au moins un nouveau cas)`);
      continue;
    }
    if (acc.raisonnement && question(acc.raisonnement)?.appui !== 'raisonnement') p.push(`${q.id} : question de raisonnement incohérente`);
    for (const g of acc.guidage ?? []) if (question(g)?.appui !== 'guidage') p.push(`${q.id} : étape de guidage incohérente (${g})`);
    if (acc.guidage?.length && !acc.raisonnement) p.push(`${q.id} : un guidage suit une question de raisonnement`);
    if (acc.prerequis) {
      if (question(acc.prerequis.question)?.appui !== 'prerequis') p.push(`${q.id} : question de prérequis incohérente`);
      if (!S.explications.some((x) => x.id === acc.prerequis!.explication)) p.push(`${q.id} : explication du prérequis introuvable`);
    }
    for (const t of acc.nouveauxCas) {
      const tq = question(t);
      if (!tq?.evaluation || tq.retiree || S.deroule.some((x) => x.id === t)) p.push(`${q.id} : ${t} doit être une question évaluée hors parcours`);
      else if (JSON.stringify(tq.evaluation.situation) === JSON.stringify(q.evaluation!.situation)) p.push(`${q.id} : ${t} répète la même situation`);
    }
    const premier = question(acc.nouveauxCas[0]);
    if (premier?.evaluation && premier.evaluation.situation.capacite === q.evaluation!.situation.capacite) p.push(`${q.id} : le premier nouveau cas doit demander une autre capacité`);
  }
  // Au moins deux situations différentes parmi les questions évaluées (règle des preuves : 2 situations).
  const situations = new Set(S.questions.filter((q) => q.evaluation && !q.retiree).map((q) => JSON.stringify(q.evaluation!.situation)));
  if (situations.size < 2) p.push('moins de deux situations différentes parmi les questions évaluées');
  return p;
}

/** Toutes les figures d'une séance (pour les contrôles de gabarit). */
export function figuresDeSeance(S: Seance): Figure[] {
  return [...S.explications.flatMap((x) => x.approches.flatMap((a) => (a.figure ? [a.figure] : []))), ...S.questions.flatMap((q) => (q.figure ? [q.figure] : [])), ...(S.contextes ?? []).flatMap((c) => (c.figure ? [c.figure] : []))];
}
