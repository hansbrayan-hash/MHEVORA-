import { createMemorySecretStore, type SecretStore } from './sessionStorage';

/**
 * Version web : un navigateur n'offre pas de coffre sécurisé. Le jeton reste en mémoire seulement
 * (jamais dans localStorage) : il faut se reconnecter après un rechargement de la page.
 */
export const secretStore: SecretStore = createMemorySecretStore();
