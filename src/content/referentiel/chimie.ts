import type { Referentiel } from './types';
/**
 * Programme de Chimie (Terminale C), tel que reçu du propriétaire du projet le 15 décembre 2026.
 * Textes recopiés MOT POUR MOT (seules les formules LaTeX sont écrites en caractères lisibles).
 * Découpage en sous-chapitres selon les règles R1 à R5 et les décisions du propriétaire (15 décembre 2026) : 40 sous-chapitres, VALIDÉ par le propriétaire le 15 décembre 2026 (identifiants définitifs).
 * Ce fichier ne contient aucun cours : les contenus sont reliés ailleurs, sans être recopiés.
 */
export const REFERENTIEL_CHIMIE: Referentiel = {
  subjectId: 'chimie',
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
      title: 'Chimie organique',
      chapters: [
        {
          chapterId: 'stereochimie',
          number: 1,
          programmeTitle: 'Stéréochimie',
          programmeLine: 'Représentations de Cram, Newman et Fischer, conformations, configuration Z/E, chiralité, carbone asymétrique, énantiomérie, diastéréoisomérie',
          objectives: 'Représenter les molécules dans l\'espace et identifier les stéréoisomères.',
          segments: [
            {
              slug: 'representations-cram-newman-fischer',
              text: 'Représentations de Cram, Newman et Fischer',
              learning: {
                parts: ['représentation de Cram', 'représentation de Newman', 'représentation de Fischer', 'passage d’une représentation à une autre'],
                requirement: 'Un seul sous-chapitre, mais chaque représentation fait l’objet d’une explication et d’un apprentissage distincts, avec un travail de passage entre les représentations.',
                decision: { by: 'proprietaire', on: '2026-12-15' },
              },
            },
            { slug: 'conformations', text: 'conformations' },
            { slug: 'configuration-z-e', text: 'configuration Z/E' },
            { slug: 'chiralite', text: 'chiralité' },
            { slug: 'carbone-asymetrique', text: 'carbone asymétrique' },
            { slug: 'enantiomerie', text: 'énantiomérie' },
            { slug: 'diastereoisomerie', text: 'diastéréoisomérie' },
          ],
          // Règle R3 : énumération conservée en un seul sous-chapitre (décision du propriétaire, 15 décembre 2026).
        },
        {
          chapterId: 'alcools',
          number: 2,
          programmeTitle: 'Les alcools',
          programmeLine: 'Nomenclature et classes d\'alcools, préparation, réaction avec le sodium, déshydratation, oxydation ménagée (aldéhydes, cétones, acides carboxyliques)',
          objectives: 'Identifier la classe d\'un alcool et prévoir les produits de ses réactions.',
          segments: [
            { slug: 'nomenclature-classes-alcools', text: 'Nomenclature et classes d\'alcools' },
            { slug: 'preparation', text: 'préparation' },
            { slug: 'reaction-sodium', text: 'réaction avec le sodium' },
            { slug: 'deshydratation', text: 'déshydratation' },
            { slug: 'oxydation-menagee', text: 'oxydation ménagée (aldéhydes, cétones, acides carboxyliques)' },
          ],
        },
        {
          chapterId: 'acides-carboxyliques',
          number: 3,
          programmeTitle: 'Les acides carboxyliques et leurs dérivés',
          programmeLine: 'Acides carboxyliques, chlorures d\'acyle, anhydrides d\'acide, esters et amides ; estérification/hydrolyse (rendement, équilibre), saponification',
          objectives: 'Synthétiser des esters, amides et savons et contrôler une synthèse organique.',
          segments: [
            { slug: 'acides-carboxyliques', text: 'Acides carboxyliques' },
            { slug: 'chlorures-acyle', text: 'chlorures d\'acyle' },
            { slug: 'anhydrides-acide', text: 'anhydrides d\'acide' },
            { slug: 'esters-amides', text: 'esters et amides', sep: ' ; ' },
            { slug: 'esterification-hydrolyse', text: 'estérification/hydrolyse (rendement, équilibre)' },
            { slug: 'saponification', text: 'saponification' },
          ],
        },
        {
          chapterId: 'amines',
          number: 4,
          programmeTitle: 'Les amines',
          programmeLine: 'Structure, classes et nomenclature, caractère basique et nucléophile (réaction d\'Hofmann, acylation)',
          objectives: 'Expliquer la réactivité basique et nucléophile des amines.',
          segments: [
            { slug: 'structure', text: 'Structure' },
            { slug: 'classes-nomenclature', text: 'classes et nomenclature' },
            { slug: 'caractere-basique-nucleophile', text: 'caractère basique et nucléophile (réaction d\'Hofmann, acylation)' },
          ],
        },
        {
          chapterId: 'acides-amines',
          number: 5,
          programmeTitle: 'Les acides α-aminés',
          programmeLine: 'Formule générale, chiralité (D/L), caractère amphotère (zwitterion, point isoélectrique), liaison peptidique et synthèse d\'un dipeptide',
          objectives: 'Comprendre les propriétés acido-basiques des acides α-aminés et la formation des peptides.',
          segments: [
            { slug: 'formule-generale', text: 'Formule générale' },
            { slug: 'chiralite', text: 'chiralité (D/L)' },
            { slug: 'caractere-amphotere', text: 'caractère amphotère (zwitterion, point isoélectrique)' },
            { slug: 'liaison-peptidique-synthese-dipeptide', text: 'liaison peptidique et synthèse d\'un dipeptide' },
          ],
        },
      ],
    },
    {
      id: 'm2',
      title: 'Acides et bases en solution aqueuse',
      chapters: [
        {
          chapterId: 'ph-eau',
          number: 6,
          programmeTitle: 'Autoprotolyse de l\'eau et pH des solutions aqueuses',
          programmeLine: 'Produit ionique de l\'eau (Kₑ), définition du pH, calcul du pH des solutions d\'acides forts et de bases fortes',
          objectives: 'Déterminer le pH d\'une solution aqueuse d\'acide fort ou de base forte.',
          segments: [
            { slug: 'produit-ionique-eau', text: 'Produit ionique de l\'eau (Kₑ)' },
            { slug: 'definition-ph', text: 'définition du pH' },
            { slug: 'calcul-ph-solutions-acides-forts', text: 'calcul du pH des solutions d\'acides forts et de bases fortes' },
          ],
        },
        {
          chapterId: 'couples-acide-base',
          number: 7,
          programmeTitle: 'Couples acide-base et équilibre de dissociation',
          programmeLine: 'Acides et bases faibles, Kₐ et pKₐ, coefficient de dissociation α, domaines de prédominance, solutions tampons',
          objectives: 'Comparer la force des acides/bases faibles et préparer une solution tampon.',
          segments: [
            { slug: 'acides-bases-faibles', text: 'Acides et bases faibles' },
            { slug: 'ka-pka', text: 'Kₐ et pKₐ' },
            { slug: 'coefficient-dissociation', text: 'coefficient de dissociation α' },
            { slug: 'domaines-predominance', text: 'domaines de prédominance' },
            { slug: 'solutions-tampons', text: 'solutions tampons' },
          ],
        },
        {
          chapterId: 'acide-base',
          number: 8,
          programmeTitle: 'Dosages acido-basiques',
          programmeLine: 'Titrage pH-métrique (acide fort/base forte, acide faible/base forte et inversement), équivalence, demi-équivalence, indicateurs colorés',
          objectives: 'Déterminer la concentration inconnue d\'une solution acide ou basique.',
          segments: [
            { slug: 'titrage-ph-metrique', text: 'Titrage pH-métrique (acide fort/base forte, acide faible/base forte et inversement)' },
            { slug: 'equivalence', text: 'équivalence' },
            { slug: 'demi-equivalence', text: 'demi-équivalence' },
            { slug: 'indicateurs-colores', text: 'indicateurs colorés' },
          ],
        },
      ],
    },
    {
      id: 'm3',
      title: 'Cinétique chimique',
      chapters: [
        {
          chapterId: 'cinetique',
          number: 9,
          programmeTitle: 'Vitesse de réaction et facteurs cinétiques',
          programmeLine: 'Vitesse volumique de formation et de disparition, temps de demi-réaction t₁/₂, facteurs cinétiques (concentration, température, catalyseurs)',
          objectives: 'Suivre l\'évolution temporelle d\'une réaction et maîtriser les facteurs cinétiques.',
          segments: [
            { slug: 'vitesse-volumique-formation-disparition', text: 'Vitesse volumique de formation et de disparition' },
            { slug: 'temps-demi-reaction', text: 'temps de demi-réaction t₁/₂' },
            { slug: 'facteurs-cinetiques', text: 'facteurs cinétiques (concentration, température, catalyseurs)' },
          ],
        },
      ],
    },
  ],
};
