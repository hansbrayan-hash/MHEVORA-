import type { CompetencyGaps, CompetencyState } from '@/tracking/competencies';
import type { Stats } from '@/tracking/stats';
import type { SubjectId } from '@/types/education';
import { addDays, currentStreak, isActiveDay, isoDay, minutesThisWeek } from './model';

/**
 * Titre contextuel de Progression : UNE phrase choisie d'après la situation réelle de l'élève.
 * Rien n'est inventé : chaque titre s'appuie sur une donnée calculée (statistiques, compétences, journal).
 *
 * Priorité : aucune activité → compétence tout juste confirmée → compétence presque confirmée
 * → erreur qui revient → activités en cours → série interrompue → série en cours → bilan de la semaine.
 */

export type HeadlineKind = 'empty' | 'confirmed' | 'almost' | 'recurring-error' | 'resume' | 'streak-broken' | 'streak' | 'week';

export type HeadlineAction =
  | { type: 'learn' }
  | { type: 'subject'; subjectId: SubjectId; tab: 'entrainement' | 'progression' }
  | { type: 'activity'; activityId: string };

export interface Headline {
  kind: HeadlineKind;
  /** Titre en trois morceaux : la partie `em` est mise en valeur (italique). */
  title: { before: string; em: string; after: string };
  body: string;
  action?: { label: string; target: HeadlineAction };
}

const RECENT_MS = 2 * 86_400_000;
const plural = (n: number, one: string, many: string) => (n > 1 ? many : one);

/** Ce qui manque, en une phrase (« une réussite dans une autre situation, un autre jour »). */
export function missingSentence(g: CompetencyGaps): string {
  const parts: string[] = [];
  if (g.successes) parts.push(g.successes === 1 ? 'une réussite de plus' : `${g.successes} réussites de plus`);
  if (g.context && g.day) parts.push(g.successes ? 'dans une autre situation, un autre jour' : 'une réussite dans une autre situation, un autre jour');
  else if (g.context) parts.push(g.successes ? 'dans une autre situation' : 'une réussite dans une autre situation');
  else if (g.day) parts.push(g.successes ? 'un autre jour' : 'une réussite un autre jour');
  if (g.last) parts.push('réussir la prochaine évaluation');
  if (g.recent) parts.push('un taux récent d’au moins 75 %');
  return parts.join(', ');
}

/** Ce qui manque, en libellé court pour une ligne de liste (« autre situation, autre jour »). */
export function missingShort(g: CompetencyGaps): string {
  const parts: string[] = [];
  if (g.successes) parts.push(`${g.successes} ${plural(g.successes, 'réussite', 'réussites')}`);
  if (g.context) parts.push('autre situation');
  if (g.day) parts.push('autre jour');
  if (g.last) parts.push('réussir la prochaine');
  if (g.recent) parts.push('75 % de réussite récente');
  return parts.join(', ');
}

/** Compétence presque confirmée : les réussites sont là, il ne manque que la variété (situation et/ou jour). */
export function isAlmostConfirmed(c: CompetencyState): boolean {
  return c.status === 'in_progress' && c.gaps.successes === 0 && !c.gaps.last && !c.gaps.recent && (c.gaps.context || c.gaps.day);
}

/** Compétences en cours, de la plus proche de la confirmation à la plus éloignée. */
export function byCloseness(list: CompetencyState[]): CompetencyState[] {
  const remaining = (c: CompetencyState) => c.gaps.successes * 2 + (c.gaps.context ? 1 : 0) + (c.gaps.day ? 1 : 0) + (c.gaps.last ? 2 : 0) + (c.gaps.recent ? 1 : 0);
  return [...list].sort((a, b) => remaining(a) - remaining(b) || b.successes - a.successes || (b.lastAt ?? 0) - (a.lastAt ?? 0));
}

