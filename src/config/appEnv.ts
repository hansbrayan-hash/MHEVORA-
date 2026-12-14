/**
 * Environnement de l'application, fixé AU MOMENT DE LA CONSTRUCTION par la variable EXPO_PUBLIC_APP_ENV.
 *  - (absente)  : version de développement habituelle ;
 *  - « demo »   : version de démonstration autonome pour des personnes extérieures.
 *
 * Version de démonstration :
 *  - aucune adresse de serveur, même si EXPO_PUBLIC_API_URL est définie : aucune requête ne part de l'application ;
 *  - données enregistrées sous des clés séparées (« mhevora-demo.* ») : jamais mélangées à celles du développement ;
 *  - profils et historiques FICTIFS, réinitialisables.
 * Cette valeur n'est pas un secret : elle est lisible dans l'application, comme toute variable publique de l'application.
 */
export const APP_ENV: 'development' | 'demo' = process.env.EXPO_PUBLIC_APP_ENV === 'demo' ? 'demo' : 'development';
export const IS_DEMO = APP_ENV === 'demo';

/** Clé de stockage local : préfixe propre à la démonstration (« mhevora.x » → « mhevora-demo.x »). */
export const storageKey = (key: string, demo = IS_DEMO) => (demo ? key.replace(/^mhevora\./, 'mhevora-demo.') : key);

/** Adresse du serveur : toujours vide en démonstration (aucune requête réseau possible). */
export const resolveApiUrl = (raw: string | undefined, demo = IS_DEMO) => (demo ? '' : (raw ?? '').replace(/\/+$/, ''));

/** Message affiché quand une fonction a besoin du serveur MHÉVORA. */
export const SERVER_ONLY_TEXT = 'Non disponible dans la version de démonstration : cette fonction a besoin du serveur MHÉVORA.';
