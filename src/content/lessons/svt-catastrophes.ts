import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonSvtCatastrophes: Lesson = {
  id: 'svt-catastrophes',
  subjectId: 'svt',
  chapterId: 'geologie',
  notionIds: ['risques-naturels'],
  chapter: 'Catastrophes naturelles et gestion des ressources',
  notion: 'Risques géologiques et climatiques au Cameroun : volcanisme, émanations de gaz, glissements de terrain, inondations ; prévention ; couverture des besoins alimentaires',
  title: 'Catastrophes naturelles et gestion des ressources',
  minutes: 40,
  review: 'pending',
  objectives: [
    'distinguer aléa, vulnérabilité et risque',
    'expliquer l’origine des principaux risques naturels au Cameroun',
    'proposer des mesures de prévention et de protection',
    'proposer des moyens d’améliorer la couverture des besoins alimentaires',
  ],
  blocks: [
    { type: 'section', title: 'Aléa, vulnérabilité, risque' },
    { type: 'definition', term: 'Risque naturel', text: 'Le risque résulte de la rencontre d’un aléa (phénomène naturel possible : éruption, pluie extrême) et d’enjeux vulnérables (populations, habitations, cultures, routes). Un aléa dans une zone vide n’est pas une catastrophe ; le même aléa dans une zone peuplée et mal préparée peut l’être.' },

    { type: 'section', title: 'Les risques géologiques' },
    { type: 'definition', term: 'Volcanisme', text: 'Le Cameroun est traversé par la « Ligne du Cameroun », une chaîne de volcans du golfe de Guinée jusqu’au lac Tchad. Le mont Cameroun, volcan actif, a connu plusieurs éruptions au cours des dernières décennies : coulées de lave, retombées de cendres, séismes associés.' },
    { type: 'definition', term: 'Émanations de gaz des lacs de cratère', text: 'Certains lacs volcaniques accumulent du dioxyde de carbone dissous dans leurs eaux profondes. Une libération brutale forme un nuage de CO₂, plus dense que l’air, qui asphyxie tout sur son passage. En 1986, le lac Nyos en a libéré un qui a tué environ 1 700 personnes et de nombreux animaux.' },
    { type: 'note', kind: 'remarque', text: 'Depuis 2001, des colonnes de dégazage remontent l’eau profonde du lac Nyos pour libérer progressivement le gaz et éviter qu’il ne s’accumule de nouveau.' },
    { type: 'definition', term: 'Glissement de terrain', text: 'Déplacement d’une masse de sol sur une pente, souvent après de fortes pluies qui gorgent le sol d’eau. Les régions montagneuses de l’Ouest et du Nord-Ouest y sont exposées, surtout là où les pentes sont déboisées ou construites.' },

    { type: 'section', title: 'Les risques climatiques' },
    { type: 'list', items: ['Inondations : dans les villes (Douala, Yaoundé), elles sont aggravées par l’imperméabilisation des sols, l’obstruction des drains par les déchets et la construction en zones marécageuses ; dans le Nord, par les crues des cours d’eau.', 'Sécheresses et désertification dans la zone soudano-sahélienne : pertes de récoltes et de bétail.', 'Vents violents et érosion des sols.'] },

    { type: 'section', title: 'Prévenir et protéger' },
    {
      type: 'method', title: 'Les trois niveaux d’action', steps: [
        'Connaître : cartographier les zones à risque, surveiller les volcans, les lacs et la météo.',
        'Prévenir : interdire de construire sur les pentes instables et dans les lits des cours d’eau, reboiser, curer les drains, ne pas jeter les déchets dans les caniveaux.',
        'Protéger et secourir : alerter les populations, prévoir des plans d’évacuation, former aux gestes de premiers secours.',
      ],
    },
    {
      type: 'example', title: 'Analyser une situation', statement: 'Un quartier est construit au pied d’une colline déboisée, sur un sol argileux. Chaque saison des pluies, des fissures apparaissent. Quel risque, et quelles mesures proposer ?',
      steps: ['Aléa : glissement de terrain, favorisé par les pluies, la pente, le sol argileux et le déboisement.', 'Enjeux : habitations et habitants en aval.', 'Mesures : reboiser la pente, drainer les eaux de pluie, surveiller les fissures, ne plus construire, et prévoir l’évacuation en cas d’alerte.'],
      result: 'Risque élevé de glissement de terrain : il faut réduire l’aléa (reboisement, drainage) et la vulnérabilité (urbanisme, alerte).',
    },

    { type: 'section', title: 'Couvrir les besoins alimentaires' },
    { type: 'list', items: ['Améliorer les rendements : semences sélectionnées, engrais organiques, irrigation, lutte contre les ravageurs.', 'Réduire les pertes après récolte : séchage, stockage dans de bons greniers, transformation.', 'Préserver les sols : rotation des cultures, jachère, agroforesterie, lutte contre l’érosion.', 'Diversifier l’alimentation : légumineuses, petit élevage, pisciculture.'] },

    {
      type: 'summary', items: [
        'Risque = aléa × vulnérabilité des enjeux.',
        'Cameroun : volcanisme (mont Cameroun), gaz des lacs de cratère (Nyos, 1986), glissements de terrain, inondations, sécheresses.',
        'Prévenir : connaître, réglementer, aménager (reboiser, drainer), alerter et évacuer.',
        'Sécurité alimentaire : rendements, conservation, préservation des sols, diversification.',
      ],
    },
  ],
};
