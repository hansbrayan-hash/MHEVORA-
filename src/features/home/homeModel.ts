import { addDays, currentStreak, isActiveDay, isoDay, type DayActivity } from '@/features/progress/model';

/**
 * Accueil (Phase 2) : fonctions pures, testées.
 * Le message d'accueil et les cases de la semaine ne s'appuient que sur le journal réel de l'élève.
 */

/** `none` : rien ne suit le message (accueil sans bloc d'action), la phrase n'annonce donc aucun bloc. */
export type NextStep = 'resume' | 'suggestion' | 'learn' | 'none';

const plural = (n: number, one: string, many: string) => (n > 1 ? many : one);
const dayMap = (days: DayActivity[]) => {
  const m = new Map<string, DayActivity>();
  for (const d of days) {
    const p = m.get(d.date);
    m.set(d.date, p ? { date: d.date, minutes: p.minutes + d.minutes, active: isActiveDay(p) || isActiveDay(d) } : d);
  }
  return m;
};

/**
 * Phrase d'accueil : où en est l'élève, sans reproche et sans répéter ce que les blocs suivants affichent
 * (pas de minutes, pas de titre d'activité). Suivie d'un lien vers le bloc « Pour aujourd'hui ».
 */
export function welcomeLine(days: DayActivity[], today: Date, hasActivities: boolean, next: NextStep): string {
  if (!hasActivities) return next === 'none' ? 'Commence par un cours ou un questionnaire dans Apprendre : chaque séance sera suivie.' : 'Commence par un cours ou un questionnaire : chaque séance sera suivie ici.';
  const m = dayMap(days);
  const streak = currentStreak(days, today);
  const todayActive = isActiveDay(m.get(isoDay(today)));
  let first: string;
  if (todayActive) first = streak >= 2 ? `Tu en es à ${streak} jours de travail d’affilée.` : 'Tu as déjà travaillé aujourd’hui.';
  else if (streak >= 1) first = streak >= 2 ? `Tu as travaillé ${streak} jours d’affilée jusqu’à hier.` : 'Tu as travaillé hier.';
  else {
    const last = [...m.values()].filter(isActiveDay).map((d) => d.date).sort().pop();
    if (!last) first = 'Ton travail suivi apparaîtra ici, jour après jour.';
    else {
      const d = new Date(`${last}T12:00:00`);
      const ago = Math.round((new Date(`${isoDay(today)}T12:00:00`).getTime() - d.getTime()) / 86_400_000);
      first = ago <= 6
        ? `Ta dernière séance date de ${d.toLocaleDateString('fr-FR', { weekday: 'long' })}.`
        : `Ta dernière séance date du ${d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}.`;
    }
  }
  if (next === 'none') return first;
  const link = next === 'resume' ? 'Voici par où reprendre.' : next === 'suggestion' ? 'Voici une idée pour aujourd’hui.' : 'Choisis un chapitre pour avancer.';
  return `${first} ${link}`;
}

/** Lundi de la semaine de `d` (les semaines vont du lundi au dimanche, comme l'objectif hebdomadaire). */
export const mondayOf = (d: Date) => addDays(d, -((d.getDay() + 6) % 7));

/**
 * Répartit des durées exactes en minutes entières dont la somme est égale au total arrondi
 * (méthode du plus fort reste) : 2,75 + 2,5 = 5,25 → 3 + 2 = 5, jamais 3 + 3 = 6.
 */
export function allocateMinutes(exact: number[]): number[] {
  const target = Math.round(exact.reduce((a, b) => a + b, 0));
  const out = exact.map((x) => Math.floor(x));
  let rest = target - out.reduce((a, b) => a + b, 0);
  const order = exact.map((x, i) => ({ i, r: x - Math.floor(x) })).sort((a, b) => b.r - a.r || a.i - b.i);
  for (const { i } of order) {
    if (rest <= 0) break;
    out[i]++;
    rest--;
  }
  return out;
}

export interface WeekBox {
  date: string;
  /** « lun. », « mar. »… */
  weekday: string;
  dayOfMonth: number;
  isToday: boolean;
  future: boolean;
  active: boolean;
  /** Minutes exactes ce jour-là. */
  minutes: number;
  /** Texte de la case : « 3 min », « < 1 min », « — » (rien), « » (à venir). */
  label: string;
}

export interface WeekView {
  boxes: WeekBox[];
  /** Total exact de la semaine (somme des jours), arrondi seulement à l'affichage. */
  minutes: number;
  activeDays: number;
}

const WEEKDAYS = ['lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.', 'dim.'];

/** La semaine en cours, du lundi au dimanche : une case par jour, minutes réelles. */
export function weekView(days: DayActivity[], today: Date): WeekView {
  const m = dayMap(days);
  const monday = mondayOf(today);
  const t = isoDay(today);
  const raw = Array.from({ length: 7 }, (_, i) => {
    const d = addDays(monday, i);
    const date = isoDay(d);
    const day = m.get(date);
    return { date, d, future: date > t, minutes: date > t ? 0 : day?.minutes ?? 0, active: date <= t && isActiveDay(day) };
  });
  const shown = allocateMinutes(raw.map((r) => r.minutes));
  const boxes = raw.map((r, i) => ({
    date: r.date,
    weekday: WEEKDAYS[i],
    dayOfMonth: r.d.getDate(),
    isToday: r.date === t,
    future: r.future,
    active: r.active,
    minutes: r.minutes,
    label: r.future ? '' : r.minutes > 0 ? (shown[i] > 0 ? `${shown[i]} min` : '< 1 min') : r.active ? '✓' : '—',
  }));
  return { boxes, minutes: raw.reduce((a, r) => a + r.minutes, 0), activeDays: raw.filter((r) => r.active).length };
}

/** Semaine précédente (lundi → dimanche) : minutes exactes et jours de travail. */
export function previousWeek(days: DayActivity[], today: Date): { minutes: number; activeDays: number } {
  const m = dayMap(days);
  const monday = addDays(mondayOf(today), -7);
  let minutes = 0;
  let activeDays = 0;
  for (let i = 0; i < 7; i++) {
    const day = m.get(isoDay(addDays(monday, i)));
    minutes += day?.minutes ?? 0;
    if (isActiveDay(day)) activeDays++;
  }
  return { minutes, activeDays };
}

export const workDaysText = (n: number) => `${n} ${plural(n, 'jour', 'jours')} de travail`;

/**
 * Résumé de la semaine : la phrase affichée en tête de « Ta semaine » (Accueil) ET en haut de Progression.
 * Une seule fonction pour que les deux écrans disent exactement la même chose.
 * `duration` formate une durée exacte en minutes (ex. durationLabel) ; l'arrondi se fait seulement là.
 */
export function weekSummaryText(week: { minutes: number; activeDays: number }, goalMinutes: number, today: Date, duration: (min: number) => string): string {
  const goalText = duration(goalMinutes);
  const worked = week.minutes > 0 || week.activeDays > 0;
  if (!worked) return today.getDay() === 1 ? `Ta semaine commence aujourd’hui. Ton objectif : ${goalText}.` : `Rien encore cette semaine. Ton objectif : ${goalText}.`;
  const reached = week.minutes >= goalMinutes;
  return `${duration(week.minutes)} cette semaine, sur ton objectif de ${goalText}.${reached ? ' Objectif atteint.' : ''} ${workDaysText(week.activeDays)} depuis lundi.`;
}
