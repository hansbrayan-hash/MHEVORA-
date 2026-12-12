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

export function percent(value: number): string {
  return `${Math.round(value * 100)} %`;
}
