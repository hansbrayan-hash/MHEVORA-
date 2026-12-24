import type { Seance } from '@/tutor/types';

/**
 * SÉANCE SVTEEHB — Immunologie, sous-chapitre « VIH et sida ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : les lymphocytes T4 coordonnent la réponse adaptative (immunité innée et adaptative).
 */

export const SEANCE_SVT_VIH: Seance = {
  id: 'seance-svt-vih',
  titre: 'Le VIH et le sida',
  subjectId: 'svt',
  objectif: 'Expliquer comment le VIH, en détruisant les lymphocytes T4, conduit au sida (maladies opportunistes), connaître les modes de transmission et de prévention, et le rôle des antirétroviraux et du dépistage.',
  objectifs: [
    'Identifier la cellule cible du VIH.',
    'Expliquer l’apparition des maladies opportunistes.',
    'Connaître les modes de transmission.',
    'Connaître la prévention et le traitement.',
  ],
  chapterId: 'immunologie',
  notions: ['dysfonctionnements'],
  competencyId: 'svt.immunite.reponse',
  sousChapitre: 'svt/immunologie/vih-sida',
  review: 'pending',
  variantes: {
    'q-cible': ['v-cible'],
    'q-opportunistes': ['v-opportunistes'],
    'q-transmission': ['v-transmission'],
    'q-traitement': ['v-traitement'],
  },
  limite: 'Notions scientifiques et de prévention ; le cycle du virus n’est pas détaillé.',

  deroule: [
    { kind: 'explication', id: 'e-vih' },
    { kind: 'question', id: 'q-cible' },
    { kind: 'question', id: 'q-opportunistes' },
    { kind: 'explication', id: 'e-prevenir' },
    { kind: 'question', id: 'q-transmission' },
    { kind: 'question', id: 'q-traitement' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-vih',
      titre: 'Un virus qui attaque le chef d’orchestre',
      approches: [
        {
          titre: 'Les T4 détruits',
          texte: 'Tu sais que les lymphocytes T4 COORDONNENT la réponse adaptative : ils activent les lymphocytes B et T8. Le VIH (virus de l’immunodéficience humaine) infecte justement les T4 et les détruit peu à peu.\n\nPendant des années, la personne peut ne ressentir aucun symptôme (elle est SÉROPOSITIVE). Quand le nombre de T4 devient très faible, le système immunitaire ne peut plus coordonner ses réponses : des MALADIES OPPORTUNISTES (tuberculose, pneumonies, certaines infections fongiques) apparaissent. C’est le SIDA.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Sans chef d’orchestre, les musiciens ne jouent plus : l’organisme ne se défend plus.',
        },
      ],
      exemple: { enonce: 'Taux de T4 qui chute sur plusieurs années.', etapes: ['Défenses de moins en moins coordonnées.', 'Maladies opportunistes : stade sida.'] },
    },
    {
      id: 'e-prevenir',
      titre: 'Transmission, prévention, traitement',
      approches: [
        {
          titre: 'Ce qui transmet et ce qui protège',
          texte: 'Tu sais que le VIH vit dans certaines cellules et liquides du corps. Il se transmet par :\n• le SANG (seringues ou objets coupants partagés) ;\n• les RAPPORTS SEXUELS non protégés ;\n• de la MÈRE à l’ENFANT (grossesse, accouchement, allaitement).\n\nIl ne se transmet PAS par une poignée de main, un repas partagé, la toux ou les moustiques. On s’en protège avec le PRÉSERVATIF, du matériel STÉRILE et le DÉPISTAGE. Les ANTIRÉTROVIRAUX ne guérissent pas, mais contrôlent le virus et permettent de vivre normalement.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Sang, relations sexuelles, mère-enfant : oui. Vie quotidienne : non.',
        },
      ],
      exemple: { enonce: 'Mère séropositive sous traitement.', etapes: ['Risque de transmission à l’enfant fortement réduit.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Le VIH infecte et détruit les lymphocytes T4.\nT4 effondrés : plus de coordination, maladies opportunistes : sida.\nTransmission : sang, rapports non protégés, mère-enfant ; pas par les contacts quotidiens.\nPrévention : préservatif, matériel stérile, dépistage ; antirétroviraux : contrôlent sans guérir.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Le sida n’est pas le virus : c’est le stade où les défenses sont effondrées.',
        },
      ],
      exemple: { enonce: 'Personne séropositive sans symptôme.', etapes: ['Porte le virus ; pas encore au stade sida.'] },
    },
    {
      id: 'x-opportunistes',
      titre: 'Pourquoi tant de maladies',
      approches: [
        {
          titre: 'Ce n’est pas le VIH qui les cause directement',
          texte: 'Les maladies opportunistes sont causées par d’autres microbes (bacille de la tuberculose, champignons…), qu’un système immunitaire normal contrôlerait. Comme les T4 ne coordonnent plus la réponse, ces microbes « profitent de l’occasion » : d’où le nom d’opportunistes.',
        },
        {
          titre: 'Repère',
          texte: 'Moins de T4 → défense désorganisée → autres microbes.',
        },
      ],
      exemple: { enonce: 'Tuberculose chez un patient au stade sida.', etapes: ['Bacille non contrôlé faute de T4.'] },
    },
    {
      id: 'x-transmission',
      titre: 'Les faux modes de transmission',
      approches: [
        {
          titre: 'Ce qui ne transmet pas',
          texte: 'Le VIH ne survit pas longtemps hors du corps et ne passe pas par la salive en quantité suffisante, ni par la peau intacte. Serrer la main, partager un repas ou des toilettes, se faire piquer par un moustique ne transmettent pas le virus. Le rejet des personnes séropositives n’a donc aucune justification scientifique.',
        },
        {
          titre: 'Repère',
          texte: 'Seuls sang, relations sexuelles non protégées et mère-enfant transmettent.',
        },
      ],
      exemple: { enonce: 'Partager un plat avec un camarade séropositif.', etapes: ['Aucun risque.'] },
    },
  ],

  hypotheses: [
    { id: 'opportunistes', erreurId: 'svt.immunite.maladies-opportunistes', libelle: 'tu ne relies peut-être pas les maladies opportunistes à la chute des lymphocytes T4', sondes: ['s-opportunistes'], explication: 'x-opportunistes', transferts: ['t-opportunistes'] },
    { id: 'faux-modes', erreurId: 'svt.immunite.transmission-vih', libelle: 'tu penses peut-être que le VIH se transmet par les contacts de la vie quotidienne', sondes: ['s-transmission'], explication: 'x-transmission', transferts: ['t-transmission'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-cible',
      accompagnement: { nouveauxCas: ['v-opportunistes', 'v-cible'] },
      enonce: 'Le VIH infecte principalement :',
      format: { kind: 'choix', choix: ['les lymphocytes T4', 'les globules rouges', 'les neurones', 'les plasmocytes'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'cible', contexte: 'cellule' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Les globules rouges n’ont pas de noyau et ne sont pas sa cible.' },
        { si: { choix: 2 }, texte: 'Sa cible principale est un lymphocyte.' },
        { si: { choix: 3 }, texte: 'Ce sont les T4, les coordinateurs.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Les lymphocytes T4.',
    },
    {
      id: 'q-opportunistes',
      accompagnement: { raisonnement: 'r-role', guidage: ['g-consequence'], nouveauxCas: ['v-transmission', 'v-opportunistes'] },
      enonce: 'Pourquoi un malade du sida contracte-t-il de nombreuses infections ?',
      format: { kind: 'choix', choix: ['Ses T4, trop peu nombreux, ne coordonnent plus les défenses', 'Le VIH cause lui-même la tuberculose', 'Il a trop d’anticorps', 'Ses globules rouges sont détruits'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'opportunistes', contexte: 'infections' } },
      indice: 'Quel est le rôle des T4 dans la réponse immunitaire ?',
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['opportunistes'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Ces maladies sont dues à d’autres microbes, non contrôlés.' },
        { si: { choix: 2 }, texte: 'Sa réponse est au contraire affaiblie.' },
        { si: { choix: 3 }, texte: 'Le VIH ne cible pas les globules rouges.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Plus assez de T4 pour coordonner.',
    },
    {
      id: 'q-transmission',
      accompagnement: { nouveauxCas: ['v-traitement', 'v-transmission'] },
      enonce: 'Classe chaque situation.',
      format: {
        kind: 'classement',
        elements: ['Partager une seringue', 'Serrer la main', 'Rapport sexuel non protégé', 'Piqûre de moustique'],
        categories: [{ id: 'risque', label: 'Peut transmettre le VIH' }, { id: 'sans', label: 'Ne transmet pas' }],
        attendu: ['risque', 'sans', 'risque', 'sans'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'transmission', contexte: 'situations' } },
      diagnostics: [{ si: { element: 1, categorie: 'risque' }, hypotheses: ['faux-modes'] }, { si: { element: 3, categorie: 'risque' }, hypotheses: ['faux-modes'] }],
      pourquoiFaux: [
        { si: { element: 1, categorie: 'risque' }, texte: 'La peau intacte ne laisse pas passer le virus.' },
        { si: { element: 3, categorie: 'risque' }, texte: 'Le moustique ne transmet pas le VIH.' },
        { si: { element: 0, categorie: 'sans' }, texte: 'Le sang d’une seringue partagée peut le transmettre.' },
        { si: { element: 2, categorie: 'sans' }, texte: 'C’est un mode de transmission majeur.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Sang et rapports non protégés : oui ; contacts quotidiens : non.',
    },
    {
      id: 'q-traitement',
      accompagnement: { nouveauxCas: ['v-cible', 'v-traitement'] },
      enonce: 'Les antirétroviraux :',
      format: { kind: 'choix', choix: ['contrôlent le virus sans le faire disparaître', 'guérissent définitivement du sida', 'sont un vaccin', 'sont inutiles'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'traitement', contexte: 'antiretroviraux' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Ils ne guérissent pas : le traitement est à vie.' },
        { si: { choix: 2 }, texte: 'Il n’existe pas encore de vaccin contre le VIH.' },
        { si: { choix: 3 }, texte: 'Ils permettent de vivre normalement.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Ils contrôlent sans guérir.',
    },

    // ─── Variantes ───
    {
      id: 'v-cible',
      accompagnement: { nouveauxCas: ['v-opportunistes', 'v-transmission'] },
      enonce: 'Une personne qui porte le VIH sans symptôme est dite :',
      format: { kind: 'choix', choix: ['séropositive', 'guérie', 'vaccinée', 'allergique'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'cible', contexte: 'seropositif' } },
      retourJuste: 'Oui.',
      retourFaux: 'Séropositive.',
    },
    {
      id: 'v-opportunistes',
      accompagnement: { nouveauxCas: ['v-transmission', 'v-traitement'] },
      enonce: 'Une maladie opportuniste est :',
      format: { kind: 'choix', choix: ['une infection qui profite de défenses affaiblies', 'une maladie due au VIH seul', 'une maladie génétique', 'une allergie'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'opportunistes', contexte: 'definition' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['opportunistes'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Infection profitant de défenses affaiblies.',
    },
    {
      id: 'v-transmission',
      accompagnement: { nouveauxCas: ['v-traitement', 'v-cible'] },
      enonce: 'Lequel de ces moyens protège du VIH lors des rapports sexuels ?',
      format: { kind: 'choix', choix: ['Le préservatif', 'Un antibiotique', 'Une douche', 'Un vaccin contre la grippe'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'transmission', contexte: 'protection' } },
      retourJuste: 'Oui.',
      retourFaux: 'Le préservatif.',
    },
    {
      id: 'v-traitement',
      accompagnement: { nouveauxCas: ['v-cible', 'v-opportunistes'] },
      enonce: 'Pourquoi le dépistage est-il important ?',
      format: { kind: 'choix', choix: ['Pour se traiter tôt et protéger ses partenaires', 'Pour guérir immédiatement', 'Pour attraper le virus', 'Il n’a aucun intérêt'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'traitement', contexte: 'depistage' } },
      retourJuste: 'Oui.',
      retourFaux: 'Traitement précoce et protection des autres.',
    },

    // ─── Transferts ───
    {
      id: 't-opportunistes',
      enonce: 'Chez un patient, le taux de T4 passe de 900 à 150 par mm³ de sang en quelques années ; il développe une tuberculose. Quelle est la relation ?',
      format: { kind: 'choix', choix: ['La chute des T4 empêche de contrôler le bacille de la tuberculose', 'La tuberculose a détruit les T4', 'Les deux sont sans lien', 'Les T4 causent la tuberculose'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'opportunistes', contexte: 'taux-t4' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['opportunistes'] }, { si: { choix: 2 }, hypotheses: ['opportunistes'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Moins de T4 : maladie opportuniste.',
    },
    {
      id: 't-transmission',
      enonce: 'Des parents refusent que leur enfant partage la cantine avec un élève séropositif. Qu’en dit la science ?',
      format: { kind: 'choix', choix: ['Aucun risque : le VIH ne se transmet pas en partageant un repas', 'Ils ont raison, la salive transmet le VIH', 'Le risque est le même qu’un rapport non protégé', 'Il faut isoler l’élève'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'transmission', contexte: 'cantine' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['faux-modes'] }, { si: { choix: 3 }, hypotheses: ['faux-modes'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Le repas partagé ne transmet pas le VIH.',
    },

    // ─── Sondes ───
    {
      id: 's-opportunistes',
      enonce: 'Les maladies opportunistes du sida sont dues :',
      format: { kind: 'choix', choix: ['à d’autres microbes non contrôlés', 'au VIH lui-même'], bonne: 0 },
      sonde: { hypothese: 'opportunistes', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'À d’autres microbes.',
    },
    {
      id: 's-transmission',
      enonce: 'Serrer la main d’une personne séropositive :',
      format: { kind: 'choix', choix: ['ne transmet pas le VIH', 'peut transmettre le VIH'], bonne: 0 },
      sonde: { hypothese: 'faux-modes', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Ne transmet pas.',
    },

    // ─── Appui ───
    {
      id: 'r-role',
      appui: 'raisonnement',
      enonce: 'Que font les T4 dans une réponse immunitaire ?',
      format: { kind: 'choix', choix: ['Ils activent les lymphocytes B et T8', 'Ils transportent le dioxygène'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['opportunistes'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Ce sont les globules rouges.' }],
      retourJuste: 'Exact : ils coordonnent.',
      retourFaux: 'Ils activent les autres lymphocytes.',
    },
    {
      id: 'g-consequence',
      appui: 'guidage',
      enonce: 'Sans T4, les autres lymphocytes sont-ils bien activés contre les microbes ?',
      format: { kind: 'choix', choix: ['Non', 'Oui'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['opportunistes'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Les T4 sont nécessaires à leur activation.' }],
      retourJuste: 'Exact : d’où les maladies opportunistes.',
      retourFaux: 'Non.',
    },
  ],
};
