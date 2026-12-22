import { FAMILY_DIMENSIONS, SUBJECT_FAMILY } from '@/content/objectives';
import { findSubChapter, type SubChapter } from '@/content/referentiel';
import { METHODES } from './methodes';
import { TYPAGE } from './typesSavoir';
import type { EtapeUnite, TypeSavoir, UniteApprentissage, Verification } from './types';

/**
 * Moteur pédagogique, phase A : construction des unités d'apprentissage à partir du référentiel et des déroulés.
 * Fonctions pures. Aucun écran ne les utilise encore. Aucun contenu n'est créé ni rattaché.
 */

/** Type de savoir d'un sous-chapitre, ou undefined s'il n'est pas typé (matière ou chapitre sans référentiel détaillé). */
export function typeSavoirDe(sc: Pick<SubChapter, 'subjectId' | 'chapterId' | 'slug'>): TypeSavoir | undefined {
  const t = TYPAGE[`${sc.subjectId}/${sc.chapterId}`];
  if (!t) return undefined;
  return t.exceptions?.[sc.slug]?.type ?? t.type;
}

/**
 * Unité d'apprentissage par défaut d'un sous-chapitre : le déroulé de son type de savoir, adapté à sa matière.
 * - Seuls les niveaux de la famille de la matière sont gardés (src/content/objectives.ts).
 * - Une exigence d'apprentissage du propriétaire (parties distinctes) répète les étapes `parPartie` pour chaque partie.
 * - Aucune étape n'est reliée à un contenu : elles sont toutes « non-rattachee ». Le rattachement viendra plus tard ;
 *   ce n'est ni une absence ni une disponibilité.
 * - La vérification de l'unité est « structure » : une structure n'est pas un contenu validé.
 */
export function uniteParDefaut(sc: SubChapter): UniteApprentissage | undefined {
  const typeSavoir = typeSavoirDe(sc);
  if (!typeSavoir) return undefined;
  const famille = SUBJECT_FAMILY[sc.subjectId];
  const niveaux = FAMILY_DIMENSIONS[famille].map((d) => d.id);
  const parties = sc.learning?.parts ?? [];

  const etapes: EtapeUnite[] = METHODES[typeSavoir].deroule.flatMap((m, i) => {
    const base = {
      type: m.type,
      consigne: m.consigne,
      dimensions: m.dimensions.filter((d) => niveaux.includes(d)),
      experiences: [...m.experiences],
      ...(m.modeLab ? { modeLab: m.modeLab } : {}),
      disponibilite: 'non-rattachee' as const,
      refs: [],
    };
    const id = `${i + 1}-${m.type}`;
    if (m.parPartie && parties.length > 0) return parties.map((partie, p) => ({ ...base, id: `${id}:${p + 1}`, partie }));
    return [{ ...base, id }];
  });

  return {
    sousChapitre: sc.key,
    subjectId: sc.subjectId,
    typeSavoir,
    dimensionsVisees: niveaux,
    etapes,
    verification: 'structure',
    analyseProvisoire: true,
  };
}

export function uniteDe(key: string): UniteApprentissage | undefined {
  const sc = findSubChapter(key);
  return sc ? uniteParDefaut(sc) : undefined;
}

// ─── Vérification des contenus ─────────────────────────────────────────────────

const ORDRE_VERIFICATION: Verification[] = ['structure', 'redige-mhevora', 'relu-enseignant', 'teste-eleves'];

/**
 * Degré de vérification d'un contenu existant d'après son champ `review`.
 * Un contenu sans ce champ est traité comme non relu : on ne présume jamais une validation.
 */
export function verificationDuContenu(review: 'pending' | 'reviewed' | undefined): Verification {
  return review === 'reviewed' ? 'relu-enseignant' : 'redige-mhevora';
}

/** Une unité n'est jamais plus vérifiée que le moins vérifié de ses éléments. Sans élément : « structure ». */
export function verificationMinimale(niveaux: Verification[]): Verification {
  if (niveaux.length === 0) return 'structure';
  return ORDRE_VERIFICATION[Math.min(...niveaux.map((v) => ORDRE_VERIFICATION.indexOf(v)))];
}

/** Seule une relecture par un enseignant (ou un test avec des élèves) vaut validation. */
export const estValide = (v: Verification) => v === 'relu-enseignant' || v === 'teste-eleves';

export { BLOCS_PAR_ETAPE, ETAPES, TYPES_ETAPE, etapeProduitPreuve } from './etapes';
export { PROFILS_MATIERES } from './matieres';
export { METHODES, TYPES_SAVOIR, pertinence } from './methodes';
export { TYPAGE } from './typesSavoir';
export type * from './types';
