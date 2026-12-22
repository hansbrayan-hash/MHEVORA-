import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonChimieStereochimie: Lesson = {
  id: 'chimie-stereochimie',
  subjectId: 'chimie',
  chapterId: 'stereochimie',
  notionIds: ['stereo'],
  chapter: 'Stéréochimie',
  notion: 'Représentations de Cram, Newman et Fischer, conformations, isomérie Z/E, chiralité, carbone asymétrique, énantiomérie, diastéréoisomérie',
  title: 'Stéréochimie',
  minutes: 40,
  review: 'pending',
  objectives: [
    'représenter une molécule en perspective de Cram, en projection de Newman et de Fischer',
    'distinguer conformation et configuration',
    'reconnaître une isomérie Z/E',
    'repérer un carbone asymétrique et reconnaître une molécule chirale',
    'distinguer énantiomères et diastéréoisomères',
  ],
  blocks: [
    { type: 'section', title: 'Représenter les molécules dans l’espace' },
    {
      type: 'list', items: [
        'Représentation de Cram : un trait plein pour une liaison dans le plan de la feuille, un triangle plein pour une liaison vers l’avant, un triangle hachuré pour une liaison vers l’arrière.',
        'Projection de Newman : on regarde la molécule dans l’axe d’une liaison carbone–carbone ; le carbone avant est un point, le carbone arrière un cercle.',
        'Projection de Fischer : la chaîne carbonée est verticale ; les liaisons horizontales pointent vers l’avant, les verticales vers l’arrière.',
      ],
    },

    { type: 'section', title: 'Conformations et configurations' },
    { type: 'definition', term: 'Conformation', text: 'Les différentes dispositions d’une molécule obtenues par rotation autour d’une liaison simple. On passe de l’une à l’autre sans rompre de liaison. Pour l’éthane, la conformation décalée est plus stable que la conformation éclipsée.' },
    { type: 'definition', term: 'Configuration', text: 'Disposition des atomes qu’on ne peut changer qu’en rompant des liaisons. Deux molécules de configurations différentes sont des stéréoisomères : ce sont des espèces chimiques distinctes.' },
    { type: 'definition', term: 'Isomérie Z/E', text: 'Autour d’une double liaison C=C, la rotation est bloquée. Si chaque carbone porte deux groupes différents, il existe deux isomères : Z (les groupes prioritaires du même côté) et E (de part et d’autre).' },
    {
      type: 'example', title: 'But-2-ène', statement: 'Le but-2-ène CH₃–CH=CH–CH₃ présente-t-il une isomérie Z/E ?',
      steps: ['Chaque carbone de la double liaison porte un H et un CH₃ : deux groupes différents.', 'Les deux CH₃ peuvent être du même côté ou de part et d’autre de la double liaison.'],
      result: 'Oui : il existe le (Z)-but-2-ène et le (E)-but-2-ène.',
    },

    { type: 'section', title: 'Chiralité et énantiomérie' },
    { type: 'definition', term: 'Molécule chirale', text: 'Une molécule est chirale si elle n’est pas superposable à son image dans un miroir, comme une main droite et une main gauche.' },
    { type: 'definition', term: 'Carbone asymétrique', text: 'Atome de carbone lié à quatre atomes ou groupes d’atomes tous différents. On le marque d’un astérisque : C*. Une molécule possédant un seul carbone asymétrique est chirale.' },
    { type: 'definition', term: 'Énantiomères', text: 'Deux stéréoisomères images l’un de l’autre dans un miroir et non superposables. Ils ont les mêmes propriétés physiques usuelles mais agissent différemment sur la lumière polarisée et souvent sur les êtres vivants.' },
    { type: 'definition', term: 'Diastéréoisomères', text: 'Stéréoisomères qui ne sont pas énantiomères (par exemple les isomères Z et E, ou des molécules à deux carbones asymétriques dont un seul est inversé). Ils ont des propriétés physiques et chimiques différentes.' },
    {
      type: 'example', title: 'Acide lactique', statement: 'L’acide lactique a pour formule CH₃–CH(OH)–COOH. Est-il chiral ?',
      steps: ['Le carbone central porte H, OH, CH₃ et COOH : quatre groupes différents.', 'C’est un carbone asymétrique, et c’est le seul de la molécule.'],
      result: 'La molécule est chirale : elle existe sous forme de deux énantiomères.',
    },
    { type: 'note', kind: 'remarque', text: 'Un mélange équimolaire de deux énantiomères s’appelle un mélange racémique : il n’a pas d’action sur la lumière polarisée.' },

    {
      type: 'summary', items: [
        'Cram : plein vers l’avant, hachuré vers l’arrière ; Newman : vue dans l’axe C–C ; Fischer : horizontales vers l’avant.',
        'Conformations : par rotation autour d’une liaison simple ; configurations : il faut rompre des liaisons.',
        'Z/E : groupes prioritaires du même côté (Z) ou opposés (E).',
        'C* : quatre groupes différents ; un seul C* ⇒ molécule chirale.',
        'Énantiomères : images non superposables ; diastéréoisomères : les autres stéréoisomères.',
      ],
    },
  ],
};
