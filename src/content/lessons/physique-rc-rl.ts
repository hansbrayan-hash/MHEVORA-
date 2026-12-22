import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonPhysiqueRcRl: Lesson = {
  id: 'physique-rc-rl',
  subjectId: 'physique',
  chapterId: 'rc-rl',
  notionIds: ['dipole-rc', 'dipole-rl'],
  chapter: 'Condensateurs et bobines en régime variable',
  notion: 'Charge et décharge d’un condensateur, constante de temps τ = RC, énergie électrique ; bobine, auto-induction, dipôle RL, énergie magnétique',
  title: 'Dipôles RC et RL',
  minutes: 50,
  review: 'pending',
  objectives: [
    'établir et résoudre l’équation différentielle de la charge et de la décharge d’un condensateur',
    'déterminer la constante de temps d’un dipôle RC ou RL',
    'décrire l’établissement et la rupture du courant dans une bobine',
    'calculer l’énergie stockée dans un condensateur ou une bobine',
  ],
  blocks: [
    { type: 'section', title: 'Le condensateur' },
    { type: 'definition', term: 'Condensateur', text: 'Deux armatures conductrices séparées par un isolant. Quand il est chargé, ses armatures portent des charges opposées q et −q, proportionnelles à la tension : q = C·u_C, où C est la capacité en farads (F).' },
    { type: 'formula', formula: 'i = dq/dt = C·du_C/dt', caption: 'Intensité du courant (convention récepteur)' },

    { type: 'section', title: 'Charge et décharge d’un dipôle RC' },
    { type: 'property', kind: 'theoreme', title: 'Charge sous une tension E', text: 'La loi d’additivité des tensions donne E = R·i + u_C, soit :', formula: 'RC·du_C/dt + u_C = E      u_C(t) = E·(1 − e^(−t/τ)),  τ = R·C' },
    { type: 'property', kind: 'propriete', title: 'Décharge dans une résistance', text: 'Le condensateur initialement chargé sous E se décharge :', formula: 'RC·du_C/dt + u_C = 0      u_C(t) = E·e^(−t/τ)' },
    {
      type: 'list', items: [
        'τ = RC est la constante de temps, en secondes.',
        'À t = τ, le condensateur est chargé à 63 % (ou déchargé à 37 %).',
        'Au bout de 5τ, on considère la charge ou la décharge terminée.',
        'Graphiquement, la tangente à l’origine coupe l’asymptote u_C = E à l’instant t = τ.',
      ],
    },
    { type: 'formula', formula: 'Eₑ = ½·C·u_C²', caption: 'Énergie électrique stockée dans le condensateur (J)' },
    {
      type: 'example', title: 'Charge d’un condensateur', statement: 'R = 10 kΩ, C = 100 μF, E = 12 V. Calcule τ, u_C à t = 1 s et l’énergie stockée en fin de charge.',
      steps: ['τ = 10 × 10³ × 100 × 10⁻⁶ = 1,0 s.', 'u_C(1 s) = 12 × (1 − e⁻¹) ≈ 12 × 0,63.', 'Énergie : ½ × 100 × 10⁻⁶ × 12².'],
      result: 'τ = 1,0 s ; u_C ≈ 7,6 V ; énergie = 7,2 × 10⁻³ J.',
    },
    { type: 'note', kind: 'attention', text: 'La tension aux bornes d’un condensateur ne peut pas varier brusquement : elle est continue, alors que l’intensité peut subir un saut.' },

    { type: 'section', title: 'La bobine et le dipôle RL' },
    { type: 'definition', term: 'Auto-induction', text: 'Une bobine s’oppose aux variations du courant qui la traverse. La tension à ses bornes vaut u_L = L·di/dt + r·i, où L est l’inductance en henrys (H) et r sa résistance interne.' },
    { type: 'property', kind: 'theoreme', title: 'Établissement du courant', text: 'Pour une bobine en série avec une résistance (résistance totale R) sous la tension E :', formula: '(L/R)·di/dt + i = E/R      i(t) = (E/R)·(1 − e^(−t/τ)),  τ = L/R' },
    { type: 'property', kind: 'propriete', title: 'Rupture du courant', text: 'Quand on supprime la source (avec un chemin de retour pour le courant, une diode par exemple), le courant décroît : i(t) = I₀·e^(−t/τ).' },
    { type: 'formula', formula: 'Eₘ = ½·L·i²', caption: 'Énergie magnétique stockée dans la bobine (J)' },
    { type: 'note', kind: 'attention', text: 'L’intensité dans une bobine ne peut pas varier brusquement. Une ouverture brutale du circuit provoque une surtension qui peut créer une étincelle : d’où la diode de protection.' },

    {
      type: 'summary', items: [
        'q = C·u_C ; i = C·du_C/dt.',
        'RC : u_C = E(1 − e^(−t/RC)) à la charge, E·e^(−t/RC) à la décharge.',
        'RL : i = (E/R)(1 − e^(−t/τ)) avec τ = L/R.',
        'Énergies : ½Cu² (condensateur) et ½Li² (bobine).',
        'u_C est continue dans un condensateur, i est continue dans une bobine.',
      ],
    },
  ],
};
