import * as Haptics from 'expo-haptics';
import { getPreferences } from './preferences';

/** Retours haptiques discrets, désactivables dans le profil. */
export const haptic = {
  select: () => getPreferences().haptics && Haptics.selectionAsync().catch(() => {}),
  light: () => getPreferences().haptics && Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {}),
  success: () => getPreferences().haptics && Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {}),
  warning: () => getPreferences().haptics && Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning).catch(() => {}),
};
