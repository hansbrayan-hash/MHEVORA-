/**
 * Règles de validation des actions de l'élève — fonctions pures et déterministes.
 * Chaque erreur renvoie un code stable, une gravité et une explication.
 */
import type { Mistake, ValidationResult } from '../../core/types';
import { BURETTE, DROPWISE_MAX_FLOW } from './science/apparatus';
import { INDICATORS, colorChangeVolume, equivalenceVolume, indicatorSuitability, type IndicatorId, type TitrationSystem } from './science/chemistry';
import {
  CURRICULUM,
  EQUIPMENT,
  INTERPRETATIONS,
  MOUNT_EXPLANATIONS,
  MOUNT_TARGET,
  RELATIONS,
  REQUIRED_TASKS,
  TASKS,
  type EquipmentId,
  type MountItem,
  type MountSlot,
  type SolutionId,
  type TaskId,
} from './content';

const K = Object.fromEntries(CURRICULUM.competencies.map((c) => [c.id.split('.').pop()!, c.id])) as Record<string, string>;
const ok = (notes?: string[]): ValidationResult => ({ ok: true, notes });
const fail = (...mistakes: Mistake[]): ValidationResult => ({ ok: false, mistakes });

/* ---------- Étape 1 : matériel ---------- */

export function validateEquipment(selected: EquipmentId[]): ValidationResult {
  const set = new Set(selected);
  const mistakes: Mistake[] = [];
  for (const item of EQUIPMENT) {
    if (item.role === 'required' && !set.has(item.id)) {
      mistakes.push({ code: `materiel.manquant.${item.id}`, stepId: 'materiel', severity: 'major', title: `Il manque : ${item.name}`, explanation: item.explanation, competencyId: K.materiel });
    }
    if (item.role === 'unneeded' && set.has(item.id)) {
      mistakes.push({ code: `materiel.inutile.${item.id}`, stepId: 'materiel', severity: 'minor', title: `Inutile : ${item.name}`, explanation: item.explanation, competencyId: K.materiel });
    }
  }
  return mistakes.length ? fail(...mistakes) : ok();
}

/* ---------- Étape 2 : montage ---------- */

export function validatePlacement(item: MountItem, slot: MountSlot, placed: Partial<Record<MountItem, MountSlot>>): ValidationResult {
  if (MOUNT_TARGET[item] !== slot) {
    return fail({ code: `montage.position.${item}`, stepId: 'montage', severity: 'minor', title: 'Mauvais emplacement', explanation: MOUNT_EXPLANATIONS[item], competencyId: K.montage });
  }
  if (item === 'erlenmeyer' && placed.agitateur !== 'socle') {
    return fail({ code: 'montage.ordre.erlenmeyer', stepId: 'montage', severity: 'minor', title: 'Pose d’abord l’agitateur', explanation: 'L’erlenmeyer se pose sur l’agitateur : il faut d’abord placer l’agitateur sur le socle.', competencyId: K.montage });
  }
  return ok();
}

/* ---------- Étape 3 : solutions et indicateur ---------- */

export interface SolutionsChoice {
  burette: SolutionId | null;
  erlenmeyer: SolutionId | null;
  indicator: IndicatorId | 'aucun' | null;
}

