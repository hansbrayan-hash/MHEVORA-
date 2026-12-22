import { getLesson } from '@/content';
import { chapterGuide } from '@/content/objectives';
import { erreursDuSousChapitre } from '@/content/parcours/erreurs';
import { typeSavoirDe } from '@/content/parcours';
import { prerequisDirects } from '@/content/parcours/prerequis';
import { listSubChapters } from '@/content/referentiel';
import { contenusDe, familleDe, niveauCouverture } from '@/content/referentiel/correspondances';
import { SEANCES } from '@/content/seances';
import type { LessonBlock } from '@/content/types';
import { SEUILS_ALLEGEMENT } from '@/tutor/validation';
import { itemLevel } from '@/tracking/objectives';

/**
 * Rapport de couverture des 94 sous-chapitres de mathématiques (phase M0). Données réelles du projet uniquement :
 * rien n'est estimé ni inventé. Un « oui » signifie qu'un contenu est RELIÉ au sous-chapitre dans la cartographie,
 * pas qu'il est complet ni relu (tous les contenus de mathématiques sont « à relire par un enseignant »).
 */

/** Plus longue chaîne de texte d'un bloc (un paragraphe, un énoncé, une étape). */
function plusLongTexte(b: LessonBlock): number {
  return Math.max(0, ...Object.values(b).flatMap((v) => (typeof v === 'string' ? [v] : Array.isArray(v) ? v.flat().filter((x): x is string => typeof x === 'string') : [])).map((s) => s.length));
}

/** Blocs d'une partie de cours (« section:leçon#n » : n-ième bloc « section », à partir de 1). */
function blocsDeSection(ref: string): LessonBlock[] {
  const [lessonId, n] = ref.slice('section:'.length).split('#');
  const lecon = getLesson(lessonId);
  if (!lecon) return [];
  const out: LessonBlock[] = [];
  let k = 0;
  for (const b of lecon.blocks) {
    if (b.type === 'section') k++;
    else if (k === Number(n)) out.push(b);
  }
  return out;
}

export interface LigneCouverture {
  key: string;
  titre: string;
  chapitre: string;
  type: string;
  cours: string;
  exemples: number;
  seance: boolean;
  entrainement: number;
  objectifs: boolean;
  erreurs: number;
  prerequis: number;
  blocsLongs: number;
  /** Notions et compétences reliées (identifiants courts). */
  notions: string[];
  competences: string[];
  /** Séances dont au moins une question évaluée est reliée au sous-chapitre. */
  seances: string[];
  /** Éléments évalués distincts reliés, par niveau (questions de séance, de questionnaire, cartes). */
  parNiveau: { connaissance: number; comprehension: number; application: number };
  /** Situations différentes parmi les questions de séance d'application reliées. */
  situationsApplication: number;
  /** Le contenu permet-il, en théorie, d'établir un acquis (2 / 2 / 3 éléments distincts, 2 situations en application) ? */
  preuvesSuffisantes: boolean;
  /** Statut qualitatif : ce que l'élève peut réellement faire avec le contenu existant. */
  statut: StatutPedagogique;
}

/**
 * Statut pédagogique réel (phase E). La présence d'un cours ne suffit pas :
 * - parcours-complet : séance guidée reliée, preuves suffisantes sur les trois niveaux, erreur cataloguée, exemple résolu
 *   (dans le cours ou dans les explications de la séance) ;
 * - evaluable : preuves suffisantes, mais il manque la séance, l'erreur ou l'exemple ;
 * - evaluation-partielle : quelques questions reliées, insuffisantes pour établir un acquis ;
 * - cours-seul : une partie de cours (résumé, formules, exemples) sans aucune question évaluée ;
 * - insuffisant : cours absent, préparé ou seulement évoqué, et rien d'évalué.
 */
export type StatutPedagogique = 'parcours-complet' | 'evaluable' | 'evaluation-partielle' | 'cours-seul' | 'insuffisant';
export const LIBELLE_STATUT: Record<StatutPedagogique, string> = {
  'parcours-complet': 'parcours complet',
  evaluable: 'évaluable, incomplet',
  'evaluation-partielle': 'évaluation partielle',
  'cours-seul': 'cours seul',
  insuffisant: 'insuffisant',
};
const SEUIL_NIVEAUX = { connaissance: 2, comprehension: 2, application: 3 } as const;

function situationDe(ref: string): string | undefined {
  const id = ref.slice(ref.indexOf(':') + 1);
  const [seanceId, qid] = id.split('.');
  const q = SEANCES.find((s) => s.id === seanceId)?.questions.find((x) => x.id === qid);
  return q?.evaluation ? JSON.stringify(q.evaluation.situation) : undefined;
}

