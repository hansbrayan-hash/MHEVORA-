import { comparer, interpretation, lireExpression } from '@/math/expression';
import { ecrire, lire, valeurDe, verifierComplexe } from './reponses/complexe';
import type { EtatHypothese, Format, Hypothese, Motif, Question, StatutHypothese } from './types';

/**
 * DIAGNOSTIC PRUDENT — une réponse fausse n'établit jamais une cause à elle seule.
 *
 * Chaque question apporte AU PLUS un indice par hypothèse (indices distincts) :
 *  - la réponse fausse qui suggère l'hypothèse : un indice pour ;
 *  - une sonde réussie : un indice contre ; une sonde ratée avec la réponse typique de l'hypothèse : un indice pour ;
 *  - toute autre réponse : aucun indice.
 * Statuts (dans cet ordre) :
 *  - peu probable       au moins un indice contre, et pas plus d'indices pour que contre ;
 *  - suffisamment confirmée  au moins 3 indices pour, aucun contre ;
 *  - renforcée          au moins 2 indices pour, plus que d'indices contre ;
 *  - possible           sinon (un seul indice).
 * Quand aucune hypothèse n'est renforcée après les vérifications, la cause est dite INCONNUE.
 */

export const SEUILS = { renforcee: 2, confirmee: 3 } as const;

export function statut(h: EtatHypothese | undefined): StatutHypothese {
  const pour = new Set(h?.pour ?? []).size;
  const contre = new Set(h?.contre ?? []).size;
  if (contre > 0 && contre >= pour) return 'peu-probable';
  if (pour >= SEUILS.confirmee && contre === 0) return 'confirmee';
  if (pour >= SEUILS.renforcee && pour > contre) return 'renforcee';
  return 'possible';
}

export const STATUT_LABEL: Record<StatutHypothese, string> = {
  possible: 'Hypothèse possible',
  renforcee: 'Hypothèse renforcée',
  confirmee: 'Difficulté suffisamment confirmée',
  'peu-probable': 'Piste peu probable',
};
export const CAUSE_INCONNUE_LABEL = 'Cause inconnue';

/**
 * Phrase pour l'élève : jamais une certitude, et jamais une vérification qui n'a pas eu lieu (D1).
 * `verifiee` : au moins une question de vérification de cette piste a reçu une réponse.
 */
export function phraseStatut(h: Hypothese, s: StatutHypothese, verifiee = true): string {
  switch (s) {
    case 'possible':
      return verifiee
        ? `Piste possible : ${h.libelle}. Les vérifications ne permettent pas de conclure.`
        : `Piste possible, pas encore vérifiée : ${h.libelle}. Une seule réponse ne suffit pas pour le dire.`;
    case 'renforcee':
      return `Plusieurs de tes réponses vont dans le même sens : ${h.libelle}. C'est probable, pas certain.`;
    case 'confirmee':
      return `Trois réponses cohérentes : cette difficulté semble suffisamment confirmée (${h.libelle}).`;
    case 'peu-probable':
      return `Ta réponse de vérification ne va pas dans ce sens : cette piste est écartée (${h.libelle}).`;
  }
}

/**
 * Conclusions d'un diagnostic sans cause retenue (D1) : chaque phrase correspond exactement à ce qui s'est passé.
 * - non-reconnue : aucune vérification n'a eu lieu, aucune cause n'est inventée ;
 * - non-verifiee : une piste possible n'a pas pu être vérifiée ;
 * - ecartee : les vérifications ont écarté toutes les pistes ;
 * - indeterminee : les vérifications ont eu lieu sans permettre de conclure.
 */
export const PHRASES_CONCLUSION = {
  'non-reconnue': 'Ce n’est pas encore ça. Voici la correction complète, étape par étape, puis un autre cas pour t’entraîner.',
  'non-verifiee': 'Je n’ai pas pu vérifier cette piste : elle reste une simple possibilité, à revoir plus tard.',
  ecartee: 'Tes réponses de vérification écartent la piste envisagée : la cause de l’erreur reste inconnue.',
  indeterminee: 'Tes réponses de vérification ne permettent pas de conclure : la cause de l’erreur reste inconnue pour l’instant.',
} as const;

