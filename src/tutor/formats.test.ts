import { test } from 'node:test';
import assert from 'node:assert/strict';
import { erreur } from '@/content/parcours/erreurs';
import { METHODES, typeSavoirDe } from '@/content/parcours';
import type { FormeQuestion, GabaritSeance } from '@/content/parcours/types';
import { findSubChapter } from '@/content/referentiel';
import { SEANCES } from '@/content/seances';
import { correspond, PHRASE_PAS_ATTENDUE, verifier } from './diagnostic';
import { appliquer, demarrer } from './moteur';
import { figuresDeSeance, largeurFormule, problemesDeSeance, SEUILS_ALLEGEMENT } from './validation';
import type { Action, EtatSeance, Question, Seance } from './types';

/**
 * Phase M0 : nouveaux formats de réponse (nombre, expression, ordre), énoncé partagé, figures, validation générale
 * des séances et gabarits par type de savoir.
 *
 * La séance ci-dessous est une FIXTURE DE TEST : elle n'est inscrite nulle part (ni dans SEANCES, ni à l'écran) et ne
 * sert qu'à faire tourner le moteur avec les nouveaux formats. Ce n'est pas un contenu pédagogique publié.
 */

const r = String.raw;

const F: Seance = {
  id: 'fixture-formats-m0',
  titre: 'Fixture de test des formats',
  objectif: 'Tester les formats nombre, expression et ordre.',
  subjectId: 'maths',
  chapterId: 'derivation',
  notions: ['fixture'],
  competencyId: 'fixture',
  sousChapitre: 'maths/derivation/fixture',
  review: 'pending',
  deroule: [
    { kind: 'explication', id: 'e-derivee' },
    { kind: 'question', id: 'q-derivee' },
    { kind: 'question', id: 'q-pente' },
    { kind: 'explication', id: 'e-recurrence' },
    { kind: 'question', id: 'q-ordre' },
  ],
  explications: [
    {
      id: 'e-derivee',
      titre: 'Dérivée d’un polynôme',
      approches: [
        {
          titre: 'Par la règle',
          texte: r`La dérivée de $x^2$ est $2x$ ; celle de $ax$ est $a$ ; celle d’une constante est $0$.`,
          figure: {
            description: 'Parabole y = x² et sa tangente au point d’abscisse 1, de coefficient directeur 2.',
            cadre: { x: [-2, 3], y: [-2, 5] },
            axes: true,
            orthonorme: true,
            elements: [
              { k: 'courbe', f: 'x^2', nom: '𝒞' },
              { k: 'droite', par: [1, 1], vers: [2, 3], pointille: true, ton: 'second' },
              { k: 'point', en: [1, 1], nom: 'A' },
            ],
          },
        },
        { titre: 'Par la pente', texte: r`La dérivée en $a$ est la pente de la tangente au point d’abscisse $a$.` },
      ],
      exemple: { enonce: r`Dériver $x^2 + 3x$.`, etapes: [r`La dérivée de $x^2$ est $2x$.`, r`La dérivée de $3x$ est $3$.`, r`Donc la dérivée est $2x + 3$.`] },
    },
    {
      id: 'e-recurrence',
      titre: 'Raisonnement par récurrence',
      approches: [
        { titre: 'Par les dominos', texte: 'Le premier domino tombe ; chaque domino qui tombe fait tomber le suivant ; donc tous tombent.' },
        { titre: 'Par la structure', texte: 'Initialisation, hérédité, conclusion : dans cet ordre.' },
      ],
      exemple: { enonce: r`Montrer que $2^n \geq n + 1$ pour tout entier $n \geq 0$.`, etapes: [r`Pour $n = 0$ : $2^0 = 1 \geq 1$.`, r`Si $2^n \geq n + 1$, alors $2^{n+1} \geq 2n + 2 \geq n + 2$.`, 'Conclusion : la propriété est vraie pour tout entier n ≥ 0.'] },
    },
  ],
  contextes: [
    {
      id: 'c-preuve',
      titre: 'Une preuve à compléter',
      texte: r`On veut montrer que $2^n \geq n + 1$ pour tout entier $n \geq 0$.

Hérédité : on suppose $2^n \geq n + 1$. Alors $2^{n+1} = 2 \times 2^n \geq$ [ … ] $\geq n + 2$.`,
    },
  ],
  questions: [
    {
      id: 'q-derivee',
      enonce: r`Donne la dérivée de $x^2 + 3x$.`,
      format: { kind: 'expression', attendu: '2x+3' },
      evaluation: { niveau: 'application', situation: { capacite: 'deriver', contexte: 'polynome' } },
      diagnostics: [{ si: { valeur: '2x' }, hypotheses: ['h-oubli'] }],
      retourJuste: 'Oui.',
      retourFaux: r`La dérivée est $2x + 3$.`,
      accompagnement: { nouveauxCas: ['q-derivee-b'] },
    },
    {
      id: 'q-derivee-b',
      enonce: r`Donne une primitive de $2x$.`,
      format: { kind: 'expression', attendu: 'x^2', aUneConstantePres: true },
      evaluation: { niveau: 'application', situation: { capacite: 'primitiver', contexte: 'polynome' } },
      retourJuste: 'Oui.',
      retourFaux: r`Une primitive est $x^2$.`,
    },
    {
      id: 'q-pente',
      enonce: r`Quel est le nombre dérivé de $x^2 + 3x$ en $1$ ?`,
      format: { kind: 'nombre', attendu: '5' },
      evaluation: { niveau: 'application', situation: { capacite: 'nombre-derive', contexte: 'valeur' } },
      diagnostics: [{ si: { valeur: '4' }, hypotheses: ['h-oubli'] }],
      retourJuste: 'Oui.',
      retourFaux: r`$2 \times 1 + 3 = 5$.`,
      accompagnement: { nouveauxCas: ['q-pente-b'] },
    },
    {
      id: 'q-pente-b',
      enonce: r`Quel est le nombre dérivé de $\frac{x^2}{4}$ en $1$ ?`,
      format: { kind: 'nombre', attendu: '1/2', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'lire-pente', contexte: 'fraction' } },
      retourJuste: 'Oui.',
      retourFaux: r`La dérivée est $\frac{x}{2}$, qui vaut $\frac{1}{2}$ en $1$.`,
    },
    {
      id: 's-oubli',
      enonce: r`Donne la dérivée de $5x$.`,
      format: { kind: 'expression', attendu: '5' },
      sonde: { hypothese: 'h-oubli', pour: [{ valeur: '0' }] },
      retourJuste: 'Oui.',
      retourFaux: r`La dérivée de $5x$ est $5$.`,
    },
    {
      id: 't-oubli',
      enonce: r`Donne la dérivée de $x^2 - 4x$.`,
      format: { kind: 'expression', attendu: '2x-4' },
      evaluation: { niveau: 'application', situation: { capacite: 'deriver', contexte: 'difference' } },
      retourJuste: 'Oui.',
      retourFaux: r`La dérivée est $2x - 4$.`,
    },
    {
      id: 'q-ordre',
      enonce: 'Remets dans l’ordre les étapes d’un raisonnement par récurrence.',
      format: { kind: 'ordre', etapes: ['Vérifier la propriété au premier rang.', 'Supposer la propriété vraie à un rang n.', 'Démontrer la propriété au rang n + 1.', 'Conclure pour tout rang.'] },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'structure', contexte: 'recurrence' } },
      diagnostics: [{ si: { avant: 2, apres: 1 }, hypotheses: ['h-heredite'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Initialisation, hypothèse, démonstration au rang suivant, conclusion.',
      accompagnement: { nouveauxCas: ['q-trou'] },
    },
    {
      id: 'q-trou',
      contexte: 'c-preuve',
      enonce: 'Que faut-il écrire à la place de [ … ] ?',
      format: { kind: 'choix', choix: [r`$2(n + 1)$`, r`$n + 1$`, r`$2n$`], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'justifier', contexte: 'preuve' } },
      retourJuste: 'Oui.',
      retourFaux: r`On utilise l’hypothèse : $2 \times 2^n \geq 2(n + 1)$.`,
    },
    {
      id: 's-heredite',
      contexte: 'c-preuve',
      enonce: 'Dans l’hérédité, que suppose-t-on ?',
      format: { kind: 'choix', choix: ['La propriété au rang n', 'La propriété au rang n + 1'], bonne: 0 },
      sonde: { hypothese: 'h-heredite', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'On suppose la propriété au rang n.',
    },
    {
      id: 't-heredite',
      enonce: 'Quelle étape vient juste après l’initialisation ?',
      format: { kind: 'choix', choix: ['Supposer la propriété à un rang n', 'Conclure'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'structure', contexte: 'etape-suivante' } },
      retourJuste: 'Oui.',
      retourFaux: 'Après l’initialisation vient l’hérédité.',
    },
  ],
  hypotheses: [
    { id: 'h-oubli', erreurId: 'fixture', libelle: 'tu as peut-être oublié de dériver le terme en x', sondes: ['s-oubli'], explication: 'e-derivee', transferts: ['t-oubli'] },
    { id: 'h-heredite', erreurId: 'fixture', libelle: 'tu as peut-être confondu ce que l’on suppose et ce que l’on démontre', sondes: ['s-heredite'], explication: 'e-recurrence', transferts: ['t-heredite'] },
  ],
};

