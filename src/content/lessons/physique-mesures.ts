import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonPhysiqueMesures: Lesson = {
  id: 'physique-mesures',
  subjectId: 'physique',
  chapterId: 'mesures',
  notionIds: ['incertitudes'],
  chapter: 'Mesures, erreurs et incertitudes',
  notion: 'Unités SI, erreurs systématiques et aléatoires, incertitudes de type A et B, incertitude élargie, chiffres significatifs',
  title: 'Mesures, erreurs et incertitudes',
  minutes: 35,
  review: 'pending',
  objectives: [
    'utiliser les unités du Système international',
    'distinguer erreur systématique et erreur aléatoire',
    'évaluer une incertitude de type A ou de type B',
    'écrire un résultat avec son incertitude et le bon nombre de chiffres significatifs',
  ],
  blocks: [
    { type: 'section', title: 'Unités et grandeurs' },
    { type: 'text', text: 'Le Système international (SI) repose sur sept unités de base : le mètre (m), le kilogramme (kg), la seconde (s), l’ampère (A), le kelvin (K), la mole (mol) et la candela (cd). Les autres unités en dérivent : le newton vaut 1 kg·m·s⁻², le joule 1 N·m, le watt 1 J·s⁻¹.' },
    { type: 'note', kind: 'astuce', text: 'Vérifier l’homogénéité d’une formule (mêmes unités des deux côtés) permet de détecter beaucoup d’erreurs de calcul.' },

    { type: 'section', title: 'Les erreurs de mesure' },
    { type: 'definition', term: 'Erreur aléatoire', text: 'Elle varie d’une mesure à l’autre de façon imprévisible (lecture, réaction de l’opérateur, fluctuations). On la réduit en répétant la mesure et en faisant la moyenne.' },
    { type: 'definition', term: 'Erreur systématique', text: 'Elle décale toutes les mesures dans le même sens (appareil mal étalonné, zéro mal réglé, méthode biaisée). Répéter la mesure ne la réduit pas : il faut corriger l’appareil ou la méthode.' },

    { type: 'section', title: 'Évaluer une incertitude' },
    { type: 'definition', term: 'Incertitude de type A', text: 'Elle s’obtient par une étude statistique de n mesures répétées : moyenne x̄, écart type expérimental s, puis incertitude-type sur la moyenne.' },
    { type: 'formula', formula: 'u(x̄) = s / √n', caption: 'Incertitude-type de type A sur la moyenne de n mesures' },
    { type: 'definition', term: 'Incertitude de type B', text: 'Elle s’évalue sans répéter la mesure, à partir des données de l’appareil : pour une graduation ou une précision ±a annoncée par le constructeur, on prend en général u = a/√3.' },
    { type: 'definition', term: 'Incertitude élargie', text: 'Pour un niveau de confiance d’environ 95 %, on multiplie l’incertitude-type par un facteur d’élargissement k (souvent k = 2) : U = k·u.' },
    {
      type: 'example', title: 'Série de mesures', statement: 'On mesure 5 fois la période d’un pendule : 1,52 s ; 1,49 s ; 1,51 s ; 1,50 s ; 1,48 s. L’écart type expérimental vaut s ≈ 0,016 s. Écris le résultat avec une incertitude élargie (k = 2).',
      steps: ['Moyenne : T̄ = 7,50/5 = 1,500 s.', 'u(T̄) = 0,016/√5 ≈ 0,0071 s.', 'U = 2 × 0,0071 ≈ 0,014 s, arrondi à 0,02 s.'],
      result: 'T = (1,50 ± 0,02) s, avec un niveau de confiance d’environ 95 %.',
    },

    { type: 'section', title: 'Écrire un résultat' },
    {
      type: 'list', items: [
        'On garde un ou deux chiffres significatifs pour l’incertitude, arrondie par excès.',
        'Le dernier chiffre du résultat est à la même position que celui de l’incertitude.',
        'Les zéros à gauche ne sont pas significatifs : 0,0350 m a trois chiffres significatifs.',
        'Dans un calcul, le résultat a autant de chiffres significatifs que la donnée qui en a le moins.',
      ],
    },
    { type: 'property', kind: 'propriete', title: 'Incertitude relative', text: 'Elle indique la précision de la mesure, en pourcentage :', formula: 'incertitude relative = U(x) / x' },
    { type: 'note', kind: 'attention', text: 'Pour comparer à une valeur de référence, on vérifie si elle se trouve dans l’intervalle [x − U ; x + U]. Sinon, il faut chercher une erreur systématique.' },

    {
      type: 'summary', items: [
        'Sept unités de base SI ; une formule doit être homogène.',
        'Erreur aléatoire : réduite par la répétition ; erreur systématique : il faut corriger la méthode.',
        'Type A : u = s/√n ; type B : u = a/√3 pour une précision ±a.',
        'Incertitude élargie : U = 2u ; résultat écrit x = (valeur ± U) unité.',
      ],
    },
  ],
};
