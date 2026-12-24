import type { Seance } from '@/tutor/types';

/**
 * SÉANCE CHIMIE — Acides α-aminés, sous-chapitre « caractère amphotère ».
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending'), à relire par un enseignant.
 * Anciens concepts rappelés : le caractère acide de –COOH et basique de –NH₂ ; le pKa d'un couple.
 */

export const SEANCE_CHIMIE_AA_AMPHOTERE: Seance = {
  id: 'seance-chimie-aa-amphotere',
  titre: 'Le caractère amphotère des acides aminés',
  subjectId: 'chimie',
  objectif: 'Écrire le zwitterion R–CH(NH₃⁺)–COO⁻, ses deux couples (pKa₁ ≈ 2, pKa₂ ≈ 9–10), calculer le point isoélectrique pHᵢ = (pKa₁ + pKa₂)/2 et donner la forme prédominante selon le pH.',
  objectifs: [
    'Écrire le zwitterion d’un acide aminé.',
    'Savoir que le zwitterion est un ampholyte.',
    'Calculer le point isoélectrique.',
    'Donner la forme prédominante selon le pH.',
  ],
  chapterId: 'acides-amines',
  notions: ['acides-amines'],
  competencyId: 'chimie.amines.peptide',
  sousChapitre: 'chimie/acides-amines/caractere-amphotere',
  review: 'pending',
  variantes: {
    'q-zwitterion': ['v-zwitterion'],
    'q-phi': ['v-phi'],
    'q-predominance': ['v-predominance'],
    'q-ampholyte': ['v-ampholyte'],
  },
  limite: 'Acides aminés à chaîne latérale neutre ; les chaînes acides ou basiques ne sont pas traitées.',

  deroule: [
    { kind: 'explication', id: 'e-zwitterion' },
    { kind: 'question', id: 'q-zwitterion' },
    { kind: 'question', id: 'q-ampholyte' },
    { kind: 'explication', id: 'e-phi' },
    { kind: 'question', id: 'q-phi' },
    { kind: 'question', id: 'q-predominance' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  explications: [
    {
      id: 'e-zwitterion',
      titre: 'Un ion à deux charges',
      approches: [
        {
          titre: 'Un transfert de proton interne',
          texte: 'Tu sais que –COOH est un groupe acide (il cède H⁺) et –NH₂ un groupe basique (il capte H⁺). Dans un acide aminé, les deux sont sur la même molécule : le H⁺ du COOH passe sur le NH₂. On obtient un ion DIPOLAIRE, le ZWITTERION (ou amphion) :\nR–CH(NH₃⁺)–COO⁻\nIl porte une charge + et une charge −, sa charge totale est nulle.\n\nLe zwitterion est un AMPHOLYTE : il peut céder un H⁺ (par NH₃⁺) ou en capter un (par COO⁻).',
        },
        {
          titre: 'Deux couples',
          texte: 'Cation R–CH(NH₃⁺)–COOH / zwitterion : pKa₁ ≈ 2.\nZwitterion / anion R–CH(NH₂)–COO⁻ : pKa₂ ≈ 9 à 10.',
        },
      ],
      exemple: { enonce: 'Glycine dans l’eau.', etapes: ['H₂N–CH₂–COOH devient ⁺H₃N–CH₂–COO⁻.', 'Charge totale nulle.'] },
    },
    {
      id: 'e-phi',
      titre: 'Point isoélectrique et formes prédominantes',
      approches: [
        {
          titre: 'Trois domaines',
          texte: 'Tu connais les deux pKa. Selon le pH :\n• pH < pKa₁ : forme CATION (charge +) prédomine ;\n• pKa₁ < pH < pKa₂ : ZWITTERION prédomine ;\n• pH > pKa₂ : forme ANION (charge −) prédomine.\n\nLe POINT ISOÉLECTRIQUE est le pH où la charge moyenne est nulle :\npHᵢ = (pKa₁ + pKa₂) / 2.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Milieu très acide : la molécule a capté un H⁺, elle est positive.\nMilieu très basique : elle a perdu un H⁺, elle est négative.\nAlanine : pKa₁ = 2,3, pKa₂ = 9,7 → pHᵢ = 6,0.',
        },
      ],
      exemple: { enonce: 'Alanine à pH = 12.', etapes: ['12 > pKa₂ = 9,7.', 'Forme anion CH₃–CH(NH₂)–COO⁻.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'L’essentiel',
          texte: 'Zwitterion R–CH(NH₃⁺)–COO⁻, ampholyte.\npKa₁ ≈ 2 (cation/zwitterion), pKa₂ ≈ 9–10 (zwitterion/anion).\npHᵢ = (pKa₁ + pKa₂)/2.\npH < pKa₁ : cation ; entre les deux : zwitterion ; pH > pKa₂ : anion.',
        },
        {
          titre: 'Se vérifier',
          texte: 'Le pHᵢ est toujours entre pKa₁ et pKa₂.',
        },
      ],
      exemple: { enonce: 'Glycine, pKa₁ = 2,4 ; pKa₂ = 9,6.', etapes: ['pHᵢ = 6,0.'] },
    },
    {
      id: 'x-predominance',
      titre: 'Acide → positif, basique → négatif',
      approches: [
        {
          titre: 'Comparer le pH aux pKa',
          texte: 'En milieu très ACIDE (pH < pKa₁), il y a beaucoup de H⁺ : le COO⁻ du zwitterion en capte un et redevient COOH ; il reste NH₃⁺ : la forme est un CATION. En milieu très BASIQUE (pH > pKa₂), le NH₃⁺ perd son H⁺ et redevient NH₂ ; il reste COO⁻ : ANION.',
        },
        {
          titre: 'Repère',
          texte: 'pH bas → +. pH haut → −.',
        },
      ],
      exemple: { enonce: 'Glycine à pH = 1.', etapes: ['1 < 2,4 : cation ⁺H₃N–CH₂–COOH.'] },
    },
    {
      id: 'x-phi',
      titre: 'La moyenne des deux pKa',
      approches: [
        {
          titre: 'pHᵢ = (pKa₁ + pKa₂)/2',
          texte: 'Le point isoélectrique est au milieu du domaine du zwitterion, donc à la moyenne des deux pKa. On ADDITIONNE puis on divise par 2. Faire la différence (pKa₂ − pKa₁) donne la largeur du domaine, pas le pHᵢ.',
        },
        {
          titre: 'Contrôle',
          texte: 'Alanine : (2,3 + 9,7)/2 = 6,0 ; et 9,7 − 2,3 = 7,4 n’est pas le pHᵢ.',
        },
      ],
      exemple: { enonce: 'pKa₁ = 2,2 ; pKa₂ = 9,4.', etapes: ['pHᵢ = 11,6 / 2 = 5,8.'] },
    },
  ],

  hypotheses: [
    { id: 'formes-inversees', erreurId: 'chimie.acides-amines.formes-predominantes-inversees', libelle: 'tu as peut-être inversé les formes : en milieu acide c’est le cation, en milieu basique l’anion', sondes: ['s-predominance'], explication: 'x-predominance', transferts: ['t-predominance'] },
    { id: 'phi-difference', erreurId: 'chimie.acides-amines.phi-difference', libelle: 'tu as peut-être fait la différence des pKa au lieu de leur moyenne', sondes: ['s-phi'], explication: 'x-phi', transferts: ['t-phi'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-zwitterion',
      accompagnement: { nouveauxCas: ['v-ampholyte', 'v-zwitterion'] },
      enonce: 'Quelle est la formule du zwitterion de l’alanine ?',
      format: { kind: 'choix', choix: ['CH₃–CH(NH₃⁺)–COO⁻', 'CH₃–CH(NH₂)–COOH', 'CH₃–CH(NH₃⁺)–COOH', 'CH₃–CH(NH₂)–COO⁻'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'zwitterion', contexte: 'alanine' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'C’est la forme neutre non ionisée ; dans l’eau le H⁺ passe du COOH au NH₂.' },
        { si: { choix: 2 }, texte: 'C’est le cation (milieu très acide), charge +.' },
        { si: { choix: 3 }, texte: 'C’est l’anion (milieu très basique), charge −.' },
      ],
      retourJuste: 'Oui : une charge + et une charge −.',
      retourFaux: 'Zwitterion : NH₃⁺ et COO⁻ sur la même molécule.',
    },
    {
      id: 'q-ampholyte',
      accompagnement: { nouveauxCas: ['v-phi', 'v-ampholyte'] },
      enonce: 'Le zwitterion est un ampholyte. Cela signifie qu’il :',
      format: { kind: 'choix', choix: ['peut céder ou capter un ion H⁺', 'ne réagit ni avec les acides ni avec les bases', 'est toujours chargé positivement', 'est un acide fort'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'ampholyte', contexte: 'definition' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Au contraire, il réagit avec les deux.' },
        { si: { choix: 2 }, texte: 'Sa charge totale est nulle.' },
        { si: { choix: 3 }, texte: 'Ses deux couples ont des pKa : ce sont des couples faibles.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'Ampholyte : acide d’un couple et base d’un autre.',
    },
    {
      id: 'q-phi',
      accompagnement: { raisonnement: 'r-phi', guidage: ['g-moyenne'], nouveauxCas: ['v-predominance', 'v-phi'] },
      enonce: 'Pour l’alanine, pKa₁ = 2,3 et pKa₂ = 9,7. Quel est son point isoélectrique (à 0,01 près) ?',
      format: { kind: 'nombre', attendu: '6', tolerance: 0.01 },
      evaluation: { niveau: 'application', situation: { capacite: 'point-isoelectrique', contexte: 'alanine' } },
      diagnostics: [{ si: { valeur: '7.4' }, hypotheses: ['phi-difference'] }],
      pourquoiFaux: [{ si: { valeur: '7.4' }, texte: '7,4 est la différence 9,7 − 2,3. Le pHᵢ est la moyenne : (2,3 + 9,7)/2 = 6,0.' }, { si: { valeur: '12' }, texte: 'Tu as additionné sans diviser par 2.' }],
      retourJuste: 'Oui : 6,0.',
      retourFaux: 'pHᵢ = (2,3 + 9,7)/2 = 6,0.',
    },
    {
      id: 'q-predominance',
      accompagnement: { nouveauxCas: ['v-zwitterion', 'v-predominance'] },
      enonce: 'Range chaque pH selon la forme prédominante de l’alanine (pKa₁ = 2,3 ; pKa₂ = 9,7).',
      format: {
        kind: 'classement',
        elements: ['pH = 1', 'pH = 6', 'pH = 12', 'pH = 8'],
        categories: [{ id: 'cation', label: 'Cation' }, { id: 'zwit', label: 'Zwitterion' }, { id: 'anion', label: 'Anion' }],
        attendu: ['cation', 'zwit', 'anion', 'zwit'],
      },
      evaluation: { niveau: 'application', situation: { capacite: 'predominance', contexte: 'alanine' } },
      diagnostics: [{ si: { element: 0, categorie: 'anion' }, hypotheses: ['formes-inversees'] }, { si: { element: 2, categorie: 'cation' }, hypotheses: ['formes-inversees'] }],
      pourquoiFaux: [
        { si: { element: 0, categorie: 'anion' }, texte: 'pH = 1 < pKa₁ : milieu très acide, la molécule capte H⁺ : cation.' },
        { si: { element: 1, categorie: 'cation' }, texte: '6 est entre 2,3 et 9,7 : zwitterion.' },
        { si: { element: 2, categorie: 'cation' }, texte: 'pH = 12 > pKa₂ : milieu basique, la molécule perd H⁺ : anion.' },
        { si: { element: 3, categorie: 'anion' }, texte: '8 < 9,7 : encore dans le domaine du zwitterion.' },
      ],
      retourJuste: 'Oui.',
      retourFaux: 'pH < 2,3 : cation ; entre 2,3 et 9,7 : zwitterion ; pH > 9,7 : anion.',
    },

    // ─── Variantes ───
    {
      id: 'v-zwitterion',
      accompagnement: { nouveauxCas: ['v-ampholyte', 'v-phi'] },
      enonce: 'Quelle est la charge électrique totale d’un zwitterion ?',
      format: { kind: 'nombre', attendu: '0' },
      evaluation: { niveau: 'application', situation: { capacite: 'zwitterion', contexte: 'charge' } },
      retourJuste: 'Oui : +1 − 1 = 0.',
      retourFaux: 'NH₃⁺ et COO⁻ : charge totale 0.',
    },
    {
      id: 'v-ampholyte',
      accompagnement: { nouveauxCas: ['v-phi', 'v-predominance'] },
      enonce: 'Dans le zwitterion, quel groupe peut céder un ion H⁺ ?',
      format: { kind: 'choix', choix: ['–NH₃⁺', '–COO⁻', '–R', '–H du carbone α'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'ampholyte', contexte: 'groupe-acide' } },
      retourJuste: 'Oui.',
      retourFaux: 'NH₃⁺ cède H⁺ (il redevient NH₂) ; COO⁻ capte H⁺.',
    },
    {
      id: 'v-phi',
      accompagnement: { nouveauxCas: ['v-predominance', 't-phi'] },
      enonce: 'Pour la glycine, pKa₁ = 2,4 et pKa₂ = 9,6. Point isoélectrique (à 0,01 près) ?',
      format: { kind: 'nombre', attendu: '6', tolerance: 0.01 },
      evaluation: { niveau: 'application', situation: { capacite: 'point-isoelectrique', contexte: 'glycine' } },
      diagnostics: [{ si: { valeur: '7.2' }, hypotheses: ['phi-difference'] }],
      retourJuste: 'Oui.',
      retourFaux: '(2,4 + 9,6)/2 = 6,0.',
    },
    {
      id: 'v-predominance',
      accompagnement: { nouveauxCas: ['v-zwitterion', 'v-ampholyte'] },
      enonce: 'À pH = 1, quelle forme de la glycine (pKa₁ = 2,4) prédomine ?',
      format: { kind: 'choix', choix: ['⁺H₃N–CH₂–COOH (cation)', '⁺H₃N–CH₂–COO⁻ (zwitterion)', 'H₂N–CH₂–COO⁻ (anion)', 'H₂N–CH₂–COOH'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'predominance', contexte: 'glycine-ph1' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['formes-inversees'] }],
      retourJuste: 'Oui.',
      retourFaux: 'pH < pKa₁ : cation.',
    },

    // ─── Transferts ───
    {
      id: 't-predominance',
      enonce: 'Dans l’estomac (pH ≈ 1,5), sous quelle forme se trouve surtout l’alanine (pKa₁ = 2,3 ; pKa₂ = 9,7) ?',
      format: { kind: 'choix', choix: ['Cation, chargé +', 'Anion, chargé −', 'Zwitterion', 'Molécule neutre H₂N–CH(CH₃)–COOH'], bonne: 0 },
      evaluation: { niveau: 'application', situation: { capacite: 'predominance', contexte: 'estomac' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['formes-inversees'] }],
      retourJuste: 'Oui.',
      retourFaux: '1,5 < 2,3 : forme cation.',
    },
    {
      id: 't-phi',
      enonce: 'En électrophorèse, un acide aminé ne migre pas quand le pH est égal à son point isoélectrique. Pour la valine (pKa₁ = 2,3 ; pKa₂ = 9,6), à quel pH ne migre-t-elle pas (à 0,01 près) ?',
      format: { kind: 'nombre', attendu: '5.95', tolerance: 0.01 },
      evaluation: { niveau: 'application', situation: { capacite: 'point-isoelectrique', contexte: 'electrophorese' } },
      diagnostics: [{ si: { valeur: '7.3' }, hypotheses: ['phi-difference'] }],
      retourJuste: 'Oui.',
      retourFaux: '(2,3 + 9,6)/2 = 5,95.',
    },

    // ─── Sondes ───
    {
      id: 's-predominance',
      enonce: 'En milieu très acide, un acide aminé est surtout :',
      format: { kind: 'choix', choix: ['un cation', 'un anion'], bonne: 0 },
      sonde: { hypothese: 'formes-inversees', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Un cation.',
    },
    {
      id: 's-phi',
      enonce: 'Le point isoélectrique se calcule par :',
      format: { kind: 'choix', choix: ['(pKa₁ + pKa₂)/2', 'pKa₂ − pKa₁'], bonne: 0 },
      sonde: { hypothese: 'phi-difference', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: '(pKa₁ + pKa₂)/2.',
    },

    // ─── Appui ───
    {
      id: 'r-phi',
      appui: 'raisonnement',
      enonce: 'Le point isoélectrique se trouve au milieu du domaine du zwitterion, entre pKa₁ et pKa₂. On le calcule par :',
      format: { kind: 'choix', choix: ['la moyenne (pKa₁ + pKa₂)/2', 'la différence pKa₂ − pKa₁', 'le produit pKa₁ × pKa₂', 'pKa₂ seul'], bonne: 0 },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['phi-difference'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'La différence donne la largeur du domaine, pas son milieu.' },
        { si: { choix: 2 }, texte: 'Le milieu de deux nombres est leur moyenne.' },
        { si: { choix: 3 }, texte: 'pKa₂ est une borne, pas le milieu.' },
      ],
      retourJuste: 'Exact.',
      retourFaux: 'Milieu = moyenne.',
    },
    {
      id: 'g-moyenne',
      appui: 'guidage',
      enonce: 'Combien vaut (2,3 + 9,7) / 2 (à 0,01 près) ?',
      format: { kind: 'nombre', attendu: '6', tolerance: 0.01 },
      pourquoiFaux: [{ si: { valeur: '12' }, texte: 'Divise la somme par 2.' }],
      retourJuste: 'Exact : pHᵢ = 6,0.',
      retourFaux: '12 / 2 = 6,0.',
    },
  ],
};