const Q = (id: string) => F.questions.find((q) => q.id === id)!;

function bonne(q: Question): string {
  const f = q.format;
  if (f.kind === 'choix') return String(f.bonne);
  if (f.kind === 'vrai-faux') return f.bonne ? 'vrai' : 'faux';
  if (f.kind === 'classement') return JSON.stringify(f.attendu);
  if (f.kind === 'ordre') return JSON.stringify(f.etapes.map((_, k) => k));
  return f.attendu;
}

function parcourir(seance: Seance, reponses: Record<string, string[]> = {}): EtatSeance {
  const file = Object.fromEntries(Object.entries(reponses).map(([k, v]) => [k, [...v]]));
  let e = demarrer(seance);
  let t = new Date(2026, 11, 20, 9).getTime();
  for (let garde = 0; e.courant.kind !== 'fin' && garde < 300; garde++) {
    const m = e.courant;
    t += 1000;
    let a: Omit<Action, 'at'>;
    if (m.kind === 'explication' || (m.kind === 'question' && m.repondu)) a = { t: 'continuer' };
    else {
      const q = seance.questions.find((x) => x.id === (m as { id: string }).id)!;
      a = { t: 'repondre', valeur: file[q.id]?.length ? file[q.id].shift()! : bonne(q) } as Omit<Action, 'at'>;
    }
    e = appliquer(seance, e, { ...a, at: t } as Action);
  }
  assert.equal(e.courant.kind, 'fin', 'la séance se termine');
  return e;
}
const posees = (e: EtatSeance) => e.fil.filter((x) => x.kind === 'question').map((x) => (x as { id: string }).id);