/** Compatibilité : phrase de la conclusion « vérifications faites, cause inconnue ». */
export const PHRASE_CAUSE_INCONNUE = PHRASES_CONCLUSION.indeterminee;


export const PHRASE_SONDAGE = 'Je vérifie avec une question courte, pour ne pas supposer à ta place.';

/** Après une erreur non reconnue : question courte sur le raisonnement (M1). */
/** Réponse fausse : on le dit, sans montrer encore la solution (elle viendra après les questions de diagnostic). */
export const PHRASE_PAS_ATTENDUE = 'Ce n’est pas la réponse attendue.';
/** Annonce de la correction différée, quand une question de diagnostic suit. */
export const PHRASE_CORRECTION_APRES = 'Je te montre la correction juste après : d’abord, je veux comprendre ta façon de faire, sans que la solution t’influence.';
/** Réponse à une question de diagnostic : notée, sans verdict (sa correction vient avec celle de la question). */
export const PHRASE_REPONSE_NOTEE = 'Réponse notée.';

export const PHRASE_RAISONNEMENT = 'Une question courte pour comprendre comment tu as commencé : ce n’est pas une note.';
/** Erreur non reconnue : on reprend la méthode du cours avec l'élève, étape par étape (question de raisonnement, puis guidage). */
export const PHRASE_REPRENDRE = 'Reprenons d’abord le point du cours d’où l’on part. Ensuite, on avance ensemble, étape par étape.';
/** Après les étapes guidées : l'élève reprend lui-même la question du départ. */
export const PHRASE_A_TOI = 'Tu as maintenant toutes les étapes. À toi : reprends la question du départ.';

// ─── Vérification d'une réponse ────────────────────────────────────────────────

export type Verification = { verdict: 'juste' | 'faux'; affichage: string } | { verdict: 'a-reecrire'; affichage: string; message: string };

const VF = { vrai: true, faux: false } as const;

/** Ordre : la saisie est la liste JSON des indices des étapes (indices dans l'ordre juste), telle que l'élève les a rangées. */
export function lireOrdre(valeur: string, n: number): number[] | null {
  try {
    const v = JSON.parse(valeur);
    if (!Array.isArray(v) || v.length !== n || !v.every((x) => Number.isInteger(x) && x >= 0 && x < n) || new Set(v).size !== n) return null;
    return v;
  } catch {
    return null;
  }
}

const ILLISIBLE_EXPRESSION = 'Je n’arrive pas à lire cette écriture. Réécris-la, par exemple : 3x² + 2 ou 2 ln(x). Ce n’est pas compté comme une erreur.';

/** Classement : la saisie est la liste JSON des catégories choisies, dans l'ordre des éléments. */
export function lireClassement(valeur: string, n: number, ids: string[]): string[] | null {
  try {
    const v = JSON.parse(valeur);
    if (!Array.isArray(v) || v.length !== n || !v.every((x) => typeof x === 'string' && ids.includes(x))) return null;
    return v;
  } catch {
    return null;
  }
}

type FormatExpression = Extract<Format, { kind: 'expression' }>;
/** Options de comparaison d'une question « expression » : la variable n (suites) est entière. */
export const optionsExpression = (f: FormatExpression) => ({ aUneConstantePres: f.aUneConstantePres, domaine: f.domaine, entier: (f.variable ?? 'x') === 'n' });
/** Primitive : la constante écrite par l'élève (« + C », « + k ») est acceptée et retirée avant la lecture. */
const sansConstante = (f: FormatExpression, v: string) => (f.aUneConstantePres ? v.replace(/\s*\+\s*[ck]\s*$/i, '') : v);
const PRECISION_DOMAINE =
  '(Mêmes valeurs là où les deux expressions existent, mais elles ne sont pas définies pour les mêmes valeurs : ce n’est pas la même fonction.)';
