import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonSvtImmunologie: Lesson = {
  id: 'svt-immunologie',
  subjectId: 'svt',
  chapterId: 'immunologie',
  notionIds: ['immunite', 'dysfonctionnements'],
  chapter: 'Le système immunitaire et ses dysfonctionnements',
  notion: 'Soi et non-soi, immunité innée, immunité adaptative (lymphocytes B et T), allergies, maladies auto-immunes, VIH/sida, vaccination, sérothérapie',
  title: 'Le système immunitaire',
  minutes: 50,
  review: 'pending',
  objectives: [
    'distinguer le soi et le non-soi',
    'décrire la réaction inflammatoire et la phagocytose',
    'décrire la réponse à médiation humorale et la réponse à médiation cellulaire',
    'expliquer la mémoire immunitaire, la vaccination et la sérothérapie',
    'expliquer les dysfonctionnements : allergies, maladies auto-immunes, sida',
  ],
  blocks: [
    { type: 'section', title: 'Soi et non-soi' },
    { type: 'definition', term: 'Soi', text: 'Ensemble des molécules propres à un individu, en particulier les marqueurs du CMH (complexe majeur d’histocompatibilité, appelé HLA chez l’humain) présents à la surface de ses cellules. Le système immunitaire les tolère.' },
    { type: 'definition', term: 'Non-soi et antigène', text: 'Tout ce qui est reconnu comme étranger (microbes, cellules greffées, soi modifié comme une cellule cancéreuse). Un antigène est une molécule capable de déclencher une réponse immunitaire spécifique.' },

    { type: 'section', title: 'L’immunité innée' },
    { type: 'list', items: ['Barrières naturelles : peau, muqueuses, mucus, larmes, acidité de l’estomac.', 'Réaction inflammatoire : rougeur, chaleur, gonflement, douleur, au point d’entrée des microbes.', 'Phagocytose : des cellules (granulocytes, macrophages) englobent et digèrent les microbes. Elle est rapide mais non spécifique.'] },

    { type: 'section', title: 'L’immunité adaptative' },
    { type: 'text', text: 'Elle est spécifique d’un antigène et plus lente lors du premier contact. Les macrophages présentent l’antigène aux lymphocytes T4 (ou T auxiliaires), qui activent les autres lymphocytes par des messagers chimiques, les interleukines.' },
    { type: 'property', kind: 'propriete', title: 'Réponse à médiation humorale', text: 'Les lymphocytes B sélectionnés par l’antigène se multiplient et se différencient en plasmocytes qui sécrètent des anticorps. Chaque anticorps se fixe spécifiquement sur son antigène : le complexe immun formé est ensuite éliminé par phagocytose. Elle agit surtout contre les microbes et toxines circulant dans le sang.' },
    { type: 'property', kind: 'propriete', title: 'Réponse à médiation cellulaire', text: 'Les lymphocytes T8 activés deviennent des lymphocytes T cytotoxiques qui détruisent directement les cellules infectées par un virus ou les cellules cancéreuses.' },
    { type: 'property', kind: 'propriete', title: 'Mémoire immunitaire', text: 'Après un premier contact, il reste des lymphocytes mémoire. Lors d’un second contact avec le même antigène, la réponse est plus rapide, plus intense et plus durable.' },
    {
      type: 'example', title: 'Interpréter deux injections', statement: 'On injecte deux fois le même antigène à un animal, à un mois d’intervalle. Le taux d’anticorps apparaît après environ 10 jours la première fois, et après 2 à 3 jours la seconde fois, à un niveau bien plus élevé. Explique.',
      steps: ['Premier contact : sélection et multiplication des lymphocytes B spécifiques, délai de plusieurs jours.', 'Il se forme aussi des lymphocytes B mémoire, plus nombreux que les cellules naïves de départ.', 'Second contact : les cellules mémoire réagissent tout de suite et en grand nombre.'],
      result: 'La réponse secondaire est plus rapide et plus forte grâce à la mémoire immunitaire : c’est le principe des rappels de vaccin.',
    },

    { type: 'section', title: 'Aides et dysfonctionnements' },
    { type: 'list', items: ['Vaccination : on injecte un antigène rendu inoffensif ; l’organisme fabrique lui-même des cellules mémoire. Protection lente à s’installer mais durable (préventive).', 'Sérothérapie : on injecte des anticorps déjà fabriqués (sérum antivenimeux, antitétanique). Protection immédiate mais de courte durée (curative).'] },
    { type: 'list', items: ['Allergie : réaction excessive contre une substance habituellement inoffensive (pollen, acariens, certains aliments).', 'Maladie auto-immune : le système immunitaire attaque le soi (diabète de type 1, polyarthrite rhumatoïde).', 'Sida : le VIH infecte les lymphocytes T4. Leur nombre diminue, le système immunitaire ne peut plus coordonner ses réponses et des maladies opportunistes apparaissent.'] },
    { type: 'note', kind: 'attention', text: 'Le VIH se transmet par le sang, les rapports sexuels non protégés et de la mère à l’enfant. On s’en protège avec le préservatif, le matériel stérile et le dépistage. Les antirétroviraux ne guérissent pas, mais ils contrôlent le virus et permettent de vivre normalement.' },

    {
      type: 'summary', items: [
        'Soi (marqueurs HLA) toléré ; non-soi reconnu par ses antigènes.',
        'Immunité innée : barrières, inflammation, phagocytose, non spécifique.',
        'Adaptative : T4 coordonnent ; B → plasmocytes → anticorps ; T8 → T cytotoxiques.',
        'Mémoire : réponse secondaire plus rapide et plus forte ; vaccin préventif, sérum curatif.',
        'Allergies, auto-immunité, sida (destruction des T4 par le VIH).',
      ],
    },
  ],
};
