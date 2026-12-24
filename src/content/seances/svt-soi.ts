import type { Seance } from '@/tutor/types';

/**
 * SÉANCE SVTEEHB — Immunologie, sous-chapitre « soi et non-soi ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : la membrane de la cellule porte des protéines (échanges cellulaires) ; les groupes sanguins.
 */

export const SEANCE_SVT_SOI: Seance = {
  id: 'seance-svt-soi',
  titre: 'Soi et non-soi',
  subjectId: 'svt',
  objectif: 'Définir le soi (marqueurs du CMH/HLA tolérés) et le non-soi (microbes, greffons, soi modifié), définir un antigène, et expliquer le rejet de greffe et la compatibilité des donneurs.',
  objectifs: [
    'Définir le soi et ses marqueurs HLA.',
    'Reconnaître le non-soi.',
    'Définir un antigène.',
    'Expliquer le rejet de greffe.',
  ],
  chapterId: 'immunologie',
  notions: ['immunite'],
  competencyId: 'svt.immunite.reponse',
  sousChapitre: 'svt/immunologie/soi-non-soi',
  review: 'pending',
  variantes: {
    'q-soi': ['v-soi'],
    'q-nonsoi': ['v-nonsoi'],
    'q-antigene': ['v-antigene'],
    'q-greffe': ['v-greffe'],
  },
  limite: 'Notions générales ; la génétique du système HLA n’est pas détaillée.',

  deroule: [
    { kind: 'explication', id: 'e-soi' },
    { kind: 'question', id: 'q-soi' },
    { kind: 'question', id: 'q-nonsoi' },
    { kind: 'explication', id: 'e-antigene' },
    { kind: 'question', id: 'q-antigene' },
    { kind: 'question', id: 'q-greffe' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-soi',
      titre: 'La carte d’identité des cellules',
      approches: [
        {
          titre: 'Soi et non-soi',
          texte: 'Tu sais que la membrane des cellules porte des protéines. Certaines sont propres à chaque individu : ce sont les marqueurs du CMH (complexe majeur d’histocompatibilité), appelés HLA chez l’humain. L’ensemble des molécules propres à un individu forme le SOI : son système immunitaire le TOLÈRE.\n\nLe NON-SOI est tout ce qui est reconnu comme étranger : microbes, cellules greffées d’une autre personne, et aussi le SOI MODIFIÉ (cellule cancéreuse, cellule infectée par un virus).',
        },
        {
          titre: 'Plus simplement',
          texte: 'Les HLA sont une carte d’identité : sans la bonne carte, la cellule est traitée en étrangère.',
        },
      ],
      exemple: { enonce: 'Une cellule de ton foie.', etapes: ['Porte tes HLA.', 'Soi : tolérée.'] },
    },
    {
      id: 'e-antigene',
      titre: 'Antigène et greffe',
      approches: [
        {
          titre: 'Ce qui déclenche la réponse',
          texte: 'Tu sais distinguer soi et non-soi. Un ANTIGÈNE est une molécule capable de déclencher une réponse immunitaire SPÉCIFIQUE (par exemple une protéine à la surface d’un microbe).\n\nLors d’une GREFFE, si les HLA du donneur sont différents de ceux du receveur, le greffon est reconnu comme non-soi : c’est le REJET. On choisit donc un donneur aux HLA les plus proches possibles (souvent un frère ou une sœur) et l’on donne des médicaments IMMUNOSUPPRESSEURS.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Plus les cartes d’identité se ressemblent, moins le greffon est rejeté.',
        },
      ],
      exemple: { enonce: 'Greffe de rein entre vrais jumeaux.', etapes: ['HLA identiques.', 'Pas de rejet.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Soi : molécules propres à l’individu, dont les marqueurs HLA ; toléré.\nNon-soi : microbes, greffons étrangers, soi modifié (cellule cancéreuse ou infectée).\nAntigène : molécule qui déclenche une réponse immunitaire spécifique.\nRejet de greffe : HLA différents ; donneur compatible et immunosuppresseurs.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Mêmes HLA que moi et non modifiée ? Soi. Sinon : non-soi.',
        },
      ],
      exemple: { enonce: 'Cellule tumorale du patient.', etapes: ['Soi modifié : non-soi.'] },
    },
    {
      id: 'x-soi-modifie',
      titre: 'Le soi modifié est du non-soi',
      approches: [
        {
          titre: 'Venir de soi ne suffit pas',
          texte: 'Une cellule cancéreuse ou une cellule infectée par un virus provient bien de l’organisme, mais ses molécules de surface sont MODIFIÉES. Le système immunitaire la reconnaît comme anormale : c’est du non-soi, qu’il doit détruire.',
        },
        {
          titre: 'Repère',
          texte: 'Soi modifié = non-soi.',
        },
      ],
      exemple: { enonce: 'Cellule infectée par un virus.', etapes: ['Détruite par les lymphocytes.'] },
    },
    {
      id: 'x-greffe',
      titre: 'Pourquoi un greffon est rejeté',
      approches: [
        {
          titre: 'Les HLA décident',
          texte: 'Le rejet n’est pas lié au groupe d’âge ni à la taille de l’organe : il vient de la DIFFÉRENCE de marqueurs HLA entre donneur et receveur. Plus ils diffèrent, plus le greffon est reconnu comme non-soi. Seuls de vrais jumeaux ont des HLA identiques.',
        },
        {
          titre: 'Repère',
          texte: 'HLA proches : greffe tolérée ; HLA différents : rejet.',
        },
      ],
      exemple: { enonce: 'Donneur inconnu, HLA très différents.', etapes: ['Rejet probable sans traitement.'] },
    },
  ],

  hypotheses: [
    { id: 'soi-modifie', erreurId: 'svt.immunite.soi-modifie', libelle: 'tu penses peut-être qu’une cellule issue de l’organisme reste du soi même quand elle est modifiée (cancéreuse ou infectée)', sondes: ['s-nonsoi'], explication: 'x-soi-modifie', transferts: ['t-nonsoi'] },
    { id: 'rejet-hla', erreurId: 'svt.immunite.rejet-greffe', libelle: 'tu ne relies peut-être pas le rejet de greffe à la différence des marqueurs HLA', sondes: ['s-greffe'], explication: 'x-greffe', transferts: ['t-greffe'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-soi',
      accompagnement: { nouveauxCas: ['v-nonsoi', 'v-soi'] },
      enonce: 'Le soi d’un individu est caractérisé notamment par :',
      format: { kind: 'choix', choix: ['les marqueurs HLA de ses cellules', 'les microbes qu’il héberge', 'ses anticorps seulement', 'sa taille'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'soi', contexte: 'definition' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Les microbes sont du non-soi.' },
        { si: { choix: 2 }, texte: 'Les anticorps sont produits contre le non-soi.' },
        { si: { choix: 3 }, texte: 'Le soi est moléculaire.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Les marqueurs HLA.',
    },
    {
      id: 'q-nonsoi',
      accompagnement: { raisonnement: 'r-modifie', guidage: ['g-reconnu'], nouveauxCas: ['v-antigene', 'v-nonsoi'] },
      enonce: 'Classe chaque élément.',
      format: {
        kind: 'classement',
        elements: ['Globule rouge de l’individu', 'Bactérie', 'Cellule cancéreuse de l’individu', 'Rein greffé d’un donneur inconnu'],
        categories: [{ id: 'soi', label: 'Soi' }, { id: 'nonsoi', label: 'Non-soi' }],
        attendu: ['soi', 'nonsoi', 'nonsoi', 'nonsoi'],
      },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'non-soi', contexte: 'classer' } },
      indice: 'Une cellule cancéreuse a des molécules de surface modifiées.',
      diagnostics: [{ si: { element: 2, categorie: 'soi' }, hypotheses: ['soi-modifie'] }, { si: { element: 3, categorie: 'soi' }, hypotheses: ['rejet-hla'] }],
      pourquoiFaux: [
        { si: { element: 2, categorie: 'soi' }, texte: 'Le soi modifié est reconnu comme non-soi.' },
        { si: { element: 3, categorie: 'soi' }, texte: 'Ses HLA sont différents : non-soi.' },
        { si: { element: 0, categorie: 'nonsoi' }, texte: 'Ses propres cellules saines sont tolérées.' },
        { si: { element: 1, categorie: 'soi' }, texte: 'Un microbe est étranger.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Seul le globule rouge de l’individu est du soi.',
    },
    {
      id: 'q-antigene',
      accompagnement: { nouveauxCas: ['v-greffe', 'v-antigene'] },
      enonce: 'Un antigène est :',
      format: { kind: 'choix', choix: ['une molécule qui déclenche une réponse immunitaire spécifique', 'une cellule immunitaire', 'un médicament', 'un marqueur toléré du soi'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'antigene', contexte: 'definition' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Les cellules immunitaires réagissent à l’antigène.' },
        { si: { choix: 2 }, texte: 'Ce n’est pas un médicament.' },
        { si: { choix: 3 }, texte: 'Le soi est toléré : il ne déclenche pas de réponse.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Une molécule qui déclenche une réponse spécifique.',
    },
    {
      id: 'q-greffe',
      accompagnement: { nouveauxCas: ['v-soi', 'v-greffe'] },
      enonce: 'Pour une greffe de moelle osseuse, quel donneur a le moins de risque de rejet ?',
      format: { kind: 'choix', choix: ['Un vrai jumeau', 'Un ami du même âge', 'Un donneur inconnu', 'Un cousin éloigné'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'greffe', contexte: 'donneur' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['rejet-hla'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'L’âge ne compte pas : ce sont les HLA.' },
        { si: { choix: 2 }, texte: 'HLA probablement très différents.' },
        { si: { choix: 3 }, texte: 'Moins proche qu’un jumeau.' },
      ],
      retourJuste: 'Oui : HLA identiques.',
      retourFaux: 'Un vrai jumeau : mêmes HLA.',
    },

    // ─── Variantes ───
    {
      id: 'v-soi',
      accompagnement: { nouveauxCas: ['v-nonsoi', 'v-antigene'] },
      enonce: 'Chez l’humain, le CMH est appelé :',
      format: { kind: 'choix', choix: ['HLA', 'ADN', 'ATP', 'VIH'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'soi', contexte: 'nom' } },
      retourJuste: 'Oui.',
      retourFaux: 'HLA.',
    },
    {
      id: 'v-nonsoi',
      accompagnement: { nouveauxCas: ['v-antigene', 'v-greffe'] },
      enonce: 'Une cellule de l’individu infectée par un virus est :',
      format: { kind: 'choix', choix: ['du non-soi (soi modifié)', 'du soi, toujours toléré', 'un anticorps', 'un antigène libre'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'non-soi', contexte: 'infectee' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['soi-modifie'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Soi modifié : non-soi.',
    },
    {
      id: 'v-antigene',
      accompagnement: { nouveauxCas: ['v-greffe', 'v-soi'] },
      enonce: 'Une protéine de l’enveloppe d’un virus, qui déclenche la production d’anticorps, est :',
      format: { kind: 'choix', choix: ['un antigène', 'un anticorps', 'un marqueur HLA', 'un lymphocyte'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'antigene', contexte: 'virus' } },
      retourJuste: 'Oui.',
      retourFaux: 'Un antigène.',
    },
    {
      id: 'v-greffe',
      accompagnement: { nouveauxCas: ['v-soi', 'v-nonsoi'] },
      enonce: 'Pourquoi un greffé prend-il des immunosuppresseurs ?',
      format: { kind: 'choix', choix: ['Pour freiner le rejet du greffon', 'Pour tuer les microbes', 'Pour fabriquer des HLA', 'Pour grossir'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'greffe', contexte: 'medicaments' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['rejet-hla'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Freiner le rejet.',
    },

    // ─── Transferts ───
    {
      id: 't-nonsoi',
      enonce: 'Des lymphocytes d’un patient détruisent certaines de ses propres cellules du foie. On découvre qu’elles sont infectées par le virus de l’hépatite. Cette réaction est-elle normale ?',
      format: { kind: 'choix', choix: ['Oui : ces cellules modifiées sont du non-soi', 'Non : c’est une maladie auto-immune', 'Non : le soi est toujours toléré', 'Oui : le foie est un organe étranger'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'non-soi', contexte: 'hepatite' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['soi-modifie'] }, { si: { choix: 2 }, hypotheses: ['soi-modifie'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Soi modifié : non-soi.',
    },
    {
      id: 't-greffe',
      enonce: 'Un frère et un ami proposent leur rein à un malade. Les analyses montrent que les HLA du frère sont très proches de ceux du malade. Qui choisir ?',
      format: { kind: 'choix', choix: ['Le frère : HLA proches, moins de rejet', 'L’ami : il est plus jeune', 'Les deux sont équivalents', 'Aucun'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'greffe', contexte: 'frere-ami' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['rejet-hla'] }, { si: { choix: 2 }, hypotheses: ['rejet-hla'] }],
      retourJuste: 'Oui.',
      retourFaux: 'HLA proches : le frère.',
    },

    // ─── Sondes ───
    {
      id: 's-nonsoi',
      enonce: 'Une cellule cancéreuse du patient est :',
      format: { kind: 'choix', choix: ['du non-soi', 'du soi'], bonne: 0 },
      sonde: { hypothese: 'soi-modifie', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Du non-soi.',
    },
    {
      id: 's-greffe',
      enonce: 'Le rejet d’une greffe dépend surtout :',
      format: { kind: 'choix', choix: ['de la différence de HLA', 'de l’âge du donneur'], bonne: 0 },
      sonde: { hypothese: 'rejet-hla', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'De la différence de HLA.',
    },

    // ─── Appui ───
    {
      id: 'r-modifie',
      appui: 'raisonnement',
      enonce: 'Les molécules de surface d’une cellule cancéreuse sont-elles normales ?',
      format: { kind: 'choix', choix: ['Non, elles sont modifiées', 'Oui'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['soi-modifie'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Le cancer modifie la cellule, y compris sa surface.' }],
      retourJuste: 'Exact.',
      retourFaux: 'Elles sont modifiées.',
    },
    {
      id: 'g-reconnu',
      appui: 'guidage',
      enonce: 'Une cellule à la surface modifiée est reconnue comme :',
      format: { kind: 'choix', choix: ['non-soi', 'soi'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['soi-modifie'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'Seul le soi intact est toléré.' }],
      retourJuste: 'Exact.',
      retourFaux: 'Non-soi.',
    },
  ],
};
