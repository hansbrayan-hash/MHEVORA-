import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonMathsLogExp: Lesson = {
  id: 'maths-log-exp',
  subjectId: 'maths',
  chapterId: 'log-exp',
  notionIds: ['ln', 'exp'],
  chapter: 'Fonctions logarithmes et exponentielles',
  notion: 'Logarithme népérien, exponentielle, logarithme et exponentielle de base a, fonctions puissances, croissances comparées',
  title: 'Fonctions logarithmes et exponentielles',
  minutes: 55,
  review: 'pending',
  objectives: [
    'utiliser les propriétés algébriques de ln et de exp',
    'résoudre des équations et inéquations avec ln et exp',
    'dériver ln(u) et e^u',
    'utiliser les croissances comparées pour lever une indétermination',
    'manipuler logarithme et exponentielle de base a',
  ],
  blocks: [
    { type: 'section', title: 'La fonction logarithme népérien' },
    { type: 'definition', term: 'Logarithme népérien', text: 'ln est l’unique primitive de x ↦ 1/x sur ]0 ; +∞[ qui s’annule en 1. Elle est définie, continue et strictement croissante sur ]0 ; +∞[, avec ln 1 = 0 et ln e = 1 (e ≈ 2,718).' },
    {
      type: 'formula', formula: 'ln(ab) = ln a + ln b    ln(a/b) = ln a − ln b\nln(1/a) = −ln a    ln(aⁿ) = n ln a    ln √a = ½ ln a',
      caption: 'Propriétés algébriques (a > 0, b > 0, n entier)',
    },
    {
      type: 'formula', formula: 'ln x → −∞ quand x → 0⁺    ln x → +∞ quand x → +∞\nln(1 + x)/x → 1 quand x → 0',
      caption: 'Limites de référence',
    },
    { type: 'property', kind: 'propriete', title: 'Dérivées', text: 'ln est dérivable sur ]0 ; +∞[ avec (ln x)′ = 1/x. Si u est dérivable et ne s’annule pas sur I :', formula: '(ln |u|)′ = u′ / u' },
    { type: 'note', kind: 'attention', text: 'Avant de résoudre une équation avec ln, détermine toujours l’ensemble de validité : l’argument de chaque ln doit être strictement positif.' },
    {
      type: 'example', title: 'Équation logarithmique', statement: 'Résous ln(x − 1) + ln(x + 1) = ln 3.',
      steps: ['Validité : x − 1 > 0 et x + 1 > 0, donc x > 1.', 'L’équation devient ln((x − 1)(x + 1)) = ln 3, soit x² − 1 = 3.', 'x² = 4 donne x = 2 ou x = −2 ; seul 2 est supérieur à 1.'],
      result: 'S = {2}.',
    },

    { type: 'section', title: 'La fonction exponentielle' },
    { type: 'definition', term: 'Exponentielle', text: 'exp est la bijection réciproque de ln : elle va de ℝ dans ]0 ; +∞[. On note exp(x) = eˣ. Pour tout réel x, eˣ > 0, et pour tout y > 0 : y = eˣ ⇔ x = ln y.' },
    { type: 'formula', formula: 'eᵃ⁺ᵇ = eᵃ eᵇ    e⁻ᵃ = 1/eᵃ    eᵃ⁻ᵇ = eᵃ/eᵇ    (eᵃ)ⁿ = eⁿᵃ\nln(eˣ) = x    e^(ln x) = x (x > 0)', caption: 'Propriétés algébriques' },
    { type: 'property', kind: 'propriete', title: 'Dérivées', text: 'exp est sa propre dérivée : (eˣ)′ = eˣ. Si u est dérivable :', formula: '(eᵘ)′ = u′ eᵘ' },
    { type: 'formula', formula: 'eˣ → 0 quand x → −∞    eˣ → +∞ quand x → +∞\n(eˣ − 1)/x → 1 quand x → 0', caption: 'Limites de référence' },
    {
      type: 'example', title: 'Équation du second degré déguisée', statement: 'Résous e²ˣ − 3eˣ + 2 = 0.',
      steps: ['On pose X = eˣ (X > 0) : X² − 3X + 2 = 0.', 'Racines : X = 1 et X = 2, toutes deux positives.', 'eˣ = 1 donne x = 0 ; eˣ = 2 donne x = ln 2.'],
      result: 'S = {0 ; ln 2}.',
    },

    { type: 'section', title: 'Croissances comparées' },
    { type: 'property', kind: 'theoreme', title: 'L’exponentielle l’emporte, le logarithme est dominé', text: 'Pour tout entier n ≥ 1 :', formula: 'eˣ/xⁿ → +∞ et xⁿe⁻ˣ → 0 quand x → +∞\nln x / x → 0 quand x → +∞    x ln x → 0 quand x → 0⁺' },
    {
      type: 'example', title: 'Lever une indétermination', statement: 'Calcule la limite de eˣ − x² quand x → +∞.',
      steps: ['Forme ∞ − ∞ : on factorise par eˣ.', 'eˣ − x² = eˣ(1 − x²/eˣ).', 'x²/eˣ → 0 par croissances comparées.'],
      result: 'La limite vaut +∞.',
    },

    { type: 'section', title: 'Bases a et fonctions puissances' },
    { type: 'definition', term: 'Logarithme de base a', text: 'Pour a > 0 et a ≠ 1 : logₐ(x) = ln x / ln a. Le logarithme décimal est log = log₁₀ ; il vérifie log(10ⁿ) = n.' },
    { type: 'definition', term: 'Exponentielle de base a', text: 'Pour a > 0 et x réel : aˣ = e^(x ln a). Sa dérivée est (aˣ)′ = (ln a)·aˣ.' },
    { type: 'definition', term: 'Fonction puissance', text: 'Pour α réel et x > 0 : x^α = e^(α ln x), et (x^α)′ = α x^(α − 1).' },
    {
      type: 'example', title: 'Inéquation avec une base', statement: 'À partir de quel entier n a-t-on 0,8ⁿ < 0,01 ?',
      steps: ['ln est croissante : n ln 0,8 < ln 0,01.', 'ln 0,8 < 0 : en divisant, on change le sens : n > ln 0,01 / ln 0,8.', 'ln 0,01 / ln 0,8 ≈ 20,6.'],
      result: 'À partir de n = 21.',
    },

    {
      type: 'summary', items: [
        'ln transforme les produits en sommes ; il est défini sur ]0 ; +∞[.',
        'exp et ln sont réciproques : y = eˣ ⇔ x = ln y.',
        '(ln u)′ = u′/u et (eᵘ)′ = u′eᵘ.',
        'Croissances comparées : l’exponentielle l’emporte sur toute puissance, toute puissance l’emporte sur ln.',
        'aˣ = e^(x ln a) et logₐ x = ln x / ln a.',
      ],
    },
  ],
};
