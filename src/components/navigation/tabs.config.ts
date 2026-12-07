import type { Ionicons } from '@expo/vector-icons';

type IconName = keyof typeof Ionicons.glyphMap;

/** Source unique des 4 onglets principaux (nom de route → libellé + icônes). */
export const TABS: Record<string, { label: string; icon: IconName; iconActive: IconName }> = {
  index: { label: 'Accueil', icon: 'home-outline', iconActive: 'home' },
  apprendre: { label: 'Apprendre', icon: 'book-outline', iconActive: 'book' },
  progression: { label: 'Progression', icon: 'stats-chart-outline', iconActive: 'stats-chart' },
  profil: { label: 'Profil', icon: 'person-outline', iconActive: 'person' },
};