/** `subjectName` : nom court d'une matière (injecté pour garder ce module pur et testable). */
export function progressHeadline(stats: Stats, today: Date, subjectName: (id: SubjectId) => string): Headline {
  const now = today.getTime();

  if (!stats.activities) {
    return {
      kind: 'empty',
      title: { before: 'Ta progression commence ', em: 'ici.', after: '' },
      body: 'Fais un questionnaire, une simulation ou pose une question : tout ce que tu fais apparaîtra sur cette page.',
      action: { label: 'Choisir une activité', target: { type: 'learn' } },
    };
  }

  const justConfirmed = stats.confirmed.filter((c) => c.lastAt && now - c.lastAt <= RECENT_MS).sort((a, b) => (b.lastAt ?? 0) - (a.lastAt ?? 0))[0];
  if (justConfirmed) {
    return {
      kind: 'confirmed',
      title: { before: 'Tu viens de confirmer ', em: `« ${justConfirmed.label} »`, after: '.' },
      body: `${justConfirmed.successes} réussites autonomes, dans des situations différentes et sur plusieurs jours : c’est une compétence confirmée.`,
      action: { label: `Voir le bilan de ${subjectName(justConfirmed.subjectId).toLowerCase()}`, target: { type: 'subject', subjectId: justConfirmed.subjectId, tab: 'progression' } },
    };
  }

  const almost = byCloseness(stats.inProgress.filter(isAlmostConfirmed))[0];
  if (almost) {
    const first = stats.confirmed.length === 0;
    return {
      kind: 'almost',
      title: { before: 'Tu es tout près de confirmer ', em: first ? 'ta première compétence.' : 'une nouvelle compétence.', after: '' },
      body: `« ${almost.label} » : ${almost.successes} ${plural(almost.successes, 'réussite', 'réussites')} sur ${almost.attempts}. Il te manque ${missingSentence(almost.gaps)}.`,
      action: { label: `S’entraîner en ${subjectName(almost.subjectId).toLowerCase()}`, target: { type: 'subject', subjectId: almost.subjectId, tab: 'entrainement' } },
    };
  }

  const error = stats.recurringErrors.find((e) => !e.resolved);
  if (error) {
    return {
      kind: 'recurring-error',
      title: { before: 'Une erreur revient : ', em: error.label, after: '.' },
      body: `Elle est apparue ${error.count} fois dans tes activités. Reprends ce point avant d’avancer : la prochaine réussite la marquera comme dépassée.`,
    };
  }

  const resumable = stats.resumable;
  if (resumable.length) {
    const n = resumable.length;
    const latest = resumable[0];
    return {
      kind: 'resume',
      title: { before: 'Tu as ', em: n === 1 ? 'une activité' : `${n} activités`, after: ' à terminer.' },
      body: n === 1 ? `« ${latest.title} » t’attend là où tu en étais.` : `La plus récente : « ${latest.title} ». Chacune reprend là où tu en étais.`,
      action: { label: 'Reprendre', target: { type: 'activity', activityId: latest.id } },
    };
  }

  const streak = currentStreak(stats.days, today);
  const activeToday = isActiveDay(stats.days.find((d) => d.date === isoDay(today)));
  if (!streak) {
    const lastActive = [...stats.days].filter(isActiveDay).sort((a, b) => b.date.localeCompare(a.date))[0];
    if (lastActive && lastActive.date < isoDay(addDays(today, -1))) {
      const when = new Date(`${lastActive.date}T12:00:00`).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
      return {
        kind: 'streak-broken',
        title: { before: 'Reprends aujourd’hui pour ', em: 'relancer ta série.', after: '' },
        body: `Ton dernier jour de travail remonte au ${when}. Une séance courte suffit pour repartir.`,
        action: { label: 'Choisir une activité', target: { type: 'learn' } },
      };
    }
  }
  if (streak >= 2) {
    return {
      kind: 'streak',
      title: { before: '', em: `${streak} jours d’affilée.`, after: activeToday ? ' Continue sur ta lancée.' : ' Une séance aujourd’hui prolonge ta série.' },
      body: `${Math.round(minutesThisWeek(stats.days, today))} min de travail cette semaine, ${stats.distinct} ${plural(stats.distinct, 'activité différente', 'activités différentes')} au total.`,
    };
  }

  return {
    kind: 'week',
    title: { before: 'Chaque réussite autonome ', em: 'compte.', after: '' },
    body: `${stats.distinct} ${plural(stats.distinct, 'activité différente', 'activités différentes')} jusqu’ici. Une compétence est confirmée après 3 réussites autonomes, dans 2 situations et sur 2 jours.`,
    action: { label: 'Choisir une activité', target: { type: 'learn' } },
  };
}

/** Phrase d'en-tête de l'espace matière, d'après le bilan de cette matière seulement. */
export function subjectLead(stats: Stats): string {
  if (!stats.activities) return 'Commence par un cours ou un questionnaire : ton bilan se construira au fil de ton travail.';
  if (stats.confirmed.length) {
    const n = stats.confirmed.length;
    return `${n} ${plural(n, 'compétence confirmée', 'compétences confirmées')} ici, dont « ${stats.confirmed[0].label} ».`;
  }
  const ordered = byCloseness(stats.inProgress);
  const best = ordered.find((c) => c.successes > 0 && !c.gaps.last);
  const hard = ordered.filter((c) => c.gaps.last && c !== best).pop();
  if (best) {
    const a = `« ${best.label} » avance bien : ${best.successes} ${plural(best.successes, 'réussite', 'réussites')} sur ${best.attempts}.`;
    return hard ? `${a} « ${hard.label} » demande encore du travail.` : a;
  }
  if (stats.resumable.length) return `${stats.resumable.length} ${plural(stats.resumable.length, 'activité en cours', 'activités en cours')} : reprends là où tu en étais.`;
  return `${stats.distinct} ${plural(stats.distinct, 'activité', 'activités')} jusqu’ici. Continue à t’entraîner pour faire avancer tes compétences.`;
}

/** Conseil concret pour faire avancer une compétence, d'après ce qui manque (jamais une promesse de résultat). */
export function competencyAdvice(g: CompetencyGaps): string {
  if (g.last) return 'La dernière évaluation sur ce point n’a pas été réussie : reprends la méthode, puis réussis la prochaine.';
  const where = g.context ? 'dans un autre type d’activité (exercice, questionnaire ou simulation LAB)' : '';
  const when = g.day ? 'un autre jour que la dernière fois' : '';
  const how = [where, when].filter(Boolean).join(', ');
  if (g.successes) return `Réussis encore ${g.successes === 1 ? 'une fois' : `${g.successes} fois`} ce point${how ? `, ${how}` : ''}.`;
  if (how) return `Refais une question sur ce point ${how}.`;
  if (g.recent) return 'Tes réussites récentes doivent atteindre 75 % : continue sur ce point.';
  return 'Tous les critères sont réunis.';
}
