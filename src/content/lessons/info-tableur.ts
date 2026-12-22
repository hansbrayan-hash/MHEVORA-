import type { Lesson } from '../types';

/** Cours rédigé par MHÉVORA (Terminale C), en attente de relecture par un enseignant. */
export const lessonInfoTableur: Lesson = {
  id: 'info-tableur',
  subjectId: 'informatique',
  chapterId: 'tableur',
  notionIds: ['tableur'],
  chapter: 'Tableurs et traitement de données',
  notion: 'Références relatives, absolues et mixtes, fonctions SI, RECHERCHEV, statistiques, graphiques, mise en forme conditionnelle',
  title: 'Tableurs et traitement de données',
  minutes: 40,
  review: 'pending',
  objectives: [
    'écrire une formule et choisir entre référence relative et absolue',
    'utiliser les fonctions statistiques usuelles',
    'utiliser la fonction SI, y compris imbriquée',
    'rechercher une valeur avec RECHERCHEV',
    'représenter des données par un graphique adapté et une mise en forme conditionnelle',
  ],
  blocks: [
    { type: 'section', title: 'Formules et références' },
    { type: 'text', text: 'Une feuille de calcul est une grille de cellules repérées par une colonne (lettre) et une ligne (numéro) : B3 est à la colonne B, ligne 3. Une formule commence toujours par le signe =.' },
    {
      type: 'list', items: [
        'Référence relative (A1) : elle s’adapte quand on recopie la formule.',
        'Référence absolue ($A$1) : elle reste fixe lors de la recopie.',
        'Référence mixte ($A1 ou A$1) : seule la colonne ou seule la ligne est bloquée.',
      ],
    },
    {
      type: 'example', title: 'Prix TTC', statement: 'Les prix hors taxe sont en B2:B10 et le taux de TVA (19,25 %) est dans la cellule E1. Quelle formule écrire en C2 pour la recopier vers le bas ?',
      steps: ['Le prix change à chaque ligne : B2 reste relatif.', 'Le taux est toujours dans la même cellule : on bloque E1.'],
      result: 'En C2 : =B2*(1+$E$1), puis on recopie jusqu’à C10.',
    },
    { type: 'note', kind: 'astuce', text: 'Dans la plupart des tableurs, la touche F4 ajoute ou retire les $ d’une référence pendant la saisie.' },

    { type: 'section', title: 'Fonctions usuelles' },
    { type: 'code', language: 'Tableur', code: '=SOMME(B2:B10)\n=MOYENNE(B2:B10)\n=MAX(B2:B10)      =MIN(B2:B10)\n=NB(B2:B10)       =NB.SI(B2:B10;">=10")\n=ARRONDI(C2;2)' },
    { type: 'definition', term: 'Fonction SI', text: '=SI(condition; valeur_si_vrai; valeur_si_faux). On peut imbriquer plusieurs SI pour traiter plus de deux cas, et combiner des conditions avec ET(…) et OU(…).' },
    {
      type: 'example', title: 'Mention au baccalauréat', statement: 'La moyenne d’un élève est en D2. Écris une formule qui affiche « Ajourné » si la moyenne est inférieure à 10, « Passable » si elle est inférieure à 12, et « Mention » sinon.',
      steps: ['Premier test : D2<10.', 'Si le test est faux, on sait que D2 ≥ 10 ; second test : D2<12.'],
      result: '=SI(D2<10;"Ajourné";SI(D2<12;"Passable";"Mention"))',
    },
    { type: 'definition', term: 'RECHERCHEV', text: '=RECHERCHEV(valeur; tableau; numéro_de_colonne; FAUX) cherche la valeur dans la première colonne du tableau et renvoie le contenu de la colonne indiquée, sur la même ligne. FAUX impose une correspondance exacte.' },
    { type: 'code', language: 'Tableur', code: '=RECHERCHEV(A2;$H$2:$J$50;3;FAUX)', caption: 'Renvoie la 3ᵉ colonne de la ligne de H2:J50 dont la première cellule vaut A2.' },
    { type: 'note', kind: 'remarque', text: 'Selon le tableur et la langue, le séparateur d’arguments est le point-virgule (;) ou la virgule (,), et les noms des fonctions changent (SUM, AVERAGE, IF, VLOOKUP en anglais).' },

    { type: 'section', title: 'Présenter les données' },
    { type: 'list', items: ['Histogramme (colonnes) : comparer des valeurs entre catégories.', 'Courbe : montrer une évolution dans le temps.', 'Secteurs (camembert) : montrer la part de chaque catégorie dans un total.', 'Nuage de points : étudier le lien entre deux grandeurs (avec une courbe de tendance).'] },
    { type: 'definition', term: 'Mise en forme conditionnelle', text: 'Elle change automatiquement l’apparence d’une cellule (couleur, police) selon son contenu, par exemple en rouge les moyennes inférieures à 10.' },
    { type: 'note', kind: 'astuce', text: 'Le tri et le filtre automatique permettent d’afficher seulement les lignes qui vérifient un critère, sans rien supprimer.' },

    {
      type: 'summary', items: [
        'Une formule commence par = ; A1 relatif, $A$1 absolu.',
        'SOMME, MOYENNE, MAX, MIN, NB, NB.SI.',
        '=SI(condition; si_vrai; si_faux), imbriquable ; ET, OU.',
        'RECHERCHEV(valeur; tableau; colonne; FAUX).',
        'Choisir le graphique selon le message ; mise en forme conditionnelle pour faire ressortir les données.',
      ],
    },
  ],
};
