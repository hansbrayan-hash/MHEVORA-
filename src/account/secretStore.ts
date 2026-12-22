import * as SecureStore from 'expo-secure-store';
import type { SecretStore } from './sessionStorage';

/**
 * Coffre sécurisé du système (Android : Keystore ; iOS : trousseau), fourni par expo-secure-store (inclus dans Expo Go).
 * « Cet appareil seulement » : le secret ne suit pas une sauvegarde vers un autre téléphone.
 * La version web est dans secretStore.web.ts (le navigateur n'a pas de coffre sécurisé).
 */
const OPTIONS: SecureStore.SecureStoreOptions = { keychainAccessible: SecureStore.AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY };

export const secretStore: SecretStore = {
  get: (k) => SecureStore.getItemAsync(k, OPTIONS),
  set: (k, v) => SecureStore.setItemAsync(k, v, OPTIONS),
  delete: (k) => SecureStore.deleteItemAsync(k, OPTIONS),
};
