import { Children, type ReactNode } from 'react';

/**
 * Met en majuscules le texte d'un libellé AVANT l'affichage.
 * Sur Android, `textTransform: 'uppercase'` mesure le texte en minuscules (plus étroit) puis le dessine en majuscules :
 * la fin du libellé peut être rognée. On transforme donc le texte lui-même (les éléments imbriqués sont laissés tels quels).
 */
export function upperText(s: string): string {
  return s.toLocaleUpperCase('fr-FR');
}

export function upperChildren(children: ReactNode): ReactNode {
  if (typeof children === 'string') return upperText(children);
  if (Array.isArray(children)) return Children.map(children, (c) => (typeof c === 'string' ? upperText(c) : c));
  return children;
}