export function validateSolutions(choice: SolutionsChoice, system: TitrationSystem): ValidationResult {
  const mistakes: Mistake[] = [];
  const base = { stepId: 'solutions', competencyId: K.protocole } as const;

  if (choice.burette !== 'soude') {
    mistakes.push({
      ...base,
      code: `solutions.burette.${choice.burette}`,
      severity: choice.burette === 'eau' ? 'critical' : 'major',
      title: 'Contenu de la burette incorrect',
      explanation:
        choice.burette === 'eau'
          ? 'L’eau distillée ne réagit pas avec l’acide : aucun dosage n’est possible. La burette contient la solution titrante, la soude de concentration connue.'
          : 'Dans ce protocole, la burette contient la solution titrante, de concentration connue (soude, Cb = 0,100 mol/L). La solution de concentration inconnue est prélevée avec précision à la pipette jaugée.',
    });
  }
  if (choice.erlenmeyer !== 'acide') {
    mistakes.push({
      ...base,
      code: `solutions.erlenmeyer.${choice.erlenmeyer}`,
      severity: 'major',
      title: 'Contenu de l’erlenmeyer incorrect',
      explanation: 'L’erlenmeyer contient la solution titrée : le volume connu Va = 10,0 mL d’acide chlorhydrique, dont on cherche la concentration.',
    });
  }
  if (!choice.indicator || choice.indicator === 'aucun') {
    mistakes.push({ ...base, code: 'solutions.indicateur.aucun', severity: 'major', competencyId: K.indicateur, title: 'Pas d’indicateur coloré', explanation: 'Les solutions d’acide chlorhydrique et de soude sont incolores : sans indicateur coloré, l’équivalence est invisible.' });
  } else {
    const ind = INDICATORS[choice.indicator];
    const suit = indicatorSuitability(system, ind);
    if (suit === 'unsuitable') {
      mistakes.push({ ...base, code: `solutions.indicateur.${ind.id}`, severity: 'major', competencyId: K.indicateur, title: `${ind.name} : indicateur inadapté`, explanation: `Sa zone de virage (pH ${fmt(ind.zone[0])} à ${fmt(ind.zone[1])}) n’est pas entièrement dans le saut de pH autour de l’équivalence (pH = 7). Le virage se produirait avant l’équivalence. Choisis un indicateur dont la zone de virage contient 7.` });
    } else if (suit === 'acceptable') {
      return mistakes.length ? fail(...mistakes) : ok([`${ind.name} convient : sa zone de virage (${fmt(ind.zone[0])}–${fmt(ind.zone[1])}) est dans le saut de pH. Le BBT est cependant idéal car sa zone contient pH = 7.`]);
    }
  }
  return mistakes.length ? fail(...mistakes) : ok();
}

/* ---------- Étape 4 : préparation ---------- */

/** Vérifie l'opération choisie au moment où l'élève la sélectionne. */
export function validateNextTask(done: TaskId[], next: TaskId): ValidationResult {
  const task = TASKS.find((t) => t.id === next)!;
  if (task.trap) {
    return fail({ code: `preparation.piege.${task.id}`, stepId: 'preparation', severity: task.trap.severity, title: 'Opération incorrecte', explanation: task.trap.explanation, competencyId: K.protocole });
  }
  const missing = (task.after ?? []).filter((id) => !done.includes(id));
  if (missing.length) {
    const before = TASKS.find((t) => t.id === missing[0])!;
    return fail({ code: `preparation.ordre.${task.id}`, stepId: 'preparation', severity: 'minor', title: 'Ordre incorrect', explanation: `Avant cette opération, il faut d’abord : « ${before.label} ».`, competencyId: K.protocole });
  }
  return ok();
}

export function preparationComplete(done: TaskId[]): boolean {
  return REQUIRED_TASKS.every((id) => done.includes(id));
}

/* ---------- Étape 5 : titrage ---------- */

/** Zone « proche de l'équivalence » : dans le dernier millilitre avant le virage. */
export const APPROACH_WINDOW = 1.0;

export function checkFlow(args: { vPoured: number; flow: number; agitation: boolean; system: TitrationSystem; indicator: IndicatorId }): Mistake | null {
  const vTurn = colorChangeVolume(args.system, INDICATORS[args.indicator]);
  if (args.flow > 0 && !args.agitation) {
    return { code: 'titrage.agitation', stepId: 'titrage', severity: 'minor', title: 'Agitation arrêtée', explanation: 'Sans agitation, la soude ne se répartit pas dans tout l’erlenmeyer : la couleur observée est trompeuse. Relance l’agitation.', competencyId: K.equivalence };
  }
  if (args.flow > DROPWISE_MAX_FLOW && args.vPoured > vTurn - APPROACH_WINDOW && args.vPoured < vTurn) {
    return { code: 'titrage.debit', stepId: 'titrage', severity: 'minor', title: 'Débit trop rapide', explanation: 'Près de l’équivalence, une seule goutte fait changer la couleur. Il faut verser goutte à goutte pour ne pas dépasser le virage.', competencyId: K.equivalence };
  }
  return null;
}

