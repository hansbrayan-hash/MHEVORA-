import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Couples acide-base, sous-chapitre « solutions tampons ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : pH = pKa quand [A⁻] = [AH] (séance « Ka et pKa »).
 */

export const SEANCE_CHIMIE_COUPLES_TAMPONS: Seance = {
  id: 'seance-chimie-couples-tampons',
  titre: 'Les solutions tampons',
  subjectId: 'chimie',
  objectif: 'Définir une solution tampon (pH presque constant malgré un ajout modéré d’acide, de base ou une dilution), la préparer en mélangeant un acide faible et sa base conjuguée en quantités voisines (pH ≈ pKa) et choisir le couple adapté à un pH visé.',
  objectifs: [
    'Énoncer les propriétés d’une solution tampon.',
    'Préparer un tampon à partir d’un couple acide faible / base conjuguée.',
    'Calculer le pH d’un tampon équimolaire.',
    'Choisir le couple adapté à un pH visé.',
  ],
  chapterId: 'couples-acide-base',
  notions: ['acide-faible'],
  competencyId: 'chimie.couples.pka',
  sousChapitre: 'chimie/couples-acide-base/solutions-tampons',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-preparer': ['v-preparer'],
    'q-ph': ['v-ph'],
    'q-choisir': ['v-choisir'],
  },
  limite: 'Le pouvoir tampon n’est pas calculé ; on retient le principe et le choix du couple.',

  deroule: [
    { kind: 'explication', id: 'e-tampon' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'question', id: 'q-preparer' },
    { kind: 'explication', id: 'e-choix' },
    { kind: 'question', id: 'q-ph' },
    { kind: 'question', id: 'q-choisir' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-tampon',
      titre: 'Un pH qui résiste',
      approches: [
        {
          titre: 'Définition',
          texte: 'Tu sais que pH = pKa quand [A⁻] = [AH]. Une SOLUTION TAMPON est une solution dont le pH varie PEU quand on ajoute une quantité modérée d’acide ou de base, ou quand on la dilue.\n\nOn la prépare en mélangeant un ACIDE FAIBLE et SA BASE CONJUGUÉE en quantités voisines. Exemple : acide éthanoïque + éthanoate de sodium.\n\nSi l’on ajoute un acide, la base A⁻ capte les H⁺ ; si l’on ajoute une base, l’acide AH les neutralise. Le rapport [A⁻]/[AH] change peu, donc le pH aussi.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Un tampon a deux « gardiens » : AH contre les bases, A⁻ contre les acides.\nUne solution d’acide fort seul ne tamponne pas.',
        },
      ],
      exemple: { enonce: '0,050 mol de CH₃COOH + 0,050 mol de CH₃COO⁻ dans 1 L.', etapes: ['[A⁻] = [AH].', 'pH = pKa = 4,8.'] },
    },
    {
      id: 'e-choix',
      titre: 'Choisir le bon couple',
      approches: [
        {
          titre: 'pKa proche du pH visé',
          texte: 'Tu sais qu’un tampon équimolaire a pH = pKa. Pour obtenir un tampon à un pH donné, on choisit un couple dont le pKa est le plus PROCHE de ce pH (à ±1 près au maximum).\n\nExemples :\n• pH 4,8 : CH₃COOH/CH₃COO⁻ (pKa 4,8) ;\n• pH 9 : NH₄⁺/NH₃ (pKa 9,2).\n\nLe sang est tamponné vers pH 7,4, notamment par le couple CO₂,H₂O/HCO₃⁻.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Je veux pH ≈ x : je prends un couple de pKa ≈ x, à quantités égales d’acide et de base.',
        },
      ],
      exemple: { enonce: 'Tampon pH 3,8.', etapes: ['Couple HCOOH/HCOO⁻ (pKa 3,8).', 'Quantités égales.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Tampon : pH presque constant malgré un ajout modéré d’acide, de base, ou une dilution.\nPréparation : acide faible + base conjuguée en quantités voisines ; pH ≈ pKa.\nChoix : pKa proche du pH visé.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Il faut les DEUX formes du MÊME couple.',
        },
      ],
      exemple: { enonce: 'NH₄Cl + NH₃ à quantités égales.', etapes: ['pH ≈ 9,2.'] },
    },
    {
      id: 'x-couple',
      titre: 'Les deux formes du même couple',
      approches: [
        {
          titre: 'AH et A⁻ ensemble',
          texte: 'Un tampon contient l’acide faible ET sa base conjuguée. Un acide fort seul, une base forte seule, ou un acide faible seul ne suffisent pas : il manque la forme qui neutralise les ajouts de l’autre type. Mélanger deux espèces de couples différents ne donne pas non plus un tampon simple.',
        },
        {
          titre: 'Repère',
          texte: 'CH₃COOH + CH₃COO⁻ : oui. HCl + NaCl : non.',
        },
      ],
      exemple: { enonce: 'Acide éthanoïque seul.', etapes: ['Pas de base conjuguée en quantité suffisante.', 'Pas un tampon.'] },
    },
    {
      id: 'x-choisir',
      titre: 'pKa ≈ pH visé',
      approches: [
        {
          titre: 'Le pKa fixe le pH du tampon',
          texte: 'Un tampon équimolaire a pH = pKa. Pour viser pH 9, il faut un couple de pKa voisin de 9 (NH₄⁺/NH₃, 9,2), pas un couple de pKa 4,8 : celui-ci donnerait un tampon vers 4,8. On ne choisit pas un couple « fort » ou « faible » au hasard : on compare son pKa au pH voulu.',
        },
        {
          titre: 'Repère',
          texte: 'Écart pKa − pH le plus petit possible.',
        },
      ],
      exemple: { enonce: 'Viser pH 7.', etapes: ['Couple H₂PO₄⁻/HPO₄²⁻ (pKa 7,2).'] },
    },
  ],

  hypotheses: [
    { id: 'pas-couple', erreurId: 'chimie.couples-acide-base.tampon-sans-couple', libelle: 'tu as peut-être oublié qu’un tampon contient l’acide faible ET sa base conjuguée', sondes: ['s-couple'], explication: 'x-couple', transferts: ['t-preparer'] },
    { id: 'mauvais-pka', erreurId: 'chimie.couples-acide-base.tampon-pka-eloigne', libelle: 'tu as peut-être choisi un couple dont le pKa est éloigné du pH visé', sondes: ['s-choisir'], explication: 'x-choisir', transferts: ['t-choisir'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-preparer', 'v-definition'] },
      enonce: 'Une solution tampon est une solution dont le pH :',
      format: { kind: 'choix', choix: ['varie peu lors d’un ajout modéré d’acide, de base ou d’une dilution', 'vaut toujours 7', 'ne change jamais, quel que soit l’ajout', 'varie beaucoup quand on la dilue'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-tampon', contexte: 'definition' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Un tampon peut avoir n’importe quel pH, proche du pKa de son couple.' },
        { si: { choix: 2 }, texte: 'Un ajout important finit par changer le pH : le tampon résiste à des ajouts modérés.' },
        { si: { choix: 3 }, texte: 'Au contraire, la dilution modifie peu son pH.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Tampon : pH presque constant pour des ajouts modérés.',
    },
    {
      id: 'q-preparer',
      accompagnement: { raisonnement: 'r-couple', guidage: ['g-formes'], nouveauxCas: ['v-ph', 'v-preparer'] },
      enonce: 'Quel mélange constitue une solution tampon ?',
      format: { kind: 'choix', choix: ['Acide éthanoïque + éthanoate de sodium', 'Acide chlorhydrique + chlorure de sodium', 'Acide éthanoïque seul', 'Soude + eau'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'preparer-tampon', contexte: 'quatre-melanges' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['pas-couple'] }, { si: { choix: 2 }, hypotheses: ['pas-couple'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'HCl est un acide fort et Cl⁻ n’est pas une base : ce n’est pas un couple acide faible / base conjuguée.' },
        { si: { choix: 2 }, texte: 'Il manque la base conjuguée CH₃COO⁻ en quantité voisine.' },
        { si: { choix: 3 }, texte: 'Une base forte diluée n’est pas un tampon.' },
      ],
      retourJuste: 'Oui : acide faible + base conjuguée.',
      retourFaux: 'Il faut un acide faible et sa base conjuguée : CH₃COOH + CH₃COO⁻.',
    },
    {
      id: 'q-ph',
      accompagnement: { nouveauxCas: ['v-choisir', 'v-ph'] },
      enonce: 'On mélange 0,10 mol de NH₄Cl et 0,10 mol de NH₃ dans 1 L d’eau (pKa NH₄⁺/NH₃ = 9,2). Quel est le pH (à 0,01 près) ?',
      format: { kind: 'nombre', attendu: '9.2', tolerance: 0.01 },
      evaluation: { niveau: 'application', situation: { capacite: 'ph-tampon', contexte: 'ammoniac' } },
      pourquoiFaux: [{ si: { valeur: '7' }, texte: 'Un tampon n’est pas forcément neutre : quantités égales → pH = pKa = 9,2.' }, { si: { valeur: '4.8' }, texte: '4,8 est le pKa de l’acide éthanoïque, pas de NH₄⁺/NH₃.' }],
      retourJuste: 'Oui : pH = pKa.',
      retourFaux: '[NH₃] = [NH₄⁺] : pH = pKa = 9,2.',
    },
    {
      id: 'q-choisir',
      accompagnement: { nouveauxCas: ['v-definition', 'v-choisir'] },
      enonce: 'On veut préparer un tampon de pH 9. Quel couple choisir ?',
      format: { kind: 'choix', choix: ['NH₄⁺/NH₃ (pKa 9,2)', 'CH₃COOH/CH₃COO⁻ (pKa 4,8)', 'HCOOH/HCOO⁻ (pKa 3,8)', 'H₃O⁺/H₂O (pKa 0)'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'choisir-couple', contexte: 'ph-9' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['mauvais-pka'] }, { si: { choix: 2 }, hypotheses: ['mauvais-pka'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Ce couple donnerait un tampon vers pH 4,8, loin de 9.' },
        { si: { choix: 2 }, texte: 'pKa 3,8 : tampon vers 3,8.' },
        { si: { choix: 3 }, texte: 'H₃O⁺ est un acide fort : pas de tampon avec ce couple.' },
      ],
      retourJuste: 'Oui : pKa le plus proche de 9.',
      retourFaux: 'On choisit le pKa le plus proche du pH visé : 9,2.',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-preparer', 'v-ph'] },
      enonce: 'On dilue 10 fois une solution tampon. Son pH :',
      format: { kind: 'choix', choix: ['varie très peu', 'augmente de 1', 'diminue de 1', 'devient 7'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'definition-tampon', contexte: 'dilution' } },
      retourJuste: 'Oui : le rapport [A⁻]/[AH] ne change pas.',
      retourFaux: 'Tampon : la dilution modifie très peu le pH.',
    },
    {
      id: 'v-preparer',
      accompagnement: { nouveauxCas: ['v-ph', 't-preparer'] },
      enonce: 'Pour préparer un tampon avec l’acide méthanoïque HCOOH, on lui ajoute :',
      format: { kind: 'choix', choix: ['du méthanoate de sodium (HCOO⁻ + Na⁺)', 'de l’acide chlorhydrique', 'du chlorure de sodium', 'de l’eau seulement'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'preparer-tampon', contexte: 'methanoique' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['pas-couple'] }, { si: { choix: 3 }, hypotheses: ['pas-couple'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Sa base conjuguée : HCOO⁻.',
    },
    {
      id: 'v-ph',
      accompagnement: { nouveauxCas: ['v-choisir', 'v-definition'] },
      enonce: 'On mélange 0,050 mol d’acide éthanoïque et 0,050 mol d’éthanoate de sodium (pKa 4,8). pH (à 0,01 près) ?',
      format: { kind: 'nombre', attendu: '4.8', tolerance: 0.01 },
      evaluation: { niveau: 'application', situation: { capacite: 'ph-tampon', contexte: 'ethanoique' } },
      retourJuste: 'Oui.',
      retourFaux: 'Quantités égales : pH = pKa = 4,8.',
    },
    {
      id: 'v-choisir',
      accompagnement: { nouveauxCas: ['v-definition', 'v-preparer'] },
      enonce: 'Pour un tampon de pH 4,5, le couple le plus adapté est :',
      format: { kind: 'choix', choix: ['CH₃COOH/CH₃COO⁻ (pKa 4,8)', 'NH₄⁺/NH₃ (pKa 9,2)', 'H₂O/HO⁻ (pKa 14)', 'HCO₃⁻/CO₃²⁻ (pKa 10,3)'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'choisir-couple', contexte: 'ph-4.5' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['mauvais-pka'] }],
      retourJuste: 'Oui.',
      retourFaux: 'pKa 4,8 est le plus proche de 4,5.',
    },

    // ─── Transferts ───
    {
      id: 't-preparer',
      enonce: 'Un technicien de laboratoire d’analyses veut une solution dont le pH ne bouge pas. Il propose « de l’acide chlorhydrique très dilué ». Est-ce un tampon ?',
      format: { kind: 'choix', choix: ['Non : il faut un acide faible et sa base conjuguée', 'Oui : un acide dilué ne bouge pas', 'Oui : HCl est un acide fort', 'Non : un tampon est toujours basique'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'preparer-tampon', contexte: 'laboratoire' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['pas-couple'] }, { si: { choix: 2 }, hypotheses: ['pas-couple'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Un acide fort seul ne tamponne pas.',
    },
    {
      id: 't-choisir',
      enonce: 'Le sang doit rester vers pH 7,4. Parmi ces couples, lequel peut jouer le rôle de tampon sanguin ?',
      format: { kind: 'choix', choix: ['CO₂,H₂O/HCO₃⁻ (pKa 6,4)', 'HCOOH/HCOO⁻ (pKa 3,8)', 'NH₄⁺/NH₃ (pKa 9,2)', 'H₃O⁺/H₂O (pKa 0)'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'choisir-couple', contexte: 'sang' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['mauvais-pka'] }, { si: { choix: 2 }, hypotheses: ['mauvais-pka'] }],
      retourJuste: 'Oui : pKa le plus proche de 7,4.',
      retourFaux: 'Le couple CO₂,H₂O/HCO₃⁻ (6,4) est le plus proche de 7,4.',
    },

    // ─── Sondes ───
    {
      id: 's-couple',
      enonce: 'Une solution tampon contient :',
      format: { kind: 'choix', choix: ['un acide faible et sa base conjuguée', 'un acide fort seul'], bonne: 0 },
      sonde: { hypothese: 'pas-couple', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Un acide faible et sa base conjuguée.',
    },
    {
      id: 's-choisir',
      enonce: 'Pour un tampon de pH visé, on choisit un couple dont le pKa est :',
      format: { kind: 'choix', choix: ['proche du pH visé', 'le plus petit possible'], bonne: 0 },
      sonde: { hypothese: 'mauvais-pka', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Proche du pH visé.',
    },

    // ─── Appui ───
    {
      id: 'r-couple',
      appui: 'raisonnement',
      enonce: 'Dans un tampon, quelle espèce neutralise un ajout d’acide ?',
      format: { kind: 'choix', choix: ['La base conjuguée A⁻', 'L’acide AH', 'L’eau', 'L’ion Na⁺'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['pas-couple'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’acide AH neutralise les bases ajoutées, pas les acides.' },
        { si: { choix: 2 }, texte: 'L’eau seule ne suffit pas : le pH changerait beaucoup.' },
        { si: { choix: 3 }, texte: 'Na⁺ est spectateur.' },
      ],
      retourJuste: 'Exact : il faut donc la base dans le mélange.',
      retourFaux: 'La base A⁻ capte les H⁺ ajoutés.',
    },
    {
      id: 'g-formes',
      appui: 'guidage',
      enonce: 'Le mélange « acide éthanoïque + éthanoate de sodium » contient-il les deux formes du couple CH₃COOH/CH₃COO⁻ ?',
      format: { kind: 'choix', choix: ['Oui', 'Non'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['pas-couple'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'L’éthanoate de sodium apporte CH₃COO⁻ ; l’acide apporte CH₃COOH.' }],
      retourJuste: 'Exact : c’est un tampon.',
      retourFaux: 'Oui : c’est un tampon.',
    },
  ],
};