function evaluation(key: string, contenus: { ref: string; lien: { nature: string } }[], exemples: number, erreurs: number) {
  const evaluatifs = contenus.filter((c) => c.lien.nature === 'directe' || c.lien.nature === 'partielle');
  const items = evaluatifs.filter((c) => ['question', 'carte', 'tache'].includes(familleDe(c.ref)));
  const parNiveau = { connaissance: 0, comprehension: 0, application: 0 };
  const situations = new Set<string>();
  for (const c of new Map(items.map((c) => [c.ref, c])).values()) {
    const niveau = itemLevel(c.ref.slice(c.ref.indexOf(':') + 1));
    if (niveau === 'connaissance' || niveau === 'comprehension' || niveau === 'application') parNiveau[niveau]++;
    if (niveau === 'application' && familleDe(c.ref) === 'tache') {
      const s = situationDe(c.ref);
      if (s) situations.add(s);
    }
  }
  const seances = [...new Set(items.filter((c) => familleDe(c.ref) === 'tache').map((c) => c.ref.slice('tache:'.length).split('.')[0]))];
  const sansSeance = SEANCES.filter((s) => s.sousChapitre === key).map((s) => s.id);
  const toutes = [...new Set([...sansSeance, ...seances])];
  const preuvesSuffisantes =
    parNiveau.connaissance >= SEUIL_NIVEAUX.connaissance && parNiveau.comprehension >= SEUIL_NIVEAUX.comprehension && parNiveau.application >= SEUIL_NIVEAUX.application && situations.size >= 2;
  const total = parNiveau.connaissance + parNiveau.comprehension + parNiveau.application;
  const cours = niveauCouverture(key);
  // Exemples résolus : ceux du cours, plus ceux des explications des séances reliées (l'élève les voit dans la séance).
  const exemplesSeances = SEANCES.filter((s) => toutes.includes(s.id)).reduce((n, s) => n + s.explications.filter((e) => e.exemple).length, 0);
  const statut: StatutPedagogique =
    preuvesSuffisantes && toutes.length && erreurs > 0 && exemples + exemplesSeances > 0
      ? 'parcours-complet'
      : preuvesSuffisantes
        ? 'evaluable'
        : total > 0
          ? 'evaluation-partielle'
          : ['couvert', 'couvert-par-combinaison', 'partiel'].includes(cours)
            ? 'cours-seul'
            : 'insuffisant';
  return {
    notions: [...new Set(evaluatifs.filter((c) => familleDe(c.ref) === 'notion').map((c) => c.ref.slice('notion:'.length)))],
    competences: [...new Set(evaluatifs.filter((c) => familleDe(c.ref) === 'competence').map((c) => c.ref.slice('competence:'.length)))],
    seances: toutes,
    parNiveau,
    situationsApplication: situations.size,
    preuvesSuffisantes,
    statut,
  };
}

export function lignes(): LigneCouverture[] {
  return listSubChapters('maths').map((sc) => {
    const contenus = contenusDe(sc.key);
    const sections = contenus.filter((c) => familleDe(c.ref) === 'section' && (c.lien.nature === 'directe' || c.lien.nature === 'partielle'));
    const blocs = sections.flatMap((c) => blocsDeSection(c.ref));
    const guide = chapterGuide('maths', sc.chapterId);
    return {
      key: sc.key,
      titre: sc.title,
      chapitre: sc.chapterId,
      type: typeSavoirDe(sc) ?? '—',
      cours: niveauCouverture(sc.key),
      exemples: blocs.filter((b) => b.type === 'example').length,
      seance: SEANCES.some((s) => s.sousChapitre === sc.key),
      entrainement: contenus.filter((c) => ['question', 'carte'].includes(familleDe(c.ref))).length,
      objectifs: contenus.some((c) => familleDe(c.ref) === 'competence') || !!guide,
      erreurs: erreursDuSousChapitre(sc.key).length,
      prerequis: prerequisDirects(sc.key).length,
      blocsLongs: blocs.filter((b) => plusLongTexte(b) > SEUILS_ALLEGEMENT.paragraphe).length,
      ...evaluation(sc.key, contenus, blocs.filter((b) => b.type === 'example').length, erreursDuSousChapitre(sc.key).length),
    };
  });
}