test('formats M0 : nombre — exact, fraction à simplifier, tolérance, i refusé sans compter d’erreur', () => {
  const q = (format: Question['format']) => ({ ...Q('q-pente'), format });
  assert.equal(verifier(q({ kind: 'nombre', attendu: '1/2' }), '0,5').verdict, 'juste');
  assert.equal(verifier(q({ kind: 'nombre', attendu: '1/2' }), '2/4').verdict, 'juste', 'sans exigence de forme');
  assert.equal(verifier(q({ kind: 'nombre', attendu: '1/2', forme: true }), '2/4').verdict, 'a-reecrire', 'non simplifiée : redemandée');
  assert.equal(verifier(q({ kind: 'nombre', attendu: '1/2', forme: true }), '1/3').verdict, 'faux');
  assert.equal(verifier(q({ kind: 'nombre', attendu: '-7' }), '−7').verdict, 'juste', 'signe moins typographique');
  assert.equal(verifier(q({ kind: 'nombre', attendu: '3' }), '3i').verdict, 'a-reecrire', 'un nombre réel ne s’écrit pas avec i');
  assert.equal(verifier(q({ kind: 'nombre', attendu: '3' }), '3+').verdict, 'a-reecrire');
  assert.equal(verifier(q({ kind: 'nombre', attendu: '1.414', tolerance: 0.01 }), '1,41').verdict, 'juste');
  assert.equal(verifier(q({ kind: 'nombre', attendu: '1.414', tolerance: 0.01 }), '1,4').verdict, 'faux');
  assert.ok(correspond(Q('q-pente'), '8/2', { valeur: '4' }), 'motif : valeur égale quelle que soit l’écriture');
});

