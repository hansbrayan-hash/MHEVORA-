/**
 * Extraction de la structure d'un programme / d'une progression APC :
 * modules, séquences, chapitres, leçons, objectifs et compétences,
 * avec la page approximative et l'extrait exact du document source (référence conservée).
 */
export interface ProgrammeUnit {
  kind: 'module' | 'sequence' | 'chapitre' | 'lecon' | 'objectif' | 'competence' | 'famille_situations';
  ordinal: number;
  label: string;
  parentIndex: number | null;
  page: number | null;
  excerpt: string;
}

const RULES: { kind: ProgrammeUnit['kind']; re: RegExp; level: number }[] = [
  { kind: 'module', re: /^\s*module\s+([0-9IVXL]+)\s*[:.\-–]?\s*(.{3,140})$/i, level: 0 },
  { kind: 'famille_situations', re: /^\s*famille\s+de\s+situations?\s*[:.\-–]?\s*(.{3,160})$/i, level: 1 },
  { kind: 'sequence', re: /^\s*s[ée]quence\s+([0-9]+)\s*[:.\-–]?\s*(.{0,140})$/i, level: 1 },
  { kind: 'chapitre', re: /^\s*chapitre\s+([0-9IVXL]+)\s*[:.\-–]?\s*(.{3,140})$/i, level: 2 },
  { kind: 'lecon', re: /^\s*le[çc]on\s+([0-9]+)\s*[:.\-–]?\s*(.{3,140})$/i, level: 3 },
  { kind: 'competence', re: /^\s*comp[ée]tences?\s+(?:vis[ée]es?|attendues?)?\s*[:.\-–]\s*(.{5,200})$/i, level: 4 },
  { kind: 'objectif', re: /^\s*objectifs?(?:\s+p[ée]dagogiques?|\s+sp[ée]cifiques?)?\s*[:.\-–]\s*(.{5,200})$/i, level: 4 },
];

/** `pages` : texte de chaque page (si inconnu, un seul bloc). */
export function extractProgramme(pages: string[]): ProgrammeUnit[] {
  const units: ProgrammeUnit[] = [];
  const stack: { level: number; index: number }[] = [];
  const counters = new Map<string, number>();
  pages.forEach((pageText, p) => {
    for (const line of pageText.split(/\n/)) {
      const clean = line.replace(/\s+/g, ' ').trim();
      if (clean.length < 6 || clean.length > 220) continue;
      for (const r of RULES) {
        const m = r.re.exec(clean);
        if (!m) continue;
        while (stack.length && stack[stack.length - 1].level >= r.level) stack.pop();
        const ordinal = (counters.get(r.kind) ?? 0) + 1;
        counters.set(r.kind, ordinal);
        const label = (m[2] ?? m[1]).trim().replace(/[.\s]+$/, '');
        units.push({ kind: r.kind, ordinal, label: label || clean, parentIndex: stack.length ? stack[stack.length - 1].index : null, page: pages.length > 1 ? p + 1 : null, excerpt: clean });
        stack.push({ level: r.level, index: units.length - 1 });
        break;
      }
    }
  });
  return units;
}