export type EndpointQuality = 'not-reached' | 'excellent' | 'slight-overshoot' | 'overshoot';

export function classifyEndpoint(vStop: number, system: TitrationSystem, indicator: IndicatorId): EndpointQuality {
  const delta = vStop - colorChangeVolume(system, INDICATORS[indicator]);
  if (delta < 0) return 'not-reached';
  if (delta <= 2 * BURETTE.dropVolume + 1e-9) return 'excellent';
  if (delta <= 0.3) return 'slight-overshoot';
  return 'overshoot';
}

export function validateEndpoint(vStop: number, system: TitrationSystem, indicator: IndicatorId): ValidationResult {
  const q = classifyEndpoint(vStop, system, indicator);
  const ind = INDICATORS[indicator];
  const base = { stepId: 'titrage', competencyId: K.equivalence } as const;
  if (q === 'not-reached') {
    return fail({ ...base, code: 'titrage.trop-tot', severity: 'major', title: 'Équivalence pas encore atteinte', explanation: `La solution est encore ${ind.acidColorName === 'incolore' ? 'incolore' : ind.acidColorName} : il reste de l’acide à neutraliser. L’équivalence est repérée par le changement de couleur persistant de l’indicateur.` });
  }
  if (q === 'overshoot') {
    return fail({ ...base, code: 'titrage.depassement', severity: 'major', title: 'Équivalence dépassée', explanation: `Tu as versé trop de soude après le virage : le volume lu sera supérieur au volume équivalent et Ca sera surestimée. Recommence en versant goutte à goutte près du virage.` });
  }
  if (q === 'slight-overshoot') {
    return ok(['Léger dépassement (quelques gouttes) : le résultat reste acceptable, mais vise l’arrêt dès la première goutte qui fait virer la couleur.']);
  }
  return ok(['Arrêt parfait : la couleur a viré à la goutte près.']);
}

/** Vérifie qu'on ne vide pas la burette. */
export function buretteEmpty(vPoured: number) {
  return vPoured >= BURETTE.capacity - 1e-9;
}

/* ---------- Étape 6 : lecture ---------- */

export function validateReading(read: number, vPoured: number): ValidationResult {
  const base = { stepId: 'lecture', competencyId: K.lecture } as const;
  const err = Math.abs(read - vPoured);
  if (err <= BURETTE.readingPrecision + 1e-9) return ok();
  if (Math.abs(read - (BURETTE.capacity - vPoured)) <= BURETTE.readingPrecision + 1e-9) {
    return fail({ ...base, code: 'lecture.sens', severity: 'major', title: 'Graduation lue à l’envers', explanation: 'Sur une burette, le zéro est en haut : la graduation au niveau du liquide donne directement le volume versé.' });
  }
  if (Math.abs(err - 1) <= BURETTE.readingPrecision + 1e-9) {
    return fail({ ...base, code: 'lecture.mL', severity: 'minor', title: 'Erreur d’un millilitre', explanation: 'Repère d’abord le dernier nombre entier au-dessus du ménisque, puis compte les petites graduations (0,1 mL chacune).' });
  }
  return fail({ ...base, code: 'lecture.menisque', severity: 'minor', title: 'Lecture imprécise', explanation: 'Place ton œil au niveau du liquide et lis la graduation qui touche le bas du ménisque. Précision attendue : ±0,05 mL.' });
}

