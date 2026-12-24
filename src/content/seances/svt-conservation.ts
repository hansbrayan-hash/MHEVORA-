import type { Seance } from '@/tutor/types';

/**
 * SÉANCE SVTEEHB — Biotechnologies, sous-chapitre « fermentation et conservation des aliments de saison ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : fermentations alcoolique et lactique (échanges cellulaires) ; l'osmose (salage, sucrage).
 */

export const SEANCE_SVT_CONSERVATION: Seance = {
  id: 'seance-svt-conservation',
  titre: 'Fermentations et conservation des aliments',
  subjectId: 'svt',
  objectif: 'Associer les fermentations alimentaires à leurs micro-organismes (levures : vin de palme, pain ; bactéries lactiques : yaourt, manioc roui) et justifier chaque technique de conservation par la condition qu’elle retire aux microbes (eau, température, acidité).',
  objectifs: [
    'Associer aliment fermenté et micro-organisme.',
    'Citer les besoins des micro-organismes.',
    'Justifier une technique de conservation.',
    'Choisir une technique pour un aliment de saison.',
  ],
  chapterId: 'biotechnologies',
  notions: ['biotech'],
  competencyId: 'svt.biotech.procede',
  sousChapitre: 'svt/biotechnologies/fermentation-conservation-aliments-saison',
  review: 'pending',
  variantes: {
    'q-fermentations': ['v-fermentations'],
    'q-besoins': ['v-besoins'],
    'q-techniques': ['v-techniques'],
    'q-choisir': ['v-choisir'],
  },
  limite: 'Principes de conservation ; pas de durées réglementaires.',

  deroule: [
    { kind: 'explication', id: 'e-fermentations' },
    { kind: 'question', id: 'q-fermentations' },
    { kind: 'question', id: 'q-besoins' },
    { kind: 'explication', id: 'e-conserver' },
    { kind: 'question', id: 'q-techniques' },
    { kind: 'question', id: 'q-choisir' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-fermentations',
      titre: 'Des microbes utiles en cuisine',
      approches: [
        {
          titre: 'Deux fermentations',
          texte: 'Tu connais les fermentations alcoolique et lactique. En cuisine :\n• fermentation ALCOOLIQUE par les LEVURES : vin de palme, bière de maïs ou de mil, pain (le CO₂ fait lever la pâte) ;\n• fermentation LACTIQUE par des BACTÉRIES : yaourt, lait caillé, manioc roui (bâton de manioc, gari), plus digeste et mieux conservé.\n\nL’acidité produite freine les microbes dangereux. Mais il faut une bonne HYGIÈNE : des micro-organismes indésirables peuvent produire des toxines.',
        },
        {
          titre: 'Ce dont les microbes ont besoin',
          texte: 'Les micro-organismes ont besoin d’EAU, d’une TEMPÉRATURE favorable et de NUTRIMENTS. Conserver un aliment, c’est leur retirer une de ces conditions.',
        },
      ],
      exemple: { enonce: 'Lait laissé avec un peu de yaourt au chaud.', etapes: ['Bactéries lactiques.', 'Le lait devient yaourt, acide.'] },
    },
    {
      id: 'e-conserver',
      titre: 'Les techniques de conservation',
      approches: [
        {
          titre: 'Retirer une condition',
          texte: 'Tu sais que les microbes ont besoin d’eau et de chaleur modérée.\n\n• Retirer l’EAU disponible : SÉCHAGE, FUMAGE, SALAGE, SUCRAGE (poisson fumé, mangues séchées, confitures). Le sel et le sucre attirent l’eau hors des microbes par osmose.\n\n• Le FROID (réfrigération, congélation) RALENTIT ou BLOQUE leur multiplication, sans forcément les tuer.\n• La CHALEUR (pasteurisation, stérilisation) les TUE ; l’emballage hermétique (conserves) empêche une nouvelle contamination.\n\n• L’ACIDIFICATION (fermentation lactique, vinaigre).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Sécher, refroidir, chauffer, acidifier : on rend la vie impossible aux microbes.',
        },
      ],
      exemple: { enonce: 'Poisson fumé au marché.', etapes: ['Eau retirée.', 'Microbes bloqués.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Levures (alcoolique) : vin de palme, bière, pain. Bactéries lactiques : yaourt, manioc roui.\nMicrobes : besoin d’eau, de chaleur modérée, de nutriments.\nSécher, saler, sucrer, fumer : moins d’eau. Froid : ralentit. Chaleur : tue. Acidité : freine.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Quelle condition la technique retire-t-elle aux microbes ?',
        },
      ],
      exemple: { enonce: 'Confiture de goyave.', etapes: ['Beaucoup de sucre : eau indisponible.'] },
    },
    {
      id: 'x-froid',
      titre: 'Le froid ne tue pas',
      approches: [
        {
          titre: 'Ralentir n’est pas détruire',
          texte: 'Au réfrigérateur ou au congélateur, la plupart des microbes ne se multiplient plus ou presque, mais beaucoup restent VIVANTS. Dès que l’aliment se réchauffe, ils reprennent leur activité. C’est la CHALEUR (pasteurisation, stérilisation) qui les tue.',
        },
        {
          titre: 'Repère',
          texte: 'Froid : pause. Chaleur forte : destruction.',
        },
      ],
      exemple: { enonce: 'Viande décongelée laissée au soleil.', etapes: ['Les microbes repartent : danger.'] },
    },
    {
      id: 'x-fermentations',
      titre: 'Levure ou bactérie ?',
      approches: [
        {
          titre: 'Selon le produit',
          texte: 'Quand le produit contient de l’ALCOOL ou du CO₂ qui fait lever (vin de palme, bière, pain), ce sont des LEVURES : fermentation alcoolique. Quand le produit devient ACIDE (yaourt, lait caillé, manioc roui), ce sont des BACTÉRIES lactiques : fermentation lactique.',
        },
        {
          titre: 'Repère',
          texte: 'Alcool ou pâte qui lève : levures. Goût acide : bactéries lactiques.',
        },
      ],
      exemple: { enonce: 'Gari au goût aigre.', etapes: ['Fermentation lactique.'] },
    },
  ],

  hypotheses: [
    { id: 'froid-tue', erreurId: 'svt.biotech.froid-chaleur', libelle: 'tu penses peut-être que le froid tue les microbes comme la chaleur', sondes: ['s-techniques'], explication: 'x-froid', transferts: ['t-techniques'] },
    { id: 'levure-bacterie', erreurId: 'svt.biotech.fermentations-alimentaires', libelle: 'tu as peut-être confondu les fermentations par les levures et par les bactéries lactiques', sondes: ['s-fermentations'], explication: 'x-fermentations', transferts: ['t-fermentations'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-fermentations',
      accompagnement: { nouveauxCas: ['v-besoins', 'v-fermentations'] },
      enonce: 'Classe chaque aliment selon le micro-organisme qui le produit.',
      format: {
        kind: 'classement',
        elements: ['Vin de palme', 'Yaourt', 'Pain', 'Bâton de manioc'],
        categories: [{ id: 'levure', label: 'Levures (alcoolique)' }, { id: 'lactique', label: 'Bactéries lactiques' }],
        attendu: ['levure', 'lactique', 'levure', 'lactique'],
      },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'fermentations', contexte: 'aliments' } },
      diagnostics: [{ si: { element: 1, categorie: 'levure' }, hypotheses: ['levure-bacterie'] }, { si: { element: 0, categorie: 'lactique' }, hypotheses: ['levure-bacterie'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 'lactique' }, texte: 'Le vin de palme contient de l’alcool : levures.' },
        { si: { element: 1, categorie: 'levure' }, texte: 'Le yaourt est acide : bactéries lactiques.' },
        { si: { element: 2, categorie: 'lactique' }, texte: 'Le CO₂ des levures fait lever le pain.' },
        { si: { element: 3, categorie: 'levure' }, texte: 'Le manioc roui fermente par des bactéries lactiques.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Vin de palme et pain : levures ; yaourt et manioc : bactéries lactiques.',
    },
    {
      id: 'q-besoins',
      accompagnement: { nouveauxCas: ['v-techniques', 'v-besoins'] },
      enonce: 'De quoi les micro-organismes ont-ils besoin pour se multiplier dans un aliment ?',
      format: { kind: 'choix', choix: ['D’eau, d’une température favorable et de nutriments', 'De froid intense', 'De sel en grande quantité', 'D’un milieu très acide'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'besoins', contexte: 'conditions' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le froid les ralentit.' },
        { si: { choix: 2 }, texte: 'Beaucoup de sel retire leur eau.' },
        { si: { choix: 3 }, texte: 'L’acidité les freine.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Eau, chaleur modérée, nutriments.',
    },
    {
      id: 'q-techniques',
      accompagnement: { raisonnement: 'r-vivants', guidage: ['g-chaleur'], nouveauxCas: ['v-choisir', 'v-techniques'] },
      enonce: 'Quelle technique TUE les microbes d’un aliment ?',
      format: { kind: 'choix', choix: ['La stérilisation (chaleur forte)', 'La réfrigération', 'La congélation', 'Le simple emballage'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'techniques', contexte: 'tuer' } },
      indice: 'Le froid met les microbes en pause ; qu’est-ce qui les détruit ?',
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['froid-tue'] }, { si: { choix: 2 }, hypotheses: ['froid-tue'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Le froid ralentit les microbes sans les tuer.' },
        { si: { choix: 2 }, texte: 'Congelés, beaucoup restent vivants.' },
        { si: { choix: 3 }, texte: 'L’emballage empêche la contamination mais ne tue pas.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'La chaleur forte.',
    },
    {
      id: 'q-choisir',
      accompagnement: { nouveauxCas: ['v-fermentations', 'v-choisir'] },
      enonce: 'En pleine saison, une famille a trop de mangues et pas de réfrigérateur. Quelle technique choisir pour les garder plusieurs mois ?',
      format: { kind: 'choix', choix: ['Les sécher au soleil', 'Les laisser en tas à l’ombre', 'Les mettre dans un sac fermé humide', 'Les arroser'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'choisir', contexte: 'mangues' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Elles pourriraient en quelques jours.' },
        { si: { choix: 2 }, texte: 'L’humidité favorise les moisissures.' },
        { si: { choix: 3 }, texte: 'L’eau favorise les microbes.' },
      ],
      retourJuste: 'Oui : sans eau, les microbes ne se développent pas.',
      retourFaux: 'Le séchage retire l’eau.',
    },

    // ─── Variantes ───
    {
      id: 'v-fermentations',
      accompagnement: { nouveauxCas: ['v-besoins', 'v-techniques'] },
      enonce: 'Ce qui fait lever la pâte à pain, c’est :',
      format: { kind: 'choix', choix: ['le CO₂ produit par les levures', 'l’acide lactique', 'le sel', 'le froid'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'fermentations', contexte: 'pain' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['levure-bacterie'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Le CO₂ des levures.',
    },
    {
      id: 'v-besoins',
      accompagnement: { nouveauxCas: ['v-techniques', 'v-choisir'] },
      enonce: 'Pourquoi le salage conserve-t-il le poisson ?',
      format: { kind: 'choix', choix: ['Le sel retire l’eau disponible pour les microbes', 'Le sel nourrit les microbes', 'Le sel réchauffe le poisson', 'Le sel ajoute de l’eau'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'besoins', contexte: 'salage' } },
      retourJuste: 'Oui : par osmose.',
      retourFaux: 'Il retire l’eau.',
    },
    {
      id: 'v-techniques',
      accompagnement: { nouveauxCas: ['v-choisir', 'v-fermentations'] },
      enonce: 'La congélation :',
      format: { kind: 'choix', choix: ['bloque la multiplication des microbes sans tous les tuer', 'tue tous les microbes', 'nourrit les microbes', 'acidifie l’aliment'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'techniques', contexte: 'congelation' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['froid-tue'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Elle bloque sans tout tuer.',
    },
    {
      id: 'v-choisir',
      accompagnement: { nouveauxCas: ['v-fermentations', 'v-besoins'] },
      enonce: 'Une femme fait des confitures avec des goyaves de saison. Ce qui les conserve, c’est :',
      format: { kind: 'choix', choix: ['la grande quantité de sucre qui retire l’eau aux microbes', 'la couleur', 'le froid', 'l’alcool'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'choisir', contexte: 'confiture' } },
      retourJuste: 'Oui.',
      retourFaux: 'Le sucre retire l’eau.',
    },

    // ─── Transferts ───
    {
      id: 't-techniques',
      enonce: 'Un commerçant décongèle du poisson et le laisse plusieurs heures au soleil, en pensant que la congélation a tué tous les microbes. Qu’en penser ?',
      format: { kind: 'choix', choix: ['Erreur : le froid n’a pas tué les microbes, ils se multiplient à nouveau', 'Il a raison', 'Le soleil stérilise le poisson', 'Le poisson ne contient aucun microbe'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'techniques', contexte: 'poisson' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['froid-tue'] }, { si: { choix: 2 }, hypotheses: ['froid-tue'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Le froid met en pause, il ne tue pas.',
    },
    {
      id: 't-fermentations',
      enonce: 'Une boisson de maïs fermentée devient pétillante et légèrement alcoolisée. Quel micro-organisme est responsable ?',
      format: { kind: 'choix', choix: ['Des levures (fermentation alcoolique)', 'Des bactéries lactiques', 'Des virus', 'Aucun'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'fermentations', contexte: 'boisson-mais' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['levure-bacterie'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Alcool et CO₂ : levures.',
    },

    // ─── Sondes ───
    {
      id: 's-techniques',
      enonce: 'Le froid du réfrigérateur :',
      format: { kind: 'choix', choix: ['ralentit les microbes', 'tue les microbes'], bonne: 0 },
      sonde: { hypothese: 'froid-tue', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Il les ralentit.',
    },
    {
      id: 's-fermentations',
      enonce: 'Le yaourt est produit par :',
      format: { kind: 'choix', choix: ['des bactéries lactiques', 'des levures'], bonne: 0 },
      sonde: { hypothese: 'levure-bacterie', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Des bactéries lactiques.',
    },

    // ─── Appui ───
    {
      id: 'r-vivants',
      appui: 'raisonnement',
      enonce: 'Après décongélation, les microbes d’un aliment peuvent-ils se multiplier de nouveau ?',
      format: { kind: 'choix', choix: ['Oui, beaucoup sont restés vivants', 'Non, ils sont tous morts'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['froid-tue'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Le froid les a seulement mis en pause.' }],
      retourJuste: 'Exact : le froid ne tue pas.',
      retourFaux: 'Oui.',
    },
    {
      id: 'g-chaleur',
      appui: 'guidage',
      enonce: 'Pour tuer les microbes, il faut donc :',
      format: { kind: 'choix', choix: ['une chaleur forte', 'un froid plus fort'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['froid-tue'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Même congelés, beaucoup survivent.' }],
      retourJuste: 'Exact : pasteurisation, stérilisation.',
      retourFaux: 'Une chaleur forte.',
    },
  ],
};