test('formats M0 : expression — réponses équivalentes acceptées, constante d’intégration, illisible redemandé', () => {
  for (const v of ['2x+3', '3 + 2x', 'x×2+3', '2(x+1)+1', '2x + 3 + 0']) assert.equal(verifier(Q('q-derivee'), v).verdict, 'juste', v);
  for (const v of ['2x', '2x+3x', 'x^2+3']) assert.equal(verifier(Q('q-derivee'), v).verdict, 'faux', v);
  assert.equal(verifier(Q('q-derivee'), '2x+').verdict, 'a-reecrire');
  assert.equal(verifier(Q('q-derivee-b'), 'x²+5').verdict, 'juste', 'primitive : à une constante près');
  assert.equal(verifier(Q('q-derivee-b'), 'x²+x').verdict, 'faux');
  assert.ok(correspond(Q('q-derivee'), 'x*2', { valeur: '2x' }), 'motif d’expression : comparé par valeurs');
  assert.ok(!correspond(Q('q-derivee'), '2x+3', { valeur: '2x' }));
});

test('formats (audit phase C) : expression — ambiguë, approchée, « + C », interprétation affichée, suites sur les entiers', () => {
  const q = (format: Question['format']) => ({ ...Q('q-derivee'), format });
  const amb = verifier(q({ kind: 'expression', attendu: 'sin(2x)' }), 'sin 2x');
  assert.equal(amb.verdict, 'a-reecrire');
  assert.match(amb.verdict === 'a-reecrire' ? amb.message : '', /deux façons/);
  const app = verifier(q({ kind: 'expression', attendu: '2ln(3)' }), '2,1972245773');
  assert.equal(app.verdict, 'a-reecrire', 'valeur approchée : redemandée, pas comptée');
  assert.match(app.verdict === 'a-reecrire' ? app.message : '', /valeur exacte/);
  assert.equal(verifier(q({ kind: 'expression', attendu: '2ln(3)' }), 'ln 9').verdict, 'juste');
  assert.equal(verifier(q({ kind: 'expression', attendu: 'x^3/3', aUneConstantePres: true }), 'x^3/3 + C').verdict, 'juste', '« + C » accepté');
  assert.equal(verifier(q({ kind: 'expression', attendu: 'x^3/3' }), 'x^3/3 + C').verdict, 'a-reecrire', 'hors primitive : C n’est pas lu');
  assert.equal(verifier(q({ kind: 'expression', attendu: '2x+3' }), '3+2x').affichage, '3 + 2·x', 'l’élève voit ce qui a été compris');
  assert.equal(verifier(q({ kind: 'expression', attendu: '(-1)^n', variable: 'n', domaine: [0, 6] }), 'cos(pi n)').verdict, 'juste', 'suite : comparée sur les entiers');
  const dom = verifier(q({ kind: 'expression', attendu: 'ln(abs(x))', aUneConstantePres: true }), 'ln(x) + C');
  assert.equal(dom.verdict, 'faux', 'primitive de 1/x : ln x ne suffit pas');
  assert.match(dom.affichage, /pas définies pour les mêmes valeurs/);
  const part = verifier(q({ kind: 'expression', attendu: 'sqrt(x^2)' }), 'x');
  assert.equal(part.verdict, 'faux');
  assert.match(part.affichage, /une partie des valeurs/);
  assert.equal(verifier(q({ kind: 'expression', attendu: 'ln(abs(x))', domaine: [0.5, 6] }), 'ln x').verdict, 'juste', 'énoncé limité à ]0 ; +∞[');
});

test('formats M0 : ordre — saisie complète exigée, motif « étape placée avant une autre »', () => {
  const q = Q('q-ordre');
  assert.equal(verifier(q, '[0,1,2,3]').verdict, 'juste');
  const faux = verifier(q, '[0,2,1,3]');
  assert.equal(faux.verdict, 'faux');
  assert.match(faux.affichage, /^1\. Vérifier/);
  assert.equal(verifier(q, '[0,1,2]').verdict, 'a-reecrire', 'étapes manquantes : redemandé');
  assert.equal(verifier(q, '[0,1,1,3]').verdict, 'a-reecrire', 'doublon : redemandé');
  assert.equal(verifier(q, 'n’importe quoi').verdict, 'a-reecrire');
  assert.ok(correspond(q, '[0,2,1,3]', { avant: 2, apres: 1 }));
  assert.ok(!correspond(q, '[1,0,2,3]', { avant: 2, apres: 1 }));
});

