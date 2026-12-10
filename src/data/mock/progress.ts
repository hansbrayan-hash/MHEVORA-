import { addDays, isoDay, type ActivityEvent, type Competency, type DayActivity, type SubjectMastery } from '@/features/progress/model';

/**
 * Données de DÉMONSTRATION (compte fictif « Aïcha ») en attendant le suivi réel côté serveur.
 * Les résultats réels de MHÉVORA LAB s'y ajoutent automatiquement (voir progressService).
 */

/** 12 semaines d'activité : profil régulier en semaine, plus léger le week-end, quelques jours sans travail. */
export function mockDailyActivity(today: Date): DayActivity[] {
  const out: DayActivity[] = [];
  for (let i = 83; i >= 0; i--) {
    const d = addDays(today, -i);
    const dow = (d.getDay() + 6) % 7;
    const seed = (i * 37 + dow * 11) % 23;
    let minutes = dow < 5 ? 18 + ((seed * 7) % 42) : seed % 3 === 0 ? 0 : 10 + (seed % 25);
    if (seed === 4 || seed === 17) minutes = 0; // jours sans activité, réalistes
    if (i <= 5) minutes = Math.max(minutes, 15); // série en cours de 6 jours
    out.push({ date: isoDay(d), minutes });
  }
  return out;
}

export const mockMastery: SubjectMastery[] = [
  { subjectId: 'maths', history: [{ label: 'Séq. 1', value: 0.52 }, { label: 'Séq. 2', value: 0.61 }, { label: 'Séq. 3', value: 0.68 }] },
  { subjectId: 'pct', history: [{ label: 'Séq. 1', value: 0.38 }, { label: 'Séq. 2', value: 0.44 }, { label: 'Séq. 3', value: 0.47 }] },
  { subjectId: 'svt', history: [{ label: 'Séq. 1', value: 0.49 }, { label: 'Séq. 2', value: 0.58 }, { label: 'Séq. 3', value: 0.55 }] },
  { subjectId: 'langue-francaise', history: [{ label: 'Séq. 1', value: 0.66 }, { label: 'Séq. 2', value: 0.69 }, { label: 'Séq. 3', value: 0.72 }] },
  { subjectId: 'anglais', history: [{ label: 'Séq. 1', value: 0.74 }, { label: 'Séq. 2', value: 0.78 }, { label: 'Séq. 3', value: 0.81 }] },
  { subjectId: 'philosophie', history: [{ label: 'Séq. 1', value: 0.21 }, { label: 'Séq. 2', value: 0.29 }, { label: 'Séq. 3', value: 0.34 }] },
];

export const mockCompetencies: Competency[] = [
  { id: 'maths.suites.recurrence', label: 'Raisonner par récurrence', subjectId: 'maths', level: 0.82, acquired: true, source: 'exercices' },
  { id: 'maths.suites.limite', label: 'Étudier la limite d’une suite', subjectId: 'maths', level: 0.71, acquired: false, source: 'exercices' },
  { id: 'maths.complexes.forme', label: 'Passer d’une forme algébrique à une forme exponentielle', subjectId: 'maths', level: 0.64, acquired: false, source: 'exercices' },
  { id: 'pct.cinematique.mruv', label: 'Exploiter les équations du MRUV', subjectId: 'pct', level: 0.58, acquired: false, source: 'exercices' },
  { id: 'svt.genetique.brassage', label: 'Expliquer le brassage génétique', subjectId: 'svt', level: 0.77, acquired: true, source: 'exercices' },
  { id: 'langue-francaise.dissertation.plan', label: 'Construire un plan de dissertation', subjectId: 'langue-francaise', level: 0.8, acquired: true, source: 'exercices' },
];

export function mockEvents(today: Date): ActivityEvent[] {
  const at = (daysAgo: number, h: number, m = 0) => { const d = addDays(today, -daysAgo); d.setHours(h, m); return d.getTime(); };
  return [
    { id: 'e1', at: at(0, 7, 40), kind: 'lesson', subjectId: 'maths', title: 'Suites arithmétiques et géométriques', detail: 'Leçon · 62 % parcourus' },
    { id: 'e2', at: at(1, 18, 10), kind: 'challenge', subjectId: 'pct', title: 'Défi du jour : MRUV', detail: 'Méthode trouvée en 3 indices', score: 70 },
    { id: 'e3', at: at(1, 17, 20), kind: 'exercise', subjectId: 'maths', title: 'Raisonnement par récurrence', detail: '5 exercices', score: 84 },
    { id: 'e4', at: at(2, 19, 0), kind: 'lesson', subjectId: 'svt', title: 'Brassage interchromosomique', detail: 'Leçon terminée' },
    { id: 'e5', at: at(3, 16, 45), kind: 'exercise', subjectId: 'langue-francaise', title: 'Plan dialectique', detail: '2 sujets', score: 78 },
  ];
}
