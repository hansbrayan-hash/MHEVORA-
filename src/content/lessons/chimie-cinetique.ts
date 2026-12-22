import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonChimieCinetique: Lesson = {
  id: 'chimie-cinetique',
  subjectId: 'chimie',
  chapterId: 'cinetique',
  notionIds: ['vitesse-reaction'],
  chapter: 'Vitesse de réaction et facteurs cinétiques',
  notion: 'Suivi temporel, vitesse volumique de formation et de disparition, temps de demi-réaction, facteurs cinétiques, catalyse',
  title: 'Vitesse de réaction et facteurs cinétiques',
  minutes: 40,
  review: 'pending',
  objectives: [
    'suivre l’évolution d’une réaction au cours du temps',
    'définir et déterminer graphiquement une vitesse de formation ou de disparition',
    'déterminer un temps de demi-réaction',
    'expliquer l’influence de la concentration, de la température et d’un catalyseur',
  ],
  blocks: [
    { type: 'section', title: 'Réactions lentes et suivi temporel' },
    { type: 'text', text: 'Certaines réactions sont quasi instantanées (précipitations, réactions acide-base), d’autres durent plusieurs minutes, heures ou années : ce sont des réactions lentes. Pour les suivre, on mesure à différentes dates une grandeur liée à la composition du mélange : concentration obtenue par dosage, pression d’un gaz, conductivité, absorbance d’une espèce colorée.' },
    { type: 'note', kind: 'astuce', text: 'Avant un dosage, on effectue souvent une trempe (dilution dans l’eau glacée) pour stopper pratiquement la réaction dans le prélèvement.' },

    { type: 'section', title: 'Vitesse de réaction' },
    { type: 'definition', term: 'Vitesse volumique de formation', text: 'Pour un produit P, dans un volume V constant, c’est la dérivée de sa concentration par rapport au temps. Elle se lit comme le coefficient directeur de la tangente à la courbe [P] = f(t).' },
    { type: 'formula', formula: 'v_f(P) = d[P]/dt      v_d(R) = −d[R]/dt', caption: 'Vitesses de formation d’un produit et de disparition d’un réactif (mol·L⁻¹·s⁻¹ ou mol·L⁻¹·min⁻¹)' },
    { type: 'formula', formula: 'v = (1/V)·dx/dt', caption: 'Vitesse volumique de réaction, à partir de l’avancement x' },
    { type: 'property', kind: 'propriete', title: 'Évolution de la vitesse', text: 'En général, la vitesse est maximale au début puis diminue, car les réactifs se raréfient. Elle s’annule quand la réaction est terminée.' },

    { type: 'section', title: 'Temps de demi-réaction' },
    { type: 'definition', term: 'Temps de demi-réaction', text: 't½ est la durée au bout de laquelle l’avancement atteint la moitié de sa valeur finale : x(t½) = x_f/2.' },
    {
      type: 'example', title: 'Lecture graphique', statement: 'L’avancement final d’une réaction vaut x_f = 2,0 × 10⁻² mol. Sur la courbe x = f(t), l’avancement atteint 1,0 × 10⁻² mol à t = 8 min. On mesure aussi la pente de la tangente à l’origine : 3,0 × 10⁻³ mol·min⁻¹, pour V = 0,50 L. Donne t½ et la vitesse volumique initiale.',
      steps: ['x_f/2 = 1,0 × 10⁻² mol, atteint à 8 min.', 'v₀ = (1/V)·(dx/dt) à t = 0 = 3,0 × 10⁻³ / 0,50.'],
      result: 't½ = 8 min ; v₀ = 6,0 × 10⁻³ mol·L⁻¹·min⁻¹.',
    },
    { type: 'note', kind: 'attention', text: 't½ n’est pas la moitié de la durée totale de la réaction : à 2t½, la réaction n’est pas terminée.' },

    { type: 'section', title: 'Facteurs cinétiques' },
    {
      type: 'list', items: [
        'Concentration des réactifs : plus elle est grande, plus la réaction est rapide (les chocs entre particules sont plus fréquents).',
        'Température : plus elle est élevée, plus la réaction est rapide (chocs plus nombreux et plus efficaces).',
        'Surface de contact pour un solide : un solide en poudre réagit plus vite qu’un bloc.',
      ],
    },
    { type: 'definition', term: 'Catalyseur', text: 'Espèce qui accélère une réaction sans être consommée et sans modifier l’état final. La catalyse est homogène si le catalyseur est dans la même phase que les réactifs (ions Fe³⁺ en solution), hétérogène sinon (platine solide), et enzymatique si le catalyseur est une enzyme.' },
    { type: 'note', kind: 'remarque', text: 'Le réfrigérateur ralentit les réactions de dégradation des aliments ; la cocotte-minute accélère la cuisson en élevant la température.' },

    {
      type: 'summary', items: [
        'v_f(P) = d[P]/dt ; v = (1/V)dx/dt ; pente de la tangente à la courbe.',
        'La vitesse diminue au cours du temps.',
        't½ : x(t½) = x_f/2.',
        'Facteurs : concentration, température, surface de contact, catalyseur.',
      ],
    },
  ],
};