test('formats M0 : le moteur existant fait tourner une séance avec les nouveaux formats (sans modification du moteur)', () => {
  assert.deepEqual(problemesDeSeance(F), [], 'la fixture est valide');
  const juste = parcourir(F);
  assert.deepEqual(posees(juste), ['q-derivee', 'q-pente', 'q-ordre'], 'tout juste : aucune question de plus');
  // Réponse fausse reconnue (dérivée du terme en x oubliée) : signalée sans solution, puis vérification de la piste.
  const oubli = parcourir(F, { 'q-derivee': ['2x'], 's-oubli': ['0'] });
  assert.ok(oubli.fil.some((x) => x.kind === 'retour' && x.texte === PHRASE_PAS_ATTENDUE));
  assert.ok(posees(oubli).includes('s-oubli'), 'la piste est vérifiée par une sonde');
  // Ordre : hérédité placée avant l'hypothèse → piste vérifiée sur la preuve à compléter (énoncé partagé).
  const ordre = parcourir(F, { 'q-ordre': ['[0,2,1,3]'], 's-heredite': ['1'] });
  assert.ok(posees(ordre).includes('s-heredite'));
});

test('validation des séances : toutes les séances inscrites sont valides et allégées', () => {
  for (const s of SEANCES) assert.deepEqual(problemesDeSeance(s, { erreurExiste: (id) => !!erreur(id) }), [], s.id);
});

test('validation des séances : les défauts sont détectés (motif juste, surcharge, références, formules, figures)', () => {
  const avec = (m: (s: Seance) => void) => {
    const s = structuredClone(F);
    m(s);
    return problemesDeSeance(s).join('\n');
  };
  assert.match(avec((s) => (s.questions[0].diagnostics![0].si = { valeur: '3+2x' })), /motif de diagnostic/);
  assert.match(avec((s) => (s.questions[6].diagnostics![0].si = { avant: 1, apres: 2 })), /motif de diagnostic/, 'ordre juste donné comme motif');
  assert.match(avec((s) => (s.explications[0].approches[1].texte = 'a'.repeat(SEUILS_ALLEGEMENT.paragraphe + 1))), /paragraphe trop long/);
  assert.match(avec((s) => (s.explications[0].approches[1].texte = 'a\n\nb\n\nc\n\nd\n\ne\n\nf')), /paragraphes/);
  assert.match(avec((s) => s.deroule.splice(1, 0, { kind: 'explication', id: 'e-recurrence' }, { kind: 'explication', id: 'e-derivee' })), /explications à la suite/);
  assert.match(avec((s) => (s.questions[7].contexte = 'inconnu')), /contexte inconnu introuvable/);
  assert.match(avec((s) => (s.questions[0].enonce = 'Calcule $\\frac{1}{2$.')), /formule illisible/);
  assert.match(avec((s) => (s.questions[0].format = { kind: 'expression', attendu: 'ln(x-100)' })), /non vérifiable/);
  assert.match(avec((s) => (s.explications[0].approches[0].figure!.description = '')), /description manquante/);
  assert.match(avec((s) => (s.questions[1].evaluation!.situation = { ...s.questions[0].evaluation!.situation })), /répète la même situation/);
  assert.match(avec((s) => (s.hypotheses[0].libelle = 'tu as oublié')), /prudente/);
  // Libellé inséré dans une phrase (« … : <libellé>. C'est probable ») : un point final donnerait « .. » (vu à 360 px au pilote M1-3).
  assert.match(avec((s) => (s.hypotheses[0].libelle = 'tu as peut-être oublié de dériver.')), /ponctuation/);
  // Cahier des charges M1 (pilote 6) : toute tolérance est annoncée dans l'énoncé ; sinon la comparaison est exacte.
  assert.match(avec((s) => (s.questions[0].format = { kind: 'nombre', attendu: '0.95', tolerance: 0.005 })), /tolérance non annoncée/);
  // Formule trop large pour 360 px (défaut vu à l'écran au pilote M1-1) : à couper.
  assert.match(avec((s) => (s.questions[0].retourJuste = 'Oui : $u_{n+1} = 2(2^{n+1} - 1) + 1 = 2^{n+2} - 2 + 1 = 2^{n+2} - 1$.')), /trop large/);
  assert.equal(largeurFormule(String.raw`\frac{(n+1)(n+2)}{2}`), 10, 'une fraction compte pour sa ligne la plus longue');
  assert.equal(largeurFormule(String.raw`M = \begin{pmatrix} 0 & 1 & 1 & 0 \\ 1 & 0 & 1 & 0 \end{pmatrix}`), 8, 'une matrice compte pour sa ligne la plus longue');
});