const PRECISION_PARTIELLE = '(Juste pour une partie des valeurs seulement : vérifie ce qui se passe pour les autres valeurs.)';
const AMBIGU_COMPLEXE =
  'Ton écriture peut se lire de deux façons : « 1/2i » veut-il dire (1/2)i ou 1/(2i) ? Écris i/2, (1/2)i ou mets des parenthèses. Ce n’est pas compté comme une erreur.';
const AMBIGU_NOMBRE = 'Ton écriture peut se lire de deux façons : mets des parenthèses, par exemple (1/2)(3) ou 1/(2·3). Ce n’est pas compté comme une erreur.';
const AMBIGU_EXPRESSION =
  'Ton écriture peut se lire de deux façons (par exemple « sin 2x » : sin(2x) ou sin(2)·x ?). Ajoute des parenthèses. Ce n’est pas compté comme une erreur.';
const APPROCHEE_EXPRESSION =
  'C’est une valeur approchée. On attend la valeur exacte (avec ln, √, π, e ou une fraction, sans arrondir). Ce n’est pas compté comme une erreur.';

export function verifier(q: Question, valeur: string): Verification {
  const f = q.format;
  switch (f.kind) {
    case 'choix': {
      const k = Number(valeur);
      if (!Number.isInteger(k) || k < 0 || k >= f.choix.length) return { verdict: 'a-reecrire', affichage: valeur, message: 'Choisis une des propositions.' };
      return { verdict: k === f.bonne ? 'juste' : 'faux', affichage: f.choix[k] };
    }
    case 'vrai-faux': {
      if (!(valeur in VF)) return { verdict: 'a-reecrire', affichage: valeur, message: 'Réponds « vrai » ou « faux ».' };
      return { verdict: VF[valeur as keyof typeof VF] === f.bonne ? 'juste' : 'faux', affichage: valeur === 'vrai' ? 'Vrai' : 'Faux' };
    }
    case 'classement': {
      const ids = f.categories.map((c) => c.id);
      const v = lireClassement(valeur, f.elements.length, ids);
      if (!v) return { verdict: 'a-reecrire', affichage: '', message: 'Range chaque élément dans une catégorie avant de valider.' };
      const lbl = (id: string) => f.categories.find((c) => c.id === id)!.label;
      return { verdict: v.every((x, k) => x === f.attendu[k]) ? 'juste' : 'faux', affichage: f.elements.map((e, k) => `${e} → ${lbl(v[k])}`).join(' ; ') };
    }
    case 'complexe': {
      const r = verifierComplexe(valeur, valeurDe(f.attendu), f.forme);
      if (r.kind === 'illisible')
        return { verdict: 'a-reecrire', affichage: valeur, message: r.ambigu ? AMBIGU_COMPLEXE : 'Je n’arrive pas à lire cette écriture. Réécris-la, par exemple : 2 − 3i. Ce n’est pas compté comme une erreur.' };
      if (r.kind === 'a-simplifier')
        return { verdict: 'a-reecrire', affichage: valeur, message: 'C’est bien égal au résultat, mais termine le calcul : écris-le sous la forme a + bi. Ce n’est pas compté comme une erreur.' };
      return { verdict: r.kind, affichage: ecrire(r.valeur) };
    }
    case 'nombre': {
      const l = lire(valeur);
      if (!l.ok && l.ambigu) return { verdict: 'a-reecrire', affichage: valeur, message: AMBIGU_NOMBRE };
      if (!l.ok || /i/i.test(valeur))
        return { verdict: 'a-reecrire', affichage: valeur, message: 'Je n’arrive pas à lire ce nombre. Réécris-le, par exemple : −3, 2,5 ou 7/4. Ce n’est pas compté comme une erreur.' };
      const att = valeurDe(f.attendu);
      const reel = (q: typeof att.re) => Number(q.n) / Number(q.d);
      const juste = f.tolerance !== undefined ? Math.abs(reel(l.valeur.re) - reel(att.re)) <= f.tolerance : l.valeur.re.n === att.re.n && l.valeur.re.d === att.re.d;
      if (juste && f.forme && f.tolerance === undefined && !l.simplifiee)
        return { verdict: 'a-reecrire', affichage: valeur, message: 'C’est bien égal au résultat, mais termine le calcul : simplifie l’écriture (fraction irréductible). Ce n’est pas compté comme une erreur.' };
      // Un décimal tapé se relit tel quel (« 0,95 »), pas sous forme de fraction (« 19/20 ») : vu à 360 px au pilote M1-6.
      const decimal = /^\s*[−-]?\s*\d+[.,]\d+\s*$/.test(valeur);
      return { verdict: juste ? 'juste' : 'faux', affichage: decimal ? valeur.trim().replace('.', ',').replace('-', '−').replace(/\s+/g, '') : ecrire(l.valeur) };
    }
    case 'expression': {
      const l = lireExpression(sansConstante(f, valeur), f.variable ?? 'x');
      if (!l.ok) return { verdict: 'a-reecrire', affichage: valeur, message: l.ambigu ? AMBIGU_EXPRESSION : ILLISIBLE_EXPRESSION };
      const att = lireExpression(f.attendu, f.variable ?? 'x');
      if (!att.ok) throw new Error(`expression illisible dans le contenu : « ${f.attendu} »`);
      const c = comparer(l.arbre, att.arbre, optionsExpression(f));
      if (c === 'indecidable') throw new Error(`expression attendue non vérifiable (domaine trop petit) : « ${f.attendu} »`);
      // L'élève voit ce que MHÉVORA a compris (multiplications et parenthèses explicites).
      const lu = interpretation(l.arbre, f.variable ?? 'x');
      if (c === 'approchee') return { verdict: 'a-reecrire', affichage: lu, message: APPROCHEE_EXPRESSION };
      // Réponse fausse, mais juste en partie : on le dit (ligne ajoutée sous la réponse lue).
      if (c === 'domaine-different') return { verdict: 'faux', affichage: `${lu}\n${PRECISION_DOMAINE}` };
      if (c === 'partielle') return { verdict: 'faux', affichage: `${lu}\n${PRECISION_PARTIELLE}` };
      return { verdict: c === 'egales' ? 'juste' : 'faux', affichage: lu };
    }
    case 'ordre': {
      const v = lireOrdre(valeur, f.etapes.length);
      if (!v) return { verdict: 'a-reecrire', affichage: '', message: 'Place toutes les étapes avant de valider.' };
      return { verdict: v.every((x, k) => x === k) ? 'juste' : 'faux', affichage: v.map((x, k) => `${k + 1}. ${f.etapes[x]}`).join('\n') };
    }
  }
}

