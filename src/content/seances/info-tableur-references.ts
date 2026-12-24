import type { Seance } from '@/tutor/types';

/**
 * SÉANCE INFORMATIQUE — Tableur, sous-chapitre « références relatives/absolues ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Ancien concept rappelé : le repérage d'une case dans un tableau (colonne, ligne), comme sur une grille de jeu.
 */

export const SEANCE_INFO_TABLEUR_REFERENCES: Seance = {
  id: 'seance-info-tableur-references',
  titre: 'Références relatives et absolues',
  subjectId: 'informatique',
  objectif: 'Repérer une cellule, écrire une formule qui commence par =, prévoir comment une référence relative, absolue ou mixte se transforme quand on recopie la formule, et choisir la bonne.',
  objectifs: [
    'Repérer une cellule par sa colonne et sa ligne.',
    'Prévoir la recopie d’une référence relative.',
    'Bloquer une cellule avec une référence absolue.',
    'Utiliser une référence mixte.',
  ],
  chapterId: 'tableur',
  notions: ['tableur'],
  competencyId: 'info.tableur.formule',
  sousChapitre: 'informatique/tableur/references-relatives-absolues',
  review: 'pending',
  variantes: {
    'q-recopie': ['v-recopie'],
    'q-absolue': ['v-absolue'],
    'q-tva': ['v-tva'],
    'q-mixte': ['v-mixte'],
  },
  limite: 'Recopie vers le bas ou vers la droite ; les références à d’autres feuilles ne sont pas traitées.',

  deroule: [
    { kind: 'explication', id: 'e-relative' },
    { kind: 'question', id: 'q-recopie' },
    { kind: 'question', id: 'q-absolue' },
    { kind: 'explication', id: 'e-choisir' },
    { kind: 'question', id: 'q-tva' },
    { kind: 'question', id: 'q-mixte' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-relative',
      titre: 'Une référence qui bouge, une qui reste',
      approches: [
        {
          titre: 'Relative et absolue',
          texte: 'Tu sais repérer une case d’une grille par sa colonne et sa ligne. Dans un tableur, B3 est la cellule de la colonne B, ligne 3. Une FORMULE commence toujours par =.\n\n• Référence RELATIVE (A1) : quand on recopie la formule, elle se DÉCALE du même nombre de lignes et de colonnes. =A1*2 en B1, recopiée en B2, devient =A2*2.\n• Référence ABSOLUE (\\$A\\$1) : le \\$ BLOQUE la colonne et la ligne ; elle reste \\$A\\$1 partout.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Sans \\$ : la référence suit la formule. Avec \\$ : elle ne bouge pas. La touche F4 ajoute les \\$.',
        },
      ],
      exemple: { enonce: '=B2+C2 en D2, recopiée en D3.', etapes: ['Décalage d’une ligne.', 'D3 : =B3+C3.'] },
    },
    {
      id: 'e-choisir',
      titre: 'Quand bloquer ?',
      approches: [
        {
          titre: 'Ce qui change, ce qui reste',
          texte: 'Tu sais comment chaque référence se recopie. Pour choisir :\n• la donnée change à chaque ligne (le prix de chaque article) → référence RELATIVE ;\n• la donnée est la même pour toutes les lignes (un taux dans une seule cellule) → référence ABSOLUE.\n\nRéférence MIXTE : on ne bloque qu’une partie. \\$A1 garde la colonne A mais la ligne change ; A\\$1 garde la ligne 1 mais la colonne change.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Prix HT en B2:B10, taux de TVA en E1 : en C2, =B2*(1+\\$E\\$1), puis on recopie vers le bas.',
        },
      ],
      exemple: { enonce: 'Pourquoi =B2*(1+E1) donne des erreurs en C3 ?', etapes: ['Recopiée, elle devient =B3*(1+E2).', 'E2 est vide : le taux est perdu.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Formule : commence par =.\nA1 relative : se décale à la recopie. \\$A\\$1 absolue : fixe. \\$A1 / A\\$1 mixte : colonne ou ligne bloquée.\nDonnée qui change : relative ; donnée commune : absolue.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Recopie mentalement la formule une ligne plus bas et vérifie qu’elle vise les bonnes cellules.',
        },
      ],
      exemple: { enonce: '=\\$B\\$1*A2 recopiée en ligne 3.', etapes: ['=\\$B\\$1*A3.'] },
    },
    {
      id: 'x-recopie',
      titre: 'La référence relative se décale',
      approches: [
        {
          titre: 'Même déplacement',
          texte: 'Si on recopie une formule d’une ligne vers le bas, chaque référence relative descend aussi d’une ligne. Elle garde la même POSITION par rapport à la cellule de la formule. Penser qu’elle reste identique, c’est la confondre avec une référence absolue.',
        },
        {
          titre: 'Repère',
          texte: '1 ligne plus bas ⇒ numéros de ligne + 1 (sans \\$).',
        },
      ],
      exemple: { enonce: '=A2*B2 en C2, recopiée en C5.', etapes: ['3 lignes plus bas.', '=A5*B5.'] },
    },
    {
      id: 'x-absolue',
      titre: 'Bloquer la cellule commune',
      approches: [
        {
          titre: 'Le taux ne doit pas bouger',
          texte: 'Une valeur écrite dans une seule cellule et utilisée par toutes les lignes (taux, prix unitaire, coefficient) doit être bloquée avec \\$. Sinon, en recopiant, la référence glisse vers des cellules vides et les résultats deviennent faux.',
        },
        {
          titre: 'Repère',
          texte: 'Une seule cellule pour tous ⇒ \\$ devant la colonne ET la ligne.',
        },
      ],
      exemple: { enonce: 'Taux en E1.', etapes: ['Écrire \\$E\\$1.'] },
    },
  ],

  hypotheses: [
    { id: 'recopie-fixe', erreurId: 'informatique.tableur.recopie-relative', libelle: 'tu penses peut-être qu’une référence relative reste identique quand on recopie la formule', sondes: ['s-recopie'], explication: 'x-recopie', transferts: ['t-recopie'] },
    { id: 'oubli-dollar', erreurId: 'informatique.tableur.oubli-absolue', libelle: 'tu as peut-être oublié de bloquer avec \\$ la cellule commune à toutes les lignes', sondes: ['s-absolue'], explication: 'x-absolue', transferts: ['t-absolue'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-recopie',
      accompagnement: { raisonnement: 'r-decalage', guidage: ['g-ligne'], nouveauxCas: ['v-absolue', 'v-recopie'] },
      enonce: 'En D2, on écrit =B2+C2, puis on recopie la formule en D3. Que contient D3 ?',
      format: { kind: 'choix', choix: ['=B3+C3', '=B2+C2', '=C3+D3', '=B3+C2'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'prevoir-recopie', contexte: 'vers-le-bas' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['recopie-fixe'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Sans \\$, les références descendent d’une ligne avec la formule.' },
        { si: { choix: 2 }, texte: 'On recopie vers le bas : seules les lignes changent, pas les colonnes.' },
        { si: { choix: 3 }, texte: 'Les deux références sont relatives : les deux se décalent.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Une ligne plus bas : =B3+C3.',
    },
    {
      id: 'q-absolue',
      accompagnement: { nouveauxCas: ['v-tva', 'v-absolue'] },
      enonce: 'Quelle référence reste identique quand on recopie la formule n’importe où ?',
      format: { kind: 'choix', choix: ['\\$A\\$1', 'A1', '\\$A1', 'A\\$1'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reference-absolue', contexte: 'definition' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'A1 est relative : elle se décale.' },
        { si: { choix: 2 }, texte: '\\$A1 bloque seulement la colonne.' },
        { si: { choix: 3 }, texte: 'A\\$1 bloque seulement la ligne.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: '\\$A\\$1 : colonne et ligne bloquées.',
    },
    {
      id: 'q-tva',
      accompagnement: { nouveauxCas: ['v-mixte', 'v-tva'] },
      enonce: 'Prix HT en B2:B10 ; taux de TVA (19,25 %) en E1. Quelle formule écrire en C2 pour la recopier jusqu’en C10 ?',
      format: { kind: 'choix', choix: ['=B2*(1+\\$E\\$1)', '=B2*(1+E1)', '=\\$B\\$2*(1+\\$E\\$1)', '=\\$B\\$2*(1+E1)'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'choisir-reference', contexte: 'tva' } },
      indice: 'Le prix change à chaque ligne ; le taux est toujours en E1.',
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['oubli-dollar'] }, { si: { choix: 3 }, hypotheses: ['oubli-dollar'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Recopiée, E1 deviendrait E2, E3… qui sont vides : il faut \\$E\\$1.' },
        { si: { choix: 2 }, texte: '\\$B\\$2 donnerait le prix du premier article à toutes les lignes.' },
        { si: { choix: 3 }, texte: 'C’est l’inverse : le prix doit bouger et le taux rester fixe.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Prix relatif, taux absolu : =B2*(1+\\$E\\$1).',
    },
    {
      id: 'q-mixte',
      accompagnement: { nouveauxCas: ['v-recopie', 'v-mixte'] },
      enonce: 'On recopie =\\$A2*B\\$1 d’une case vers la droite et d’une case vers le bas. Que devient-elle ?',
      format: { kind: 'choix', choix: ['=\\$A3*C\\$1', '=\\$A2*B\\$1', '=\\$B3*C\\$2', '=\\$A3*C\\$2'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'reference-mixte', contexte: 'diagonale' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Seules les parties sans \\$ restent bloquées ; les autres se décalent.' },
        { si: { choix: 2 }, texte: 'La colonne A est bloquée par \\$ : elle reste A.' },
        { si: { choix: 3 }, texte: 'La ligne 1 est bloquée par \\$ : elle reste 1.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: '\\$A fixe, ligne 2→3 ; B→C, \\$1 fixe : =\\$A3*C\\$1.',
    },

    // ─── Variantes ───
    {
      id: 'v-recopie',
      accompagnement: { nouveauxCas: ['v-absolue', 'v-tva'] },
      enonce: 'En C2 : =A2*B2. On la recopie en C5. Que contient C5 ?',
      format: { kind: 'choix', choix: ['=A5*B5', '=A2*B2', '=A3*B3', '=D5*E5'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'prevoir-recopie', contexte: 'trois-lignes' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['recopie-fixe'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Trois lignes plus bas : =A5*B5.',
    },
    {
      id: 'v-absolue',
      accompagnement: { nouveauxCas: ['v-tva', 'v-mixte'] },
      enonce: 'Quelle touche ajoute ou retire les \\$ d’une référence pendant la saisie, dans la plupart des tableurs ?',
      format: { kind: 'choix', choix: ['F4', 'Entrée', 'Échap', 'Tab'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'reference-absolue', contexte: 'f4' } },
      retourJuste: 'Oui.',
      retourFaux: 'La touche F4.',
    },
    {
      id: 'v-tva',
      accompagnement: { nouveauxCas: ['v-mixte', 'v-recopie'] },
      enonce: 'Quantités en B2:B20 ; prix unitaire unique en F1. Formule du montant en C2, à recopier vers le bas ?',
      format: { kind: 'choix', choix: ['=B2*\\$F\\$1', '=B2*F1', '=\\$B\\$2*F1', '=\\$B\\$2*\\$F\\$1'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'choisir-reference', contexte: 'prix-unitaire' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['oubli-dollar'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Quantité relative, prix bloqué : =B2*\\$F\\$1.',
    },
    {
      id: 'v-mixte',
      accompagnement: { nouveauxCas: ['v-recopie', 'v-absolue'] },
      enonce: 'Dans A\\$1, qu’est-ce qui est bloqué ?',
      format: { kind: 'choix', choix: ['La ligne 1', 'La colonne A', 'Les deux', 'Rien'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'reference-mixte', contexte: 'lecture' } },
      retourJuste: 'Oui : le \\$ est devant le 1.',
      retourFaux: 'Le \\$ est devant 1 : la ligne est bloquée.',
    },

    // ─── Transferts ───
    {
      id: 't-recopie',
      enonce: 'Un commerçant écrit en E2 =C2*D2 (prix × quantité) et recopie jusqu’en E30. Que calcule E17 ?',
      format: { kind: 'choix', choix: ['=C17*D17', '=C2*D2', '=C16*D16', '=E17*F17'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'prevoir-recopie', contexte: 'boutique' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['recopie-fixe'] }],
      retourJuste: 'Oui.',
      retourFaux: 'Chaque ligne calcule son propre produit : =C17*D17.',
    },
    {
      id: 't-absolue',
      enonce: 'Notes sur 20 en B2:B40, coefficient de la matière en G1. Un élève écrit =B2*G1 en C2 et recopie : C3 affiche 0. Correction ?',
      format: { kind: 'choix', choix: ['Écrire =B2*\\$G\\$1', 'Écrire =\\$B\\$2*G1', 'Écrire =B2*G2', 'Supprimer la recopie'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'choisir-reference', contexte: 'coefficients' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['oubli-dollar'] }, { si: { choix: 2 }, hypotheses: ['oubli-dollar'] }],
      retourJuste: 'Oui.',
      retourFaux: 'G1 a glissé vers G2 (vide) : il faut \\$G\\$1.',
    },

    // ─── Sondes ───
    {
      id: 's-recopie',
      enonce: '=A1 recopiée une ligne plus bas devient :',
      format: { kind: 'choix', choix: ['=A2', '=A1'], bonne: 0 },
      sonde: { hypothese: 'recopie-fixe', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '=A2.',
    },
    {
      id: 's-absolue',
      enonce: 'Un taux écrit dans une seule cellule s’utilise dans une formule recopiée avec :',
      format: { kind: 'choix', choix: ['une référence absolue', 'une référence relative'], bonne: 0 },
      sonde: { hypothese: 'oubli-dollar', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Absolue.',
    },

    // ─── Appui ───
    {
      id: 'r-decalage',
      appui: 'raisonnement',
      enonce: 'On recopie une formule d’une ligne vers le bas. De combien de lignes se décale une référence sans \\$ ?',
      format: { kind: 'nombre', attendu: '1' },
      diagnostics: [{ si: { valeur: '0' }, hypotheses: ['recopie-fixe'] }],
      pourquoiFaux: [{ si: { valeur: '0' }, texte: 'Zéro décalage, c’est le cas d’une référence absolue.' }],
      retourJuste: 'Exact : B2 devient B3.',
      retourFaux: 'D’une ligne.',
    },
    {
      id: 'g-ligne',
      appui: 'guidage',
      enonce: 'B2, décalée d’une ligne vers le bas, devient :',
      format: { kind: 'choix', choix: ['B3', 'C2', 'B2'], bonne: 0 },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['recopie-fixe'] }],
      pourquoiFaux: [{ si: { choix: 1 }, texte: 'C2, c’est une colonne à droite.' }, { si: { choix: 2 }, texte: 'Sans \\$, elle se décale.' }],
      retourJuste: 'Exact : D3 contient =B3+C3.',
      retourFaux: 'B3.',
    },
  ],
};