/* ---------- Étape 7 : calcul et interprétation ---------- */

export function validateRelation(id: (typeof RELATIONS)[number]['id']): ValidationResult {
  if (RELATIONS.find((r) => r.id === id)?.correct) return ok();
  return fail({ code: `calcul.relation.${id}`, stepId: 'calcul', severity: 'major', title: 'Relation incorrecte', explanation: 'À l’équivalence, n(H₃O⁺) = n(HO⁻), soit Ca·Va = Cb·VE : chaque concentration est multipliée par le volume de SA solution.', competencyId: K.calcul });
}

/** Tolérance relative sur Ca calculée (1 %). */
export const CALC_TOLERANCE = 0.01;

export function expectedCa(cb: number, va: number, vRead: number) {
  return (cb * vRead) / va;
}

export function validateConcentration(value: number, args: { cb: number; va: number; vRead: number }): ValidationResult {
  const base = { stepId: 'calcul', competencyId: K.calcul } as const;
  const expected = expectedCa(args.cb, args.va, args.vRead);
  const rel = (x: number) => Math.abs(x - expected) / expected;
  if (!Number.isFinite(value) || value <= 0) {
    return fail({ ...base, code: 'calcul.valeur', severity: 'minor', title: 'Valeur invalide', explanation: 'Saisis une concentration positive en mol/L, par exemple 0,095.' });
  }
  if (rel(value) <= CALC_TOLERANCE) return ok();
  if (rel(value / 1000) <= CALC_TOLERANCE || rel(value * 1000) <= CALC_TOLERANCE) {
    return fail({ ...base, code: 'calcul.unites', severity: 'minor', title: 'Problème d’unités', explanation: 'Va et VE sont tous deux en mL : leurs unités se simplifient. Le résultat s’exprime en mol/L, comme Cb.' });
  }
  const inverted = (args.cb * args.va) / args.vRead;
  if (Math.abs(value - inverted) / inverted <= CALC_TOLERANCE) {
    return fail({ ...base, code: 'calcul.inversion', severity: 'major', title: 'Volumes inversés', explanation: 'Ca = Cb·VE / Va : on multiplie par le volume de soude versé et on divise par le volume d’acide prélevé.' });
  }
  return fail({ ...base, code: 'calcul.faux', severity: 'major', title: 'Résultat incorrect', explanation: `Applique Ca = Cb·VE / Va avec Cb = ${fmt(args.cb, 3)} mol/L, VE = ${fmt(args.vRead, 2)} mL et Va = ${fmt(args.va, 1)} mL.` });
}

export function validateInterpretation(id: (typeof INTERPRETATIONS)[number]['id']): ValidationResult {
  if (INTERPRETATIONS.find((r) => r.id === id)?.correct) return ok();
  const explanation =
    id === 'ph7-toujours'
      ? 'pH = 7 à l’équivalence seulement pour un dosage acide fort / base forte à 25 °C. Avec un acide faible, le pH à l’équivalence est supérieur à 7.'
      : 'À l’équivalence, il ne reste ni acide ni soude en excès : les deux réactifs ont été entièrement consommés.';
  return fail({ code: `calcul.interpretation.${id}`, stepId: 'calcul', severity: 'minor', title: 'Interprétation incorrecte', explanation, competencyId: K.calcul });
}

/* ---------- Divers ---------- */

/** Concentrations d'acide possibles : un nouvel échantillon à chaque essai (déterministe). */
export const CA_VALUES = [0.08, 0.085, 0.09, 0.095, 0.1, 0.105, 0.11, 0.115, 0.12];

export function systemForAttempt(attempt: number): TitrationSystem {
  const ca = CA_VALUES[(attempt * 5 + 4) % CA_VALUES.length];
  return { ca, va: 10.0, cb: 0.1 };
}

export function fmt(n: number, digits = 1) {
  return n.toFixed(digits).replace('.', ',');
}

export { equivalenceVolume };
