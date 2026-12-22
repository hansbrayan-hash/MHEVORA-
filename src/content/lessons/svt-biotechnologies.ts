import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonSvtBiotechnologies: Lesson = {
  id: 'svt-biotechnologies',
  subjectId: 'svt',
  chapterId: 'biotechnologies',
  notionIds: ['biotech'],
  chapter: 'Valorisation des déchets et biotechnologies alimentaires',
  notion: 'Déchets, compostage, biogaz (méthanisation), biocarburants, fermentations alimentaires, conservation des aliments',
  title: 'Valorisation des déchets et biotechnologies alimentaires',
  minutes: 40,
  review: 'pending',
  objectives: [
    'classer les déchets et expliquer l’intérêt du tri',
    'décrire le compostage et la production de biogaz',
    'expliquer ce qu’est un biocarburant',
    'expliquer le rôle des micro-organismes dans les fermentations alimentaires',
    'justifier les techniques de conservation des aliments',
  ],
  blocks: [
    { type: 'section', title: 'Les déchets, une ressource' },
    { type: 'text', text: 'Une biotechnologie utilise des êtres vivants (souvent des micro-organismes : bactéries, levures, moisissures) pour produire un bien ou un service. Les déchets biodégradables (épluchures, restes de repas, déjections animales, résidus de récolte) peuvent être transformés au lieu d’être brûlés ou abandonnés.' },
    { type: 'list', items: ['Déchets biodégradables : décomposés par les micro-organismes.', 'Déchets non biodégradables : plastiques, métaux, verre, à réutiliser ou recycler.', 'Déchets dangereux : piles, produits chimiques, déchets médicaux, à collecter à part.'] },

    { type: 'section', title: 'Compostage et biogaz' },
    { type: 'definition', term: 'Compostage', text: 'Décomposition des déchets organiques en présence de dioxygène (aérobie) par les bactéries, champignons et petits animaux du sol. Il produit le compost, un engrais naturel qui améliore la structure et la fertilité du sol.' },
    { type: 'method', title: 'Réussir un compost', steps: ['Mélanger déchets humides (épluchures) et déchets secs (feuilles mortes, paille).', 'Garder le tas humide mais pas détrempé.', 'Le retourner régulièrement pour l’aérer.', 'Attendre quelques mois que la matière devienne sombre, avec une odeur de terre.'] },
    { type: 'definition', term: 'Méthanisation (biogaz)', text: 'Décomposition des déchets organiques en l’absence de dioxygène (anaérobie), dans une cuve fermée appelée digesteur. Les bactéries produisent du biogaz, riche en méthane CH₄, utilisable pour la cuisson, l’éclairage ou l’électricité. Le résidu (digestat) est un bon engrais.' },
    {
      type: 'example', title: 'Choisir un procédé', statement: 'Une ferme porcine produit beaucoup de lisier et manque d’énergie pour la cuisine. Quel procédé recommander ? Pourquoi ?',
      steps: ['Le lisier est un déchet organique humide, idéal pour un digesteur.', 'La méthanisation fournit du biogaz pour la cuisson et un digestat pour fertiliser les champs.', 'Elle limite aussi les odeurs et la pollution des eaux.'],
      result: 'Un digesteur à biogaz : il valorise le déchet deux fois (énergie et engrais).',
    },
    { type: 'definition', term: 'Biocarburant', text: 'Carburant d’origine biologique : bioéthanol obtenu par fermentation de sucres (canne à sucre, manioc), biodiesel obtenu à partir d’huiles végétales. Leur production ne doit pas concurrencer les cultures alimentaires.' },

    { type: 'section', title: 'Biotechnologies alimentaires' },
    { type: 'list', items: ['Fermentation alcoolique par les levures : vin de palme, bière de maïs ou de mil, pain (le CO₂ fait lever la pâte).', 'Fermentation lactique par des bactéries : yaourt, lait caillé, manioc roui (bâton de manioc, gari) qui devient plus digeste et se conserve mieux.', 'Ces fermentations transforment le goût et la texture, et l’acidité produite freine les microbes dangereux.'] },
    { type: 'note', kind: 'attention', text: 'Une fermentation doit être réalisée avec une bonne hygiène : des micro-organismes indésirables peuvent produire des toxines.' },

    { type: 'section', title: 'Conserver les aliments de saison' },
    { type: 'text', text: 'Les micro-organismes ont besoin d’eau, d’une température favorable et de nutriments. Conserver, c’est les empêcher de se développer.' },
    { type: 'list', items: ['Séchage, fumage, salage, sucrage : retirent l’eau disponible (poisson fumé, mangues séchées, confitures).', 'Froid (réfrigération, congélation) : ralentit ou bloque la multiplication des microbes.', 'Chaleur (pasteurisation, stérilisation) : tue les microbes ; l’emballage hermétique (conserves) empêche une nouvelle contamination.', 'Acidification par fermentation lactique ou par le vinaigre.'] },

    {
      type: 'summary', items: [
        'Biotechnologie : utiliser le vivant (micro-organismes) pour produire.',
        'Compostage (avec O₂) → compost ; méthanisation (sans O₂) → biogaz (CH₄) + digestat.',
        'Biocarburants : bioéthanol (fermentation) et biodiesel (huiles).',
        'Fermentations alcoolique et lactique : vin de palme, pain, yaourt, manioc.',
        'Conservation : enlever l’eau, le froid, la chaleur, l’acidité.',
      ],
    },
  ],
};