export function rapportMarkdown(): string {
  const L = lignes();
  const n = (f: (l: LigneCouverture) => boolean) => L.filter(f).length;
  const niveaux = [...new Set(L.map((l) => l.cours))].map((c) => `${c} : ${n((l) => l.cours === c)}`).join(' · ');
  const out = [
    '# Couverture des 94 sous-chapitres de mathématiques',
    '',
    '_Rapport généré par `node scripts/maths/couverture.cjs` à partir des données du projet (aucune estimation). Ne pas modifier à la main._',
    '',
    '« Relié » ne veut pas dire « complet » ni « relu » : tous les contenus de mathématiques sont des contenus provisoires, à relire par un enseignant.',
    '',
    '## Synthèse',
    '',
    `- Sous-chapitres : ${L.length}`,
    `- Cours (cartographie) : ${niveaux}`,
    `- Avec au moins un exemple résolu dans la partie de cours reliée : ${n((l) => l.exemples > 0)}`,
    `- Avec une séance guidée : ${n((l) => l.seance)}`,
    `- Avec de l’entraînement relié (questions, cartes) : ${n((l) => l.entrainement > 0)}`,
    `- Avec des objectifs (compétence reliée ou guide du chapitre) : ${n((l) => l.objectifs)}`,
    `- Avec au moins une erreur fréquente cataloguée : ${n((l) => l.erreurs > 0)}`,
    `- Avec des prérequis déclarés : ${n((l) => l.prerequis > 0)}`,
    `- Parties de cours avec au moins un bloc de plus de ${SEUILS_ALLEGEMENT.paragraphe} caractères : ${n((l) => l.blocsLongs > 0)}`,
    '',
    '## Statut pédagogique réel',
    '',
    'Un cours (résumé, formules, exemples) ne suffit pas : un sous-chapitre n’a un **parcours complet** que si une séance guidée',
    'y est reliée, si ses questions permettent d’établir un acquis sur les trois niveaux (2 éléments distincts en connaissance,',
    '2 en compréhension, 3 en application dans au moins 2 situations), et s’il a au moins une erreur cataloguée et un exemple résolu (dans le cours ou dans la séance).',
    '',
    ...(Object.keys(LIBELLE_STATUT) as StatutPedagogique[]).map((k) => `- ${LIBELLE_STATUT[k]} : ${n((l) => l.statut === k)}`),
    `- Sous-chapitres où un acquis peut être établi (preuves suffisantes) : ${n((l) => l.preuvesSuffisantes)}`,
    '',
    '## Par chapitre',
    '',
    '| Chapitre | Sous-chapitres | Parcours complets | Évaluables | Évaluation partielle | Cours seul | Insuffisant |',
    '|---|---|---|---|---|---|---|',
    ...[...new Set(L.map((l) => l.chapitre))].map((c) => {
      const C = L.filter((l) => l.chapitre === c);
      const k = (s: StatutPedagogique) => C.filter((l) => l.statut === s).length || '—';
      return `| ${c} | ${C.length} | ${k('parcours-complet')} | ${k('evaluable')} | ${k('evaluation-partielle')} | ${k('cours-seul')} | ${k('insuffisant')} |`;
    }),
    '',
    '## Matrice : statut et preuves',
    '',
    '| Sous-chapitre | Statut | Séances | Évalués C / Co / A | Situations (A) | Compétences | Notions |',
    '|---|---|---|---|---|---|---|',
    ...L.map(
      (l) =>
        `| ${l.key.replace('maths/', '')} | ${LIBELLE_STATUT[l.statut]} | ${l.seances.map((x) => x.replace('seance-maths-', '')).join(', ') || '—'} | ${l.parNiveau.connaissance} / ${l.parNiveau.comprehension} / ${l.parNiveau.application} | ${l.situationsApplication || '—'} | ${l.competences.join(', ') || '—'} | ${l.notions.join(', ') || '—'} |`,
    ),
    '',
    '## Détail : cours, exemples, erreurs, prérequis',
    '',
    '| Sous-chapitre | Type de savoir | Cours | Exemples | Séance | Entraînement | Objectifs | Erreurs | Prérequis | Blocs longs |',
    '|---|---|---|---|---|---|---|---|---|---|',
    ...L.map((l) => `| ${l.key.replace('maths/', '')} — ${l.titre} | ${l.type} | ${l.cours} | ${l.exemples} | ${l.seance ? 'oui' : '—'} | ${l.entrainement || '—'} | ${l.objectifs ? 'oui' : '—'} | ${l.erreurs || '—'} | ${l.prerequis || '—'} | ${l.blocsLongs || '—'} |`),
    '',
  ];
  return out.join('\n');
}
