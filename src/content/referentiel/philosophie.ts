import type { Referentiel } from './types';
/**
 * Programme de Philosophie (Terminale C), tel que reçu du propriétaire du projet le 15 décembre 2026.
 * Textes recopiés MOT POUR MOT (seules les formules LaTeX sont écrites en caractères lisibles).
 * Découpage en sous-chapitres selon les règles R1 à R5 et les décisions du propriétaire (15 décembre 2026) : 14 sous-chapitres, VALIDÉ par le propriétaire le 15 décembre 2026 (identifiants définitifs).
 * Ce fichier ne contient aucun cours : les contenus sont reliés ailleurs, sans être recopiés.
 */
export const REFERENTIEL_PHILOSOPHIE: Referentiel = {
  subjectId: 'philosophie',
  version: '2026-12-15',
  validation: 'valide',
  validatedOn: '2026-12-15',
  structure: 'chapitres-et-sous-chapitres',
  source: {
    receivedOn: '2026-12-15',
    from: 'programme-colle-proprietaire',
    verifiedAgainstOfficialText: false,
    citedSources: ['https://www.scribd.com/document/827820284/Tle-C-D-E-TI-programme-COURS-APC-2024', 'https://fr.scribd.com/document/582106404/PROGRAMME-de-philosophie-Tle-C-D-E-TI', 'https://fr.scribd.com/document/907799977/Programme-de-Philosophie-en-Terminale-L-Et-S'],
  },
  modules: [
    {
      id: 'm1',
      title: 'Philosophie générale et africaine',
      chapters: [
        {
          chapterId: 'philosophie-africaine',
          number: 1,
          programmeTitle: 'Philosophie africaine',
          programmeLine: 'Évolution historique, grands courants, vivre-ensemble et gouvernance',
          objectives: 'Situer la pensée africaine et l\'appliquer aux enjeux sociaux contemporains.',
          segments: [
            { slug: 'evolution-historique', text: 'Évolution historique' },
            { slug: 'grands-courants', text: 'grands courants' },
            { slug: 'vivre-ensemble-gouvernance', text: 'vivre-ensemble et gouvernance' },
          ],
        },
        {
          chapterId: 'methodologie',
          number: 2,
          programmeTitle: 'Méthodologie des exercices',
          programmeLine: 'Techniques de la dissertation (introduction, plan dialectique, conclusion, citations) et de l\'étude de texte',
          objectives: 'Rédiger une réflexion structurée et analyser un texte argumentatif.',
          segments: [
            {
              text: 'Techniques de la dissertation (introduction, plan dialectique, conclusion, citations) et de l\'étude de texte',
              split: {
                units: [
                  { slug: 'techniques-dissertation', title: 'Techniques de la dissertation', details: ['introduction, plan dialectique, conclusion, citations'] },
                  { slug: 'techniques-etude-texte', title: 'Techniques de l\'étude de texte' },
                ],
                decision: { by: 'proprietaire', on: '2026-12-15' },
              },
            },
          ],
        },
        {
          chapterId: 'conscience',
          number: 3,
          programmeTitle: 'Conscience et inconscient',
          programmeLine: 'Portée et limites de la conscience ; apports et critiques de la psychanalyse',
          objectives: 'Évaluer la maîtrise de soi et le rôle du psychisme inconscient.',
          segments: [
            { slug: 'portee-limites-conscience', text: 'Portée et limites de la conscience', sep: ' ; ' },
            { slug: 'apports-critiques-psychanalyse', text: 'apports et critiques de la psychanalyse' },
          ],
        },
        {
          chapterId: 'liberte',
          number: 4,
          programmeTitle: 'Autrui et morale',
          programmeLine: 'Reconnaissance d\'autrui ; doctrines morales (intérêt, sentiment, devoir)',
          objectives: 'Fonder des relations éthiques responsables en société.',
          segments: [
            { slug: 'reconnaissance-autrui', text: 'Reconnaissance d\'autrui', sep: ' ; ' },
            { slug: 'doctrines-morales', text: 'doctrines morales (intérêt, sentiment, devoir)' },
          ],
        },
        {
          chapterId: 'politique',
          number: 5,
          programmeTitle: 'Politique et liberté',
          programmeLine: 'État, droit, justice, pouvoir et exercice de la liberté individuelle',
          objectives: 'Comprendre les fondements de la citoyenneté et de l\'autorité politique.',
          segments: [
            { slug: 'etat', text: 'État' },
            { slug: 'droit', text: 'droit' },
            { slug: 'justice', text: 'justice' },
            {
              text: 'pouvoir et exercice de la liberté individuelle',
              split: {
                units: [
                  { slug: 'pouvoir', title: 'pouvoir' },
                  { slug: 'exercice-liberte-individuelle', title: 'exercice de la liberté individuelle' },
                ],
                decision: { by: 'proprietaire', on: '2026-12-15' },
              },
            },
          ],
        },
      ],
    },
  ],
};