// ─── Gabarits par type de savoir ───────────────────────────────────────────────

const TYPES_MATHS = ['concept-mathematique', 'technique-calcul', 'raisonnement-preuve', 'objet-geometrique', 'exploitation-donnees', 'algorithme-programmation'] as const;

/** Forme d'une question évaluée au sens des gabarits (montages compris). */
function formes(S: Seance, q: Question): FormeQuestion[] {
  const out: FormeQuestion[] = [];
  if (q.format.kind !== 'vrai-faux') out.push(q.format.kind);
  const c = q.contexte ? S.contextes?.find((x) => x.id === q.contexte) : undefined;
  if (c && q.format.kind === 'choix' && /\[ … \]/.test(c.texte)) out.push('preuve-a-completer');
  if (q.contexte && S.questions.filter((x) => x.contexte === q.contexte && x.evaluation && !x.retiree).length >= 2) out.push('probleme');
  return out;
}

/** Exigences du gabarit non satisfaites par la séance (liste vide : conforme). */
function ecartsAuGabarit(S: Seance, g: GabaritSeance): string[] {
  const evaluees = S.questions.filter((q) => q.evaluation && !q.retiree);
  const ecarts = g.exigences.filter((ex) => !evaluees.some((q) => formes(S, q).some((f) => ex.formes.includes(f)))).map((ex) => `exigence non couverte : ${ex.role}`);
  if (g.figure === 'obligatoire' && !figuresDeSeance(S).length) ecarts.push('figure obligatoire absente');
  return ecarts;
}

test('gabarits : chaque type de savoir mathématique a un gabarit de séance complet', () => {
  for (const t of TYPES_MATHS) {
    const g = METHODES[t].seance;
    assert.ok(g, `${t} : gabarit manquant`);
    assert.ok(g.exigences.length >= 3, `${t} : au moins trois exigences`);
    for (const ex of g.exigences) assert.ok(ex.formes.length >= 1 && ex.role.length > 10, `${t} : exigence incomplète`);
    assert.ok(g.observations.length >= 2 && g.diversite.length >= 2 && g.aEviter.length >= 2, `${t} : observations, diversité, erreurs à éviter`);
  }
  // Pas le même modèle partout : les exigences diffèrent d'un type à l'autre.
  const signatures = TYPES_MATHS.map((t) => JSON.stringify(METHODES[t].seance!.exigences.map((e) => e.formes)));
  assert.equal(new Set(signatures).size, TYPES_MATHS.length, 'chaque type a ses propres exigences');
  assert.equal(METHODES['objet-geometrique'].seance!.figure, 'obligatoire');
  assert.ok(METHODES['raisonnement-preuve'].seance!.exigences.some((e) => e.formes.includes('ordre')));
});

test('gabarits : les séances de mathématiques respectent le gabarit de leur type de savoir', () => {
  for (const s of SEANCES.filter((x) => x.subjectId === 'maths')) {
    const sc = findSubChapter(s.sousChapitre);
    assert.ok(sc, `${s.id} : sous-chapitre inconnu`);
    const t = typeSavoirDe(sc);
    assert.ok(t, `${s.id} : type de savoir inconnu`);
    const g = METHODES[t].seance;
    assert.ok(g, `${s.id} : pas de gabarit pour ${t}`);
    assert.deepEqual(ecartsAuGabarit(s, g), [], `${s.id} (${t})`);
  }
  // Une séance de raisonnement sans étapes à ordonner ni preuve à compléter est refusée.
  const sansOrdre = structuredClone(F);
  sansOrdre.questions = sansOrdre.questions.filter((q) => q.format.kind !== 'ordre' && !q.contexte);
  assert.ok(ecartsAuGabarit(sansOrdre, METHODES['raisonnement-preuve'].seance!).length >= 2);
  assert.deepEqual(ecartsAuGabarit(F, METHODES['raisonnement-preuve'].seance!), [], 'la fixture couvre ordre, preuve à compléter et repérage');
  assert.deepEqual(ecartsAuGabarit(F, METHODES['objet-geometrique'].seance!).filter((x) => x === 'figure obligatoire absente'), [], 'une figure dans une explication compte');
});
