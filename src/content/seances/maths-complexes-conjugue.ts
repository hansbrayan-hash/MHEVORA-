import type { Seance } from '@/tutor/types';

/**
 * SÉANCE M-E — Terminale C, Nombres complexes, sous-chapitre « Conjugué » (phase E).
 *
 * CONTENU PROVISOIRE rédigé par MHÉVORA (review: 'pending') : à relire par un enseignant avant toute diffusion.
 * Type de savoir : concept mathématique. La séance fait reconnaître le conjugué (seule la partie imaginaire change
 * de signe), comprendre z + z̄ et z·z̄, puis s'en servir : écrire un quotient sous forme algébrique et résoudre une
 * équation où z et z̄ apparaissent ensemble.
 * Vérifications : src/tutor/complexes.test.ts (chaque résultat recalculé avec une petite arithmétique complexe).
 */

export const SEANCE_MATHS_CPLX_CONJUGUE: Seance = {
  id: 'seance-maths-cplx-conjugue',
  titre: 'Le conjugué d’un nombre complexe',
  subjectId: 'maths',
  objectif: 'Écrire le conjugué d’un nombre complexe, connaître ses règles, et s’en servir pour calculer un quotient ou résoudre une équation avec z et z̄.',
  objectifs: [
    'Écrire le conjugué d’un nombre complexe.',
    'Connaître ses règles de calcul.',
    'S’en servir pour écrire un quotient sous forme a + ib.',
    'Résoudre une équation avec z et z̄ (poser z = a + ib).',
  ],
  chapterId: 'complexes',
  notions: ['forme-algebrique'],
  competencyId: 'maths.complexes.algebrique',
  sousChapitre: 'maths/complexes/conjugue',
  review: 'pending',
  variantes: {
    'q-definition': ['v-definition'],
    'q-regle': ['v-regle'],
    'q-somme': ['v-somme'],
    'q-produit': ['v-produit'],
    'q-quotient': ['v-quotient'],
    'q-pb-nature': ['v-pb-nature'],
    'q-pb-equation': ['v-pb-equation'],
  },
  limite: 'Les calculs intermédiaires se font sur papier ; la séance vérifie le résultat et repère deux erreurs fréquentes.',

  deroule: [
    { kind: 'explication', id: 'e-sens' },
    { kind: 'question', id: 'q-definition' },
    { kind: 'explication', id: 'e-regles' },
    { kind: 'question', id: 'q-regle' },
    { kind: 'question', id: 'q-somme' },
    { kind: 'question', id: 'q-produit' },
    { kind: 'explication', id: 'e-utiliser' },
    { kind: 'question', id: 'q-quotient' },
    { kind: 'question', id: 'q-pb-nature' },
    { kind: 'explication', id: 'e-equation' },
    { kind: 'question', id: 'q-pb-equation' },
    { kind: 'explication', id: 'e-synthese' },
  ],

  contextes: [
    { id: 'c-z1', titre: 'Le nombre Z', texte: 'On pose Z = (1 + 2i) / (2 − i).' },
    { id: 'c-z2', titre: 'Le nombre W', texte: 'On pose W = (3 + i) / (1 − 3i).' },
  ],

  explications: [
    {
      id: 'e-sens',
      titre: 'Le conjugué : le symétrique',
      approches: [
        {
          titre: 'La définition',
          texte: 'Le conjugué de z = a + ib (a, b réels) est z̄ = a − ib : seule la partie IMAGINAIRE change de signe.\n\nconj(3 − 5i) = 3 + 5i ; conj(−2 + i) = −2 − i ; conj(4) = 4 (un réel est son propre conjugué).\n\nSur le dessin : le point d’affixe z̄ est le symétrique du point d’affixe z par rapport à l’axe des réels.',
        },
        {
          titre: 'Plus simplement',
          texte: 'On garde le nombre seul, et on change le signe devant i. C’est tout.',
        },
      ],
      exemple: { enonce: 'Conjugué de −4 − 3i.', etapes: ['Partie réelle inchangée : −4.', 'Partie imaginaire : −3 devient +3.', 'conj(−4 − 3i) = −4 + 3i.'] },
    },
    {
      id: 'e-regles',
      titre: 'Les règles du conjugué',
      approches: [
        {
          titre: 'Ce qui se conserve, et deux résultats utiles',
          texte: 'Soit z et z′ deux nombres complexes quelconques (z′ est simplement un deuxième nombre) ; z̄ est le conjugué de z, et z̄′ celui de z′.\n\nLe conjugué « passe » à travers les opérations :\nconj(z + z′) = z̄ + z̄′ ; conj(z·z′) = z̄·z̄′ ; conj(z/z′) = z̄/z̄′.\n\nDeux résultats à connaître, avec z = a + ib :\n• z + z̄ = (a + ib) + (a − ib) = 2a = 2 Re(z) : les a s’ajoutent, les ib s’annulent ;\n• z·z̄ = a² + b², un réel positif.\nExemple : (3 + 4i)(3 − 4i) = 9 − 16i² = 9 + 16 = 25.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Ajouter z et z̄, c’est ajouter a + ib et a − ib : les ib s’annulent, il reste 2a.\n\nMultiplier z par z̄, c’est l’identité (a + ib)(a − ib) = a² − (ib)² = a² + b².',
        },
      ],
      exemple: { enonce: 'Calcule z + z̄ et z·z̄ pour z = 1 + 2i.', etapes: ['z̄ = 1 − 2i.', 'z + z̄ = 2 (les 2i s’annulent), c’est bien 2 × Re(z).', 'z·z̄ = 1² + 2² = 5.'] },
    },
    {
      id: 'e-utiliser',
      titre: 'Écrire un quotient sous forme a + ib',
      approches: [
        {
          titre: 'La méthode, et pourquoi',
          texte: 'Pour écrire un quotient sous forme a + ib, on multiplie en haut ET en bas par le conjugué du dénominateur.\n\nPourquoi : le dénominateur devient z·z̄ = a² + b², un réel. On peut alors séparer partie réelle et partie imaginaire.\n\n1 / (1 + i) = (1 − i) / ((1 + i)(1 − i)) = (1 − i) / 2 = 1/2 − i/2.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Un i en bas est gênant. Le conjugué fait disparaître les i du dénominateur, comme l’expression conjuguée fait disparaître une racine.',
        },
      ],
      exemple: { enonce: 'Écris (3 + i) / (1 − i) sous forme algébrique.', etapes: ['Le conjugué du dénominateur est 1 + i : on multiplie en haut et en bas.', 'En haut : (3 + i)(1 + i) = 3 + 3i + i + i² = 2 + 4i.', 'En bas : (1 − i)(1 + i) = 1 + 1 = 2.', 'Résultat : (2 + 4i)/2 = 1 + 2i.'] },
    },
    {
      id: 'e-equation',
      titre: 'Une équation avec z et z̄',
      approches: [
        {
          titre: 'Poser z = a + ib',
          texte: 'Quand une équation contient z ET z̄, on ne peut pas isoler z directement. La méthode :\n\n1. On pose z = a + ib, donc z̄ = a − ib.\n2. On remplace et on regroupe : partie réelle d’un côté, partie imaginaire de l’autre.\n3. Deux complexes sont égaux si leurs parties réelles ET leurs parties imaginaires sont égales : on obtient deux équations en a et b.',
        },
        {
          titre: 'Plus simplement',
          texte: 'Une équation complexe, c’est deux équations réelles cachées : une pour la partie réelle, une pour la partie imaginaire.',
        },
      ],
      exemple: { enonce: 'Résous z + 2z̄ = 6 − i.', etapes: ['On pose z = a + ib : z + 2z̄ = a + ib + 2a − 2ib = 3a − ib.', 'On identifie avec 6 − i : 3a = 6 et −b = −1.', 'a = 2 et b = 1, donc z = 2 + i.'] },
    },
    {
      id: 'e-synthese',
      titre: 'À retenir',
      approches: [
        {
          titre: 'Les règles',
          texte: 'z̄ = a − ib. conj(z + z′) = z̄ + z̄′, conj(z·z′) = z̄·z̄′, conj(z/z′) = z̄/z̄′.\n\nz + z̄ = 2 Re(z) ; z − z̄ = 2i Im(z) ; z·z̄ = a² + b².',
        },
        {
          titre: 'Reconnaître la nature',
          texte: 'z est réel si et seulement si z̄ = z ; z est imaginaire pur si et seulement si z̄ = −z.',
        },
      ],
      exemple: { enonce: 'Résous z̄ = 2 − 5i.', etapes: ['On prend le conjugué des deux membres : z = 2 + 5i.'] },
    },
    {
      id: 'x-signe',
      titre: 'Seule la partie imaginaire change',
      approches: [
        {
          titre: 'Ce qui change, ce qui reste',
          texte: 'conj(3 − 5i) = 3 + 5i, pas −3 + 5i. La partie réelle ne bouge pas.\n\nLe nombre −z, lui, change les deux signes : c’est un autre nombre (symétrique par rapport à O).',
        },
        {
          titre: 'Vérifier',
          texte: 'z + z̄ doit être réel et égal à 2 Re(z) : (3 − 5i) + (3 + 5i) = 6. Avec −3 + 5i on obtiendrait 0, ce qui est faux.',
        },
      ],
      exemple: { enonce: 'Conjugué de −2 + 7i.', etapes: ['Partie réelle : −2, inchangée.', 'conj(−2 + 7i) = −2 − 7i.'] },
    },
    {
      id: 'x-produit',
      titre: 'z·z̄ = a² + b², avec un PLUS',
      approches: [
        {
          titre: 'Le calcul',
          texte: '(a + ib)(a − ib) = a² − (ib)² = a² − i²b² = a² + b², car i² = −1.\n\nOublier i² = −1 donne a² − b², qui peut même être négatif.',
        },
        {
          titre: 'Un contrôle',
          texte: 'z·z̄ = |z|² est toujours un réel POSITIF. (3 + 4i)(3 − 4i) = 25, pas 9 − 16 = −7.',
        },
      ],
      exemple: { enonce: 'Calcule (2 + 3i)(2 − 3i).', etapes: ['a² + b² = 4 + 9.', 'Résultat : 13.'] },
    },
  ],

  hypotheses: [
    { id: 'signe', erreurId: 'maths.complexes.conjugue-signe-reel', libelle: 'tu as peut-être changé aussi le signe de la partie réelle', sondes: ['s-signe'], explication: 'x-signe', transferts: ['t-signe'] },
    { id: 'produit', erreurId: 'maths.complexes.produit-conjugue-difference', libelle: 'tu as peut-être calculé z·z̄ comme a² − b², en oubliant que i² = −1', sondes: ['s-produit'], explication: 'x-produit', transferts: ['t-produit'] },
  ],

  questions: [
    // ─── Parcours ───
    {
      id: 'q-definition',
      accompagnement: { nouveauxCas: ['v-regle', 'v-definition'] },
      enonce: 'Quel est le conjugué de z = 3 − 5i ?',
      format: { kind: 'choix', choix: ['3 + 5i', '−3 + 5i', '−3 − 5i', '5 − 3i'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'ecrire-conjugue', contexte: '3-5i' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi −3 + 5i : on ne change PAS la partie réelle. Seul le signe devant i change.' },
        { si: { choix: 2 }, texte: 'Tu as choisi −3 − 5i : c’est −z, l’opposé. Le conjugué garde la partie réelle 3.' },
        { si: { choix: 3 }, texte: 'Tu as choisi 5 − 3i : on n’échange pas les parties, on change seulement le signe devant i.' },
      ],
      retourJuste: 'Oui : seule la partie imaginaire change de signe.',
      retourFaux: 'Le conjugué de a + ib est a − ib : la partie réelle 3 reste, −5i devient +5i. Donc 3 + 5i.',
    },
    {
      id: 'q-regle',
      accompagnement: { nouveauxCas: ['v-somme', 'v-regle'] },
      enonce: 'Laquelle de ces égalités est vraie pour tous nombres complexes z et z′ ?',
      format: { kind: 'choix', choix: ['conj(z·z′) = z̄·z̄′', 'conj(z·z′) = z̄·z′', 'conj(z + z′) = z̄ − z̄′', 'z·z̄ = 2 Re(z)'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'regles-conjugue', contexte: 'produit' } },
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi z̄·z′ : il faut conjuguer les deux facteurs, pas un seul.' },
        { si: { choix: 2 }, texte: 'Tu as choisi un signe moins : le conjugué d’une somme est la SOMME des conjugués.' },
        { si: { choix: 3 }, texte: 'Tu as choisi z·z̄ = 2 Re(z) : c’est z + z̄ qui vaut 2 Re(z). z·z̄ vaut a² + b².' },
      ],
      retourJuste: 'Oui : le conjugué d’un produit est le produit des conjugués.',
      retourFaux: 'Le conjugué « passe » sur la somme, le produit et le quotient : conj(z·z′) = z̄·z̄′. Et z·z̄ = a² + b², pas 2 Re(z).',
    },
    {
      id: 'q-somme',
      accompagnement: { nouveauxCas: ['v-produit', 'v-somme'] },
      enonce: 'Pour tout nombre complexe z, z + z̄ est égal à :',
      format: { kind: 'choix', choix: ['2 Re(z)', '2 Im(z)', '0', '2i Im(z)'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'somme-conjugues', contexte: 'general' } },
      diagnostics: [{ si: { choix: 2 }, hypotheses: ['signe'] }],
      pourquoiFaux: [
        { si: { choix: 1 }, texte: 'Tu as choisi 2 Im(z) : en ajoutant a + ib et a − ib, ce sont les parties imaginaires qui s’annulent. Il reste 2a.' },
        { si: { choix: 2 }, texte: 'Tu as choisi 0 : les a ne s’annulent pas, ils s’ajoutent.' },
        { si: { choix: 3 }, texte: 'Tu as choisi 2i Im(z) : c’est z − z̄. Pour z + z̄, il reste 2a.' },
      ],
      retourJuste: 'Oui : (a + ib) + (a − ib) = 2a.',
      retourFaux: '(a + ib) + (a − ib) = 2a : les parties imaginaires s’annulent, les parties réelles s’ajoutent. Obtenir 0 viendrait de −a − ib, qui est −z.',
    },
    {
      id: 'q-produit',
      accompagnement: { nouveauxCas: ['v-quotient', 'v-produit'] },
      enonce: 'Calcule z·z̄ pour z = 2 + 3i.',
      format: { kind: 'nombre', attendu: '13' },
      evaluation: { niveau: 'application', situation: { capacite: 'produit-conjugues', contexte: '2+3i' } },
      diagnostics: [{ si: { valeur: '-5' }, hypotheses: ['produit'] }],
      retourJuste: 'Oui : 4 + 9 = 13.',
      retourFaux: '(2 + 3i)(2 − 3i) = 4 − 9i² = 4 + 9 = 13.',
    },
    {
      id: 'q-quotient',
      accompagnement: { nouveauxCas: ['v-pb-nature', 'v-quotient'] },
      enonce: 'Écris (3 + i) / (1 + i) sous la forme a + ib.',
      format: { kind: 'complexe', attendu: '2-i', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'quotient-algebrique', contexte: '3+i/1+i' } },
      retourJuste: 'Oui : (3 + i)(1 − i) / 2 = (4 − 2i) / 2 = 2 − i.',
      retourFaux: 'On multiplie par 1 − i : (3 + i)(1 − i) = 3 − 3i + i − i² = 4 − 2i, et (1 + i)(1 − i) = 2. Résultat : 2 − i.',
    },
    {
      id: 'q-pb-nature',
      contexte: 'c-z1',
      accompagnement: { nouveauxCas: ['v-pb-equation', 'v-pb-nature'] },
      enonce: 'Le nombre Z est :',
      format: { kind: 'choix', choix: ['imaginaire pur (Z = i)', 'réel (Z = 1)', 'ni réel ni imaginaire pur', 'nul'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'nature-quotient', contexte: 'Z' } },
      retourJuste: 'Oui : (1 + 2i)(2 + i) / 5 = 5i / 5 = i.',
      retourFaux: 'On multiplie par 2 + i : (1 + 2i)(2 + i) = 2 + i + 4i + 2i² = 5i, et (2 − i)(2 + i) = 5. Donc Z = i, imaginaire pur.',
    },
    {
      id: 'q-pb-equation',
      accompagnement: { nouveauxCas: ['v-quotient', 't-signe'] },
      enonce: 'Résous dans ℂ l’équation 2z + z̄ = 3 + i (écris z sous la forme a + ib).',
      format: { kind: 'complexe', attendu: '1+i', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'equation-z-zbarre', contexte: '2z+zbar' } },
      diagnostics: [{ si: { valeur: '3+i' }, hypotheses: ['signe'] }],
      retourJuste: 'Oui : 3a + ib = 3 + i, donc a = 1 et b = 1.',
      retourFaux: 'Avec z = a + ib : 2a + 2ib + a − ib = 3a + ib. On identifie : 3a = 3 et b = 1. Donc z = 1 + i.',
    },

    // ─── Variantes ───
    {
      id: 'v-definition',
      accompagnement: { nouveauxCas: ['v-somme', 't-signe'] },
      enonce: 'Quel est le conjugué de z = −4 + 2i ?',
      format: { kind: 'choix', choix: ['−4 − 2i', '4 − 2i', '4 + 2i', '2 − 4i'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'ecrire-conjugue', contexte: '-4+2i' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe'] }],
      retourJuste: 'Oui.',
      retourFaux: 'La partie réelle −4 reste ; +2i devient −2i : −4 − 2i.',
    },
    {
      id: 'v-regle',
      accompagnement: { nouveauxCas: ['v-produit', 't-produit'] },
      enonce: 'Laquelle de ces caractérisations est juste ?',
      format: { kind: 'choix', choix: ['z est réel si et seulement si z̄ = z', 'z est réel si et seulement si z̄ = −z', 'z est imaginaire pur si et seulement si z̄ = z', 'z̄ = z pour tout z'], bonne: 0 },
      evaluation: { niveau: 'connaissance', situation: { capacite: 'regles-conjugue', contexte: 'nature' } },
      retourJuste: 'Oui : z̄ = z signifie b = −b, donc b = 0.',
      retourFaux: 'z̄ = z donne a − ib = a + ib, donc b = 0 : z est réel. z̄ = −z caractérise les imaginaires purs.',
    },
    {
      id: 'v-somme',
      accompagnement: { nouveauxCas: ['v-produit', 't-signe'] },
      enonce: 'Pour tout nombre complexe z, z − z̄ est égal à :',
      format: { kind: 'choix', choix: ['2i Im(z)', '2 Im(z)', '2 Re(z)', '0'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'somme-conjugues', contexte: 'difference' } },
      retourJuste: 'Oui : (a + ib) − (a − ib) = 2ib.',
      retourFaux: '(a + ib) − (a − ib) = 2ib = 2i Im(z) : il reste un i.',
    },
    {
      id: 'v-produit',
      accompagnement: { nouveauxCas: ['v-quotient', 't-produit'] },
      enonce: 'Calcule z·z̄ pour z = 1 − 4i.',
      format: { kind: 'nombre', attendu: '17' },
      evaluation: { niveau: 'application', situation: { capacite: 'produit-conjugues', contexte: '1-4i' } },
      diagnostics: [{ si: { valeur: '-15' }, hypotheses: ['produit'] }],
      retourJuste: 'Oui : 1 + 16 = 17.',
      retourFaux: '(1 − 4i)(1 + 4i) = 1 − 16i² = 1 + 16 = 17.',
    },
    {
      id: 'v-quotient',
      accompagnement: { nouveauxCas: ['v-pb-nature', 't-produit'] },
      enonce: 'Écris (5 + 5i) / (2 − i) sous la forme a + ib.',
      format: { kind: 'complexe', attendu: '1+3i', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'quotient-algebrique', contexte: '5+5i/2-i' } },
      retourJuste: 'Oui : (5 + 5i)(2 + i) / 5 = (5 + 15i) / 5 = 1 + 3i.',
      retourFaux: 'On multiplie par 2 + i : (5 + 5i)(2 + i) = 10 + 5i + 10i + 5i² = 5 + 15i, et (2 − i)(2 + i) = 5. Résultat : 1 + 3i.',
    },
    {
      id: 'v-pb-nature',
      contexte: 'c-z2',
      accompagnement: { nouveauxCas: ['v-pb-equation', 't-produit'] },
      enonce: 'Le nombre W est :',
      format: { kind: 'choix', choix: ['imaginaire pur (W = i)', 'réel (W = 1)', 'ni réel ni imaginaire pur', 'nul'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'nature-quotient', contexte: 'W' } },
      retourJuste: 'Oui : (3 + i)(1 + 3i) / 10 = 10i / 10 = i.',
      retourFaux: 'On multiplie par 1 + 3i : (3 + i)(1 + 3i) = 3 + 9i + i + 3i² = 10i, et (1 − 3i)(1 + 3i) = 10. Donc W = i.',
    },
    {
      id: 'v-pb-equation',
      accompagnement: { nouveauxCas: ['v-quotient', 't-signe'] },
      enonce: 'Résous dans ℂ l’équation z + 3z̄ = 8 − 4i (écris z sous la forme a + ib).',
      format: { kind: 'complexe', attendu: '2+2i', forme: true },
      evaluation: { niveau: 'application', situation: { capacite: 'equation-z-zbarre', contexte: 'z+3zbar' } },
      diagnostics: [{ si: { valeur: '-4+2i' }, hypotheses: ['signe'] }],
      retourJuste: 'Oui : 4a − 2ib = 8 − 4i, donc a = 2 et b = 2.',
      retourFaux: 'Avec z = a + ib : a + ib + 3a − 3ib = 4a − 2ib. On identifie : 4a = 8 et −2b = −4. Donc z = 2 + 2i.',
    },

    // ─── Transferts ───
    {
      id: 't-signe',
      enonce: 'Un élève écrit : « le conjugué de −2 + 7i est 2 − 7i ». A-t-il raison ?',
      format: { kind: 'choix', choix: ['Non : c’est −2 − 7i', 'Oui'], bonne: 0 },
      evaluation: { niveau: 'comprehension', situation: { capacite: 'juger-conjugue', contexte: '-2+7i' } },
      diagnostics: [{ si: { choix: 1 }, hypotheses: ['signe'] }],
      retourJuste: 'Oui : 2 − 7i est l’opposé, pas le conjugué.',
      retourFaux: '2 − 7i = −(−2 + 7i) est l’opposé. Le conjugué garde la partie réelle : −2 − 7i.',
    },
    {
      id: 't-produit',
      enonce: 'Calcule (5 − 2i)(5 + 2i).',
      format: { kind: 'nombre', attendu: '29' },
      evaluation: { niveau: 'application', situation: { capacite: 'produit-conjugues', contexte: '5-2i' } },
      diagnostics: [{ si: { valeur: '21' }, hypotheses: ['produit'] }],
      retourJuste: 'Oui : 25 + 4 = 29.',
      retourFaux: '(5 − 2i)(5 + 2i) = 25 − 4i² = 25 + 4 = 29.',
    },

    // ─── Sondes ───
    {
      id: 's-signe',
      enonce: 'Quand on passe de z à z̄, la partie réelle :',
      format: { kind: 'choix', choix: ['ne change pas', 'change de signe'], bonne: 0 },
      sonde: { hypothese: 'signe', pour: [{ choix: 1 }] },
      retourJuste: 'Oui.',
      retourFaux: 'Seule la partie imaginaire change de signe ; la partie réelle reste.',
    },
    {
      id: 's-produit',
      enonce: 'Que vaut (ib)², pour b réel ?',
      format: { kind: 'choix', choix: ['−b²', 'b²'], bonne: 0 },
      sonde: { hypothese: 'produit', pour: [{ choix: 1 }] },
      retourJuste: 'Oui : i²b² = −b².',
      retourFaux: '(ib)² = i²b² = −b². D’où (a + ib)(a − ib) = a² − (ib)² = a² + b².',
    },
  ],
};
