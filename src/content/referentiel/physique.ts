import type { Referentiel } from './types';
/**
 * Programme de Physique (Terminale C), tel que reçu du propriétaire du projet le 15 décembre 2026.
 * Textes recopiés MOT POUR MOT (seules les formules LaTeX sont écrites en caractères lisibles).
 * Découpage en sous-chapitres selon les règles R1 à R5 et les décisions du propriétaire (15 décembre 2026) : 43 sous-chapitres, VALIDÉ par le propriétaire le 15 décembre 2026 (identifiants définitifs).
 * Ce fichier ne contient aucun cours : les contenus sont reliés ailleurs, sans être recopiés.
 */
export const REFERENTIEL_PHYSIQUE: Referentiel = {
  subjectId: 'physique',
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
      title: 'Mesures et incertitudes',
      chapters: [
        {
          chapterId: 'mesures',
          number: 1,
          programmeTitle: 'Mesures, erreurs et incertitudes',
          programmeLine: 'Unités SI, erreurs systématiques/aléatoires, incertitudes types A et B, incertitudes élargies, chiffres significatifs',
          objectives: 'Évaluer la précision d\'une mesure et écrire un résultat expérimental avec son incertitude.',
          segments: [
            { slug: 'unites-si', text: 'Unités SI' },
            { slug: 'erreurs-systematiques-aleatoires', text: 'erreurs systématiques/aléatoires' },
            { slug: 'incertitudes-types-a-b', text: 'incertitudes types A et B' },
            { slug: 'incertitudes-elargies', text: 'incertitudes élargies' },
            { slug: 'chiffres-significatifs', text: 'chiffres significatifs' },
          ],
        },
      ],
    },
    {
      id: 'm2',
      title: 'Mouvements et interactions',
      chapters: [
        {
          chapterId: 'champs',
          number: 2,
          programmeTitle: 'Interactions fondamentales et champs',
          programmeLine: 'Champ de gravitation, champ électrostatique (condensateur plan), champ magnétique (loi de Laplace, force de Lorentz)',
          objectives: 'Caractériser les forces et champs gravitationnel, électrique et magnétique.',
          segments: [
            { slug: 'champ-gravitation', text: 'Champ de gravitation' },
            { slug: 'champ-electrostatique', text: 'champ électrostatique (condensateur plan)' },
            { slug: 'champ-magnetique', text: 'champ magnétique (loi de Laplace, force de Lorentz)' },
          ],
        },
        {
          chapterId: 'newton',
          number: 3,
          programmeTitle: 'Cinématique et lois de Newton',
          programmeLine: 'Référentiels, repères cartésien et de Frenet, trois lois de Newton, théorème du centre d\'inertie, théorème de l\'énergie cinétique',
          objectives: 'Établir les équations différentielles et horaires du mouvement d\'un solide.',
          segments: [
            { slug: 'referentiels', text: 'Référentiels' },
            { slug: 'reperes-cartesien-frenet', text: 'repères cartésien et de Frenet' },
            { slug: 'trois-lois-newton', text: 'trois lois de Newton' },
            { slug: 'theoreme-centre-inertie', text: 'théorème du centre d\'inertie' },
            { slug: 'theoreme-energie-cinetique', text: 'théorème de l\'énergie cinétique' },
          ],
        },
        {
          chapterId: 'cinematique',
          number: 4,
          programmeTitle: 'Applications des lois de Newton',
          programmeLine: 'Chute libre et projectile dans un champ de pesanteur uniforme, particules chargées dans un champ →E ou →B uniforme, satellites et planètes (lois de Kepler)',
          objectives: 'Déterminer la trajectoire des projectiles, particules chargées et satellites.',
          segments: [
            { slug: 'chute-libre-projectile-champ-pesanteur', text: 'Chute libre et projectile dans un champ de pesanteur uniforme' },
            { slug: 'particules-chargees-champ-e-b', text: 'particules chargées dans un champ →E ou →B uniforme' },
            { slug: 'satellites-planetes', text: 'satellites et planètes (lois de Kepler)' },
          ],
        },
        {
          chapterId: 'oscillateurs',
          number: 5,
          programmeTitle: 'Oscillateurs mécaniques',
          programmeLine: 'Pendule élastique horizontal et vertical, pendule simple et pesant, bilan énergétique, amortissement et résonance mécanique',
          objectives: 'Étudier les oscillations libres et forcées d\'un système mécanique.',
          segments: [
            { slug: 'pendule-elastique-horizontal-vertical', text: 'Pendule élastique horizontal et vertical' },
            { slug: 'pendule-simple-pesant', text: 'pendule simple et pesant' },
            { slug: 'bilan-energetique', text: 'bilan énergétique' },
            { slug: 'amortissement-resonance-mecanique', text: 'amortissement et résonance mécanique' },
          ],
        },
      ],
    },
    {
      id: 'm3',
      title: 'Électricité et électronique',
      chapters: [
        {
          chapterId: 'rc-rl',
          number: 6,
          programmeTitle: 'Condensateurs et bobines en régime variable',
          programmeLine: 'Charge et décharge d\'un dipôle RC (τ = RC, énergie), établissement et rupture du courant dans un dipôle RL (auto-induction, énergie magnétique)',
          objectives: 'Établir et résoudre les équations différentielles des circuits RC et RL.',
          segments: [
            { slug: 'charge-decharge-dipole-rc', text: 'Charge et décharge d\'un dipôle RC (τ = RC, énergie)' },
            { slug: 'etablissement-rupture-courant-dipole-rl', text: 'établissement et rupture du courant dans un dipôle RL (auto-induction, énergie magnétique)' },
          ],
        },
        {
          chapterId: 'oscillations-electriques',
          number: 7,
          programmeTitle: 'Oscillations électriques (Circuits LC et RLC)',
          programmeLine: 'Oscillations libres dans un circuit LC, oscillations amorties dans RLC série, régime sinusoïdal forcé (impédance, résonance d\'intensité, facteur de qualité, puissance)',
          objectives: 'Analyser les échanges énergétiques et exploiter la résonance électrique.',
          segments: [
            { slug: 'oscillations-libres-circuit-lc', text: 'Oscillations libres dans un circuit LC' },
            { slug: 'oscillations-amorties-rlc-serie', text: 'oscillations amorties dans RLC série' },
            { slug: 'regime-sinusoidal-force', text: 'régime sinusoïdal forcé (impédance, résonance d\'intensité, facteur de qualité, puissance)' },
          ],
        },
        {
          chapterId: 'electronique',
          number: 8,
          programmeTitle: 'Chaînes électroniques et capteurs',
          programmeLine: 'Capteurs (thermistance, photorésistance), transistor en commutation, amplificateur opérationnel (linéaire et saturé), chaîne électronique simple',
          objectives: 'Analyser et concevoir un circuit électronique de commande ou d\'alerte.',
          segments: [
            { slug: 'capteurs', text: 'Capteurs (thermistance, photorésistance)' },
            { slug: 'transistor-commutation', text: 'transistor en commutation' },
            { slug: 'amplificateur-operationnel', text: 'amplificateur opérationnel (linéaire et saturé)' },
            { slug: 'chaine-electronique-simple', text: 'chaîne électronique simple' },
          ],
        },
      ],
    },
    {
      id: 'm4',
      title: 'Ondes, matière et transformations nucléaires',
      chapters: [
        {
          chapterId: 'ondes',
          number: 9,
          programmeTitle: 'Ondes mécaniques et électromagnétiques',
          programmeLine: 'Ondes progressives (célérité, longueur d\'onde), diffraction, interférences mécaniques, ondes stationnaires, effet Doppler et applications (échographie, radar)',
          objectives: 'Caractériser la propagation d\'une onde et expliquer ses applications technologiques.',
          segments: [
            { slug: 'ondes-progressives', text: 'Ondes progressives (célérité, longueur d\'onde)' },
            { slug: 'diffraction', text: 'diffraction' },
            { slug: 'interferences-mecaniques', text: 'interférences mécaniques' },
            { slug: 'ondes-stationnaires', text: 'ondes stationnaires' },
            { slug: 'effet-doppler-applications', text: 'effet Doppler et applications (échographie, radar)' },
          ],
        },
        {
          chapterId: 'lumiere',
          number: 10,
          programmeTitle: 'Nature ondulatoire et corpusculaire de la lumière',
          programmeLine: 'Interférences lumineuses (fentes d\'Young, interfrange), effet photoélectrique (photon), niveaux d\'énergie de l\'atome d\'hydrogène (spectres)',
          objectives: 'Mettre en évidence la dualité onde-corpuscule et interpréter les spectres atomiques.',
          segments: [
            { slug: 'interferences-lumineuses', text: 'Interférences lumineuses (fentes d\'Young, interfrange)' },
            { slug: 'effet-photoelectrique', text: 'effet photoélectrique (photon)' },
            { slug: 'niveaux-energie-atome-hydrogene', text: 'niveaux d\'énergie de l\'atome d\'hydrogène (spectres)' },
          ],
        },
        {
          chapterId: 'nucleaire',
          number: 11,
          programmeTitle: 'Transformations nucléaires',
          programmeLine: 'Stabilité du noyau, radioactivités α, β⁻, β⁺, γ, loi de décroissance radioactive (demi-vie, datation), défaut de masse et énergie de liaison, fission/fusion, radioprotection',
          objectives: 'Écrire les équations nucléaires, faire un bilan énergétique et appliquer la radioprotection.',
          segments: [
            { slug: 'stabilite-noyau', text: 'Stabilité du noyau' },
            { slug: 'radioactivites', text: 'radioactivités α, β⁻, β⁺, γ' },
            { slug: 'loi-decroissance-radioactive', text: 'loi de décroissance radioactive (demi-vie, datation)' },
            { slug: 'defaut-masse-energie-liaison', text: 'défaut de masse et énergie de liaison' },
            { slug: 'fission-fusion', text: 'fission/fusion' },
            { slug: 'radioprotection', text: 'radioprotection' },
          ],
        },
      ],
    },
  ],
};