/** La réponse (déjà lisible) correspond-elle au motif ? Les valeurs se comparent exactement, quelle que soit l'écriture. */
export function correspond(q: Question, valeur: string, m: Motif): boolean {
  if ('choix' in m) return q.format.kind === 'choix' && Number(valeur) === m.choix;
  if ('vf' in m) return q.format.kind === 'vrai-faux' && (valeur === 'vrai') === m.vf;
  if ('avant' in m) {
    if (q.format.kind !== 'ordre') return false;
    const v = lireOrdre(valeur, q.format.etapes.length);
    return !!v && v.indexOf(m.avant) < v.indexOf(m.apres);
  }
  if ('valeur' in m && q.format.kind === 'expression') {
    const f = q.format;
    const l = lireExpression(sansConstante(f, valeur), f.variable ?? 'x');
    const att = lireExpression(m.valeur, f.variable ?? 'x');
    return l.ok && att.ok && comparer(l.arbre, att.arbre, optionsExpression(f)) === 'egales';
  }
  if ('valeur' in m) {
    if (q.format.kind !== 'complexe' && q.format.kind !== 'nombre') return false;
    const l = lire(valeur);
    const att = valeurDe(m.valeur);
    return l.ok && l.valeur.re.n === att.re.n && l.valeur.re.d === att.re.d && l.valeur.im.n === att.im.n && l.valeur.im.d === att.im.d;
  }
  if (q.format.kind !== 'classement') return false;
  const v = lireClassement(valeur, q.format.elements.length, q.format.categories.map((c) => c.id));
  return !!v && v[m.element] === m.categorie;
}
