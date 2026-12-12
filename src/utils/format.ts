export function getGreeting(date = new Date()): string {
  const h = date.getHours();
  if (h < 12) return 'Bonjour';
  if (h < 18) return 'Bon après-midi';
  return 'Bonsoir';
}

/** Affichage d'une durée : la valeur reçue est EXACTE, l'arrondi à la minute se fait ici, et seulement ici. */
export function formatMinutes(exact: number): string {
  const total = Math.round(exact);
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (h === 0) return `${m} min`;
  return m === 0 ? `${h} h` : `${h} h ${m.toString().padStart(2, '0')}`;
}

/** Durée d'une ligne ou d'une matière : « < 1 min » plutôt que « 0 min » (ou un « 1 min » gonflé) pour un travail de quelques secondes. */
export function durationLabel(exact: number): string {
  if (exact <= 0) return '0 min';
  return exact < 0.5 ? '< 1 min' : formatMinutes(exact);
}

export function percent(value: number): string {
  return `${Math.round(value * 100)} %`;
}
