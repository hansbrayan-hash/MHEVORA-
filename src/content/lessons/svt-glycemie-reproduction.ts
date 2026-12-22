import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonSvtGlycemieReproduction: Lesson = {
  id: 'svt-glycemie-reproduction',
  subjectId: 'svt',
  chapterId: 'glycemie-reproduction',
  notionIds: ['glycemie', 'reproduction'],
  chapter: 'Régulation de la glycémie et santé reproductive',
  notion: 'Glycémie, insuline, glucagon, diabètes de type 1 et 2, régulation hormonale des fonctions sexuelles, cycles, maîtrise de la reproduction',
  title: 'Régulation de la glycémie et santé reproductive',
  minutes: 50,
  review: 'pending',
  objectives: [
    'expliquer la régulation de la glycémie par l’insuline et le glucagon',
    'distinguer les diabètes de type 1 et de type 2 et leur prévention',
    'décrire la régulation hormonale chez l’homme et chez la femme',
    'expliquer le principe des méthodes de contraception et de procréation assistée',
  ],
  blocks: [
    { type: 'section', title: 'La régulation de la glycémie' },
    { type: 'definition', term: 'Glycémie', text: 'Concentration du glucose dans le sang. Chez une personne en bonne santé, à jeun, elle reste voisine de 1 g/L (environ 0,8 à 1,1 g/L) : c’est une constante régulée.' },
    { type: 'list', items: ['Après un repas, la glycémie augmente : les cellules β des îlots de Langerhans du pancréas sécrètent l’insuline. Elle favorise l’entrée du glucose dans les cellules et son stockage sous forme de glycogène (foie, muscles) : la glycémie baisse. C’est la seule hormone hypoglycémiante.', 'Pendant un jeûne ou un effort, la glycémie baisse : les cellules α sécrètent le glucagon, qui fait libérer par le foie le glucose de son glycogène : la glycémie remonte.'] },
    { type: 'note', kind: 'remarque', text: 'C’est une boucle de régulation : le pancréas détecte l’écart à la valeur de consigne (capteur), envoie un message hormonal, et les organes cibles (foie, muscles, tissu adipeux) corrigent l’écart.' },
    { type: 'list', items: ['Diabète de type 1 : maladie auto-immune qui détruit les cellules β ; il n’y a plus d’insuline. Il apparaît souvent chez l’enfant ou le jeune et se traite par des injections d’insuline.', 'Diabète de type 2 : les cellules réagissent mal à l’insuline (insulinorésistance). Favorisé par le surpoids, la sédentarité et une alimentation trop riche en sucres et en graisses ; il se prévient par l’activité physique et une alimentation équilibrée.'] },
    {
      type: 'example', title: 'Interpréter un test', statement: 'Après ingestion de 75 g de glucose, la glycémie d’une personne A revient à 1 g/L en 2 heures ; celle d’une personne B dépasse encore 2 g/L après 2 heures, alors que son taux d’insuline est élevé. Que conclure ?',
      steps: ['A : régulation normale.', 'B : la glycémie reste élevée malgré une insuline abondante : les cellules répondent mal à l’hormone.'],
      result: 'B présente probablement un diabète de type 2 (insulinorésistance) ; seul un médecin peut poser le diagnostic.',
    },

    { type: 'section', title: 'Régulation des fonctions sexuelles' },
    { type: 'property', kind: 'propriete', title: 'Chez l’homme', text: 'L’hypothalamus sécrète la GnRH, qui stimule l’hypophyse. Celle-ci libère la LH, qui stimule la sécrétion de testostérone par les testicules, et la FSH, qui agit sur la production des spermatozoïdes. La testostérone exerce un rétrocontrôle négatif sur l’hypothalamus et l’hypophyse : son taux reste à peu près constant.' },
    { type: 'property', kind: 'propriete', title: 'Chez la femme', text: 'Le fonctionnement est cyclique (environ 28 jours). En phase folliculaire, la FSH fait croître un follicule qui sécrète des œstrogènes. Un pic de LH, déclenché par un fort taux d’œstrogènes (rétrocontrôle positif), provoque l’ovulation vers le 14ᵉ jour. Le corps jaune sécrète ensuite progestérone et œstrogènes, qui préparent l’utérus. Sans fécondation, le corps jaune régresse et les règles surviennent.' },

    { type: 'section', title: 'Maîtriser la reproduction' },
    { type: 'list', items: ['Pilule contraceptive : des hormones de synthèse exercent un rétrocontrôle négatif qui bloque l’ovulation.', 'Préservatif : barrière mécanique, il protège aussi des infections sexuellement transmissibles (IST), dont le VIH.', 'Stérilet, implant : autres méthodes, à choisir avec un professionnel de santé.', 'Procréation médicalement assistée : stimulation ovarienne, insémination, fécondation in vitro, pour aider les couples infertiles.'] },
    { type: 'note', kind: 'attention', text: 'Seul le préservatif protège à la fois des grossesses non désirées et des IST. Les grossesses précoces exposent la jeune fille à des risques pour sa santé et sa scolarité.' },

    {
      type: 'summary', items: [
        'Glycémie ≈ 1 g/L ; insuline (hypoglycémiante, cellules β) et glucagon (hyperglycémiant, cellules α).',
        'Diabète de type 1 : plus d’insuline ; type 2 : insulinorésistance, à prévenir par l’hygiène de vie.',
        'Axe hypothalamus (GnRH) → hypophyse (LH, FSH) → gonades, avec rétrocontrôles.',
        'Pilule : rétrocontrôle négatif qui bloque l’ovulation ; préservatif : protège aussi des IST.',
      ],
    },
  ],
};
