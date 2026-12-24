/**
 * Signe « $ » littéral dans un texte à formules (références de tableur : $A$1).
 * Dans les contenus, « $…$ » délimite une formule ; un « $ » à afficher tel quel s'écrit « \$ ».
 * On le protège avant de chercher les formules, puis on le rend en « $ » dans le texte affiché ou lu.
 */
const DOLLAR_PROTEGE = '\uE024';

/** Remplace chaque « \$ » par un caractère réservé, invisible pour la recherche des formules. */
export const protegerDollars = (t: string): string => t.replace(/\\\$/g, DOLLAR_PROTEGE);

/** Rend les « $ » protégés sous leur forme affichée. */
export const rendreDollars = (t: string): string => t.split(DOLLAR_PROTEGE).join('$');

/** Texte tel qu'il s'affiche hors formule : « \$A\$1 » → « $A$1 ». */
export const sansEchappement = (t: string): string => rendreDollars(protegerDollars(t));
