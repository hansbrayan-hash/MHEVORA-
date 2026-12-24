import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Acides α-aminés, sous-chapitre « liaison peptidique et synthèse d'un dipeptide ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : le groupe amide (acides carboxyliques) et la formule des acides α-aminés.
 */

export const SEANCE_CHIMIE_AA_PEPTIDE: Seance = {
  id: 'seance-chimie-aa-peptide',
  titre: 'Liaison peptidique et dipeptides',
  subjectId: 'chimie',
  objectif: 'Former la liaison peptidique –CO–NH– entre le COOH d’un acide aminé et le NH₂ d’un autre (avec élimination d’eau), écrire un dipeptide et expliquer pourquoi il faut bloquer et activer des groupes pour obtenir un seul dipeptide.',
  objectifs: [
    'Reconnaître la liaison peptidique –CO–NH–.',
    'Écrire la formation d’un dipeptide.',
    'Dénombrer les dipeptides possibles à partir de deux acides aminés.',
    'Expliquer le blocage et l’activation des groupes.',
  ],
  chapterId: 'acides-amines',
  notions: ['acides-amines'],
  competencyId: 'chimie.amines.peptide',
  sousChapitre: 'chimie/acides-amines/liaison-peptidique-synthese-dipeptide',
  review: 'pending',
  variantes: {
    'q-liaison': ['v-liaison'],
    'q-dipeptide': ['v-dipeptide'],
    'q-nombre': ['v-nombre'],
    'q-blocage': ['v-blocage'],
  },
  limite: 'Les groupes protecteurs ne sont pas nommés ; on retient le principe blocage/activation.',

  deroule: [
    { kind: 'explication', id: 'e-liaison' },
    { kind: 'question', id: 'q-liaison' },
    { kind: 'question', id: 'q-dipeptide' },
    { kind: 'explication', id: 'e-synthese-selective' },
    { kind: 'question', id: 'q-nombre' },
    { kind: 'question', id: 'q-blocage' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-liaison',
      titre: 'La liaison peptidique',
      approches: [
        {
          titre: 'Un amide entre deux acides aminés',
          texte: 'Tu connais le groupe amide –CO–NH–. Quand le groupe –COOH d’un acide aminé réagit avec le groupe –NH₂ d’un AUTRE acide aminé, une molécule d’EAU est éliminée et il se forme une liaison amide, appelée ici LIAISON PEPTIDIQUE –CO–NH–.\n\nDeux acides aminés liés forment un DIPEPTIDE.\nGlycine (COOH) + alanine (NH₂) :\nH₂N–CH₂–CO–NH–CH(CH₃)–COOH + H₂O\nC’est Gly-Ala : on écrit d’abord celui dont le NH₂ reste libre.',
        },
        {
          titre: 'Plus simplement',
          texte: 'COOH de l’un + NH₂ de l’autre → –CO–NH– + H₂O.\nLe dipeptide garde un NH₂ libre à un bout et un COOH libre à l’autre.',
        },
      ],
      exemple: { enonce: 'Ala-Gly.', etapes: ['L’alanine apporte son COOH, la glycine son NH₂.', 'H₂N–CH(CH₃)–CO–NH–CH₂–COOH.'] },
    },
    {
      id: 'e-synthese-selective',
      titre: 'Obtenir un seul dipeptide',
      approches: [
        {
          titre: 'Quatre dipeptides possibles',
          texte: 'Tu sais former une liaison peptidique. Si l’on mélange simplement glycine et alanine, chacune peut réagir avec elle-même ou avec l’autre, dans les deux sens. On obtient QUATRE dipeptides : Gly-Gly, Ala-Ala, Gly-Ala, Ala-Gly.\n\nPour obtenir uniquement Gly-Ala :\n1. BLOQUER le NH₂ de la glycine et le COOH de l’alanine ;\n2. ACTIVER le COOH de la glycine (par exemple en chlorure d’acyle) ;\n3. faire réagir, puis DÉBLOQUER les groupes.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On ne laisse libres que les deux groupes qui doivent se lier.\nAvec n acides aminés différents, n² dipeptides sont possibles sans précaution.',
        },
      ],
      exemple: { enonce: 'Ala-Gly voulu.', etapes: ['Bloquer NH₂ de Ala et COOH de Gly.', 'Activer COOH de Ala.', 'Réagir puis débloquer.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Liaison peptidique : –CO–NH–, entre COOH d’un acide aminé et NH₂ d’un autre, avec élimination de H₂O.\nSans précaution : 4 dipeptides avec 2 acides aminés.\nSynthèse sélective : bloquer, activer, réagir, débloquer.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Dans « Gly-Ala », Gly est à gauche avec son NH₂ libre.',
        },
      ],
      exemple: { enonce: 'Gly-Gly.', etapes: ['H₂N–CH₂–CO–NH–CH₂–COOH.'] },
    },
    {
      id: 'x-nombre',
      titre: 'Quatre combinaisons',
      approches: [
        {
          titre: 'Chacun avec chacun, dans les deux sens',
          texte: 'Avec deux acides aminés A et B, le premier (NH₂ libre) peut être A ou B, et le second (COOH libre) peut aussi être A ou B : 2 × 2 = 4 dipeptides (A-A, A-B, B-A, B-B). A-B et B-A sont différents : ils n’ont pas le même acide aminé à l’extrémité NH₂.',
        },
        {
          titre: 'Repère',
          texte: 'Gly-Ala ≠ Ala-Gly.',
        },
      ],
      exemple: { enonce: 'Glycine et valine.', etapes: ['Gly-Gly, Val-Val, Gly-Val, Val-Gly : 4.'] },
    },
    {
      id: 'x-blocage',
      titre: 'Quels groupes bloquer ?',
      approches: [
        {
          titre: 'Laisser libres ceux qui doivent se lier',
          texte: 'Pour Gly-Ala, le COOH de Gly doit se lier au NH₂ de Ala. On bloque donc les deux AUTRES groupes : le NH₂ de Gly et le COOH de Ala. Bloquer le COOH de Gly empêcherait justement la liaison voulue.',
        },
        {
          titre: 'Repère',
          texte: 'On bloque ce qui ne doit PAS réagir.',
        },
      ],
      exemple: { enonce: 'Ala-Gly.', etapes: ['Bloquer NH₂ de Ala et COOH de Gly.'] },
    },
  ],

  hypotheses: [
    { id: 'un-dipeptide', erreurId: 'chimie.acides-amines.un-seul-dipeptide', libelle: 'tu as peut-être oublié qu’un mélange de deux acides aminés donne quatre dipeptides', sondes: ['s-nombre'], explication: 'x-nombre', transferts: ['t-nombre'] },
    { id: 'blocage-faux', erreurId: 'chimie.acides-amines.mauvais-groupes-bloques', libelle: 'tu as peut-être bloqué les groupes qui doivent justement réagir', sondes: ['s-blocage'], explication: 'x-blocage', transferts: ['t-blocage'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-liaison',
      accompagnement: { nouveauxCas: ['v-dipeptide', 'v-liaison'] },
      enonce: 'La liaison peptidique s’écrit :',
      format: { kind: 'choix', choix: ['–CO–NH–', '–COO–', '–NH–NH–', '–CO–O–CO–'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'liaison-peptidique', contexte: 'formule' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: '–COO– est une liaison ester.' },
        { si: { choix: 2 }, texte: 'La liaison relie un C=O et un N.' },
        { si: { choix: 3 }, texte: '–CO–O–CO– est un anhydride.' },
      ],
      retourJuste: 'Oui : une liaison amide.',
      retourFaux: 'Liaison peptidique : –CO–NH–.',
    },
    {
      id: 'q-dipeptide',
      accompagnement: { nouveauxCas: ['v-nombre', 'v-dipeptide'] },
      enonce: 'Quel est le dipeptide Gly-Ala (la glycine apporte son COOH, l’alanine son NH₂) ?',
      format: { kind: 'choix', choix: ['H₂N–CH₂–CO–NH–CH(CH₃)–COOH', 'H₂N–CH(CH₃)–CO–NH–CH₂–COOH', 'H₂N–CH₂–COO–CH(CH₃)–NH₂', 'H₂N–CH₂–CH(CH₃)–COOH'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'ecrire-dipeptide', contexte: 'gly-ala' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'C’est Ala-Gly : l’alanine a apporté son COOH.' },
        { si: { choix: 2 }, texte: '–COO– est un ester, pas une liaison peptidique.' },
        { si: { choix: 3 }, texte: 'Il manque la liaison –CO–NH– entre les deux acides aminés.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'NH₂ libre côté glycine, COOH libre côté alanine : H₂N–CH₂–CO–NH–CH(CH₃)–COOH.',
    },
    {
      id: 'q-nombre',
      accompagnement: { raisonnement: 'r-nombre', guidage: ['g-lister'], nouveauxCas: ['v-blocage', 'v-nombre'] },
      enonce: 'On chauffe un mélange de glycine et d’alanine sans précaution. Combien de dipeptides différents peut-on obtenir ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'denombrer', contexte: 'gly-ala' } },
      indice: 'Gly-Ala et Ala-Gly sont différents.',
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['un-dipeptide'] }, { si: { valeur: '2' }, hypotheses: ['un-dipeptide'] }],
      pourquoiFaux: [
        { si: { valeur: '1' }, texte: 'Chaque acide aminé peut aussi réagir avec lui-même, et dans les deux sens : 4.' },
        { si: { valeur: '2' }, texte: 'N’oublie pas Gly-Gly et Ala-Ala : 4 au total.' },
        { si: { valeur: '3' }, texte: 'Gly-Ala et Ala-Gly comptent séparément : 4.' },
      ],
      retourJuste: 'Oui : Gly-Gly, Ala-Ala, Gly-Ala, Ala-Gly.',
      retourFaux: '2 × 2 = 4 dipeptides.',
    },
    {
      id: 'q-blocage',
      accompagnement: { nouveauxCas: ['v-liaison', 'v-blocage'] },
      enonce: 'Pour obtenir uniquement Gly-Ala, quels groupes faut-il bloquer ?',
      format: { kind: 'choix', choix: ['Le NH₂ de la glycine et le COOH de l’alanine', 'Le COOH de la glycine et le NH₂ de l’alanine', 'Les deux COOH', 'Aucun'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'blocage', contexte: 'gly-ala' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['blocage-faux'] }, { si: { choix: 3 }, hypotheses: ['un-dipeptide'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Ce sont justement les groupes qui doivent se lier : il faut les laisser libres.' },
        { si: { choix: 2 }, texte: 'Le COOH de la glycine doit rester libre pour former la liaison.' },
        { si: { choix: 3 }, texte: 'Sans blocage, on obtient quatre dipeptides.' },
      ],
      retourJuste: 'Oui : on bloque ce qui ne doit pas réagir.',
      retourFaux: 'Bloquer NH₂ de Gly et COOH de Ala ; laisser libres COOH de Gly et NH₂ de Ala.',
    },

    // ─── Variantes ───
    {
      id: 'v-liaison',
      accompagnement: { nouveauxCas: ['v-dipeptide', 'v-nombre'] },
      enonce: 'Lors de la formation d’une liaison peptidique, quelle petite molécule est éliminée ?',
      format: { kind: 'choix', choix: ['H₂O', 'HCl', 'CO₂', 'NH₃'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'liaison-peptidique', contexte: 'eau' } },
      retourJuste: 'Oui.',
      retourFaux: 'OH du COOH + H du NH₂ = H₂O.',
    },
    {
      id: 'v-dipeptide',
      accompagnement: { nouveauxCas: ['v-nombre', 'v-blocage'] },
      enonce: 'Dans le dipeptide H₂N–CH(CH₃)–CO–NH–CH₂–COOH, quel acide aminé a son NH₂ libre ?',
      format: { kind: 'choix', choix: ['L’alanine', 'La glycine', 'Aucun', 'Les deux'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'ecrire-dipeptide', contexte: 'ala-gly' } },
      retourJuste: 'Oui : c’est Ala-Gly.',
      retourFaux: 'Le NH₂ libre est sur le CH(CH₃) : alanine.',
    },
    {
      id: 'v-nombre',
      accompagnement: { nouveauxCas: ['v-blocage', 't-nombre'] },
      enonce: 'Combien de dipeptides peut-on former, sans précaution, à partir d’un mélange de glycine et de valine ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'denombrer', contexte: 'gly-val' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['un-dipeptide'] }, { si: { valeur: '2' }, hypotheses: ['un-dipeptide'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Gly-Gly, Val-Val, Gly-Val, Val-Gly : 4.',
    },
    {
      id: 'v-blocage',
      accompagnement: { nouveauxCas: ['v-liaison', 'v-dipeptide'] },
      enonce: 'Pour obtenir Ala-Gly, quel groupe faut-il activer ?',
      format: { kind: 'choix', choix: ['Le COOH de l’alanine', 'Le COOH de la glycine', 'Le NH₂ de l’alanine', 'Le NH₂ de la glycine'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'blocage', contexte: 'activation' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['blocage-faux'] }],
      retourJuste: 'Oui.',
      retourFaux: 'L’alanine apporte son COOH : c’est lui qu’on active.',
    },

    // ─── Transferts ───
    {
      id: 't-nombre',
      enonce: 'Un étudiant chauffe un mélange d’alanine et de leucine pour obtenir Ala-Leu. Il obtient un mélange difficile à séparer. Combien de dipeptides y a-t-il, au maximum ?',
      format: { kind: 'nombre', attendu: '4' },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'denombrer', contexte: 'etudiant' } },
      diagnostics: [{ si: { valeur: '1' }, hypotheses: ['un-dipeptide'] }, { si: { valeur: '2' }, hypotheses: ['un-dipeptide'] }],
      retourJuste: 'Oui : d’où l’intérêt du blocage.',
      retourFaux: '4 : Ala-Ala, Leu-Leu, Ala-Leu, Leu-Ala.',
    },
    {
      id: 't-blocage',
      enonce: 'L’aspartame est un dipeptide Asp-Phe. Pour le synthétiser, on doit laisser libre :',
      format: { kind: 'choix', choix: ['le COOH de Asp et le NH₂ de Phe', 'le NH₂ de Asp et le COOH de Phe', 'les deux NH₂', 'les deux COOH'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'blocage', contexte: 'aspartame' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['blocage-faux'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Asp-Phe : COOH de Asp + NH₂ de Phe.',
    },

    // ─── Sondes ───
    {
      id: 's-nombre',
      enonce: 'Un mélange de deux acides aminés différents peut donner :',
      format: { kind: 'choix', choix: ['4 dipeptides', '1 seul dipeptide'], bonne: 0 },
      sonde: { hypothese: 'un-dipeptide', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '4 dipeptides.',
    },
    {
      id: 's-blocage',
      enonce: 'Dans une synthèse sélective, on bloque les groupes qui :',
      format: { kind: 'choix', choix: ['ne doivent pas réagir', 'doivent réagir'], bonne: 0 },
      sonde: { hypothese: 'blocage-faux', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Ne doivent pas réagir.',
    },

    // ─── Appui ───
    {
      id: 'r-nombre',
      appui: 'raisonnement',
      enonce: 'Gly-Ala et Ala-Gly sont-ils le même dipeptide ?',
      format: { kind: 'choix', choix: ['Non, ils sont différents', 'Oui, c’est le même'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['un-dipeptide'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'L’acide aminé à l’extrémité NH₂ n’est pas le même : ce sont deux molécules différentes.' }],
      retourJuste: 'Exact.',
      retourFaux: 'Ils sont différents.',
    },
    {
      id: 'g-lister',
      appui: 'guidage',
      enonce: 'On a Gly-Ala et Ala-Gly. Chaque acide aminé peut aussi réagir avec lui-même. Combien de dipeptides en tout ?',
      format: { kind: 'nombre', attendu: '4' },
      diagnostics: [{ si: { valeur: '2' }, hypotheses: ['un-dipeptide'] }],
      pourquoiFaux: [{ si: { valeur: '2' }, texte: 'Ajoute Gly-Gly et Ala-Ala : 4.' }],
      retourJuste: 'Exact.',
      retourFaux: '2 + Gly-Gly + Ala-Ala = 4.',
    },
  ],
};
