import type { Referentiel } from './types';
/**
 * Programme de SVTEEHB (Terminale C), tel que reçu du propriétaire du projet le 15 décembre 2026.
 * Textes recopiés MOT POUR MOT (seules les formules LaTeX sont écrites en caractères lisibles).
 * Découpage en sous-chapitres selon les règles R1 à R5 et les décisions du propriétaire (15 décembre 2026) : 26 sous-chapitres, VALIDÉ par le propriétaire le 15 décembre 2026 (identifiants définitifs).
 * Ce fichier ne contient aucun cours : les contenus sont reliés ailleurs, sans être recopiés.
 */
export const REFERENTIEL_SVTEEHB: Referentiel = {
  subjectId: 'svt',
  version: '2026-12-15',
  validation: 'valide',
  validatedOn: '2026-12-15',
  structure: 'chapitres-et-sous-chapitres',
  source: {
    receivedOn: '2026-12-15',
    from: 'programme-colle-proprietaire',
    verifiedAgainstOfficialText: false,
    citedSources: [],
  },
  modules: [
    {
      id: 'm1',
      title: 'Le Monde Vivant',
      chapters: [
        {
          chapterId: 'echanges-cellulaires',
          number: 1,
          programmeTitle: 'Échanges cellulaires et renouvellement de l\'ATP',
          programmeLine: 'Osmose, plasmolyse, turgescence, diffusion et transport actif, respiration cellulaire et fermentations',
          objectives: 'Expliquer les échanges membranaires et la régénération de l\'énergie cellulaire (ATP).',
          segments: [
            { slug: 'osmose', text: 'Osmose' },
            { slug: 'plasmolyse', text: 'plasmolyse' },
            { slug: 'turgescence', text: 'turgescence' },
            { slug: 'diffusion-transport-actif', text: 'diffusion et transport actif' },
            { slug: 'respiration-cellulaire-fermentations', text: 'respiration cellulaire et fermentations' },
          ],
        },
        {
          chapterId: 'genetique',
          number: 2,
          programmeTitle: 'Transmission des caractères héréditaires et génétique humaine',
          programmeLine: 'Méiose et fécondation (brassages génétiques), monohybridisme et dihybridisme, arbres généalogiques (pedigrees), maladies géniques et chromosomiques',
          objectives: 'Analyser la transmission d\'un caractère héréditaire et évaluer un risque génétique.',
          segments: [
            { slug: 'meiose-fecondation', text: 'Méiose et fécondation (brassages génétiques)' },
            { slug: 'monohybridisme-dihybridisme', text: 'monohybridisme et dihybridisme' },
            { slug: 'arbres-genealogiques', text: 'arbres généalogiques (pedigrees)' },
            { slug: 'maladies-geniques-chromosomiques', text: 'maladies géniques et chromosomiques' },
          ],
        },
        {
          chapterId: 'neurophysiologie',
          number: 3,
          programmeTitle: 'Communication nerveuse',
          programmeLine: 'Neurone et synapse, genèse et propagation du message nerveux, transmission synaptique, effets des substances psychoactives',
          objectives: 'Expliquer le fonctionnement nerveux et prévenir l\'impact des drogues.',
          segments: [
            { slug: 'neurone-synapse', text: 'Neurone et synapse' },
            { slug: 'genese-propagation-message-nerveux', text: 'genèse et propagation du message nerveux' },
            { slug: 'transmission-synaptique', text: 'transmission synaptique' },
            { slug: 'effets-substances-psychoactives', text: 'effets des substances psychoactives' },
          ],
        },
      ],
    },
    {
      id: 'm2',
      title: 'L\'Éducation à la Santé',
      chapters: [
        {
          chapterId: 'immunologie',
          number: 4,
          programmeTitle: 'Le système immunitaire et ses dysfonctionnements',
          programmeLine: 'Soi et non-soi, immunité innée et adaptative (lymphocytes B et T), allergies, maladies auto-immunes, VIH/Sida, vaccination et sérothérapie',
          objectives: 'Comprendre les mécanismes de défense immunitaire et prévenir leurs perturbations.',
          segments: [
            { slug: 'soi-non-soi', text: 'Soi et non-soi' },
            { slug: 'immunite-innee-adaptative', text: 'immunité innée et adaptative (lymphocytes B et T)' },
            { slug: 'allergies', text: 'allergies' },
            { slug: 'maladies-auto-immunes', text: 'maladies auto-immunes' },
            { slug: 'vih-sida', text: 'VIH/Sida' },
            { slug: 'vaccination-serotherapie', text: 'vaccination et sérothérapie' },
          ],
        },
        {
          chapterId: 'glycemie-reproduction',
          number: 5,
          programmeTitle: 'Régulation de la glycémie et santé reproductive',
          programmeLine: 'Régulation hormonale de la glycémie (insuline, glucagon) et diabètes, régulation des fonctions sexuelles et maîtrise de la reproduction',
          objectives: 'Prévenir les maladies métaboliques (diabète) et préserver la santé reproductive.',
          segments: [
            { slug: 'regulation-hormonale-glycemie-diabetes', text: 'Régulation hormonale de la glycémie (insuline, glucagon) et diabètes' },
            { slug: 'regulation-fonctions-sexuelles-maitrise-reproduction', text: 'régulation des fonctions sexuelles et maîtrise de la reproduction' },
          ],
        },
      ],
    },
    {
      id: 'm3',
      title: 'Éducation à l\'Environnement et au Développement Durable',
      chapters: [
        {
          chapterId: 'geologie',
          number: 6,
          programmeTitle: 'Catastrophes naturelles et gestion des ressources',
          programmeLine: 'Risques géologiques et climatiques au Cameroun (volcanisme, glissements de terrain, inondations), prévention des catastrophes, couverture des besoins alimentaires',
          objectives: 'Identifier les risques naturels locaux et proposer des solutions de prévention.',
          segments: [
            { slug: 'risques-geologiques-climatiques-cameroun', text: 'Risques géologiques et climatiques au Cameroun (volcanisme, glissements de terrain, inondations)' },
            { slug: 'prevention-catastrophes', text: 'prévention des catastrophes' },
            { slug: 'couverture-besoins-alimentaires', text: 'couverture des besoins alimentaires' },
          ],
        },
      ],
    },
    {
      id: 'm4',
      title: 'Biotechnologie',
      chapters: [
        {
          chapterId: 'biotechnologies',
          number: 7,
          programmeTitle: 'Valorisation des déchets et biotechnologies alimentaires',
          programmeLine: 'Recyclage des déchets (compostage, biogaz, biocarburants), fermentation et conservation des aliments de saison',
          objectives: 'Appliquer des procédés biotechnologiques pour assainir et valoriser les ressources.',
          segments: [
            { slug: 'recyclage-dechets', text: 'Recyclage des déchets (compostage, biogaz, biocarburants)' },
            { slug: 'fermentation-conservation-aliments-saison', text: 'fermentation et conservation des aliments de saison' },
          ],
        },
      ],
    },
  ],
};
